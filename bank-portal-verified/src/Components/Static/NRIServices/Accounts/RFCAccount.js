import React from "react";
import pdflogo from "../../../../img/pdf.png";

const RFC = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <div className="">
                    <p className="title">RFC Account</p>
                </div>
                <hr />
                <div className="d-flex">

                    <div className="region region-content">
                        <p className="sub-title">Overview</p>
                            <p>An Resident Foreign Currency Account single currency account and can be opened in Pound Sterling (GBP), US Dollar (USD), 
                               EURO (EUR) or Japanese Yen (JPY). Deposits in multiple currencies in a single account are not permitted</p>

                        <p className="sub-title">Features</p>
                        <p>
                            <ul>
                                <li>An RFC(D) Account is maintained in the form of a Current Account and no interest is payable on deposits </li>
                                <li>Foreign currency buy rate of ICICI Bank Ltd. as prevailing for that currency on the day of the transaction, will apply for 
                                    converting the foreign currency into Indian Rupees (INR) </li>
                                <li>Foreign currency withdrawals can be made in the form of cash, traveller's cheques and foreign currency DD. Transaction limits 
                                    will be as per the prevailing RBI and FEMA guidelines </li>
                                <li>No minimum balance required and balance can be held in foreign currency</li>
                                <li>Save on cost with the preferential rates of currency conversion </li>
                                <li>Nomination facility can be availed. </li>
                                <li>Both principal and interest are payable in foreign currency. Hence, there is no exchange loss on principal and interest </li>
                                <li>It can be opened either individually or jointly with any other person eligible to open RFC account </li>
                                <li>Interest earned is subject to tax depending on the status of the account holder i.e. Resident or RNOR ( Resident but not ordinarily resident)</li>
                                <li>It can be converted to FCNR (B) / NRE accounts in case the person regains NRI status </li>
                            </ul>
                        </p>

                        <p className="sub-title">Types of RFC Accounts</p>
                        <br />
                        <p><strong>Term Deposits (TDR) </strong></p>
                        <p>
                            <ul>
                                <li>Interest is paid at a frequency of 180 days from date of Term Deposit </li>
                                <li>Foreign Currency deposits of fixed tenure </li>
                                <li>Minimum Deposit of USD 1000, GBP 1000 or EURO 1000 </li>
                                <li>Principal & interest amount are fully repatriable</li>
                                <li>Nomination facility available</li>
                                <li>Premature withdrawal allowed</li>
                                <li>Automatic renewal on maturity for the same period but at the then prevailing rate of interest.</li>
                            </ul>
                        </p>
                        <p><strong>Special Term Deposits (STDR) -</strong></p>
                        <p>
                            <ul>
                                <li>Enjoy higher returns, with interest both on your deposit and on the interest accrued i.e. interest gets 
                                    compounded after every 180 days </li>
                                <li>Foreign Currency deposits of fixed tenure </li>
                                <li>Minimum Deposit of USD 1000, GBP 1000 or EURO 1000 </li>
                                <li>Principal & interest amount are fully repatriable</li>
                                <li>Nomination facility available</li>
                                <li>Premature withdrawal permissible</li>
                                <li>Automatic renewal on maturity for the same period but at the then prevailing rate of interest</li>
                            </ul>
                        </p>

                        <p className="sub-title">Eligibility</p>
                        <p>
                            <ul>
                                <li>Resident Indian individuals can open a Resident Foreign Currency (Domestic) Current Account</li>
                                <li>An RFC (D) Account is a single individual holding account and cannot have joint holders in the account, 
                                    nor can it be opened on behalf of a minor(s)</li>
                                <li>This account is not available to non-individual entities - Proprietorship, Partnership, HUF, Companies</li>
                                <li>An RFC (D) Account can be opened only if there is an existing Savings or Current Account held in an 
                                    individual's name. In case of a new customer, an individual Savings or Current Account in INR must be 
                                    opened first. An RFC (D) Account will be opened under the same Customer ID of the individual's Savings or Current Account.</li>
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

export default RFC;