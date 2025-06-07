import React, { useMemo, useEffect, useState } from 'react'; // Removed useState for sortConfig
import './Tabla.css';
import { IoFilter } from "react-icons/io5";
import { sortTableData } from '../../utils'; // Assuming utils.js is in the same folder or adjust path

const Tabla = ({ headers, data, setData, renderRow, withFilter, sortConfig, onRequestSort, onSelectionChange, selectable, isLoading }) => {
    const [selectedRows, setSelectedRows] = useState([]);
    const handleRowClick = (index) => {
        if (!selectable) return;
        const newSelected = selectedRows.includes(index)
            ? selectedRows.filter(i => i !== index)
            : [...selectedRows, index];
        setSelectedRows(newSelected);
    };

    useEffect(() => {
        if (selectable && typeof onSelectionChange === 'function') {
            const selectedData = selectedRows.map(index => data[index]);
            onSelectionChange(selectedData);
        }
    }, [selectedRows, data, onSelectionChange, selectable]);

    useEffect(() => {
        setSelectedRows([]);
    }, [data]);

    useMemo(() => {
        setData && setData(sortTableData(data, sortConfig));
    }, [sortConfig]);

    const getSortIndicatorClass = (headerDisplayOrKey) => {
        const dataAccessKey = (typeof headerDisplayOrKey === 'object' && headerDisplayOrKey.key)
            ? headerDisplayOrKey.key
            : String(headerDisplayOrKey).toLowerCase();

        if (!sortConfig || sortConfig.key !== dataAccessKey) {
            return '';
        }
        return sortConfig.direction === 'ascending' ? 'sort-asc-indicator' : 'sort-desc-indicator';
    };

    return (
        <div className="table-container">
            <table className="custom-table">
                <thead>
                    <tr>
                        {headers.map((headerItem, index) => {
                            if(withFilter){
                                const displayLabel = typeof headerItem === 'object' ? headerItem.name : headerItem;
                                const sortKeyForRequest = typeof headerItem === 'object' ? headerItem.key : headerItem;
                                const currentDataAccessKey = typeof headerItem === 'object' ? headerItem.key : String(headerItem).toLowerCase();

                                return (
                                    <th
                                        key={displayLabel || index}
                                        onClick={() => headerItem.sortable !== false && onRequestSort(sortKeyForRequest)} // Check if sortable
                                        className={`${getSortIndicatorClass(sortKeyForRequest)} ${headerItem.sortable === false ? 'no-sort' : ''}`}
                                    >
                                        {displayLabel}
                                        {(sortConfig && (sortConfig.key === currentDataAccessKey)) ? (
                                            <span className="sort-arrow">
                                                {sortConfig.direction === 'ascending' ? ' ▲' : ' ▼'}
                                            </span>
                                        ) : (withFilter && headerItem.sortable !== false && <IoFilter className="filter-icon-table" />)}
                                    </th>
                                );
                            }else{                                
                                const displayLabel = typeof headerItem === 'object' ? headerItem.name : headerItem;
                                return (
                                    <th key={index}>
                                        {displayLabel || headerItem}
                                    </th>
                                );
                            }
                        })}
                    </tr>
                </thead>
                <tbody>
                    {isLoading ? (
                        <tr>
                            <td colSpan={headers.length} className="table-loading-message">
                                <div className="loading-spinner"></div>
                            </td>
                        </tr>
                    ) : data.length === 0 ? (
                        <tr>
                            <td colSpan={headers.length} className="table-no-data-message">
                                No hay datos para mostrar.
                            </td>
                        </tr>
                    ) : (
                        data.map((row, index) => {
                            const isSelected = selectable && selectedRows.includes(index);
                            const rowProps = {
                                key: row.id || index, // Prefer a unique ID from the row data if available
                                onClick: () => handleRowClick(index),
                                className: isSelected ? 'selected-row' : ''
                            };
                            return renderRow(row, index, rowProps);
                        })
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Tabla;
