require('dotenv').config();

const { VK } = require('vk-io');

const token = process.env.VK_TOKEN;

if (!token) {
  console.error('VK_TOKEN is missing. Create .env from .env.example and add your VK group token.');
  process.exit(1);
}

const vk = new VK({ token });

vk.updates.on('message_new', async (context) => {
  if (context.isOutbox || !context.text) {
    return;
  }

  try {
    await context.send(context.text);
  } catch (error) {
    console.error('Failed to send echo message:', error);
  }
});

vk.updates.start()
  .then(() => {
    console.log('VK echo bot started.');
  })
  .catch((error) => {
    console.error('Failed to start VK bot:', error);
    process.exit(1);
  });
