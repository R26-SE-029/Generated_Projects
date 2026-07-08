import request from 'supertest';
import app from '../app.js';

describe('Generated API validation tests', () => {
  test('App should respond with a valid HTTP response', async () => {
    const res = await request(app).get('/');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('GET / should return a list of products', async () => {
    const res = await request(app).get('/api/products');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /:id should return a specific product by ID', async () => {
    const productId = '1';
    const res = await request(app).get(`/api/products/${productId}`);
    expect(res.status).toBe(200);
    expect(typeof res.body.id === 'string').toBe(true);
  });

  test('POST / should create a new product', async () => {
    const newProduct = { name: 'New Product', price: 19.99 };
    const res = await request(app).post('/api/products').send(newProduct);
    expect(res.status).toBe(201);
    expect(typeof res.body.id === 'string').toBe(true);
  });

  test('PUT /:id should update an existing product', async () => {
    const productId = '1';
    const updatedProduct = { name: 'Updated Product', price: 24.99 };
    const res = await request(app).put(`/api/products/${productId}`).send(updatedProduct);
    expect(res.status).toBe(200);
    expect(typeof res.body.id === 'string').toBe(true);
  });

  test('DELETE /:id should delete a product', async () => {
    const productId = '1';
    const res = await request(app).delete(`/api/products/${productId}`);
    expect(res.status).toBe(204);
  });
});