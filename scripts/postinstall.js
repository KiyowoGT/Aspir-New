import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('\n=== Postinstall Setup ===\n');

// Create necessary directories if they don't exist
const dirs = [
    path.join(__dirname, '..', 'data', 'db'),
    path.join(__dirname, '..', 'session'),
    path.join(__dirname, '..', 'lib', 'thumbnail'),
    path.join(__dirname, '..', 'lib', 'tmp')
];

dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        console.log(`Created directory: ${dir}`);
    }
});

// Create database.json if not exists
const dbPath = path.join(__dirname, '..', 'data', 'db', 'database.json');
if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ data: { users: {}, chats: {}, others: {}, settings: {} } }, null, 2));
    console.log('Created database.json');
}

// Setup ffmpeg path for fluent-ffmpeg
try {
    const ffmpegPath = await import('@ffmpeg-installer/ffmpeg').then(m => m.path);
    console.log(`FFmpeg installed at: ${ffmpegPath}`);
    
    // Create ffmpeg config file
    const configPath = path.join(__dirname, '..', 'ffmpeg-config.json');
    fs.writeFileSync(configPath, JSON.stringify({ ffmpegPath }, null, 2));
    console.log('FFmpeg config saved');
} catch (err) {
    console.log('FFmpeg installer not found, will use system ffmpeg');
}

console.log('\n=== Setup Complete ===\n');
console.log('Run "npm start" to start the bot\n');
