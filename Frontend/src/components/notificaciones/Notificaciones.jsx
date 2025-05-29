import React from 'react';
import './Notificaciones.css';
import { PiTrashSimpleBold } from "react-icons/pi";
import { IoCloseOutline } from "react-icons/io5";

const Notificaciones = () => {
    return (
        <div className='notificaciones-container'>
            <div className='notificaciones-header'>
                <h3>Notificaciones</h3>
                <PiTrashSimpleBold className="notificaciones-header-icon"/>
            </div>
            <div className='notificaciones-data'>
                <ul>
                    <li>
                        <div className='notify-data'>
                            <div className='notify-data-title'>
                                <p>Titulo</p>
                                <IoCloseOutline className="notificaciones-data-icon"/>
                            </div>
                            <div  className='notify-data-subtitle'>
                                <p>22-04-2024&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;07:33AM</p>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Notificaciones;