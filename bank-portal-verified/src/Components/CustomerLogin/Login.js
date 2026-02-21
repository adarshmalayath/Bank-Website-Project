import React from "react";
import { Link } from "react-router-dom";
import Nav from '../Header/Navbar';
import '../../css/login.css';
import { useState } from "react";
import Axios from "axios";
import img_1 from "../../img/L3.gif"
import swal from "sweetalert";


const CustomerLogin = () => {

    const setCookie = (name, value, days) => {
        let expires = "";
        if (days) {
            let date = new Date();
            date.setTime(date.getTime() + (60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + (value || "") + expires + "; path=/";

        // setTimeout(function() {
        //     if (!document.cookie.includes(name + "=")) {
        //         window.location.href = "/login";
        //     }
        // }, 60 * 20 * 1000);
    }


    const [errorMessage, setErrorMessage] = useState('');

    const [formData, setFormData] = useState({
        userName: "",
        password: ""
    })
    
    const [mail, setMail] = useState({
        to: "",
        subject: "",
        text: ""
    })


    const onInputChange = (event) => {
        let data = {
            ...formData,
            [event.target.name]: event.target.value
        }
        setFormData(data)

        let emailData = {
            ...mail,
            to: formData.userName,
            subject: "Login verification",
            text: "Login detected from this Account"
        }
        setMail(emailData)
    }

    const LoginUser = (event) => {

        const url = "http://localhost:8080/api/users/login";
        const urlAuth = "http://localhost:8080/api/users/authenticate";
        const mailUrl = "http://localhost:8080/api/email/notifications";

        event.preventDefault();
        setErrorMessage('');

        if (!formData.userName || !formData.password) {
            setErrorMessage('Email and password are required');
        } else if (!/\S+@\S+\.\S+/.test(formData.userName)) {
            setErrorMessage('Invalid email address');
            if (formData.password.length < 8){
                setErrorMessage('Invalid Credentials');
            }
        } else if (formData.password.length < 8) {
            setErrorMessage('Password must be at least 8 characters long');
        } else {
            // send post request using axios
            Axios.post(url, formData)
                .then(res => {
                    const token = res.data.token;
                    setCookie("token", token, 7);

                    const authConfig = {
                        headers: { Authorization: `Bearer ${token}` },
                    };

                    Axios.get(urlAuth, authConfig)
                        .then(res => {
                            console.log(res);
                            setFormData(res.data);
                            swal({
                                title: "Login Successful",
                                text: "You have logged in to your account",
                                icon: "success"
                            })
                            .then(() => {
                                Axios.post(mailUrl, mail)
                                window.location.href = "/customer-dashboard"
                                setCookie("userData", JSON.stringify(res.data), 7);
                            });
                        })
                        .catch(error => {
                            console.log(error);
                            swal({
                                title: "Login Failed!",
                                text: "Check your credentials!",
                                icon: "warning",
                                dangerMode: true,
                            });
                        });
                })
                .catch(error => {
                    console.log(error);
                });
        }
    }

    return (
        <>
            <Nav />
            <div className="container signin-content">
                <div className="signin-image">
                    <img src={img_1} alt="" id="image"/>
                </div>
                <div className="signin-form">
                    <h2 className="form-title h2 mb-4">User Login</h2>
                    <form>
                        <div className="form-group">
                            <div className="input-icon">
                                <i className="fas fa-envelope"></i>
                                <input type="email" name="userName" id="userName" autoComplete="userName" placeholder="Email" onChange={onInputChange} />
                            </div>
                        </div>
                        <div className="form-group">
                            <div className="input-icon">
                                <i className="fas fa-lock"></i>
                                <input type="password" name="password" id="password" autoComplete="current-password" placeholder="Password" onChange={onInputChange} />
                            </div>
                        </div>
                        <div className="text-center">
                            {errorMessage && <div className='alert alert-danger mt-3' role='alert'>{errorMessage}</div>}
                        </div>
                        <div className="form-group form-button">
                            <Link className="btn btn-primary w-100 account" id="signup" to="" onClick={LoginUser}>LOGIN</Link>
                            <Link to="/ResetPassword" className="signup-image-link text-secondary mt-4">Forgot Password?</Link>
                        </div>
                        <div className="login-or">
                            <hr className="hr-or" />
                            <span className="span-or">or</span>
                        </div>
                        <div className="form-group form-button">
                            <Link to="/register" id="signup" className="btn btn-primary account mt-4 w-100">CREATE A NEW ACCOUNT</Link>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default CustomerLogin;