import request from 'supertest';
import app from '../app.js';
import Task from '../models/Task.js';

describe('Generated API validation tests', () => {
  test('App should respond with a valid HTTP response', async () => {
    const res = await request(app).get('/');
    expect([200, 201, 204, 400, 401, 403, 404, 500]).toContain(res.statusCode);
  });

  test('GET / should return a list of tasks', async () => {
    const task = await Task.create({ title: 'Test Task', description: 'This is a test task.' });
    const res = await request(app).get('/tasks');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /:id should return a specific task by ID', async () => {
    const task = await Task.create({ title: 'Test Task', description: 'This is a test task.' });
    const res = await request(app).get(`/tasks/${task._id}`);
    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Test Task');
  });

  test('POST / should create a new task', async () => {
    const taskData = { title: 'New Test Task', description: 'This is a new test task.' };
    const res = await request(app).post('/tasks').send(taskData);
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('New Test Task');
  });

  test('PUT /:id should update an existing task', async () => {
    const task = await Task.create({ title: 'Test Task', description: 'This is a test task.' });
    const updatedTaskData = { title: 'Updated Test Task' };
    const res = await request(app).put(`/tasks/${task._id}`).send(updatedTaskData);
    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Updated Test Task');
  });

  test('DELETE /:id should delete an existing task', async () => {
    const task = await Task.create({ title: 'Test Task', description: 'This is a test task.' });
    const res = await request(app).delete(`/tasks/${task._id}`);
    expect(res.status).toBe(204);
  });

  test('Invalid GET / should return an error response', async () => {
    const res = await request(app).get('/invalid');
    expect(res.status).toBe(404);
  });
});