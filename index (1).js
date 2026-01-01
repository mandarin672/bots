const http = require('http');
http.createServer((req, res) => {
  res.write("Бот працює!");
  res.end();
}).listen(8080); 
const mineflayer = require('mineflayer');

const botArgs = {
  host: "Xstar.aternos.me",
  port: 43980,
  username: "ehtan788881"
};

function createBot() {
  const bot = mineflayer.createBot(botArgs);

  bot.on('spawn', () => {
    console.log("Бот успішно зайшов! Anti-AFK активовано.");

    // Реєстрація та логін
    setTimeout(() => {
      bot.chat("/register ghjk7890 ghjk7890");
      bot.chat("/login ghjk7890");
    }, 3000);

    // Система Anti-AFK: Бот буде стрибати кожні 10 секунд
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => {
        bot.setControlState('jump', false);
      }, 500);
    }, 10000);
  });

  // Автоматичне перепідключення
  bot.on('end', () => {
    console.log("Бота відключено. Перепідключення через 5 секунд...");
    setTimeout(createBot, 5000);
  });

  bot.on('error', (err) => {
    console.log("Помилка: " + err);
  });

  bot.on('kicked', (reason) => {
    console.log("Вигнано з причини: " + reason);
  });
}

createBot();