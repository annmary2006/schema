// index.js
const express = require('express');
const mongoose = require('mongoose');
const { resolve } = require('path');
const { Course, Student } = require('./models/schema');

const app = express();
const port = process.env.PORT || 3010;

// Middlewares
app.use(express.json());           // parse JSON bodies
app.use(express.static('static')); // serve static assets (css/js/images)

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/course-enrollment';
mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Serve the starter HTML
app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
});

/* ------------------- API Routes ------------------- */

// Create a course
app.post('/api/courses', async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ error: err.message, details: err.errors || err.code });
  }
});

// List courses
app.get('/api/courses', async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

// Create a student
app.post('/api/students', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    if (err.code === 11000) {
      // duplicate key (unique email) error
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(400).json({ error: err.message, details: err.errors });
  }
});

// List students (with courses populated)
app.get('/api/students', async (req, res) => {
  const students = await Student.find().populate('courses');
  res.json(students);
});

// Get single student by id (populated)
app.get('/api/students/:id', async (req, res) => {
  try {
    const s = await Student.findById(req.params.id).populate('courses');
    if (!s) return res.status(404).json({ error: 'Student not found' });
    res.json(s);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Generic error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});