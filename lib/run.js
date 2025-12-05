require('../lib/settings/settings.js')
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, generateForwardMessageContent, generateWAMessageFromContent, downloadContentFromMessage, jidDecode, proto } = require('@whiskeysockets/baileys')
const axios = require('axios')
const chalk = require('chalk')
const fs = require('fs')
const FileType = require('file-type')
const nou = require('node-os-utils')
const os = require('os')
const pino = require('pino')
const path = require('path')
const sharp = require('sharp')
const Jimp = require('jimp')
const PhoneNumber = require('awesome-phonenumber')
const { imageToWebp, videoToWebp, writeExifImg, writeExifVid } = require('./general/exif.js')
const { getBuffer, sleep, smsg } = require('./general/myfunc.js')
const { getInput, verifyPassword, sendReport } = require('./general/scrape.js')

let session = `${global.sessionName}`
let usePairingCode = true
const store = {
  bind: (ev) => {
    // Placeholder for store binding
  },
  loadMessage: async (id, jid, conn) => {
    // Placeholder for loading messages
    return null;
  },
  contacts: {},
  messages: {},
  chats: {},
  groupMetadata: {}
};

const release = os.release()
const arch = os.arch()
const nodeVersion = process.version
const startTime = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })

// Clear console
console.clear()

// Banner ASCII Art
console.log(chalk.cyan.bold(`
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║     █████╗ ███████╗██████╗ ██╗██████╗  █████╗                 ║
║    ██╔══██╗██╔════╝██╔══██╗██║██╔══██╗██╔══██╗                ║
║    ███████║███████╗██████╔╝██║██████╔╝███████║                ║
║    ██╔══██║╚════██║██╔═══╝ ██║██╔══██╗██╔══██║                ║
║    ██║  ██║███████║██║     ██║██║  ██║██║  ██║                ║
║    ╚═╝  ╚═╝╚══════╝╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝                ║
║                                                               ║
╠═══════════════════════════════════════════════════════════════╣
║            ${chalk.white.bold('WhatsApp Bot Multi-Device')}                          ║
╚═══════════════════════════════════════════════════════════════╝
`))

// Bot Info
console.log(chalk.white.bold('┌─────────────────────────────────────────────────────────────┐'))
console.log(chalk.white.bold('│') + chalk.yellow.bold('                      BOT INFORMATION                        ') + chalk.white.bold('│'))
console.log(chalk.white.bold('├─────────────────────────────────────────────────────────────┤'))
console.log(chalk.white.bold('│') + chalk.green(' Bot Name    :    ') + chalk.white(global.botname.padEnd(43)) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.green(' Version     :    ') + chalk.white(`v${global.version}`.padEnd(43)) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.green(' Owner       :    ') + chalk.white(global.ownername.padEnd(43)) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.green(' Prefix      :    ') + chalk.white('Multi Prefix ( . ! # )'.padEnd(43)) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.green(' Status      :    ') + chalk.greenBright('Online'.padEnd(43)) + chalk.white.bold('│'))
console.log(chalk.white.bold('└─────────────────────────────────────────────────────────────┘'))

// Server Info
console.log(chalk.white.bold('┌─────────────────────────────────────────────────────────────┐'))
console.log(chalk.white.bold('│') + chalk.yellow.bold('                    SERVER INFORMATIONS                      ') + chalk.white.bold('│'))
console.log(chalk.white.bold('├─────────────────────────────────────────────────────────────┤'))
console.log(chalk.white.bold('│') + chalk.blue(' OS          :    ') + chalk.white(`${nou.os.type()} (${release})`.padEnd(43).slice(0, 43)) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.blue(' Arch        :    ') + chalk.white(arch.padEnd(43)) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.blue(' Node.js     :    ') + chalk.white(nodeVersion.padEnd(43)) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.blue(' IP Address  :    ') + chalk.white(nou.os.ip().padEnd(43)) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.blue(' Started     :    ') + chalk.white(startTime.padEnd(43).slice(0, 43)) + chalk.white.bold('│'))
console.log(chalk.white.bold('└─────────────────────────────────────────────────────────────┘'))

