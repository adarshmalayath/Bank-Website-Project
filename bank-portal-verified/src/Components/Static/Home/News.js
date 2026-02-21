import React from "react";
import "../../../css/static/Home/news.css"
import carLoan from "../../../img/static/carLoan.jpg"
import wedding from "../../../img/static/wedding.jpg"
import creditCards from "../../../img/static/creditCards.jpg"
import loanCreditCard from "../../../img/static/loanCreditCard.jpg"
import personalLoan from "../../../img/static/personalLoan.jpg"
import otp from "../../../img/static/OTP.jpg"
import emi from "../../../img/static/EMI.jpg"
import mistake from "../../../img/static/mistake.jpg"
import currentAccount from "../../../img/static/currentAccount.jpg"

const Notifications = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <section className="section">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-12 mb-4 text-center">
                                <h3 className="main-heading">Latest News</h3>
                                <div className="underline mx-auto mb-4"/>
                            </div>
                            <div className="col-md-4">
                                <div className="card shadow">
                                    <img src={carLoan} className="img w-100 border-bottom" alt="image1" />
                                    <div className="card-body p-2">
                                        <h6>Celebrate this spring season with a brand new car</h6>
                                        <div className="d-flex justify-content-between align-items-center p-2">
                                            <span className="text-muted">10-02-23</span>
                                            <small className="text-muted">9 mins</small>
                                        </div>
                                        <p className="para">Get ready to kick off the spring season with a brand new car. You can browse 
                                        through our vehicled loans section and find the best suited loan to bring 
                                        your dream car home...</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card shadow">
                                    <img src={wedding} className="img w-100 border-bottom" alt="image1" />
                                    <div className="card-body p-2">
                                        <h6>Manage those unexpected wedding expenses with Gold Loan</h6>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <span className="text-muted">07-02-23</span>
                                            <small className="text-muted">10 mins</small>
                                        </div>
                                        <p className="para">With the wedding season around the corner,through your worries about 
                                            wedding finances with our bank's highly trusted Gold Loans ripped with 
                                            benefits...</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card shadow">
                                    <img src={creditCards} className="img w-100 border-bottom" alt="image1" />
                                    <div className="card-body p-2">
                                        <h6>How do multiple Credit Cards affect your credit score?</h6>
                                        <div className="d-flex justify-content-between align-items-center p-2">
                                            <span className="text-muted">01-02-23</span>
                                            <small className="text-muted">7 mins</small>
                                        </div>
                                        <p className="para">If you want to expedite the growt of your credit score, you 
                                            can consider taking on multiple credit cards.But be sure to 
                                            make all the bill payments on time...</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mt-4">
                                <div className="card shadow">
                                    <img src={loanCreditCard} className="img w-100 border-bottom" alt="image1" />
                                    <div className="card-body p-2">
                                        <h6>Should you take a personal loan to pay off credit card debit?</h6>
                                        <div className="d-flex justify-content-between align-items-center p-2">
                                            <span className="text-muted">30-01-23</span>
                                            <small className="text-muted">8 mins</small>
                                        </div>
                                        <p className="para">If you have access to personal loans, you can use them to cover your 
                                            pending credit card debits. Find out the benefits of using personal 
                                            loans pay off your credit card debts...</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mt-4">
                                <div className="card shadow">
                                    <img src={personalLoan} className="img w-100 border-bottom" alt="image1" />
                                    <div className="card-body p-2">
                                        <h6>How to make the choice between the best personal loan lender?</h6>
                                        <div className="d-flex justify-content-between align-items-cente">
                                            <span className="text-muted">27-01-23</span>
                                            <small className="text-muted">11 mins</small>
                                        </div>
                                        <p className="para">During theis age of consumerism where the presence of multiple brands 
                                            can easily led to confusion in making the right choice, here are 5 
                                            tips to consider when choosing the right lender...</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mt-4">
                                <div className="card shadow">
                                    <img src={currentAccount} className="img w-100 border-bottom" alt="image1" />
                                    <div className="card-body p-2">
                                        <h6>The complete customer friendly guide to opening a current account.</h6>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <span className="text-muted">24-01-23</span>
                                            <small className="text-muted">7 mins</small>
                                        </div>
                                        <p className="para">Multitude of regions have their multitude of rules/regulations, so here are the complete step by 
                                            step process for opening a current account in india to manage your business needs...</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mt-4">
                                <div className="card shadow">
                                    <img src={emi} className="img w-100 border-bottom" alt="image1" />
                                    <div className="card-body p-2">
                                        <h6>How can you reduce your car loan EMI?</h6>
                                        <div className="d-flex justify-content-between align-items-center p-2">
                                            <span className="text-muted">21-01-23</span>
                                            <small className="text-muted">12 mins</small>
                                        </div>
                                        <p className="para">If you want to buy a car, the most convienent way for most individuals would be to 
                                            take a vehicle loan, without putting a dent on the person's savings. However, its is 
                                            also necessary to understand how one can reduce the EMI's...</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mt-4">
                                <div className="card shadow">
                                    <img src={otp} className="img w-100 border-bottom" alt="image1" />
                                    <div className="card-body p-2">
                                        <h6>How do OTP's help in your Credit Card Transactions?</h6>
                                        <div className="d-flex justify-content-between align-items-center p-2">
                                            <span className="text-muted">20-01-23</span>
                                            <small className="text-muted">8 mins</small>
                                        </div>
                                        <p className="para">OTP might look ike a hassle and can cause temporary inconvenience, 
                                            But they are a saviour and help a lot in
                                            offering an additional level of security for your online transactions...</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mt-4">
                                <div className="card shadow">
                                    <img src={mistake} className="img w-100 border-bottom" alt="image1" />
                                    <div className="card-body p-2">
                                        <h6>6 mistakes that should be avoided while using Credit Card.</h6>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <span className="text-muted">15-01-23</span>
                                            <small className="text-muted">6 mins</small>
                                        </div>
                                        <p className="para">Credit Cards ca be very benefitial in a number of ways, whoever if used 
                                            in the wrong way can end up causing financial damage. So here are 
                                            the few mistakes to be avoided while using Credit Cards...</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </section>
        </>
    )
}

export default Notifications;