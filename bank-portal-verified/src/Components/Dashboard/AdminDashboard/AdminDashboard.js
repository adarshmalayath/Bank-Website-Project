import React, { useState, useEffect } from "react";
import '../../../css/dashboard.css'
import SideNavBar from "../../Header/SideNavAdmin";
import Axios from "axios";

const AdminDashboard = () => {

    const url = "http://localhost:8080/api/users/user-datas"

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

        <div className="d-flex" id="wrapper">
            <SideNavBar />
            <div className="container-fluid mt-4">
                <div className="row admin-heading">
                    <div className="col d-flex">
                        <h2>Admin Dashboard</h2>
                    </div>
                </div>


                <div className="row">
                    <div className="viewAll">

                        <div className="col m-4">
                            <h5 className="mb-4">Recent Users</h5>
                            {formData.length > 0 ? (
                                <table className="table bg-white shadow-sm  text-center table-hover">
                                    <thead>
                                        <tr>
                                            <th scope="col">User Id</th>
                                            <th scope="col">Full Name</th>
                                            <th scope="col">Account Number</th>
                                            <th scope="col">Account Balance</th>
                                            <th scope="col">Email</th>
                                            <th scope="col">Phone</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {formData.map(users => (
                                            <tr key={users.userId}>
                                                <td>{users.userId}</td>
                                                <td>{users.userFirstName} {users.userLastName}</td>
                                                <td>{users.userAccountNumber}</td>
                                                <td>{users.balance}</td>
                                                <td>{users.email}</td>
                                                <td>{users.userContact}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <p className="text-center">No Users Found</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default AdminDashboard;