import React from "react";


const Business = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <div className="">
                    <p className="title">Business Services</p>
                </div>
                <hr />
                <div className="d-flex">

                    <div className="region region-content">
                        <p className="sub-title">Overview</p>
                            <p>The business banking group at our Bank caters to the needs of corporate entities and provides a 
                                range of commercial banking products and services to corporates. This includes regular 
                                banking services, corporate accounts, salary accounts, cash management services, short 
                                term funding including working capital finance, long term solutions including Term Loans 
                                and trade finance services.</p>
                            <p>Our Bank has also set up a centralized corporate banking team to work with other banks that 
                                arrange syndicated loans.</p>

                        <p className="sub-title">Working Capital Finance</p>
                        <p>Our bank offers range of working capital facilities - affordable, convenient financial solutions that 
                            help in running an efficient enterprise. You can choose from the range of products including : 
                            Term Loans, Cash Credit, Letter of Credit, Bank Guarantee, Bill Discounting and more.</p>

                        <p className="sub-title">Corporate loans</p>
                        <p>To meet balance sheet funding/ cash flow requirements/ immediate funding requirements.</p>

                        <p className="sub-title">Term Loans</p>
                        <p>We provide term loans for investment in fixed assets, like plant and machinery, sheds, buildings, 
                            furniture etc., payable in installments. Repayment periods normally extend up to 8 years. However 
                            the tenure and other terms are based on specific needs of the borrower, our risk perception of the 
                            deal and are transaction specific.</p>

                        <p className="sub-title">Bill Finance</p>
                        <p>Purchase/ sale bill discounting.</p>

                        <p className="sub-title">Export/ Import Finance</p>
                        <p>Pre- and post-shipment financing, forward covers, buyer's credit and finance in foreign currency.</p>

                        <p className="sub-title">Buyer's/ Supplier's Credit</p>
                        <p>Arrangement of buyer's/ supplier's credit through overseas banks/ correspondents to help reduce cost for 
                            importers as per RBI guidelines.</p>

                        <p className="sub-title">Letter of Credit</p>
                        <p>Letter of credit service for importers.</p>

                        <p className="sub-title">Bank Guarantee</p>
                        <p>Bank guarantees favouring government, quasi government bodies, and corporates to support business needs such 
                            as performance bonds, customary bonds, and bid-bonds.</p>

                        <p className="sub-title">Bills discounted under domestic letters of credit</p>
                        <p>Customers who supply goods against domestic letters of credit opened by their buyers are allowed to discount 
                            bills drawn under letters of credit opened by banks in India.</p>
                        
                        <p className="sub-title">Cash Management</p>
                        <p>Cash management products/services are offered to clients as added services for collecting receivables, managing 
                            payables, and managing cash, as well as using it for short-term investing.</p>

                        <p className="sub-title">Doorstep Banking</p>
                        <p>Do all your banking without stepping out of your office.</p>
                        <p>
                            <ul>
                                <li><strong>Cash Pickup & Cash Delivery:</strong>
                                <p>Our Bank doorstep banking offers services like cash pickup and delivery of cash. The doorstep banking 
                                    is a convenient way of doing basic banking tasks like depositing cash without any risk. Be assured of 
                                    highest levels of security. Skip queues and bank visits.</p></li>
                                <li><strong>Cheque Pickup & Reconciliation:</strong>
                                <p>Our Bank provides cheque pickup facility from your office/branch/distributor within the country and 
                                    credit your current account on realisation. Our Bank also provides centralised MIS and pooling facility 
                                    that helps in easy reconciliation and better management of Funds.</p></li>
                                <li><strong>Corporate Internet Banking:</strong>
                                <p>Our Bank provides cheque pickup facility from your office/branch/distributor within the country and 
                                    credit your current account on realisation. Our Bank also provides centralised MIS and pooling facility 
                                    that helps in easy reconciliation and better management of FundsA state-of-the-art online platform 
                                    “Bank CorpNet” is designed to integrate with your existing systems and ensure safe and secure flow of 
                                    transactions. “Bank CorpNet” enables seamless processing of Bulk transactions through RTGS / RTGS / Internal 
                                    Funds Transfer and Salary Payments, thus effectively reducing the turnaround time.</p></li>
                            </ul>
                        </p>

                        <p className="sub-title">Treasury Products</p>
                        <p>Forex hedging solutions and advisory services.With our bank, it's support all the way.</p>

                        <p className="sub-title">Current Account</p>
                        <p>Our bank Current Accounts offers the best of product features and transactional services for corporates and businesses. 
                            Enjoy the environment of a service friendly bank with a comfortable balance requirement to go along with the growth 
                            of your business enterprise.</p>

                        <p className="sub-title">Salary/Payroll Account</p>
                        <p>The CSB Salary/Payroll solution is a benefit-rich program with several benefits for both Employers and Employees.
                        <br/>The Employer enjoys the convenience of easy disbursements of salaries (among other benefits) and the Employees benefit 
                        with features like quick credit of salaries, offers on bill payments, phone banking, free internet banking and much more.
                        </p>

                        <p className="sub-title">Trade Finance</p>
                        <p>Our export focused services include Packing Credit, Export Bills Collection / Discounting / Negotiation / Purchase / Rupee 
                            Advance, Export LC advising and Advance remittance against exports. We offer a range of services for importers too - 
                            Import Letter of Credit, Import bill Collections / Direct Bills / Advance Remittance against Imports, Buyer's Credit / 
                            Supplier's Credit. Our remittance products are very competitive - Foreign: Inward and Outward Remittances, Cheque Collection 
                            / Purchase, Demand Draft. We also offer inland products like Letter of Credit, Bank Guarantee, Bills Discounting / Purchase 
                            under LC / Non-LC, Bills for Collection.</p>

                        
                    </div>
                    <div className="formbold-form-wrapper1 p-4">
                        <form>
                            <div className="row">
                                <div className="formbold mt-3 mb-4">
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
                            <div class="formbold mb-5">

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
                                <button class="formbold-btn"> Enquire Now </button>
                            </div>

                        </form>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Business;