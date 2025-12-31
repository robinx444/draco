let tgInput = document.getElementById("telegramInput");
if(tgInput){
  tgInput.value = user.telegram || "";
}
let userEmail = currentUser();
if(!userEmail){ location.href="login.html"; }

let users = getUsers();
let user = users.find(x=>x.email===userEmail);

$("walletBox").innerHTML = "Wallet Balance: ₹"+user.wallet;

let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
let box = $("taskList");

tasks.forEach(t=>{
  if(!t.active) return;

  let d = document.createElement("div");
  d.className="card";
  d.innerHTML=`
    ${t.title} | Reward ₹${t.reward}
    <button onclick="completeTask('${t.id}',${t.reward})">Complete</button>
  `;
  box.appendChild(d);
});

function completeTask(id,reward){
  user.wallet += reward;
  saveUsers(users);
  alert("Reward added");
  location.reload();
}
function saveTelegram(){
  let id = document.getElementById("telegramInput").value.trim();
  if(!id){
    alert("6067695134");
    return;
  }

  let users = getUsers();
  let email = currentUser();
  let u = users.find(x => x.email === email);

  u.telegram = id;
  saveUsers(users);

  alert("Telegram ID saved successfully");
}