import React from "react";


const UpdateKYC = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <div className="">
                    <p className="title">Card Service</p>
                </div>
                <hr />
                <div className="d-flex">

                    <div className="region region-content">
                        <p className="sub-title">Overview</p>
                            <p>Card service gives customer additiona benefits of managing their cards</p>

                        <p className="sub-title">Features</p>
                        <p>
                            <ul>
                                <li>View outstanding balance and due date </li>
                                <li>View available credit limit </li>
                                <li>View unbilled and unsettled transactions </li>
                                <li>View redeemable reward points</li>
                                <li>View accumulated reward points </li>
                                <li>View linked EMIs on Credit Card </li>
                                <li>View e-statement on registered mail </li>
                                <li>Enable/disable online/ contactless/ POS/ ATM transactions </li>
                                <li>Limit settings for online/ contactless/ POS/ ATM transactions</li>
                                <li>Temporary deactivate/ activate card </li>
                                <li>Permanently block (hotlist) and/or re-issue card </li>
                                <li>Replace/renew your damaged/lost credit card</li>
                                <li>Place a card closure request</li>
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
                                        required/>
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


                            <div className="text-center">
                                <button className="formbold-btn"> Enquire Now </button>
                            </div>

                        </form>
                    </div>
                </div>
            </section>
        </>
    )
}

export default UpdateKYC;