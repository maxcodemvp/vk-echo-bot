# VK Echo Bot

Simple echo bot for VK built with Node.js and `vk-io`.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example` and paste your VK group token:

```env
VK_TOKEN=your_group_token_here
```

3. In VK group settings, enable messages and Long Poll API.

4. Start the bot:

```bash
npm start
```

The bot replies with the same text it receives.
