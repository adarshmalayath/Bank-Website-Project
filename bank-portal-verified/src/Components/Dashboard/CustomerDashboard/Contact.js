import React from "react";
import Sidebar from "./Sidebar";
import "../../../css/dashboard.css";

const Contact = () => {
  return (
    <>
      <Sidebar />
      <main>
        <div className="container-fluid">
          <div className="m-4">
            <p className="fw-bold mb-2 me-4">
              <i className="fa fa-cog me-2"></i> For any queries
            </p>
            <hr />
            <div className="row">
              <div className="col mt-2">
                <div className="contactText p-4">
                  <p className="fw-bold">For ATM related queries</p>
                  <p>
                    In case of any further assistance related to various
                    services available at Bankers ATMs, customers can call the
                    Bankers Debit Card Helpline toll-free numbers given below -{" "}
                  </p>
                  <li>
                    <span>1800 425 2800 </span>
                  </li>
                  <li>
                    <span>1800 423 7200 </span>
                  </li>
                  <li>
                    <span>1800 438 1700 </span>
                  </li>
                </div>

                <div className="contactText p-4">
                  <p className="fw-bold">For Net Banking related queries</p>
                  <p>
                    In case of further assistance realted to Bankers Net Banking
                    services, customers can call the Bankers Net Banking
                    Helpline toll-free numbers given below -
                  </p>
                  <li>
                    <span>1801 168 2800 </span>
                  </li>
                  <li>
                    <span>1801 174 5100 </span>
                  </li>
                  <li>
                    <span>1801 412 6900 </span>
                  </li>
                </div>

                <div className="contactText p-4">
                  <p className="fw-bold">For Mobile Banking related queries</p>
                  <p>
                    In case of further assistance realted to Bankers Net Banking
                    services, customers can call the Bankers Mobile Banking
                    Helpline toll-free numbers given below -
                  </p>
                  <li>
                    <span>1802 279 1600 </span>
                  </li>
                  <li>
                    <span>1802 168 8401 </span>
                  </li>
                  <li>
                    <span>1802 862 1000 </span>
                  </li>
                </div>
              </div>
              <div className="col mt-2">
                <div className="contactText p-4">
                  <p className="fw-bold">
                    For Other Queries Contact our Phone Banking
                  </p>
                  <p>
                    In case of further assistance realted to Bankers Net Banking
                    services, customers can call the Bankers Phone Banking
                    Helpline through toll-free numbers given below -
                  </p>
                  <li>
                    <span>1803 194 7200 </span>
                  </li>
                  <li>
                    <span>1803 481 8000 </span>
                  </li>
                  <li>
                    <span>1803 961 8700 </span>
                  </li>
                </div>

                <div className="contactText p-4">
                  <p className="fw-bold my-2">For Complaint Redressal</p>
                  <p>
                    In case of further assistance realted to Bankers Net Banking
                    services, customers can call the Bankers Customer Redressal
                    Helpline toll-free numbers given below -
                  </p>
                  <li>
                    <span>1804 496 4000 </span>
                  </li>
                  <li>
                    <span>1804 892 6300 </span>
                  </li>
                </div>
              </div>
            </div>
            <div>
              <a
                className="write btn btn-outline-primary ms-4"
                href="/ContactUs"
                width="100"
              >
                Write Us.
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Contact;
