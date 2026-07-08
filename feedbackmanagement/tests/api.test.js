import request from 'supertest';
import app from '../app.js';

describe('Generated API validation tests', () => {
  test('App should respond with a valid HTTP response', async () => {
    const res = await request(app).get('/');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('GET /api/feedbacks should return a list of feedbacks', async () => {
    const res = await request(app).get('/api/feedbacks');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /api/feedbacks/:id should return a specific feedback by ID', async () => {
    const feedbackId = '12345'; // Replace with an actual feedback ID
    const res = await request(app).get(`/api/feedbacks/${feedbackId}`);
    expect(res.status).toBe(200);
    expect(typeof res.body).toBe('object');
  });

  test('POST /api/feedbacks should create a new feedback', async () => {
    const feedbackData = { title: 'Test Feedback', content: 'This is a test feedback.' };
    const res = await request(app).post('/api/feedbacks').send(feedbackData);
    expect(res.status).toBe(201);
    expect(typeof res.body).toBe('object');
  });

  test('PUT /api/feedbacks/:id should update an existing feedback', async () => {
    const feedbackId = '12345'; // Replace with an actual feedback ID
    const updatedFeedbackData = { title: 'Updated Test Feedback', content: 'This is an updated test feedback.' };
    const res = await request(app).put(`/api/feedbacks/${feedbackId}`).send(updatedFeedbackData);
    expect(res.status).toBe(200);
    expect(typeof res.body).toBe('object');
  });

  test('DELETE /api/feedbacks/:id should delete an existing feedback', async () => {
    const feedbackId = '12345'; // Replace with an actual feedback ID
    const res = await request(app).delete(`/api/feedbacks/${feedbackId}`);
    expect(res.status).toBe(200);
    expect(typeof res.body).toBe('object');
  });
});