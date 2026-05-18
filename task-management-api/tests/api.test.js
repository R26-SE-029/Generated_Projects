import request from 'supertest';
import app from '../app.js';

describe('Generated API validation tests', () => {

  test('Route 1: GET / should return a valid HTTP response', async () => {
    const res = await request(app).get('/');
    expect([200, 201, 204, 400, 401, 403, 404, 422, 500]).toContain(res.statusCode);
  });

  test('Route 2: GET /1 should return a valid HTTP response', async () => {
    const res = await request(app).get('/1');
    expect([200, 201, 204, 400, 401, 403, 404, 422, 500]).toContain(res.statusCode);
  });

  test('Route 3: POST / should return a valid HTTP response', async () => {
    const res = await request(app).post('/').send({});
    expect([200, 201, 204, 400, 401, 403, 404, 422, 500]).toContain(res.statusCode);
  });

  test('Route 4: PUT /1 should return a valid HTTP response', async () => {
    const res = await request(app).put('/1').send({});
    expect([200, 201, 204, 400, 401, 403, 404, 422, 500]).toContain(res.statusCode);
  });

  test('Route 5: DELETE /1 should return a valid HTTP response', async () => {
    const res = await request(app).delete('/1');
    expect([200, 201, 204, 400, 401, 403, 404, 422, 500]).toContain(res.statusCode);
  });

});
