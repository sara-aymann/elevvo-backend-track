import request from 'supertest';
import express from 'express';
import { getAllUsers, getUserProfile, getHealthStatus } from '../src/controllers/UserController';

const app = express();
app.get('/api/users', getAllUsers);
app.get('/api/profile/:id', getUserProfile);
app.get('/api/health', getHealthStatus);

describe('User Controller', () => {
  it('should return a 200 status and the list of users', async () => {
    const response = await request(app).get('/api/users');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([
      { id: 1, name: "Ali", role: "Developer" },
      { id: 2, name: "Sara", role: "Designer" }
    ]);
  });

  it('should return a 200 status and the correct user profile', async () => {
    const response = await request(app).get('/api/profile/42');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      id: "42",
      name: "Elevvo Intern",
      status: "Active"
    });
  });

  it('should return a 200 status and a health check with a timestamp', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("OK");
    expect(response.body).toHaveProperty('timestamp');
  });
});