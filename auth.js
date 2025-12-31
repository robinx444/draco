let tempOTP = null;
let tempEmail = null;

function sendOTP(){
  const email = $("email").value;
  if(!email){ toast("Enter email"); return; }

  tempOTP = Math.floor(100000 + Math.random()*900000);
  tempEmail = email;

  emailjs.send(
    "service_4tm3a4v",
    "template_17cncgj",
    {
      to_email: email,
      otp: tempOTP
    },
    "wrsQ93_TyWNgVVw5N"
  ).then(()=>{
    localStorage.setItem("otp", tempOTP);
    localStorage.setItem("otpEmail", email);
    location.href="verify.html";
  });
}

function verifyOTP(){
  const o = $("otp").value;
  const real = localStorage.getItem("otp");
  const email = localStorage.getItem("otpEmail");

  if(o != real){
    toast("Invalid OTP");
    return;
  }

  let users = getUsers();
  let u = users.find(x=>x.email===email);

  if(!u){
    users.push({
      email:email,
      wallet:0,
      blocked:false
    });
    saveUsers(users);
  }

  localStorage.removeItem("otp");
  localStorage.setItem("sessionUser", email);
  location.href="index.html";
}