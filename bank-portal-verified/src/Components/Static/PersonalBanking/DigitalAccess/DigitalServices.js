import React from "react";
import mobile from "../../../../img/static/DigitalServices/mobile.jpg"
import retail from "../../../../img/static/DigitalServices/retail.jpg"
import debit from "../../../../img/static/DigitalServices/debit.jpg"
import whatsapp from "../../../../img/static/DigitalServices/whatsapp.jpg"
import atm from "../../../../img/static/DigitalServices/atm.jpg"
import upi from "../../../../img/static/DigitalServices/upi.jpg"
import token from "../../../../img/static/DigitalServices/token.jpg"
import balance from "../../../../img/static/DigitalServices/balance.jpg"
import imps from "../../../../img/static/DigitalServices/imps.jpg"
import epassbook from "../../../../img/static/DigitalServices/epassbook.jpg"
import payment from "../../../../img/static/DigitalServices/payment.jpg"
import corporate from "../../../../img/static/DigitalServices/corporate.jpg"
import '../../../../css/static/Home/cardServices.css'

const DigitalServices = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <section className="section">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-12 mb-4 text-center">
                                <h3 className="main-heading">Digital Services</h3>
                                
                                <div className="underline mx-auto"></div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={mobile} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Mobile Banking</h4>
                                        <p>Enjoy the convenience of 24*7 banking at your fingertips! Know more</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={retail} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Retail Net Banking</h4>
                                        <p>Manage all your banking needs from the comfort of wherever you are, anytime.</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={debit} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Debit Cards</h4>
                                        <p>Choose from a wide variety of Debit Cards with more offers!</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={whatsapp} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Whatsapp Banking</h4>
                                        <p>Your own Bank is now on WhatsApp</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={atm} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>ATM VAS</h4>
                                        <p>Sign up for CSB Mobile and Net Banking from any ATMs.</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={upi} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Bank UPI</h4>
                                        <p>Bank BHIM app to make payments on your smartphone!</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={token} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Debit Card Tokenizer</h4>
                                        <p>Tokenise your Debit Card and stay safe.</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={balance} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Balance Enquiry</h4>
                                        <p>Instant Balance Enquiry via Missed Call</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={imps} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>IMPS</h4>
                                        <p>24/7 interbank electronic fund transfer services </p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={epassbook} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>ePassbook</h4>
                                        <p>Your passbook on your smartphone. </p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={payment} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Payment Services</h4>
                                        <p>Wireless! Paperless! It's Possible!</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={corporate} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Corporate Net Banking</h4>
                                        <p>Manage all your Corporate Net Banking! </p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </section>
        </>
    )
}

export default DigitalServices;