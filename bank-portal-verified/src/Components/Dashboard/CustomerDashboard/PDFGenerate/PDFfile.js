import React, { useRef, useState, useEffect } from "react";
import { useReactToPrint } from "react-to-print";
import { Button, Table } from "react-bootstrap";
import "../../../../css/pdf.css";
import "../../../../css/dashboard.css";
import Axios from "axios";
import logo from '../../../../img/csb_logo.png'

const PDFFile = () => {
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "BANKER Account Statement",
  });

  const [formData, setFormData] = useState([]);

  const [filterDate, setDate] = useState([]);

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

  useEffect(() => {
    setDate(JSON.parse(getCookie("Dates")) || {});
  }, []);

  const url = `http://localhost:8080/api/transactions/date-range/${filterDate.startDate}/${filterDate.endDate}/${data.userAccountNumber}`;

  useEffect(() => {
    Axios.get(url)
      .then((res) => {
        console.log(res.data);
        setFormData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [url]);

  return (
    <div className="container mt-5 details">
      <div ref={componentRef} className="state m-5 p-5">
        <div className="row mb-5 ">
          <div className="col">
            <img src={logo} className="stlogo"/>
          </div>
          <div className="col">
            <h4 className="heading py-2 ms-4"> Bank Statement</h4>
          </div>
        </div>
        <div className="row mb-2 d-flex">
          <div className="col me-5">Date: {new Date().toLocaleString()}</div>
          <div className="col ms-5">BANKER Ltd.</div>
          <div className="col ms-5">Branch : {data.userBranchName}</div>
        </div>
        <p className="dash"></p>

        <div className="row mb-2 d-flex p-3">
          <div className="col">
            Name: {data.userFirstName} {data.userLastName}
          </div>
          <div className="col">Customer Id: {data.userId}</div>
        </div>
        <div className="row mb-flex p-3">
          <div className="col">Address: {data.userAddress}</div>
          <div className="col">Account No: {data.userAccountNumber}</div>
        </div>
        <div className="row mb-2 d-flex p-3">
          <div className="col">Type: {data.userAccType}</div>
          <div className="col">IFSC Code: {data.userIFSC}</div>
        </div>

        <div className="row text-center p-3">
          <h6 className="date">
            Account Statement from{" "}
            <span className="mx-2 text-black">{filterDate.startDate}</span> to{" "}
            <span className="mx-2 text-black">{filterDate.endDate}</span>
          </h6>
        </div>

        <Table className="mx-auto text-black">
          <thead className="header-border">
            <th scope="col">Date</th>
            <th scope="col">Trans.Id</th>
            <th scope="col">Beneficiary</th>
            <th scope="col">Credits</th>
            <th scope="col">Debits</th>
            <th scope="col">Balance</th>
            <th scope="col">Status</th>
          </thead>
          <tbody>
            {formData.map((transaction) => {
              return (
                <tr key={transaction.id}>
                  <td>{transaction.transDate}</td>
                  <td>{transaction.id}</td>
                  <td>
                    {transaction.transType === "Debit"
                      ? transaction.beneficiaryName+', '
                      : ""}
                    {transaction.beneAccountNumber}
                  </td>
                  <td>
                    {transaction.transType === "Credit"
                      ? transaction.transAmount
                      : ""}
                  </td>
                  <td>
                    {transaction.transType === "Debit"
                      ? transaction.transAmount
                      : ""}
                  </td>
                  <td>{transaction.currBalance}</td>
                  <td>
                    {transaction.transStatus === "Success" ? (
                      <i className="fa fa-check-circle success ms-3"></i>
                    ) : (
                      <i className="fa fa-check-circle success"></i>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </div>
      <div className="text-center">
        <Button
          onClick={handlePrint}
          className="btn btn-primary my-4 mx-4 mkTrans"
        >
          <i className="fa fa-download text-white me-2" />
          Download PDF
        </Button>
      </div>
    </div>
  );
};

export default PDFFile;
