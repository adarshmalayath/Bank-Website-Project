import React, { useState, useEffect } from "react";
import '../../../css/dashboard.css'
import SideNavBar from "../../Header/SideNavAdmin";
import Axios from "axios";
import swal from "sweetalert";
import ReactPaginate from "react-paginate";

const ApplicationRequest = () => {

    const [isRequestApproved, setIsRequestApproved] = useState('pending')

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

    const [data, setData] = useState(getCookie("cardRequest") || {});
    useEffect(() => {
        const cookieData = getCookie("cardRequest");
        if (cookieData) {
            setData(JSON.parse(cookieData));
        }
    }, []);

    const [cardRequest, setCardRequest] = useState(getCookie("cardRequestStatus") || {});
    const [cardResponse, setCardResponse] = useState([])
    useEffect(() => {
        const cookieData = getCookie("cardRequestStatus");
        if (cookieData) {
            setCardRequest(JSON.parse(cookieData));
        }
    }, []);



    const url = "http://localhost:8080/api/admin/view-customer-card-request"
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

    const cardApplicationUrl = "http://localhost:8080/api/admin/view-card-applications"
    useEffect(() => {
        Axios.get(cardApplicationUrl, cardResponse)
            .then(res => {
                console.log(res.data);
                setCardResponse(res.data)
            })
            .catch(err => {
                console.log(err);
            })
    }, [cardApplicationUrl]);



    const [reqStatus, setReqstatus] = useState({
        requestStatus: "Approved"
    })

    const [reqStatusReject, setReqstatusReject] = useState({
        requestStatus: "Rejected"
    })

    const approvedRequest = (card) => {

        setCookie("cardRequest", JSON.stringify(card), 2);

        const approveUrl = `http://localhost:8080/api/admin/view-customer-card-request/requestStatus/${data.requestId}`

        Axios.put(approveUrl, reqStatus)
            .then(res => {
                console.log(res.data);
                setReqstatus(res.data)
                swal({
                    title: "Request Approved",
                    text: "Card Request Approved",
                    icon: "success"
                })
                setIsRequestApproved('Approved')
                setCookie("cardRequestStatus", JSON.stringify(res.data), 2);
            })
            .catch(err => {
                console.log(err);
            })
    }

    const rejectedRequest = (card, cardId) => {

        setCookie("cardRequest", JSON.stringify(card), 2);

        const approveUrl = `http://localhost:8080/api/admin/view-customer-card-request/requestStatus/${data.requestId}`
        Axios.put(approveUrl, reqStatusReject)
            .then(res => {
                console.log(res.data);
                setReqstatusReject(res.data)
                swal({
                    title: "Request Rejected",
                    text: "Card Request Rejected",
                    icon: "warning"
                })
                setIsRequestApproved('Rejected')
                setCookie("cardRequestStatus", JSON.stringify(card), 2);
            })
            .catch(err => {
                console.log(err);
            })
    }

    const offset = currentPage * itemsPerPage;
    const reqOffset = currentReqPage * itemsPerPage;
    const currentPageData = cardResponse.slice(offset, offset + itemsPerPage);
    const currentReqData = formData.slice(reqOffset, reqOffset + itemsPerPage);

    const handlePageChange = ({ selected }) => {
        setCurrentPage(selected);
    };

    // const handleReqChange = ({ selected }) => {
    //     setCurrentReqPage(selected);
    // };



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
                                <h5 className="mb-4">Card Requests</h5>
                                {formData.length > 0 ? (
                                    <React.Fragment>
                                        <table className="table bg-white shadow-sm  text-center table-hover">
                                            <thead>
                                                <tr>
                                                    <th scope="col">Request Id</th>
                                                    <th scope="col">Applied Date</th>
                                                    <th scope="col">Customer Name</th>
                                                    <th scope="col">Account Number</th>
                                                    <th scope="col">Request For</th>
                                                    <th scope="col">Email</th>
                                                    <th scope="col">Contact</th>
                                                    <th scope="col" colSpan={2}>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {currentReqData.map(card => (
                                                    <tr key={card.requestId}>
                                                        <td>{card.requestId}</td>
                                                        <td>{card.appliedAt}</td>
                                                        <td>{card.cardHolderName}</td>
                                                        <td>{card.accountNumber}</td>
                                                        <td>{card.cardType}</td>
                                                        <td>{card.email}</td>
                                                        <td>{card.contact}</td>
                                                        {isRequestApproved === 'pending' ? (
                                                            <td>
                                                                <button className="btn btn-sm btn-success" name="approve" onClick={() => approvedRequest(card)}>Approve</button>
                                                                <button className="btn btn-sm btn-danger ms-3" name="reject" onClick={() => rejectedRequest(card)}>Reject</button>
                                                            </td>
                                                        ) : isRequestApproved === 'Approved' ? (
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
                                <h5 className="mb-4">All Card Requests</h5>
                                {cardResponse.length > 0 ? (
                                    <React.Fragment>
                                    <table className="table bg-white shadow-sm  text-center table-hover">
                                        <thead>
                                            <tr>
                                                <th scope="col">Request Id</th>
                                                <th scope="col">Applied Date</th>
                                                <th scope="col">Customer Name</th>
                                                <th scope="col">Account Number</th>
                                                <th scope="col">Request For</th>
                                                <th scope="col">Email</th>
                                                <th scope="col">Contact</th>
                                                <th scope="col">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {currentPageData.map(card => (
                                                <tr key={card.requestId}>
                                                    <td>{card.requestId}</td>
                                                    <td>{card.appliedAt}</td>
                                                    <td>{card.cardHolderName}</td>
                                                    <td>{card.accountNumber}</td>
                                                    <td>{card.cardType}</td>
                                                    <td>{card.email}</td>
                                                    <td>{card.contact}</td>
                                                    <td>{card.requestStatus}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    <ReactPaginate
                                            previousLabel={"previous"}
                                            nextLabel={"next"}
                                            breakLabel={"..."}
                                            pageCount={Math.ceil(cardResponse.length / itemsPerPage)}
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

                </div>
            </div>
        </>
    )
}

export default ApplicationRequest;