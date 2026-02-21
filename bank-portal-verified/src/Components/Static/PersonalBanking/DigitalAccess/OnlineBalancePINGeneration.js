import React from "react";


const BalancePINGeneration = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <div className="">
                    <p className="title">Online PIN Generation ( Green PIN)</p>
                </div>
                <hr />
                <div className="d-flex">

                    <div className="region region-content">
                        <p className="sub-title">Create or Reset your ATM PIN</p>
                            <p>ATM PIN can be generated using;</p>
                            <h5>Bank Website:</h5>
                            <p>
                                <ul>
                                    <li><a href="">Click here</a> to reset the ATM PIN</li>
                                    <li>Enter your 18-digit Account Number and 16-digit Debit Card Number, Expiry date & CVV</li>
                                    <li>Set your new 4-digit ATM PIN</li>
                                    <li>Enter the security details & your ATM PIN will activate after a cooling period of 24 hours</li>
                                </ul>
                            </p>
                            <h5>Any of our Bank ATM:</h5>
                            <p>
                                <ul>
                                    <li>Insert your Debit Card at any CSB ATM</li>
                                    <li>Choose New/ Forgot PIN</li>
                                    <li>Authenticate using your details</li>
                                    <li>Set your new 4-digit ATM PIN & Confirm</li>
                                    <li>Your PIN is set instantly</li>
                                </ul>
                            </p>
                            <h5>CSB Net Banking:</h5>
                            <p>
                                <ol>
                                    <li>Log into Net Banking</li>
                                    <li>Click on Set/Change ATM PIN</li>
                                    <li>Set your PIN instantly</li>
                                </ol>
                            </p>

                        <p className="sub-title">Create / Reset your Mobile Banking MPIN</p>
                        <p><a href="">Click here</a> to Generate MPIN Online using OTPs</p>
                        <p>
                            <ul>
                                <li>Enter Account No. / USERID / DOB / Registered Mobile No. / Registered Email ID </li>
                                <li>Select KYC Type from the list and Select Required Channel Type from the list </li>
                                <li>Create preferred MPIN and Your Credentials will be activated in 24 Hours </li>
                                <li>Enter CAPTCHA & Click to send OTPs to registered mobile number and Email ID</li>
                            </ul>
                        </p>
                        <p>In Net Banking :</p>
                        <p>
                            <ul>
                                <li>Use Set MPIN option in you Net Banking dashboard and create MPIN instantly </li>
                            </ul>
                        </p>

                        <p className="sub-title">Create / Reset your Net Banking passwords</p>
                        <p><a href="">Click here</a> to Generate Net Banking passwords using OTPs</p>
                        <p>
                            <ul>
                                <li>Enter Account No. / USERID / DOB / Registered Mobile No. / Registered Email ID </li>
                                <li>Select KYC Type from the list and Select Required Channel Type from the list </li>
                                <li>Create preferred MPIN and Your Credentials will be activated in 24 Hours </li>
                                <li>Enter CAPTCHA & Click to send OTPs to registered mobile number and Email ID</li>
                            </ul>
                        </p>
                        <p><a href="">Click here</a> to Generate Net Banking passwords using Debit Card</p>
                        <p>
                            <ul>
                                <li>Enter Account No. / USERID / DOB </li>
                                <li>Card Number/Expiry date and CVV</li>
                                <li>Set your preferred password</li>
                                <li>Enter Captcha and Submit</li>
                            </ul>
                        </p>

                        <p className="sub-title">Retrieve your UserID</p>
                        <p>
                            <ul>
                                <li>You can now retrieve your User ID instantly by sending SMS GETUSERID to 56161 from your registered mobile number</li>
                                <li>Alternatively you can also retrieve your User ID online .<a href="">Click here</a> to retrieve & You will receive your User ID as SMS to your registered mobile number.</li>
                            </ul>
                        </p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default BalancePINGeneration;