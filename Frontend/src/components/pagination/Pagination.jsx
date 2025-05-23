import React from 'react';
import './Pagination.css'; // We'll create this CSS file next

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 0) {
        return null; // Don't render pagination if there are no pages
    }

    return (
        <div className="pagination-container">
            {[...Array(totalPages)].map((_, i) => (
                <button
                    key={i + 1}
                    onClick={() => onPageChange(i + 1)}
                    className={`page-button ${currentPage === i + 1 ? 'active' : ''}`}
                >
                    {i + 1}
                </button>
            ))}
        </div>
    );
};

export default Pagination;