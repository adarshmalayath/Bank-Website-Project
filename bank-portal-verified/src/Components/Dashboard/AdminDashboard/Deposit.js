import React, { useState, useEffect } from "react";
import SideNavBar from "../../Header/SideNavAdmin";
import "../../../css/Admin/deposit.css";
import Axios from "axios";
import '../../../css/register.css';
import swal from "sweetalert";

const Deposit = () => {

    const url = "http://localhost:8080/api/users/user-datas";

    const [selectData, setSelectData] = useState([]);

    useEffect(() => {
        Axios.get(url)
            .then(res => {
                setSelectData(res.data)
            })
            .catch(err => {
                console.log(err);
            })
    }, [url]);

    const MakeItem = function(selectData) {
        return <option>{selectData.userAccountNumber}</option>;
    };

    const [formData, setFormData] = useState({
        userAccountNumber:"",
        transAmount:""
    })
    console.log(formData)

    const [mail, setMail] = useState({
        to: "",
        subject: "",
        text: ""
    })

    const userUrl = `http://localhost:8080/api/users/user-data/${formData.userAccountNumber}`;

    const [user, setUser] = useState([]);

    useEffect(() => {
        Axios.get(userUrl)
            .then(response => {
                console.log(response.data);
                setUser(response.data)
            })
            .catch(err => {
                console.log(err);
            })
    }, [userUrl]);

    const onInputChange = (event) => {
        let fData = {
            ...formData,
            [event.target.name]: event.target.value
        }
        setFormData(fData);

        let emailData = {
            ...mail,
            to: user.email,
            subject: "Transaction Successful",
            text: `An amount of ${formData.transAmount} Rupees credited to your account`
        }
        setMail(emailData)
    }

    const creditTransaction = (event) => {
        
        const payUrl = "http://localhost:8080/api/transactions/credit";
        const mailUrl = "http://localhost:8080/api/email/notifications";

        if(formData.transAmount > 500) {
          Axios.post(payUrl, formData)
            .then(res => {
                console.log(res.data);
                swal({
                    title: "Transaction Successful",
                    text:"Amount Credited to this account",
                    icon: "success"
                })
                .then(() => {
                    Axios.post(mailUrl, mail)
                })
            })
            .catch(err => {
                console.log(err);
                swal({
                    title: "Transaction Failed",
                    text:"Amount not credited to this account",
                    icon: "warning",
                    dangerMode: true,
                })
            })
        }
        else {
          swal({
            title: "Transfer Failed",
            text: "You can't transfer an amount under 500",
            icon: "warning",
            dangerMode: true
        })
        }
    }
    

  return (
    <>
      <div className="d-flex" id="wrapper">
        <SideNavBar />
        <div className="container-fluid mt-4">
          <div className="row admin-heading">
            <div className="col d-flex">
              <h2>Deposit Section</h2>
            </div>
          </div>
          <div className="deposit container p-5">
            <h4 className="text-center mb-4">Deposit to customer account</h4>
            <form>
              <div className="row">
                <div className="col-xs-12 col-md-12 col-lg-12">
                    <label>Select Account :</label>
                    <select className="select mb-3 mt-3" name="userAccountNumber" onChange={onInputChange}>
                      <option value="">Select Account Number</option>
                      {selectData.map(MakeItem)}
                    </select>
                </div>
                <div className="col-xs-12 col-md-12 col-lg-12">
                  <label>Amount :</label>
                  <input type="text" name="transAmount" onChange={onInputChange} required />
                </div>
              </div>
              <div className="text-center">
                <a className="btn btn-dark cancel">Cancel</a>
                <a className="btn btn-primary updated" onClick={creditTransaction}>Pay</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
export default Deposit;
