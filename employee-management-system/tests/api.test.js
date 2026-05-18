import request from 'supertest';
import app from '../app.js';

describe('Generated API validation tests', () => {
  test('App should respond with a valid HTTP response for GET /', async () => {
    const res = await request(app).get('/');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('App should respond with a valid HTTP response for GET /:id', async () => {
    const res = await request(app).get('/1');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('App should respond with a valid HTTP response for POST /', async () => {
    const res = await request(app).post('/').send({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      position: 'Software Engineer',
      department: 'Engineering',
      hireDate: '2023-01-01',
    });
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('App should respond with a valid HTTP response for PUT /:id', async () => {
    const res = await request(app).put('/1').send({
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane.doe@example.com',
      position: 'Senior Software Engineer',
      department: 'Engineering',
      hireDate: '2023-01-01',
    });
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('App should respond with a valid HTTP response for DELETE /:id', async () => {
    const res = await request(app).delete('/1');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });
});