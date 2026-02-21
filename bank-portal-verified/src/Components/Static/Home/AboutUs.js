import React from "react";
import image2 from "../../../img/image2.png"
import image3 from "../../../img/image3.png"


import "../../../css/static/Home/aboutUs.css"

const AboutUs = () => {
    return (
        <>
                <section className="section-aboutus">
                    <div className="container mb-4">
                        <div className="row">
                            <div className="col-md-12 text-center mb-4">
                                <h3 className="main-heading">About Us</h3>
                                <div className="underline mx-auto mb-4"/>
                                
                                <li>Established in 2020 as The Bank Limited, our Bank
                                    had its frutiful beginning. During the difficult and long period of the pandemic, 
                                    the Bank has grown from strength to strength, adapting admirably to the far-reaching
                                    social, political and economic changes that have taken place during the period.
                                    The bank has been in working realtionship with peope throughtout their though times 
                                    and managed to move forward with the strong sense of accelarating growth and prosperity 
                                    through the means avaliable.</li>
                                <li>Our bank has beeen highly successfull in providing quality services to
                                    customers from a wide range of regions and diverse background.</li>
                                <li>Our Bank has been bestowed with many awards such as Best Emerging regional
                                    bank award 2022, most dynamic corporate culture spaces in 2021, among
                                    others, as well as having received the most customer reviews for our
                                    extemely customer-friendly staff and ease of accessibility of our services.</li>
                                
                            </div>
                        </div>
                    </div>
                </section>

                {/* Our Visiom, Mission and Values */}
                <section className="section-aboutus bg-c-light">
                    <div className="p-4">
                        <div className="row">
                            <div className="col-md-12 mb-4 text-center">
                                <h3 className="main-heading">Our Vision, Mission and Values</h3>
                                <div className="underline mx-auto"></div>
                            </div>
                            <div className="col-md-4 text-center">
                                <h6>Our Vision</h6>
                                <p>
                                    Lorem Ipsum vsahoshvoiwsviwnpiopirj
                                </p>
                            </div>
                            <div className="col-md-4 text-center">
                                <h6>Our Mission</h6>
                                <p>
                                    Lorem Ipsum vsahoshvoiwsviwnpiopirj
                                </p>
                            </div>
                            <div className="col-md-4 text-center">
                                <h6>Our Values</h6>
                                <p>
                                    Lorem Ipsum vsahoshvoiwsviwnpiopirj
                                </p>
                            </div>
                        </div>
                    </div>
                </section>


                {/* Our Team - team 0ne */}
                <section className="section-aboutus">
                    <div className="p-4 mt-4">
                        <div className="row">
                            <div className="col-md-12 mb-4 text-center">
                                <h3 className="main-heading">Our Team</h3>
                                <div className="underline mx-auto"></div>
                            </div>
                            <div className="col-md-3">
                                <div className="card shadow">
                                    <img src="https://manager.almadarisp.com/user/img/user.png" className="img w-75 border-bottom" alt="image1" />
                                    <div className="card-body">
                                        <h6>Adarsh</h6>
                                        <div className="underline"></div>
                                        <strong>COO</strong>
                                    </div>
                                </div>
                            </div><div className="col-md-3">
                                <div className="card shadow">
                                    <img src={image3} className="img w-75 p-4 border-bottom" alt="image2" />
                                    <div className="card-body">
                                        <h6>Shivani</h6>
                                        <div className="underline"></div>
                                        <strong>CEO</strong>
                                    </div>
                                </div>
                            </div><div className="col-md-3">
                                <div className="card shadow">
                                    <img src="https://manager.almadarisp.com/user/img/user.png" className="img w-75 border-bottom" alt="image3" />
                                    <div className="card-body">
                                        <h6>Manav</h6>
                                        <div className="underline"></div>
                                        <strong>Designer</strong>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="card shadow">
                                    <img src="https://manager.almadarisp.com/user/img/user.png" className="img w-75 border-bottom" alt="image4" />
                                    <div className="card-body">
                                        <h6>Vighnesh</h6>
                                        <div className="underline"></div>
                                        <strong>Architect</strong>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
        </>
    )
}

export default AboutUs;