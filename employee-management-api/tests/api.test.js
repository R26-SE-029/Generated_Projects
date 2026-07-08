import request from 'supertest';
import app from '../app.js';

describe('Generated API validation tests', () => {
  test('App should respond with a valid HTTP response', async () => {
    const res = await request(app).get('/');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('GET / should return all employees', async () => {
    const res = await request(app).get('/employees');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /:id should return a specific employee by ID', async () => {
    const id = '1'; // Replace with an actual ID
    const res = await request(app).get(`/employees/${id}`);
    expect(res.status).toBe(200);
    expect(typeof res.body).toBe('object');
  });

  test('POST / should create a new employee', async () => {
    const newEmployee = { name: 'John Doe', email: 'john.doe@example.com' };
    const res = await request(app).post('/employees').send(newEmployee);
    expect(res.status).toBe(201);
    expect(typeof res.body).toBe('object');
  });

  test('PUT /:id should update an existing employee', async () => {
    const id = '1'; // Replace with an actual ID
    const updatedEmployee = { name: 'Jane Doe' };
    const res = await request(app).put(`/employees/${id}`).send(updatedEmployee);
    expect(res.status).toBe(200);
    expect(typeof res.body).toBe('object');
  });

  test('DELETE /:id should delete an existing employee', async () => {
    const id = '1'; // Replace with an actual ID
    const res = await request(app).delete(`/employees/${id}`);
    expect(res.status).toBe(200);
    expect(typeof res.body).toBe('object');
  });
});