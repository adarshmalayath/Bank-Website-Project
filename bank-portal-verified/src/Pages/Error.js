import React from "react";
import { Link } from "react-router-dom";
import '../css/error.css'

const Error = () => {
    return(
        <div className="container">
            <div className="d-flex align-items-center justify-content-center" id="notFound">
                <div className="text-center">
                    <h2 className="display-1">404</h2>
                    <p className="fs-3"> <span className="text-danger">Opps!</span> Page not found.</p>
                    <p className="lead">
                        The page you're looking for doesn't exist.
                    </p>
                    <Link className="btn btn-primary" to="/">Go Home</Link>
                </div>
            </div>
        </div>
    )
}

export default Error;