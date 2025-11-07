// models/schema.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

/* ------------------- Course Schema ------------------- */
const courseSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    durationWeeks: {
      type: Number,
      required: [true, 'Duration in weeks is required'],
      min: [1, 'Course must be at least 1 week long']
    },
    instructor: {
      type: String,
      required: [true, 'Instructor name is required'],
      trim: true
    }
  },
  { versionKey: false }
);

/* ------------------- Student Schema ------------------- */
const studentSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/.+@.+\..+/, 'Please provide a valid email address']
    },
    enrollmentDate: {
      type: Date,
      default: Date.now
    },
    courses: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Course'
      }
    ]
  },
  { versionKey: false }
);

/* ------------------- Model Compilation ------------------- */
const Course = mongoose.model('Course', courseSchema);
const Student = mongoose.model('Student', studentSchema);

module.exports = { Course, Student };