// Features Status
console.log(chalk.white.bold('┌─────────────────────────────────────────────────────────────┐'))
console.log(chalk.white.bold('│') + chalk.yellow.bold('                      FEATURES STATUS                        ') + chalk.white.bold('│'))
console.log(chalk.white.bold('├─────────────────────────────────────────────────────────────┤'))
console.log(chalk.white.bold('│') + chalk.magenta(' Auto Read   :     ') + (global.autoread ? chalk.greenBright('✓ Active') : chalk.redBright('✗ Inactive')).padEnd(52) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.magenta(' Auto Bio    :     ') + (global.autobio ? chalk.greenBright('✓ Active') : chalk.redBright('✗ Inactive')).padEnd(52) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.magenta(' Anti Call   :     ') + (global.anticall ? chalk.greenBright('✓ Active') : chalk.redBright('✗ Inactive')).padEnd(52) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.magenta(' Anti Spam   :     ') + (global.antispam ? chalk.greenBright('✓ Active') : chalk.redBright('✗ Inactive')).padEnd(52) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.magenta(' Welcome     :     ') + (global.welcome ? chalk.greenBright('✓ Active') : chalk.redBright('✗ Inactive')).padEnd(52) + chalk.white.bold('│'))
console.log(chalk.white.bold('└─────────────────────────────────────────────────────────────┘'))

// Social Links
console.log(chalk.white.bold('┌─────────────────────────────────────────────────────────────┐'))
console.log(chalk.white.bold('│') + chalk.yellow.bold('                        SOCIAL LINKS                         ') + chalk.white.bold('│'))
console.log(chalk.white.bold('├─────────────────────────────────────────────────────────────┤'))
console.log(chalk.white.bold('│') + chalk.cyan(' Channel     :    ') + chalk.white((global.sch || '-').padEnd(43).slice(0, 43)) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.cyan(' Group       :    ') + chalk.white((global.sgc || '-').padEnd(43).slice(0, 43)) + chalk.white.bold('│'))
console.log(chalk.white.bold('│') + chalk.cyan(' YouTube     :    ') + chalk.white((global.syt || '-').padEnd(43).slice(0, 43)) + chalk.white.bold('│'))
console.log(chalk.white.bold('└─────────────────────────────────────────────────────────────┘'))

console.log(chalk.gray('\n─────────────────────────────────────────────────────────────────'))
console.log(chalk.white.bold('                    ') + chalk.green.bold('[ CONNECTING TO WHATSAPP ]'))
console.log(chalk.gray('─────────────────────────────────────────────────────────────────\n'))

