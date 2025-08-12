import { deleteJob } from '../api';
import styles from './DeleteJob.module.css';

const DeleteJob = ({ jobs, refreshJobs }) => {
  const handleDelete = async (id) => {
    try {
      await deleteJob(id);
      refreshJobs();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={styles.jobsList}>
      {jobs.map((job) => (
        <div key={job._id} className={styles.jobCard}>
          <div className={styles.jobLeft}>
            <img
              src={job.company_logo || "https://via.placeholder.com/50"}
              alt={job.company}
              className={styles.companyLogo}
            />
            <div>
              {job.featured && <span className={styles.featured}>FEATURED</span>}
              <h3 className={styles.jobTitle}>{job.job_title}</h3>
              <p className={styles.company}>{job.company}</p>
              <div className={styles.jobTags}>
                {job.country && <span className={styles.tag}>{job.country}</span>}
                {job.salary && <span className={`${styles.tag} ${styles.salary}`}>💰 {job.salary}</span>}
                {job.location && <span className={styles.tag}>{job.location}</span>}
              </div>
            </div>
          </div>

          <div className={styles.jobRight}>
            <div className={styles.skills}>
              {job.skills?.map((skill, index) => (
                <span key={index} className={styles.skillTag}>
                  {skill}
                </span>
              ))}
            </div>
            <span className={styles.postedDate}>{job.posted_date}</span>
            <button className={styles.deleteButton} onClick={() => handleDelete(job._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DeleteJob;
