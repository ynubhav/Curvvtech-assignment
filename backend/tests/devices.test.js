import request from "supertest";
import app from "../server.js";
import { connectTestDb, disconnectTestDb } from "./setup.js";

let token; // JWT token for authenticated requests
let deviceId1; // store created device id

beforeAll(async () => {
  process.env.NODE_ENV = "test";
  await connectTestDb();

  // Sign up a test user
  await request(app)
    .post("/api/v1/auth/signup")
    .send({
      name: "Device Tester",
      email: "device@test.com",
      password: "StrongP@ss1",
      role: "user",
    });

  // Login to get token
  const res = await request(app)
    .post("/api/v1/auth/login")
    .send({
      email: "device@test.com",
      password: "StrongP@ss1",
    });

  token = res.body.token;

},20000);

afterAll(async () => {
  await disconnectTestDb();
},20000);

//==================================ACTUAL TESTS===============================//

describe("Device Routes", () => {

  it("should register a new device", async () => {
    const res = await request(app)
      .post("/api/v1/devices")
      .set("Authorization",`Bearer ${token}`)
      .send({
        name: "Test Device",
        type: "sensor",
        status: "active"
      });

      deviceId1=res.body.device.id; 
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.device).toHaveProperty("id");
  });

  it("should fetch devices", async () => {
    const res = await request(app)
      .get("/api/v1/devices?type=light&status=active")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.FilteredDevices)).toBe(true);
  });

  it("should update a device", async () => {
    const res = await request(app)
      .patch(`/api/v1/devices/${deviceId1}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "Living Room Light", type: "medium", status : "inactive" });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it("should register a heartbeat", async () => {
    const res = await request(app)
      .post(`/api/v1/devices/${deviceId1}/heartbeat`)
      .set("Authorization", `Bearer ${token}`)
      .send({"status": "active"});

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it("should delete a device", async () => {
    const res = await request(app)
      .delete(`/api/v1/devices/${deviceId1}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

});