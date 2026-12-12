const mongoose = require('mongoose')

const ProjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  start: { type: Date, required: true },
  end: { type: Date },
  description: [{ type: String }],
  skills: [{ type: String }],
  demoUrl: String,
  imageUrl: String,
  sourceUrl: { type: String },
}, { timestamps: true })

module.exports = mongoose.models.Project || mongoose.model('Project', ProjectSchema)
