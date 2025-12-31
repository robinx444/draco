function approveOrder(i){
  // Orders load
  let orders = JSON.parse(localStorage.getItem("orders") || "[]");
  let order = orders[i];

  // Mark approved
  order.status = "Approved";
  localStorage.setItem("orders", JSON.stringify(orders));

  // User find
  let users = getUsers();
  let user = users.find(u => u.email === order.user);

  // 1️⃣ Email delivery (always)
  sendProductEmail(
    order.user,
    "Premium Digital Product"
  );

  // 2️⃣ Telegram delivery (only if ID exists)
  if(user && user.telegram && user.telegram !== ""){
    sendTelegram(
      user.telegram,
      "✅ Your order is approved!\n📦 Product: Premium Digital Product\nThank you for shopping at Draco Digital Store."
    );
  }

  alert("Order approved & product delivered");
  loadOrders();
}