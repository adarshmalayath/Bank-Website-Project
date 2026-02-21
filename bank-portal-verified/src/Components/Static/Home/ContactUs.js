import React from "react";
import "../../../css/static/Home/contactUs.css"
import contactimage from "../../../img/static/ContactUs.gif"
import emailjs from "@emailjs/browser";
import { useRef } from "react";


const ContactUs = () => {


    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
          .sendForm(
            "service_awavcia",
            "template_w89492h",
            form.current,
            "YeNHeNCeFpGHBtRcv"
          )
          .then(
            (result) => {
              console.log(result.text);
              console.log("message sent");
            },
            (error) => {
              console.log(error.text);
            }
          );
    };

    return(
        <>
            <section className="container-fluid col-lg-10">
                

                <section className="section">
                <div className="container">
                    <div className="card shadow">
                        <div className="card-body">
                            <div className="row">
                                <div className="col-md-6">
                                    <h2 className="p-4">Contact Form</h2>
                                    <hr />
                                    <form className="p-4" ref={form}>
                                        <div className="form-group">
                                            <label className="mb-1">Full Name</label>
                                            <input type="text" name="name"/>
                                        </div>
                                        <div className="form-group">
                                            <label className="mb-1">Email ID</label>
                                            <input type="email" name="email"/>
                                        </div>
                                        <div className="form-group">
                                            <label className="mb-1">Message</label>
                                            <textarea type="text" name="message" className="form-control" placeholder="Enter your message" rows="3"/>
                                        </div>
                                        <div className="form-group py-4 text-center">
                                            <button type="button" className="btn btn-primary shadow w-25" onClick={sendEmail}>Submit</button>
                                        </div>
                                    </form>
                                </div>
                                <div className="col-md-6 border-start">
                                    <img src={contactimage} alt="image" className="w-100 h-100" />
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

export default ContactUs;