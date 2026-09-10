require("dotenv").config();
const mongoose = require("mongoose");
const Project = require("./server/models/Project");

const projects = [
  {
    title: "AuraFields",
    category: "CMR Hackfest 3.0",
    description: "Offline disaster communication network prototype.",
    technologies: ["Arduino", "ESP32", "LoRa", "Bluetooth"],
    image: "/assets/images/cmrproject5.jpeg",
    featured: true
  },
  {
    title: "Local Sustainability Podcast",
    category: "1M1B Green Internship",
    description: "A local sustainability podcast project focused on clean energy and community engagement.",
    technologies: ["Research", "Content", "Sustainability"],
    image: "/assets/images/1M1Bproject.png",
    featured: true
  },
  {
    title: "Open Source Journey",
    category: "GSSoC",
    description: "Open source contribution and collaborative development journey.",
    technologies: ["Git", "GitHub", "Python"],
    image: "/assets/images/githubrepositories.jpeg",
    featured: false
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Project.deleteMany({});
    await Project.insertMany(projects);
    console.log("Seeded projects");
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
