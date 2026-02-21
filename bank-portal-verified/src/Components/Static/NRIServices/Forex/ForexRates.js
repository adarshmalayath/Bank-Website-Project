import React from "react";


const ForexRates = () => {
    return(
        <>
            <section className="container-fluid col-lg-10">
            <div className="">
                    <p className="title">Forex Rates</p>
                </div>
                <hr />
                <div className="d-flex">

                    <div className="region region-content">
                        <p className="sub-title">Overview</p>
                            <p>Forex Rates is the buying and selling of global currencies. It's how individuals, businesses, central 
                                banks and governments pay for goods and services in other economies. Whenever you buy a 
                                product in another currency, or exchange cash to go on holiday, you're trading forex.</p>

                        <p className="sub-title">Indicative Exchange Rates for 13-Feb-2023</p>

                        <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th scope="col">CURRENCY CODE</th>
                                <th colspan="2">BUY</th>
                                <th scope="col">SELL</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th scope="row"></th>
                                <td>TT</td>
                                <td>CHEQUE</td>
                                <td>TT</td>
                            </tr>
                            <tr>
                                <th scope="row">
                                    <a>USD</a></th>
                                <td>81.97</td>
                                <td></td>
                                <td>83.72</td>
                            </tr>
                            <tr>
                                <th scope="row">EUR</th>
                                <td>87.32</td>
                                <td>86.58</td>
                                <td>89.15</td>
                            </tr>
                            <tr>
                                <th scope="row">GBP</th>
                                <td>98.64</td>
                                <td>97.75</td>
                                <td>100.52</td>
                            </tr>
                            <tr>
                                <th scope="row">AUD</th>
                                <td>56.37</td>
                                <td></td>
                                <td>57.81</td>
                            </tr>
                            <tr>
                                <th scope="row">SGD</th>
                                <td>61.38</td>
                                <td></td>
                                <td>62.85</td>
                            </tr>  
                            <tr>
                                <th scope="row">JPY</th>
                                <td>61.98</td>
                                <td></td>
                                <td>63.40</td>
                            </tr>
                            <tr>
                                <th scope="row">AED</th>
                                <td>22.26</td>
                                <td></td>
                                <td>22.79</td>
                            </tr>
                            <tr>
                                <th scope="row">CHF</th>
                                <td>88.48</td>
                                <td></td>
                                <td>90.33</td>
                            </tr>
                        </tbody>
                        </table>
                        <p>NOTE : JAP YEN RATES ARE FOR 100 UNITS</p>
                        <p>DISCLAIMER: The exchange rates are indicative and subject to change as per the market movements. The 
                            final rate applicable unless mentioned will be the card rate prevailing at the time of debit/credit 
                            to the account of the client. Card rates are for foreign currency conversion to INR.</p>

                        <p className="sub-title">NOTES:</p>
                        <p>
                            <ul>
                                <li>Exchange rates of currency notes not quoted above can be obtained from branches. </li>
                                <li>Charges (viz. commission, transit period interest, postage, service tax etc.) as applicable will 
                                    charged extra on date of credit/debit to the account. </li>
                                <li>Foreign Exchange Rates will not be available on Saturdays, Sundays and Market Holidays. </li>
                            </ul>
                        </p>

                    </div>
                    <div className="formbold-form-wrapper1 p-4">
                        <form>
                            <div className="row">
                                <div className="formbold mb-5">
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
                            <div className="text-center">
                                <button className="formbold-btn mt-4"> Apply Now </button>
                            </div>

                        </form>
                    </div>
                </div>
            </section>
        </>
    )
}

export default ForexRates;