async function connectToWhatsApp() {
await verifyPassword()
const { state, saveCreds } = await useMultiFileAuthState('./'+session)
const aspir = makeWASocket({
logger: pino({ level: "silent" }),
printQRInTerminal: !usePairingCode,
auth: state,
browser: ["Ubuntu", "Chrome", "20.0.04"],
// Patch untuk button agar work di WA 2025
patchMessageBeforeSending: (message) => {
  const requiresPatch = !!(
    message.buttonsMessage ||
    message.templateMessage ||
    message.listMessage ||
    message.interactiveMessage
  );
  if (requiresPatch) {
    console.log(chalk.magenta('[PATCH] Wrapping message to viewOnceMessage'));
    console.log(chalk.magenta('[PATCH] Original message type:', Object.keys(message).join(', ')));
    message = {
      viewOnceMessage: {
        message: {
          messageContextInfo: {
            deviceListMetadataVersion: 2,
            deviceListMetadata: {},
          },
          ...message,
        },
      },
    };
    console.log(chalk.magenta('[PATCH] Message wrapped successfully'));
  }
  return message;
}
})
aspir.ev.on('creds.update', saveCreds)
if (usePairingCode && !aspir.authState.creds.registered) {
console.log(chalk.yellow.bold('\nMasukan nomor yang aktif'))
const phoneNumber = await getInput(chalk.yellow.bold('Nomor: '))
const code = await aspir.requestPairingCode(phoneNumber.trim())
console.log(chalk.yellow.bold(`Kode pairing: `)+chalk.reset(code))}
store.bind(aspir.ev)

global.db = JSON.parse(fs.readFileSync('./data/db/database.json'))
if (global.db) global.db.data = {
users: {},
chats: {},
others: {},
settings: {},
...(global.db.data || {})}

aspir.ev.on('messages.upsert', async chatUpdate => {
try {
let mek = chatUpdate.messages[0]
if (!mek.message) return
mek.message = (Object.keys(mek.message)[0] === 'ephemeralMessage') ? mek.message.ephemeralMessage.message : mek.message
if (mek.key && mek.key.remoteJid === 'status@broadcast') return
const m = smsg(aspir, mek, store)
await import('../aspir.js')
const aspirHandler = (await import('../aspir.js')).default
aspirHandler(aspir, m, chatUpdate, store)
} catch (err) {
console.error(err)
}})

aspir.ev.on('messages.upsert', async chatUpdate => {
try {
for (let mek of chatUpdate.messages) {
if (!mek.message) return
if (mek.mtype == 'interactiveResponseMessage') {
const command = mek.msg.body.text
console.log(command)
if (command == undefined) return
const comand = `.${command}`
aspir.appenTextMessage(comand, chatUpdate)
}}} catch (err) {
console.error(err)
}})

aspir.ev.on('call', async (celled) => {
let botNumber = await aspir.decodeJid(aspir.user.id)
let lol = anticall
if (!lol) return
for (let loli of celled) {
if (loli.isGroup == false) {
if (loli.status == "offer") {
let nomer = await aspir.sendTextWithMentions(loli.from, `*${global.wm}* tidak menerima panggilan ${loli.isVideo ? `vidio!` : `suara!`}`)
}}}
})

aspir.ev.on('group-participants.update', async (anu) => {
    const allowedGroupId = '120363179758438812@g.us'; // ID grup yang diizinkan
    const allowedBotNumber = '6288210545011@s.whatsapp.net'; // Nomor bot yang diizinkan

    // Cek apakah pesan berasal dari grup resmi
    if (anu.id === allowedGroupId) {
        const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
        if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Menghentikan eksekusi lebih lanjut
        }
    }

    // Jika fitur welcome dinonaktifkan, hentikan eksekusi
    if (!global.welcome) return;

    let botNumber = await aspir.decodeJid(aspir.user.id);
    if (anu.participants.includes(botNumber)) return;

    try {
        let metadata = await aspir.groupMetadata(anu.id);
        let groupName = metadata.subject; // Nama grup
        let groupDescription = metadata.desc || ""; // Deskripsi grup
        let participants = anu.participants;

        for (let num of participants) {
            const phoneNumber = `+${num.split("@")[0]}`; // Nomor telepon peserta
            const actionText = anu.action === 'add' ? `Welcome ${phoneNumber}` : `Bye ${phoneNumber}`;
            const groupText = anu.action === 'add' ? `Join the group ${groupName}` : `Exit group ${groupName}`;

            const imageUrl = 'https://pomf2.lain.la/f/7fity14c.jpg'; // Template gambar
            const defaultProfileImageUrl = 'https://pomf2.lain.la/f/sclpucd.jpg'; // Gambar default jika tidak ada foto profil
            const profileUrl = await aspir.profilePictureUrl(num, 'image').catch(() => null); // Foto profil peserta

            // Unduh template gambar
            const templateResponse = await axios.get(imageUrl, { responseType: 'arraybuffer' });
            const templateBuffer = Buffer.from(templateResponse.data, 'binary');
            let templateImage = await Jimp.read(templateBuffer);

            // Resize template to 700x350
            templateImage = templateImage.resize(700, 350);

            // Unduh foto profil pengguna, jika ada; jika tidak, gunakan gambar default
            let profileImageBuffer;
            if (profileUrl) {
                const profileResponse = await axios.get(profileUrl, { responseType: 'arraybuffer' });
                const profileBufferData = Buffer.from(profileResponse.data, 'binary');
                profileImageBuffer = await sharp(profileBufferData)
                    .resize(120, 120) // Ukuran foto profil diperbesar
                    .toBuffer();
            } else {
                const defaultProfileResponse = await axios.get(defaultProfileImageUrl, { responseType: 'arraybuffer' });
                const defaultProfileBufferData = Buffer.from(defaultProfileResponse.data, 'binary');
                profileImageBuffer = await sharp(defaultProfileBufferData)
                    .resize(120, 120) // Ukuran foto profil diperbesar
                    .toBuffer();
            }

            // Baca gambar profil
            const profileImage = await Jimp.read(profileImageBuffer);

            // Create a circular mask for the profile image
            // For simplicity, we'll skip the circular mask for now to avoid complexity
            // You could implement this with a separate approach if needed

            // Tambahkan profil gambar ke template
            templateImage.composite(profileImage, 700/2 - 60, 70); // Center horizontally at position y=70

            // Tambahkan teks di bawah foto profil
            // Jimp tidak mendukung font langsung, jadi kita akan menggunakan font default
            // Kita akan membuat teks manual tanpa border melengkung untuk saat ini

            // Konversi ke buffer
            const finalImageBuffer = await templateImage.getBufferAsync('image/jpeg');

            // Kirim pesan dengan gambar yang dimodifikasi dan deskripsi grup jika ada
            if (anu.action === 'add') {
                await aspir.sendMessage(anu.id, {
                    image: finalImageBuffer,
                    caption: `Hii @${num.split("@")[0]}, Welcome to the group ${groupName}!\n\n${groupDescription}`,
                    contextInfo: { mentionedJid: [num] }
                });
            } else {
                await aspir.sendMessage(anu.id, {
                    image: finalImageBuffer,
                    caption: `Goodbye from the group ${groupName}.`,
                    contextInfo: { mentionedJid: [num] }
                });
            }
        }
    } catch (err) {
        console.log('Error:', err);
    }
});

