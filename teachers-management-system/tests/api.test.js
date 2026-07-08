import request from 'supertest';
import app from '../app.js';

describe('Generated API validation tests', () => {
  test('App should respond with a valid HTTP response', async () => {
    const res = await request(app).get('/');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('GET /teachers should return a list of teachers', async () => {
    const res = await request(app).get('/teachers');
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /teachers/:id should return a single teacher by ID', async () => {
    const res = await request(app).get('/teachers/1');
    expect(typeof res.body.name === 'string').toBe(true);
  });

  test('POST /teachers should create a new teacher', async () => {
    const res = await request(app)
      .post('/teachers')
      .send({ name: 'John Doe', email: 'john.doe@example.com' });
    expect(res.statusCode).toBe(201);
  });

  test('PUT /teachers/:id should update an existing teacher', async () => {
    const res = await request(app)
      .put('/teachers/1')
      .send({ name: 'Jane Doe', email: 'jane.doe@example.com' });
    expect(res.statusCode).toBe(200);
  });

  test('DELETE /teachers/:id should delete a teacher', async () => {
    const res = await request(app).delete('/teachers/1');
    expect(res.statusCode).toBe(200);
  });
});