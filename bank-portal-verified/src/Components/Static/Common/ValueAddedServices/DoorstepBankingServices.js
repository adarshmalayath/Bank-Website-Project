import React from "react";
import '../../../../css/static/doorstep.css';

const Doorstep = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <div className="">
                    <p className="title">Doorstep Banking Services</p>
                </div>
                <hr />
                <div className="d-flex">

                    <div className="region region-content">

                        <p>
                        Bank aims at empowering its customers with services that make banking convenient, safe and secure. 
                        While we offer one of the largest ATM networks in the country and provide best-in-class Digital Banking 
                        services to our customers, we also realise that certain banking services are required at your doorstep, 
                        in cases of emergency or otherwise.
                        </p>

                        <p>To avail Doorstep Banking service, just call on our Phone Banking number and speak to a Phone 
                            Banking Officer* for any of the following services:</p>

                        <p>
                            <ul className="common-ul">
                                <li>Pick up of Cash and instruments against receipt</li>
                                <li>Delivery of cash against withdrawal from account**</li>
                                <li>Delivery of demand drafts.</li>
                                <li>Submission of Know Your Customer (KYC) documents.</li>
                                <li>Life certificate at the premises/ residence of such customers.</li>
                            </ul>
                        </p>
                        <p>Doorstep Banking facility is available across all branches of the bank within 
                            India and can be availed by all Savings Account and Current Account holders.</p>

                    <div className="">
                        <p className="sub-title">Terms and Conditions for Doorstep Banking</p>
                    </div>
                        <p>The following terms and conditions will be applicable on Doorstep Banking service:</p>
                        <p>
                            <ul className="common-ul">
                                <li>Pick-up/delivery address can be only the registered communication address.</li>
                                <li>Registered address cannot be more than 5 kms from any nearby branch.</li>
                                <li>One doorstep banking request per day per customer will be allowed.</li>
                                <li>Customer needs to share an ID proof and show the SMS sent by the bank to the delivery/pick-up vendor.</li>
                                <li>For cash pick-up for Savings Account and Current Account customers, the per instance amount shall not exceed INR 50,000.</li>
                                <li>Customer needs to share an ID proof and show the SMS sent by the bank to the delivery/pick-up vendor.</li>
                                <li>Customer should also verify the details of the vendor (ID Card) with the details mentioned in the delivery/pick-up slip.</li>
                                <li> All requests at the Phone Banking centre received till 1:00 PM will be forwarded to the branch on the same day. Requests post 1:00 PM may be responded the next day (branches may choose to respond on the same day as per discretion of the branch). On working Saturdays, the agent will accept requests only till 11:30 AM.</li>
                                <li>Customers are requested to note that the bank shall not be liable or responsible, either legally or financially, in any manner whatsoever for any failure to offer doorstep services under circumstances which are beyond the control of the bank.</li>
                            </ul>
                        </p>
                    </div>
                    <div className="formbold-form-wrapper1 p-4">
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
                            <div className="formbold-mb-5">

                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    placeholder="Enter your email"
                                    className="formbold-form-input"
                                    required
                                />
                            </div>
                            <div className="formbold-mb-5">

                                <input
                                    type="text"
                                    name="loc"
                                    id="loc"
                                    placeholder="Enter Location"
                                    className="formbold-form-input"
                                    required
                                />
                            </div>


                            <div className="text-center">
                                <button className="formbold-btn mt-4"> Apply Now </button>
                            </div>

                        </form>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Doorstep;

