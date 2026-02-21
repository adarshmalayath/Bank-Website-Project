import React from "react";
import { Carousel } from 'react-bootstrap';
import { Link } from "react-router-dom";

const Home = () => {

    return (
        <>
            {/* Hero Unit */}

            <div className="container-fluid hero-header bg-light">

                <Carousel variant="dark" fade>
                    <Carousel.Item>
                        <img
                            className="d-block w-100"

                            src="https://www.kotak.com/content/dam/Kotak/article-images/should-i-automate-my-credit-card-payment-d.jpg"
                            alt="First slide"
                        />
                        {/* <Carousel.Caption>
                            <h3>First slide label</h3>
                            <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                        </Carousel.Caption> */}
                    </Carousel.Item>
                    <Carousel.Item>
                        <img
                            className="d-block w-100"
                            src="https://www.kotak.com/content/dam/Kotak/herosliderbanner/credit-card-fraud-article-d.jpg"
                            alt="Second slide"
                        />

                        {/* <Carousel.Caption>
                            <h3>Second slide label</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        </Carousel.Caption> */}
                    </Carousel.Item>
                    <Carousel.Item>
                        <img
                            className="d-block w-100"
                            src="https://www.kotak.com/content/dam/Kotak/article-images/how-to-earn-and-redeem-credit-card-points-desk.jpg"
                            alt="Third slide"
                        />

                        {/* <Carousel.Caption>
                            <h3>Third slide label</h3>
                            <p>
                                Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                            </p>
                        </Carousel.Caption> */}
                    </Carousel.Item>
                </Carousel>


            </div>

            {/* News */}

            {/* <div className="onoffswitch3">
                <input type="checkbox" name="onoffswitch3" className="onoffswitch3-checkbox" id="myonoffswitch3" checked/>
                <label className="onoffswitch3-label" htmlFor="myonoffswitch3">
                    <span className="onoffswitch3-inner">
                        <span className="onoffswitch3-active">
                            <div className="example1">
                                <p className="onoffswitch3-news"> Policy on Resolution Framework 2.0 Resolution of Covid-19 related stress of Micro Small and Medium Enterprises (MSMEs) <span className="glyphicon glyphicon-forward"></span> Policy on Resolution Framework 2.0 - Resolution of Covid-19 related stress of Individuals and Small Businesses <span className="glyphicon glyphicon-forward"></span>  Guaranteed Emergency Credit Line Scheme - Extension of the scheme upto 30th June 2021, Other Modifications <span className="glyphicon glyphicon-forward"></span> Guaranteed Emergency Credit Line Scheme - Modification to Eligibility Criteria under ECLGS 2.0 </p>
                            </div>
                            <span className="onoffswitch3-switch">BREAKING NEWS {'>>'} </span>
                        </span>
                        <span className="onoffswitch3-inactive"><span className="onoffswitch3-switch">SHOW BREAKING NEWS</span></span>
                    </span>
                </label>
            </div> */}

            {/* <div className="row g-5 services-card mx-4">
                
                <div className="card news">
                    <img className="card-img-top" src="..." alt="Card image cap" />
                        <div className="card-body">
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                        </div>
                </div>
                <div className="card news">
                    <img className="card-img-top" src="..." alt="Card image cap" />
                        <div className="card-body">
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                        </div>
                </div>
            </div> */}


            {/* Services */}

            <div className="container services-card mt-4">
                <div className="row">
                    <div className="col-xs-8 col-sm-10 col-md-6 col-lg-3 mx-auto">
                        <div className="card  wow fadeInUp" data-wow-delay="0.1s">
                            <div className="align-items-start">
                                <div className="ps-4">
                                    <img className="img-fluid" src="https://ecm.capitalone.com/WCM/bank/checking-accounts/360-checking/360c-guide/360c-guide-illustration-set/06090-360checkingfeaturehub-21.3-360cguide-mech-e5.b-illustration-ldesktop-3.png" alt="" />
                                </div>
                                <h5 className="my-4">Cards Service</h5>

                                <p>Amazing deals, Rewards, Offers and much more!!! Know more about Bankers amazing card services!!!</p>
                                <a href="/CardsService"> Read More</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-xs-8 col-sm-10 col-md-6 col-lg-3 mx-auto">
                        <div className="card  wow fadeInUp" data-wow-delay="0.1s">
                            <div className="align-items-start">
                                <div className="ps-4">
                                    <img className="img-fluid" src="https://ecm.capitalone.com/WCM/bank/checking-accounts/360-checking/360c-guide/360c-guide-illustration-set/06090-360checkingfeaturehub-21.3-360cguide-mech-e5.b-illustration-ldesktop-1.png" alt="" />
                                </div>
                                <h5 className="my-4">Investments</h5>

                                <p>Experienced personalized financial planning with Bankers Investment services, which help you 
                                    achieve your financial goals</p>
                                <a href="/Investments">Read More</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-xs-8 col-sm-10 col-md-6 col-lg-3 mx-auto">
                        <div className="card wow fadeInUp" data-wow-delay="0.1s">
                            <div className="align-items-start">
                                <div className="ps-4">
                                    <img className="img-fluid" src="https://ecm.capitalone.com/WCM/bank/checking-accounts/360-checking/360c-guide/360c-guide-illustration-set/06090-360checkingfeaturehub-21.3-360cguide-mech-e5.b-illustration-ldesktop-2.png" alt="" />
                                </div>
                                <h5 className="my-4">News</h5>

                                <p>Want to keep in touch with the latest news around, hope on for all latest news for the world of Bankers!!!</p>
                                <a href="/News">Read More</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-xs-8 col-sm-10 col-md-6 col-lg-3 mx-auto">
                        <div className="card wow fadeInUp" data-wow-delay="0.1s">
                            <div className="align-items-start">
                                <div className="ps-4">
                                    <img className="img-fluid" src="https://ecm.capitalone.com/WCM/bank/checking-accounts/360-checking/360c-guide/360c-guide-illustration-set/06090-360checkingfeaturehub-21.3-360cguide-mech-e5.b-illustration-ldesktop-1.png" alt="" />
                                </div>
                                <h5 className="my-4">Offers</h5>
                                <p>Be it New Year, be it Holi, be it Diwali or be it Christmas, browse through the latest and greatest offers and grab them now!!!</p>
                                <a href="/Offers">Read More</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>




            {/* Loans */}

            <div className="container-fluid my-4 loans-card">
                <div className="row">
                    <div className="col-xs-8 col-sm-8 col-md-6 col-lg-3 mx-auto">
                        <div className="card">
                            <img src="https://www.dialabank.com/images/post%20images/gold-loan.jpg" height="210px"/>
                            <div className="card-read-more">
                                <Link to="/gold-loan"><a className="btn btn-link btn-block">Gold Loan</a><i className="fa fa-chevron-circle-right"></i></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xs-8 col-sm-8 col-md-6 col-lg-3 mx-auto">
                        <div className="card">
                            <img src="https://www.nobroker.in/blog/wp-content/uploads/2022/01/home-loan-budget.jpg" height="210px"/>
                            <div className="card-read-more">
                                <Link to='/home-loan'><a className="btn btn-link btn-block">Home Loan</a><i className="fa fa-chevron-circle-right"></i></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xs-8 col-sm-8 col-md-6 col-lg-3 mx-auto">
                        <div className="card">
                            <img src="https://www.vishweshwarbank.com/Encyc/2022/5/10/Personal_loan_202205101624259275_H@@IGHT_1202_W@@IDTH_1800.jpg" height="210px"/>
                            <div className="card-read-more">
                                <Link to="/pers-loan"><a className="btn btn-link btn-block">Personal Loan</a><i className="fa fa-chevron-circle-right"></i></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-xs-8 col-sm-8 col-md-6 col-lg-3 mx-auto">
                        <div className="card">
                            <img src="https://franchiseindia.s3.ap-south-1.amazonaws.com/opp/article/english/images/1993519797.jpg" height="210px"/>
                            <div className="card-read-more">
                                <Link to="/agri-loan"><a className="btn btn-link btn-block">Agriculture Loan</a><i className="fa fa-chevron-circle-right"></i></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home