import request from "supertest";
import app from "../server.js";
import { connectTestDb, disconnectTestDb } from "./setup.js";

let token;
let deviceId;

beforeAll(async () => {
  process.env.NODE_ENV = "test";
  await connectTestDb();

  // sign up a test user
  await request(app)
    .post("/api/v1/auth/signup")
    .send({
      name: "Logs Tester",
      email: "logs@test.com",
      password: "StrongP@ss1",
      role: "user",
    });

  // login to get JWT token
  const res = await request(app)
    .post("/api/v1/auth/login")
    .send({
      email: "logs@test.com",
      password: "StrongP@ss1",
    });

  token = res.body.token;

  // create a test device for logs
  const deviceRes = await request(app)
    .post("/api/v1/devices")
    .set("Authorization", `Bearer ${token}`)
    .send({
      name: "Log Device",
      type: "sensor",
      status: "active",
    });

  deviceId = deviceRes.body.device.id;
},20000);

afterAll(async () => {
  await disconnectTestDb();
});

//==============================ACTUAL TESTS=====================================//

describe("Logs Routes", () => {

  it("should create a log entry", async () => {
    const res = await request(app)
      .post(`/api/v1/devices/${deviceId}/logs`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        event: "temperature_read",
        value: 27.5
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it("should fetch last 10 logs", async () => {
    const res = await request(app)
      .get(`/api/v1/devices/${deviceId}/logs?limit=10`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.logs)).toBe(true);
    expect(res.body.logs.length).toBeLessThanOrEqual(10);
  });

  it("should return aggregated usage for the last 24h", async () => {
    const res = await request(app)
      .get(`/api/v1/devices/${deviceId}/usage?range=24h`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body).toHaveProperty('total_units');
  });

});
