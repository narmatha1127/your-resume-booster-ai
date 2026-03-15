const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    githubUsername: { type: String, default: '' },
    college: { type: String, default: '' },
    yearOfStudy: { type: String, default: '' },
    linkedinUrl: { type: String, default: '' },
    skills: { type: [String], default: [] },
    readinessScore: { type: Number, default: 0 },
    githubScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

module.exports = mongoose.model('User', userSchema);
