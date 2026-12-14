import { Events, Listener } from '@sapphire/framework';
import type { Client } from 'discord.js';
import { PRESENCE_ACTIVITIES, PRESENCE_INTERVAL_MS } from '../lib/constants';
import { startTasks } from '../lib/tasks';

export class ReadyListener extends Listener<typeof Events.ClientReady> {
  public constructor(context: Listener.LoaderContext) {
    super(context, { event: Events.ClientReady, once: true });
  }

  public override run(client: Client<true>) {
    const commandCount = this.container.stores.get('commands').size;
    this.container.logger.info(`Connected to Discord as ${client.user.tag}.`);
    this.container.logger.info(`Loaded ${commandCount} command${commandCount === 1 ? '' : 's'}.`);

    let index = 0;
    const rotate = () => {
      client.user.setActivity(PRESENCE_ACTIVITIES[index]);
      index = (index + 1) % PRESENCE_ACTIVITIES.length;
    };
    rotate();
    setInterval(rotate, PRESENCE_INTERVAL_MS);

    startTasks(client);
  }
}
