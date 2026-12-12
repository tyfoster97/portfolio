const mongoose = require('mongoose')

const ListSchema = new mongoose.Schema({
  name: { type: String, required: true },
  items: { type: mongoose.Schema.Types.Mixed, required: true },
}, { _id: false })

const AboutSchema = new mongoose.Schema({
  category: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  items: { type: mongoose.Schema.Types.Mixed, required: true },
}, { timestamps: true })

module.exports = mongoose.models.About || mongoose.model('About', AboutSchema)
