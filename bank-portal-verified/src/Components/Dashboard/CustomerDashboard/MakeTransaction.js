import React from "react"
import { useState, useEffect } from "react"
import Sidebar from './Sidebar'
import '../../../css/dashboard.css'
import Axios from "axios"
import { FaAngleLeft } from "react-icons/fa"
import swal from "sweetalert";

const MakeTransaction = () => {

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

    const [beneficiaryData, setBeneficiaryData] = useState(getCookie("beneficiaryData") || {});
    useEffect(() => {
        setBeneficiaryData(JSON.parse(getCookie("beneficiaryData")) || {});
    }, []);

    const [data, setData] = useState(getCookie("userData") || {});
    useEffect(() => {
        setData(JSON.parse(getCookie("userData")) || {});
    }, []);


    const [formData, setFormData] = useState({
        userAccountNumber:"",
        beneAccountNumber:"",
        transAmount:""
    })
    const [mail, setMail] = useState({
        to: "",
        subject: "",
        text: ""
    })

    const onInputChange = (event) => {
        let fData = {
            userAccountNumber:data.userAccountNumber,
            beneAccountNumber:beneficiaryData.beneAccountNumber,
            [event.target.name]: event.target.value
        }
        setFormData(fData);

        let emailData = {
            to: data.email,
            subject: "Transaction Successful",
            text: `An amount of ${formData.transAmount} Rupees debited from your account`
        }
        setMail(emailData)
    }

    const makeTransaction = (event) => {

        const url = "http://localhost:8080/api/transactions/debit"
        const mailUrl = "http://localhost:8080/api/email/notifications";

        event.preventDefault();
        console.log(mail)

        Axios.post(url,formData)
            .then(res => {
                console.log(res.data);
                swal({
                    title: "Transaction Successful",
                    text:"Amount debited your account",
                    icon: "success"
                }).then(() => {
                    Axios.post(mailUrl, mail)
                })
            })
            .catch(err => {
                console.log(err);
                swal({
                    title: "Transaction Failed",
                    text:"Amount debited not your account",
                    icon: "warning",
                    dangerMode: true,
                })
            })
    }

    return (
        <>

            <Sidebar />
            <main>
                <div className="container-fluid mt-2">
                    <a href="/view-beneficiaries" className="fw-bold mt-5"><span className="icon text-info me-1"><FaAngleLeft/></span>Go Back</a>
                    <div className="trans border bg-white p-4 mt-5">

                        <form className="form-card">
                            <p className="p mb-4 fw-bold">NEFT Transfer</p>

                            Name <input type="text" value={beneficiaryData.name} disabled/>
                            Account Number <input type="text" value={beneficiaryData.beneAccountNumber} disabled/>
                            IFSC Code <input type="text" value={beneficiaryData.ifscCode} disabled/>
                            Enter Amount <input type="text" className="mt-2" name="transAmount" onChange={onInputChange}/>
                            <div className="text-center">
                                <button type="submit" className="btn btn-primary mt-2 mkTrans" onClick={makeTransaction}>Make Transaction</button>
                            </div>
                        </form>

                    </div>
                </div>
            </main>
        </>
    )
}

export default MakeTransaction