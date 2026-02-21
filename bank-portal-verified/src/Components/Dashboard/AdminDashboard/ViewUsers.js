import React, { useState, useEffect } from "react";
import "../../../css/dashboard.css";
import SideNavBar from "../../Header/SideNavAdmin";
import Axios from "axios";
import ReactPaginate from "react-paginate";

const ViewUsers = () => {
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

  const [formData, setFormData] = useState({
    userBranchName: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const [user, setUser] = useState([]);

  const filterData = (event) => {
    event.preventDefault();

    const url = `http://localhost:8080/api/users/users-report/${formData.userBranchName}`;

    Axios.get(url, formData)
      .then((res) => {
        setCookie("Branches", JSON.stringify(formData), 7);
        setUser(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const offset = currentPage * itemsPerPage;
  const currentPageData = user.slice(offset, offset + itemsPerPage);

  const handlePageChange = ({ selected }) => {
    setCurrentPage(selected);
  };

  return (
    <div className="d-flex" id="wrapper">
      <SideNavBar />
      <div className="container-fluid mt-4">
        <div className="row admin-heading">
          <div className="col d-flex">
            <h2>User Reports</h2>
          </div>
        </div>

        <div className="conatiner accState m-4">
          <p className="fw-bold mb-2 me-4">
            <i className="fa fa-info-circle me-2"></i> User Report
          </p>
          <hr />
          <form className="viewAllTrans">
            <div className="row mt-4">
              <div className="col">
                <strong>Users from {user.userBranchName} </strong>
                <input
                  type="text"
                  name="userBranchName"
                  placeholder="Enter Branch Name"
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

        <div className="row">
          <div className="viewAll">
            <div className="scrollit col m-4">
              {user.length > 0 ? (
                <React.Fragment>
                  <table
                    className="scrolldown table bg-white shadow-sm text-center table-hover mt-5"
                    id="transTable">
                    <thead>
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
                  </table>
                  <div className="text-start ms-5">
                      <a
                        href="/user-report"
                        className="btn btn-outline-primary ms-5" data-toggle="tooltip" data-placement="top" title="view pdf">
                        <i className="fa fa-eye text-info"></i>
                      </a>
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
                <p className="text-center">No Users Found</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ViewUsers;
