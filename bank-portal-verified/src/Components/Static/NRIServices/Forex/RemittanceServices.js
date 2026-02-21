import React from "react";
import swift from "../../../../img/static/RemittanceService/swift.jpg"
import global from "../../../../img/static/RemittanceService/global.jpg"
import exchange from "../../../../img/static/RemittanceService/exchange.jpg"
import cheque from "../../../../img/static/RemittanceService/cheque.jpg"
import transfer from "../../../../img/static/RemittanceService/transfer.jpg"
import '../../../../css/static/Home/cardServices.css'


const RemittanceServices = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <section className="section">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-12 mb-4 text-center">
                                <h3 className="main-heading">Inward Remittances - Remittance to India</h3>
                                <p className="p-2">Living abroad, away from your homeland can be challenging. But sending money home to your loved 
                                    ones need not be. CSB offers several modes of money transfers for our NRI customers, from anywhere 
                                    in the world to India. Some of the avenues are highlighted as below:</p>
                                <div className="underline mx-auto"></div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={swift} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>SWIFT</h4>
                                        <p>Our bank offers SWIFT services - the fastest and most secured mode of exchanging financial messages between Banks and Institutions.</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={global} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Correspondent Bank</h4>
                                        <p>The correspondent banking arrangements of CSB with International banks across the world facilitate dealing in major currencies. </p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={exchange} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Exchange Houses</h4>
                                        <p>Our bank's exchange house arrangements offers one of the fastest means of money transfer for NRI customers in GCC region.</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={cheque} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Foreign Currency Cheques / DDs</h4>
                                        <p>Deposit your personal cheques drawn on a bank abroad at your branch to get the amount credited to your account.</p>
                                        <p>
                                            <a href="#" className="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={transfer} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Money Transfer Service</h4>
                                        <p>Receiving personal inward remittances in India from abroad is made easy with our bank's money transfer partner services.</p>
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

export default RemittanceServices;