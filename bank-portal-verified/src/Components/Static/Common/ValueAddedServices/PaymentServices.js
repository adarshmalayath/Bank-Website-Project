import React from "react";
import card from "../../../../img/static/PaymentServices/card.jpg"
import device from "../../../../img/static/PaymentServices/device.jpg"
import upi from "../../../../img/static/PaymentServices/upi.jpg"
import smart from "../../../../img/static/PaymentServices/smart.jpg"
import payzapp from "../../../../img/static/PaymentServices/payzapp.jpg"
import nach from "../../../../img/static/PaymentServices/nach.jpg"
import '../../../../css/static/Home/cardServices.css'

const PaymentServices = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <section className="section">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-12 mb-4 text-center">
                                <h3 className="main-heading">Payment Services</h3>
                                <div className="underline mx-auto"></div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={card} className="w-100 img" alt="image1" />
                                    <div className="card-body p-2">
                                    <h4>Card on File Tokenisation</h4>
                                        <p>Add your credit/ debit card to your favourite merchant website/mobile app for safer and hassle-free payments.</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={device} className="w-100 img" alt="image1" />
                                    <div className="card-body p-2">
                                    <h4>Device Tokenisation</h4>
                                        <p>Add your credit/ debit card to your smart phone for seamless  using secure tap and pay feature. </p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={upi} className="w-100 img" alt="image1" />
                                    <div className="card-body p-2">
                                    <h4>UPI Payment</h4>
                                        <p>Add your account to do secure and instant money transfer through mobile, anytime (24x7, 365 days).</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={smart} className="w-100 img" alt="image1" />
                                    <div className="card-body p-2">
                                    <h4>SmartHub Vyapar</h4>
                                        <p>Comprehensive and Innovative payment solution for merchants to collect payments through multiple modes.</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={payzapp} className="w-100 img" alt="image1" />
                                    <div className="card-body p-2">
                                    <h4>PayZapp</h4>
                                        <p>Link your Credit or Debit Card and use PayZapp to safely shop, pay bills and send money to friends and family.</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={nach} className="w-100 img" alt="image1" />
                                    <div className="card-body p-2">
                                    <h4>Loan e NACH and e Mandate</h4>
                                        <p>NACH e-Mandate system facilitates free registration of Standing Instruction by customers.</p>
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

export default PaymentServices;