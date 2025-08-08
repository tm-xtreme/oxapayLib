/*CMD
  command: getTxInfo
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

Libs.OxaPayLib.apiCall({ url: "merchants/inquiry", fields: { trackId: options.trackId }, onSuccess: "/onTxInfo" })
