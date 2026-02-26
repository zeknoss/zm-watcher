import { watch } from 'chokidar';
import TelegramBot from 'node-telegram-bot-api';
import { JSONFilePreset } from 'lowdb/node';

const telegramToken = process.env.TELEGRAM_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;
const eventsDir = process.env.EVENTS_DIR ? process.env.EVENTS_DIR : '/events';

const messages = process.env.MESSAGES ? JSON.parse(process.env.MESSAGES) : [
  '👮🏽 Whoa there!',
  '🐈 Must have been a cat',
  '🚨 Ein verletzter, alarm, alarm!',
];
console.log(messages);
const startWatching = async (tgBot) => {
  const defaultData = { files: [] };
  const db = await JSONFilePreset('/data/history.json', defaultData);

  watch(eventsDir, {
    persistent: true,
    awaitWriteFinish: true,
    atomic: true,
  }).on('add', async (path) => {
    if (
      path.endsWith('.mp4') &&
      path.includes("incomplete") === false &&
      db.data.files.find(k => k === path) === undefined
    ) {
      const fileParts = path.split("/");
      try {
        tgBot.sendVideo(
          chatId,
          path,
          {
            show_caption_above_media: true,
            caption: '🎥 ' + fileParts[2] + ': ' + messages[Math.floor(Math.random() * messages.length)],
            contentType: 'video/mp4',
            'content-type': 'video/mp4',
          },
          {
            show_caption_above_media: true,
            caption: '🎥 ' + fileParts[2] + ': ' + messages[Math.floor(Math.random() * messages.length)],
            contentType: 'video/mp4',
            'content-type': 'video/mp4',
          }
        );
        await db.update(({ files }) => files.push(path));
      } catch (e) {
        console.log(e);
      }
    }
  });
};

try {
  const bot = new TelegramBot(telegramToken, {
    polling: false,
  });
  startWatching(bot);
} catch (e) {
  console.log(e);
}