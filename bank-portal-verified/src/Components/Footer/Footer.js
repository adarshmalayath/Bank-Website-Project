import React from "react";
import '../../css/style.css'

const Footer = () => {

    return (
        <>
            {/* Footer */}

            <div className="container-fluid bg-light footer" id="contact-section">
                <div className="container py-5">
                    <div className="row g-5">
                        <div className="col-lg-4 col-md-4">
                            <h5 className="mb-4">Get In Touch</h5>
                            <i className="fa fa-map-marker"/><a className="btn" href="#">Andheri Street, Siroya Center, Mumbai</a><br/>
                            <i className="fa fa-phone"/><a className="btn" href="#">+91 98765 43210</a><br/>
                            <i className="fa fa-envelope"/><a className="btn" href="#">banker@banker.com</a>
                        </div>
                        <div className="col-lg-4 col-md-4">
                            <h5 className="mb-4">Services</h5>
                            <a className="btn btn-link" href="/CardsService">Card services</a>
                            <a className="btn btn-link" href="Investments">Investments</a>
                            <a className="btn btn-link" href="/Doorstep">Doorstep Banking Services</a>
                            <a className="btn btn-link" href="/Offers">Offers</a>
                        </div>
                        <div className="col-lg-4 col-md-4">
                            <h5 className="mb-4">Quick Links</h5>
                            <a className="btn btn-link" href="/AboutUs">About Us</a>
                            <a className="btn btn-link" href="/ContactUs">Contact Us</a>
                            <a className="btn btn-link" href="/terms">Terms & Condition</a>
                        </div>
                    </div>
                </div>
            </div>

            <a href="#" className="p-2 btn btn-lg btn-primary btn-lg-square rounded-circle back-to-top bi bi-arrow-up me-2"></a>
        </>
    )
}

export default Footer