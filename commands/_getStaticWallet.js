/*CMD
  command: /getStaticWallet
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 💳static wallet for usdt(trc20)
  group: 
CMD*/

Libs.OxaPayLib.apiCall({ url: "merchants/request/staticaddress", fields: { currency: 'USDT', network: "TRC20", onCallback: "/onCallbackPayment" }, onSuccess: "/onCreateStaticWallet" })
