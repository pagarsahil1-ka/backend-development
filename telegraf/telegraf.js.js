const { Telegraf } = require('telegraf')
const { message } = require('telegraf/filters')

const bot = new Telegraf('8961706461:AAFNkPrMd4fqWeV-udQVgKubVH4zBczu1JE');
bot.start((ctx) => ctx.reply('specify the genre of movie'));
bot.genre((ctx)=> ctx.reply('action'))
bot.help((ctx) => ctx.reply('Do not send me a sticker'))
bot.on(message('sticker'), (ctx) => ctx.reply('why did you send a sticker dont you want movies'))
bot.hears('hi', (ctx) => ctx.reply('Hey there'))
bot.launch()

// Enable graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'))
process.once('SIGTERM', () => bot.stop('SIGTERM'))