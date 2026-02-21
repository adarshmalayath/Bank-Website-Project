import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import "../../../css/dashboard.css";
import Axios from "axios";

const Dashboard = () => {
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

  const url = `http://localhost:8080/api/transactions/viewTransactions/${data.userAccountNumber}`;

  const [formData, setFormData] = useState([]);

  useEffect(() => {
    Axios.get(url)
      .then((res) => {
        setFormData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [url]);

  return (
    <>
      <Sidebar />
      <main>
        {/* Dashboard start*/}
        <div className="container-fluid mt-2">
          <p className="fw-bold mb-2 ms-4">
            <i className="fa fa-user me-2"></i> Welcome User
          </p>
          <div className="cur-bal bg-white p-4 m-4">
            <table className="accInfo">
              <tbody>
                <tr>
                  <th>Name</th>
                  <td id="text-transform">
                    {data.userFirstName} {data.userLastName}
                  </td>
                  <th>Contact</th>
                  <td>{data.userContact}</td>
                </tr>
                <tr>
                  <th>Address</th>
                  <td id="text-transform">{data.userAddress}</td>
                  <th>Email Id</th>
                  <td>{data.email}</td>
                </tr>
                <tr>
                  <th>Account No</th>
                  <td>{data.userAccountNumber}</td>
                  <th>IFSC code</th>
                  <td>{data.userIFSC}</td>
                </tr>
                <tr>
                  <th>Balance</th>
                  <td>{data.balance}</td>
                  <th>Branch Name</th>
                  <td id="text-transform">{data.userBranchName}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="text-end btnUpdt">
            <Link className="fw-bold" to="/customer-update-data">
              <i className="text-info fa fa-edit me-1"></i>
              update
            </Link>
          </div>
        </div>

        <div className="container-fluid px-4">
          <div className="row g-3">
            <div className="transac">
              <div className="col viewAll">
                <div className="col m-4">
                  {formData.length > 0 ? (
                    <div>
                      <p className="fw-bold mb-4">Recent Transactions</p>
                      <table className="table bg-white text-center">
                        <thead>
                          <tr>
                            <th scope="col">Transaction Id</th>
                            <th scope="col">Transaction Date</th>
                            <th scope="col">Beneficiary Account Number</th>
                            <th scope="col">Transaction</th>
                            <th scope="col">Amount</th>
                            <th scope="col">Status</th>
                          </tr>
                        </thead>
                        <tbody className="mt-4">
                          {formData.slice(0, 10).map((transaction) => {
                            return (
                              <tr key={transaction.id}>
                                <td>{transaction.id}</td>
                                <td>{transaction.transDate}</td>
                                <td>{transaction.beneAccountNumber}</td>
                                <td>{transaction.transType}</td>
                                <td>{transaction.transAmount}</td>
                                <td>
                                  {transaction.transStatus === "Success" ? (
                                    <i className="fa fa-check-circle success"></i>
                                  ) : (
                                    <i className="fa fa-check-circle success"></i>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                      <Link className="fw-bold" to="/view-beneficiaries">
                        Make Transactions
                        <i className="text-info fa fa-chevron-circle-right ms-2"></i>
                      </Link>
                      <Link className="ms-4 fw-bold" to="/transactions">
                        View Transactions
                        <i className="text-info fa fa-chevron-circle-right ms-2"></i>
                      </Link>
                    </div>
                  ) : (
                    <p className="fw-bold mt-5 text-center">
                      No Recent Transactions
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Dashboard end*/}
      </main>
    </>
  );
};

export default Dashboard;
