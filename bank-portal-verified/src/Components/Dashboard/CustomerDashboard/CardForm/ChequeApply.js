import React from "react";
import { Link } from "react-router-dom";
import Axios from "axios";
import { useState, useEffect } from "react";
import swal from "sweetalert";
import Sidebar from "../Sidebar";
import "../../../../css/dashboard.css";

const ChequeApply = () => {
  const getCookie = (name) => {
    let nameEQ = name + "=";
    let ca = document.cookie.split(";");
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === " ") c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  };

  const [data, setData] = useState(getCookie("userData") || {});

  useEffect(() => {
    setData(JSON.parse(getCookie("userData")) || {});
  }, []);

  const [formData, setFormData] = useState({
    chequeHolderName: "",
    accountNumber: "",
    email: "",
    contact: "",
    branchName: "",
    appliedOn: new Date().toISOString().substring(0, 10),
  });

  const onInputChange = () => {
    let dataS = {
      ...formData,
      chequeHolderName: `${data.userFirstName} ${data.userLastName}`,
      accountNumber: data.userAccountNumber,
      email: data.email,
      contact: data.userContact,
      branchName: data.userBranchName,
    };
    setFormData(dataS);
  };

  const sendRequest = (event) => {
    event.preventDefault();
    const url = "http://localhost:8080/api/admin/customer-cheque-request";
    Axios.post(url, formData)
      .then((res) => {
        console.log(res.data);
        swal({
          title: "Registration Successful",
          text: "Card Request Successful",
          icon: "success",
        });
      })
      .catch((err) => {
        console.log(err);
        swal({
          title: "Registration Unsuccessful!",
          text: "Card Request Unsuccessful",
          icon: "warning",
          dangerMode: true,
        });
      });
  };

  return (
    <>
      <Sidebar />
      <main>
        <div className="container-fluid mt-2">
          <div className="accState m-4">
            <p className="fw-bold my-4 ms-4"><i className="fa fa-info-circle me-2"/>Apply your cheque book</p>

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
                <Link className="nav-link" to="/customer-card-apply">
                  <span className="fa fa-caret-right me-2 text-info"></span>
                  Apply for Card
                </Link>
                <Link className="nav-link active" to="/customer-cheque-apply">
                  <span className="fa fa-caret-right me-2"></span>
                  Apply for Cheque Book
                </Link>
              </ul>

              <form className="container my-4" onSubmit={sendRequest}>
                <div className="row mt-4">
                  <div className="col">
                    <label>
                      <strong>ACCOUNT HOLDER NAME</strong>
                    </label>
                    <input
                      type="text"
                      name="cardHolderName"
                      className="mt-2"
                      value={`${data.userFirstName} ${data.userLastName}`}
                      disabled
                    />
                  </div>
                  <div className="col">
                    <label>
                      <strong>ACCOUNT NUMBER</strong>
                    </label>
                    <input
                      type="text"
                      name="accountNumber"
                      className="mt-2"
                      value={data.userAccountNumber}
                      disabled
                    />
                  </div>
                </div>
                <div className="row mt-4">
                  <div className="col">
                    <label>
                      <strong>EMAIL</strong>
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="mt-2"
                      value={data.email}
                      disabled
                    />
                  </div>
                  <div className="col">
                    <label>
                      <strong>CONTACT</strong>
                    </label>
                    <input
                      type="text"
                      name="contact"
                      className="mt-2"
                      value={data.userContact}
                      disabled
                    />
                  </div>
                  <div className="col">
                    <label>
                      <strong>BRANCH NAME</strong>
                    </label>
                    <input
                      type="text"
                      name="branchName"
                      className="mt-2"
                      value={data.userBranchName}
                      disabled
                    />
                  </div>
                </div>
                <div className="text-center mt-4">
                  <button
                    type="submit"
                    className="btn btn-primary mkTrans mx-4 mt-2 p-2"
                    onClick={onInputChange}
                  >
                    Click to apply
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ChequeApply;
