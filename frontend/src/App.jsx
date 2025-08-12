import { useEffect, useState } from "react";
import { getJobs } from "./api";
import AddEditJob from "./components/AddEditJob";
import DeleteJob from "./components/DeleteJob";
import FilterSortJob from "./components/FilterSortJob";

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = () => {
    getJobs()
      .then(res => {
        setJobs(res.data);
        setFilteredJobs(res.data);
      })
      .catch(err => console.error(err));
  };

  return (
    <div >
      <h1>Job Management</h1>
      <AddEditJob refreshJobs={fetchJobs} />
      <FilterSortJob jobs={jobs} setFilteredJobs={setFilteredJobs} />
      <DeleteJob jobs={filteredJobs} refreshJobs={fetchJobs} />
    </div>
  );
}
