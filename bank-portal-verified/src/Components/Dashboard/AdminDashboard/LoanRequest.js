import React, { useState, useEffect } from "react";
import '../../../css/dashboard.css'
import SideNavBar from "../../Header/SideNavAdmin";
import Axios from "axios";
import swal from "sweetalert";
import ReactPaginate from "react-paginate";

const LoanRequest = () => {


    const [isRequestAccepted, setIsRequestAccepted] = useState(false)
    const [isRequestReject, setIsRequestRejected] = useState(false)
    const [currentPage, setCurrentPage] = useState(0);
    const [currentReqPage, setCurrentReqPage] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(5);
    const [searchQuery, setSearchQuery] = useState("");

    const setCookie = (name, value, days) => {
        let expires = "";
        if (days) {
            let date = new Date();
            date.setTime(date.getTime() + (60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + (value || "") + expires + "; path=/";
    }

    const getCookie = (name) => {
        let nameEQ = name + "=";
        let ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    };

    const [data, setData] = useState(getCookie("goldLoanRequest") || {});
    useEffect(() => {
        const cookieData = getCookie("goldLoanRequest");
        if (cookieData) {
            setData(JSON.parse(cookieData));
        }
    }, []);

    const [goldLoanRequest, setGoldLoanRequest] = useState(getCookie("goldLoanStatus") || {});
    const [goldLoanResponse, setGoldLoanResponse] = useState([])
    useEffect(() => {
        const cookieData = getCookie("goldLoanStatus");
        if (cookieData) {
            setGoldLoanRequest(JSON.parse(cookieData));
        }
    }, []);



    const url = "http://localhost:8080/api/admin/view-gold-loan-request"
    const [formData, setFormData] = useState([]);
    useEffect(() => {
        Axios.get(url)
            .then(res => {
                console.log(res.data);
                setFormData(res.data)
            })
            .catch(err => {
                console.log(err);
            })
    }, [url]);

    const loanApplicationUrl = "http://localhost:8080/api/admin/view-loan-applications"
    useEffect(() => {
        Axios.get(loanApplicationUrl, goldLoanResponse)
            .then(res => {
                console.log(res.data);
                setGoldLoanResponse(res.data)
            })
            .catch(err => {
                console.log(err);
            })
    }, [loanApplicationUrl]);



    const [reqStatus, setReqstatus] = useState({
        requestStatus: "Accepted"
    })

    const [reqStatusReject, setReqstatusReject] = useState({
        requestStatus: "Rejected"
    })

    const acceptedRequest = (goldLoan) => {

        setCookie("goldLoanRequest", JSON.stringify(goldLoan), 2);

        const acceptUrl = `http://localhost:8080/api/admin/view-gold-loan-request/requestStatus/${data.loanId}`

        Axios.put(acceptUrl, reqStatus)
            .then(res => {
                console.log(res.data);
                setReqstatus(res.data)
                swal({
                    title: "Request Accepted",
                    text: "Gold Loan Request Accepted",
                    icon: "success"
                })
                setIsRequestAccepted(true)
                setCookie("goldLoanStatus", JSON.stringify(res.data), 2);
            })
            .catch(err => {
                console.log(err);
            })
    }

    const rejectedRequest = (goldLoan) => {

        setCookie("goldLoanRequest", JSON.stringify(goldLoan), 2);

        const rejectUrl = `http://localhost:8080/api/admin/view-gold-loan-request/requestStatus/${data.loanId}`
        Axios.put(rejectUrl, reqStatusReject)
            .then(res => {
                console.log(res.data);
                setReqstatusReject(res.data)
                swal({
                    title: "Request Rejected",
                    text: "Gold Loan Request Rejected",
                    icon: "warning"
                })
                setIsRequestRejected(true)
                setCookie("goldLoanStatus", JSON.stringify(goldLoan), 2);
            })
            .catch(err => {
                console.log(err);
            })
    }

    const offset = currentPage * itemsPerPage;
    //const reqOffset = currentReqPage * itemsPerPage;
    const currentPageData = formData.slice(offset, offset + itemsPerPage);
    //const currentReqData = goldLoanResponse.slice(reqOffset, reqOffset + itemsPerPage);

    const handlePageChange = ({ selected }) => {
        setCurrentPage(selected);
    };

    // const handleReqChange = ({ selected }) => {
    //     setCurrentReqPage(selected);
    // };

    
    const reqOffset = currentReqPage * itemsPerPage;
    const filteredData = goldLoanResponse.filter((loan) =>
        loan.requestStatus.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loan.userAccountNumber.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const currentReqData = filteredData.slice(reqOffset, reqOffset + itemsPerPage);

    const handleReqChange = ({ selected }) => {
        setCurrentReqPage(selected);
    };

    return (
        <>
            <div className="d-flex" id="wrapper">
                <SideNavBar />
                <div className="container-fluid mt-4">

                    <div className="row admin-heading">
                        <div className="col d-flex">
                            <h2>Customer Requests</h2>
                        </div>
                    </div>

                    <div className="row">
                        <div className="viewAll">

                            <div className="col m-4">
                                <h5 className="mb-4">Loan Requests</h5>
                                {formData.length > 0 ? (
                                    <React.Fragment>
                                        <table className="table bg-white shadow-sm  text-center table-hover">
                                            <thead>
                                                <tr>
                                                    <th scope="col">Request Id</th>
                                                    <th scope="col">Applied Date</th>
                                                    <th scope="col">Customer Name</th>
                                                    <th scope="col">Account Number</th>
                                                    <th scope="col">No of jewels</th>
                                                    <th scope="col">Jewel Weight</th>
                                                    <th scope="col">Disburse Amount</th>
                                                    <th scope="col" colSpan={2}>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {currentPageData.map(loan => (
                                                    <tr key={loan.loanId}>
                                                        <td>{loan.loanId}</td>
                                                        <td>{loan.createdOn}</td>
                                                        <td>{loan.customerName}</td>
                                                        <td>{loan.userAccountNumber}</td>
                                                        <td>{loan.noOfJewels}</td>
                                                        <td>{loan.jewelWeight}</td>
                                                        <td>{loan.disburseAmount}</td>
                                                        {!isRequestAccepted && !isRequestReject ? (
                                                            <td>
                                                                <button className="btn btn-sm btn-success" name="approve" onClick={() => acceptedRequest(loan)}>Accept</button>
                                                                <button className="btn btn-sm btn-danger ms-3" name="reject" onClick={() => rejectedRequest(loan)}>Reject</button>
                                                            </td>
                                                        ) : isRequestAccepted ? (
                                                            <td>Application Accepted</td>
                                                        ) : (
                                                            <td>Application Rejected</td>
                                                        )}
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
                                    <p className="text-center">No Applications Found</p>
                                )}
                            </div>
                        </div>
                    </div>
                    <hr />
                    <div className="row">
                        <div className="viewAll">

                            <div className="col m-4">
                                <h5 className="mb-4">All Gold Loan Requests</h5>
                                <div className="input-icon">
                                    <i className="fas fa-search"></i>
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search by request status or user account number" className="search-box"
                                    />
                                </div>
                                {filteredData.length > 0 ? (
                                    <React.Fragment>
                                        <table className="table bg-white shadow-sm  text-center table-hover mt-5">
                                            <thead>
                                                <tr>
                                                    <th scope="col">Request Id</th>
                                                    <th scope="col">Applied Date</th>
                                                    <th scope="col">Customer Name</th>
                                                    <th scope="col">Account Number</th>
                                                    <th scope="col">No of jewels</th>
                                                    <th scope="col">Jewel Weight</th>
                                                    <th scope="col">Disburse Amount</th>
                                                    <th scope="col">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {currentReqData.map(loan => (
                                                    <tr key={loan.loanId}>
                                                        <td>{loan.loanId}</td>
                                                        <td>{loan.createdOn}</td>
                                                        <td>{loan.customerName}</td>
                                                        <td>{loan.userAccountNumber}</td>
                                                        <td>{loan.noOfJewels}</td>
                                                        <td>{loan.jewelWeight}</td>
                                                        <td>{loan.disburseAmount}</td>
                                                        <td>{loan.requestStatus}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                        <ReactPaginate
                                            previousLabel={"previous"}
                                            nextLabel={"next"}
                                            breakLabel={"..."}
                                            pageCount={Math.ceil(goldLoanResponse.length / itemsPerPage)}
                                            marginPagesDisplayed={2}
                                            pageRangeDisplayed={5}
                                            onPageChange={handleReqChange}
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
                                    <p className="text-center mt-4">No Applications Found</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default LoanRequest