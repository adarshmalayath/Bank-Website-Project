import React, { useState } from "react";
import "../../../css/dashboard.css";

const GoldLoanCalculator = () => {
  const [goldWeight, setGoldWeight] = useState();
  const [rateOfInterest, setRateOfInterest] = useState();
  const [tenure, setTenure] = useState();
  const [emi, setEmi] = useState();

  const calculateEmi = () => {
    const monthlyRate = rateOfInterest / 1200;
    const loanAmount = goldWeight * 3907.5;

    const emi = (
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) /
      (Math.pow(1 + monthlyRate, tenure) - 1)
    ).toFixed(2);
    setEmi(emi);
  };

  const reset = () => {
    setEmi(0);
  }

  return (
    <form>
      <div className="row">
        <div className="col">
          <div>
            <label htmlFor="goldWeight">Gold Weight (Gms)</label>
            <input
              type="number"
              id="goldWeight"
              className="mt-2"
              value={goldWeight}
              onChange={(e) => setGoldWeight(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="rateOfInterest">Rate of Interest (%)</label>
            <input
              type="number"
              id="rateOfInterest"
              className="mt-2"
              value={rateOfInterest}
              onChange={(e) => setRateOfInterest(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="tenure">Tenure (Months)</label>
            <input
              type="number"
              id="tenure"
              className="mt-2"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
            />
          </div>
          <div>
            <a className="btn btn-primary mt-4" onClick={calculateEmi}>
              Calculate EMI
            </a>
          </div>
        </div>
        <div className="amountDisplay col ms-5 text-center">
            <div>
              <label className="mt-5" htmlFor="emi">EMI Per Month (Rs)</label>
              <input
                type="number"
                id="tenure"
                className="mt-2 text-center"
                value={emi}
                disabled
              />
            </div>
            <div className="pb-4">
              <label className="mt-4" htmlFor="emi">Total Repayment Amount (Rs)</label>
              <input
                type="number"
                id="total"
                className="mt-2 text-center"
                value={(emi * tenure).toFixed(2)}
                disabled
              />
            </div>
        </div>
      </div>
    </form>
  );
};

export default GoldLoanCalculator;
