const request = require('supertest');
const express = require('express');

// Setup the same Express app as in index.js
const app = express();
app.get('/', (req, res) => {
  res.send('Hello from Jenkins CI/CD with Node.js (No Docker)!');
});

describe('GET /', () => {
  it('should return greeting message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Hello from Jenkins CI/CD with Node.js (No Docker)!');
  });
});

