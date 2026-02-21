import React from "react";


const KYCVerification = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <div className="">
                    <p className="title">KYC Verification</p>
                </div>
                <hr />
                <div className="d-flex">

                    <div className="region region-content">
                        <p className="sub-title">Need for KYC</p>
                            <p>A series of protocols for confirming a user's identification before or while conducting business with 
                                banks and other financial organizations is known as KYC, sometimes known as “Know Your Customer” or 
                                “Know Your Client.” Following KYC regulations can assist prevent the funding of terrorism, money 
                                laundering, and other common fraud schemes.</p>
                            <p>Financial institutions can more precisely identify suspicious actions by first confirming a customer's 
                                identity and intents at the time of account opening, then understanding their transaction patterns.</p>
                            <p>KYC is a crucial procedure for assessing client risk and deciding whether the customer can fulfill 
                            the requirements of the organization to use their services. Additionally, adhering to anti-money laundering 
                            (AML) legislation is required by law.</p>

                            <p className="sub-title">KYC procedure</p>
                            <p>Physical copies of the address and identification documents that have been self-attested are used for this sort of KYC verification.</p>
                            <p>Steps to be followed for offline KYC verfification:
                                <ol>
                                    <li>Visit any nearest branch of our bank</li>
                                    <li>Take the KYC Application form and fill the details</li>
                                    <li>Submit the filled form and all the required documents at the branch</li>
                                </ol>
                            </p>

                        <p className="sub-title">List of Documents to be submitted:</p>
                        <p>Please Submit the following (Mandatory) documents:</p>
                        <p>
                            <ul>
                                <li>A recent photograph </li>
                                <li>PAN / Form60 </li>
                            </ul>
                        </p>
                        <p>And any one of the below mentioned document for Proof of Identity and Proof of Address.</p>
                        <p>
                            <ul>
                                <li>Aadhaar Card</li>
                                <li>Driving License</li>
                                <li>Voter's Identity Card</li>
                                <li>NREGA</li>
                                <li>Passport (Mandatory for NRI Customers - Please share copy of the new passport as and 
                                    when renewed for bank to update records in future).</li>
                                <li>VISA / OCI Card (Mandatory for NRI Customers)</li>
                                <li>FATCA (Mandatory for NRI Customers)</li>
                            </ul>
                        </p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default KYCVerification;