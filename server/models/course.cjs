const mongoose = require('mongoose');

// Embedded sub-document — lessons never exist outside a course,
// and a course's curriculum is always fetched together with it.
const lessonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    videoUrl: { type: String, trim: true },
    duration: { type: Number, default: 0 }, // in minutes
    order: { type: Number, required: true }, // controls display sequence
    isFreePreview: { type: Boolean, default: false },
  },
  { _id: true } // keep _id so lessons can be individually referenced (e.g. "mark as complete")
);

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    description: {
      type: String,
      required: true,
    },
    thumbnail: {
      type: String, // URL to hosted image
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
      index: true, // filtering by category is a core query — needs an index
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
    },
    tags: [{ type: String, trim: true, lowercase: true }],
    curriculum: [lessonSchema],

    ratingAverage: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
      set: (val) => Math.round(val * 10) / 10,
    },
    ratingCount: {
      type: Number,
      default: 0,
    },
    enrolledCount: {
      type: Number,
      default: 0,
    },

    isPublished: {
      type: Boolean,
      default: false,
      index: true, // draft courses shouldn't be scanned on every public query
    },
  },
  { timestamps: true }
);

courseSchema.index({ title: 'text', description: 'text', tags: 'text' });
courseSchema.index({ category: 1, isPublished: 1 });

module.exports = mongoose.model('Course', courseSchema);
