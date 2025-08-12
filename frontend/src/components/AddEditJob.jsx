import { useState } from 'react';
import { addJob } from '../api';
import styles from './AddEditJob.module.css';

const AddEditJob = ({ refreshJobs }) => {
  const [job, setJob] = useState({
    title: '',
    company: '',
    location: '',
    posting_date: '',
    job_type: ''
  });

  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addJob(job);
      refreshJobs();
      setJob({
        title: '',
        company: '',
        location: '',
        posting_date: '',
        job_type: ''
      });
    } catch (err) {
      console.error('Failed to add job:', err);
      alert('Failed to add job. Please try again.');
    }
  };

  return (
    <div className={styles.container}>
      {/* Navbar */}
      <header className={styles.navbar}>
        <h1 className={styles.logo}>Job Management</h1>
        <nav className={`${styles.navLinks} ${menuOpen ? styles.active : ''}`}>
          <button className={styles.navButton}>Dashboard</button>
          <button className={`${styles.navButton} ${styles.activeBtn}`}>Add Job</button>
          <button className={styles.navButton}>All Jobs</button>
        </nav>
        <div className={styles.menuIcon} onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
      </header>

      {/* Form */}
      <div className={styles.formWrapper}>
        <h2 className={styles.formTitle}>Add New Job Listing</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formRow}>
            <div className={styles.inputGroup}>
              <label className={styles.label}>Title</label>
              <input
                type="text"
                className={styles.input}
                placeholder="Software Engineer"
                value={job.title}
                onChange={(e) => setJob({ ...job, title: e.target.value })}
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Company</label>
              <input
                type="text"
                className={styles.input}
                placeholder="Tech Corp Inc."
                value={job.company}
                onChange={(e) => setJob({ ...job, company: e.target.value })}
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Location</label>
              <input
                type="text"
                className={styles.input}
                placeholder="San Francisco, CA or Remote"
                value={job.location}
                onChange={(e) => setJob({ ...job, location: e.target.value })}
                required
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.inputGroup}>
              <label className={styles.label}>Posting Date</label>
              <input
                type="date"
                className={styles.input}
                value={job.posting_date}
                onChange={(e) => setJob({ ...job, posting_date: e.target.value })}
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Job Type</label>
              <select
                className={styles.input}
                value={job.job_type}
                onChange={(e) => setJob({ ...job, job_type: e.target.value })}
                required
              >
                <option value="">Select job type</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
                <option value="Remote">Remote</option>
              </select>
            </div>
          </div>

          <div className={styles.buttonContainer}>
            <button type="submit" className={styles.submitButton}>
              Add Job
            </button>
          </div>
        </form>
      </div>

      {/* Footer */}
      <footer>
        <p className={styles.footerText}>
          © 2025 Job Management System. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default AddEditJob;
