import React from "react";
import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import "../../../css/dashboard.css";
import Axios from "axios";
import { CSVLink } from "react-csv";
import ReactPaginate from "react-paginate";

const AllTransactions = () => {

  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const setCookie = (name, value, days) => {
    let expires = "";
    if (days) {
      let date = new Date();
      date.setTime(date.getTime() + 60 * 20 * 1000);
      expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
  };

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

  const [filterDate, setDate] = useState({
    startDate: "",
    endDate: "",
  });

  const [formData, setFormData] = useState([]);

  const handleChange = (event) => {
    const date = new Date(event.target.value).toISOString().substring(0, 10);
    setDate({
      ...filterDate,
      [event.target.name]: date,
    });
  };

  const filterData = (event) => {
    event.preventDefault();

    const url = `http://localhost:8080/api/transactions/date-range/${filterDate.startDate}/${filterDate.endDate}/${data.userAccountNumber}`;

    Axios.get(url)
      .then((res) => {
        setCookie("Dates", JSON.stringify(filterDate), 7);
        setFormData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };


  const offset = currentPage * itemsPerPage;
  const currentPageData = formData.slice(offset, offset + itemsPerPage);

  const handlePageChange = ({ selected }) => {
    setCurrentPage(selected);
  };


  return (
    <>
      <Sidebar />
      <main>
        <div className="container-fluid">
          <div className="accState m-4">
            <p className="fw-bold mb-2 me-4">
              <i className="fa fa-info-circle me-2"></i> Account Summary
            </p>
            <hr />
            <form className="viewAllTrans">
              <div className="row mt-4">
                <div className="col">
                  <label>
                    <strong>ACCOUNT NUMBER</strong>
                  </label>
                  <br />
                  <label className="mt-3">{data.userAccountNumber}</label>
                </div>
                <div className="col">
                  <label>
                    <strong>ACCOUNT HOLDER NAME</strong>
                  </label>
                  <br />
                  <label className="mt-3 text-uppercase">
                    {data.userFirstName} {data.userLastName}
                  </label>
                </div>
                <div className="col">
                  <strong>TRANSACTION FROM DATE </strong>
                  <input
                    type="date"
                    name="startDate"
                    onChange={handleChange}
                    className="mt-2"
                  />
                </div>
                <div className="col">
                  <strong>TRANSACTION TO DATE </strong>
                  <input
                    type="date"
                    name="endDate"
                    onChange={handleChange}
                    className="mt-2"
                  />
                </div>
                <div className="text-center my-2">
                  <button
                    type="submit"
                    className="btn btn-primary mkTrans"
                    onClick={filterData}
                  >
                    search
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="container-fluid mt-4">
            <div className="row">
              {formData.length > 0 ? (
                <React.Fragment>
                  <div>
                    <div className="container mt-4 viewAll">
                      <div className="col">
                        <table className="table  bg-white shadow-sm">
                          <thead>
                            <tr>
                              <th scope="col">Date</th>
                              <th scope="col">Beneficiary Account NUmber</th>
                              <th scope="col">Credits</th>
                              <th scope="col">Debits</th>
                              <th scope="col">Balance</th>
                              <th scope="col">Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {currentPageData.map((transaction) => {
                              return (
                                <tr key={transaction.id}>
                                  <td>{transaction.transDate}</td>
                                  <td>{transaction.beneAccountNumber}</td>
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
                      </div>
                    </div>
                    <div className="text-start ms-5">
                      <a
                        href="/pdf"
                        className="btn btn-outline-primary ms-5" data-toggle="tooltip" data-placement="top" title="view pdf">
                        <i className="fa fa-eye text-info"></i>
                      </a>
                      <CSVLink
                        data={formData}
                        onClick={() => { }}
                        className="btn btn-outline-primary mx-4" data-toggle="tooltip" data-placement="top" title="download excel">
                        <i className="fa fa-download text-info" />
                      </CSVLink>
                    </div>
                  </div>

                  <ReactPaginate
                    previousLabel={"previous"}
                    nextLabel={"next"}
                    breakLabel={"..."}
                    pageCount={Math.ceil(formData.length / itemsPerPage)}
                    marginPagesDisplayed={2}
                    pageRangeDisplayed={5}
                    onPageChange={handlePageChange}
                    containerClassName={"pagination justify-content-center"}
                    activeClassName={"active"}
                    pageClassName={"page-item"}
                    pageLinkClassName={"page-link"}
                    previousClassName={"page-item"}
                    nextClassName={"page-item"}
                    previousLinkClassName={"page-link"}
                    nextLinkClassName={"page-link"}
                    breakClassName={"page-item disabled"}
                    breakLinkClassName={"page-link"}
                  />
                </React.Fragment>

              ) : (
                <h4 className="fw-bold mt-5 text-center text-secondary">
                  No Recent Transactions
                </h4>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default AllTransactions;