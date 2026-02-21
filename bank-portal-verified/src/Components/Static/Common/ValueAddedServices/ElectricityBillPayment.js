import React from "react";
import mobile from "../../../../img/static/electricityBillPayments/mobile.jpg"
import zaap from "../../../../img/static/electricityBillPayments/zaap.jpg"
import smart from "../../../../img/static/electricityBillPayments/smart.jpg"
import bill from "../../../../img/static/electricityBillPayments/bill.jpg"
import debit from "../../../../img/static/electricityBillPayments/debit.jpg"
import credit from "../../../../img/static/electricityBillPayments/credit.jpg"
import "../../../../css/static/Home/cardServices.css"

const ElectricityBillPayment = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <section className="section">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-12 mb-4 text-center">
                                <h3 className="main-heading">Electricity Bill Payment</h3>
                                
                                <div className="underline mx-auto"></div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={mobile} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Mobile Banking App</h4>
                                        <p className="p-1">
                                            <ul>
                                                <li><p>Available across devices and operating systems</p>
                                                </li>
                                                <li><p>Pay your bills anytime, anywhere</p>
                                                </li>
                                                <li><p>Enjoy high levels of protection for your transactions! Learn more</p>
                                                </li>
                                            </ul>
                                        </p>
                                        <div className="text-center">
                                            <a href="#" className="btn btn-outline-primary" data-original-title="" title="">Open Instantly</a>
                                            <a href="#" className="btn btn-primary ms-3" data-original-title="" title="">Learn More</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={zaap} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>PayZapp</h4>
                                        <p className="p-1">
                                            <ul>
                                                <li><p>Link your debit or credit card once, and start paying</p>
                                                </li>
                                                <li><p>Make instant payments in one click</p>
                                                </li>
                                                <li><p>Card details are not stored on mobile phone</p>
                                                </li>
                                            </ul>
                                        </p>
                                        <div className="text-center">
                                            <a href="#" className="btn btn-outline-primary" data-original-title="" title="">Open Instantly</a>
                                            <a href="#" className="btn btn-primary ms-3" data-original-title="" title="">Learn More</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={smart} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>SmartPay</h4>
                                        <p className="p-1">
                                            <ul>
                                                <li><p>Automate your utility payments on SmartPay and do not worry about due dates</p>
                                                </li>
                                                <li><p>Get 5% cash back for first 12 months</p>
                                                </li>
                                                <li><p>Pay zero transaction processing fees</p>
                                                </li>
                                            </ul>
                                        </p>
                                        <div className="text-center">
                                            <a href="#" className="btn btn-outline-primary" data-original-title="" title="">Open Instantly</a>
                                            <a href="#" className="btn btn-primary ms-3" data-original-title="" title="">Learn More</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={bill} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>BillPay</h4>
                                        <p className="p-1">
                                            <ul>
                                                <li><p>Pay through Netbanking or Mobilebanking via credit card</p>
                                                </li>
                                                <li><p>Register your bills receive directly to your account</p>
                                                </li>
                                                <li><p>Get payment reminders to pay before due date</p>
                                                </li>
                                            </ul>
                                        </p>
                                        <div className="text-center">
                                            <a href="#" className="btn btn-outline-primary" data-original-title="" title="">Open Instantly</a>
                                            <a href="#" className="btn btn-primary ms-3" data-original-title="" title="">Learn More</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={debit} className="w-100 img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Standing Instructions On Debit Card</h4>
                                        <p className="p-1">
                                            <ul>
                                                <li><p>Get 5% cashback for first 12 months on bills</p>
                                                </li>
                                                <li><p>Forget about bill due dates; get reminders</p>
                                                </li>
                                                <li><p>Set maximum limits for your bills</p>
                                                </li>
                                            </ul>
                                        </p>
                                        <div className="text-center">
                                            <a href="#" className="btn btn-outline-primary" data-original-title="" title="">Open Instantly</a>
                                            <a href="#" className="btn btn-primary ms-3" data-original-title="" title="">Learn More</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card shadow">
                                    <img src={credit} className="img" alt="image1" />
                                    <div className="card-body">
                                    <h4>Standing Instructions On Credit Card</h4>
                                        <p className="p-1">
                                            <ul>
                                                <li><p>Pay your bills automatically</p>
                                                </li>
                                                <li><p>Get 5% cash back for first 12 months</p>
                                                </li>
                                                <li><p>Receive alerts and reminders on due dates</p>
                                                </li>
                                            </ul>
                                        </p>
                                        <div className="text-center">
                                            <a href="#" className="btn btn-outline-primary" data-original-title="" title="">Open Instantly</a>
                                            <a href="#" className="btn btn-primary ms-3" data-original-title="" title="">Learn More</a>
                                        </div>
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

export default ElectricityBillPayment;