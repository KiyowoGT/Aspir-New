import { exec } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export default {
  command: ['hdvid', 'hdvideo'], // Array command
  tags: ['tools'], // Kategori
  help: ['hdvid', 'hdvideo'].map((a) => `${a} *video*`), // Panduan
  group: true, // Dapat digunakan di grup
  private: true, // Dapat digunakan di private chat
  execute: async (m, { aspir, quoted, command }) => { // Fungsi eksekusi
    // Validasi MIME type
    const mime = quoted?.mimetype || '';
    if (!mime.startsWith('video/')) {
      return m.reply(`Kirim/kutip video dengan caption ${command}`);
    }

    // Unduh video dari pesan
    const inputPath = await aspir.downloadAndSaveMediaMessage(quoted);
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const outputPath = path.join(__dirname, 'hd_video.mp4');

    try {
      // Perintah FFMPEG untuk mengubah resolusi video ke 1080p
      await new Promise((resolve, reject) => {
        const ffmpegCommand = `ffmpeg -i "${inputPath}" -vf "scale=1920:1080:force_original_aspect_ratio=decrease" -c:v libx264 -crf 23 -preset fast -c:a copy "${outputPath}"`;
        exec(ffmpegCommand, (error, stdout, stderr) => {
          if (error) return reject(new Error(`FFMPEG Error: ${stderr || error.message}`));
          resolve(stdout);
        });
      });

      // Kirim video hasil pemrosesan
      await aspir.sendMessage(
        m.chat,
        {
          video: fs.readFileSync(outputPath),
          caption: 'Video berhasil diubah ke HD (1080p)!',
        },
        { quoted: m }
      );
    } catch (error) {
      console.error('Error occurred:', error);
      m.reply(`Terjadi kesalahan: ${error.message}`);
    } finally {
      // Hapus file sementara
      if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath);
      if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
    }
  }
};
