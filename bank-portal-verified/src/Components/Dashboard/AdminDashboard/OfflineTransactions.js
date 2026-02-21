import React, { useState, useEffect } from "react";
import "../../../css/dashboard.css";
import SideNavBar from "../../Header/SideNavAdmin";
import Axios from "axios";
import ReactPaginate from "react-paginate";
import swal from "sweetalert";

const ViewOffTransactions = () => {
  const XLSX = require("xlsx");

  const [newData, setData] = useState([]);

  const readExcel = (file) => {
    const promise = new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.readAsArrayBuffer(file);

      fileReader.onload = (e) => {
        const bufferArray = e.target.result;

        const wb = XLSX.read(bufferArray, { type: "buffer" });

        const wsname = wb.SheetNames[0];

        const ws = wb.Sheets[wsname];

        const data = XLSX.utils.sheet_to_json(ws);

        resolve(data);
      };

      fileReader.onerror = (error) => {
        reject(error);
      };
    });

    promise.then((d) => {
      setData(d);
    });
  };

  const saveData = (event) => {
    event.preventDefault();
    const url = "http://localhost:8080/api/transactions/save-transactions";
    console.log(newData);
    Axios.post(url, newData)
      .then((res) => {
        console.log(res.data);
        swal({
          title: "Saved Successful",
          text: "Data Added Successfully",
          icon: "success",
        });
      })
      .catch((err) => {
        console.log(err);
        swal({
          title: "Saving Failed!",
          text: "Couldn't save file!",
          icon: "warning",
          dangerMode: true,
        });
      });
  };

  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const url = "http://localhost:8080/api/transactions/all-off-transactions";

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

  return (
    <div className="d-flex" id="wrapper">
      <SideNavBar />
      <div className="container-fluid mt-4">
        <div className="row admin-heading">
          <div className="col d-flex">
            <h2>All Offline Transactions</h2>
          </div>
        </div>

        <div className="container col mt-5">
          <h6 className="ms-2">Upload File : </h6>
          <input
            type="file"
            className="p-2"
            onChange={(e) => {
              const file = e.target.files[0];
              readExcel(file);
            }}
          />
          <div className="container-fluid mt-2">
            {newData.length > 0 ? (
              <>
                <table className="scrolldown table bg-white shadow-sm text-start table-hover my-5">
                  <thead className="border">
                    <tr className="text-black">
                      <th scope="col">User Account Number</th>
                      <th scope="col">Beneficiary Account Number</th>
                      <th scope="col">Beneficiary IFSC</th>
                      <th scope="col">Beneficiary Branch Name</th>
                      <th scope="col">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {newData.map((trans) => (
                      <tr key={trans.userAccountNumber}>
                        <td>{trans.userAccountNumber}</td>
                        <td>{trans.beneAccountNumber}</td>
                        <td>{trans.beneIFSC}</td>
                        <td>{trans.beneBranchName}</td>
                        <td>{trans.transAmount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div>
                  <a href="#" className="btn btn-primary" onClick={saveData}>
                    Save
                  </a>
                </div>
              </>
            ) : (
              <p className="text-center mt-5 fw-bold">No Transactions Found</p>
            )}
          </div>
        </div>
        <div className="container mt-5">
          <div className="row">
            <div className="viewAll">
              <div className="col m-4">
                {formData.length > 0 ? (
                  <React.Fragment>
                    <table className="scrolldown table bg-white shadow-sm text-start table-hover my-5">
                      <thead className="border">
                        <tr className="text-black">
                          <th scope="col">User Account Number</th>
                          <th scope="col">Beneficiary Account Number</th>
                          <th scope="col">Beneficiary IFSC</th>
                          <th scope="col">Beneficiary Branch Name</th>
                          <th scope="col">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentPageData.map((trans) => (
                          <tr key={trans.userAccountNumber}>
                            <td>{trans.userAccountNumber}</td>
                            <td>{trans.beneAccountNumber}</td>
                            <td>{trans.beneIFSC}</td>
                            <td>{trans.beneBranchName}</td>
                            <td>{trans.transAmount}</td>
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
    </div>
  );
};
export default ViewOffTransactions;
