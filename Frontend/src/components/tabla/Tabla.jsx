import React from 'react';
import './Tabla.css';
import { IoFilter } from "react-icons/io5";

const Tabla = ({ headers, data, renderRow, withFilter }) => {
    return (
        <div className="table-container">
            <table className="custom-table">
                <thead>
                    <tr>
                        {headers.map((header, index) => (
                            <th key={index}>
                                {header} { withFilter ? <IoFilter /> : null}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) => (
                        renderRow(row)
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Tabla;