import React from "react"
import { useState, useEffect } from "react"
import swal from "sweetalert";
import Axios from "axios";
import Sidebar from './Sidebar'
import '../../../css/dashboard.css'

const UpdateCustomerDate = () => {

    const [editMode, setEditMode] = useState(false);

    const [formData, setFormData] = useState({
        userAddress: "",
        userContact: "",
        userAltContact: "",
    })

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

    const updateData = () => {
        setEditMode(true);
    }

    const handleFormData = (event) => {
        let Data = {
            ...formData,
            [event.target.name]: event.target.value
        }
        setFormData(Data);
    };

    const saveData = (event) => {
        
        let email = data.email;
        const url = `http://localhost:8080/api/users/user-update/${email}`;

        Axios.put(url, formData)
        .then(res => {
            console.log(res.data);
            setFormData(res.data);
            swal({
                title: "Updated Succesfully",
                text:"You have registered your account",
                icon: "success"
              }).then(() => {
                window.location.href = "/login"; 
              }); 
        })
        .catch(err => {
            console.log(err);
            swal({
                title: "Not Updated",
                text: "Invalid Data!",
                icon: "warning",
                dangerMode: true,
            });
        })
    }

    return (
        <>
            <Sidebar />
            <main>
                {/* Dashboard start*/}
                <div className="container-fluid mt-2">
                    <p className="fw-bold mb-2 ms-4"><i className="fa fa-user me-2"></i> Welcome User</p>
                    <div className='alert alert-info m-4' role='alert'>Only Contact, Alternate Contact and Address can be updated !!!</div>
                    <div className="cur-bal bg-white p-4 m-4">
                        <form className="p-4">
                            <div className="row mt-6">
                                <div className="col">
                                    <label className="fw-bold">Account Created On : </label>
                                    <label className="mt-2 ms-2">{data.createdDate}</label>
                                </div>
                                <div className="col">
                                    <label className="fw-bold">Account Holder Name : </label>
                                    <label id="text-transform" className="mt-2 ms-2">{data.userFirstName} {data.userLastName}</label>
                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col">
                                    <label className="fw-bold">Date of Birth : </label>
                                    <label className="mt-2 ms-2">{data.userDOB}</label>
                                </div>
                                <div className="col">
                                    <label className="fw-bold">Gender : </label>
                                    <label id="text-transform" className="mt-2 ms-2">{data.userGender}</label>
                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col">
                                    <label className="fw-bold">Nationality : </label>
                                    <label id="text-transform" className="mt-2 ms-2">{data.userNationality}</label>
                                </div>
                                <div className="col">
                                    <label className="fw-bold">Email : </label>
                                    <label className="mt-2 ms-2">{data.email}</label>
                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col">
                                    <label className="fw-bold">Address : </label>
                                    {editMode ? (
                                        <input
                                        type="text"
                                        name="userAddress"
                                        onChange={handleFormData}
                                        />
                                    ) : (
                                        <label className="mt-2 ms-2">{data.userAddress}</label>
                                    )}
                                </div>
                                <div className="col">
                                    <label className="fw-bold">Contact : </label>
                                    {editMode ? (
                                        <input
                                        type="text"
                                        name="userContact"
                                        onChange={handleFormData}
                                        />
                                    ) : (
                                        <label className="mt-2 ms-2">{data.userContact}</label>
                                    )}
                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col">
                                    <label className="fw-bold">Alternate Contact : </label>
                                    {editMode ? (
                                        <input
                                        type="text"
                                        name="userAltContact"
                                        onChange={handleFormData}
                                        />
                                    ) : (
                                        <label className="mt-2 ms-2">{data.userAltContact}</label>
                                    )}
                                </div>
                                <div className="col">
                                    <label className="fw-bold">Aadhaar Number : </label>
                                    <label className="mt-2 ms-2">{data.userAadharNo}</label>
                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col">
                                    <label className="fw-bold">PAN : </label>
                                    <label className="mt-2 ms-2">{data.userPAN}</label>
                                </div>
                                <div className="col">
                                    <label className="fw-bold">Password : </label>
                                    <label className="mt-2 ms-2">********</label>
                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col">
                                    <label className="fw-bold">Account Type : </label>
                                    <label id="text-transform" className="mt-2 ms-2">{data.userAccType}</label>
                                </div>
                                <div className="col">
                                    <label className="fw-bold">Account Number: </label>
                                    <label className="mt-2 ms-2">{data.userAccountNumber}</label>
                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col">
                                    <label className="fw-bold">IFSC Code : </label>
                                    <label className="mt-2 ms-2">{data.userIFSC}</label>
                                </div>
                                <div className="col">
                                    <label className="fw-bold">Branch Name : </label>
                                    <label id="text-transform" className="mt-2 ms-2">{data.userBranchName}</label>
                                </div>
                            </div>
                            <div className="form-group form-button text-center mt-4">
                                <button type="button" className="btn btn-primary my-4 account" onClick={updateData}>Update</button>
                                <button type="button" className="btn btn-primary my-4 account mx-4" onClick={saveData}>Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>

        </>
    )

}

export default UpdateCustomerDate;