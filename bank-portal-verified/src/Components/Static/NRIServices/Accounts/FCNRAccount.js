import React from "react";
import pdflogo from "../../../../img/pdf.png";

const FCNR = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <div className="">
                    <p className="title">FCNR Account</p>
                </div>
                <hr />
                <div className="d-flex">

                    <div className="region region-content">
                        <p className="sub-title">Overview</p>
                            <p>An Foreign Currency Non-Resident Account is a fixed deposit account opened for depositing income earned 
                                overseas. The account is held in foreign currency. Account available in a choice of 7 currencies: USD, 
                                GBP,JPY, CAD, AUD, SGD, and HKD</p>

                        <p className="sub-title">Features</p>
                        <p>
                            <ul>
                                <li>Principal alongwith interest freely repatriable in the currency of your choice. </li>
                                <li>No Exchange Risk as the deposit is maintained in foreign currency. </li>
                                <li>Loans/overdrafts in rupees can be availed by NRI depositors or 3rd parties against 
                                    the security of these deposits. However, loans in foreign currency against FCNR (B) 
                                    deposits in India can be availed outside India through our correspondent Banks. </li>
                                <li>No Wealth Tax & Income Tax is applicable on these deposits.</li>
                                <li>Free remittance up to Rs.1 lac per annum from his account to anywhere in India, subject to recovery of out of pocket expenses. </li>
                                <li>Depository services: 50% concessions on service charges of our bank till the deposits remain with the bank. </li>
                                <li>Free Lockers facility for the customers maintaining a minimum balance of $ 10000 or its equivalent. </li>
                                <li>No Inter-branch (Intersol) transaction charges for banking transactions, by the account holders, in the CBS branches and 
                                    Free Internet Banking facility. </li>
                                <li>Free multicity chequebook for CBS branch customers</li>
                                <li>No collection charges on any instrument collected in account holder`s account, up to Rs.1 lac per annum, from anywhere 
                                    in India subject to recovery of out of pocket expenses. </li>
                            </ul>
                        </p>

                        <p className="sub-title">Difference between FCNR, NRO and NRE accounts</p>

                        <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th colspan="5" className="text-center">Key differences between FCNR, NRO, and NRE account are tabulated below:</th>
                            </tr>
                            <tr>
                                <th scope="col">Particulars</th>
                                <th scope="col">FCNR</th>
                                <th scope="col">Non Resident Ordinary (NRO) Accounts</th>
                                <th scope="col">Non Resident External (NRE) Accounts</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th scope="row">Denomination</th>
                                <td>Foreign currency</td>
                                <td>Indian currency</td>
                                <td>Indian currency</td>
                            </tr>
                            <tr>
                                <th scope="row">Type of Account</th>
                                <td>Recurring Deposit/ Fixed Deposit</td>
                                <td>Current account/ savings account/ Recurring Deposit/ Fixed Deposit</td>
                                <td>Current account/ savings account/ Recurring Deposit/ Fixed Deposit</td>
                            </tr>
                            <tr>
                                <th scope="row">Repatriability of Funds</th>
                                <td>No restrictions</td>
                                <td>No restrictions on interest earned, principal repatriable up to specified limits</td>
                                <td>No restrictions</td>
                            </tr>
                            <tr>
                                <th scope="row">Taxation on interest income</th>
                                <td>Exempt</td>
                                <td>Taxable</td>
                                <td>Exempt</td>
                            </tr>
                        </tbody>
                        </table>

                        <p className="sub-title">Eligibility</p>
                        <p>The following individuals are eligible to open Foreign Currency Non-Resident Account:</p>
                        <br />
                        <p><strong>NRI (Non Resident Indian)</strong></p>
                        <p><strong>An Indian citizen residing outside India for the purpose of:</strong></p>
                        <p>
                            <ul>
                                <li>Employment, studies, business or vocation </li>
                                <li>Individual posted in UN organisation or official deputed abroad by Government of India or public sector undertakings </li>
                                <li>Indian nationals who may be Mariners or working on oil rigs or foreign registered airlines </li>
                            </ul>
                        </p>
                        <p><strong>PIO (Person of Indian origin)/ OCI (Overseas Citizen of India)</strong></p>
                        <p><strong>An individual holding a Foreign passport (other than Pakistani and Bangladeshi) who:</strong></p>
                        <p>
                            <ul>
                                <li>Has held an Indian passport at any point of time </li>
                                <li>Parent or their grandparent was Citizen of India by virtue of the Constitution of India or India Citizen Act 1955 </li>
                                <li>Is a spouse of an Indian Citizen or spouse of PIO </li>
                            </ul>
                        </p>

                        <p className="sub-title">Documents</p>
                        <p>Here is the list of required documents for applying for NRE account.</p>
                        <p><a href="#" className="p-2"><img src={pdflogo} width="20px" /> click here to download</a></p>
                    </div>
                    <div className="formbold-form-wrapper p-4">
                        <form>
                            <div className="row">
                                <div className="formbold mt-5 mb-4">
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

                            <div className="formbold mb-5">
                                <input
                                    type="text"
                                    name="phone"
                                    id="phone"
                                    placeholder="Enter phone number"
                                    className="formbold-form-input"
                                    required
                                />
                            </div>
                            <div className="formbold mb-5">

                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    placeholder="Enter your email"
                                    className="formbold-form-input"
                                    required
                                />
                            </div>
                            <div className="formbold mb-5">

                                <input
                                    type="text"
                                    name="country"
                                    id="country"
                                    placeholder="Enter Your Country Name"
                                    className="formbold-form-input"
                                    required
                                />
                            </div>


                            <div className="text-center">
                                <button className="formbold-btn mt-2"> Enquire Now </button>
                            </div>

                        </form>
                    </div>
                </div>
            </section>
        </>
    )
}

export default FCNR;