import React, { createContext, useState, useEffect } from "react";

export const CompanyContext = createContext();

export const CompanyProvider = ({ children }) => {
    const [allCompanies, setAllCompanies] = useState([]);
    const [displayedResults, setDisplayedResults] = useState([]);
    const [searchCriteria, setSearchCriteria] = useState({name: "",location: "",industry: "" });
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;

    useEffect(() => {
        setIsLoading(true);
        setError(null);
        
        fetch("/data.json")
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch data");
                return res.json();
            })
            .then((data) => {
                setAllCompanies(data);
                setDisplayedResults(data);
                setIsLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setIsLoading(false);
            });
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            let result = allCompanies.filter((company) => {
                const matchesNames = company.name.toLowerCase().includes(searchCriteria.name.toLowerCase());
                const matchesLocation = company.location.toLowerCase().includes(searchCriteria.location.toLowerCase());
                const matchesIndustry = company.industry.toLowerCase().includes(searchCriteria.industry.toLowerCase());
                
                return matchesNames && matchesLocation && matchesIndustry;
            });
            setDisplayedResults(result);
            setCurrentPage(1);
        }, 300);
        
        return () => clearTimeout(timer);
    }, [searchCriteria, allCompanies]);
    
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentCompanies = displayedResults.slice(startIndex, startIndex + itemsPerPage);
    const totalPages = Math.ceil(displayedResults.length / itemsPerPage);

    const contextValue = {allCompanies,searchCriteria,setSearchCriteria,isLoading,currentCompanies,setCurrentPage,totalPages,currentPage,displayedResults,error};
    
    return (
        <CompanyContext.Provider value={contextValue}>
            {children}
        </CompanyContext.Provider>
    );
};
