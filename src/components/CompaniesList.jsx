import React, { useContext } from 'react';
import { CompanyContext } from '../context/CompanyContext';
import CompanyCard from './CompanyCard';

const CompaniesList = () => {
    const { currentCompanies } = useContext(CompanyContext);
    
    if (!currentCompanies || currentCompanies.length === 0) {
        return <p>No companies found</p>;
    }
    
    return (
        <div>
            {currentCompanies.map((company) => (
                <CompanyCard key={company.id} company={company} />
            ))}
        </div>
    );
}

export default CompaniesList;
