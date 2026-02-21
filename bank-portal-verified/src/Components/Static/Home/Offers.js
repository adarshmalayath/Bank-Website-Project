import React from "react";
import "../../../css/static/Home/offers.css"
import offerCarLoan from "../../../img/static/offerCarLoan.jpg"
import republicDay from "../../../img/static/republicDay.jpg"
import medplus from "../../../img/static/medplus.jpg"
import starBazaar from "../../../img/static/starBazaar.jpg"

const Offers = () => {
    return(
        <>
        <section className="container-fluid col-lg-10">
        <div className="container">
        <div className="col-md-12 mb-4 text-center">
        <h3 className="main-heading">Our Latest Offers</h3>
        <div className="underline mx-auto mb-4"/>
            <div className="row bootstrap snippets bootdeys" id="store-list">
                <div className="col-md-6 col-xs-12">
                    <div className="panel mb-4">
                        <div className="panel-body">
                            <div className="row">
                                <div className="col-sm-5">
                                    <a href="#"><img src={offerCarLoan} className="img-responsive" /></a>
                                </div>
                                <div className="col-sm-7">
                                    <h4 className="title-store">
                                        <strong>Spring festival bonanza</strong>
                                    </h4>
                                    <hr />
                                    <p>Enjoy this spring season with the car of your dreams with your lowest interset rate of 7.6% on a vehicle loan.</p>
                                    <div className="btns">
                                        <a href="#" className="btn btn-default" disabled="" data-original-title="" title="">Learn More</a>
                                        <a href="#" className="btn btn-primary ms-3" data-original-title="" title="">Avail Now</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-xs-12">
                    <div className="panel mb-4">
                        <div className="panel-body">
                            <div className="row">
                                <div className="col-sm-5">
                                    <a href="#"><img src={republicDay} className="img-responsive" /></a>
                                </div>
                                <div className="col-sm-7">
                                    <h4 className="title-store">
                                        <strong>Happy Republic Day Offer</strong>
                                    </h4>
                                    <hr />
                                    <p>On this Repulic Day, enjoy special benefits while shopping online using our credit card and get upto 25% cashback.</p>
                                    <div className="btns">
                                        <a href="#" className="btn btn-default" disabled="" data-original-title="" title="">Learn More</a>
                                        <a href="#" className="btn btn-primary ms-3" data-original-title="" title="">Avail Now</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-xs-12">
                    <div className="panel">
                        <div className="panel-body">
                            <div className="row">
                                <div className="col-sm-5">
                                    <a href="#"><img src={medplus} className="img-responsive" /></a>
                                </div>
                                <div className="col-sm-7">
                                    <h4 className="title-store">
                                        <strong>Medplus Diagnostics</strong>
                                    </h4>
                                    <hr />
                                    <p>Get flat 75% discount on all diagnostic tests on MedPlus Diagnostics using our credit card services.</p>
                                    <div className="btns">
                                        <a href="#" className="btn btn-default" disabled="" data-original-title="" title="">Learn More</a>
                                        <a href="#" className="btn btn-primary ms-3" data-original-title="" title="">Avail Now</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-xs-12">
                    <div className="panel">
                        <div className="panel-body">
                            <div className="row">
                                <div className="col-sm-5">
                                    <a href="#"><img src={starBazaar} className="img-responsive" /></a>
                                </div>
                                <div className="col-sm-7">
                                    <h4 className="title-store">
                                        <strong>Mega Monthly Offer</strong>
                                    </h4>
                                    <hr />
                                    <p>Get wide range of discounts on all variety of groceries on shoppping online through the Star Quik app using our credit cards.</p>
                                    <div className="btns">
                                        <a href="#" className="btn btn-default" disabled="" data-original-title="" title="">Learn More</a>
                                        <a href="#" className="btn btn-primary ms-3" data-original-title="" title="">Avail Now</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </div>
        </section>
            
        </>
    )
}

export default Offers;