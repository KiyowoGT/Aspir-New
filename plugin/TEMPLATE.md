# Template Plugin

## Struktur Dasar

```javascript
module.exports = {
  // Array command yang bisa dipakai
  command: ['cmd1', 'cmd2'],
  
  // Kategori untuk menu
  tags: ['info'],
  
  // Help text untuk menu
  help: ['cmd1 *text*', 'cmd2'],
  
  // Permissions
  owner: false,      // true = hanya owner
  premium: false,    // true = hanya premium
  group: true,       // true = bisa di grup
  private: true,     // true = bisa di private
  admin: false,      // true = hanya admin grup
  botAdmin: false,   // true = bot harus admin
  
  // Fungsi utama
  execute: async (m, { aspir, text, args, command, prefix, isOwner }) => {
    // Helper reply
    const reply = (txt) => aspir.sendMessage(m.chat, { text: txt }, { quoted: m })
    
    // Kode plugin di sini
    await reply('Hello World!')
  }
}
```

## Data yang Tersedia

### Object `m` (message)
| Property | Deskripsi |
|----------|-----------|
| `m.chat` | Chat ID |
| `m.sender` | Sender ID |
| `m.pushName` | Nama pengirim |
| `m.isGroup` | Boolean - apakah grup |
| `m.quoted` | Pesan yang di-reply |
| `m.quoted.text` | Text dari quoted |
| `m.quoted.mimetype` | Mimetype file |
| `m.quoted.download()` | Download media buffer |

### Object `datahandler`
| Property | Deskripsi |
|----------|-----------|
| `aspir` | Socket/connection |
| `prefix` | Prefix yang dipakai (., !, #) |
| `command` | Command yang dipakai |
| `text` | Text setelah command |
| `args` | Array argumen (split by space) |
| `isOwner` | Boolean |
| `isPremium` | Boolean |
| `isAdmins` | Boolean |
| `isBotAdmins` | Boolean |
| `quoted` | Sama dengan m.quoted |

## Contoh Plugin

### Plugin Sederhana
```javascript
module.exports = {
  command: ['hello', 'hi'],
  tags: ['info'],
  help: ['hello', 'hi'],
  group: true,
  private: true,
  
  execute: async (m, { aspir, prefix, command }) => {
    const reply = (txt) => aspir.sendMessage(m.chat, { text: txt }, { quoted: m })
    await reply(`Halo! Kamu menggunakan ${prefix}${command}`)
  }
}
```

### Plugin dengan Argument
```javascript
module.exports = {
  command: ['say'],
  tags: ['tools'],
  help: ['say *text*'],
  group: true,
  private: true,
  
  execute: async (m, { aspir, text }) => {
    const reply = (txt) => aspir.sendMessage(m.chat, { text: txt }, { quoted: m })
    
    if (!text) return reply('Masukkan text!')
    await reply(text)
  }
}
```

### Plugin dengan Media
```javascript
module.exports = {
  command: ['sticker', 's'],
  tags: ['tools'],
  help: ['sticker *reply image*'],
  group: true,
  private: true,
  
  execute: async (m, { aspir, prefix, command }) => {
    const reply = (txt) => aspir.sendMessage(m.chat, { text: txt }, { quoted: m })
    
    if (!m.quoted) return reply(`Reply gambar dengan ${prefix}${command}`)
    
    const mime = m.quoted.mimetype || ''
    if (!mime.startsWith('image/')) return reply('Reply gambar!')
    
    const buffer = await m.quoted.download()
    
    // Proses buffer...
    await aspir.sendMessage(m.chat, {
      sticker: buffer
    }, { quoted: m })
  }
}
```

### Plugin Owner Only
```javascript
module.exports = {
  command: ['broadcast', 'bc'],
  tags: ['owner'],
  help: ['broadcast *text*'],
  owner: true,  // Hanya owner
  group: true,
  private: true,
  
  execute: async (m, { aspir, text }) => {
    const reply = (txt) => aspir.sendMessage(m.chat, { text: txt }, { quoted: m })
    
    if (!text) return reply('Masukkan pesan broadcast!')
    // Kode broadcast...
  }
}
```

## Kirim Pesan

### Text
```javascript
await aspir.sendMessage(m.chat, { text: 'Hello' }, { quoted: m })
```

### Image
```javascript
await aspir.sendMessage(m.chat, {
  image: { url: 'https://example.com/image.jpg' },
  caption: 'Caption'
}, { quoted: m })

// Atau dengan buffer
await aspir.sendMessage(m.chat, {
  image: buffer,
  caption: 'Caption'
}, { quoted: m })
```

### Video
```javascript
await aspir.sendMessage(m.chat, {
  video: { url: 'https://example.com/video.mp4' },
  caption: 'Caption'
}, { quoted: m })
```

### Audio
```javascript
await aspir.sendMessage(m.chat, {
  audio: { url: 'https://example.com/audio.mp3' },
  mimetype: 'audio/mp4',
  ptt: false  // true untuk voice note
}, { quoted: m })
```

### Document
```javascript
await aspir.sendMessage(m.chat, {
  document: buffer,
  mimetype: 'application/pdf',
  fileName: 'file.pdf'
}, { quoted: m })
```

### Sticker
```javascript
await aspir.sendMessage(m.chat, {
  sticker: buffer
}, { quoted: m })
```
