function placeOrder(){
  let user = currentUser();
  if(!user){ alert("Login required"); return; }

  let orders = JSON.parse(localStorage.getItem("orders") || "[]");
  orders.push({
    user:user,
    amount:99,
    status:"Pending"
  });

  localStorage.setItem("orders", JSON.stringify(orders));
  alert("Order placed. Await admin approval.");
}