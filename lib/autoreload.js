const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

let debounceTimer = null;

// Function to watch all relevant directories
function setupAutoReload() {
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

function handleFileChange(filePath) {
  // Debounce - tunggu 1 detik sebelum reload untuk menghindari multiple reload
  if (debounceTimer) clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    console.log(chalk.redBright(`\n[AUTO-RELOAD] File diubah: ${path.basename(filePath)}`));

    try {
      // Clear require cache untuk file yang diubah DAN semua dependencies
      const resolvedPath = require.resolve(filePath);

      // Delete dari cache
      delete require.cache[resolvedPath];

      // Jika file di folder lib/miti, clear semua miti cache
      if (filePath.includes(path.join('lib', 'miti'))) {
        Object.keys(require.cache).forEach(key => {
          if (key.includes(path.join('lib', 'miti'))) {
            delete require.cache[key];
          }
        });
      }

      // Jika file di folder lib/general, clear cache
      if (filePath.includes(path.join('lib', 'general'))) {
        Object.keys(require.cache).forEach(key => {
          if (key.includes(path.join('lib', 'general'))) {
            delete require.cache[key];
          }
        });
      }

      console.log(chalk.green(`[AUTO-RELOAD] Cache cleared: ${path.basename(filePath)}`));
    } catch (err) {
      console.log(chalk.yellow(`[AUTO-RELOAD] Cache clear: ${path.basename(filePath)}`));
    }
  }, 1000);
}

module.exports = { setupAutoReload };
