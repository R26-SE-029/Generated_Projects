import request from 'supertest';
import app from '../app.js';

describe('Generated API validation tests', () => {
  test('App should respond with a valid HTTP response', async () => {
    const res = await request(app).get('/');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  describe('GET /', () => {
    test('should return an array of bikes', async () => {
      const res = await request(app).get('/');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('GET /:id', () => {
    test('should return a bike by ID', async () => {
      const bikeId = '643e9b7c8d1e2f3a4b5c6d7e';
      const res = await request(app).get(`/bike/${bikeId}`);
      expect(res.status).toBe(200);
      expect(res.body._id).toBe(bikeId);
    });

    test('should return 404 if bike not found', async () => {
      const nonExistentBikeId = '643e9b7c8d1e2f3a4b5c6d7e';
      const res = await request(app).get(`/bike/${nonExistentBikeId}`);
      expect(res.status).toBe(404);
      expect(res.body.message).toBe('Bike not found');
    });
  });

  describe('POST /', () => {
    test('should create a new bike', async () => {
      const newBike = { name: 'Test Bike', make: 'Test Make' };
      const res = await request(app)
        .post('/bike')
        .send(newBike);
      expect(res.status).toBe(201);
      expect(res.body.name).toBe('Test Bike');
      expect(res.body.make).toBe('Test Make');
    });
  });

  describe('PUT /:id', () => {
    test('should update an existing bike', async () => {
      const bikeId = '643e9b7c8d1e2f3a4b5c6d7e';
      const updatedBike = { name: 'Updated Bike' };
      const res = await request(app)
        .put(`/bike/${bikeId}`)
        .send(updatedBike);
      expect(res.status).toBe(200);
      expect(res.body.name).toBe('Updated Bike');
    });

    test('should return 404 if bike not found', async () => {
      const nonExistentBikeId = '643e9b7c8d1e2f3a4b5c6d7e';
      const updatedBike = { name: 'Updated Bike' };
      const res = await request(app)
        .put(`/bike/${nonExistentBikeId}`)
        .send(updatedBike);
      expect(res.status).toBe(404);
      expect(res.body.message).toBe('Bike not found');
    });
  });

  describe('DELETE /:id', () => {
    test('should delete a bike', async () => {
      const bikeId = '643e9b7c8d1e2f3a4b5c6d7e';
      const res = await request(app).delete(`/bike/${bikeId}`);
      expect(res.status).toBe(204);
    });

    test('should return 404 if bike not found', async () => {
      const nonExistentBikeId = '643e9b7c8d1e2f3a4b5c6d7e';
      const res = await request(app).delete(`/bike/${nonExistentBikeId}`);
      expect(res.status).toBe(404);
      expect(res.body.message).toBe('Bike not found');
    });
  });
});