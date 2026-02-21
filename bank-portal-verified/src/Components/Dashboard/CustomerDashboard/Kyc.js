import React, { useState, useEffect } from "react";
import Sidebar from './Sidebar';
import swal from "sweetalert";
import Axios from "axios";
import '../../../css/dashboard.css';

const Kyc = () => {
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

    const [aadharImg, setAadharImg] = useState(null);
    const [panImg, setPanImg] = useState(null);

    const handleAadharImgUpload = (event) => {
        const file = event.target.files[0];
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            setAadharImg(reader.result);
        };
    };

    const handlePanImgUpload = (event) => {
        const file = event.target.files[0];
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            setPanImg(reader.result);
        };
    };

    const addKyc = (event) => {
        event.preventDefault();
        const url = `http://localhost:8080/api/users/add-kyc/${data.userAccountNumber}`;

        const formData = new FormData();
        formData.append("aadharImg", dataURLtoFile(aadharImg, 'aadharImg.png'));
        formData.append("panImg", dataURLtoFile(panImg, 'panImg.png'));

        Axios.put(url, formData)
            .then(res => {
                console.log(res.data)
                setAadharImg(null)
                setPanImg(null)
                swal({
                    title: "Updated Successfully",
                    text: "You have registered your account",
                    icon: "success"
                })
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

    const dataURLtoFile = (dataurl, filename) => {
        const arr = dataurl.split(',');
        const mime = arr[0].match(/:(.*?);/)[1];
        const bstr = atob(arr[1]);
        let n = bstr.length;
        const u8arr = new Uint8Array(n);
        while (n--) {
            u8arr[n] = bstr.charCodeAt(n);
        }
        return new File([u8arr], filename, { type: mime });
    };

    return (
        <>
            <Sidebar />
            <main>
                <div className="container-fluid mt-2">
                    <p className="fw-bold mb-2 ms-4"><i className="fa fa-user me-2"></i> Welcome User</p>
                    <div className='alert alert-info m-4' role='alert'>Upload Aadhaar / PAN Docs ("Should be under 60KB")</div>
                    <div className="cur-bal bg-white p-4 m-4">
                        <div className="row">
                            <div className="col">
                                <p className="ms-2">Upload Aadhaar : </p> 
                                <input type="file" className="p-2" name="userAadharImg" onChange={handleAadharImgUpload} />
                                {aadharImg ? (
                                    <img src={aadharImg} alt="Aadhaar" className="mt-4" width="300"/>
                                ) : (
                                    ""
                                )}
                            </div>
                            <div className="col">
                                <p className="ms-2">Upload PAN : </p>
                                <input type="file" className="p-2" name="userPanImg" onChange={handlePanImgUpload}/>
                                {panImg ? (
                                    <img src={panImg} alt="PAN" className="mt-4" width="300"/>
                                ) : (
                                    ""
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="text-center">
                        <button className="btn btn-sm btn-primary text-center p-3 text-uppercase" onClick={addKyc}>Save Changes</button>
                    </div>
                </div>

            </main>
        </>
    );

}

export default Kyc;