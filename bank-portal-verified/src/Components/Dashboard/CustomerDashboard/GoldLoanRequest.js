import React from "react";
import Sidebar from "./Sidebar";
import { Link } from "react-router-dom";
import Axios from "axios";
import { useState, useEffect } from "react";
import swal from "sweetalert";
import "../../../css/dashboard.css";
import GoldLoanCalculator from "./GoldLoanCalculator";
import ViewGoldLoanRequest from "./ViewGoldLoanRequests";

const GoldLoanRequest = () => {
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
    userAccountNumber: "",
    customerName: "",
    userAddress: "",
    noOfJewels: "",
    jewelWeight: "",
    disburseAmount: "",
    createdOn: new Date().toISOString().substring(0, 10),
  });

  const onInputChange = (event) => {
    let dataS = {
      ...formData,
      userAccountNumber: data.userAccountNumber,
      customerName: `${data.userFirstName} ${data.userLastName}`,
      userAddress: data.userAddress,
      [event.target.name]: event.target.value,
    };
    setFormData(dataS);
  };

  const sendRequest = (event) => {
    event.preventDefault();
    const url = "http://localhost:8080/api/admin/gold-loan-request";
    Axios.post(url, formData)
      .then((res) => {
        console.log(res.data);
        swal({
          title: "Request Successful",
          text: "Loan Applied Successfully",
          icon: "success",
        });
      })
      .catch((err) => {
        console.log(err);
        swal({
          title: "Request Unsuccessful!",
          text: "Loan Request Unsuccessful",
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
          <p className="glh fw-bold my-4 ms-5">
            <i className="fa fa-info-circle me-2" />
            Gold Loan Emi Calculator
          </p>
          <div className="container border my-5 p-5">
            <GoldLoanCalculator />
          </div>
          <div className="accState m-4">
            <p className="glh fw-bold my-5 ms-4">
              <i className="fa fa-info-circle me-2" />
              Apply for Gold Loan
            </p>
            <div className="container my-4 border p-4">
              <form className="container my-4" onSubmit={sendRequest}>
                <div className="row mt-4">
                  <div className="col">
                    <label>
                      <strong>Account Number</strong>
                    </label>
                    <input
                      type="text"
                      className="mt-3"
                      name="userAccountNumber"
                      value={data.userAccountNumber}
                      disabled
                    />
                  </div>
                  <div className="col">
                    <label>
                      <strong>Account Holder Name</strong>
                    </label>
                    <input
                      type="text"
                      className="mt-3"
                      name="customerName"
                      value={`${data.userFirstName} ${data.userLastName}`}
                      disabled
                    />
                  </div>
                  <div className="col">
                    <label>
                      <strong>Address</strong>
                    </label>
                    <input
                      type="text"
                      className="mt-3"
                      name="userAddress"
                      value={data.userAddress}
                      disabled
                    />
                  </div>
                </div>
                <div className="row mt-4">
                  <div className="col">
                    <strong>No. of Jewels</strong>
                    <input
                      type="text"
                      className="mt-2"
                      name="noOfJewels"
                      onChange={onInputChange}
                      required
                    />
                  </div>
                  <div className="col">
                    <label>
                      <strong>Jewel Weight</strong>
                    </label>
                    <input
                      type="text"
                      className="mt-2"
                      name="jewelWeight"
                      onChange={onInputChange}
                      required
                    />
                  </div>
                  <div className="col">
                    <label>
                      <strong>Disburse Amount</strong>
                    </label>
                    <input
                      type="text"
                      className="mt-2"
                      name="disburseAmount"
                      onChange={onInputChange}
                      required
                    />
                  </div>
                </div>
                <div className="text-center mt-4">
                  <button
                    type="submit"
                    className="btn btn-primary mkTrans mx-4 mt-2 p-2"
                  >
                    Apply For Loan
                  </button>
                </div>
              </form>
            </div>
          </div>
          <p className="glh fw-bold my-5 ms-5">
            <i className="fa fa-info-circle me-2"></i>Gold Loan Requests
          </p>
          <div className="container border my-5">
            <ViewGoldLoanRequest />
          </div>
        </div>
      </main>
    </>
  );
};

export default GoldLoanRequest;
