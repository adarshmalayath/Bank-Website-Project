import React from "react"
import { Link } from "react-router-dom"
import Sidebar from './Sidebar'
import swal from "sweetalert";
import Axios from "axios";
import { useState,useEffect } from "react"
import '../../../css/dashboard.css'

const CardManage = () => {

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
        accountNumber:"",
        cardNumber:"",
        nameOnCard:"",
        cardExpiry:"",
        cardCvv:""
    })

    const onInputChange = (event) => {
        let dataS = {
            ...formData,
            accountNumber: data.userAccountNumber,
            [event.target.name]: event.target.value
        }
        setFormData(dataS)
    }

    const addCard = (event) => {

        event.preventDefault()
        const url = "http://localhost:8080/api/users/add-card-details";
        Axios.post(url, formData)
            .then(res => {
                console.log(res.data);
                swal({
                    title: "Registration Successful",
                    text: "Card Added Successfully",
                    icon: "success"
                })
            })
            .catch(err => {
                console.log(err);
                swal({
                    title: "Registration Unsuccessful!",
                    text: "Invalid Data",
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
                        <p className="fw-bold my-4 ms-4"><i className="fa fa-info-circle me-2"/>Add your cards</p>
                     

                        <div className="container my-4 border p-4">

                            <ul className="nav nav-tabs fw-bold active my-4">
                                <Link className="nav-link" to="/customer-view-card">                              
                                    <span className="fa fa-caret-right me-2 text-info"></span>
                                    Card Details       
                                </Link>
                                <Link className="nav-link active" to="/customer-card">                              
                                    <span className="fa fa-caret-right me-2"></span>
                                    Add Another Card       
                                </Link>
                                <Link className="nav-link" to="/customer-card-apply">                                                         
                                    <span className="fa fa-caret-right me-2 text-info"></span>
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
                                        <label><strong>ACCOUNT NUMBER</strong></label>
                                        <input type="text" className="mt-2" name="accountNumber" onChange={onInputChange} value={data.userAccountNumber} disabled/>
                                    </div>
                                    <div className="col">
                                        <label><strong>CARD NUMBER</strong></label>
                                        <input type="text" className="mt-2" name="cardNumber" onChange={onInputChange} required/>
                                    </div>
                                    <div className="col">
                                        <label><strong>NAME ON CARD</strong></label>
                                        <input type="text" className="mt-2" name="nameOnCard" onChange={onInputChange} required/>
                                    </div>
                                </div>
                                <div className="row mt-4">
                                        <div className="col">
                                            <strong>EXPIRATION</strong><input type="month" name="cardExpiry" onChange={onInputChange} className="mt-2" required/>
                                        </div>
                                        <div className="col">
                                            <label><strong>CVV</strong></label>
                                            <input type="text" className="mt-2" name="cardCvv" onChange={onInputChange} required/>
                                        </div>
                                </div>
                                <div className="text-center mt-4">
                                    <button type="submit" className="btn btn-primary mkTrans mx-4 mt-2 p-2" onClick={addCard}>
                                        Add Card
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

export default CardManage;