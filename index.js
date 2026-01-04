import { Client } from 'discord.js-selfbot-v13';
import { config } from './config.js';
import { isImage, isVideo } from './utils/mime.js';
import { logger } from 'comodern';
import { downloadFile } from './utils/downloader.js';
import { join } from 'node:path';
import { access, constants, mkdirSync } from 'node:fs';

export const attachmentDir = join(import.meta.dirname, 'attachments');
access(attachmentDir, constants.F_OK, (e) => {
  if (e) {
    mkdirSync(attachmentDir);
    logger.info('Created save directory.');
  }
});

const client = new Client();

client.on('ready', (c) => logger.log('Logged in as', c.user.displayName));

client.on('messageDelete', async (msg) => {
  if (!msg.author) return;
  if (msg.author.bot) return;
  if (!config.guildId.includes(msg.guild.id)) return;
  if (msg.attachments.size > 0) {
    const attachments = msg.attachments.filter((x) => {
      if (!x.contentType) return false;
      if (!isVideo(x.contentType) && !isImage(x.contentType)) return false;
      return true;
    });
    if (attachments.size > 0) {
      for (const [snowflake, attachment] of attachments) {
        logger.info('Downloading:', attachment.name, attachment.url);
        try {
          await downloadFile(attachment.url, attachment.name);
          logger.info('Downloaded:', attachment.name);
        } catch (e) {
          logger.error('Failed to download:', attachment.name, e);
        }
      }
    }
  }
});

client.login(config.token);
