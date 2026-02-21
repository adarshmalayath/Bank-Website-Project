import React, { useState, useEffect } from "react";
import "../../../css/dashboard.css";
import Axios from "axios";
import Sidebar from "./Sidebar";
import "../../../css/dashboard.css";

const ViewGoldLoanRequest = () => {
    const getCookie = (name) => {
        let nameEQ = name + "=";
        let ca = document.cookie.split(";");
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === " ") c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    };

    const [data, setData] = useState(getCookie("userData") || {});

    useEffect(() => {
        setData(JSON.parse(getCookie("userData")) || {});
    }, []);

    const requestUrl = "http://localhost:8080/api/admin/view-gold-loan-request"
    const [reqData, setReqData] = useState({});
    useEffect(() => {
        Axios.get(requestUrl)
            .then(res => {
                console.log(res.data);
                setReqData(res.data)
            })
            .catch(err => {
                console.log(err);
            })
    }, [requestUrl]);

    const url = `http://localhost:8080/api/admin/view-loan-applications/${data.userAccountNumber}`;

    const [formData, setFormData] = useState([]);

    useEffect(() => {
        Axios.get(url)
            .then((res) => {
                console.log(res.data);
                setFormData(res.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, [url]);

    return (
        <>
            <Sidebar />
            <div className="container-fluid mt-4">
                <div className="row">
                    <div>
                        <div className="container mt-4 viewAll">
                            <div className="col">
                                <h5 className="mb-4">Pending Loan Applications</h5>
                                {reqData.length > 0 ? (
                                    <table className="table bg-white shadow-sm table-hover">
                                        <thead>
                                            <tr>
                                                <th scope="col">Request Id</th>
                                                <th scope="col">Applied Date</th>
                                                <th scope="col">Customer Name</th>
                                                <th scope="col">Account Number</th>
                                                <th scope="col">No of jewels</th>
                                                <th scope="col">Jewel Weight</th>
                                                <th scope="col">Disburse Amount</th>
                                                <th scope="col" colSpan={2}>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {reqData.map(loan => (
                                                <tr key={loan.loanId}>
                                                    <td>{loan.loanId}</td>
                                                    <td>{loan.createdOn}</td>
                                                    <td>{loan.customerName}</td>
                                                    <td>{loan.userAccountNumber}</td>
                                                    <td>{loan.noOfJewels}</td>
                                                    <td>{loan.jewelWeight}</td>
                                                    <td>{loan.disburseAmount}</td>
                                                    <td>Pending...</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                ) : (
                                    <p className="text-center">No Applications Found</p>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div className="container-fluid mt-4">
                <div className="row">
                    <div>
                        <div className="container mt-4 viewAll">
                            <div className="col">
                            <h5 className="mb-4">Loan Applications Verified</h5>
                                {formData.length > 0 ? (
                                    <table className="table bg-white shadow-sm table-hover">
                                        <thead>
                                            <tr>
                                                <th scope="col">Request Id</th>
                                                <th scope="col">Applied Date</th>
                                                <th scope="col">No of jewels</th>
                                                <th scope="col">Jewel Weight</th>
                                                <th scope="col">Disburse Amount</th>
                                                <th scope="col">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {formData.map(loan => (
                                                <tr key={loan.loanId}>
                                                    <td>{loan.loanId}</td>
                                                    <td>{loan.createdOn}</td>
                                                    <td>{loan.noOfJewels}</td>
                                                    <td>{loan.jewelWeight}</td>
                                                    <td>{loan.disburseAmount}</td>
                                                    <td>{loan.requestStatus}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                ) : (
                                    <p className="text-center">No Accepted Applications</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
};

export default ViewGoldLoanRequest;