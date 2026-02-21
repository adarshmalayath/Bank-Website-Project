import React, { useState, useEffect } from "react";
import '../../../css/dashboard.css'
import SideNavBar from "../../Header/SideNavAdmin";
import Axios from "axios";
import swal from "sweetalert";
import ReactPaginate from "react-paginate";

const ChequeRequest = () => {

    const [isRequestApproved, setIsRequestApproved] = useState(false)
    const [isRequestReject, setIsRequestRejected] = useState(false)
    const [currentPage, setCurrentPage] = useState(0);
    const [currentReqPage, setCurrentReqPage] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(5);

    const setCookie = (name, value, days) => {
        let expires = "";
        if (days) {
            let date = new Date();
            date.setTime(date.getTime() + (60 * 20 * 1000));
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

    const [data, setData] = useState(getCookie("chequeRequest") || {});
    useEffect(() => {
        const cookieData = getCookie("chequeRequest");
        if (cookieData) {
            setData(JSON.parse(cookieData));
        }
    }, []);

    const [chequeRequest, setchequeRequest] = useState(getCookie("chequeRequestStatus") || {});
    const [chequeResponse, setchequeResponse] = useState([])
    useEffect(() => {
        const cookieData = getCookie("chequeRequestStatus");
        if (cookieData) {
            setchequeRequest(JSON.parse(cookieData));
        }
    }, []);



    const url = "http://localhost:8080/api/admin/view-customer-cheque-request"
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

    const chequeApplicationUrl = "http://localhost:8080/api/admin/view-cheque-applications"
    useEffect(() => {
        Axios.get(chequeApplicationUrl, chequeResponse)
        .then(res => {
            console.log(res.data);
            setchequeResponse(res.data)
        })
        .catch(err => {
            console.log(err);
        })
    },[chequeApplicationUrl]);



    const [reqStatus, setReqstatus] = useState({
        requestStatus: "Approved"
    })

    const [reqStatusReject, setReqstatusReject] = useState({
        requestStatus: "Rejected"
    })

    const approvedRequest = (cheque) => {

        setCookie("chequeRequest", JSON.stringify(cheque), 2);

        const approveUrl = `http://localhost:8080/api/admin/view-cheque-request/requestStatus/${data.chequeReqId}`

        Axios.put(approveUrl, reqStatus)
            .then(res => {
                console.log(res.data);
                setReqstatus(res.data)
                swal({
                    title: "Request Approved",
                    text: "cheque Request Approved",
                    icon: "success"
                })
                setIsRequestApproved(true)
                setCookie("chequeRequestStatus", JSON.stringify(res.data), 2);
            })
            .catch(err => {
                console.log(err);
            })
    }

    const rejectedRequest = (cheque) => {

        setCookie("chequeRequest", JSON.stringify(cheque), 2);

        const approveUrl = `http://localhost:8080/api/admin/view-cheque-request/requestStatus/${data.chequeReqId}`
        Axios.put(approveUrl, reqStatusReject)
            .then(res => {
                console.log(res.data);
                setReqstatusReject(res.data)
                swal({
                    title: "Request Rejected",
                    text: "cheque Request Rejected",
                    icon: "warning"
                })
                setIsRequestRejected(true)
                setCookie("chequeRequestStatus", JSON.stringify(cheque), 2);
            })
            .catch(err => {
                console.log(err);
            })
    }

    const offset = currentPage * itemsPerPage;
    const reqOffset = currentReqPage * itemsPerPage;
    const currentPageData = formData.slice(offset, offset + itemsPerPage);
    const currentReqData = chequeResponse.slice(reqOffset, reqOffset + itemsPerPage);

    const handlePageChange = ({ selected }) => {
        setCurrentPage(selected);
    };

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
                                <h5 className="mb-4">Cheque Requests</h5>
                                {formData.length > 0 ? (
                                    <React.Fragment>
                                    <table className="table bg-white shadow-sm  text-center table-hover">
                                        <thead>
                                            <tr>
                                                <th scope="col">Request Id</th>
                                                <th scope="col">Applied Date</th>
                                                <th scope="col">Customer Name</th>
                                                <th scope="col">Account Number</th>
                                                <th scope="col">Email</th>
                                                <th scope="col">Contact</th>
                                                <th scope="col" colSpan={2}>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {currentPageData.map(cheque => (
                                                <tr key={cheque.chequeReqId}>
                                                    <td>{cheque.chequeReqId}</td>
                                                    <td>{cheque.appliedOn}</td>
                                                    <td>{cheque.chequeHolderName}</td>
                                                    <td>{cheque.accountNumber}</td>
                                                    <td>{cheque.email}</td>
                                                    <td>{cheque.contact}</td>
                                                    {!isRequestApproved && !isRequestReject ? (
                                                        <td>
                                                            <button className="btn btn-sm btn-success" name="approve" onClick={() => approvedRequest(cheque)}>Approve</button>
                                                            <button className="btn btn-sm btn-danger ms-3" name="reject" onClick={() => rejectedRequest(cheque)}>Reject</button>
                                                        </td>
                                                    ) : isRequestApproved ? (
                                                        <td>Application Approved</td>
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
                                <h5 className="mb-4">All Cheque Requests</h5>
                                {chequeResponse.length > 0 ? (
                                    <React.Fragment>
                                    <table className="table bg-white shadow-sm  text-center table-hover">
                                        <thead>
                                            <tr>
                                                <th scope="col">Request Id</th>
                                                <th scope="col">Applied Date</th>
                                                <th scope="col">Customer Name</th>
                                                <th scope="col">Account Number</th>
                                                <th scope="col">Email</th>
                                                <th scope="col">Contact</th>
                                                <th scope="col">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {currentReqData.map(cheque => (
                                                <tr key={cheque.chequeReqId}>
                                                    <td>{cheque.chequeReqId}</td>
                                                    <td>{cheque.appliedOn}</td>
                                                    <td>{cheque.chequeHolderName}</td>
                                                    <td>{cheque.accountNumber}</td>
                                                    <td>{cheque.email}</td>
                                                    <td>{cheque.contact}</td>
                                                    <td>{cheque.requestStatus}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    <ReactPaginate
                                            previousLabel={"previous"}
                                            nextLabel={"next"}
                                            breakLabel={"..."}
                                            pageCount={Math.ceil(chequeResponse.length / itemsPerPage)}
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
                                    <p className="text-center">No Applications Found</p>
                                )}
                            </div>

                        </div>
                    </div>


                </div>
            </div>
        </>
    )
}

export default ChequeRequest;