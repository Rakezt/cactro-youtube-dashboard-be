import fs from 'fs';
import readline from 'readline';
import { google } from 'googleapis';
import credentials from './credentials.json' assert { type: 'json' };

const { client_secret, client_id, redirect_uris } =
  credentials.web || credentials.installed;

const oAuth2Client = new google.auth.OAuth2(
  client_id,
  client_secret,
  redirect_uris[0] // e.g., "http://localhost:3000"
);

// Generate the url
const SCOPES = [
  'https://www.googleapis.com/auth/youtube.readonly',
  'https://www.googleapis.com/auth/youtube.force-ssl',
];
const authUrl = oAuth2Client.generateAuthUrl({
  access_type: 'offline',
  scope: SCOPES,
});

console.log('Authorize this app by visiting this url:', authUrl);

// Read the code back
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('Enter the code from that page here: ', async (code) => {
  try {
    const { tokens } = await oAuth2Client.getToken(code);
    console.log('Your token is:', tokens);
    fs.writeFileSync('token.json', JSON.stringify(tokens));
  } catch (err) {
    console.error('Error retrieving access token', err);
  } finally {
    rl.close();
  }
});
