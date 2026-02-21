import React from "react";
import { Carousel } from 'react-bootstrap';
import pdflogo from '../../img/pdf.png'
import '../../css/loan.css'

const PersLoan = () => {

    return (
        <>

            {/* Hero Unit */}

            <div className="container-fluid hero-header bg-light">

                <Carousel variant="dark" fade>
                    <Carousel.Item>
                        <img
                            className="d-block w-100"
                            src="https://www.kotak.com/content/dam/Kotak/guidance/hero-slider-banner/5-things-you-should-know-about-personal-loan-d.jpg"
                            alt="First slide"
                        />
                        {/* <Carousel.Caption>
                            <h1 className="carousal-title">Home Loan</h1>
                        </Carousel.Caption> */}
                    </Carousel.Item>
                    <Carousel.Item>
                        <img
                            className="d-block w-100"
                            src="https://www.kotak.com/content/dam/Kotak/article-images/4-tips-to-get-the-best-personal-loan-interest-rates-desk.jpg"
                            alt="Second slide"
                        />

                        {/* <Carousel.Caption>
                            <h1 className="carousal-title">Home Loan</h1>
                        </Carousel.Caption> */}
                    </Carousel.Item>
                </Carousel>
            </div>

            {/* Main Content */}
                <section className="container-fluid col-lg-10">
                    <div className="">
                        <p className="title">Personal Loan</p>
                    </div>
                    <hr />
                    <div className="d-flex">
                        <div className="region region-content">

                            <p>Choose the right thing, opt for the housing loan that suits you best and you are settled for life.
                                And remember, when you go for a housing loan, you stand to enjoy tax benefits too. All the more reason
                                why you needn't have second thoughts when applying for a housing loan, especially one with Bank!</p>

                            <p className="sub-title">Bank Personal Loans - Interest Rates slashed</p>
                            <p>(*Interest rates are subject to change Floating interest rate linked to RLLR)</p>
                            <p>Affordable personal loans from Bank with attractive features like:</p>

                            <p>
                                <ul className="common-ul">
                                    <li>Quick processing.</li>
                                    <li>Simple documentation.</li>
                                    <li>Zero prepayment penalty.</li>
                                    <li>Loans for both residents & NRIs.</li>
                                    <li>More benefits with PMAY (Pradhan Mantri Awas Yojana)</li>
                                </ul>
                            </p>

                            <p className="sub-title">Other Personal Loan Products</p>
                            <p>
                                <ul className="common-ul">
                                    <li>Bank Loan - For purchase of things.</li>
                                </ul>
                            </p>

                            <p className="sub-title">Requirements</p>
                            <p>
                                For the information regarding the documents and other requirements for the loan application
                            </p>
                            <p><img src={pdflogo} width="20px" /><a href="#" className="p-2">click here</a></p>
                        </div>

                        <div className="formbold-form-wrapper p-4">
                            <form>
                                <div className="row">
                                    <div className="formbold-mb-5">
                                        <input
                                            type="text"
                                            name="name"
                                            id="name"
                                            placeholder="Enter Full Name"
                                            className="formbold-form-input"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="formbold-mb-5">
                                    <input
                                        type="text"
                                        name="phone"
                                        id="phone"
                                        placeholder="Enter phone number"
                                        className="formbold-form-input"
                                        required
                                    />
                                </div>
                                <div class="formbold-mb-5">

                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        placeholder="Enter your email"
                                        className="formbold-form-input"
                                        required
                                    />
                                </div>
                                <div class="formbold-mb-5">

                                    <input
                                        type="text"
                                        name="prop"
                                        id="prop"
                                        placeholder="Enter Property Type"
                                        className="formbold-form-input"
                                        required
                                    />
                                </div>
                                <div class="formbold-mb-5">

                                    <input
                                        type="text"
                                        name="loc"
                                        id="loc"
                                        placeholder="Enter Location"
                                        className="formbold-form-input"
                                        required
                                    />
                                </div>
                                <div className="row">
                                    <div className="col-lg-6">
                                        <div className="formbold-mb-5">
                                            <label for="customer" class="formbold-form-label"> Existing Customer </label>
                                            <div className="radioIp row mt-3">
                                                <div className="col-lg-4">
                                                    <div className="form-check">
                                                        <input type="radio" className="form-check-input item" id="radio1" name="optradio" value="option1" checked /> Yes
                                                        <label className="form-check-label" htmlFor="radio1"></label>
                                                    </div>
                                                </div>
                                                <div className="col-lg-4">
                                                    <div className="form-check">
                                                        <input type="radio" className="form-check-input item" id="radio2" name="optradio" value="option2" /> No
                                                        <label className="form-check-label" htmlFor="radio2"></label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>


                                <div className="text-center">
                                    <button class="formbold-btn"> Enquire Now </button>
                                </div>

                            </form>
                        </div>


                    </div>
            </section>
        </>
    )
}

export default PersLoan