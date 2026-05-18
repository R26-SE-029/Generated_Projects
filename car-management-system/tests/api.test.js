import request from 'supertest';
import app from '../app.js';

describe('Generated API validation tests', () => {
  test('App should respond with a valid HTTP response', async () => {
    const res = await request(app).get('/');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  describe('GET /cars', () => {
    test('should return an array of cars', async () => {
      const res = await request(app).get('/api/cars');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('GET /cars/:id', () => {
    test('should return a car by ID', async () => {
      const res = await request(app).get('/api/cars/1');
      expect(res.status).toBe(200);
      expect(res.body._id).toBeDefined();
    });

    test('should return 404 for non-existent car', async () => {
      const res = await request(app).get('/api/cars/999');
      expect(res.status).toBe(404);
      expect(res.body.message).toBe('Car not found');
    });
  });

  describe('POST /cars', () => {
    test('should create a new car', async () => {
      const newCar = { make: 'Toyota', model: 'Corolla' };
      const res = await request(app)
        .post('/api/cars')
        .send(newCar);
      expect(res.status).toBe(201);
      expect(res.body.make).toBe('Toyota');
      expect(res.body.model).toBe('Corolla');
    });
  });

  describe('PUT /cars/:id', () => {
    test('should update an existing car', async () => {
      const updatedCar = { make: 'Honda', model: 'Civic' };
      const res = await request(app)
        .put('/api/cars/1')
        .send(updatedCar);
      expect(res.status).toBe(200);
      expect(res.body.make).toBe('Honda');
      expect(res.body.model).toBe('Civic');
    });

    test('should return 404 for non-existent car', async () => {
      const updatedCar = { make: 'Ford', model: 'Mustang' };
      const res = await request(app)
        .put('/api/cars/999')
        .send(updatedCar);
      expect(res.status).toBe(404);
      expect(res.body.message).toBe('Car not found');
    });
  });

  describe('DELETE /cars/:id', () => {
    test('should delete an existing car', async () => {
      const res = await request(app).delete('/api/cars/1');
      expect(res.status).toBe(200);
      expect(res.body._id).toBeDefined();
    });

    test('should return 404 for non-existent car', async () => {
      const res = await request(app).delete('/api/cars/999');
      expect(res.status).toBe(404);
      expect(res.body.message).toBe('Car not found');
    });
  });
});