import React from "react";
import { Link } from "react-router-dom";
import Sidebar from '../Sidebar';
import swal from "sweetalert";
import Axios from "axios";
import { useState, useEffect } from "react"
import '../../../../css/dashboard.css'

const ViewCards = () => {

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


    const url = `http://localhost:8080/api/users/view-card-details/${data.userAccountNumber}`;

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

    return (

        <>

            <Sidebar />
            <main>
                <div className="container-fluid mt-2">
                    <div className="accState m-4">
                        <p className="fw-bold my-4 ms-4"><i className="fa fa-info-circle me-2"/>Manage your cards</p>

                        <div className="container my-4 border p-4">

                            <ul className="nav nav-tabs fw-bold active my-4">
                                <Link className="nav-link active" to="/customer-view-card">
                                    <span className="fa fa-caret-right me-2"></span>
                                    Card Details
                                </Link>
                                <Link className="nav-link" to="/customer-card">
                                    <span className="fa fa-caret-right me-2 text-info"></span>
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
                            {formData.length > 0 ? (
                                <table className="cardTable bg-white text-center">
                                    <thead>
                                        <tr>
                                            <th scope="col">Card ID</th>
                                            <th scope="col">Card Number</th>
                                            <th scope="col">Account Number</th>
                                            <th scope="col">Name</th>
                                            <th scope="col">Expiration</th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {formData.map(card => (
                                            <tr key={card.cardId}>
                                                <td>{card.cardId}</td>
                                                <td>{card.cardNumber}</td>
                                                <td>{card.accountNumber}</td>
                                                <td>{card.nameOnCard}</td>
                                                <td>{card.cardExpiry}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <p className="text-center">No card added</p>
                            )}
                        </div>

                    </div>
                </div>
            </main>
        </>

    )
}

export default ViewCards;