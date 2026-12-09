import cron from 'node-cron';
import 'dotenv/config';

export let spotifyKey = await getAccessToken();

export const task = cron.schedule('*/55 * * * *', async () => {
  spotifyKey = await getAccessToken();
}, { noOverlap: true });

task.on('execution:finished', (ctx) => console.log('result:', ctx.execution?.result));
task.on('execution:failed', (ctx) => console.error('failed:', ctx.execution?.error));
task.on('execution:overlap', () => console.warn('skipped: previous run still active'));
task.on('execution:skipped', (ctx) => console.log('not elected:', ctx.reason));
task.on('task:failed', () => task.start());

export type TokenResponse = { access_token: string; expires_in: number; error?: string };

async function getAccessToken() {
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${btoa(`${process.env['CLIENT_ID']}:${process.env['CLIENT_SECRET']}`)}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "client_credentials" }),
  });

  const body: TokenResponse = await response.json();
  if (!response.ok) throw new Error(`Could not get a token: ${body.error}`);
  return body.access_token;
}