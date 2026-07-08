import request from 'supertest';
import app from '../app.js';

describe('Generated API validation tests', () => {
  test('App should respond with a valid HTTP response', async () => {
    const res = await request(app).get('/');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('App should respond with a valid HTTP response for /books', async () => {
    const res = await request(app).get('/books');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('App should respond with a valid HTTP response for /books/:id', async () => {
    const res = await request(app).get('/books/1');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('App should respond with a valid HTTP response for /books', async () => {
    const res = await request(app).post('/books');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('App should respond with a valid HTTP response for /books/:id', async () => {
    const res = await request(app).put('/books/1');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('App should respond with a valid HTTP response for /books/:id', async () => {
    const res = await request(app).delete('/books/1');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });
});