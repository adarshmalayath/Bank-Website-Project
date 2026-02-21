// import React from "react";
// import ImageUploading from "react-images-uploading";
// import '../../css/imgupl.css'

// export function ImgUpload() {
//   const [images, setImages] = React.useState([]);
//   const maxNumber = 4;

//   const onChange = (imageList, addUpdateIndex) => {
//     console.log(imageList, addUpdateIndex);
//     setImages(imageList);
//   };

//   return (
//     <div className="App">
//       <ImageUploading
//         multiple
//         value={images}
//         onChange={onChange}
//         maxNumber={maxNumber}
//         dataURLKey="data_url"
//       >
//         {({
//           imageList,
//           onImageUpload,
//           onImageRemoveAll,
//           onImageUpdate,
//           onImageRemove,
//           isDragging,
//           dragProps,
//           errors,
//         }) => (
//           <div className="container upload__image-wrapper text-center border p-4 w-25">
//                 <div {...dragProps} className="drag">
//                   {isDragging ? "Drop here please" : "Upload here"}
//                   {/* {imageList.map((image, index) => (
//                     <img key={index} src={image.data_url} width="350"/>
//                   ))} */}
//                 </div>
//                 <button
//                   className="btn btn-primary account"
//                   style={isDragging ? { color: "red" } : undefined}
//                   onClick={onImageUpload}
//                   {...dragProps}
//                 >
//                   Click or Drop here
//                 </button>
//                 &nbsp;
//                 <button onClick={onImageRemoveAll} className="btn btn-primary account my-4 ms-4">Remove all images</button>
//                 {imageList.map((image, index) => (
//                 <div key={index} className="image-item">
//                     <img src={image["data_url"]} alt="" width="100" />
//                     <div className="image-item__btn-wrapper">
//                     <button className="btn btn-primary account me-3" onClick={() => onImageUpdate(index)}>Update</button>
//                     <button className="btn btn-primary account" onClick={() => onImageRemove(index)}>Remove</button>
//                     </div>
//                 </div>
//                 ))}
//           </div>
//         )}
//       </ImageUploading>
//     </div>
//   );
// }
// export default ImgUpload;
import React from "react";
import '../../css/imgupl.css'

export function ImgUpload() {

 const GOLD_PRICE_PER_GRAM = 5000; // Change this to match the current gold price
 const [loanAmount, setLoanAmount] = React.useState('');
 const [interestRate, setInterestRate] = React.useState('');
 const [tenure, setTenure] = React.useState('');
 const [emi, setEMI] = React.useState('');
 const [totalInterest, setTotalInterest] = React.useState('');
 const [totalAmount, setTotalAmount] = React.useState('');

 const handleLoanAmountChange = (event) => {
   setLoanAmount(event.target.value);
 };

 const handleInterestRateChange = (event) => {
   setInterestRate(event.target.value);
 };

 const handleTenureChange = (event) => {
   setTenure(event.target.value);
 };

 const calculateLoan = () => {
   const emi = calculateEMI(loanAmount, interestRate, tenure);
   const totalInterest = calculateTotalInterest(loanAmount, interestRate, tenure, emi);
   const totalAmount = parseFloat(loanAmount) + totalInterest;

   setEMI(emi.toFixed(2));
   setTotalInterest(totalInterest.toFixed(2));
   setTotalAmount(totalAmount.toFixed(2));
 };

 const calculateEMI = (loanAmount, interestRate, tenure) => {
   const r = interestRate / 1200;
   const n = tenure * 12;
   const emi = (loanAmount * r * (Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
   return emi;
 };

 const calculateTotalInterest = (loanAmount, interestRate, tenure, emi) => {
   const totalAmount = emi * (tenure * 12);
   const totalInterest = totalAmount - parseFloat(loanAmount);
   return totalInterest;
 };

 return (
   <div>
     <h1>Gold Loan Calculator</h1>
     <form>
       <div>
         <label htmlFor="loan-amount">Loan amount (in grams):</label>
         <input type="number" id="loan-amount" value={loanAmount} onChange={handleLoanAmountChange} />
       </div>
       <div>
         <label htmlFor="interest-rate">Interest rate (per annum):</label>
         <input type="number" id="interest-rate" value={interestRate} onChange={handleInterestRateChange} />
       </div>
       <div>
         <label htmlFor="tenure">Tenure (in months):</label>
         <input type="number" id="tenure" value={tenure} onChange={handleTenureChange} />
       </div>
     </form>
     <button onClick={calculateLoan}>Calculate</button>
     <div>
       <p>EMI: {emi}</p>
       <p>Total interest: {totalInterest}</p>
       <p>Total amount to be paid: {totalAmount}</p>
     </div>
   </div>
 )

 
}
export default ImgUpload;