import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({
  title: String,
  company: String,
  location: String,
  posting_date: String,
  job_type: String
});

export default mongoose.model("Job", JobSchema);
