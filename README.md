# ZM-Watcher
## A simple Zoneminder to Telegram notifier

The purpose of this image is to let Zoneminder users be able to easily notify a Telegram chat with the zone alerts.

### How does it work?

When deployed, the ZM-Watcher container is given access to the events folder which is constantly watched for new file creations.

When a new video file is created, the container sends a message to the specified Telegram chat with the video attached.

## Setup

Just add zm-watcher image to your compose file. E.g.

```yml
services:
  ...

  zmwatcher:
    container_name: zm-watcher
    platform: linux/arm64 # Remove this if you are using x86 or similar architecture
    image: zeknoss/zm-watcher
    restart: unless-stopped
    networks:
      - your_network_of_choice
    volumes:
      - path-to-events-dir:/events:ro # This is the Zoneminder events folder under the Zoneminder data folder
      - path-or-volume-for-data-folder:/data # This is where the database which is kept for videos which are already sent
    environment:
      - TZ=Europe/Istanbul
      - TELEGRAM_TOKEN="your_telegram_token"
      - TELEGRAM_CHAT_ID="your_telegram_chat_id"
      - MESSAGES="[\"Somethings in the neighbourhood\", \"Who ya gonna call?\", \"Oh god getcha gun theres an alien in the house!\"]" # Optionally you can put your own messages, from which a random one will be picked for each alert
    env_file: .env # If you wish to put the values above you can do it like this
```

#### How to Create a Telegram Bot and Find the Chat ID

I defer to the guide by @nafiesl on Github.

https://gist.github.com/nafiesl/4ad622f344cd1dc3bb1ecbe468ff9f8a

I generally do not use a chat group but instead do the following:

1. Create the bot
2. Start the bot by clicking start button or typing `/start`
3. Send a random message to the bot
4. Visit `https://api.telegram.org/bot{our_bot_token}/getUpdates`
5. Take the `id` as shown in the image below
6. Benefit

![Telegram Chat ID](./telegram-chat-id.png)

### What it looks like

![What it looks like](./vigilance.apng)