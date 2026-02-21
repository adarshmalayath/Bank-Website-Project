import React from "react";
import pdflogo from "../../../../img/pdf.png";


const NRO = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <div className="">
                    <p className="title">NRO Account</p>
                </div>
                <hr />
                <div className="d-flex">

                    <div className="region region-content">
                        <p className="sub-title">Overview</p>
                            <p>An account devised to simplify and eliminate the headache to maintain and manage an NRI's income 
                                earned in India. Exclusively designed for NRIs to make the herculean task of managing and tabulating 
                                income earned in Indiaa thing of the past. Enjoy the simplicityand ease of transaction duly enabled 
                                by a robust Information Technology platform.</p>
                            <p>NRO Accounts are designed to maintain and manage an NRI'sincome earned in India such as Rent, 
                                Dividends, Commission, Pension, etc. The amount realized on account of sale of immovable property 
                                in India, Sale of securities such as Shares, Mutual funds, etc., can also be parked and managed 
                                through NRO accounts.</p>

                        <p className="sub-title">Features</p>
                        <p>
                            <ul>
                                <li>Suitable for Non Resident Indians having income in India. There is no restriction on the number 
                                    and amount of deposits. </li>
                                <li>Facility to withdraw through cheque /withdrawal slip/ATMs/Banking Correspondents. </li>
                                <li>Nomination facility available. </li>
                                <li>RuPay Debit Card.</li>
                                <li>Instant SMS Alerts. </li>
                                <li>Free Email Alerts. </li>
                                <li>TDS applicable as per the extant IT guidelines. </li>
                                <li>NRI Family Card. </li>
                                <li>Account can be withdrawn for making local payments in Rupees.</li>
                                <li>Money2India: Safe and simple online money transfer tracking service with online transfer to over 100 banks in India. </li>
                                <li>Interest income is subject to deduction of tax at source @ 30.90%. In case, depositor is resident 
                                    of any of those countries with whom India has a DTAA, the tax will be deducted as per DTAA 
                                    (Double Taxation Avoidance Agreement) agreed between India and the respective country. </li>
                            </ul>
                        </p>

                        <p className="sub-title">Eligibility</p>

                        <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th colspan="5" className="text-center">Eligibility Conditions For Opening Of Resident Indian Or Nri Accounts</th>
                            </tr>
                            <tr>
                                <th scope="col">Residential Status</th>
                                <th scope="col">Domestic / Resident Accounts</th>
                                <th scope="col">Non Resident Ordinary (NRO) Accounts</th>
                                <th scope="col">Non Resident External (NRE) Accounts</th>
                                <th scope="col">Foreign Currency Non-resident (Bank) Accounts</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th scope="row">NRI</th>
                                <td>Not-permitted</td>
                                <td>Permitted</td>
                                <td>Permitted</td>
                                <td>Permitted</td>
                            </tr>
                            <tr>
                                <th scope="row">PIO</th>
                                <td>Not-permitted</td>
                                <td>Permitted</td>
                                <td>Permitted</td>
                                <td>Permitted</td>
                            </tr>
                            <tr>
                                <th scope="row">OCI</th>
                                <td>Permitted in certain cases</td>
                                <td>Permitted</td>
                                <td>Permitted</td>
                                <td>Permitted</td>
                            </tr>
                            <tr>
                                <th scope="row">Foreign Nationals on employment in India</th>
                                <td>Permitted</td>
                                <td>Not-permitted</td>
                                <td>Not-permitted</td>
                                <td>Not-permitted</td>
                            </tr>
                            <tr>
                                <th scope="row">Foreign Students studying in India</th>
                                <td>Not-permitted</td>
                                <td>Permitted</td>
                                <td>Not-permitted</td>
                                <td>Not-permitted</td>
                            </tr>
                            <tr>
                                <th scope="row">Foreign Tourists on short visit to India</th>
                                <td>Not-permitted</td>
                                <td>Permitted</td>
                                <td>Not-permitted</td>
                                <td>Not-permitted</td>
                            </tr>
                        </tbody>
                        </table>

                        <p className="sub-title">Permissible Credits</p>
                        <p>
                            <ul>
                                <li>Transfer from another Resident Indian / NRE / FCNR (B) account. </li>
                                <li>Transfer from another NRO account but only for payment of legitimate dues in India. </li>
                                <li>Fresh remittance from abroad through banking channel. </li>
                                <li>Personal cheques drawn on foreign account.</li>
                                <li>Proceeds of Foreign Currency Notes / Travelers cheques tendered by NRI / PIO / OCI, while 
                                    visiting India. Amounts in excess of USD 5000 (or equivalent) in currency or USD 10,000/- 
                                    (or equivalent) in Travelers cheques should be accompanied by a Currency Declaration Form. </li>
                                <li>Interest, dividend and maturity proceeds of investments made in India etc on non-repatriable basis. </li>
                            </ul>
                        </p>

                        <p className="sub-title">Terms & Conditions</p>
                        
                        <p className="sub-title">Premature Withdrawals</p>
                        <p>
                            
                            <ul>
                                <li><strong>Tenors :</strong> Premature withdrawal </li>
                                <li><strong>Below Rs.1 Crore</strong></li>
                                <ul>
                                    <li>No interest is payable if the deposit is withdrawn before 7 days.</li>
                                    <li>Effective 01st April 2017, Penalty for Premature Withdrawal for Retail Term Deposits will be applicable as under:</li>
                                    <ul>
                                        <li><strong>Description</strong> Up to Rs.5.00 lacs /<strong> Penalty (All Tenors)</strong> - 0.50%</li>
                                        <li><strong>Description</strong> Above Rs.5.00 lacs but below Rs.1 Crore /<strong> Penalty (All Tenors)</strong> - 1%</li>
                                    </ul>
                                    <li>The interest shall be 0.50% or 1% below the rate applicable at the time of Deposits for the period Deposit 
                                        has remained with the Bank or 0.50% or 1% below the contracted rate, whichever is lower.</li>
                                </ul>
                                <li><strong>Rs.1 Crore & Above</strong> </li>
                                <ul>
                                    <li>No interest is payable if the deposit is withdrawn before 7 days.</li>
                                    <li>On pre-mature withdrawal of the deposit (after completion of 7 days), interest will be paid at applicable rate for 
                                        the period the deposit has actually remained with the Bank or contracted rate less Premature Penalty of 1%, whichever 
                                        is lower.</li>
                                </ul>
                            </ul>
                        </p>

                        <p className="sub-title">Tax Implications</p>
                        <p>Income Tax as per following will be deducted at source on interest earned in the NRO accounts:</p>
                        <p>
                            <ul>
                                <li>If interest income is less than or equal to Rs. 1 crore: 30.90% </li>
                                <li>If interest income is more than Rs. 1 crore: 34.608%</li>
                            </ul> 
                        </p>
                        <p>TDS on NRO deposits will be deducted on maturity or accrual basis annually, whichever occurs first.</p>

                        <p className="sub-title">Joint Account Of Non-residents With Residents</p>
                        <p>NRI/PIO/OCI customers are permitted to open and maintain their NRE accounts with their resident relative(s) (as mentioned below) 
                            as a joint holder on “Former or Survivor” basis (NRI/PIO/OCI being the former);</p>
                        <p>
                            <ul>
                                <li>they are members of a Hindu Undivided Family; </li>
                                <li>they are husband and wife; or</li>
                                <li>one person is related to the other in such manner as may be prescribed;</li>
                                <ul>
                                    <li>Father (Provided that the term “Father” includes step-father)</li>
                                    <li>Mother (Provided that the term “Mother” includes step-mother)</li>
                                    <li>Son (Provided that the term “Son” includes step-son)</li>
                                    <li>Son's wife</li>
                                    <li>Daughter</li>
                                    <li>Daughter's husband</li>
                                    <li>Brother (Provided that the term “Brother” includes step-brother)</li>
                                    <li>Sister (Provided that the term “Sister” includes step-sister)</li>
                                </ul>
                            </ul> 
                        </p>

                        <p className="sub-title">Documents</p>
                        <p>Here is the list of required documents for applying for NRO account.</p>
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

export default NRO;