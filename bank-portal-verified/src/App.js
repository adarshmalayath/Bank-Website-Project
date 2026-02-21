import './App.css'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import Layout from '../src/Pages/Layout'
import HomePage from './Components/HomePage/Home'
import AdminLogin from './Components/AdminLogin/AdminLogin'
import CustomerLogin from './Components/CustomerLogin/Login'
import CustomerRegister from './Components/CustomerRegistration/Register'
import CustomerDashboard from './Components/Dashboard/CustomerDashboard/Dashboard'
import UpdateCustomerData from './Components/Dashboard/CustomerDashboard/UpdateCustomerData'
import CustomerViewCard from './Components/Dashboard/CustomerDashboard/CardForm/ViewCards'
import CustomerCard from './Components/Dashboard/CustomerDashboard/CardManage'
import CustomerCardApply from './Components/Dashboard/CustomerDashboard/CardForm/CardApply'
import CustomerTransac from './Components/Dashboard/CustomerDashboard/AllTransactions'
import AddBeneficiary from './Components/Dashboard/CustomerDashboard/AddBeneficiary'
import ViewBeneficiaries from './Components/Dashboard/CustomerDashboard/ViewBeneficiaries'
import CustomerServices from './Components/Dashboard/CustomerDashboard/Services'
import CustomerCare from './Components/Dashboard/CustomerDashboard/Contact'
import PageNotFound from './Pages/Error'
import AdminDashboard from './Components/Dashboard/AdminDashboard/AdminDashboard'
import CardRequest from './Components/Dashboard/AdminDashboard/CardRequest'
import AdminProfile from './Components/Dashboard/AdminDashboard/AdminProfile'
import HomeLoan from './Components/LoanComponent/HomeLoan'
import GoldLoan from './Components/LoanComponent/GoldLoan'
import AgriLoan from './Components/LoanComponent/AgriLoan'
import PersLoan from './Components/LoanComponent/PersonalLoan'
import Aadhar from './Components/Static/Common/ValueAddedServices/AadharEnrollmentCenters'
import Doorstep from './Components/Static/Common/ValueAddedServices/DoorstepBankingServices'
import Lockers from './Components/Static/PersonalBanking/Accounts/SafeDepositLockers'
import Donations from './Components/Static/Common/ValueAddedServices/Donations&Offerings'
import CardsService from './Components/Static/Home/CardsService'
import News from './Components/Static/Home/News'
import Investments from './Components/Static/Home/Investments'
import Offers from './Components/Static/Home/Offers'
import Savings from './Components/Static/PersonalBanking/Accounts/Savings'
import Current from './Components/Static/PersonalBanking/Accounts/Current'
import FixedDeposits from './Components/Static/PersonalBanking/Accounts/FixedDeposits'
import DigitalServices from './Components/Static/PersonalBanking/DigitalAccess/DigitalServices'
import BalancePINGeneration from './Components/Static/PersonalBanking/DigitalAccess/OnlineBalancePINGeneration'
import BalanceEnquiry from './Components/Static/PersonalBanking/DigitalAccess/BalanceEnquiry'
import LifeInsurance from './Components/Static/Common/Insurance/LifeInsurance'
import GeneralInsurance from './Components/Static/Common/Insurance/GeneralInsurance'
import HealthInsurance from './Components/Static/Common/Insurance/HealthInsurance'
import KYCVerification from './Components/Static/PersonalBanking/KYC/KYCVerification'
import UpdateKYC from './Components/Static/PersonalBanking/KYC/UpdateKYC'
import ElectricityBillPayment from './Components/Static/Common/ValueAddedServices/ElectricityBillPayment'
import PaymentServices from './Components/Static/Common/ValueAddedServices/PaymentServices'
import NRO from './Components/Static/NRIServices/Accounts/NROAccount'
import NRE from './Components/Static/NRIServices/Accounts/NREAccount'
import FCNR from './Components/Static/NRIServices/Accounts/FCNRAccount'
import RFC from './Components/Static/NRIServices/Accounts/RFCAccount'
import RemittanceServices from './Components/Static/NRIServices/Forex/RemittanceServices'
import ForexRates from './Components/Static/NRIServices/Forex/ForexRates'
import IntegratedTreasury from './Components/Static/NRIServices/Forex/IntegratedTreasury'
import AgriculturalServices from './Components/Static/AgriculturalServices/AgriculturalServices'
import Business from './Components/Static/Business/Business'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle'
import '../src/lib/animate/animate.min.css'
import '../src/lib/owlcarousel/assets/owl.carousel.min.css'
import '../src/css/bootstrap.min.css'
import '../src/css/style.css'
import AllUsers from './Components/Dashboard/AdminDashboard/AllUsers'
import ContactUs from './Components/Static/Home/ContactUs'
import AboutUs from './Components/Static/Home/AboutUs'
import ResetPassword from './Components/Dashboard/CustomerDashboard/ForgotPassword'
import Terms from'./Components/Static/Home/TermsAndConditions'
import MakeTrans from './Components/Dashboard/CustomerDashboard/MakeTransaction'
import PDFFile from './Components/Dashboard/CustomerDashboard/PDFGenerate/PDFfile'
import ViewTransactions from './Components/Dashboard/AdminDashboard/ViewTransactions'
import ImgUpload from './Components/CustomerRegistration/ImgUpload'
import Deposit from './Components/Dashboard/AdminDashboard/Deposit'
import ChequeApply from './Components/Dashboard/CustomerDashboard/CardForm/ChequeApply'
import ChequeRequest from './Components/Dashboard/AdminDashboard/ChequeRequest'
import Kyc from './Components/Dashboard/CustomerDashboard/Kyc'
import PDFReport from './Components/Dashboard/AdminDashboard/CustomerReport'
import ViewUsers from './Components/Dashboard/AdminDashboard/ViewUsers'
import GoldLoanRequest from './Components/Dashboard/CustomerDashboard/GoldLoanRequest'
import LoanRequest from './Components/Dashboard/AdminDashboard/LoanRequest'
import ViewGoldLoanRequest from './Components/Dashboard/CustomerDashboard/ViewGoldLoanRequests'
import GoldLoanCalculator from './Components/Dashboard/CustomerDashboard/GoldLoanCalculator'
import ViewOffTransactions from './Components/Dashboard/AdminDashboard/OfflineTransactions'

