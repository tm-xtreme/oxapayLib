/*CMD
  command: /withdraw
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: Enter an address to withdraw 10 trx:
  keyboard: 
  aliases: 💸withdraw
  group: 
CMD*/

Bot.sendMessage("Waiting...")
Libs.OxaPayLib.apiCall({url: "api/send", fields: { amount: 10, currency: 'TRX', address: message, onCallback: "/onCallbackPayout" }, onSuccess: "/onTransfer 10 TRX" })
