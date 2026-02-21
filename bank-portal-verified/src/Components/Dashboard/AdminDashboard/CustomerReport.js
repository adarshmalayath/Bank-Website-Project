import React, { useRef, useState, useEffect } from "react";
import { useReactToPrint } from "react-to-print";
import { Button, Table } from "react-bootstrap";
import logo from "../../../img/csb_logo.png";
import Axios from "axios";

const PDFReport = () => {
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "CSB User Report",
  });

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

  const [data, setData] = useState(getCookie("Branches") || {});

  useEffect(() => {
    setData(JSON.parse(getCookie("Branches")) || {});
  }, []);

  const [user, setUser] = useState([]);

  const url = `http://localhost:8080/api/users/users-report/${data.userBranchName}`;

  useEffect(() => {
    Axios.get(url, data)
      .then((res) => {
        setUser(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [url]);

  return (
    <div className="container mt-5 details">
      <div ref={componentRef} className="state m-5 p-5 ">
        <div className="row mb-5 ">
          <div className="col">
            <img src={logo} className="stlogo ms-2" />
          </div>
          <div className="col">
            <h4 className="heading py-2"> CSB User report</h4>
          </div>
        </div>
        <div className="row mb-2 d-flex">
          <div className="col me-5">Date: {new Date().toLocaleString()}</div>
          <div className="col ms-5">CSB Bank Ltd.</div>
          <div className="col ms-5">Branch : {data.userBranchName}</div>
        </div>
        <p className="dash"></p>

        <div className="row text-center p-3">
          <h6 className="date">
            User Report from
            <span className="mx-2 text-black">{data.userBranchName}</span>
          </h6>
        </div>

        <Table className="mx-auto text-black">
          <thead className="header-border">
            <tr>
              <th scope="col">User Id</th>
              <th scope="col">Full Name</th>
              <th scope="col">Address</th>
              <th scope="col">Contact</th>
              <th scope="col">Alternate Contact</th>
            </tr>
          </thead>
          <tbody>
            {user.map((users) => (
              <tr key={users.userId}>
                <td>{users.userId}</td>
                <td>
                  {users.userFirstName} {users.userLastName}
                </td>
                <td>{users.userAddress}</td>
                <td>{users.userContact}</td>
                <td>{users.userAltContact}</td>
              </tr>
            ))}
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

export default PDFReport;
