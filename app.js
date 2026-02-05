function applyDiscount(price,discount){
    return price-discount;
}

console.log(applyDiscount(1000, 200)); // 800
console.log(applyDiscount(500, 50));   // 450

console.log("------------------------------------------------------------")

// ------------------------------------------------------------------

function checkresult(marks){
    if(marks >= 50){
        return "pass";
    }
    else{
        return "fail";    
    }
}
console.log(checkresult(70))
console.log(checkresult(40))

console.log("------------------------------------------------------------")
// ------------------------------------------------------------------

function placeOrder(callback) {
    console.log("Order placed");
    callback();
  }
  
  function orderReady() {
    console.log("Order is ready!");
  }
  
  placeOrder(orderReady);

  console.log("------------------------------------------------------------")
// ------------------------------------------------------------------

function sendOTP(cb, otp) {
    console.log("Sending OTP...");
    cb(otp);
  }
  
  function otpReceived(code) {
    console.log("OTP received:", code);
  }
  
  // Call the function
  sendOTP(otpReceived, 1234);

  console.log("-------------------------------------------------------------")
//----------------------------------------------------------------------------
function addMoney(balance) {
    balance = balance + 500;
    return balance;
  }
  
  let walletBalance = 1000;
  
  // Original balance
  console.log("Original balance:", walletBalance);
  
  // Function call
  let updatedBalance = addMoney(walletBalance);
  
  // Returned balance
  console.log("Returned balance:", updatedBalance);
  
  console.log("-------------------------------------------------------------")
//----------------------------------------------------------------------------

function addItem(cart) {
    cart.push("Shoes");
  }
  
  let shoppingCart = ["T-shirt", "Jeans"];
    console.log("Before:", shoppingCart);
    addItem(shoppingCart);
  console.log("After:", shoppingCart);

  console.log("-------------------------------------------------------------")
//----------------------------------------------------------------------------

function updateName(user) {
    user.name = "Ahmed";
  }
  
  let user = { name: "Ali" };
  
  updateName(user);
  console.log(user);


  console.log("-------------------------------------------------------------")
  //----------------------------------------------------------------------------
  function calculate(cb, a, b) {
    cb(a, b);
  }
  
  function addNumbers(x, y) {
    console.log("Result:", x + y);
  }
  
  calculate(addNumbers, 5, 10);

  console.log("-------------------------------------------------------------")
  //-----------------------------------------------------------------------