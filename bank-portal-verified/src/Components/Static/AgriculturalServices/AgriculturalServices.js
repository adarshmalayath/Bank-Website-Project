import React from "react";
import loan from "../../../img/static/AgriculturalServices/loan.jpg"
import rural from "../../../img/static/AgriculturalServices/rural.jpg"
import financial from "../../../img/static/AgriculturalServices/financial.jpg"
import mandi from "../../../img/static/AgriculturalServices/mandi.jpg"
import weather from "../../../img/static/AgriculturalServices/weather.jpg"
import training from "../../../img/static/AgriculturalServices/training.jpg"
import '../../../css/static/Home/cardServices.css'


const AgriculturalServices = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <section className="section">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-12 mb-4 text-center">
                                <h3 className="main-heading">Agricultural Services</h3>
                                <div className="underline mx-auto"></div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={loan} className="w-100 img" alt="image1" />
                                    <div className="card-body p-3">
                                    <h4>Loans</h4>
                                        <p>Our Bank provides Loans for fulfilling the financial requirements of the farmers.</p>
                                        <p>
                                            <a href="#" class="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                            <a href="#" class="btn btn-outline-primary" data-original-title="" title="">Apply Now</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={rural} className="w-100 img" alt="image1" />
                                    <div className="card-body p-3">
                                    <h4>Microfinance and Rural</h4>
                                        <p>Axis Bank embarked on a unique Rural Banking Initiative to spread its presence in the rural areas.</p>
                                        <p>
                                            <a href="#" class="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                            <a href="#" class="btn btn-outline-primary" data-original-title="" title="">Apply Now</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={financial} className="w-100 img" alt="image1" />
                                    <div className="card-body p-3">
                                    <h4>Financial Inclusions</h4>
                                        <p>Delivery of Financial Services in a convenient manner and at an affordable cost..</p>
                                        <p>
                                            <a href="#" class="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                            <a href="#" class="btn btn-outline-primary" data-original-title="" title="">Apply Now</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={mandi} className="w-100 img" alt="image1" />
                                    <div className="card-body p-3">
                                    <h4>Mandi Prices</h4>
                                        <p>Get to learn the latest market prices of crops, so none of the farmers gets cheated out of the money that they deserve.</p>
                                        <p>
                                            <a href="#" class="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                            <a href="#" class="btn btn-outline-primary" data-original-title="" title="">View Now</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={weather} className="w-100 img" alt="image1" />
                                    <div className="card-body p-3">
                                    <h4>Weather Today</h4>
                                        <p>Learn about accurate and latest weather reports, to help farmers prepare themselves accordingly and reduce any negative 
                                            effect occuring due to weather change.</p>
                                        <p>
                                            <a href="#" class="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                            <a href="#" class="btn btn-outline-primary" data-original-title="" title="">View Now</a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={training} className="w-100 img" alt="image1" />
                                    <div className="card-body p-3">
                                    <h4>Training Farmers</h4>
                                        <p>Provides the facility of training for farmers from experts from the field of agriculture on the best pratices 
                                            to be applied.</p>
                                        <p>
                                            <a href="#" class="btn btn-primary pull-right" data-original-title="" title="">Learn More</a>
                                            <a href="#" class="btn btn-outline-primary" data-original-title="" title="">Apply Now</a>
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

export default AgriculturalServices;