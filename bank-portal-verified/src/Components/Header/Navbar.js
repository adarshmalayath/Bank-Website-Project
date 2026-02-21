import React from "react";
import { Link } from "react-router-dom";
import logo from '../../img/bank_logo.png'

const Header = () => {

    return (
        <>

            <nav className="navbar navbar-expand-lg bg-white navbar-light sticky-top p-0 px-4 px-lg-5">

                <a href="#" className="navbar-brand d-flex align-items-center"></a>
                <Link className="nav-item nav-link" to="/">
                    <img className="img-fluid me-2" src={logo} width="50px" />
                </Link>

                <button className="navbar-toggler" id="navbarToggle" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="navbar-collapse collapse" id="navbarCollapse">
                    <div className="navbar-nav ms-auto py-4 py-lg-0">
                        <div className="nav-item dropdown nav">
                            <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Personal Banking</a>
                            <div className="dropdown-menu shadow-sm py-2">
                                <label>Accounts </label>
                                <li>
                                    <Link to="/Savings" className="dropdown-item">Savings</Link>
                                </li>
                                <li>
                                    <Link to="/Current" className="dropdown-item">Current</Link>
                                </li>
                                <li>
                                    <Link to="/FixedDeposits" className="dropdown-item">Fixed Deposits</Link>
                                </li>
                                <li>
                                    <Link to="/Lockers" className="dropdown-item">Safe Deposit Lockers</Link>
                                </li>
                                <label>Digital Access </label>
                                <li>
                                    <Link to="/DigitalServices" className="dropdown-item">Digital Services</Link>
                                </li>
                                <li>
                                    <Link to="/BalancePINGeneration" className="dropdown-item">Online Balance/PIN Generation</Link>
                                </li>
                                <li>
                                    <Link to="/BalanceEnquiry" className="dropdown-item">Balance Enquiry</Link>
                                </li>
                                <label>Loans</label>
                                <li>
                                    <Link to="/gold-loan" className="dropdown-item">Gold Loan</Link>
                                </li>
                                <li>
                                    <Link to="/home-loan" className="dropdown-item">Home Loan</Link>
                                </li>
                                <li>
                                    <Link to="/pers-loan" className="dropdown-item">Personal Loans</Link>
                                </li>
                                <li>
                                    <Link to="/agri-loan" className="dropdown-item">Agriculture loan</Link>
                                </li>
                                <label>Insurance</label>
                                <li>
                                    <Link to="/LifeInsurance" className="dropdown-item">Life Insurance</Link>
                                </li>
                                <li>
                                    <Link to="/GeneralInsurance" className="dropdown-item">General Insurance</Link>
                                </li>
                                <li>
                                    <Link to="/HealthInsurance" className="dropdown-item">Health Insurance</Link>
                                </li>
                                <label>KYC</label>
                                <li>
                                    <Link to="/KYCVerification" className="dropdown-item">KYC Verification</Link>
                                </li>
                                <li>
                                    <Link to="/UpdateKYC" className="dropdown-item">Update KYC</Link>
                                </li>
                                <label>Value Added Services</label>
                                <li>
                                    <Link to="/Aadhar" className="dropdown-item">Aadhaar Enrollment Centres</Link>
                                </li>
                                <li>
                                    <Link to="/Doorstep" className="dropdown-item">Doorstep Banking Services</Link>
                                </li>
                                <li>
                                    <Link to="/Donations" className="dropdown-item">Donations & Offerings</Link>
                                </li>
                                <li>
                                    <Link to="/ElectricityBillPayment" className="dropdown-item">Electricity Bill Payment</Link>
                                </li>
                                <li>
                                    <Link to="/PaymentServices" className="dropdown-item">Payment Services</Link>
                                </li>
                            </div>
                        </div>
                        <div className="nav-item dropdown nav">
                            <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">NRI Services</a>
                            <div className="dropdown-menu shadow-sm py-2">
                                <label>Accounts</label>
                                <li>
                                    <Link to="/NRO" className="dropdown-item">NRO Account</Link>
                                </li>
                                <li>
                                    <Link to="/NRE" className="dropdown-item">NRE Account</Link>
                                </li>
                                <li>
                                    <Link to="/FCNR" className="dropdown-item">FCNR Account</Link>
                                </li>
                                <li>
                                    <Link to="/RFC" className="dropdown-item">RFC Account</Link>
                                </li>

                                <label>Insurance</label>
                                <li>
                                    <Link to="/LifeInsurance" className="dropdown-item">Life Insurance</Link>
                                </li>
                                <li>
                                    <Link to="/GeneralInsurance" className="dropdown-item">General Insurance</Link>
                                </li>
                                <li>
                                    <Link to="/HealthInsurance" className="dropdown-item">Health Insurance</Link>
                                </li>

                                <label>Value Added Services</label>
                                <li>
                                    <Link to="/Doorstep" className="dropdown-item">Doorstep Banking Services</Link>
                                </li>
                                <li>
                                    <Link to="/Donations" className="dropdown-item">Donations & Offerings</Link>
                                </li>
                                <li>
                                    <Link to="/UpdateKYC" className="dropdown-item">Update-KYC</Link>
                                </li>

                                <label>Forex</label>
                                <li>
                                    <Link to="/RemittanceServices" className="dropdown-item">Remittance Services</Link>
                                </li>
                                <li>
                                    <Link to="/ForexRates" className="dropdown-item">Forex Rates</Link>
                                </li>
                                <li>
                                    <Link to="/IntegratedTreasury" className="dropdown-item">Integrated Treasury</Link>
                                </li>
                            </div>
                        </div>


                        <a href="/AgriculturalServices" className="nav-item nav-link">Agricultural Services</a>
                        <a href="/Business" className="nav-item nav-link">Business</a>

                        <div className="nav-item dropdown log-drop mt-3">
                            <button className="btn btn-primary text-white login px-3" type="button">
                                Login
                            </button>
                            <div className="dropdown-menu shadow-sm py-2">
                                <li>
                                    <Link to="/admin-login" className="dropdown-item mx-2 p-2">Admin</Link>
                                </li>
                                <li>
                                    <Link to="/login" className="dropdown-item mx-2 p-2">User</Link>
                                </li>
                            </div>
                        </div>

                    </div>
                </div>

            </nav>

        </>
    )

}

export default Header;