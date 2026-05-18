import request from 'supertest';
import app from '../app.js';

describe('Generated API validation tests', () => {
  test('GET / should return a valid HTTP response with status code 200 or 201', async () => {
    const res = await request(app).get('/');
    expect([200, 201]).toContain(res.statusCode);
  });

  test('GET /:id should return a valid HTTP response with status code 200 or 404', async () => {
    const res = await request(app).get('/1');
    expect([200, 404]).toContain(res.statusCode);

    // Test with an invalid ID
    const invalidRes = await request(app).get('/invalid-id');
    expect(404).toBe(invalidRes.statusCode);
  });

  test('POST / should return a valid HTTP response with status code 201', async () => {
    const studentData = { name: 'John Doe', age: 30 };
    const res = await request(app)
      .post('/')
      .send(studentData);
    expect(201).toBe(res.statusCode);
  });

  test('PUT /:id should return a valid HTTP response with status code 200 or 404', async () => {
    const studentData = { name: 'Jane Doe', age: 35 };
    const res = await request(app)
      .put('/1')
      .send(studentData);
    expect([200, 404]).toContain(res.statusCode);

    // Test with an invalid ID
    const invalidRes = await request(app).put('/invalid-id').send(studentData);
    expect(404).toBe(invalidRes.statusCode);
  });

  test('DELETE /:id should return a valid HTTP response with status code 204 or 404', async () => {
    const res = await request(app).delete('/1');
    expect([204, 404]).toContain(res.statusCode);

    // Test with an invalid ID
    const invalidRes = await request(app).delete('/invalid-id');
    expect(404).toBe(invalidRes.statusCode);
  });
});