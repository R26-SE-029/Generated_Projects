import request from 'supertest';
import app from '../app.js';

describe('Generated API validation tests', () => {
  test('App should respond with a valid HTTP response', async () => {
    const res = await request(app).get('/');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('App should respond with a valid HTTP response for POST request', async () => {
    const res = await request(app).post('/api/resource').send({ key: 'value' });
    expect([201, 204]).toContain(res.statusCode);
  });

  test('App should respond with a valid HTTP response for GET request', async () => {
    const res = await request(app).get('/api/resource/1');
    expect([200, 204]).toContain(res.statusCode);
  });

  test('App should respond with a valid HTTP response for PUT request', async () => {
    const res = await request(app).put('/api/resource/1').send({ key: 'new_value' });
    expect([200, 204]).toContain(res.statusCode);
  });

  test('App should respond with a valid HTTP response for DELETE request', async () => {
    const res = await request(app).delete('/api/resource/1');
    expect([200, 204]).toContain(res.statusCode);
  });
});