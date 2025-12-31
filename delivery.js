function sendTelegram(userChatId, message){
  fetch(`https://api.telegram.org/bot7676905630:AAGHmd_icQSqMRsfJZUuzVksjLSYJGIl014/sendMessage`,{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({
      chat_id: userChatId,
      text: message
    })
  });
}