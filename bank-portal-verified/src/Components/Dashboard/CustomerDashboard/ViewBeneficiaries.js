import React, { useState, useEffect } from "react"
import Sidebar from './Sidebar'
import { Link } from "react-router-dom"
import '../../../css/dashboard.css'
import Axios from "axios";

const ViewBeneficiaries = () => {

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

    const url = `http://localhost:8080/api/transactions/details/${data.userAccountNumber}`;

    const [formData, setFormData] = useState([]);

    useEffect(() => {
        Axios.get(url)
            .then(res => {
                console.log(res.data);
                setFormData(res.data)
            })
            .catch(err => {
                console.log(err);
            })
    }, [url]);

    const handleTransfer = (beneficiary) => {

        const setCookie = (name, value, days) => {
            let expires = "";
            if (days) {
                let date = new Date();
                date.setTime(date.getTime() + (60 * 20 * 1000));
                expires = "; expires=" + date.toUTCString();
            }
            document.cookie = name + "=" + (value || "") + expires + "; path=/";
        }
        setCookie("beneficiaryData", JSON.stringify(beneficiary), 2);
        window.location.href="/make-transaction"
        
    }


    return (
        <>

            <Sidebar />
            <main>
                <div className="container-fluid mt-2">
                    <div className="accState m-4">
                        <p className="fw-bold my-4 ms-4">Add Beneficiary Details</p>
                        <div className="container my-4 border p-4">

                            <ul className="nav nav-tabs fw-bold active my-4">
                                <Link className="nav-link" to="/add-beneficiary">
                                    <span className="fa fa-caret-right me-2 text-info"></span>
                                    Add Beneficiary
                                </Link>
                                <Link className="nav-link active" to="/view-beneficiaries">
                                    <span className="fa fa-caret-right me-2 "></span>
                                    View All
                                </Link>
                            </ul>

                            {formData.length > 0 ? (
                                <table className="cardTable bg-white text-center">
                                    <thead>
                                        <tr>
                                            <th scope="col">Beneficiary ID</th>
                                            <th scope="col">Beneficiary Name</th>
                                            <th scope="col">Account Number</th>
                                            <th scope="col">Bank</th>
                                            <th scope="col">IFSC Code</th>
                                            <th scope="col">Branch</th>
                                            <th scope="col">Account Type</th>
                                            <th scope="col">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {formData.map(beneficiary => (
                                            <tr key={beneficiary.beneficiaryId}>
                                                <td>{beneficiary.beneficiaryId}</td>
                                                <td>{beneficiary.name}</td>
                                                <td>{beneficiary.beneAccountNumber}</td>
                                                <td>{beneficiary.bankName}</td>
                                                <td>{beneficiary.ifscCode}</td>
                                                <td>{beneficiary.branchName}</td>
                                                <td>{beneficiary.accountType}</td>
                                                <td>
                                                    <button className="btn btn-primary p-1 m-2 w-50" onClick={() => handleTransfer(beneficiary)}>Pay</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <p className="text-center">No beneficiary added</p>
                            )}

                        </div>
                    </div>
                </div>
            </main>

        </>
    )
}

export default ViewBeneficiaries;