import React, { useState, useEffect } from 'react';
import './Tabla.css';
import { IoFilter } from "react-icons/io5";

const Tabla = ({ headers, data, renderRow, withFilter, onSelectionChange, selectable }) => {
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


    return (
        <div className="table-container">
            <table className="custom-table">
                <thead>
                    <tr>
                        {headers.map((header, index) => (
                            <th key={index}>
                                {header} {withFilter && <IoFilter />}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) => {
                        // const isSelected = selectable && selectedRows.includes(index);
                        // const rowProps = {
                        //     key: index,
                        //     onClick: () => handleRowClick(index),
                        //     className: isSelected ? 'selected-row' : ''
                        // };
                        return renderRow(row, index);
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default Tabla;
