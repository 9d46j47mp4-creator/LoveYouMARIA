import os
from telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup, WebAppInfo
from telegram.ext import Application, CommandHandler, MessageHandler, ContextTypes, filters

TOKEN = os.environ["BOT_TOKEN"]
WEBAPP_URL = os.environ["WEBAPP_URL"].rstrip("/")

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    keyboard = [[InlineKeyboardButton("Открыть ❤️", web_app=WebAppInfo(url=WEBAPP_URL))]]
    await update.message.reply_text(
        "кое-что важное ❤️\n\nНажми на кнопку ниже…",
        reply_markup=InlineKeyboardMarkup(keyboard)
    )

async def text_reply(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text("Нажми /start, чтобы открыть кое-что важное ❤️")

def main():
    app = Application.builder().token(TOKEN).build()
    app.add_handler(CommandHandler("start", start))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, text_reply))
    app.run_polling()

if __name__ == "__main__":
    main()
