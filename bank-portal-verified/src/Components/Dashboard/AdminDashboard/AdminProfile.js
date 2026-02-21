import React from "react";
import { Link } from "react-router-dom";
import SideNavBar from "../../Header/SideNavAdmin";
import '../../../css/Admin/Admin.css'

const AdminDashboard = () => {
    return (

        <div className="d-flex" id="wrapper">
            <SideNavBar />
            <div className="container-fluid mt-4">
                <div className="row admin-heading">
                    <div className="col d-flex">
                        <h2>Admin Profile</h2>
                    </div>
                </div>


                <form className="container profile p-5">
                    <div className="row">
                        <div className="col-xs-12 col-md-6 col-lg-6">
                            <label>First Name</label>
                            <input type="text" name="fname" required />
                        </div>
                        <div className="col-xs-12 col-md-6 col-lg-6">
                            <label>Last Name</label>
                            <input type="text" name="lname" required />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-xs-12 col-md-6 col-lg-4">
                            <label>Phone Number</label>
                            <input type="text" name="nationality" required />
                        </div>
                        <div className="col-xs-12 col-md-6 col-lg-4">
                            <label>Email Id</label>
                            <input type="text" name="nationality" required />
                        </div>
                        <div className="col-xs-12 col-md-6 col-lg-4">
                            <label>Date of Birth</label>
                            <input type="date" name="dob" required />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-xs-12 col-md-12 col-lg-12">
                            <label>Address line 1</label>
                            <input type="text" name="address" required />
                        </div>
                        <div className="col-xs-12 col-md-12 col-lg-12">
                            <label>Address line 2: <i>Optional</i></label>
                            <input type="text" name="address" required />
                        </div>
                        <div className="col-xs-12 col-md-12 col-lg-12">
                            <label>Address line 3: <i>Optional</i></label>
                            <input type="text" name="address" required />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-xs-12 col-md-6 col-lg-4">
                            <label>Nationality</label>
                            <input type="text" name="nationality" />
                        </div>
                        <div className="col-xs-12 col-md-6 col-lg-4">
                            <label>Password</label>
                            <input type="password" name="pwd" />
                        </div>
                        <div className="col-xs-12 col-md-6 col-lg-4">
                            <label>Confirm Password</label>
                            <input type="cpassword" name="cpwd" />
                        </div>
                    </div>
                    <div className="text-center">
                        <a className="btn btn-dark cancel">Cancel</a>
                        <Link to="/admin-dashboard">
                            <a className="btn btn-primary updated">Save</a>
                        </Link>
                    </div>
                </form>
            </div>
        </div>

    )
}

export default AdminDashboard;