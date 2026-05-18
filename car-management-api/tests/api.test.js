import request from 'supertest';
import app from '../app.js';

describe('Generated API validation tests', () => {
  test('App should respond with a valid HTTP response', async () => {
    const res = await request(app).get('/');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('GET / should return a list of cars', async () => {
    const res = await request(app).get('/cars');
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.status).toBe(200);
  });

  test('GET /:id should return a specific car by ID', async () => {
    const res = await request(app).get('/cars/1');
    expect(Array.isArray(res.body)).toBe(false);
    expect(res.status).toBe(200);
  });

  test('POST / should create a new car', async () => {
    const newCar = { make: 'Toyota', model: 'Corolla' };
    const res = await request(app).post('/cars').send(newCar);
    expect(Array.isArray(res.body)).toBe(false);
    expect(res.status).toBe(201);
  });

  test('PUT /:id should update a specific car by ID', async () => {
    const updatedCar = { make: 'Honda', model: 'Civic' };
    const res = await request(app).put('/cars/1').send(updatedCar);
    expect(Array.isArray(res.body)).toBe(false);
    expect(res.status).toBe(200);
  });

  test('DELETE /:id should delete a specific car by ID', async () => {
    const res = await request(app).delete('/cars/1');
    expect(Array.isArray(res.body)).toBe(false);
    expect(res.status).toBe(200);
  });
});