import { Events, Listener } from '@sapphire/framework';
import type { Message } from 'discord.js';
import { automod } from '../lib/automod/automod';

/** Every message goes through automod (staff and bots are skipped inside). */
export class MessageCreateListener extends Listener<typeof Events.MessageCreate> {
  public constructor(context: Listener.LoaderContext) {
    super(context, { event: Events.MessageCreate });
  }

  public override async run(message: Message) {
    await automod.handle(message);
  }
}
