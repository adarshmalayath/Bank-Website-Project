import React from "react";
import { Link } from "react-router-dom";
import Axios from "axios";
import { useState, useEffect } from "react";
import swal from "sweetalert";
import Sidebar from '../Sidebar';
import '../../../../css/dashboard.css'

const CardApply = () => {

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
        cardHolderName: "",
        accountNumber: "",
        email: "",
        contact: "",
        branchName: "",
        cardType: "",
        appliedAt: new Date().toISOString().substring(0, 10),
    })

    const onInputChange = (event) => {

        let dataS = {
            ...formData,
            cardHolderName: `${data.userFirstName} ${data.userLastName}`,
            accountNumber: data.userAccountNumber,
            email: data.email,
            contact: data.userContact,
            branchName: data.userBranchName,
            [event.target.name]: event.target.value
        }
        setFormData(dataS)
    }

    const sendRequest = (event) => {
        event.preventDefault();
        const url = "http://localhost:8080/api/admin/customer-card-request";
        Axios.post(url, formData)
            .then(res => {
                console.log(res.data);
                swal({
                    title: "Registration Successful",
                    text: "Card Request Successful",
                    icon: "success"
                })
            })
            .catch(err => {
                console.log(err);
                swal({
                    title: "Registration Unsuccessful!",
                    text: "Card Request Unsuccessful",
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
                        <p className="fw-bold my-4 ms-4"><i className="fa fa-info-circle me-2"/>Manage your credit cards</p>

                        <div className="container my-4 border p-4">

                            <ul className="nav nav-tabs active fw-bold my-4 ">
                                <Link className="nav-link" to="/customer-view-card">
                                    <span className="fa fa-caret-right me-2 text-info"></span>
                                    Card Details
                                </Link>
                                <Link className="nav-link" to="/customer-card">
                                    <span className="fa fa-caret-right me-2 text-info"></span>
                                    Add Another Card
                                </Link>
                                <Link className="nav-link active" to="/customer-card-apply">
                                    <span className="fa fa-caret-right me-2"></span>
                                    Apply for Card
                                </Link>
                                <Link className="nav-link" to="/customer-cheque-apply">                                                         
                                    <span className="fa fa-caret-right me-2 text-info"></span>
                                    Apply for Cheque Book                                    
                                </Link>
                            </ul>

                            <form className="container my-4">
                                <div className="row mt-4">
                                    <div className="col">
                                        <label><strong>ACCOUNT HOLDER NAME</strong></label>
                                        <input type="text" name="cardHolderName" className="mt-2" value={`${data.userFirstName} ${data.userLastName}`} disabled />
                                    </div>
                                    <div className="col">
                                        <label><strong>ACCOUNT NUMBER</strong></label>
                                        <input type="text" name="accountNumber" className="mt-2" value={data.userAccountNumber} disabled />
                                    </div>
                                    <div className="col">
                                        <label><strong>EMAIL</strong></label>
                                        <input type="email" name="email" className="mt-2" value={data.email} disabled />
                                    </div>
                                </div>
                                <div className="row mt-4">
                                    <div className="col">
                                        <label><strong>CONTACT</strong></label>
                                        <input type="text" name="contact" className="mt-2" value={data.userContact} disabled />
                                    </div>
                                    <div className="col">
                                        <label><strong>BRANCH NAME</strong></label>
                                        <input type="text" name="branchName" className="mt-2" value={data.userBranchName} disabled />
                                    </div>
                                    <div className="col add">
                                        <label><strong>CARD TYPE</strong></label>
                                        <select className="list-dt" id="card" name="cardType" onChange={onInputChange} required>
                                            <option>select</option>
                                            <option value="InternationalCreditCard">International Credit Card</option>
                                            <option value="EPayCreditCard">E-Pay Credit Card</option>
                                            <option value="PremiumCreditCard">Premium Credit Card</option>
                                            <option value="ExclusiveGoldCreditCard">Exclusive Gold Credit Card</option>
                                            <option value="TransparentCreditCard">Transparent Credit Card</option>
                                            <option value="ExclusiveDebitCard">Exclusive Debit Card</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="text-center mt-4">
                                    <button type="submit" className="btn btn-primary mkTrans mx-4 mt-2 p-2" onClick={sendRequest}>
                                        Click to apply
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

export default CardApply;