import React, { useState, useEffect } from "react";
import "../../../css/dashboard.css";
import SideNavBar from "../../Header/SideNavAdmin";
import Axios from "axios";
import ReactPaginate from "react-paginate";

const AllUsers = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const [searchQuery, setSearchQuery] = useState("");

  const url = "http://localhost:8080/api/users/user-datas";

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
  const filteredData = formData.filter(
    (user) =>
      user.userFirstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.userLastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.userAccountNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const currentPageData = filteredData.slice(offset, offset + itemsPerPage);

  const handlePageChange = ({ selected }) => {
    setCurrentPage(selected);
  };

  return (
    <div className="d-flex" id="wrapper">
      <SideNavBar />
      <div className="container-fluid mt-4">
        <div className="row admin-heading">
          <div className="col d-flex">
            <h2>All Users</h2>
          </div>
        </div>

        <div className="row">
          <div className="viewAll">
            <div className="col m-4">
              <div className="search-wrapper mb-4">
                <div className="input-icon">
                  <i className="fas fa-search"></i>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name, email, or account number"
                    className="search-box"
                  />
                </div>
              </div>
              {filteredData.length > 0 ? (
                <React.Fragment>
                  <table className="table bg-white shadow-sm  text-center table-hover mt-5">
                    <thead>
                      <tr>
                        <th scope="col">User Id</th>
                        <th scope="col">Full Name</th>
                        <th scope="col">Account Number</th>
                        <th scope="col">Account Balance</th>
                        <th scope="col">Email</th>
                        <th scope="col">Phone</th>
                        <th scope="col">DOB</th>
                        <th scope="col">Aadhaar Img</th>
                        <th scope="col">PAN Img</th>
                        {/* <th scope="col">PAN</th>
                        <th scope="col">Aadhaar</th> */}
                        <th scope="col">Account Type</th>
                        <th scope="col">Created Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentPageData.map((users) => (
                        <tr key={users.userId}>
                          <td>{users.userId}</td>
                          <td>
                            {users.userFirstName} {users.userLastName}
                          </td>
                          <td>{users.userAccountNumber}</td>
                          <td>{users.balance}</td>
                          <td>{users.email}</td>
                          <td>{users.userContact}</td>
                          <td>{users.userDOB}</td>
                          <td className="hover_img">
                            <a href={`data:image/png;base64,${users.userAadharImg}`} target="_blank">
                              View
                              <span>
                                <img
                                  src={`data:image/jpeg;base64,${users.userAadharImg}`}
                                  alt="image"
                                  height={230}
                                />
                              </span>
                            </a>
                          </td>
                          <td className="hover_img">
                            <a href={`data:image/png;base64,${users.userPANImg}`} target="_blank">
                              View
                              <span>
                                <img
                                  src={`data:image/jpeg;base64,${users.userPANImg}`}
                                  alt="image"
                                  height={220}
                                />
                              </span>
                            </a>
                          </td>
                          {/* <td>{users.userPAN}</td>
                            <td>{users.userAadharNo}</td> */}
                          <td>{users.userAccType}</td>
                          <td>{users.createdDate}</td>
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
                <p className="text-center">No Users Found</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllUsers;
