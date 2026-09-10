const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: String,
  description: String,
  technologies: [String],
  image: String,
  github: String,
  demo: String,
  featured: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Project", projectSchema);
