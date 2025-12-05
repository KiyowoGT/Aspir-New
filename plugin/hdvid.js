const { exec } = require('child_process')
const fs = require('fs')
const path = require('path')

module.exports = {
  command: ['hdvid', 'hdvideo'],
  tags: ['tools'],
  help: ['hdvid *reply video*', 'hdvideo *reply video*'],
  group: true,
  private: true,
  
  execute: async (m, { aspir, command, prefix }) => {
    const reply = (text) => aspir.sendMessage(m.chat, { text }, { quoted: m })
    
    if (!m.quoted) {
      return reply(`Reply video dengan caption ${prefix}${command}`)
    }
    
    const mime = m.quoted.mimetype || ''
    if (!mime.startsWith('video/')) {
      return reply(`Reply video dengan caption ${prefix}${command}`)
    }

    await reply('Sedang memproses video ke HD...')

    try {
      const buffer = await m.quoted.download()
      const inputPath = path.join(__dirname, `input_${Date.now()}.mp4`)
      const outputPath = path.join(__dirname, `hd_${Date.now()}.mp4`)
      
      fs.writeFileSync(inputPath, buffer)

      await new Promise((resolve, reject) => {
        const ffmpegCommand = `ffmpeg -i "${inputPath}" -vf "scale=1920:1080:force_original_aspect_ratio=decrease" -c:v libx264 -crf 23 -preset fast -c:a copy "${outputPath}"`
        exec(ffmpegCommand, (error, stdout, stderr) => {
          if (error) return reject(new Error(`FFMPEG Error: ${stderr || error.message}`))
          resolve(stdout)
        })
      })

      await aspir.sendMessage(m.chat, {
        video: fs.readFileSync(outputPath),
        caption: 'Video berhasil diubah ke HD (1080p)!'
      }, { quoted: m })

      if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath)
      if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath)
      
    } catch (error) {
      reply(`Terjadi kesalahan: ${error.message}`)
    }
  }
}
