import React from "react";
import pdflogo from "../../../../img/pdf.png";

const UpdateKYC = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <div className="">
                    <p className="title">Update KYC</p>
                </div>
                <hr />
                <div className="d-flex">

                    <div className="region region-content">
                        <p className="sub-title">Process</p>
                            <p>We are happy to inform you that we are in the process of updating your profile in our database. 
                                This will enable us to serve you better through multiple delivery channels including Relationship 
                                Banking, Digital Banking Channels like Net Banking, Mobile Banking, CSB E-Passbook and other 
                                value-added services, as well as being compliant with the Know Your Customer (KYC) guidelines of RBI.</p>
                            <p>We request you to kindly download the attached Customer Profile Form and submit the same along with 
                                relevant supporting KYC documents. Signature is to be affixed on both the Customer Profile form 
                                and KYC document copy. In the case of Joint accounts kindly take an additional copy of the 
                                Customer Profile form and submit KYC documents for each of the joint client holders.</p>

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

                        <p className="sub-title">KYC Update Form</p>
                        
                        <p><a href="#" className="p-2"><img src={pdflogo} width="20px" /> click here to download</a></p>
                        <p>Kindly follow the below steps for updating your KYC :</p>
                        <p>
                            <ol>
                                <li>Download KYC Update Form.</li>
                                <li>Fill the form wit accurate information to avoid any deviations in the process.</li>
                                <li>Send the dully filled KYC Update form as welll as the required documents to our nearest branch</li>
                            </ol>
                        </p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default UpdateKYC;