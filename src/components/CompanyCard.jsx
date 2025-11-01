import React from "react";

const CompanyCard = ({ company }) => {
  return (
    <div className="card">
      <h3>{company.name}</h3>
      <span>{company.industry}</span>
      <p><bold>Location:</bold> {company.location}</p>
      <p><bold>Employees:</bold> {company.employees || "Not Applicable"}</p>
      
    </div>
  );
};

export default CompanyCard;
