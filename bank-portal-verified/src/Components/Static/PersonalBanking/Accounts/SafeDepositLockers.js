import React from "react";
import locker from "../../../../img/static/lockerrates.jpg";
import pdflogo from "../../../../img/pdf.png";

const Lockers = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <div className="">
                    <p className="title">Safe Deposit Locker</p>
                </div>
                <hr />
                <div className="d-flex">

                    <div className="region region-content">
                        <p className="sub-title">Features</p>
                        <p>
                            <ul>
                                <li>Safe Deposit Locker facility is one of the ancillary services provided by the Bank to its customers. </li>
                                <li>Lockers Branches are equipped with high security features and specially built strong rooms. </li>
                                <li>Extended banking hours for accessing lockers. </li>
                                <li>Nomination facility available</li>
                                <li>Locker facility is available in over 2500 branches across the country. Wide availability of 
                                    lockers in various sizes and at various locations. </li>
                                <li>Nomination on safe-deposit lockers enables Bank to release the contents to the nominee of the person 
                                    hiring in the event of their death. If a locker is held jointly, and one of the people hiring dies, the 
                                    contents can only be removed jointly by the nominee(s) and the survivors </li>
                                <li>The nomination facility is available to anyone hiring a locker. </li>
                                <li>For those hiring on an individual basis; nomination can be made in favour of one individual </li>
                                <li>For those hiring jointly by more than one hirer: more than one nominee can be made. In such scenario no. 
                                    of nominees are restricted to the no. of joint hirers.</li>
                                <li>Unpaid locker rentals are recovered from the nominee </li>
                                <li>If the hirer is major and the nominee is minor, the nomination will be made by someone lawfully entitled 
                                    to act on behalf of the minor </li>
                            </ul>
                        </p>
                        <p className="sub-title">Fees & Charges</p>
                        <div className=" mb-4">
                            <img className="mx-auto d-block w-50" src={locker} alt="" />
                        </div>
                        <p><strong>Note:</strong></p>
                        <p>
                        <ul>
                            <li>*Rentals may vary between branches under same location.</li>
                            <li>Lockers rent is charged annually and is collected in advance.</li>
                            <li>Our lockers rentals vary based on locker size and branch location.</li>
                        </ul>
                        </p>
                        <p className="sub-title">FAQ's</p>

                        <p>What are the timings for locker operations?
                        <br />
                        You can plan your visit and access your locker on all working days during banking hours.</p>
                        

                        <p>Can I pay for the rent of a locker through my account?
                        <br />
                        Yes, you can set a Standing Instruction in your Account to pay your annual locker rent.</p>

                        <p>Is a nomination facility available for lockers?
                        <br />
                        Yes, a nomination facility is available to Individuals /Joint hirers of Safe Deposit Lockers.</p>

                        <p>How many nominees can be added to a single locker?
                        <br />
                        A nomination can be made in favour of only one individual.</p>

                        <p className="sub-title">Application Form</p>
                        <p>Here is the application form for applying for safe deposit lockers</p>
                        <p><a href="#" className="p-2"><img src={pdflogo} width="20px" /> click here</a></p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Lockers;