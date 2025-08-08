/*CMD
  command: /payusd
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 💵payment gateway (usd price)
  group: 
CMD*/

Libs.OxaPayLib.apiCall({url:"merchants/request", fields: {merchant: 'sandbox', amount: 15, onCallback: "/onCallbackPayment", orderId: "ORD-123"}, onSuccess: "/onCreatePaymentWithUSD" })