aspir.decodeJid = (jid) => {
if (!jid) return jid
if (/:\d+@/gi.test(jid)) {
let decode = jidDecode(jid) || {}
return decode.user && decode.server && decode.user + '@' + decode.server || jid
} else return jid
}

aspir.ev.on('contacts.update', update => {
for (let contact of update) {
let id = aspir.decodeJid(contact.id)
if (store && store.contacts) store.contacts[id] = { id, name: contact.notify }
}
})

aspir.getName = (jid, withoutContact = false) => {
let id = aspir.decodeJid(jid)
withoutContact = aspir.withoutContact || withoutContact 
let v
if (id.endsWith("@g.us")) return new Promise(async (resolve) => {
v = store.contacts[id] || {}
if (!(v.name || v.subject)) v = aspir.groupMetadata(id) || {}
resolve(v.name || v.subject || PhoneNumber('+' + id.replace('@s.whatsapp.net', '')).getNumber('international'))
})
else v = id === '0@s.whatsapp.net' ? {
id,
name: 'WhatsApp'
} : id === aspir.decodeJid(aspir.user.id) ?
aspir.user :
(store.contacts[id] || {})
return (withoutContact ? '' : v.name) || v.subject || v.verifiedName || PhoneNumber('+' + jid.replace('@s.whatsapp.net', '')).getNumber('international')
}

aspir.sendContact = async (jid, kon, quoted = '', opts = {}) => {
let list = []
for (let i of kon) {
list.push({
displayName: await aspir.getName(i + '@s.whatsapp.net'),
vcard: `BEGIN:VCARD\nVERSION:3.0\nN:${await aspir.getName(i + '@s.whatsapp.net')}\nFN:${await aspir.getName(i + '@s.whatsapp.net')}\nitem1.TEL;waid=${i}:${i}\nitem1.X-ABLabel:Ponsel\nitem2.EMAIL;type=INTERNET:npofficiall@gmail.com\nitem2.X-ABLabel:Email\nitem3.URL:https://bit.ly/420u6GX\nitem3.X-ABLabel:Instagram\nitem4.ADR:;;Indonesia;;;;\nitem4.X-ABLabel:Region\nEND:VCARD`
})
}
aspir.sendMessage(jid, { contacts: { displayName: `${list.length} Kontak`, contacts: list }, ...opts }, { quoted })
}

aspir.setStatus = (status) => {
aspir.query({
tag: 'iq',
attrs: {
to: '@s.whatsapp.net',
type: 'set',
xmlns: 'status',
},
content: [{
tag: 'status',
attrs: {},
content: Buffer.from(status, 'utf-8')
}]
})
return status
}

aspir.public = true
aspir.serializeM = (m) => smsg(aspir, m, store)

