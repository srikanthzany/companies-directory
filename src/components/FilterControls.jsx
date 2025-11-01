import React, { useContext, useState, useEffect } from "react";
import { CompanyContext } from "../context/CompanyContext";

const FilterControls = () => {
  const { allCompanies, searchCriteria,setSearchCriteria } = useContext(CompanyContext);
  const [search, setSearch] = useState(searchCriteria.name);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchCriteria((prev) => ({ ...prev, name: search }))
    }, 500);
    return () => clearTimeout(timer);
  }, [search, setSearchCriteria]);

  const locations = [...new Set(allCompanies.map((c) => c.location))];
  const industries = [...new Set(allCompanies.map((c) => c.industry))];

  return (
    <div>
      <input type="text" placeholder="Search by name..." value={search} onChange={(e) => setSearch(e.target.value)}/>

      <select value={searchCriteria.location} onChange={(e) =>setSearchCriteria((prev) => ({ ...prev, location: e.target.value }))}>
        <option value="">All Locations</option>
        {locations.map((loc, i) => (<option key={i} value={loc}>{loc}</option>))}
      </select>

      <select value={searchCriteria.industry} onChange={(e) =>setSearchCriteria((prev) => ({ ...prev, industry: e.target.value }))}>
        <option value="">All Industries</option>
        {industries.map((ind, i) => (<option key={i} value={ind}>{ind}</option>))}
      </select>
    </div>
  );
};

export default FilterControls;
