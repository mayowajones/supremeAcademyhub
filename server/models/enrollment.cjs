const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true, // "show me my courses" is a very common query
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
      index: true,
    },
    progress: {
      type: Number, // percentage 0-100
      default: 0,
      min: 0,
      max: 100,
    },
    completedLessons: [
      {
        type: mongoose.Schema.Types.ObjectId, // references lesson _id inside course.curriculum
      },
    ],
    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true } // createdAt effectively = enrolledAt
);

// A user can only enroll in a given course once — enforce it at the DB level,
// not just in application code, so a race condition can't create duplicates.
enrollmentSchema.index({ user: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('Enrollment', enrollmentSchema);
