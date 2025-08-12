import Job from "../models/Job.js";

// Get all jobs
export const getJobs = async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
};

// Add job manually (if needed)
export const addJob = async (req, res) => {
  const job = new Job(req.body);
  await job.save();
  res.json(job);
};

// Update job
export const updateJob = async (req, res) => {
  const updated = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

// Delete job
export const deleteJob = async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ message: "Job deleted" });
};
