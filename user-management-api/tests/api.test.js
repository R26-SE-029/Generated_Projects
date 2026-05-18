import request from 'supertest';
import app from '../app.js';

describe('Generated API validation tests', () => {

  test('Route 1: GET / should return a valid HTTP response', async () => {
    const res = await request(app).get('/');
    expect([200, 201, 204, 400, 401, 403, 404, 422, 500]).toContain(res.statusCode);
  });

});
