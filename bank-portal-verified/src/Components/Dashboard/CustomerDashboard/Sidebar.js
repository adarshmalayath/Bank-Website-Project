import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import logo from '../../../img/bank_logo.png'
import '../../../css/dashboard.css'

const Sidebar = () => {

    const getCookie = (name) => {
        let nameEQ = name + "=";
        let ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    };

    const [data, setData] = useState(getCookie("userData") || {});

    useEffect(() => {
        setData(JSON.parse(getCookie("userData")) || {});
    }, []);

    return (
        <>
            <header>
                <div
                    id="sidebarMenu"
                    className="collapse d-lg-block sidebar bg-white collapse mt-4">
                    <div className="position-sticky">
                        <div className="list-group list-group-flush mx-3 mt-4">
                            <Link
                                to="/customer-dashboard"
                                className="mx-4 mb-2 py-2">
                                <i className="fas fa-tachometer-alt fa-fw me-3"></i><span>Dashboard</span>
                            </Link>
                            <Link
                                to="/customer-view-card"
                                className="mx-4 mb-2 py-2">
                                <i className="fas fa-credit-card fa-fw me-3"></i><span>Card Management</span>
                            </Link>
                            <Link
                                to="/transactions"
                                className="mx-4 mb-2 py-2">
                                <i className="fas fa-inr fa-fw me-3"></i><span>Account Statement</span>
                            </Link>
                            <Link
                                to="/kyc"
                                className="mx-4 mb-2 py-2">
                                <i class="fas fa-check-square fa-fw me-3"></i><span>KYC</span>
                            </Link>
                            <Link
                                to="/gold-loan-request"
                                className="mx-4 mb-2 py-2">
                                <i class="fa fa-file fa-fw me-3"></i><span>Gold Loan</span>
                            </Link>
                            <Link
                                to="/add-beneficiary"
                                className="mx-4 mb-2 py-2">
                                <i className="fas fa-user-plus fa-fw me-3"></i><span>Add Beneficiary</span>
                            </Link>
                            <Link
                                to="/customer-care"
                                className="mx-4 mb-2 py-2">
                                <i className="fas fa-phone fa-fw me-3"></i><span>Contact Us</span>
                            </Link>
                            <Link
                                to="/login"
                                className="mx-4 mb-2 py-2">
                                <i className="fas fa-power-off fa-fw me-3"></i><span>Logout</span>
                            </Link>
                        </div>
                    </div>
                </div>

                <nav
                    id="main-navbar"
                    className="navbar navbar-expand-lg navbar-light custNav fixed-top">

                    <div className="container-fluid">

                        <button
                            className="navbar-toggler" type="button"
                            data-bs-toggle="collapse" data-bs-target="#sidebarMenu" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <a className="mt-2" href="#">
                            <img
                                src={logo}
                                height="50" 
                                className="pb-2"/></a>
                        <ul className="navbar-nav ms-auto d-flex flex-row">
                            <li className="nav-item mx-2">
                                <a className="nav-link me-3 me-lg-0 fw-bold" href="#">
                                    <span id="text-transform">{data.userFirstName} {data.userLastName}</span>
                                </a>
                            </li>
                        </ul>
                        <img
                            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                            className="rounded-circle"
                            height="35"
                            width="35" />
                    </div>

                </nav>

            </header>

        </>

    )
}

export default Sidebar;