import { App } from "@slack/bolt";
import { config } from "dotenv";
import { eventLoopUtilization } from "node:perf_hooks";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async() => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel == process.env.CHANNEL_ID) {
            await say(`Hihi! Welcome to the Duck Quarters, <@${event.user}>!`)
        }
    });

    app.message(/^quack$/i, async ({ message, say}) => {
        if (message.channel == process.env.CHANNEL_ID) {
            await say('quack quack!')
        }
    });

    app.message(/^(hi|hello|hey)\b/i, async ({ message , say}) => {
        if (message.channel == process.env.CHANNEL_ID) {
            await say('Hi! I\'m Evil Duck. >:)')
        }
    });

    app.command('/duck', async ({ command, ack, respond, say }) => {
        await say('Quack quack!!')

        await ack();

        await respond(`${command.text}`);
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();