function App() {
  return (
    <div>
        <BrowserRouter>
            <Routes>
                  <Route path='/' element={<Layout />}>
                      <Route index element={<HomePage />} />
                      <Route path='/home-loan' element={<HomeLoan/>} />
                      <Route path='/gold-loan' element={<GoldLoan/>} />
                      <Route path='/agri-loan' element={<AgriLoan/>} />
                      <Route path='/pers-loan' element={<PersLoan/>} />
                      <Route path='/aadhar' element={<Aadhar />} />
                      <Route path='/doorstep' element={<Doorstep />} />
                      <Route path='/lockers' element={<Lockers />} />
                      <Route path='/donations' element={<Donations />} />
                      <Route path='/NRO' element={<NRO />} />
                      <Route path='/NRE' element={<NRE />} />
                      <Route path='/CardsService' element={<CardsService/>} />
                      <Route path='/News' element={<News/>} />
                      <Route path='/Investments' element={<Investments/>} />
                      <Route path='/Offers' element={<Offers/>} />
                      <Route path='/Savings' element={<Savings/>} />
                      <Route path='/Current' element={<Current/>} />
                      <Route path='/FixedDeposits' element={<FixedDeposits/>} />
                      <Route path='/DigitalServices' element={<DigitalServices/>} />
                      <Route path='/BalancePINGeneration' element={<BalancePINGeneration/>} />
                      <Route path='/BalanceEnquiry' element={<BalanceEnquiry/>} />
                      <Route path='/LifeInsurance' element={<LifeInsurance/>} />
                      <Route path='/GeneralInsurance' element={<GeneralInsurance/>} />
                      <Route path='/HealthInsurance' element={<HealthInsurance/>} />
                      <Route path='/KYCVerification' element={<KYCVerification/>} />
                      <Route path='/UpdateKYC' element={<UpdateKYC/>} />
                      <Route path='/ElectricityBillPayment' element={<ElectricityBillPayment/>} />
                      <Route path='/PaymentServices' element={<PaymentServices/>} />
                      <Route path='/NRO' element={<NRO/>} />
                      <Route path='/NRE' element={<NRE/>} />
                      <Route path='/FCNR' element={<FCNR/>} />
                      <Route path='/RFC' element={<RFC/>} />
                      <Route path='/RemittanceServices' element={<RemittanceServices/>} />
                      <Route path='/ForexRates' element={<ForexRates/>} />
                      <Route path='/IntegratedTreasury' element={<IntegratedTreasury/>} />
                      <Route path='/AgriculturalServices' element={<AgriculturalServices/>} />
                      <Route path='/Business' element={<Business/>} />
                      <Route path='/ContactUs' element={<ContactUs/>} />
                      <Route path='/AboutUs' element={<AboutUs/>} />
                      <Route path='/Offers' element={<Offers/>} />
                      <Route path='/ResetPassword' element={<ResetPassword/>} />
                      <Route path='/terms' element={<Terms/>} />
                  </Route>
                  <Route path='/Kyc' element={<Kyc/>}/>
                  <Route path='/deposit' element={<Deposit/>} />
                  <Route path='/img-upl' element={<ImgUpload/>} />
                  <Route path='/admin-login' element={<AdminLogin/>} />
                  <Route path='/login' element={<CustomerLogin/>} />
                  <Route path='/register' element={<CustomerRegister/>} />
                  <Route path='/customer-dashboard' element={<CustomerDashboard/>} />
                  <Route path='/customer-update-data' element={<UpdateCustomerData/>} />
                  <Route path='/customer-card' element={<CustomerCard/>} />
                  <Route path='/customer-view-card' element={<CustomerViewCard/>} />
                  <Route path='/customer-card-apply' element={<CustomerCardApply/>} />
                  <Route path='/customer-cheque-apply' element={<ChequeApply/>} />
                  <Route path='/customer-view-cheque' element={<ChequeRequest/>} />
                  <Route path='/transactions' element={<CustomerTransac/>} />
                  <Route path='/add-beneficiary' element={<AddBeneficiary/>} />
                  <Route path='/view-beneficiaries' element={<ViewBeneficiaries/>} />
                  <Route path='/make-transaction' element={<MakeTrans/>} />
                  <Route path='/customer-service' element={<CustomerServices/>} />
                  <Route path='/customer-care' element={<CustomerCare/>} />
                  <Route path='/admin-dashboard' element={<AdminDashboard/>} />
                  <Route path='/appl-request' element={<CardRequest/>} />
                  <Route path='/admin-profile' element={<AdminProfile/>} />
                  <Route path='/all-users' element={<AllUsers/>} />
                  <Route path='*' element={<PageNotFound />}/>
                  <Route path='/pdf' element={<PDFFile />}/>
                  <Route path='/user-report' element={<PDFReport />}/>
                  <Route path='/all-transactions' element={<ViewTransactions/>} />
                  <Route path='/all-offline-transactions' element={<ViewOffTransactions/>} />
                  <Route path='/users-branch' element={<ViewUsers/>} />
                  <Route path='/gold-loan-request' element={<GoldLoanRequest />}/>
                  <Route path='/view-loan-reqs' element={<LoanRequest/>}/>
                  <Route path='/view-loan-applications' element={<ViewGoldLoanRequest/>}/>
                  <Route path='/gold-loan-calc' element={<GoldLoanCalculator/>}/>
            </Routes>
        </BrowserRouter>
    </div>
  );
}

export default App;
