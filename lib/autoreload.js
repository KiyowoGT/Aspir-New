import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let debounceTimer = null;

// Function to watch all relevant directories
export function setupAutoReload() {
  console.log(chalk.green('Auto-reload aktif. File akan di-reload otomatis ketika diubah.'));

  // Directories to watch for changes
  const watchDirectories = [
    path.join(__dirname, '..'), // Main directory (aspir.js)
    path.join(__dirname, 'settings'), // Settings directory
    path.join(__dirname, 'general'), // General utilities
    path.join(__dirname, '..', 'plugin'), // Plugin directory
  ];

  // Watch each directory
  watchDirectories.forEach(dirPath => {
    if (fs.existsSync(dirPath)) {
      watchDirectory(dirPath);
    }
  });
}

function watchDirectory(dirPath) {
  try {
    const items = fs.readdirSync(dirPath);

    items.forEach(item => {
      // Skip node_modules, session, data folders
      if (['node_modules', 'session', 'data', '.git'].includes(item)) return;
      
      const fullPath = path.join(dirPath, item);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        watchDirectory(fullPath);
      } else if (stat.isFile() && item.endsWith('.js')) {
        // Watch JS files only
        fs.watchFile(fullPath, { interval: 1000 }, (curr, prev) => {
          if (curr.mtime !== prev.mtime) {
            handleFileChange(fullPath);
          }
        });
      }
    });
  } catch (error) {
    // Ignore errors
  }
}



async function handleFileChange(filePath) {
  // Debounce - tunggu 1 detik sebelum reload untuk menghindari multiple reload
  if (debounceTimer) clearTimeout(debounceTimer);
  
  debounceTimer = setTimeout(async () => {
    console.log(chalk.redBright(`\n[AUTO-RELOAD] File diubah: ${path.basename(filePath)}`));
    
    try {
      // Untuk ESM, kita perlu import ulang dengan cache busting
      const fileUrl = `file://${filePath}?update=${Date.now()}`;
      await import(fileUrl);
      console.log(chalk.green(`[AUTO-RELOAD] Berhasil reload: ${path.basename(filePath)}`));
    } catch (err) {
      console.log(chalk.yellow(`[AUTO-RELOAD] Info: ${path.basename(filePath)} - perlu restart manual untuk perubahan besar`));
    }
  }, 1000);
}

// Export the setup function
export default setupAutoReload;