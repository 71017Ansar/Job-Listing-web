const FilterSortJob = ({ jobs, setFilteredJobs }) => {
  const handleFilter = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = jobs.filter(job => 
      job.title.toLowerCase().includes(searchTerm) ||
      job.company.toLowerCase().includes(searchTerm) ||
      job.location.toLowerCase().includes(searchTerm)
    );
    setFilteredJobs(filtered);
  };

  return (
    <div style={{ margin: "20px 0", textAlign: "center" }}>
      <input
        type="text"
        placeholder="Search jobs..."
        onChange={handleFilter}
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          fontSize: "16px",
          width: "250px"
        }}
      />
    </div>
  );
};

export default FilterSortJob;