aspir.sendFile = async (jid, path, filename = '', caption = '', quoted, ptt = false, options = {}) => {
let type = await aspir.getFile(path, true)
let {
res,
data: file,
filename: pathFile
} = type
if (res && res.status !== 200 || file.length <= 65536) {
try {
throw {
json: JSON.parse(file.toString())
}
}
catch (e) {
if (e.json) throw e.json
}
}
let opt = {
filename
}
if (quoted) opt.quoted = quoted
if (!type) options.asDocument = true
let mtype = '',
mimetype = type.mime,
convert
if (/webp/.test(type.mime) || (/image/.test(type.mime) && options.asSticker)) mtype = 'sticker'
else if (/image/.test(type.mime) || (/webp/.test(type.mime) && options.asImage)) mtype = 'image'
else if (/video/.test(type.mime)) mtype = 'video'
else if (/audio/.test(type.mime))(
convert = await toAudio(file, type.ext),
file = convert.data,
pathFile = convert.filename,
mtype = 'audio',
mimetype = 'audio/ogg; codecs=opus'
)
else mtype = 'document'
if (options.asDocument) mtype = 'document'

delete options.asSticker
delete options.asLocation
delete options.asVideo
delete options.asDocument
delete options.asImage

let message = {
...options,
caption,
ptt,
[mtype]: {
url: pathFile
},
mimetype,
fileName: filename || pathFile.split('/').pop()
}
let m
try {
 m = await aspir.sendMessage(jid, message, {
...opt,
...options
})
}
catch (e) {
m = null
}
finally {
if (!m) m = await aspir.sendMessage(jid, {
...message,
[mtype]: file
}, {
...opt,
...options
})
file = null
return m
}
}

aspir.sendFileUrl = async (jid, url, caption, quoted, options = {}) => {
let mime = ''
let res = await axios.head(url)
mime = res.headers['content-type']
if (mime.split("/")[1] === "gif") {
return aspir.sendMessage(jid, { video: await getBuffer(url), caption: caption, gifPlayback: true, ...options}, { quoted: quoted, ...options})
}
let type = mime.split("/")[0]+"Message"
if (mime === "application/pdf"){
return aspir.sendMessage(jid, { document: await getBuffer(url), mimetype: 'application/pdf', caption: caption, ...options}, { quoted: quoted, ...options })
}
if (mime.split("/")[0] === "image"){
return aspir.sendMessage(jid, { image: await getBuffer(url), caption: caption, ...options}, { quoted: quoted, ...options})
}
if (mime.split("/")[0] === "video"){
return aspir.sendMessage(jid, { video: await getBuffer(url), caption: caption, mimetype: 'video/mp4', ...options}, { quoted: quoted, ...options })
}
if (mime.split("/")[0] === "audio"){
return aspir.sendMessage(jid, { audio: await getBuffer(url), caption: caption, mimetype: 'audio/mpeg', ...options}, { quoted: quoted, ...options })
}
}

aspir.sendTextWithMentions = async (jid, text, quoted, options = {}) => aspir.sendMessage(jid, { text: text, mentions: [...text.matchAll(/@(\d{0,16})/g)].map(v => v[1] + '@s.whatsapp.net'), ...options }, { quoted })

aspir.getFile = async (PATH, returnAsFilename) => {
let res, filename
let data = Buffer.isBuffer(PATH) ? PATH : /^data:.*?\/.*?;base64,/i.test(PATH) ? Buffer.from(PATH.split`,`[1], 'base64') : /^https?:\/\//.test(PATH) ? await (res = await fetch(PATH)).buffer() : fs.existsSync(PATH) ? (filename = PATH, fs.readFileSync(PATH)) : typeof PATH === 'string' ? PATH : Buffer.alloc(0)
if (!Buffer.isBuffer(data)) throw new TypeError('Result is not a buffer')
let type = await FileType.fromBuffer(data) || {
mime: 'application/octet-stream',
ext: '.bin'
}
if (data && returnAsFilename && !filename)(filename = path.join(__dirname, './lib/' + new Date * 1 + '.' + type.ext), await fs.promises.writeFile(filename, data))
return {
res,
filename,
...type,
data
}}

aspir.sendImage = async (jid, path, caption = '', quoted = '', options) => {
let buffer = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await fetch(path)).buffer() : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
return await aspir.sendMessage(jid, { image: buffer, caption: caption, ...options }, { quoted })
}

aspir.downloadAndSaveMediaMessage = async (message, filename, attachExtension = true) => {
let quoted = message.msg ? message.msg : message
let mime = (message.msg || message).mimetype || ''
let messageType = message.mtype ? message.mtype.replace(/Message/gi, '') : mime.split('/')[0]
const stream = await downloadContentFromMessage(quoted, messageType)
let buffer = Buffer.from([])
for await(const chunk of stream) {
buffer = Buffer.concat([buffer, chunk])
}
let type = await FileType.fromBuffer(buffer)
let trueFileName = attachExtension ? ('./lib/' + filename + '.' + type.ext) : './lib/' + filename
await fs.writeFileSync(trueFileName, buffer)
return trueFileName
}

