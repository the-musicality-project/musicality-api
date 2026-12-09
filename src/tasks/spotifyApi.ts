import cron from 'node-cron';
import { exec } from "node:child_process";
import 'dotenv/config';

export let spotifyKey = process.env['SPOTIFY_KEY'];

const task = cron.schedule('*/55 * * * *', async () => {
  const token = fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Authorization': 'Basic ' + btoa(process.env['CLIENT_ID'] + ':' + process.env['CLIENT_SECRET'])
    },
    body: new URLSearchParams({
      'grant_type': 'client_credentials'
    })
  });
  console.log(token);
  spotifyKey = token;
}, { noOverlap: true });

task.on('execution:finished', (ctx) => console.log('result:', ctx.execution?.result));
task.on('execution:failed', (ctx) => console.error('failed:', ctx.execution?.error));
task.on('execution:overlap', () => console.warn('skipped: previous run still active'));
task.on('execution:skipped', (ctx) => console.log('not elected:', ctx.reason));
task.on('task:failed', () => task.start());
