function $(id){ return document.getElementById(id); }

function getUsers(){
  return JSON.parse(localStorage.getItem("users") || "[]");
}
function saveUsers(u){
  localStorage.setItem("users", JSON.stringify(u));
}

function currentUser(){
  return localStorage.getItem("sessionUser");
}

/* 🔒 Blocked user protection */
(function(){
  let u = currentUser();
  if(!u) return;

  let users = getUsers();
  let me = users.find(x=>x.email===u);
  if(me && me.blocked){
    alert("Account blocked by admin");
    localStorage.removeItem("sessionUser");
    location.href="login.html";
  }
})();

/* 🌐 Site ON/OFF control */
(function(){
  let cfg = JSON.parse(localStorage.getItem("siteConfig") || '{"siteOn":true}');
  if(cfg.siteOn === false){
    document.body.innerHTML="<h2 style='text-align:center;margin-top:40px'>🚧 Website Under Maintenance</h2>";
  }
})();