aspir.sendStickerFromUrl = async(from, PATH, quoted, options = {}) => {
let { writeExif } = await import('./general/sticker.js')
let types = await aspir.getFile(PATH, true)
let { filename, size, ext, mime, data } = types
let type = '', mimetype = mime, pathFile = filename
let media = { mimetype: mime, data }
pathFile = await writeExif(media, { packname: options.packname ? options.packname : global.author, author: options.author ? options.author : global.author, categories: options.categories ? options.categories : [] })
await fs.promises.unlink(filename)
await aspir.sendMessage(from, {sticker: {url: pathFile}}, {quoted})
return fs.promises.unlink(pathFile)
}

aspir.downloadMediaMessage = async (message) => {
let mime = (message.msg || message).mimetype || ''
let messageType = message.mtype ? message.mtype.replace(/Message/gi, '') : mime.split('/')[0]
const stream = await downloadContentFromMessage(message, messageType)
let buffer = Buffer.from([])
for await(const chunk of stream) {
buffer = Buffer.concat([buffer, chunk])
}
return buffer
} 
 
aspir.sendAudio = async (jid, path, quoted = '', ptt = false, options) => {
let buffer = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await fetch(path)).buffer() : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
return await aspir.sendMessage(jid, { audio: buffer, ptt: ptt, ...options }, { quoted })
}

aspir.sendVideo = async (jid, path, gif = false, caption = '', quoted = '', options) => {
let buffer = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await fetch(path)).buffer() : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
return await aspir.sendMessage(jid, { video: buffer, caption: caption, gifPlayback: gif, ...options }, { quoted })
}

aspir.sendImageAsSticker = async(jid, path, quoted, options = {}) => {
let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await getBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
let buffer
if (options && (options.packname || options.author)) {
buffer = await writeExifImg(buff, options)
} else {
buffer = await imageToWebp(buff)
}
await aspir.sendMessage(jid, { sticker: { url: buffer }, ...options }, { quoted })
return buffer
}

aspir.sendVideoAsSticker = async(jid, path, quoted, options = {}) => {
let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await getBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
let buffer
if (options && (options.packname || options.author)) {
buffer = await writeExifVid(buff, options)
} else {
buffer = await videoToWebp(buff)
}
await aspir.sendMessage(jid, { sticker: { url: buffer }, ...options }, { quoted })
return buffer
}

aspir.sendMedia = async (jid, path, fileName = '', caption = '', quoted = '', options = {}) => {
let types = await aspir.getFile(path, true)
let { mime, ext, res, data, filename } = types
if (res && res.status !== 200 || file.length <= 65536) {
try { throw { json: JSON.parse(file.toString()) } }
catch (e) { if (e.json) throw e.json }
}
let type = '', mimetype = mime, pathFile = filename
if (options.asDocument) type = 'document'
if (options.asSticker || /webp/.test(mime)) {
let media = { mimetype: mime, data }
pathFile = await writeExif(media, { packname: options.packname ? options.packname : global.packname, author: options.author ? options.author : global.author, categories: options.categories ? options.categories : [] })
await fs.promises.unlink(filename)
type = 'sticker'
mimetype = 'image/webp'
}
else if (/image/.test(mime)) type = 'image'
else if (/video/.test(mime)) type = 'video'
else if (/audio/.test(mime)) type = 'audio'
else type = 'document'
await aspir.sendMessage(jid, { [type]: { url: pathFile }, caption, mimetype, fileName, ...options }, { quoted, ...options })
return fs.promises.unlink(pathFile)
}

aspir.copyNForward = async (jid, message, forceForward = false, options = {}) => {
let vtype
if (options.readViewOnce) {
message.message = message.message && message.message.ephemeralMessage && message.message.ephemeralMessage.message ? message.message.ephemeralMessage.message : (message.message || undefined)
vtype = Object.keys(message.message.viewOnceMessage.message)[0]
delete(message.message && message.message.ignore ? message.message.ignore : (message.message || undefined))
delete message.message.viewOnceMessage.message[vtype].viewOnce
message.message = {
...message.message.viewOnceMessage.message
}}

let mtype = Object.keys(message.message)[0]
let content = await generateForwardMessageContent(message, forceForward)
let ctype = Object.keys(content)[0]
let context = {}
if (mtype != "conversation") context = message.message[mtype].contextInfo
content[ctype].contextInfo = {
...context,
...content[ctype].contextInfo
}
const waMessage = await generateWAMessageFromContent(jid, content, options ? {
...content[ctype],
...options,
...(options.contextInfo ? {
contextInfo: {
...content[ctype].contextInfo,
...options.contextInfo
}
} : {})
} : {})
await aspir.relayMessage(jid, waMessage.message, { messageId: waMessage.key.id })
return waMessage
}

