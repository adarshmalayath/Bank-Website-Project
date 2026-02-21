import React from "react"
import Sidebar from './Sidebar'
import { Link } from "react-router-dom";
import Axios from "axios";
import { useState,useEffect } from "react";
import swal from "sweetalert";
import '../../../css/dashboard.css'

const AddBeneficiary = () => {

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

    const [formData, setFormData] = useState({
        name: "",
        beneAccountNumber:"",
        userAccountNumber:"",
        ifscCode:"",
        bankName:"",
        branchName:"",
        accountType:"",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    })

    const onInputChange = (event) => {
        let saveData = {
            ...formData,
            userAccountNumber:data.userAccountNumber,
            [event.target.name]: event.target.value
        }

        setFormData(saveData)
    }

    const addBeneficiary = (event) => {

        event.preventDefault();
        const url = "http://localhost:8080/api/transactions/beneficiary";

        Axios.post(url, formData)
            .then(res => {
                console.log(res.data);
                swal({
                    title: "Registration Successful",
                    text:"Beneficiary Added Successfully",
                    icon: "success"
                })
                setFormData('')
            })
            .catch(err => {
                console.log(err);
                swal({
                    title: "Registration Unsuccessful!",
                    text: "Registration Failed!",
                    icon: "warning",
                    dangerMode: true,
                });
        })

    }

    return (
        <>

            <Sidebar />
            <main>
                <div className="container-fluid mt-2">
                    <div className="accState m-4">
                        <p className="fw-bold my-4 ms-4"><i className="fa fa-info-circle me-2"/>Add Beneficiary Details</p>
                        <div className="container my-4 border p-4">

                            <ul className="nav nav-tabs fw-bold active my-4">
                                <Link className="nav-link active" to="/add-beneficiary">                              
                                    <span className="fa fa-caret-right me-2"></span>
                                    Add Beneficiary      
                                </Link>
                                <Link className="nav-link" to="/view-beneficiaries">                              
                                    <span className="fa fa-caret-right me-2 text-info"></span>
                                    View All      
                                </Link>
                            </ul>

                            <form className="add">
                                <div className="row mt-4">
                                    <div className="col">
                                        <label><strong>BENEFICIARY NAME</strong></label>
                                        <input type="text" name="name" onChange={onInputChange} className="mt-2" />
                                    </div>
                                    <div className="col">
                                        <label><strong>ACCOUNT NUMBER</strong></label>
                                        <input type="text" name="beneAccountNumber" onChange={onInputChange} className="mt-2" />
                                    </div>
                                </div>
                                <div className="row mt-4">
                                    <div className="col">
                                        <strong>IFSC CODE</strong>
                                        <input type="text" name="ifscCode" onChange={onInputChange} className="mt-2" />
                                    </div>
                                    <div className="col">
                                        <label><strong>BANK NAME</strong></label>
                                        <input type="text" name="bankName" onChange={onInputChange} className="mt-2" />
                                    </div>
                                </div>
                                <div className="row mt-4">
                                    <div className="col">
                                        <strong>BRANCH NAME</strong>
                                        <input type="text" name="branchName" onChange={onInputChange} className="mt-2" />
                                    </div>
                                    <div className="col">
                                        <label><strong>ACCOUNT TYPE</strong></label>
                                        <select className="list-dt" name="accountType" onChange={onInputChange}>
                                        <option>Select Account Type</option>
                                        <option value="Savings">Savings</option>
                                        <option value="Current">Current</option>
                                        <option value="FixedDeposit">Fixed Deposit</option>
                                        <option value="SafeDepositLockers">Safe Deposit Lockers</option>
                                    </select>
                                    </div>
                                </div>
                                <div className="text-center mt-4">
                                    <button type="submit" className="btn btn-primary mkTrans mx-4 mt-2 p-2" onClick={addBeneficiary}>
                                        Add Account
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </main>

        </>
    )
}

export default AddBeneficiary;