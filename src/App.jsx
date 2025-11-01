import React, { useContext } from "react";
import { CompanyContext } from "./context/CompanyContext";
import FilterControls from "./components/FilterControls";
import CompaniesList from "./components/CompaniesList";
import "./App.css";

function App() {
  const { isLoading, error, currentPage, setCurrentPage, totalPages } = useContext(CompanyContext);

  return (
    <div>
      <header>
        <h1>Company Directory</h1>
        <p>Browse and filter Companies</p>
      </header>

      {isLoading ? (<h3>Loading companies...</h3>) 
      : error ? (<p>{error}</p>) :(
        <>
          <FilterControls />
          <CompaniesList />
          {totalPages > 1 && (
            <div>
              <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Previous
              </button>
              <span> Page {currentPage} of {totalPages} </span>
              <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