aspir.imgToSticker = async(from, path, quoted, options = {}) => {
let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await fetchBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
let buffer
if (options && (options.packname || options.author)) {
buffer = await writeExifImg(buff, options)
} else {
buffer = await imageToWebp(buff)
}
await aspir.sendMessage(from, { sticker: { url: buffer }, ...options }, { quoted })
return buffer
}

aspir.vidToSticker = async(from, path, quoted, options = {}) => {
let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await fetchBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
let buffer
if (options && (options.packname || options.author)) {
buffer = await writeExifVid(buff, options)
} else {
buffer = await videoToWebp(buff)
}
await aspir.sendMessage(from, { sticker: { url: buffer }, ...options }, { quoted })
return buffer
}

aspir.sendText = (jid, text, quoted = '', options) => aspir.sendMessage(jid, { text: text, ...options }, { quoted, ...options })

aspir.cMod = (jid, copy, text = '', sender = aspir.user.id, options = {}) => {
//let copy = message.toJSON()
let mtype = Object.keys(copy.message)[0]
let isEphemeral = mtype === 'ephemeralMessage'
if (isEphemeral) {
mtype = Object.keys(copy.message.ephemeralMessage.message)[0]
}
let msg = isEphemeral ? copy.message.ephemeralMessage.message : copy.message
let content = msg[mtype]
if (typeof content === 'string') msg[mtype] = text || content
else if (content.caption) content.caption = text || content.caption
else if (content.text) content.text = text || content.text
if (typeof content !== 'string') msg[mtype] = {
...content,
...options
}
if (copy.key.participant) sender = copy.key.participant = sender || copy.key.participant
else if (copy.key.participant) sender = copy.key.participant = sender || copy.key.participant
if (copy.key.remoteJid.includes('@s.whatsapp.net')) sender = sender || copy.key.remoteJid
else if (copy.key.remoteJid.includes('@broadcast')) sender = sender || copy.key.remoteJid
copy.key.remoteJid = jid
copy.key.fromMe = sender === aspir.user.id

return proto.WebMessageInfo.fromObject(copy)
}

aspir.ev.on("connection.update", async (update) => {
const { connection, lastDisconnect } = update
if (connection === "close") {
let reason = lastDisconnect?.error?.output?.statusCode || lastDisconnect?.error?.statusCode
if (reason === DisconnectReason.badSession) {
console.log(`Session error, please delete the session and try again...`)
connectToWhatsApp()
} else if (reason === DisconnectReason.connectionClosed) {
console.log('Connection closed, reconnecting....')
connectToWhatsApp()
} else if (reason === DisconnectReason.connectionLost) {
console.log('Connection lost from the server, reconnecting...')
connectToWhatsApp()
} else if (reason === DisconnectReason.connectionReplaced) {
console.log('Session connected to another server, please reconnect...');
connectToWhatsApp()
} else if (reason === DisconnectReason.loggedOut) {
console.log(`Device logged out, please delete the session folder and scan again.`)
connectToWhatsApp()
} else if (reason === DisconnectReason.restartRequired) {
console.log('Restart required, restarting connection...')
connectToWhatsApp()
} else if (reason === DisconnectReason.timedOut) {
console.log('Connection timed out, reconnecting...')
connectToWhatsApp()
} else {
console.log(`Unknown DisconnectReason: ${reason}|${connection}`)
connectToWhatsApp()
}} else if (connection === "connecting") {
console.log('')
} else if (connection === "open") {
await sendReport(aspir)
console.log(chalk.green.bold(`
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   ✓  BOT BERHASIL TERKONEKSI KE WHATSAPP                      ║
║                                                               ║
║   Bot Name  : ${global.botname.padEnd(45)}   ║
║   Number    : ${(aspir.user?.id?.split(':')[0] || '-').padEnd(45)}   ║
║   Status    : ${chalk.greenBright('Online & Ready').padEnd(54)}    ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
`))
}})
return aspir
}

connectToWhatsApp()

process.on("uncaughtException", () => {
console.log('')
})