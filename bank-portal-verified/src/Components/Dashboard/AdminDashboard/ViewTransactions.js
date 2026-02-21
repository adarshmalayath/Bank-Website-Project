import React, { useState, useEffect } from "react";
import "../../../css/dashboard.css";
import SideNavBar from "../../Header/SideNavAdmin";
import Axios from "axios";
import ReactPaginate from 'react-paginate';

const ViewTransactions = () => {

  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const url = "http://localhost:8080/api/transactions/all-transactions";

  const [formData, setFormData] = useState([]);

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

  const offset = currentPage * itemsPerPage;
  const currentPageData = formData.slice(offset, offset + itemsPerPage);

  const handlePageChange = ({ selected }) => {
    setCurrentPage(selected);
  };

  const [filterDate, setDate] = useState({
    startDate: "",
    endDate: "",
  });

  const handleChange = (event) => {
    const date = new Date(event.target.value).toISOString().substring(0, 10);
    setDate({
      ...filterDate,
      [event.target.name]: date,
    });
  };

  const filterData = (event) => {
    event.preventDefault();

    const url = `http://localhost:8080/api/transactions/date-range/${filterDate.startDate}/${filterDate.endDate}`;

    Axios.get(url)
      .then((res) => {
        setFormData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="d-flex" id="wrapper">
      <SideNavBar />
      <div className="container-fluid mt-4">
        <div className="row admin-heading">
          <div className="col d-flex">
            <h2>All Transactions</h2>
          </div>
        </div>

        <div className="container my-4">
          <div className="row">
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
            <div className="text-center my-4">
              <button
                type="submit"
                className="btn btn-primary mkTrans"
                onClick={filterData}
              >
                search
              </button>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="viewAll">
            <div className="col m-4">
              {formData.length > 0 ? (
                <React.Fragment>
                  <table className="scrolldown table bg-white shadow-sm text-center table-hover mb-5">
                    <thead>
                      <tr>
                        <th scope="col">Transaction Id</th>
                        <th scope="col">Transaction Date</th>
                        <th scope="col">User Account</th>
                        <th scope="col">Beneficiary Account</th>
                        <th scope="col">Amount</th>
                        <th scope="col">Credit</th>
                        <th scope="col">Debit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentPageData.map((transactions) => (
                        <tr key={transactions.id}>
                          <td>{transactions.id}</td>
                          <td>{transactions.transDate}</td>
                          <td>{transactions.userAccountNumber}</td>
                          <td>{transactions.beneAccountNumber}</td>
                          <td>{transactions.transAmount}</td>
                          <td>
                            {transactions.transType === "Credit"
                              ? transactions.transAmount
                              : ""}
                          </td>
                          <td>
                            {transactions.transType === "Debit"
                              ? transactions.transAmount
                              : ""}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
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
                <p className="text-center">No Transactions Found</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default ViewTransactions;