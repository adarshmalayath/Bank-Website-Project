import React from "react";
import { Link } from "react-router-dom";
import '../../css/register.css';
import '../../js/script';
import Nav from '../Header/Navbar';
import Axios from "axios";
import { useState } from "react";
import swal from "sweetalert";

const Register = () => {
    

    const [errorMessage, setErrorMessage] = useState('');

    const [confirmPassword, setConfirmPassword] = useState({
        cPassword: ""
    });

    const [formData, setFormData] = useState({
        userFirstName: "",
        userLastName: "",
        userDOB: "",
        userNationality: "",
        password: "",
        userAddress: "",
        userGender: "",
        email: "",
        userContact: "",
        userAltContact: "",
        balance:"",
        userAadharNo: "",
        userPAN: "",
        userAccType: "",
        userBranchName: "",
        userAccountNumber: "",
        createdDate: new Date().toISOString().substring(0, 10),
        userIFSC: ""
    })
    const [mail, setMail] = useState({
        to: "",
        subject: "",
        text: ""
    })

    const onInputChange = (event) => {

        let data = {
            ...formData,
            balance:1000,
            [event.target.name]: event.target.value
        }
        setFormData(data)

        let passData = {
            [event.target.name]: event.target.value
        }
        setConfirmPassword(passData)

        let emailData = {
            ...mail,
            to: formData.email,
            subject: "Banker Account Registration",
            text: "Your are successfully registered to Banker"
        }
        setMail(emailData)
    }

    const addUser = (event) => {

        event.preventDefault();
        setErrorMessage('');

        const url = "http://localhost:8080/api/users/add-user";
        const mailUrl = "http://localhost:8080/api/email/notifications";

        if (!formData.email || !formData.password || !confirmPassword.cPassword) {
            setErrorMessage('Email, password and confirm password are required');
        } else if (formData.password.length < 8) {
            setErrorMessage('Password must be at least 8 characters long');
        } else if (formData.password != confirmPassword.cPassword) {
            setErrorMessage('passwords are not same');
        } else {
            Axios.post(url, formData)
            .then(res => {
                console.log(res.data);
                swal({
                    title: "Registration Successful",
                    text:"You have registered your account",
                    icon: "success"
                }).then(() => {
                    Axios.post(mailUrl, mail)
                    window.location.href = "/login";
                });
            })
            .catch(err => {
                console.log(err);
                swal({
                    title: "Registration Unsuccessful!",
                    text: "Check your credentials!",
                    icon: "warning",
                    dangerMode: true,
                });
            })
        }

    }


return (
    <>
        <Nav />

        <div className="container border signup">
            <h2 className="form-title mb-4">Sign up</h2>
            <form>
                <div className="row mt-6">
                    <div className="col">
                        <input type="text" className="mt-2" name="userFirstName" onChange={onInputChange} placeholder="Enter First Name" required />
                    </div>
                    <div className="col">
                        <input type="text" className="mt-2" name="userLastName" onChange={onInputChange} placeholder="Enter Last Name" required />
                    </div>
                </div>
                <div className="row mt-4">
                    <div className="col">
                        <input type="date" className="mt-2" name="userDOB" onChange={onInputChange} required />
                    </div>
                    <div className="col">
                        <input type="text" className="mt-2" name="userNationality" onChange={onInputChange} placeholder="Nationality" required />
                    </div>
                    <div className="col">
                        <select className="list-dt" id="gender" name="userGender" onChange={onInputChange} required>
                            <option>Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Others">Others</option>
                        </select>
                    </div>
                </div>
                <div className="row mt-4">
                    <div className="col">
                        <input type="email" className="mt-2" name="email" onChange={onInputChange} placeholder="Enter Email Id" required />
                    </div>
                    <div className="col">
                        <input type="text" className="mt-2" name="userContact" onChange={onInputChange} placeholder="Enter Contact" required />
                    </div>
                    <div className="col">
                        <input type="text" className="mt-2" name="userAltContact" onChange={onInputChange} placeholder="Enter Alternate Contact" required />
                    </div>
                </div>
                <div className="row mt-4">
                    <div className="col">
                        <input type="text" className="mt-2" name="userAddress" onChange={onInputChange} placeholder="Enter Address" required />
                    </div>
                </div>
                <div className="row mt-4">
                    <div className="col">
                        <input type="text" className="mt-2" name="userAadharNo" onChange={onInputChange} placeholder="Enter Aadhaar No" required />
                    </div>
                    <div className="col">
                        <input type="text" className="mt-2" name="userPAN" onChange={onInputChange} placeholder="Enter PAN No" required />
                    </div>
                    <div className="col">
                        <select className="list-dt" id="accType" name="userAccType" onChange={onInputChange} required>
                            <option>Select Account Type</option>
                            <option value="Savings">Savings</option>
                            <option value="Current">Current</option>
                            <option value="FixedDeposit">Fixed Deposit</option>
                            <option value="SafeDepositLockers">Safe Deposit Lockers</option>
                        </select>
                    </div>
                </div>
                <div className="row mt-4">
                    <div className="col">
                        <input type="text" className="mt-2" name="userAccountNumber" onChange={onInputChange} placeholder="Enter Account No" required />
                    </div>
                    <div className="col">
                        <input type="text" className="mt-2" name="userIFSC" onChange={onInputChange} placeholder="Enter IFSC Code" required />
                    </div>
                    <div className="col">
                        <input type="text" className="mt-2" name="userBranchName" onChange={onInputChange} placeholder="Enter Branch Name" required />
                    </div>
                </div>
                <div className="row mt-4">
                    <div className="col">
                        <input type="password" className="mt-2" name="password" onChange={onInputChange} placeholder="Enter Password" required />
                    </div>
                    <div className="col">
                        <input type="password" className="mt-2" name="cPassword" onChange={onInputChange} placeholder="Confirm Password" required />
                    </div>
                </div>
                <div className="text-center">
                    {errorMessage && <div className='alert alert-danger mt-3' role='alert'>{errorMessage}</div>}
                </div>
                <div className="form-group form-button text-center">
                    <Link className="btn btn-primary account my-4" id="signup" to="" onClick={addUser}>Submit</Link>
                </div>
            </form>
        </div>

    </>
)
}

export default Register;