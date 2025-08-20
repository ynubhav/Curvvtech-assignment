import request from 'supertest';
import app from '../server.js';
import { connectTestDb, disconnectTestDb } from './setup.js';

beforeAll(async () => {
  await connectTestDb();
},20000);

afterAll(async () => {
  await disconnectTestDb();
},20000);

//==========================ACTUAL TESTS=================================//
describe('Auth Routes', () => {
  it('should sign up a new user', async () => {
    const res = await request(app)
      .post('/api/v1/auth/signup')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'StrongP@ss1',
        role: 'user'
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('should login a user and return a token', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'test@example.com',
        password: 'StrongP@ss1'
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
  });
});
