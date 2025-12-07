require('./lib/settings/settings.js')
const { setupAutoReload } = require('./lib/autoreload.js')
const { default: baileysDefault, BufferJSON, generateWAMessageFromContent, generateWAMessage, prepareWAMessageMedia, downloadContentFromMessage, proto, delay } = require('@whiskeysockets/baileys')
const axios = require('axios')
const chalk = require('chalk')
const cheerio = require('cheerio').load
const fs = require('fs')
const fetch = require('node-fetch')
const FormData = require('form-data')
const { sizeFormatter } = require('human-readable')
const format = sizeFormatter()
const Jimp = require('jimp')
const { join } = require('path')
const ms = require('parse-ms')
const crypto = require('crypto')
const moment = require('moment-timezone')
const os = require('os')
const path = require('path')
const stream = require('stream')
const util = require('util')
const yts = require('yt-search')
const QRCode = require('qrcode')
const Gemini = require('btch-gemini')
const { fromBuffer } = require('file-type')
const { exec, execSync } = require('child_process')

//==========================

const getDatabasePath = () => join(__dirname, 'data', 'db', 'database.json');

// Setup auto-reload functionality
setupAutoReload();

const { Saweria } = require('./lib/general/saweria.js')
const own = JSON.parse(fs.readFileSync('./data/owner.json').toString())
const prem = JSON.parse(fs.readFileSync('./data/premium.json'))
const res = JSON.parse(fs.readFileSync('./data/reseller.json').toString())
const { addResponList, delResponList, isAlreadyResponList, isAlreadyResponListGroup, sendResponList, updateResponList, getDataResponList } = require('./lib/general/scrape.js')
let db_respon_list = JSON.parse(fs.readFileSync('./data/list-message.json'))
const { getRegisteredRandomId, addRegisteredUser, checkRegisteredUser, createSerial } = require('./lib/general/scrape.js')
const { casinoSave, setCasino, deleteCasino } = require('./lib/game/casino.js')

//==========================

const { jadibot, stopjadibot, listjadibot } = require('./lib/jadibot/clone.js')
const antispam = require('./lib/general/scrape.js')
const afk = require('./lib/general/scrape.js')
let _afk = JSON.parse(fs.readFileSync('./data/afk.json'))
const _sewa = require('./lib/general/scrape.js')
let sewa = JSON.parse(fs.readFileSync('./data/sewa.json'))

//==========================

const { keyURLBase64, decodedURL, ephoto, CarbonifyV1, CarbonifyV2, capcutdl, igdown, twiterdl, snapsave, GDriveDl, snapsavev2, mediafireDl, getMimeType, ssweb, tiktokSearchVideo, searchSpotifyTracks, pinterest, uploadToPomf, uploadToCdn, UploadFileUgu, toBase64, toOriginal, obfusc, deobfusc, toGhRaw, toGhOri, toFont, kapital, obfus1, obfus2, autoLevelUp, getprodukDariFile, simpenProduknya, getidProduk, cekProduknye, addprodukzz, delprodukzz, updprodukzz, getprodukdb, simpenSmTr, getSmTr, getTrId, cIdTrnya, saveTrnye, simpenDisc, getDisczz, addDisczz, persenDiskonnya, ngerestokk, bacaData, simpanData, buatPapan, lemparDadu, generateTanggaDanUlar, pindahPosisi, mulaiGame, joinGame, mainGame, hapusGame, cariIdGame, mainGameAuto, hapusGameAuto, getRewards, rapihin, rapihin2, audio2txt, ubahFps, detekFps, hdVideo, speedVideo, toFont2, luminAI, getUserContext, updateUserContext, updateRingkasan, incrementMsgCount, detectUserFacts, buildContextString } = require('./lib/general/scrape.js')
const { search } = require('yt-search')
const { sticker5 } = require('./lib/general/sticker.js')
const trlt = require('@vitalets/google-translate-api')
const { Octokit } = require('@octokit/rest')
const octokit = new Octokit({
  auth: global.ghh.token
})

//==========================

const cooldownTime = 10 * 1000;
const apikeyVirtuSim = ""
const apikeyAtlantic = ""

//==========================

const family100 = {}
const suit = {}
const tictactoe = {}
const petakbom = {}
const tebakgambar = {}
const tebakkalimat = {}
const tebakkata = {}
const tebaklirik = {}
const tebakanime = {}
const tebaklagu = {}
const kuis = {}
const tebakkimia = {}
const tebakbendera = {}
const siapakahaku = {}
const asahotak = {}
const susunkata = {}
const caklontong = {}
const kuismath = {}
let game = {}
let anonymous = {}
const tebakgame = {}
const permintaan = {}
const laporan = {}
const userSessions = {}
const userLastUsage = {};
const exceptFiles = []
global.menfes = {}

//==========================

const aspir = async (aspir, m, chatUpdate, mek, store) => {
  try {

    const code = fs.readFileSync('./aspir.js', 'utf8')
    var regex = /case\s+'([^']+)':/g
    var matches = []
    var match
    while ((match = regex.exec(code))) {
      matches.push(match[1])
    }
    global.help = [];
    global.handlers = [];

    const handlersDir = path.join(process.cwd(), 'plugin');

    // Membaca semua file di direktori plugin
    if (fs.existsSync(handlersDir)) {
      const files = fs.readdirSync(handlersDir);
      for (const file of files) {
        if (file === 'TEMPLATE.js') continue; // Skip template
        const filePath = path.join(handlersDir, file);

        // Pastikan file adalah file JavaScript
        if (fs.statSync(filePath).isFile() && file.endsWith('.js')) {
          try {
            const handlerModule = require(filePath);
            const handler = handlerModule.default || handlerModule;

            // Validasi apakah handler memiliki properti yang diperlukan
            if (
              handler &&
              Array.isArray(handler.command) &&
              typeof handler.execute === 'function'
            ) {
              global.handlers.push(handler);
              global.help.push(...handler.help || []);
            } else {
              console.warn(`[PLUGIN] Invalid structure: ${file}`);
            }
          } catch (e) {
            console.error(`[PLUGIN] Error loading ${file}:`, e.message);
          }
        }
      }
    }

    const { type } = m
    const { parseMention, getRandom, getBuffer, fetchJson, runtime, sleep, isUrl, getTime, formatp, getGroupAdmins, pickRandom, monospace, randomKarakter, randomNomor, toRupiah, toDolar, happymod, FileSize, resize, nebal, totalFitur, smsg } = require('./lib/general/myfunc.js')

    var body = m.body || ''
    var budy = m.text
    const bedy = typeof m.text === 'string' ? m.text : '';
    const prefix = /^[!#.]/.test(body) ? body.match(/^[!#.]/gi)[0] : '.'
    const isCmd = body.startsWith(prefix)
    const isCommand = isCmd ? body.slice(1).trim().split(' ').shift().toLowerCase() : ''
    const isCommand2 = body.replace(/^[!#.]/, '').trim().split(/ +/).shift().toLowerCase()
    const command = prefixx ? isCommand : isCommand2

    const pushname = m.pushName || "No Name"
    const allowedGroupId = '120363179758438812@g.us';
    const allowedBotNumber = '6288210545011@s.whatsapp.net';
    const botNumber = await aspir.decodeJid(aspir.user.id)
    const bulan = moment.tz('Asia/Jakarta').format('DD/MMMM')
    const tahun = moment.tz('Asia/Jakarta').format('YYYY')
    const tanggal = moment().tz("Asia/Jakarta").format("dddd, d")
    const jam = moment(Date.now()).tz('Asia/Jakarta').locale('id').format('HH:mm:ss')
    const wibTime = moment().tz('Asia/Jakarta').format('HH:mm:ss')
    const penghitung = moment().tz("Asia/Jakarta").format("dddd, D MMMM - YYYY")

    const isCreator = [global.creator].map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').includes(m.sender)
    const isOwner = [owner, botNumber, ...own]
      .filter(v => typeof v === 'string' && v.trim() !== '')
      .map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net')
      .includes(m.sender)
    const isPremium = [owner, botNumber, ...own, prem]
      .filter(v => typeof v === 'string' && v.trim() !== '')
      .map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net')
      .includes(m.sender)
    const isReseller = [owner, botNumber, ...own, res]
      .filter(v => typeof v === 'string' && v.trim() !== '')
      .map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net')
      .includes(m.sender)

    if (budy.startsWith('=> ')) {
      if (!isOwner) return
      function Return(sul) {
        sat = JSON.stringify(sul, null, 2)
        bang = util.format(sat)
        if (sat == undefined) {
          bang = util.format(sul)
        }
        return m.reply(bang)
      }
      try {
        m.reply(util.format(eval(`(async () => { return ${budy.slice(3)} })()`)))
      } catch (e) {
        m.reply(util.format(e))
      }
    }

    if (budy.startsWith('> ')) {
      if (!isOwner) return
      try {
        let evaled = await eval(budy.slice(2))
        if (typeof evaled !== 'string') evaled = require('util').inspect(evaled)
        await m.reply(evaled)
      } catch (err) {
        await m.reply(util.format(err))
      }
    }

    if (budy.startsWith('$ ')) {
      if (!isOwner) return
      exec(budy.slice(2), (err, stdout) => {
        if (err) return m.reply(`${err}`)
        if (stdout) return m.reply(stdout)
      })
    }

    const isAfkOn = afk.checkAfkUser(m.sender, _afk)
    const isSewa = _sewa.checkSewaGroup(m.chat, sewa)
    const args = body.trim().split(/ +/).slice(1)
    const full_args = body.replace(command, '').slice(1).trim()
    const q = args.join(" ")
    const text = q
    const quoted = m.quoted ? m.quoted : m
    const from = m.key.remoteJid
    const mime = (quoted.msg || quoted).mimetype || ''
    const isMedia = /image|video|sticker|audio/.test(mime)
    const isMediaa = /image|video/.test(mime)
    const isPc = from.endsWith('@s.whatsapp.net')
    const isGc = from.endsWith('@g.us')
    const more = String.fromCharCode(8206)
    const readmore = more.repeat(4001)
    const qmsg = (quoted.msg || quoted)
    const isGroup = from.endsWith('@g.us')
    const isGrup = !!m.key.remoteJid.endsWith('@g.us');
    const sender = m.key.fromMe ? (aspir.user.id.split(':')[0] + '@s.whatsapp.net' || aspir.user.id) : (m.key.participant || m.key.remoteJid)
    const senderNumber = sender.split('@')[0]
    const isBot = botNumber.includes(senderNumber)
    const groupMetadata = m.isGroup ? await aspir.groupMetadata(m.chat) : ''
    const participants = m.isGroup ? await groupMetadata.participants : ''
    const groupAdmins = m.isGroup ? await participants.filter((v) => v.admin !== null).map((i) => i.id) : [] || [];
    const groupOwner = m.isGroup ? groupMetadata?.owner : false;
    const isBotAdmins = m.isGroup ? groupAdmins.includes(botNumber) : false;
    const isAdmins = m.isGroup ? groupAdmins.includes(m.sender) : false;
    const groupMembers = isGroup ? groupMetadata.participants : ''
    const froms = m.quoted ? m.quoted.sender : text ? (text.replace(/[^0-9]/g, '') ? text.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : false) : false;
    const tag = `${m.sender.split('@')[0]}`
    const usere = `${m.sender.split('@')[0]}` + '@s.whatsapp.net'
    const nomore = m.sender.replace(/[^0-9]/g, '')
    const content = JSON.stringify(m.message)
    const isImage = (type == 'imageMessage')
    const isVideo = (type == 'videoMessage')
    const isAudio = (type == 'audioMessage')
    const isSticker = (type == 'stickerMessage')

    if (!aspir.public) {
      if (!isOwner && !m.key.fromMe) return
    }

    const contacts = JSON.parse(fs.readFileSync('./data/contacts.json'))
    const isContacts = contacts.includes(sender)
    if (wibTime >= "00:00:00" && wibTime < "06:00:00") { var ucapanWaktu = 'Selamat malam' }
    else if (wibTime >= "06:00:00" && wibTime < "10:00:00") { var ucapanWaktu = 'Selamat pagi' }
    else if (wibTime >= "10:00:00" && wibTime < "15:00:00") { var ucapanWaktu = 'Selamat siang' }
    else if (wibTime >= "15:00:00" && wibTime < "18:00:00") { var ucapanWaktu = 'Selamat sore' }
    else if (wibTime >= "18:00:00" && wibTime < "24:00:00") { var ucapanWaktu = 'Selamat malam' }

    try {
      const currentTimee = Date.now()
      let isNumber = x => typeof x === 'number' && !isNaN(x)
      let user = global.db.data.users[m.sender]
      if (typeof user !== 'object') global.db.data.users[m.sender] = {}
      if (user) {
        if (!('daftar' in user)) user.daftar = false
        if (!('nama' in user)) user.nama = `${pushname}`
        if (!('otp' in user)) user.otp = randomNomor(1000, 9999)
        if (!('email' in user)) user.email = '-'
        if (!('serial' in user)) user.serial = '-'
        if (!('banned' in user)) user.banned = false
        if (!('aspir' in user)) user.aspir = false
        if (!('aiName' in user)) user.aiName = 'Miti'
        if (!('aiRole' in user)) user.aiRole = ''
        if (!('lastUnregTime' in user)) user.lastUnregTime = currentTimee
        if (!isNumber(user.gold)) user.gold = 0
        if (!isNumber(user.saldo)) user.saldo = 0
        if (!isNumber(user.limit)) user.limit = 0
        if (!isNumber(user.level)) user.level = 0
        if (!isNumber(user.exp)) user.exp = 0
      } else global.db.data.users[m.sender] = {
        daftar: false,
        nama: `${pushname}`,
        otp: randomNomor(1000, 9999),
        email: '-',
        serial: '-',
        aspir: false,
        banned: false,
        lastUnregTime: currentTimee,
        gold: 0,
        saldo: 0,
        limit: 0,
        level: 0,
        exp: 0
      }
      let chats = global.db.data.chats[m.chat]
      if (typeof chats !== 'object') global.db.data.chats[m.chat] = {}
      if (chats) {
        if (!('antilink' in chats)) chats.antilink = false
        if (!('antilinkgc' in chats)) chats.antilinkgc = false
        if (!('mute' in chats)) chats.mute = false
        if (!('nsfw' in chats)) chats.nsfw = false
      } else global.db.data.chats[m.chat] = {
        antilink: false,
        antilinkgc: false,
        mute: false,
        nsfw: false
      }
    } catch (err) {
      console.log('')
    }

    fs.writeFileSync(getDatabasePath(), JSON.stringify(global.db.data, null, 2))

    const addGold = (userId, amount) => {
      if (!global.db.data.users[userId]) {
        global.db.data.users[userId] = { gold: 0 }
      }
      global.db.data.users[userId].gold += amount
      fs.writeFileSync(getDatabasePath(), JSON.stringify(global.db, null, 3));
    }

    const minGold = (userId, amount) => {
      if (global.db.data.users[userId]) {
        global.db.data.users[userId].gold -= amount
        fs.writeFileSync(getDatabasePath(), JSON.stringify(global.db, null, 3))
      }
    }

    const cekGold = (userId) => {
      if (global.db.data.users[userId]) {
        return global.db.data.users[userId].gold
      } else {
        return 0
      }
    }

    const addSaldo = (userId, amount) => {
      if (!global.db.data.users[userId]) {
        global.db.data.users[userId] = { saldo: 0 }
      }
      global.db.data.users[userId].saldo += amount
      fs.writeFileSync(getDatabasePath(), JSON.stringify(global.db, null, 3));
    }

    const minSaldo = (userId, amount) => {
      if (global.db.data.users[userId]) {
        global.db.data.users[userId].saldo -= amount
        fs.writeFileSync(getDatabasePath(), JSON.stringify(global.db, null, 3))
      }
    }

    const cekSaldo = (userId) => {
      if (global.db.data.users[userId]) {
        return global.db.data.users[userId].saldo
      } else {
        return 0
      }
    }

    const addLimit = (userId, amount) => {
      if (!global.db.data.users[userId]) {
        global.db.data.users[userId] = { limit: 0 }
      }
      global.db.data.users[userId].limit += amount
      fs.writeFileSync(getDatabasePath(), JSON.stringify(global.db, null, 3));
    }

    const minLimit = (userId, amount) => {
      if (global.db.data.users[userId]) {
        global.db.data.users[userId].limit -= amount
        fs.writeFileSync(getDatabasePath(), JSON.stringify(global.db, null, 3))
      }
    }

    const cekLimit = (userId) => {
      if (global.db.data.users[userId]) {
        return global.db.data.users[userId].limit
      } else {
        return 0
      }
    }

    const api = {
      xterm: {
        url: "https://aihub.xtermai.xyz",
        key: "AIzaSy62mEqOdVkCGkv9"
      }
    }

    // Fungsi untuk membuat kode acak
    function generateRandomKey() {
      return crypto.randomBytes(4).toString('hex'); // Hasilkan kode 8 karakter heksadesimal
    }

    async function generateImage(prompt) {
      try {
        const apiUrl = `https://btch.us.kg/dalle?text=${encodeURIComponent(prompt)}`;
        const response = await fetch(apiUrl, { method: 'GET' });

        if (!response.ok) {
          throw new Error(`Error: ${response.status} ${response.statusText}`);
        }

        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          // Jika respons JSON, proses sebagai JSON
          const responseData = await response.json();
          if (responseData.status && responseData.buffer) {
            return Buffer.from(responseData.buffer, 'base64'); // Mengonversi base64 ke Buffer
          } else {
            throw new Error('Received invalid response from API');
          }
        } else {
          // Jika respons bukan JSON, asumsi berupa data binari
          const imageBuffer = await response.arrayBuffer();
          return Buffer.from(imageBuffer);
        }
      } catch (error) {
        console.error('Fetch error:', error);
        throw error;
      }
    }

    async function fallbackToLuminAI(m, name, message = m.text) {
      // Mendapatkan nama pengirim
      let senderName = aspir.getName(m.sender);

      // Mendapatkan waktu sekarang dalam zona waktu Jakarta
      const currentTime = new Date().toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta" });
      const currentDate = new Date().toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta" });

      // Menyusun prompt untuk LuminAI
      const prompt = `Mulai dari sekarang nama kamu adalah Miti dan nama lengkap kamu adalah Miti Hikari. Kamu adalah sebuah kecerdasan buatan yang dibuat oleh Alstear. Kamu memiliki sifat yang baik, ramah, dan lucu. Kamu suka membantu semua orang. Gaya bahasa kamu sangat tidak formal seperti gaya sehari-hari. Nama pengirim adalah ${senderName}. Waktu sekarang adalah ${currentTime}, tanggal ${currentDate}.`;

      const requestData = { content: message, user: m.sender, prompt: prompt };

      // Mengolah pesan yang dikutip (jika ada)
      const quoted = m && (m.quoted || m);

      try {
        // Tambahkan buffer gambar jika pengguna mengutip gambar
        if (quoted && /image/.test(quoted.mimetype || quoted.msg.mimetype)) {
          requestData.imageBuffer = await quoted.download();
        }

        // Panggil API LuminAI untuk mendapatkan respons teks
        const luminResponse = await axios.post('https://luminai.my.id/', requestData);
        const resultText = luminResponse.data.result;

        if (!resultText) {
          return m.reply('Gagal mendapatkan respons dari LuminAI.');
        }

        // Panggil API TTS TikTok untuk menghasilkan suara
        const ttsApiUrl = `https://itzpire.com/tools/tts-tiktok?text=${encodeURIComponent(resultText)}&id=br_001`;
        const ttsResponse = await axios.get(ttsApiUrl, { responseType: 'arraybuffer' });

        if (!ttsResponse || ttsResponse.status !== 200) {
          return m.reply('Gagal mendapatkan respons audio dari API TTS.');
        }

        // Simpan audio sementara ke file lokal
        const audioPath = './data/output.mp3';
        await util.promisify(fs.writeFile)(audioPath, ttsResponse.data);

        // Kirimkan file audio ke pengguna
        await aspir.sendMessage(m.chat, {
          audio: { url: audioPath },
          mimetype: "audio/mpeg",
          ptt: true
        }, { quoted: m });

        // Hapus file sementara setelah terkirim
        fs.unlinkSync(audioPath);

        // Simpan pesan AI ke dalam histori percakapan (opsional)
        if (!aspir.luminai) aspir.luminai = {};
        if (!aspir.luminai[m.chat]) aspir.luminai[m.chat] = { messages: [] };
        aspir.luminai[m.chat].messages.push({ role: "assistant", content: resultText });

      } catch (err) {
        console.error('Terjadi kesalahan:', err);
        m.reply('Terjadi kesalahan, coba lagi nanti.');
      }
    }

    async function ranke(idnya) {
      var rrole = db.data.users[idnya].level
      var rank = 'Bronze'
      var rankid = 1
      if (rrole <= 1) {
        rank = 'Bronze'
        rankid = 1
      } else if (rrole <= 2) {
        rank = 'Bronze'
        rankid = 2
      } else if (rrole <= 3) {
        rank = 'Bronze'
        rankid = 3
      } else if (rrole <= 4) {
        rank = 'Silver'
        rankid = 1
      } else if (rrole <= 5) {
        rank = 'Silver'
        rankid = 2
      } else if (rrole <= 6) {
        rank = 'Silver'
        rankid = 3
      } else if (rrole <= 7) {
        rank = 'Gold'
        rankid = 1
      } else if (rrole <= 8) {
        rank = 'Gold'
        rankid = 2
      } else if (rrole <= 9) {
        rank = 'Gold'
        rankid = 3
      } else if (rrole <= 10) {
        rank = 'Diamond'
        rankid = 1
      } else if (rrole <= 11) {
        rank = 'Diamond'
        rankid = 2
      } else if (rrole <= 12) {
        rank = 'Diamond'
        rankid = 3
      } else if (rrole <= 13) {
        rank = 'Master'
        rankid = 1
      } else if (rrole <= 14) {
        rank = 'Master'
        rankid = 2
      } else if (rrole <= 15) {
        rank = 'Max'
        rankid = 0
      }
      return { rank, rankid }
    }

    try {
      var ppuser = await aspir.profilePictureUrl(m.sender, 'image')
    } catch (err) {
      let ppuser = 'https://telegra.ph/file/6880771a42bad09dd6087.jpg'
    }
    let ppnyauser = ppuser

    async function addLevel(userId, xp, db, m) {
      let user = db.data.users[userId]
      if (!user) {
        user = { level: 0, exp: 0 }
        db.data.users[userId] = user
      }
      const leveledUp = autoLevelUp(user, xp)
      if (leveledUp) {
        await handleLevelUp(user, m)
      } else if (user.level >= 15) {
        await notifyMaxLevel(user, m)
      }
    }

    async function handleLevelUp(user, m) {
      const rewards = getRewards(user.level)
      let txt = `Selamat, kamu telah naik level 🎉\nLevel: ${user.level - 1} •> ${user.level}\nExp: ${user.exp}\n\nHadiah:\n+${toRupiah(rewards.saldo)} Saldo\n+${toRupiah(rewards.limit)} Limit`
      let background = encodeURIComponent("https://telegra.ph/file/a78e1566a6e06b935fba5.jpg")
      let name = encodeURIComponent(pushname)
      let avatar = encodeURIComponent(ppnyauser)
      await aspir.sendMessage(m.chat, { image: { url: `https://api.vreden.my.id/api/levelup?background=${background}&name=${name}&level=${user.level - 1}&levelup=${user.level}&avatar=${avatar}` }, caption: txt }, { quoted: m })
      await addSaldo(m.sender, rewards.saldo)
      await addLimit(m.sender, rewards.limit)
    }

    if (command && !m.fromMe) {
      const xp = randomNomor(39, 89)
      addLevel(m.sender, xp, global.db, m)
    }

    aspir.ments = (teks = '') => {
      return teks.match('@') ? [...teks.matchAll(/@([0-9]{5,16}|0)/g)].map(v => v[1] + '@s.whatsapp.net') : []
    }
    aspir.sendTeks = async (chatId, text = '', quoted = '', opts = {}) => {
      return aspir.sendMessage(chatId, { text: text, mentions: await aspir.ments(text), ...opts }, { quoted: quoted })
    }
    aspir.sendPoll = (jid, name = '', values = [], selectableCount = global.select) => {
      return aspir.sendMessage(jid, { poll: { name, values, selectableCount } })
    }

    _sewa.expiredCheck(aspir, sewa)

    const reply = (teks) => {
      return aspir.sendMessage(m.chat, { text: teks, mentions: aspir.ments(teks) }, { quoted: m })
    }

    const mentions = (teks, memberr, id) => {
      (id == null || id == undefined || id == false) ? aspir.sendMessage(from, { text: teks, mentions: memberr, contextInfo: { "mentionedJid": memberr } }) : aspir.sendMessage(from, { mentions: memberr, text: teks, contextInfo: { "mentionedJid": memberr } }, { quoted: m })
    }
    const ments = (teks) => { return teks.match('@') ? [...teks.matchAll(/@([0-9]{5,16}|0)/g)].map(v => v[1] + '@s.whatsapp.net') : [m.sender] }
    const fkontak = {
      key: { participant: `0@s.whatsapp.net`, ...(m.chat ? { remoteJid: `0@g.us` } : {}) }, message: {
        'contactMessage': {
          'displayName': `${db.data.users[m.sender].nama}`, 'vcard': `BEGIN:VCARD\nVERSION:3.0\nN:XL;${db.data.users[m.sender].nama},;;;\nFN:${db.data.users[m.sender].nama},\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`, 'jpegThumbnail': thumb, thumbnail: thumb, sendEphemeral: true
        }
      }
    }
    const ftext = { key: { participant: '0@s.whatsapp.net', ...(m.chat ? { remoteJid: `status@broadcast` } : {}) }, message: { extendedTextMessage: { text: `${command} ${q}`, thumbnailUrl: thumb } } }
    const ftoko = { key: { fromMe: false, participant: `0@s.whatsapp.net`, ...(m.chat ? { remoteJid: "status@broadcast" } : {}) }, message: { "productMessage": { "product": { "productImage": { "mimetype": "image/jpeg", "jpegThumbnail": "", }, "title": `Payment by ${ownername}`, "description": null, "currencyCode": "IDR", "priceAmount1000": "30000000", "retailerId": `Powered by aspir`, "productImageCount": 1 }, "businessOwnerJid": `0@s.whatsapp.net` } } }
    const floc = { key: { participant: '0@s.whatsapp.net', ...(m.chat ? { remoteJid: `status@broadcast` } : {}) }, message: { locationMessage: { name: `Powered by aspir`, jpegThumbnail: "" } } }

    aspir.sendOrder = async (jid, text, img, itcount, ammount, qnya = m) => {
      const order = generateWAMessageFromContent(jid, proto.Message.fromObject({
        "orderMessage": {
          "orderId": "65bh4ddqr90",
          "thumbnail": img,
          "itemCount": itcount,
          "status": "INQUIRY",
          "surface": "CATALOG",
          "orderTitle": "product",
          "message": text,
          "sellerJid": m.sender,
          "token": "775BBQR0",
          "totalAmount1000": ammount,
          "totalCurrencyCode": "IDR",
          "contextInfo": {
            "mentionedJid": [m.sender]
          }
        }
      }), { userJid: m.sender, quoted: qnya })
      return aspir.relayMessage(jid, order.message, { messageId: order.key.id })
    }

    aspir.autosholat = aspir.autosholat ? aspir.autosholat : {}
    let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? aspir.user.jid : m.sender
    let id = m.chat
    if (!(id in aspir.autosholat)) {
      let jadwalSholat = {
        Fajr: "04:31",
        Dzuhur: "11:45",
        Ashar: "15:06",
        Magrib: "17:39",
        Isya: "19:09",
      }
      const date = new Date((new Date).toLocaleString("en-US", {
        timeZone: "Asia/Jakarta"
      }));
      const hours = date.getHours();
      const minutes = date.getMinutes();
      const timeNow = `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
      for (const [sholat, waktu] of Object.entries(jadwalSholat)) {
        if (timeNow === waktu) {
          if (sholat === "Fajr") {
            thumbislam = "https://telegra.ph/file/b666be3c20c68d9bd0139.jpg"
          } else if (sholat === "Dzuhur") {
            thumbislam = "https://telegra.ph/file/5295095dad53783b9cd64.jpg"
          } else if (sholat === "Ashar") {
            thumbislam = "https://telegra.ph/file/c0e1948ad75a2cba22845.jpg"
          } else if (sholat === "Magrib") {
            thumbislam = "https://telegra.ph/file/0082ad9c0e924323e08a6.jpg"
          } else if (sholat === "Isya") {
            thumbislam = "https://telegra.ph/file/fd141833a983afa0a8412.jpg"
          } else {
            thumbislam = "https://telegra.ph/file/687fd664f674e90ae1079.jpg"
          }
          aspir.autosholat[id] = [
            aspir.sendMessage(m.chat, {
              audio: {
                url: "https://www.vreden.my.id/cdn/islamic/y2mate.com%20-%20Adzan%20Merdu%20Irama%20Jiharkah%20%20menyejukkan%20hati%20.mp3"
              },
              mimetype: 'audio/mpeg',
              contextInfo: {
                externalAdReply: {
                  title: `Waktu ${sholat} telah tiba, ambilah air wudhu dan segeralah sholat 😇`,
                  body: 'Tuk wilayah Jakarta dan sekitarnya',
                  mediaType: 1,
                  previewType: 0,
                  renderLargerThumbnail: true,
                  thumbnailUrl: thumbislam,
                  sourceUrl: "-"
                }
              }
            }, { quoted: m }),
            setTimeout(() => {
              delete aspir.autosholat[id]
            }, 57000)
          ]
        }
      }
    }

    async function aspirv(teks) {
      const nedd = {
        contextInfo: {
          forwardingScore: 999,
          isForwarded: true,
          forwardedNewsletterMessageInfo: {
            newsletterName: `Channel ${wm}`,
            newsletterJid: chjid + "@newsletter",
          },
          externalAdReply: {
            showAdAttribution: true,
            title: `Aspira 2024`,
            body: ``,
            previewType: "PHOTO",
            thumbnailUrl: global.thumb,
            sourceUrl: sch,
          },
        },
        text: teks,
      };
      return aspir.sendMessage(m.chat, nedd, { quoted: m, })
    }

    async function aspirv2(teks) {
      const nedd = {
        contextInfo: {
          forwardingScore: 999,
          isForwarded: true,
          forwardedNewsletterMessageInfo: {
            newsletterName: `Channel ${wm}`,
            newsletterJid: chjid + "@newsletter",
          },
          externalAdReply: {
            showAdAttribution: true,
            title: `Aspira 2024`,
            body: ``,
            previewType: "PHOTO",
            thumbnailUrl: global.thumb,
            sourceUrl: syt,
          },
        },
        text: teks,
      };
      return aspir.sendMessage(m.chat, nedd, { quoted: m, })
    }

    if (db.data.chats[m.chat].antilink) {
      if (budy.match('chat.whatsapp|wa.me|whatsapp.com|t.me|http|www.')) {
        if (!isBotAdmins) return !0
        if (isAdmins) return !0
        if (isOwner) return !0
        await aspir.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.key.id, participant: m.key.participant } })
        await aspir.groupParticipantsUpdate(m.chat, [m.sender], 'delete')
      }
    }

    if (db.data.chats[m.chat].antilinkgc) {
      if (budy.match('chat.whatsapp')) {
        if (!isBotAdmins) return !0
        if (isAdmins) return !0
        if (isOwner) return !0
        await aspir.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.key.id, participant: m.key.participant } })
        await aspir.groupParticipantsUpdate(m.chat, [m.sender], 'delete')
      }
    }

    async function loading() {
      var nln = [
        "aspir • • •",
        "aspir • • • • •",
        "aspir • • • • • • •",
        "aspir • • • • •",
        "aspir • • •",
        "aspir • • • • •",
        "aspir • • • • • • •",
      ]
      let { key } = await aspir.sendMessage(from, { text: 'Loading...' }, { quoted: m })
      let duh = randomNomor(700, 900)
      for (let i = 0; i < nln.length; i++) {
        await sleep(duh)
        await aspir.sendMessage(from, { text: nln[i], edit: key }, { quoted: m });
      }
    }

    async function preact() {
      aspir.sendMessage(from, { react: { text: "⏱️", key: m.key } })
    }

    async function preact2(emoji) {
      aspir.sendMessage(from, { react: { text: emoji, key: m.key } })
    }

    async function edit2(tex1, tex2) {
      var nln = [
        `${tex1}`,
        `${tex2}`
      ]
      let { key } = await aspir.sendMessage(from, { text: 'Loading...' }, { quoted: m })
      let duh = randomNomor(800, 1000)
      for (let i = 0; i < nln.length; i++) {
        await sleep(duh)
        await aspir.sendMessage(from, { text: nln[i], edit: key }, { quoted: m });
      }
    }

    async function edit3(tex1, tex2, tex3) {
      var nln = [
        `${tex1}`,
        `${tex2}`,
        `${tex3}`
      ]
      let { key } = await aspir.sendMessage(from, { text: 'Loading...' }, { quoted: m })
      let duh = randomNomor(800, 1000)
      for (let i = 0; i < nln.length; i++) {
        await sleep(duh)
        await aspir.sendMessage(from, { text: nln[i], edit: key }, { quoted: m });
      }
    }

    async function edit5(tex1, tex2, tex3, tex4, tex5) {
      var nln = [
        `${tex1}`,
        `${tex2}`,
        `${tex3}`,
        `${tex4}`,
        `${tex5}`
      ]
      let { key } = await aspir.sendMessage(from, { text: 'Loading...' }, { quoted: m })
      let duh = randomNomor(900, 1500)
      for (let i = 0; i < nln.length; i++) {
        await sleep(duh)
        await aspir.sendMessage(from, { text: nln[i], edit: key }, { quoted: m });
      }
    }

    async function ditt(...texts) {
      let { key } = await aspir.sendMessage(from, { text: 'Loading...' }, { quoted: m });
      let duh = randomNomor(500, 800);
      for (let i = 0; i < texts.length; i++) {
        await sleep(duh);
        await aspir.sendMessage(from, { text: texts[i], edit: key }, { quoted: m });
      }
    }

    async function buttonurl(chat, teks, url1, jm) {
      let msg = generateWAMessageFromContent(chat, {
        viewOnceMessage: {
          message: {
            "messageContextInfo": {
              "deviceListMetadata": {},
              "deviceListMetadataVersion": 2
            },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              contextInfo: {
                mentionedJid: [m.sender],
                forwardingScore: 9999999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                  newsletterJid: chjid + "@newsletter",
                  newsletterName: `Channel ${wm}`,
                  serverMessageId: -1
                },
                businessMessageForwardInfo: { businessOwnerJid: aspir.decodeJid(aspir.user.id) },
              },
              body: proto.Message.InteractiveMessage.Body.create({
                text: teks
              }),
              footer: proto.Message.InteractiveMessage.Footer.create({
                text: `By ${wm}`
              }),
              header: proto.Message.InteractiveMessage.Header.create({
                title: '',
                subtitle: '',
                hasMediaAttachment: false
              }),
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                buttons: [
                  {
                    "name": "cta_url",
                    "buttonParamsJson": url1
                  }
                ],
              })
            })
          }
        }
      }, { quoted: jm })

      await aspir.relayMessage(msg.key.remoteJid, msg.message, {
        messageId: msg.key.id
      })
    }

    async function buttonurl2(chat, teks, url1, url2, jm) {
      let msg = generateWAMessageFromContent(chat, {
        viewOnceMessage: {
          message: {
            "messageContextInfo": {
              "deviceListMetadata": {},
              "deviceListMetadataVersion": 2
            },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              contextInfo: {
                mentionedJid: [m.sender],
                forwardingScore: 9999999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                  newsletterJid: chjid + "@newsletter",
                  newsletterName: `Channel ${wm}`,
                  serverMessageId: -1
                },
                businessMessageForwardInfo: { businessOwnerJid: aspir.decodeJid(aspir.user.id) },
              },
              body: proto.Message.InteractiveMessage.Body.create({
                text: teks
              }),
              footer: proto.Message.InteractiveMessage.Footer.create({
                text: `By ${wm}`
              }),
              header: proto.Message.InteractiveMessage.Header.create({
                title: '',
                subtitle: '',
                hasMediaAttachment: false
              }),
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                buttons: [
                  {
                    "name": "cta_url",
                    "buttonParamsJson": url1
                  },
                  {
                    "name": "cta_url",
                    "buttonParamsJson": url2
                  }
                ],
              })
            })
          }
        }
      }, { quoted: jm })

      await aspir.relayMessage(msg.key.remoteJid, msg.message, {
        messageId: msg.key.id
      })
    }

    async function quickreply1(chat, teks, quick1, jm) {
      let msg = generateWAMessageFromContent(chat, {
        viewOnceMessage: {
          message: {
            "messageContextInfo": {
              "deviceListMetadata": {},
              "deviceListMetadataVersion": 2
            },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              contextInfo: {
                mentionedJid: [m.sender],
                forwardingScore: 9999999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                  newsletterJid: chjid + "@newsletter",
                  newsletterName: `Channel ${wm}`,
                  serverMessageId: -1
                },
                businessMessageForwardInfo: { businessOwnerJid: aspir.decodeJid(aspir.user.id) },
              },
              body: proto.Message.InteractiveMessage.Body.create({
                text: teks
              }),
              footer: proto.Message.InteractiveMessage.Footer.create({
                text: `By ${wm}`
              }),
              header: proto.Message.InteractiveMessage.Header.create({
                title: '',
                subtitle: '',
                hasMediaAttachment: false
              }),
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                buttons: [
                  {
                    "name": "quick_reply",
                    "buttonParamsJson": quick1
                  }
                ],
              })
            })
          }
        }
      }, { quoted: jm }) //ori (floc)

      await aspir.relayMessage(msg.key.remoteJid, msg.message, {
        messageId: msg.key.id
      })
    }

    async function quickreply2(chat, teks, quick1, quick2, jm) {
      let msg = generateWAMessageFromContent(chat, {
        viewOnceMessage: {
          message: {
            "messageContextInfo": {
              "deviceListMetadata": {},
              "deviceListMetadataVersion": 2
            },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              contextInfo: {
                mentionedJid: [m.sender],
                forwardingScore: 9999999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                  newsletterJid: chjid + "@newsletter",
                  newsletterName: `Channel ${wm}`,
                  serverMessageId: -1
                },
                businessMessageForwardInfo: { businessOwnerJid: aspir.decodeJid(aspir.user.id) },
              },
              body: proto.Message.InteractiveMessage.Body.create({
                text: teks
              }),
              footer: proto.Message.InteractiveMessage.Footer.create({
                text: `By ${wm}`
              }),
              header: proto.Message.InteractiveMessage.Header.create({
                title: '',
                subtitle: '',
                hasMediaAttachment: false
              }),
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                buttons: [
                  {
                    "name": "quick_reply",
                    "buttonParamsJson": quick1
                  },
                  {
                    "name": "quick_reply",
                    "buttonParamsJson": quick2
                  }
                ],
              })
            })
          }
        }
      }, { quoted: jm }) //ori (floc)

      await aspir.relayMessage(msg.key.remoteJid, msg.message, {
        messageId: msg.key.id
      })
    }

    // Function untuk kirim menu dengan gambar thumbnail
    async function sendMenuWithImage(chat, teks, jm) {
      try {
        await aspir.sendMessage(chat, {
          image: fs.readFileSync('./lib/thumbnail/thumbnail2.jpg'),
          caption: teks,
          mentions: [m.sender]
        }, { quoted: jm })
      } catch (err) {
        console.log('sendMenuWithImage error:', err)
        // Fallback ke teks biasa
        await aspir.sendMessage(chat, { text: teks }, { quoted: jm })
      }
    }

    // Function untuk kirim menu dengan button (kiuur/baileys)
    async function sendMenuWithButtons(chat, teks, buttons, jm) {
      try {
        await aspir.sendMessage(chat, {
          interactiveMessage: {
            header: botname,
            title: ucapanWaktu,
            footer: wm,
            image: { url: global.thumb2 },
            body: teks,
            nativeFlowMessage: {
              buttons: buttons
            }
          }
        }, { quoted: jm })
      } catch (err) {
        console.log('sendMenuWithButtons error:', err)
        // Fallback ke gambar + caption
        await sendMenuWithImage(chat, teks, jm)
      }
    }

    // Function untuk kirim interactive message dengan thumbnail file
    async function sendInteractiveMenu(chat, teks, buttons, jm) {
      try {
        let msg = generateWAMessageFromContent(chat, {
          viewOnceMessage: {
            message: {
              messageContextInfo: {
                deviceListMetadata: {},
                deviceListMetadataVersion: 2
              },
              interactiveMessage: proto.Message.InteractiveMessage.create({
                contextInfo: {
                  mentionedJid: [m.sender],
                  forwardingScore: 999999,
                  isForwarded: true,
                  forwardedNewsletterMessageInfo: {
                    newsletterJid: chjid + "@newsletter",
                    newsletterName: `Channel ${wm}`,
                    serverMessageId: 145
                  },
                  businessMessageForwardInfo: {
                    businessOwnerJid: aspir.decodeJid(aspir.user.id)
                  },
                  externalAdReply: {
                    title: `${ucapanWaktu.toUpperCase()}`,
                    body: `${bulan} ${tahun}`,
                    thumbnailUrl: global.thumb2,
                    sourceUrl: '',
                    mediaType: 1,
                    renderLargerThumbnail: true
                  }
                },
                body: proto.Message.InteractiveMessage.Body.create({
                  text: teks
                }),
                footer: proto.Message.InteractiveMessage.Footer.create({
                  text: `By ${wm}`
                }),
                header: proto.Message.InteractiveMessage.Header.create({
                  title: `${global.botname}`,
                  thumbnailUrl: "",
                  gifPlayback: true,
                  subtitle: "",
                  hasMediaAttachment: true,
                  ...(await prepareWAMessageMedia({
                    document: fs.readFileSync('./lib/thumbnail/thumbnail2.jpg'),
                    mimetype: "image/jpg",
                    fileLength: 99999999999999,
                    jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail2.jpg'),
                    fileName: global.botname,
                  }, {
                    upload: aspir.waUploadToServer
                  }))
                }),
                gifPlayback: true,
                nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                  buttons: buttons,
                }),
              })
            }
          }
        }, { quoted: jm })
        await aspir.relayMessage(msg.key.remoteJid, msg.message, {
          messageId: msg.key.id
        })
      } catch (err) {
        console.log('sendInteractiveMenu error:', err)
        // Fallback ke gambar + caption
        await sendMenuWithImage(chat, teks, jm)
      }
    }

    async function listbut(chat, teks, jm) {
      let msg = generateWAMessageFromContent(m.chat, {
        viewOnceMessage: {
          message: {
            "messageContextInfo": {
              "deviceListMetadata": {},
              "deviceListMetadataVersion": 2
            },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              contextInfo: {
                mentionedJid: [m.sender],
                forwardingScore: 999999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                  newsletterJid: chjid + "@newsletter",
                  newsletterName: `Channel ${wm}`,
                  serverMessageId: 145
                },
                businessMessageForwardInfo: {
                  businessOwnerJid: aspir.decodeJid(aspir.user.id)
                },
                externalAdReply: {
                  title: `${ucapanWaktu.toUpperCase()} KAK`,
                  body: `${bulan} ${tahun}`,
                  thumbnailUrl: global.thumb2,
                  sourceUrl: '',
                  mediaType: 1,
                  renderLargerThumbnail: true
                }
              },
              body: proto.Message.InteractiveMessage.Body.create({
                text: teks
              }),
              footer: proto.Message.InteractiveMessage.Footer.create({
                text: `By ${wm}`
              }),
              header: proto.Message.InteractiveMessage.Header.create({
                title: ``,
                thumbnailUrl: "",
                gifPlayback: true,
                subtitle: "",
                hasMediaAttachment: true,
                ...(await prepareWAMessageMedia({
                  document: fs.readFileSync('./lib/thumbnail/thumbnail2.jpg'),
                  mimetype: "image/jpg",
                  fileLength: 99999999999999,
                  jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail2.jpg'),
                  fileName: "Aspira",
                }, {
                  upload: aspir.waUploadToServer
                }))
              }),
              gifPlayback: true,
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                buttons: [
                  {
                    text: '-'
                  }],
              }),
            })
          }
        }
      }, { quoted: jm })
      await aspir.relayMessage(msg.key.remoteJid, msg.message, {
        messageId: msg.key.id
      })
    }

    async function listbut2(chat, teks, jm) {
      let msg = generateWAMessageFromContent(m.chat, {
        viewOnceMessage: {
          message: {
            "messageContextInfo": {
              "deviceListMetadata": {},
              "deviceListMetadataVersion": 2
            },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              contextInfo: {
                mentionedJid: [m.sender],
                forwardingScore: 999999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                  newsletterJid: chjid + "@newsletter",
                  newsletterName: `Channel ${wm}`,
                  serverMessageId: 145
                }
              },
              body: proto.Message.InteractiveMessage.Body.create({
                text: teks
              }),
              footer: proto.Message.InteractiveMessage.Footer.create({
                text: `By ${wm}`
              }),
              header: proto.Message.InteractiveMessage.Header.create({
                title: ``,
                thumbnailUrl: "",
                gifPlayback: true,
                subtitle: "",
                hasMediaAttachment: true,
                ...(await prepareWAMessageMedia({
                  document: fs.readFileSync('./lib/thumbnail/thumbnail2.jpg'),
                  mimetype: "image/jpg",
                  fileLength: 99999999999999,
                  jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail2.jpg'),
                  fileName: "Aspira",
                }, {
                  upload: aspir.waUploadToServer
                }))
              }),
              gifPlayback: true,
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                buttons: [
                  {
                    text: '-'
                  }],
              }),
            })
          }
        }
      }, { quoted: jm })
      await aspir.relayMessage(msg.key.remoteJid, msg.message, {
        messageId: msg.key.id
      })
    }

    async function buttoncopy(chat, teks, copynye, jm) {
      let msg = generateWAMessageFromContent(chat, {
        viewOnceMessage: {
          message: {
            "messageContextInfo": {
              "deviceListMetadata": {},
              "deviceListMetadataVersion": 2
            },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              contextInfo: {
                mentionedJid: [m.sender],
                forwardingScore: 9999999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                  newsletterJid: chjid + "@newsletter",
                  newsletterName: `Channel ${wm}`,
                  serverMessageId: 145
                },
                businessMessageForwardInfo: {
                  businessOwnerJid: aspir.decodeJid(aspir.user.id)
                },
              },
              body: proto.Message.InteractiveMessage.Body.create({
                text: teks
              }),
              footer: proto.Message.InteractiveMessage.Footer.create({
                text: `By ${wm}`
              }),
              header: proto.Message.InteractiveMessage.Header.create({
                title: '',
                subtitle: '',
                hasMediaAttachment: false
              }),
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                buttons: [
                  {
                    "name": "cta_copy",
                    "buttonParamsJson": copynye
                  }
                ],
              })
            })
          }
        }
      }, { quoted: jm }) //ori (floc)

      await aspir.relayMessage(msg.key.remoteJid, msg.message, {
        messageId: msg.key.id
      })
    }

    async function sendbutton(chat, teks, jm) {
      let msg = generateWAMessageFromContent(chat, {
        viewOnceMessage: {
          message: {
            "messageContextInfo": {
              "deviceListMetadata": {},
              "deviceListMetadataVersion": 2
            },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              contextInfo: {
                mentionedJid: [m.sender],
                forwardingScore: 9999999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                  newsletterJid: chjid + "@newsletter",
                  newsletterName: `Channel ${wm}`,
                  serverMessageId: 145
                },
                businessMessageForwardInfo: {
                  businessOwnerJid: aspir.decodeJid(aspir.user.id)
                },
              },
              body: proto.Message.InteractiveMessage.Body.create({
                text: teks
              }),
              footer: proto.Message.InteractiveMessage.Footer.create({
                text: `By ${wm}`
              }),
              header: proto.Message.InteractiveMessage.Header.create({
                title: '',
                subtitle: '',
                hasMediaAttachment: false
              }),
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                buttons: [{ text: `Jgn diedit` }]
              })
            })
          }
        }
      }, { quoted: jm })
      await aspir.relayMessage(msg.key.remoteJid, msg.message, { messageId: msg.key.id })
    }

    aspir.sendButtonImage = async (chat, judul, teks, buffer, button, q) => {
      const uploadFile = { upload: aspir.waUploadToServer };
      var imageMessage = await prepareWAMessageMedia(
        {
          image: buffer,
        },
        uploadFile,
      );
      let msg = generateWAMessageFromContent(chat, {
        viewOnceMessage: {
          message: {
            "messageContextInfo": {
              "deviceListMetadata": {},
              "deviceListMetadataVersion": 2
            },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              contextInfo: {
                mentionedJid: ments(teks),
                forwardingScore: 9999999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                  newsletterJid: chjid + "@newsletter",
                  newsletterName: `Channel ${wm}`,
                  serverMessageId: -1
                },
                businessMessageForwardInfo: { businessOwnerJid: aspir.decodeJid(aspir.user.id) },
              },
              body: proto.Message.InteractiveMessage.Body.create({
                text: teks
              }),
              footer: proto.Message.InteractiveMessage.Footer.create({
                text: `By ${wm}`
              }),
              header: proto.Message.InteractiveMessage.Header.create({
                title: judul,
                subtitle: "P",
                imageMessage: imageMessage.imageMessage,
                hasMediaAttachment: true
              }),
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                buttons: button,
              })
            })
          }
        }
      }, { quoted: q })

      aspir.relayMessage(msg.key.remoteJid, msg.message, {
        messageId: msg.key.id
      })
    }

    aspir.sendButtonVideo = async (chat, judul, teks, buffer, button, q) => {
      const uploadFile = { upload: aspir.waUploadToServer };
      var videoMessage = await prepareWAMessageMedia(
        {
          video: buffer,
        },
        uploadFile,
      );
      let msg = generateWAMessageFromContent(chat, {
        viewOnceMessage: {
          message: {
            "messageContextInfo": {
              "deviceListMetadata": {},
              "deviceListMetadataVersion": 2
            },
            interactiveMessage: proto.Message.InteractiveMessage.create({
              contextInfo: {
                mentionedJid: ments(teks),
                forwardingScore: 9999999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                  newsletterJid: chjid + "@newsletter",
                  newsletterName: `Channel ${wm}`,
                  serverMessageId: -1
                },
                businessMessageForwardInfo: { businessOwnerJid: aspir.decodeJid(aspir.user.id) },
              },
              body: proto.Message.InteractiveMessage.Body.create({
                text: teks
              }),
              footer: proto.Message.InteractiveMessage.Footer.create({
                text: `By ${wm}`
              }),
              header: proto.Message.InteractiveMessage.Header.create({
                title: judul,
                subtitle: "P",
                videoMessage: videoMessage.videoMessage,
                hasMediaAttachment: true
              }),
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                buttons: button,
              })
            })
          }
        }
      }, { quoted: q })

      aspir.relayMessage(msg.key.remoteJid, msg.message, {
        messageId: msg.key.id
      })
    }

    const downloadMp4 = async (Link) => {
      try {
        let fc = await fetchJson(`https://api.agatz.xyz/api/ytmp4?url=${Link}`)
        let url = fc.data[2].url
        await aspir.sendMessage(m.chat, { video: { url: url }, caption: '' }, { quoted: m })
      } catch (err) {
        console.error(err)
      }
    }

    const downloadMp3 = async (Link) => {
      try {
        let yutub = await fetchJson(`https://api.agatz.xyz/api/ytmp3?url=${Link}`)
        await aspir.sendMessage(m.chat, { audio: { url: yutub.data }, mimetype: 'audio/mpeg' }, { quoted: m })
      } catch (err) {
        console.error(err)
      }
    }

    // Handler autoai lama sudah dipindahkan ke bagian default (Miti Hikari dengan Groq API)

    const didyoumean = require('didyoumean')
    const similarity = require('similarity')
    if (command) {
      let caseNames = getCaseNames()
      function getCaseNames() {
        try {
          const data = fs.readFileSync('aspir.js', 'utf8')
          const casePattern = /case\s+'([^']+)'/g
          const matches = data.match(casePattern)
          if (matches) {
            const caseNames = matches.map(match => match.replace(/case\s+'([^']+)'/, '$1'))
            return caseNames
          } else {
            return []
          }
        } catch (err) {
          console.log('Terjadi kesalahan:', err)
          return []
        }
      }
      let mean = didyoumean(command, caseNames)
      let sim = similarity(command, mean)
      let similarityPercentage = parseInt(sim * 100)
      if (mean && command.toLowerCase() !== mean.toLowerCase()) {
        let response = `Maaf, command yang kamu berikan salah. mungkin ini yang kamu maksud:\n\n•> ${prefix + mean}\n•> Kemiripan: ${similarityPercentage}%`
        aspirv(response)
      }
    }

    if (m.isGroup && isAlreadyResponList(m.chat, body.toLowerCase(), db_respon_list)) {
      var get_data_respon = getDataResponList(m.chat, body.toLowerCase(), db_respon_list)
      if (get_data_respon.isImage === false) {
        aspir.sendMessage(m.chat, { text: sendResponList(m.chat, body.toLowerCase(), db_respon_list) }, {
          quoted: m
        })
      } else {
        aspir.sendMessage(m.chat, { image: await getBuffer(get_data_respon.image_url), caption: get_data_respon.response }, {
          quoted: m
        })
      }
    }


    let list = []
    for (let i of own) {
      list.push({
        displayName: await aspir.getName(i + '@s.whatsapp.net'),
        vcard: `BEGIN:VCARD\n
VERSION:3.0\n
N:${await aspir.getName(i + '@s.whatsapp.net')}\n
FN:${await aspir.getName(i + '@s.whatsapp.net')}\n
item1.TEL;waid=${i}:${i}\n
item1.X-ABLabel:Ponsel\n
item2.EMAIL;type=INTERNET:Email@gmail.com\n
item2.X-ABLabel:Email\n
item3.URL:https://san.com
item3.X-ABLabel:YouTube\n
item4.ADR:;;Indonesia;;;;\n
item4.X-ABLabel:Region\n
END:VCARD`
      })
    }

    //==========================

    if ((from in family100)) {
      let { soal, jawaban, hadiah, waktu } = family100[from]
      for (let i of jawaban) {
        if (body.toLowerCase().includes(i)) {
          let anu = jawaban.indexOf(i)
          jawaban.splice(anu, 1)
          m.reply(`*GAME FAMILY 100*\nJawaban kamu benar!\n\nJawaban: ${i}\n\n${jawaban.length < 1 ? 'Semua jawaban sudah tertebak!\nHadiah: 12 limit' : 'Sisa yang belum ditebak : ' + jawaban.length}`)
        }
      }
      if (jawaban.length < 1) {
        addLimit(usere, 12)
        clearTimeout(waktu);
        delete family100[from];
      }
    }

    game = game ? game : {}
    let room = Object.values(game).find(room => room.id && room.game && room.state && room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender) && room.state == 'PLAYING')
    if (room) {
      let ok
      let isWin = !1
      let isTie = !1
      let isSurrender = !1
      if (!/^([1-9]|(me)?.nyerah|surr?ender|off|skip)$/i.test(m.text)) return
      isSurrender = !/^[1-9]$/.test(m.text)
      if (m.sender !== room.game.currentTurn) {
        if (!isSurrender) return !0
      }
      if (!isSurrender && 1 > (ok = room.game.turn(m.sender === room.game.playerO, parseInt(m.text) - 1))) {
        m.reply({
          '-3': 'Game telah berakhir',
          '-2': 'Invalid',
          '-1': 'Posisi invalid',
          0: 'Posisi invalid',
        }[ok])
        return !0
      }
      if (m.sender === room.game.winner) isWin = true
      else if (room.game.board === 511) isTie = true
      let arr = room.game.render().map(v => {
        return {
          X: '❌',
          O: '⭕',
          1: '1️⃣',
          2: '2️⃣',
          3: '3️⃣',
          4: '4️⃣',
          5: '5️⃣',
          6: '6️⃣',
          7: '7️⃣',
          8: '8️⃣',
          9: '9️⃣',
        }[v]
      })
      if (isSurrender) {
        room.game._currentTurn = m.sender === room.game.playerX
        isWin = true
      }
      let winner = isSurrender ? room.game.currentTurn : room.game.winner
      let str = `Room ID: ${room.id}

${arr.slice(0, 3).join('')}
${arr.slice(3, 6).join('')}
${arr.slice(6).join('')}

${isWin ? `@${winner.split('@')[0]} Menang!` : isTie ? `Game telah berakhir` : `Giliran ${['❌', '⭕'][1 * room.game._currentTurn]} (@${room.game.currentTurn.split('@')[0]})`}
❌: @${room.game.playerX.split('@')[0]}
⭕: @${room.game.playerO.split('@')[0]}

${isWin ? `@${winner.split('@')[0]} Menang!` : isTie ? `Game telah berakhir` : `Ketik .nyerah tuk menyerah`}`
      if ((room.game._currentTurn ^ isSurrender ? room.x : room.o) !== m.chat)
        room[room.game._currentTurn ^ isSurrender ? 'x' : 'o'] = m.chat
      if (room.x !== room.o) await aspir.sendText(room.x, str, m, { mentions: parseMention(str) })
      await aspir.sendText(room.o, str, m, { mentions: parseMention(str) })
      if (isTie || isWin) {
        delete this.game[room.id]
      }
    }

    let roof = Object.values(suit).find(roof => roof.id && roof.status && [roof.p, roof.p2].includes(m.sender))
    if (roof) {
      let win = ''
      let tie = false
      if (m.sender == roof.p2 && /^(acc(ept)?|y|gas|oke?|tolak|gamau|nanti|ga(k.)?bisa|y)/i.test(body) && m.isGroup && roof.status == 'Wait') {
        if (/^(gamau|nanti|ga(k.)?bisa)/i.test(body)) {
          pokl = `@${roof.p2.split('@')[0]} menolak suit, S
suit dibatalkan!`
          await aspir.sendTeks(from, pokl, m)
          delete suit[roof.id]
          return !0
        }
        roof.status = 'play'
        roof.asal = from
        clearTimeout(roof.waktu)

        teksbbb = `AYO PILIH SUIT MU`
        ggy = `Suit telah dikirimkan ke chat

1. @${roof.p.split('@')[0]}
2. @${roof.p2.split('@')[0]}

Silahkan pilih suit di chat masing"`
        await aspir.sendTeks(from, ggy, fkontak)
        if (!roof.pilih) await aspir.sendTeks(roof.p, teksbbb + '\n\n• Gunting\n• Batu\n• Kertas', m)
        if (!roof.pilih2) await aspir.sendTeks(roof.p2, teksbbb + '\n\n• Gunting\n• Batu\n• Kertas', m)
        roof.waktu_milih = setTimeout(async () => {
          if (!roof.pilih && !roof.pilih2) await aspir.sendMessage(from, { text: `Kedua pemain tidak niat bermain\nSuit dibatalkan!` })
          else if (!roof.pilih || !roof.pilih2) {
            win = !roof.pilih ? roof.p2 : roof.p
            sffp = `@${(roof.pilih ? roof.p2 : roof.p).split('@')[0]} tidak memilih suit, game berakhir!`
            await aspir.sendTeks(from, sffp, fkontak)
          }
          delete suit[roof.id]
          return !0
        }, roof.timeout)
      }
      let jwb = m.sender == roof.p
      let jwb2 = m.sender == roof.p2
      let g = /^(.gunting|gunting)/i
      let b = /^(.batu|batu)/i
      let k = /^(.kertas|kertas)/i
      let reg = /^(.gunting|.batu|.kertas|gunting|batu|kertas)/i
      if (jwb && reg.test(body) && !roof.pilih && !m.isGroup) {
        roof.pilih = reg.exec(body.toLowerCase())[0]
        roof.text = body
        await aspir.sendMessage(from, { text: `Kamu telah memilih ${body} ${!roof.pilih2 ? `\n\nMenunggu lawan memilih` : ''}` }, { quoted: fkontak })
        if (!roof.pilih2) await aspir.sendMessage(roof.p2, { text: 'Lawan sudah memilih\nSekarang giliran kamu' })
      }
      if (jwb2 && reg.test(body) && !roof.pilih2 && !m.isGroup) {
        roof.pilih2 = reg.exec(body.toLowerCase())[0]
        roof.text2 = body

        tyu = `Kamu telah memilih ${body} ${!roof.pilih ? `\n\nMenunggu lawan memilih` : ''}`
        await aspir.sendMessage(from, { text: tyu }, { quoted: m })

        if (!roof.pilih) await aspir.sendMessage(roof.p, { text: 'Lawan sudah memilih\nSekarang giliran kamu' })
      }
      let stage = roof.pilih
      let stage2 = roof.pilih2
      if (roof.pilih && roof.pilih2) {
        clearTimeout(roof.waktu_milih)
        if (b.test(stage) && g.test(stage2)) win = roof.p
        else if (b.test(stage) && k.test(stage2)) win = roof.p2
        else if (g.test(stage) && k.test(stage2)) win = roof.p
        else if (g.test(stage) && b.test(stage2)) win = roof.p2
        else if (k.test(stage) && b.test(stage2)) win = roof.p
        else if (k.test(stage) && g.test(stage2)) win = roof.p2
        else if (stage == stage2) tie = true
        await aspir.sendTeks(roof.asal, `${tie ? '*HASIL SERI*\n\n' : ''}@${roof.p.split('@')[0]} (${roof.text}) ${tie ? '' : roof.p == win ? 'Menang' : 'Kalah'}\n@${roof.p2.split('@')[0]} (${roof.text2}) ${tie ? '' : roof.p2 == win ? 'Menang' : 'Kalah'}`, bejir('HASIL SUIT PVP', null))
        delete suit[roof.id]
      }
    }

    let pilih = "◽", bomb = "💣";
    if (petakbom[m.sender]) {
      if (!/^[1-9]|10$/i.test(body)) return !0;
      if (petakbom[m.sender].petak[parseInt(body) - 1] === 1) return !0;
      if (petakbom[m.sender].petak[parseInt(body) - 1] === 2) {
        petakbom[m.sender].board[parseInt(body) - 1] = bomb;
        petakbom[m.sender].pick++;
        petakbom[m.sender].bomb--;
        petakbom[m.sender].nyawa.pop();

        let brd = petakbom[m.sender].board;
        if (petakbom[m.sender].nyawa.length < 1) {
          await m.reply(`*GAME TELAH BERAKHIR*\nKamu terkena bom!\n\n ${brd.slice(0, 3).join("")}\n${brd.slice(3, 6).join("")}\n${brd.slice(6).join("")}\n\nTerpilih: ${petakbom[m.sender].pick}`);
          delete petakbom[m.sender];
        } else await m.reply(`*PILIH ANGKA*\n\nKamu terkena bom!\n ${brd.slice(0, 3).join("")}\n${brd.slice(3, 6).join("")}\n${brd.slice(6).join("")}\n\nTerpilih: ${petakbom[m.sender].pick}\nNyawa: ${petakbom[m.sender].nyawa}`);
        return !0;
      }
      if (petakbom[m.sender].petak[parseInt(body) - 1] === 0) {
        petakbom[m.sender].petak[parseInt(body) - 1] = 1;
        petakbom[m.sender].board[parseInt(body) - 1] = pilih;
        petakbom[m.sender].pick++;
        petakbom[m.sender].lolos--;
        let brd = petakbom[m.sender].board;
        if (petakbom[m.sender].lolos < 1) {
          await m.reply(`*KAMU MENANG*\n\n${brd.slice(0, 3).join("")}\n${brd.slice(3, 6).join("")}\n${brd.slice(6).join("")}\n\nTerpilih: ${petakbom[m.sender].pick}\nSisa Nyawa: ${petakbom[m.sender].nyawa}\nBom: ${petakbom[m.sender].bomb}`);
          delete petakbom[m.sender];
        } else m.reply(`*PILIH ANGKA*\n\n${brd.slice(0, 3).join("")}\n${brd.slice(3, 6).join("")}\n${brd.slice(6).join("")}\n\nTerpilih: ${petakbom[m.sender].pick}\nSisa Nyawa: ${petakbom[m.sender].nyawa}\nBom: ${petakbom[m.sender].bomb}`)
      }
    }

    if (fs.existsSync(`./data/${m.chat}.json`)) {
      var casinoo = setCasino(`${m.chat}`)
      if (m.sender == `${casinoo.Y}` && body.toLowerCase() == 'n') {
        aspir.sendMessage(m.chat, { text: `*GAME DIBATALKAN*\n\n• @${casinoo.Y.split("@")[0]} Membatalkan game`, mentions: [casinoo.Y] }, { quoted: m })
        deleteCasino(m.chat)
      }
      if (m.sender == `${casinoo.Y}` && body.toLowerCase() == 'y') {
        var angka1 = await randomNomor(10, 20)
        var angka2 = await randomNomor(10, 20)
        if (angka1 > angka2) {
          starGame = `*🎰 GAME CASINO 💰*

• @${casinoo.Z} --> ${angka1} 👑
• @${casinoo.Y.split('@')[0]} --> ${angka2} 🥈

Pemenang: [ @${casinoo.Z} ]
Mendapatkan: Rp ${nebal(casinoo.nominal)}`
          aspir.sendMessage(m.chat, { text: starGame, mentions: [casinoo.Z + "@s.whatsapp.net", casinoo.Y] }, { quoted: m })
          await addSaldo(`${casinoo.Z}@s.whatsapp.net`, nebal(casinoo.nominal))
          await minSaldo(`${casinoo.Y}`, nebal(casinoo.nominal))
          deleteCasino(m.chat)
        } else if (angka1 < angka2) {
          starGame = `*🎰 GAME CASINO 💰*

• @${casinoo.Z} --> ${angka1} 🥈
• @${casinoo.Y.split('@')[0]} --> ${angka2} 👑

Pemenang: [ @${casinoo.Y.split('@')[0]} ]
Mendapatkan: Rp ${nebal(casinoo.nominal)}`
          aspir.sendMessage(m.chat, { text: starGame, mentions: [casinoo.Z + "@s.whatsapp.net", casinoo.Y] }, { quoted: m })
          await addSaldo(`${casinoo.Y}`, nebal(casinoo.nominal))
          await minSaldo(`${casinoo.Z}@s.whatsapp.net`, nebal(casinoo.nominal))
          deleteCasino(m.chat)
        } else if (angka1 = angka2) {
          starGame = `*🎰 GAME CASINO 💰*

• @${casinoo.Z} --> ${angka1} 📍
• @${casinoo.Y.split('@')[0]} --> ${angka2} 📍

Hasil draw, tidak ada pemenang!`
          aspir.sendMessage(m.chat, { text: starGame, mentions: [casinoo.Z + "@s.whatsapp.net", casinoo.Y] }, { quoted: m })
          deleteCasino(m.chat)
        }
      }
    }

    if ((from in tebakgambar)) {
      let { soal, jawaban, hadiah, waktu } = tebakgambar[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '🔵', key: m.key } })
        clearTimeout(waktu);
        delete tebakgambar[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete tebakgambar[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    if ((from in tebakkalimat)) {
      let { soal, jawaban, hadiah, waktu } = tebakkalimat[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '🔵', key: m.key } })
        clearTimeout(waktu);
        delete tebakkalimat[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete tebakkalimat[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    if ((from in tebakkata)) {
      let { soal, jawaban, hadiah, waktu } = tebakkata[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '🔵', key: m.key } })
        clearTimeout(waktu);
        delete tebakkata[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete tebakkata[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    if ((from in tebaklirik)) {
      let { soal, jawaban, hadiah, waktu } = tebaklirik[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '🔵', key: m.key } })
        clearTimeout(waktu);
        delete tebaklirik[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete tebaklirik[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    if ((from in tebakanime)) {
      let { soal, jawaban, hadiah, waktu } = tebakanime[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '🔵', key: m.key } })
        clearTimeout(waktu);
        delete tebakanime[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete tebakanime[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    if ((from in tebaklagu)) {
      let { soal, jawaban, hadiah, waktu } = tebaklagu[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '🔵', key: m.key } })
        clearTimeout(waktu);
        delete tebaklagu[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete tebaklagu[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    if ((from in kuis)) {
      let { soal, jawaban, hadiah, waktu } = kuis[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '🔵', key: m.key } })
        clearTimeout(waktu);
        delete kuis[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete kuis[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    if ((from in siapakahaku)) {
      let { soal, jawaban, hadiah, waktu } = siapakahaku[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '🔵', key: m.key } })
        clearTimeout(waktu);
        delete siapakahaku[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete siapakahaku[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    if ((from in tebakkimia)) {
      let { soal, jawaban, hadiah, waktu } = tebakkimia[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '🔵', key: m.key } })
        clearTimeout(waktu);
        delete tebakkimia[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete tebakkimia[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    if ((from in tebakbendera)) {
      let { soal, jawaban, hadiah, waktu } = tebakbendera[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '🔵', key: m.key } })
        clearTimeout(waktu);
        delete tebakbendera[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete tebakbendera[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    if ((from in asahotak)) {
      let { soal, jawaban, hadiah, waktu } = asahotak[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '🔵', key: m.key } })
        clearTimeout(waktu);
        delete asahotak[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete asahotak[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    if ((from in susunkata)) {
      let { soal, jawaban, hadiah, waktu } = susunkata[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '🔵', key: m.key } })
        clearTimeout(waktu);
        delete susunkata[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete susunkata[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    if ((from in caklontong)) {
      let { soal, jawaban, hadiah, waktu } = caklontong[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '??', key: m.key } })
        clearTimeout(waktu);
        delete caklontong[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete caklontong[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    if ((from in kuismath)) {
      let { soal, jawaban, hadiah, waktu } = kuismath[m.chat]
      if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
        await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 6 limit`);
        addLimit(usere, 6)
        aspir.sendMessage(m.chat, { react: { text: '🔵', key: m.key } })
        clearTimeout(waktu);
        delete kuismath[m.chat];
      } else if (!m.fromMe && m.text.includes('.nyerah')) {
        aspir.sendMessage(m.chat, { react: { text: '🙂', key: m.key, } })
        await aspir.sendMessage(m.chat, { text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}` }, { quoted: m })
        clearTimeout(waktu);
        delete kuismath[m.chat];
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: '🔴', key: m.key, } })
      }
    }

    const JwbTrue = (tebak, hadiah) => {
      return `*🎮 ${tebak} 🎮*\n\nJawaban Benar! 🎉\n+ ${hadiah} Limit`
    }
    const waktuHabis = (jawaban) => {
      return `*WAKTU HABIS!*\nJawaban: ${jawaban}`
    }

    if (tebakgame[m.chat] && !m.fromMe) {
      let json = JSON.parse(JSON.stringify(tebakgame[m.chat][1]))
      jawaban = json.jawaban.toLowerCase().trim()
      if (body.toLowerCase() == jawaban && !m.fromMe) {
        await addLimit(m.sender, tebakgame[m.chat][2])
        await m.reply(JwbTrue("TEBAK GAME", tebakgame[m.chat][2]) + `\n\nKetik .tebakgame untuk bermain lagi...`)
        clearTimeout(tebakgame[m.chat][3])
        delete tebakgame[m.chat]
      } else if (body.toLowerCase().includes('.nyerah', '. nyerah')) {
        m.reply('Yahh, masa nyerah :)')
        clearTimeout(tebakgame[m.chat][3])
        delete tebakgame[m.chat]
      } else if (!m.fromMe) {
        aspir.sendMessage(m.chat, { react: { text: "🔴", key: m.key, } })
      }
    }

    if (command && global.autotyping) {
      aspir.readMessages([m.key])
      aspir.sendPresenceUpdate('composing', from)
      setTimeout(() => {
        aspir.sendPresenceUpdate('paused', from)
      }, 2000)
    }

    if (command && global.autoread) {
      const readkey = { remoteJid: m.chat, id: m.key.id, participant: m.isGroup ? m.key.participant : undefined }
      await aspir.readMessages([readkey]);
    }

    if (global.autobio) {
      const status = `${botname} Online`;
      aspir.updateProfileStatus(status).catch(_ => _);
    }

    if (command && !m.key.fromMe && global.antispam) {
      if (antispam.isFiltered(m.sender)) return m.reply('*( Anti Spam )* Tolong berikan jeda 5 detik.')
      antispam.addFilter(m.sender)
    }

    if (body && budy && global.antibot) {
      if (m.isBaileys) {
        // Pastikan properti penting tidak undefined
        if (!m.key || !m.key.fromMe || isAdmins || isOwner || !isBotAdmins) return;

        // Debug untuk memeriksa pesan yang diterima
        console.log("Pesan terdeteksi dari bot:");
        console.log("Pengirim:", m.sender);
        console.log("Tipe Pesan:", m.mtype);

        // Memberikan respons bahwa pesan terdeteksi
        try {
          m.reply(`*( Anti Bot )* Pesan dari bot telah terdeteksi dan akan dihapus.\n\nTipe: ${m.mtype}`);
        } catch (err) {
          console.error("Error mengirim balasan:", err);
        }

        // Menghapus pesan
        try {
          await aspir.sendMessage(m.chat, { delete: m.key });
        } catch (err) {
          console.error("Error menghapus pesan:", err);
        }

        // Debug untuk memverifikasi penghapusan berhasil
        console.log("Pesan berhasil dihapus.");

        // Opsional: Jika ingin mengeluarkan bot dari grup
        // await aspir.groupParticipantsUpdate(m.chat, [m.sender], 'remove');
      } else {
        console.log("Pesan bukan dari bot. Abaikan.");
      }
    }

    const jir = ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😉', '😑', '😐']
    const emji = jir[Math.floor(Math.random() * jir.length)]

    const onlyCreator = () => {
      m.reply('COMING SOON!')
    }

    const onlyOwn = () => {
      m.reply(mess.owner)
    }
    const onlyPrem = () => {
      m.reply(mess.prem)
    }
    const onlyGrup = () => {
      m.reply(mess.grup)
    }
    const onlyPrivat = () => {
      m.reply(mess.privat)
    }
    const onlyAdmin = () => {
      m.reply(mess.admin)
    }
    const onlyBotAdmin = () => {
      m.reply(mess.botadmin)
    }

    const onlyOp = () => {
      m.reply(mess.op)
    }
    const onlyOr = () => {
      m.reply(mess.or)
    }
    const onlyOb = () => {
      m.reply(mess.ob)
    }
    const onlyOa = () => {
      m.reply(mess.oa)
    }

    if (m.isGroup && !m.key.fromMe) {
      let mentionUser = [...new Set([...(m.mentionedJid || []), ...(m.quoted ? [m.quoted.sender] : [])])]
      for (let ment of mentionUser) {
        if (afk.checkAfkUser(ment, _afk)) {
          let getId2 = afk.getAfkId(ment, _afk)
          let getReason2 = afk.getAfkReason(getId2, _afk)
          let getTimee = Date.now() - afk.getAfkTime(getId2, _afk)
          let heheh2 = ms(getTimee)
          m.reply(`Jangan tag dia! dia sedang AFK\n\nAlasan: ${getReason2}\nSejak: ${heheh2.hours} jam, ${heheh2.minutes} menit, ${heheh2.seconds} detik yang lalu\n`)
        }
      }

      if (afk.checkAfkUser(m.sender, _afk)) {
        let getId = afk.getAfkId(m.sender, _afk)
        let getReason = afk.getAfkReason(getId, _afk)
        let getTime = Date.now() - afk.getAfkTime(getId, _afk)
        let heheh = ms(getTime)
        _afk.splice(afk.getAfkPosition(m.sender, _afk), 1)
        fs.writeFileSync('./data/afk.json', JSON.stringify(_afk))
        aspir.sendTextWithMentions(m.chat, `@${m.sender.split('@')[0]} telah kembali dari AFK\n\nAlasan: ${getReason}\nSelama: ${heheh.hours} jam, ${heheh.minutes} menit, ${heheh.seconds} detik\n`, m)
      }
    }

    if (isCmd && !isOwner && !m.key.fromMe) {
      if (db.data.users[m.sender].banned) return m.reply('Kamu telah dibanned!')
    }
    if (m.isGroup && db.data.chats[m.chat].mute) {
      if (!isAdmins && !isOwner) return
    }

    setInterval(async () => {
      try {
        const getFiles = (dir) => {
          try {
            return fs.readdirSync(dir).filter(v =>
              v.endsWith("gif") || v.endsWith("png") || v.endsWith("mp3") ||
              v.endsWith("mp4") || v.endsWith("jpg") || v.endsWith("jpeg") ||
              v.endsWith("webp") || v.endsWith("webm") ||
              v.endsWith("wav") || v.endsWith("aac") || v.endsWith("flac") ||
              v.endsWith("ogg") || v.endsWith("opus") || v.endsWith("m4a") ||
              v.endsWith("amr") || v.endsWith("3gp")
            ).map(v => `${dir}/${v}`)
          } catch (err) {
            return []
          }
        }

        let libFiles = getFiles('./lib')
        let cacheFiles = fs.existsSync('./.cache') ? getFiles('./.cache') : []
        let rootFiles = getFiles('.').filter(v => !v.startsWith('./lib') && !v.startsWith('./.cache'))
        let allFiles = [...libFiles, ...cacheFiles, ...rootFiles]

        allFiles.forEach(file => {
          try {
            fs.unlinkSync(file)
          } catch (error) { }
        })

      } catch (err) { }
    }, 150000)

    let data = {}
    try {
      data = JSON.parse(fs.readFileSync('./data/userRpg.json'))
      if (!data.players) data.players = []
    } catch (e) {
      data = { players: [] }
    }

    const joinRPG = (sender, m) => {
      const isRegistered = data.players.some(player => player.sender === sender)
      if (isRegistered) return m.reply(`Kamu udah join RPG sebelumnya!`)

      const player = {
        sender,
        hp: 100,
        kelaparan: 0,
        kehausan: 0,
        status: 'idle',
        energi: 100,
        resources: {
          kayu: 10,
          iron: 5,
          roti: 5,
          air: 5,
          uang: 0,
          umpan: 5
        },
        laspirdventure: 0
      }
      data.players.push(player)
      fs.writeFileSync('./data/userRpg.json', JSON.stringify(data, null, 2))
      m.reply(`Berhasil join ke RPG!`)
    }

    const randomItem = () => {
      const items = [
        { name: 'Kayu', chance: 30 },
        { name: 'Iron', chance: 20 },
        { name: 'Zamrud', chance: 3 },
        { name: 'Emas', chance: 3 },
        { name: 'Diamond', chance: 1 },
        { name: 'Batu', chance: 25 },
        { name: 'Redstone', chance: 15 },
        { name: 'Roti', chance: 20 },
        { name: 'Air', chance: 20 },
        { name: 'Sapi', chance: 10 },
        { name: 'Domba', chance: 10 },
        { name: 'Umpan', chance: 18 },
        { name: 'Uang', chance: 1 },
        { name: 'Kelinci', chance: 8 }
      ]
      const item = items.find(i => randomNomor(1, 100) <= i.chance)
      return { item: item.name, amount: randomNomor(1, 5) }
    }

    const randomChance = () => {
      return randomNomor(1, 100) <= 70
    }

    const updateResources = (player, item, amount) => {
      if (item === 'Roti') {
        player.kelaparan = Math.max(0, player.kelaparan - 3)
        player.energi = Math.min(100, player.energi + 5)
      }
      if (item === 'Air') {
        player.kehausan = Math.max(0, player.kehausan - 3)
        player.energi = Math.min(100, player.energi + 3)
      }
      player.resources[item.toLowerCase()] += amount
    }

    const regenerateEnergy = () => {
      const interval = 3 * 60 * 1000
      setInterval(() => {
        for (const player of data.players) {
          player.energi = Math.min(100, player.energi + 5)
        }
        fs.writeFileSync('./data/userRpg.json', JSON.stringify(data, null, 2))
      }, interval)
    }
    regenerateEnergy()

    const ditt2 = async (from, m, delayTime, ...texts) => {
      let { key } = await aspir.sendMessage(from, { text: '------' }, { quoted: m })
      for (let text of texts) {
        await sleep(delayTime)
        await aspir.sendMessage(from, { text, edit: key }, { quoted: m })
      }
    }

    // Plugin handler - SEBELUM switch
    if (isCmd && command) {
      let pluginFound = false
      for (const handler of global.handlers) {
        if (handler.command && handler.command.includes(command)) {
          pluginFound = true
          if (handler.owner && !isOwner) { onlyOwn(); break }
          if (handler.premium && !isPremium) { onlyPrem(); break }
          if (handler.admin && !isAdmins) { onlyAdmin(); break }
          if (handler.botAdmin && !isBotAdmins) { onlyBotAdmin(); break }
          if (!handler.group && m.isGroup) { onlyPrivat(); break }
          if (!handler.private && !m.isGroup) { onlyGrup(); break }
          let datahandler = {
            isCmd, prefix, botNumber, isOwner, isAdmins, isBotAdmins, isPremium, isReseller, isGc, isPc, body, text, args, command, aspir, quoted, chatUpdate
          }
          try {
            await handler.execute(m, datahandler)
          } catch (e) {
            console.error('[PLUGIN] Execute error:', e)
          }
          break
        }
      }
      if (pluginFound) return // Jika plugin ditemukan, tidak lanjut ke switch
    }

    switch (command) {

      // ==========================

      case 'joinrpg': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        joinRPG(m.sender, m)
      }
        break

      case 'leaverpg': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const initialLength = data.players.length
        data.players = data.players.filter(player => player.sender !== m.sender)
        console.log('Data setelah filter:', data.players)
        if (data.players.length === initialLength) {
          return m.reply('Kamu belum join RPG sebelumnya!')
        }
        try {
          fs.writeFileSync('./data/userRpg.json', JSON.stringify(data, null, 2))
          console.log('File berhasil diperbarui:', './data/userRpg.json')
        } catch (err) {
          console.error('Error saat menyimpan file:', err)
          return m.reply('Gagal menyimpan perubahan. Coba lagi nanti.')
        }
        m.reply('Berhasil keluar dari RPG!')
      }
        break

      case 'mulai': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const player = data.players.find(player => player.sender === m.sender)
        if (!player) return m.reply('Kamu harus join RPG terlebih dahulu!')

        if (player.status === 'mulai') return m.reply('Kamu sudah memulai petualangan!')

        player.status = 'mulai'
        fs.writeFileSync('./data/userRpg.json', JSON.stringify(data, null, 2))
        m.reply('Petualangan dimulai! Sekarang kamu siap berpetualang.')
      }
        break

      case 'adventure': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const player = data.players.find(player => player.sender === m.sender)
        if (!player) return m.reply('Kamu harus join RPG terlebih dahulu!')

        const adventureCooldown = 60000 // 1 menit cooldown
        const now = Date.now()
        if (now - player.laspirdventure < adventureCooldown) {
          const remainingTime = Math.ceil((adventureCooldown - (now - player.laspirdventure)) / 1000)
          return m.reply(`Kamu butuh istirahat sebentar! Coba lagi dalam ${remainingTime} detik.`)
        }

        if (player.hp < 50) return m.reply('Darah kamu terlalu sedikit! Istirahat dulu sebelum lanjut petualangan.')

        if (player.status !== 'mulai') return m.reply('Kamu harus memulai petualangan dulu sebelum berpetualang!')

        player.status = 'adventure'
        player.laspirdventure = now
        fs.writeFileSync('./data/userRpg.json', JSON.stringify(data, null, 2))

        const delayTime = randomNomor(500, 800)
        const adventureText = [
          'Kamu sedang mencari petualangan...',
          'Menemukan sebuah jalan tersembunyi...',
          'Menghadapi tantangan yang gak terduga...',
          'Berhasil menemukan sesuatu!'
        ]

        await ditt2(m.chat, m, delayTime, ...adventureText)

        if (randomChance()) {
          const { item, amount } = randomItem()
          updateResources(player, item, amount)
          m.reply(`Petualangan selesai! Kamu berhasil berburu dan mendapatkan ${amount} ${item}.`)
        } else if (randomChance()) {
          const damage = randomNomor(10, 30)
          player.hp = Math.max(0, player.hp - damage)
          fs.writeFileSync('./data/userRpg.json', JSON.stringify(data, null, 2))
          m.reply(`Petualangan berhasil, tapi kamu diserang oleh makhluk liar dan HP berkurang ${damage}.`)
        } else {
          m.reply('Petualanganmu gagal! Tidak ada yang ditemukan.')
        }

        player.status = 'mulai'
        fs.writeFileSync('./data/userRpg.json', JSON.stringify(data, null, 2))
      }
        break

      case 'inventory': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const player = data.players.find(player => player.sender === m.sender)
        if (!player) return m.reply('Kamu harus join RPG terlebih dahulu!')

        let inventoryText = `*Inventory*\n`
        inventoryText += `HP: ${player.hp}\n`
        inventoryText += `Energi: ${player.energi}\n`
        inventoryText += `Kelaparan: ${player.kelaparan}\n`
        inventoryText += `Kehausan: ${player.kehausan}\n\n`
        inventoryText += `*Resources:*\n`

        for (const [resource, amount] of Object.entries(player.resources)) {
          if (resource === 'uang') {
            inventoryText += `- ${resource.charAt(0).toUpperCase() + resource.slice(1)}: ${toRupiah(amount)}\n`
          } else {
            inventoryText += `- ${resource.charAt(0).toUpperCase() + resource.slice(1)}: ${amount}\n`
          }
        }

        m.reply(inventoryText)
      }
        break

      case 'makan':
      case 'minum': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const player = data.players.find(player => player.sender === m.sender)
        if (!player) return m.reply('Kamu harus join RPG terlebih dahulu!')
        if (player.status !== 'mulai') return m.reply('Kamu harus memulai petualangan dulu sebelum berpetualang!')

        let itemType = (command === 'makan') ? 'food' : 'drink'
        let items = []
        if (itemType === 'food') {
          if (player.resources.roti > 0) items.push('Roti')
          if (player.resources.domba > 0) items.push('Domba')
          if (player.resources.sapi > 0) items.push('Sapi')
        } else if (itemType === 'drink') {
          if (player.resources.air > 0) items.push('Air')
        }

        if (items.length === 0) {
          return m.reply(`Kamu tidak punya ${itemType === 'food' ? 'makanan' : 'minuman'} di inventory!`)
        }

        if (items.length === 1) {
          const item = items[0]
          if (itemType === 'food') {
            player.kelaparan = Math.max(0, player.kelaparan - 3)
          } else if (itemType === 'drink') {
            player.kehausan = Math.max(0, player.kehausan - 3)
          }
          player.resources[item.toLowerCase()] -= 1
          m.reply(`Kamu telah ${itemType === 'food' ? 'makan' : 'minum'} ${item}.`)
        } else {
          const list = items.map(item => `- ${item}`).join('\n')
          m.reply(`Pilih ${itemType === 'food' ? 'makanan' : 'minuman'} yang ingin kamu ${itemType === 'food' ? 'makan' : 'minum'}:\n${list}`)
        }

        player.status = 'mulai'
        fs.writeFileSync('./data/userRpg.json', JSON.stringify(data, null, 2))
      }
        break

      case 'craft': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const player = data.players.find(player => player.sender === m.sender)
        if (!player) return m.reply('Kamu harus join RPG terlebih dahulu!')
        if (player.status !== 'mulai') return m.reply('Kamu harus memulai petualangan dulu sebelum craft!')

        const crafts = {
          'Roti': {
            kayu: 5, roti: 3, item: 'Roti'
          },
          'Domba Cooked': {
            domba: 2, roti: 1, item: 'Domba Cooked'
          },
          'Sapi Cooked': {
            sapi: 2, roti: 1, item: 'Sapi Cooked'
          },
          'Batu Bata': {
            kayu: 3, batu: 5, item: 'Batu Bata'
          },
          'Blok Kayu': {
            kayu: 10, item: 'Blok Kayu'
          }
        }

        const craftList = Object.keys(crafts)
        let craftText = 'Kamu bisa craft item berikut:\n'
        craftList.forEach((item, index) => {
          const requirements = crafts[item]
          let reqText = ''
          for (const resource in requirements) {
            if (resource !== 'item') {
              reqText += `${resource.charAt(0).toUpperCase() + resource.slice(1)}: ${requirements[resource]} `
            }
          }
          craftText += `${index + 1}. ${item} (${reqText})\n`
        })

        craftText += 'Pilih item yang ingin kamu craft dengan ketik nama item atau nomor item (misal: .craft Roti atau .craft 1)'

        if (!text) {
          return m.reply(craftText)
        }

        const choice = text.split(' ')[1]
        let itemName = ''
        if (choice && !isNaN(choice)) {
          itemName = craftList[parseInt(choice) - 1] || ''
        } else {
          itemName = craftList.find(item => item.toLowerCase() === choice.toLowerCase()) || ''
        }

        if (!itemName) return m.reply('Item tidak ditemukan! Ketik .craft untuk melihat daftar item yang bisa dicraft.')

        const requiredResources = crafts[itemName]
        let canCraft = true
        for (const resource in requiredResources) {
          if (resource !== 'item' && player.resources[resource] < requiredResources[resource]) {
            canCraft = false
            break
          }
        }

        if (canCraft) {
          for (const resource in requiredResources) {
            if (resource !== 'item') player.resources[resource] -= requiredResources[resource]
          }
          // Tambahkan item ke inventory pemain
          if (!player.resources[requiredResources.item.toLowerCase()]) {
            player.resources[requiredResources.item.toLowerCase()] = 1
          } else {
            player.resources[requiredResources.item.toLowerCase()] += 1
          }
          m.reply(`Kamu berhasil craft ${itemName}!`)
        } else {
          m.reply('Kamu tidak punya bahan yang cukup untuk craft item ini.')
        }

        fs.writeFileSync('./data/userRpg.json', JSON.stringify(data, null, 2))
      }
        break

      case 'jual': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const player = data.players.find(player => player.sender === m.sender)
        if (!player) return m.reply('Kamu harus join RPG terlebih dahulu!')

        const args = text.split(' ')
        const itemName = args[0]?.toLowerCase()
        const itemAmount = args[1] ? parseInt(args[1]) : 0

        if (!itemName) {
          let itemsList = "Kamu bisa jual barang berikut:\n"
          const availableItems = Object.keys(player.resources)
            .filter(key => key !== 'uang' && player.resources[key] > 0)
            .map(key => `${key.charAt(0).toUpperCase() + key.slice(1)}: ${player.resources[key]}`)

          if (availableItems.length === 0) return m.reply("Kamu tidak punya barang yang bisa dijual!")
          itemsList += availableItems.join('\n')
          itemsList += "\n\nContoh penggunaan: .jual [nama_barang] [jumlah]"
          return m.reply(itemsList)
        }

        if (!itemAmount || isNaN(itemAmount) || itemAmount <= 0)
          return m.reply('Masukkan jumlah yang valid untuk dijual!')

        if (!player.resources[itemName] || player.resources[itemName] < itemAmount)
          return m.reply(`Kamu tidak punya cukup ${itemName.charAt(0).toUpperCase() + itemName.slice(1)}!`)

        if (itemName === 'uang') return m.reply('Uang tidak bisa dijual!')

        const itemPrice = Math.floor(1000 + Math.random() * 4000)
        const totalPrice = itemPrice * itemAmount

        player.resources[itemName] -= itemAmount
        player.resources.uang += totalPrice

        fs.writeFileSync('./data/userRpg.json', JSON.stringify(data, null, 2))

        m.reply(`Kamu berhasil menjual ${itemAmount} ${itemName.charAt(0).toUpperCase() + itemName.slice(1)} dan mendapatkan Rp. ${toRupiah(totalPrice)} uang!\n(Harga per unit: ${itemPrice})`)
      }
        break

      case 'beli': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const player = data.players.find(player => player.sender === m.sender)
        if (!player) return m.reply('Kamu harus join RPG terlebih dahulu!')

        const args = text.split(' ')
        const itemName = args[0]?.toLowerCase()
        const itemAmount = args[1] ? parseInt(args[1]) : 0

        const shopItems = {
          roti: 2000,
          air: 1000,
          kayu: 3000,
          domba: 5000,
          sapi: 8000,
          iron: 6000
        }

        if (!itemName) {
          let shopList = "*Barang yang tersedia untuk dibeli:*\n"
          for (const [item, price] of Object.entries(shopItems)) {
            shopList += `- ${item.charAt(0).toUpperCase() + item.slice(1)}: Rp. ${toRupiah(price)}\n`
          }
          shopList += "\nContoh penggunaan: .beli [nama_barang] [jumlah]"
          return m.reply(shopList)
        }

        if (!shopItems[itemName])
          return m.reply(`Barang ${itemName} tidak tersedia untuk dibeli!`)

        if (!itemAmount || isNaN(itemAmount) || itemAmount <= 0)
          return m.reply('Masukkan jumlah yang valid untuk dibeli!')

        const itemPrice = shopItems[itemName]
        const totalPrice = itemPrice * itemAmount

        if (player.resources.uang < totalPrice)
          return m.reply(`Uang kamu tidak cukup! Kamu membutuhkan Rp. ${toRupiah(totalPrice)} untuk membeli ${itemAmount} ${itemName.charAt(0).toUpperCase() + itemName.slice(1)}.`)

        player.resources.uang -= totalPrice
        player.resources[itemName] = (player.resources[itemName] || 0) + itemAmount

        fs.writeFileSync('./data/userRpg.json', JSON.stringify(data, null, 2))

        m.reply(`Kamu berhasil membeli ${itemAmount} ${itemName.charAt(0).toUpperCase() + itemName.slice(1)} seharga Rp. ${toRupiah(totalPrice)}!\n(Harga per unit: ${toRupiah(itemPrice)})`)
      }
        break

      case 'mining': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const player = data.players.find(player => player.sender === m.sender)
        if (!player) return m.reply('Kamu harus join RPG terlebih dahulu!')

        if (player.energi < 10)
          return m.reply('Energi kamu tidak cukup untuk melakukan mining! (Minimal 10 energi)')

        const rewards = {
          batu: { chance: 40, min: 5, max: 15 },
          iron: { chance: 30, min: 3, max: 10 },
          emas: { chance: 20, min: 1, max: 5 },
          berlian: { chance: 10, min: 1, max: 2 }
        }

        const totalChance = Object.values(rewards).reduce((sum, item) => sum + item.chance, 0)
        const randomChance = Math.random() * totalChance

        let accumulatedChance = 0
        let minedItem = null
        for (const [item, data] of Object.entries(rewards)) {
          accumulatedChance += data.chance
          if (randomChance <= accumulatedChance) {
            const amount = Math.floor(Math.random() * (data.max - data.min + 1)) + data.min
            player.resources[item] = (player.resources[item] || 0) + amount
            minedItem = { item, amount }
            break
          }
        }

        // Proses mining dengan animasi
        m.reply('⛏️ Mulai mining...').then(async () => {
          await ditt2(m.sender, m, 1000, '⛏️ Menggali...', '⛏️ Mendalami lapisan batu...', '⛏️ Mencari harta karun...')

          player.energi -= 10
          fs.writeFileSync('./data/userRpg.json', JSON.stringify(data, null, 2))

          if (minedItem) {
            const itemName = minedItem.item.charAt(0).toUpperCase() + minedItem.item.slice(1)
            m.reply(`⛏️ Kamu berhasil mendapatkan ${minedItem.amount} ${itemName} saat mining!`)
          } else {
            m.reply('⛏️ Kamu tidak mendapatkan apa-apa kali ini. Cobalah lagi!')
          }
        })
      }
        break

      case 'mancing': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const player = data.players.find(player => player.sender === m.sender)
        if (!player) return m.reply('Kamu harus join RPG terlebih dahulu!')

        if (!player.resources.umpan || player.resources.umpan < 1)
          return m.reply('Kamu butuh umpan untuk memancing!')

        const rewards = {
          ikanMas: { chance: 25, min: 1, max: 3 },
          ikanLele: { chance: 20, min: 1, max: 2 },
          ikanBawal: { chance: 15, min: 1, max: 2 },
          ikanNila: { chance: 10, min: 1, max: 4 },
          ikanPatin: { chance: 10, min: 1, max: 2 },
          ikanTenggiri: { chance: 8, min: 1, max: 1 },
          ikanKakap: { chance: 8, min: 1, max: 2 },
          ikanBaramundi: { chance: 7, min: 1, max: 1 },
          ikanLeleAfrika: { chance: 5, min: 1, max: 1 },
          ikanMasKoki: { chance: 5, min: 1, max: 1 },
          sampah: { chance: 30, min: 1, max: 3 },
          mutiara: { chance: 15, min: 1, max: 1 },
          harta: { chance: 5, min: 1, max: 1 }
        }

        const totalChance = Object.values(rewards).reduce((sum, item) => sum + item.chance, 0)
        const randomChance = Math.random() * totalChance

        let accumulatedChance = 0
        let caughtItem = null
        for (const [item, data] of Object.entries(rewards)) {
          accumulatedChance += data.chance
          if (randomChance <= accumulatedChance) {
            const amount = Math.floor(Math.random() * (data.max - data.min + 1)) + data.min
            player.resources[item] = (player.resources[item] || 0) + amount
            caughtItem = { item, amount }
            break
          }
        }

        player.resources.umpan = Math.max(0, player.resources.umpan - 1)  // Fix untuk pastikan umpannya gak negatif
        fs.writeFileSync('./data/userRpg.json', JSON.stringify(data, null, 2))

        // Proses mancing dengan animasi
        m.reply('🎣 Mulai memancing...').then(async () => {
          await ditt2(m.sender, m, 1000, '🎣 Menyiapkan alat...', '🎣 Menunggu ikan...', '🎣 Menarik tali pancing...')

          if (caughtItem) {
            const itemName = caughtItem.item.charAt(0).toUpperCase() + caughtItem.item.slice(1)
            m.reply(`🎣 Kamu berhasil mendapatkan ${caughtItem.amount} ${itemName} saat memancing!`)
          } else {
            m.reply('🎣 Kamu tidak mendapatkan apa-apa kali ini. Cobalah lagi!')
          }
        })
      }
        break

      case 'menu':
      case 'menu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact();
        let namaUser = db.data.users[m.sender]?.nama || "Pengguna";
        let daftarStatus = db.data.users[m.sender]?.daftar ? 'Sudah Terdaftar' : 'Belum Terdaftar';

        let teks = `┌────────────「 *${ucapanWaktu}* 」
│ 👋 *Halo ${namaUser}!*
│ 🤖 *Bot*: ${global.botname}
│ 👑 *Owner*: ${global.ownername}
│ 🎖️ *Role*: ${isOwner ? 'Owner' : isPremium ? 'Premium' : 'User'}
│ 🎫 *Limit*: ${cekLimit(m.sender)} Limit
│ 🔖 *Prefix*: Multi Prefix (!, ., #)
│
│ ${global.botname} adalah bot multifungsi yang siap membantu kamu!
╰────────────

╭─「 *INFORMASI BOT* 」
│ 🤖 Bot: ${global.botname}
│ 👑 Owner: ${global.ownername}
│ ⏱️ Runtime: ${runtime(process.uptime())}
│ 📦 Versi: Aspir-v${version}
│ 💻 Platform: Mac Os
│ 📊 Total Fitur: ${totalFitur()}
╰────────────`;

        // Buttons untuk menu
        let menuBtns = [
          {
            name: "single_select",
            buttonParamsJson: JSON.stringify({
              title: "📋 Pilih Menu",
              sections: [
                {
                  title: "Menu Utama",
                  rows: [
                    { title: "📋 Main Menu", id: `${prefix}mainmenu` },
                    { title: "👑 Owner Menu", id: `${prefix}ownermenu` },
                    { title: "👥 Group Menu", id: `${prefix}groupmenu` }
                  ]
                },
                {
                  title: "Games & Store",
                  rows: [
                    { title: "🎮 Games Menu", id: `${prefix}gamesmenu` },
                    { title: "🛒 Store Menu", id: `${prefix}storemenu` }
                  ]
                },
                {
                  title: "Others",
                  rows: [
                    { title: "📜 All Menu", id: `${prefix}allmenu` },
                    { title: "🔧 Tools Menu", id: `${prefix}toolsmenu` }
                  ]
                }
              ]
            })
          },
          {
            name: "cta_url",
            buttonParamsJson: JSON.stringify({
              display_text: "👥 Join Group",
              url: global.sgc,
              merchant_url: global.sgc
            })
          }
        ]

        // Kirim menu dengan button
        await sendInteractiveMenu(m.chat, teks, menuBtns, m)
      }
        break;

      case 'allmenu':
      case 'allmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let namaUser = db.data.users[m.sender]?.nama || "Pengguna";
        let daftarStatus = db.data.users[m.sender]?.daftar ? 'Sudah Terdaftar' : 'Belum Terdaftar';
        let teks = `┌────────────「 *${ucapanWaktu}* 」
│ 👋 *Halo ${namaUser}!*
│ 🤖 *Bot*: ${global.botname}
│ 👑 *Owner*: ${global.ownername}
│ 🎖️ *Role*: ${isOwner ? 'Owner' : isPremium ? 'Premium' : 'User'}
│ 🎫 *Limit*: ${cekLimit(m.sender)} Limit
│ 🔖 *Prefix*: Multi Prefix (!, ., #)
│
│ ${global.botname} adalah bot multifungsi yang siap membantu kamu!
╰────────────

╭─「 *INFORMASI BOT* 」
│ 🤖 Bot: ${global.botname}
│ 👑 Owner: ${global.ownername}
│ ⏱️ Runtime: ${runtime(process.uptime())}
│ 📦 Versi: Aspir-v${version}
│ 💻 Platform: Mac Os
│ 📊 Total Fitur: ${totalFitur()}
╰────────────

╭─「 *MAIN MENU* 」
│ • ${prefix}regis
│ • ${prefix}unregis
│ • ${prefix}nickname
│ • ${prefix}setmenu
│ • ${prefix}setallmenu
│ • ${prefix}prefix
│ • ${prefix}infome
│ • ${prefix}infobot
│ • ${prefix}channel
│ • ${prefix}script
│ • ${prefix}credit
│ • ${prefix}qris
│ • ${prefix}gold
│ • ${prefix}saldo
│ • ${prefix}limit
│ • ${prefix}cekgold
│ • ${prefix}ceksaldo
│ • ${prefix}ceklimit
│ • ${prefix}tfsaldo
│ • ${prefix}owner
│ • ${prefix}ping
│ • ${prefix}runtime
│ • ${prefix}payment
│ • ${prefix}totalfitur
│ • ${prefix}saran
│ • ${prefix}ceksaran
│ • ${prefix}report
│ • ${prefix}reply
│ • ${prefix}reports
│ • ${prefix}delreports
│ • ${prefix}cekreports
│ • ${prefix}del
╰────────────

╭─「 *OWNER MENU* 」
 • ${prefix}addcase
 • ${prefix}delcase
 • ${prefix}getcase
 • ${prefix}cekcase
 • ${prefix}listcase
 • ${prefix}addfunc
 • ${prefix}delfunc
 • ${prefix}getfunc
 • ${prefix}cekfunc
 • ${prefix}addlet
 • ${prefix}dellet
 • ${prefix}getlet
 • ${prefix}addconst
 • ${prefix}getdep
 • ${prefix}gantifile
 • ${prefix}sendfitur
 • ${prefix}backup
 • ${prefix}getsession
 • ${prefix}delsession
 • ${prefix}ambilsc
 • ${prefix}sendsc
 • ${prefix}addres
 • ${prefix}delres
 • ${prefix}listres
 • ${prefix}addprem
 • ${prefix}delprem
 • ${prefix}listprem
 • ${prefix}addowner
 • ${prefix}delowner
 • ${prefix}listowner
 • ${prefix}addgold
 • ${prefix}mingold
 • ${prefix}addsaldo
 • ${prefix}minsaldo
 • ${prefix}addlimit
 • ${prefix}minlimit
 • ${prefix}sampah
 • ${prefix}delsampah
 • ${prefix}delsampah2
 • ${prefix}clearsesi
 • ${prefix}getdb
 • ${prefix}getfolder
 • ${prefix}getfile
 • ${prefix}getfile2
 • ${prefix}addfolder
 • ${prefix}addfile
 • ${prefix}delfolder
 • ${prefix}delfile
 • ${prefix}bcgc
 • ${prefix}bcimg
 • ${prefix}bcvid
 • ${prefix}bcsl
 • ${prefix}adduserdb
 • ${prefix}deluserdb
 • ${prefix}block
 • ${prefix}unblock
 • ${prefix}listblock
 • ${prefix}public
 • ${prefix}self
 • ${prefix}restart
 • ${prefix}join
 • ${prefix}setnamabot
 • ${prefix}setbiobot
 • ${prefix}setppbot
 • ${prefix}delppbot
 • ${prefix}autotyping
 • ${prefix}autoread
 • ${prefix}autobio
 • ${prefix}anticall
 • ${prefix}antispam
 • ${prefix}antibot
 • ${prefix}ban
 • ${prefix}unban
 • ${prefix}listban
 • ${prefix}creategc
 • ${prefix}addexc
 • ${prefix}delexc
 • ${prefix}listexc
 • ${prefix}read
 • ${prefix}gh
 
╭─「 *GROUP MENU* 」
 • ${prefix}add
 • ${prefix}kick
 • ${prefix}linkgc
 • ${prefix}revoke
 • ${prefix}promote
 • ${prefix}demote
 • ${prefix}open
 • ${prefix}close
 • ${prefix}opentime
 • ${prefix}closetime
 • ${prefix}setsubjek
 • ${prefix}setdesk
 • ${prefix}setppgc
 • ${prefix}delppgc
 • ${prefix}getnamagc
 • ${prefix}getdeskgc
 • ${prefix}getppgc
 • ${prefix}getname
 • ${prefix}getpp
 • ${prefix}infogc
 • ${prefix}topglobal
 • ${prefix}toplocal
 • ${prefix}leavegc
 • ${prefix}quoted
 • ${prefix}antilink
 • ${prefix}antilinkgc
 • ${prefix}hidetag
 • ${prefix}totag
 • ${prefix}del2
 • ${prefix}mute
 • ${prefix}afk
 • ${prefix}liston
 
╭─「 *GAMES MENU* 」
 • ${prefix}family100
 • ${prefix}suitpvp
 • ${prefix}tictactoe
 • ${prefix}delttt
 • ${prefix}petakbom
 • ${prefix}delpetakbom
 • ${prefix}casino
 • ${prefix}delcasino
 • ${prefix}werewolf
 • ${prefix}wikwik
 • ${prefix}ngojek
 • ${prefix}tebakgambar
 • ${prefix}tebakkalimat
 • ${prefix}tebakkata
 • ${prefix}tebaklirik
 • ${prefix}tebakanime
 • ${prefix}tebaklagu
 • ${prefix}kuis
 • ${prefix}tebakkimia
 • ${prefix}tebakbendera
 • ${prefix}siapakahaku
 • ${prefix}asahotak
 • ${prefix}susukata
 • ${prefix}caklontong
 • ${prefix}math
 • ${prefix}tebakgame
 • ${prefix}slot
 
╭─「 *STORE MENU* 」
 • ${prefix}tambah
 • ${prefix}kurang
 • ${prefix}kali
 • ${prefix}bagi
 • ${prefix}buygold
 • ${prefix}buysaldo
 • ${prefix}buy1gb
 • ${prefix}buy2gb
 • ${prefix}buy3gb
 • ${prefix}buy4gb
 • ${prefix}buy5gb
 • ${prefix}list
 • ${prefix}addlist
 • ${prefix}dellist
 • ${prefix}update
 • ${prefix}addsewa
 • ${prefix}delsewa
 • ${prefix}ceksewa
 • ${prefix}listsewa
 • ${prefix}addproduk
 • ${prefix}delproduk
 • ${prefix}updateproduk
 • ${prefix}listproduk
 • ${prefix}diskon
 • ${prefix}restok
 • ${prefix}beliproduk
 • ${prefix}confirm
 • ${prefix}cancel
 • ${prefix}thistory
 • ${prefix}deposit
 • ${prefix}batal-beli
 • ${prefix}buysc
 
╭─「 *MENFES MENU* 」
 • ${prefix}anonymous
 • ${prefix}start
 • ${prefix}mulai
 • ${prefix}leave
 • ${prefix}keluar
 • ${prefix}next
 • ${prefix}lanjut
 • ${prefix}confess
 • ${prefix}menfess
 • ${prefix}balasmenfess
 • ${prefix}tolakmenfess
 • ${prefix}stopmenfess
 
╭─「 *CPANEL MENU* 」
 • ${prefix}listserver
 • ${prefix}delserver
 • ${prefix}listuser
 • ${prefix}deluser
 • ${prefix}addadmin
 • ${prefix}deladmin
 • ${prefix}listadmin
 • ${prefix}1gb
 • ${prefix}2gb
 • ${prefix}3gb
 • ${prefix}4gb
 • ${prefix}5gb
 • ${prefix}6gb
 • ${prefix}7gb
 • ${prefix}8gb
 • ${prefix}9gb
 • ${prefix}10gb
 • ${prefix}unli
 • ${prefix}suspend
 • ${prefix}unsuspend
 • ${prefix}reinstall
 • ${prefix}startsrv
 • ${prefix}stopsrv
 • ${prefix}restartsrv
 
╭─「 *DIGITAL OCEAN* 」
 • ${prefix}sisadroplet
 • ${prefix}deldroplet
 • ${prefix}cekdroplet
 • ${prefix}listdroplet
 • ${prefix}vps1g1c
 • ${prefix}vps1g2c
 • ${prefix}vps2g2c
 • ${prefix}vps4g2c
 • ${prefix}vps8g4c
 • ${prefix}turnon
 • ${prefix}turnoff
 • ${prefix}restartvps
 • ${prefix}rebuild
 • ${prefix}sendvps
 
╭─「 *NGEPUSH MENU* 」
 • ${prefix}pushkontak
 • ${prefix}pushkontak2
 • ${prefix}pushkontakid
 • ${prefix}pushkontakgc
 • ${prefix}pushkontakidjd
 • ${prefix}pushkontakgcjd
 • ${prefix}savecontact
 • ${prefix}savecontact2
 • ${prefix}save
 • ${prefix}cekidgc
 • ${prefix}listgc
 
╭─「 *PPOB INDONESIA* 」
 • ${prefix}topup-dana
 • ${prefix}topup-gopay
 • ${prefix}topup-ovo
 • ${prefix}pulsa-axis
 • ${prefix}pulsa-indosat
 • ${prefix}pulsa-tsel
 • ${prefix}pulsa-tri
 • ${prefix}pulsa-xl
 • ${prefix}tshopeepay
 • ${prefix}dff5
 • ${prefix}dff12
 • ${prefix}dff50
 • ${prefix}dff70
 • ${prefix}dff100
 • ${prefix}dff140
 • ${prefix}dff210
 • ${prefix}dff300
 • ${prefix}dff355
 • ${prefix}dff500
 • ${prefix}dff720
 • ${prefix}dml5
 • ${prefix}dml12
 • ${prefix}dml19
 • ${prefix}dml56
 • ${prefix}dml100
 • ${prefix}dml170
 • ${prefix}dml240
 • ${prefix}dml301
 • ${prefix}dana5k
 • ${prefix}dana10k
 • ${prefix}dana15k
 • ${prefix}dana30k
 • ${prefix}dana35k
 • ${prefix}dana40k
 • ${prefix}dana50k
 • ${prefix}dana100k
 • ${prefix}gopay5k
 • ${prefix}gopay10k
 • ${prefix}gopay15k
 • ${prefix}gopay30k
 • ${prefix}gopay35k
 • ${prefix}gopay40k
 • ${prefix}gopay50k
 • ${prefix}gopay100k
 
╭─「 *DONLOD MENU* 」
 • ${prefix}mediafire
 • ${prefix}tiktok
 • ${prefix}facebook
 • ${prefix}instagram
 • ${prefix}twitter
 • ${prefix}capcut
 • ${prefix}gdrive
 • ${prefix}tinyurl
 • ${prefix}gitclone
 • ${prefix}happymod
 • ${prefix}xvideodl
 • ${prefix}xnxxdl
 
╭─「 *CHATAI MENU* 」
 • ${prefix}aspirai
 • ${prefix}ai2
 • ${prefix}lum
 • ${prefix}thomas
 • ${prefix}adam
 • ${prefix}boy
 • ${prefix}simi
 • ${prefix}luminai
 • ${prefix}min
 • ${prefix}gpt
 • ${prefix}aspir
 • ${prefix}bochi
 • ${prefix}lora
 • ${prefix}bowo
 • ${prefix}gptgo
 • ${prefix}blackbox
 
╭─「 *SEARCH MENU* 」
 • ${prefix}playstore
 • ${prefix}google
 • ${prefix}gimage
 • ${prefix}ytsearch
 • ${prefix}play
 • ${prefix}video
 • ${prefix}audio
 • ${prefix}ytmp4
 • ${prefix}ytmp3
 • ${prefix}ttsearch
 • ${prefix}ttget
 • ${prefix}spotifys
 • ${prefix}pin
 • ${prefix}news
 • ${prefix}wiki
 • ${prefix}npms
 • ${prefix}lirik
 • ${prefix}xvideos
 • ${prefix}xnxxs
 • ${prefix}resep
 • ${prefix}bacaresep
 • ${prefix}infocuaca
 • ${prefix}infogempa
 • ${prefix}kalender
 • ${prefix}ppcouple
 • ${prefix}jarak
 • ${prefix}jadwaltv
 
╭─「 *NSFW MENU* 」
 • ${prefix}nsfw
 • ${prefix}waifu
 • ${prefix}neko
 • ${prefix}shinobu
 • ${prefix}megumin
 • ${prefix}bully
 • ${prefix}cuddle
 • ${prefix}cry
 • ${prefix}hug
 • ${prefix}awoo
 • ${prefix}kiss
 • ${prefix}lick
 • ${prefix}pat
 • ${prefix}smug
 • ${prefix}bonk
 • ${prefix}yeet
 • ${prefix}blush
 • ${prefix}smile
 • ${prefix}wave
 • ${prefix}highfive
 • ${prefix}handhold
 • ${prefix}nom
 • ${prefix}bite
 • ${prefix}glomp
 • ${prefix}slap
 • ${prefix}kill
 • ${prefix}kick
 • ${prefix}happy
 • ${prefix}wink
 • ${prefix}poke
 • ${prefix}dance
 • ${prefix}cringe
 • ${prefix}trap
 • ${prefix}blowjob
 • ${prefix}hentai
 • ${prefix}boobs
 • ${prefix}ass
 • ${prefix}pussy
 • ${prefix}thighs
 • ${prefix}lesbian
 • ${prefix}lewdneko
 • ${prefix}cum
 
╭─「 *EPHOTO MENU* 」
 • ${prefix}glitchtext
 • ${prefix}writetext
 • ${prefix}advancedglow
 • ${prefix}typographytext
 • ${prefix}pixelglitch
 • ${prefix}neonglitch
 • ${prefix}flagtext
 • ${prefix}flag3dtext
 • ${prefix}deletingtext
 • ${prefix}blackpinkstyle
 • ${prefix}glowingtext
 • ${prefix}underwatertext
 • ${prefix}logomaker
 • ${prefix}cartoonstyle
 • ${prefix}papercutstyle
 • ${prefix}watercolortext
 • ${prefix}effectclouds
 • ${prefix}blackpinklogo
 • ${prefix}gradienttext
 • ${prefix}summerbeach
 • ${prefix}luxurygold
 • ${prefix}multicoloredneon
 • ${prefix}sandsummer
 • ${prefix}galaxywallpaper
 • ${prefix}1917style
 • ${prefix}makingneon
 • ${prefix}royaltext
 • ${prefix}freecreate
 • ${prefix}galaxystyle
 • ${prefix}lighteffects
 
╭─「 *CECAN MENU* 」
 • ${prefix}hijaber
 • ${prefix}jeni
 • ${prefix}jiso
 • ${prefix}justina
 • ${prefix}rose
 • ${prefix}ryujin
 • ${prefix}malaysia
 • ${prefix}vietnam
 • ${prefix}korea
 • ${prefix}indonesia
 • ${prefix}japan
 • ${prefix}thailand
 • ${prefix}china
 
╭─「 *COGAN MENU* 」
 • ${prefix}wuyifan
 • ${prefix}suga
 • ${prefix}parkchanyeol
 • ${prefix}ohsehun
 • ${prefix}luhan
 • ${prefix}kimtaehyung
 • ${prefix}kimsoek
 • ${prefix}kimnanjoon
 • ${prefix}kimminseok
 • ${prefix}kimjunmyeon
 • ${prefix}kimjong
 • ${prefix}kimjondae
 • ${prefix}jungkook
 • ${prefix}jimin
 • ${prefix}jhope
 • ${prefix}huangzitao
 • ${prefix}dohkyungsoo
 • ${prefix}baekhyung
 
╭─「 *TOOLS MENU* 」
 • ${prefix}tobase64
 • ${prefix}toori
 • ${prefix}enc
 • ${prefix}enc2
 • ${prefix}noenc
 • ${prefix}toraw
 • ${prefix}togh
 • ${prefix}nuliskanan
 • ${prefix}nuliskiri
 • ${prefix}foliokanan
 • ${prefix}foliokiri
 • ${prefix}beauty
 • ${prefix}flatten
 • ${prefix}cfps
 • ${prefix}setspeed
 • ${prefix}totxt
 • ${prefix}get
 • ${prefix}ocr
 
╭─「 *VOICE MENU* 」
 • ${prefix}bass
 • ${prefix}blown
 • ${prefix}deep
 • ${prefix}earrape
 • ${prefix}fast
 • ${prefix}fat
 • ${prefix}nightcore
 • ${prefix}reverse
 • ${prefix}robot
 • ${prefix}slow
 • ${prefix}smooth
 • ${prefix}tupai
 • ${prefix}echo
 • ${prefix}flanger
 • ${prefix}vaporwave
 • ${prefix}treble
 • ${prefix}vibrato
 • ${prefix}distortion
 • ${prefix}karaoke
 • ${prefix}chipmunk
 
╭─「 *FUN MENU* 」
 • ${prefix}apakah
 • ${prefix}bisakah
 • ${prefix}kapankah
 • ${prefix}cekganteng
 • ${prefix}cekcantik
 • ${prefix}cekgay
 • ${prefix}ceklesbi
 • ${prefix}ceksifat
 • ${prefix}cekhoby
 • ${prefix}cekjodoh
 
╭─「 *ISLAMIC MENU* 」
 • ${prefix}jadwalsholat
 • ${prefix}asmaulhusna
 • ${prefix}niatsholat
 • ${prefix}surah
 • ${prefix}berdoa
 • ${prefix}gislam
 • ${prefix}kataislam
 • ${prefix}pantunislam
 
╭─「 *MAKER MENU* 」
 • ${prefix}txt2img
 • ${prefix}txt2imgv2
 • ${prefix}txt2imgv3
 • ${prefix}txt2imgv4
 • ${prefix}txt2imgv5
 • ${prefix}txt2imgv6
 • ${prefix}emojimix
 • ${prefix}attp
 • ${prefix}ttp
 • ${prefix}brat
 
╭─「 *NOKOS MENU* 」
 • ${prefix}cekip
 • ${prefix}buynokos
 • ${prefix}listapk
 • ${prefix}ceksms
 • ${prefix}sendsms
 • ${prefix}cekapk
 • ${prefix}negara
 • ${prefix}resend
 • ${prefix}batal
 • ${prefix}deposit
 • ${prefix}point 
 • ${prefix}nokos_telkomsel 
 • ${prefix}nokos_axis 
 • ${prefix}nokos_three 
 • ${prefix}nokos_indosat
 • ${prefix}nokos_smartfren
 
╭─「 *OTHERS MENU* 」
 • ${prefix}jadibot
 • ${prefix}stopjadibot
 • ${prefix}listjadibot
 • ${prefix}ceknickff
 • ${prefix}ceknickml
 • ${prefix}hdimg
 • ${prefix}recolor
 • ${prefix}dehaze
 • ${prefix}hdvid
 • ${prefix}tourl
 • ${prefix}ssweb
 • ${prefix}nobg
 • ${prefix}resize
 • ${prefix}qcstik
 • ${prefix}qckode
 • ${prefix}stiker
 • ${prefix}smeme
 • ${prefix}swm
 • ${prefix}gtts
 • ${prefix}readvo
 • ${prefix}getvideo
 • ${prefix}getmusic
 • ${prefix}cekkhodam
 • ${prefix}toimg
 • ${prefix}tomp3
 • ${prefix}tovn
 • ${prefix}listpc
 • ${prefix}translate
 • ${prefix}listbahasa
 • ${prefix}toanime
 • ${prefix}toreal
 • ${prefix}ytkomen
 • ${prefix}carbon
 • ${prefix}hitung
 • ${prefix}whatmusic
 • ${prefix}stcrandom
 • ${prefix}kode
╰────────────`;

        let menuBtns = [
          {
            name: "single_select",
            buttonParamsJson: JSON.stringify({
              title: "📋 Pilih Kategori Menu",
              sections: [
                {
                  title: "Menu Utama",
                  rows: [
                    { title: "🏠 Menu Utama", id: `${prefix}menu` },
                    { title: "📋 Main Menu", id: `${prefix}mainmenu` },
                    { title: "👑 Owner Menu", id: `${prefix}ownermenu` },
                    { title: "👥 Group Menu", id: `${prefix}groupmenu` }
                  ]
                },
                {
                  title: "Games & Store",
                  rows: [
                    { title: "🎮 Games Menu", id: `${prefix}gamesmenu` },
                    { title: "🛒 Store Menu", id: `${prefix}storemenu` }
                  ]
                },
                {
                  title: "Download & Tools",
                  rows: [
                    { title: "📥 Download Menu", id: `${prefix}donlodmenu` },
                    { title: "🔧 Tools Menu", id: `${prefix}toolsmenu` },
                    { title: "🔍 Search Menu", id: `${prefix}searchmenu` }
                  ]
                }
              ]
            })
          },
          {
            name: "cta_url",
            buttonParamsJson: JSON.stringify({
              display_text: "👥 Join Group",
              url: global.sgc,
              merchant_url: global.sgc
            })
          }
        ]
        await sendInteractiveMenu(m.chat, teks, menuBtns, m)
      }
        break

      case 'mainmenu':
      case 'mainmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let namaUser = db.data.users[m.sender]?.nama || "Pengguna";
        let teks = `┌────────────「 *${ucapanWaktu}* 」
│ 👋 *Halo ${namaUser}!*
│ 🤖 *Bot*: ${global.botname}
│ 👑 *Owner*: ${global.ownername}
│ 🎖️ *Role*: ${isOwner ? 'Owner' : isPremium ? 'Premium' : 'User'}
│ 🎫 *Limit*: ${cekLimit(m.sender)} Limit
╰────────────

╭─「 *MAIN MENU* 」
│ • ${prefix}regis
│ • ${prefix}unregis
│ • ${prefix}nickname
│ • ${prefix}setmenu
│ • ${prefix}setallmenu
│ • ${prefix}prefix
│ • ${prefix}infome
│ • ${prefix}infobot
│ • ${prefix}channel
│ • ${prefix}script
│ • ${prefix}credit
│ • ${prefix}qris
│ • ${prefix}gold
│ • ${prefix}saldo
│ • ${prefix}limit
│ • ${prefix}cekgold
│ • ${prefix}ceksaldo
│ • ${prefix}ceklimit
│ • ${prefix}tfsaldo
│ • ${prefix}owner
│ • ${prefix}ping
│ • ${prefix}runtime
│ • ${prefix}payment
│ • ${prefix}totalfitur
│ • ${prefix}saran
│ • ${prefix}ceksaran
│ • ${prefix}report
│ • ${prefix}reply
│ • ${prefix}reports
│ • ${prefix}delreports
│ • ${prefix}cekreports
│ • ${prefix}del
╰────────────`;

        let menuBtns = [
          {
            name: "single_select",
            buttonParamsJson: JSON.stringify({
              title: "📋 Menu Lainnya",
              sections: [
                {
                  title: "Navigasi Menu",
                  rows: [
                    { title: "🏠 Menu Utama", id: `${prefix}menu` },
                    { title: "👑 Owner Menu", id: `${prefix}ownermenu` },
                    { title: "👥 Group Menu", id: `${prefix}groupmenu` },
                    { title: "📜 All Menu", id: `${prefix}allmenu` }
                  ]
                }
              ]
            })
          },
          {
            name: "cta_url",
            buttonParamsJson: JSON.stringify({
              display_text: "👥 Join Group",
              url: global.sgc,
              merchant_url: global.sgc
            })
          }
        ]
        await sendInteractiveMenu(m.chat, teks, menuBtns, m)
      }
        break

      case 'ownermenu':
      case 'ownermenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let namaUser = db.data.users[m.sender]?.nama || "Pengguna";
        let teks = `┌────────────「 *${ucapanWaktu}* 」
│ 👋 *Halo ${namaUser}!*
│ 🤖 *Bot*: ${global.botname}
│ 👑 *Owner*: ${global.ownername}
│ 🎖️ *Role*: ${isOwner ? 'Owner' : isPremium ? 'Premium' : 'User'}
│ 🎫 *Limit*: ${cekLimit(m.sender)} Limit
╰────────────

╭─「 *OWNER MENU* 」
│ • ${prefix}addcase
│ • ${prefix}delcase
│ • ${prefix}getcase
│ • ${prefix}cekcase
│ • ${prefix}listcase
│ • ${prefix}addfunc
│ • ${prefix}delfunc
│ • ${prefix}getfunc
│ • ${prefix}cekfunc
│ • ${prefix}addlet
│ • ${prefix}dellet
│ • ${prefix}getlet
│ • ${prefix}addconst
│ • ${prefix}getdep
│ • ${prefix}gantifile
│ • ${prefix}sendfitur
│ • ${prefix}backup
│ • ${prefix}getsession
│ • ${prefix}delsession
│ • ${prefix}ambilsc
│ • ${prefix}sendsc
│ • ${prefix}addres
│ • ${prefix}delres
│ • ${prefix}listres
│ • ${prefix}addprem
│ • ${prefix}delprem
│ • ${prefix}listprem
│ • ${prefix}addowner
│ • ${prefix}delowner
│ • ${prefix}listowner
│ • ${prefix}addgold
│ • ${prefix}mingold
│ • ${prefix}addsaldo
│ • ${prefix}minsaldo
│ • ${prefix}addlimit
│ • ${prefix}minlimit
│ • ${prefix}sampah
│ • ${prefix}delsampah
│ • ${prefix}delsampah2
│ • ${prefix}clearsesi
│ • ${prefix}getdb
│ • ${prefix}getfolder
│ • ${prefix}getfile
│ • ${prefix}getfile2
│ • ${prefix}addfolder
│ • ${prefix}addfile
│ • ${prefix}delfolder
│ • ${prefix}delfile
│ • ${prefix}bcgc
│ • ${prefix}bcimg
│ • ${prefix}bcvid
│ • ${prefix}bcsl
│ • ${prefix}adduserdb
│ • ${prefix}deluserdb
│ • ${prefix}block
│ • ${prefix}unblock
│ • ${prefix}listblock
│ • ${prefix}public
│ • ${prefix}self
│ • ${prefix}restart
│ • ${prefix}join
│ • ${prefix}setnamabot
│ • ${prefix}setbiobot
│ • ${prefix}setppbot
│ • ${prefix}delppbot
│ • ${prefix}autotyping
│ • ${prefix}autoread
│ • ${prefix}autobio
│ • ${prefix}anticall
│ • ${prefix}antispam
│ • ${prefix}antibot
│ • ${prefix}ban
│ • ${prefix}unban
│ • ${prefix}listban
│ • ${prefix}creategc
│ • ${prefix}addexc
│ • ${prefix}delexc
│ • ${prefix}listexc
│ • ${prefix}read
│ • ${prefix}gh
╰────────────`;

        let menuBtns = [
          {
            name: "single_select",
            buttonParamsJson: JSON.stringify({
              title: "📋 Menu Lainnya",
              sections: [
                {
                  title: "Navigasi Menu",
                  rows: [
                    { title: "🏠 Menu Utama", id: `${prefix}menu` },
                    { title: "📋 Main Menu", id: `${prefix}mainmenu` },
                    { title: "👥 Group Menu", id: `${prefix}groupmenu` },
                    { title: "📜 All Menu", id: `${prefix}allmenu` }
                  ]
                }
              ]
            })
          },
          {
            name: "cta_url",
            buttonParamsJson: JSON.stringify({
              display_text: "👥 Join Group",
              url: global.sgc,
              merchant_url: global.sgc
            })
          }
        ]
        await sendInteractiveMenu(m.chat, teks, menuBtns, m)
      }
        break

      case 'grupmenu':
      case 'grupmenu-v':
      case 'groupmenu':
      case 'groupmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let namaUser = db.data.users[m.sender]?.nama || "Pengguna";
        let teks = `┌────────────「 *${ucapanWaktu}* 」
│ 👋 *Halo ${namaUser}!*
│ 🤖 *Bot*: ${global.botname}
│ 👑 *Owner*: ${global.ownername}
│ 🎖️ *Role*: ${isOwner ? 'Owner' : isPremium ? 'Premium' : 'User'}
│ 🎫 *Limit*: ${cekLimit(m.sender)} Limit
╰────────────

╭─「 *GROUP MENU* 」
│ • ${prefix}add
│ • ${prefix}kick
│ • ${prefix}linkgc
│ • ${prefix}revoke
│ • ${prefix}promote
│ • ${prefix}demote
│ • ${prefix}open
│ • ${prefix}close
│ • ${prefix}opentime
│ • ${prefix}closetime
│ • ${prefix}setsubjek
│ • ${prefix}setdesk
│ • ${prefix}setppgc
│ • ${prefix}delppgc
│ • ${prefix}getnamagc
│ • ${prefix}getdeskgc
│ • ${prefix}getppgc
│ • ${prefix}getname
│ • ${prefix}getpp
│ • ${prefix}infogc
│ • ${prefix}topglobal
│ • ${prefix}toplocal
│ • ${prefix}leavegc
│ • ${prefix}quoted
│ • ${prefix}antilink
│ • ${prefix}antilinkgc
│ • ${prefix}hidetag
│ • ${prefix}totag
│ • ${prefix}del2
│ • ${prefix}mute
│ • ${prefix}afk
│ • ${prefix}liston
╰────────────`;

        let menuBtns = [
          {
            name: "single_select",
            buttonParamsJson: JSON.stringify({
              title: "📋 Menu Lainnya",
              sections: [
                {
                  title: "Navigasi Menu",
                  rows: [
                    { title: "🏠 Menu Utama", id: `${prefix}menu` },
                    { title: "📋 Main Menu", id: `${prefix}mainmenu` },
                    { title: "👑 Owner Menu", id: `${prefix}ownermenu` },
                    { title: "📜 All Menu", id: `${prefix}allmenu` }
                  ]
                }
              ]
            })
          },
          {
            name: "cta_url",
            buttonParamsJson: JSON.stringify({
              display_text: "👥 Join Group",
              url: global.sgc,
              merchant_url: global.sgc
            })
          }
        ]
        await sendInteractiveMenu(m.chat, teks, menuBtns, m)
      }
        break

      case 'gamemenu':
      case 'gamemenu-v':
      case 'gamesmenu':
      case 'gamesmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let namaUser = db.data.users[m.sender]?.nama || "Pengguna";
        let teks = `┌────────────「 *${ucapanWaktu}* 」
│ 👋 *Halo ${namaUser}!*
│ 🤖 *Bot*: ${global.botname}
│ 👑 *Owner*: ${global.ownername}
│ 🎖️ *Role*: ${isOwner ? 'Owner' : isPremium ? 'Premium' : 'User'}
│ 🎫 *Limit*: ${cekLimit(m.sender)} Limit
╰────────────

╭─「 *GAMES MENU* 」
│ • ${prefix}family100
│ • ${prefix}suitpvp
│ • ${prefix}tictactoe
│ • ${prefix}delttt
│ • ${prefix}petakbom
│ • ${prefix}delpetakbom
│ • ${prefix}casino
│ • ${prefix}delcasino
│ • ${prefix}werewolf
│ • ${prefix}wikwik
│ • ${prefix}ngojek
│ • ${prefix}tebakgambar
│ • ${prefix}tebakkalimat
│ • ${prefix}tebakkata
│ • ${prefix}tebaklirik
│ • ${prefix}tebakanime
│ • ${prefix}tebaklagu
│ • ${prefix}kuis
│ • ${prefix}tebakkimia
│ • ${prefix}tebakbendera
│ • ${prefix}siapakahaku
│ • ${prefix}asahotak
│ • ${prefix}susukata
│ • ${prefix}caklontong
│ • ${prefix}math
│ • ${prefix}tebakgame
│ • ${prefix}slot
╰────────────`;

        let menuBtns = [
          {
            name: "single_select",
            buttonParamsJson: JSON.stringify({
              title: "📋 Menu Lainnya",
              sections: [
                {
                  title: "Navigasi Menu",
                  rows: [
                    { title: "🏠 Menu Utama", id: `${prefix}menu` },
                    { title: "🛒 Store Menu", id: `${prefix}storemenu` },
                    { title: "🎨 Fun Menu", id: `${prefix}funmenu` },
                    { title: "📜 All Menu", id: `${prefix}allmenu` }
                  ]
                }
              ]
            })
          },
          {
            name: "cta_url",
            buttonParamsJson: JSON.stringify({
              display_text: "👥 Join Group",
              url: global.sgc,
              merchant_url: global.sgc
            })
          }
        ]
        await sendInteractiveMenu(m.chat, teks, menuBtns, m)
      }
        break

      case 'storemenu':
      case 'storemenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let namaUser = db.data.users[m.sender]?.nama || "Pengguna";
        let teks = `┌────────────「 *${ucapanWaktu}* 」
│ 👋 *Halo ${namaUser}!*
│ 🤖 *Bot*: ${global.botname}
│ 👑 *Owner*: ${global.ownername}
│ 🎖️ *Role*: ${isOwner ? 'Owner' : isPremium ? 'Premium' : 'User'}
│ 🎫 *Limit*: ${cekLimit(m.sender)} Limit
╰────────────

╭─「 *STORE MENU* 」
│ • ${prefix}tambah
│ • ${prefix}kurang
│ • ${prefix}kali
│ • ${prefix}bagi
│ • ${prefix}buygold
│ • ${prefix}buysaldo
│ • ${prefix}buy1gb
│ • ${prefix}buy2gb
│ • ${prefix}buy3gb
│ • ${prefix}buy4gb
│ • ${prefix}buy5gb
│ • ${prefix}list
│ • ${prefix}addlist
│ • ${prefix}dellist
│ • ${prefix}update
│ • ${prefix}addsewa
│ • ${prefix}delsewa
│ • ${prefix}ceksewa
│ • ${prefix}listsewa
│ • ${prefix}addproduk
│ • ${prefix}delproduk
│ • ${prefix}updateproduk
│ • ${prefix}listproduk
│ • ${prefix}diskon
│ • ${prefix}restok
│ • ${prefix}beliproduk
│ • ${prefix}confirm
│ • ${prefix}cancel
│ • ${prefix}thistory
│ • ${prefix}deposit
│ • ${prefix}batal-beli
│ • ${prefix}buysc
╰────────────`;

        let menuBtns = [
          {
            name: "single_select",
            buttonParamsJson: JSON.stringify({
              title: "📋 Menu Lainnya",
              sections: [
                {
                  title: "Navigasi Menu",
                  rows: [
                    { title: "🏠 Menu Utama", id: `${prefix}menu` },
                    { title: "🎮 Games Menu", id: `${prefix}gamesmenu` },
                    { title: "🔧 Tools Menu", id: `${prefix}toolsmenu` },
                    { title: "📜 All Menu", id: `${prefix}allmenu` }
                  ]
                }
              ]
            })
          },
          {
            name: "cta_url",
            buttonParamsJson: JSON.stringify({
              display_text: "👥 Join Group",
              url: global.sgc,
              merchant_url: global.sgc
            })
          }
        ]
        await sendInteractiveMenu(m.chat, teks, menuBtns, m)
      }
        break

      case 'confesmenu':
      case 'confesmenu-v':
      case 'menfesmenu':
      case 'menfesmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *MENFES MENU* 」
 • ${prefix}anonymous
 • ${prefix}start
 • ${prefix}mulai
 • ${prefix}leave
 • ${prefix}keluar
 • ${prefix}next
 • ${prefix}lanjut
 • ${prefix}confess
 • ${prefix}menfess
 • ${prefix}balasmenfess
 • ${prefix}tolakmenfess
 • ${prefix}stopmenfess
 
aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'cpanelmenu':
      case 'cpanelmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *CPANEL MENU* 」
 • ${prefix}listserver
 • ${prefix}delserver
 • ${prefix}listuser
 • ${prefix}deluser
 • ${prefix}addadmin
 • ${prefix}deladmin
 • ${prefix}listadmin
 • ${prefix}1gb
 • ${prefix}2gb
 • ${prefix}3gb
 • ${prefix}4gb
 • ${prefix}5gb
 • ${prefix}6gb
 • ${prefix}7gb
 • ${prefix}8gb
 • ${prefix}9gb
 • ${prefix}10gb
 • ${prefix}unli
 • ${prefix}suspend
 • ${prefix}unsuspend
 • ${prefix}reinstall
 • ${prefix}startsrv
 • ${prefix}stopsrv
 • ${prefix}restartsrv
 
aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'digitalocean':
      case 'digitalocean-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *DIGITAL OCEAN* 」
 • ${prefix}sisadroplet
 • ${prefix}deldroplet
 • ${prefix}cekdroplet
 • ${prefix}listdroplet
 • ${prefix}vps1g1c
 • ${prefix}vps1g2c
 • ${prefix}vps2g2c
 • ${prefix}vps4g2c
 • ${prefix}vps8g4c
 • ${prefix}turnon
 • ${prefix}turnoff
 • ${prefix}restartvps
 • ${prefix}rebuild
 • ${prefix}sendvps
 
aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'pushmenu':
      case 'pushmenu-v':
      case 'ngepushmenu':
      case 'ngepushmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *NGEPUSH MENU* 」
 • ${prefix}pushkontak
 • ${prefix}pushkontak2
 • ${prefix}pushkontakid
 • ${prefix}pushkontakgc
 • ${prefix}pushkontakidjd
 • ${prefix}pushkontakgcjd
 • ${prefix}savecontact
 • ${prefix}savecontact2
 • ${prefix}save
 • ${prefix}cekidgc
 • ${prefix}listgc
 
aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'topupmenu':
      case 'topupmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

乂 ${monospace("TOPUP  MENU")}
 • ${prefix}getprofil
 • ${prefix}cekip
 • ${prefix}ceksaldoa
 • ${prefix}setprofit 
 • ${prefix}deposit
 • ${prefix}cekstatus
 • ${prefix}dbatal
 • ${prefix}cekharga
 • ${prefix}topup
 • ${prefix}cektransaksi 
 
aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'donlodmenu':
      case 'donlodmenu-v':
      case 'downloadmenu':
      case 'downloadmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *DONLOD MENU* 」
 • ${prefix}mediafire
 • ${prefix}tiktok
 • ${prefix}facebook
 • ${prefix}instagram
 • ${prefix}twitter
 • ${prefix}capcut
 • ${prefix}gdrive
 • ${prefix}tinyurl
 • ${prefix}gitclone
 • ${prefix}happymod
 • ${prefix}xvideodl
 • ${prefix}xnxxdl
 
aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'aimenu':
      case 'aimenu-v':
      case 'chataimenu':
      case 'chataimenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *CHATAI MENU* 」
 • ${prefix}aspirai
 • ${prefix}ai2
 • ${prefix}lum
 • ${prefix}thomas
 • ${prefix}adam
 • ${prefix}boy
 • ${prefix}simi
 • ${prefix}luminai
 • ${prefix}min
 • ${prefix}gpt
 • ${prefix}aspir
 • ${prefix}bochi
 • ${prefix}lora
 • ${prefix}bowo
 • ${prefix}gptgo
 • ${prefix}blackbox
 
aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'searchmenu':
      case 'searchmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *SEARCH MENU* 」
 • ${prefix}playstore
 • ${prefix}google
 • ${prefix}gimage
 • ${prefix}ytsearch
 • ${prefix}play
 • ${prefix}video
 • ${prefix}audio
 • ${prefix}ytmp4
 • ${prefix}ytmp3
 • ${prefix}ttsearch
 • ${prefix}ttget
 • ${prefix}spotifys
 • ${prefix}pin
 • ${prefix}news
 • ${prefix}wiki
 • ${prefix}npms
 • ${prefix}lirik
 • ${prefix}xvideos
 • ${prefix}xnxxs
 • ${prefix}resep
 • ${prefix}bacaresep
 • ${prefix}infocuaca
 • ${prefix}infogempa
 • ${prefix}kalender
 • ${prefix}ppcouple
 • ${prefix}jarak
 • ${prefix}jadwaltv

aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'nsfwmenu':
      case 'nsfwmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *NSFW MENU* 」
 • ${prefix}nsfw
 • ${prefix}waifu
 • ${prefix}neko
 • ${prefix}shinobu
 • ${prefix}megumin
 • ${prefix}bully
 • ${prefix}cuddle
 • ${prefix}cry
 • ${prefix}hug
 • ${prefix}awoo
 • ${prefix}kiss
 • ${prefix}lick
 • ${prefix}pat
 • ${prefix}smug
 • ${prefix}bonk
 • ${prefix}yeet
 • ${prefix}blush
 • ${prefix}smile
 • ${prefix}wave
 • ${prefix}highfive
 • ${prefix}handhold
 • ${prefix}nom
 • ${prefix}bite
 • ${prefix}glomp
 • ${prefix}slap
 • ${prefix}kill
 • ${prefix}kick
 • ${prefix}happy
 • ${prefix}wink
 • ${prefix}poke
 • ${prefix}dance
 • ${prefix}cringe
 • ${prefix}trap
 • ${prefix}blowjob
 • ${prefix}hentai
 • ${prefix}boobs
 • ${prefix}ass
 • ${prefix}pussy
 • ${prefix}thighs
 • ${prefix}lesbian
 • ${prefix}lewdneko
 • ${prefix}cum

aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'ephotomenu':
      case 'ephotomenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *EPHOTO MENU* 」
 • ${prefix}glitchtext
 • ${prefix}writetext
 • ${prefix}advancedglow
 • ${prefix}typographytext
 • ${prefix}pixelglitch
 • ${prefix}neonglitch
 • ${prefix}flagtext
 • ${prefix}flag3dtext
 • ${prefix}deletingtext
 • ${prefix}blackpinkstyle
 • ${prefix}glowingtext
 • ${prefix}underwatertext
 • ${prefix}logomaker
 • ${prefix}cartoonstyle
 • ${prefix}papercutstyle
 • ${prefix}watercolortext
 • ${prefix}effectclouds
 • ${prefix}blackpinklogo
 • ${prefix}gradienttext
 • ${prefix}summerbeach
 • ${prefix}luxurygold
 • ${prefix}multicoloredneon
 • ${prefix}sandsummer
 • ${prefix}galaxywallpaper
 • ${prefix}1917style
 • ${prefix}makingneon
 • ${prefix}royaltext
 • ${prefix}freecreate
 • ${prefix}galaxystyle
 • ${prefix}lighteffects

aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'cecanmenu':
      case 'cecanmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *CECAN MENU* 」
 • ${prefix}hijaber
 • ${prefix}jeni
 • ${prefix}jiso
 • ${prefix}justina
 • ${prefix}rose
 • ${prefix}ryujin
 • ${prefix}malaysia
 • ${prefix}vietnam
 • ${prefix}korea
 • ${prefix}indonesia
 • ${prefix}japan
 • ${prefix}thailand
 • ${prefix}china

aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'coganmenu':
      case 'coganmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *COGAN MENU* 」
 • ${prefix}wuyifan
 • ${prefix}suga
 • ${prefix}parkchanyeol
 • ${prefix}ohsehun
 • ${prefix}luhan
 • ${prefix}kimtaehyung
 • ${prefix}kimsoek
 • ${prefix}kimnanjoon
 • ${prefix}kimminseok
 • ${prefix}kimjunmyeon
 • ${prefix}kimjong
 • ${prefix}kimjondae
 • ${prefix}jungkook
 • ${prefix}jimin
 • ${prefix}jhope
 • ${prefix}huangzitao
 • ${prefix}dohkyungsoo
 • ${prefix}baekhyung

aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'toolsmenu':
      case 'toolsmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let namaUser = db.data.users[m.sender]?.nama || "Pengguna";
        let teks = `┌────────────「 *${ucapanWaktu}* 」
│ 👋 *Halo ${namaUser}!*
│ 🤖 *Bot*: ${global.botname}
│ 👑 *Owner*: ${global.ownername}
│ 🎖️ *Role*: ${isOwner ? 'Owner' : isPremium ? 'Premium' : 'User'}
│ 🎫 *Limit*: ${cekLimit(m.sender)} Limit
╰────────────

╭─「 *TOOLS MENU* 」
│ • ${prefix}tobase64
│ • ${prefix}toori
│ • ${prefix}enc
│ • ${prefix}enc2
│ • ${prefix}noenc
│ • ${prefix}toraw
│ • ${prefix}togh
│ • ${prefix}nuliskanan
│ • ${prefix}nuliskiri
│ • ${prefix}foliokanan
│ • ${prefix}foliokiri
│ • ${prefix}beauty
│ • ${prefix}flatten
│ • ${prefix}cfps
│ • ${prefix}setspeed
│ • ${prefix}totxt
│ • ${prefix}get
│ • ${prefix}ocr
╰────────────`;

        let menuBtns = [
          {
            name: "single_select",
            buttonParamsJson: JSON.stringify({
              title: "📋 Menu Lainnya",
              sections: [
                {
                  title: "Navigasi Menu",
                  rows: [
                    { title: "🏠 Menu Utama", id: `${prefix}menu` },
                    { title: "📥 Download Menu", id: `${prefix}donlodmenu` },
                    { title: "🔍 Search Menu", id: `${prefix}searchmenu` },
                    { title: "📜 All Menu", id: `${prefix}allmenu` }
                  ]
                }
              ]
            })
          },
          {
            name: "cta_url",
            buttonParamsJson: JSON.stringify({
              display_text: "👥 Join Group",
              url: global.sgc,
              merchant_url: global.sgc
            })
          }
        ]
        await sendInteractiveMenu(m.chat, teks, menuBtns, m)
      }
        break

      case 'voicemenu':
      case 'voicemenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *VOICE MENU* 」
 • ${prefix}bass
 • ${prefix}blown
 • ${prefix}deep
 • ${prefix}earrape
 • ${prefix}fast
 • ${prefix}fat
 • ${prefix}nightcore
 • ${prefix}reverse
 • ${prefix}robot
 • ${prefix}slow
 • ${prefix}smooth
 • ${prefix}tupai
 • ${prefix}echo
 • ${prefix}flanger
 • ${prefix}vaporwave
 • ${prefix}treble
 • ${prefix}vibrato
 • ${prefix}distortion
 • ${prefix}karaoke
 • ${prefix}chipmunk
 
aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'funmenu':
      case 'funmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *FUN MENU* 」
 • ${prefix}apakah
 • ${prefix}bisakah
 • ${prefix}kapankah
 • ${prefix}cekganteng
 • ${prefix}cekcantik
 • ${prefix}cekgay
 • ${prefix}ceklesbi
 • ${prefix}ceksifat
 • ${prefix}cekhoby
 • ${prefix}cekjodoh
 
aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'islamicmenu':
      case 'islamicmenu-v':
      case 'islammenu':
      case 'islammenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *ISLAMIC MENU* 」
 • ${prefix}jadwalsholat
 • ${prefix}asmaulhusna
 • ${prefix}niatsholat
 • ${prefix}surah
 • ${prefix}berdoa
 • ${prefix}gislam
 • ${prefix}kataislam
 • ${prefix}pantunislam
 
aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'makermenu':
      case 'makermenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *MAKER MENU* 」
 • ${prefix}txt2img
 • ${prefix}txt2imgv2
 • ${prefix}txt2imgv3
 • ${prefix}txt2imgv4
 • ${prefix}txt2imgv5
 • ${prefix}txt2imgv6
 • ${prefix}emojimix
 • ${prefix}attp
 • ${prefix}ttp
 • ${prefix}brat
 
aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'nokosmenu':
      case 'nokosmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            break;
          }
        }

        preact();
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *NOKOS MENU* 」
 • ${prefix}cekip
 • ${prefix}buynokos
 • ${prefix}listapk
 • ${prefix}ceksms
 • ${prefix}sendsms
 • ${prefix}cekapk
 • ${prefix}negara
 • ${prefix}resend
 • ${prefix}batal
 • ${prefix}deposit
 • ${prefix}point 
 • ${prefix}nokos_telkomsel 
 • ${prefix}nokos_axis 
 • ${prefix}nokos_three 
 • ${prefix}nokos_indosat
 • ${prefix}nokos_smartfren

aspir-v${version} Offc version`;

        sendMenuWithImage(m.chat, teks, m)
      }
        break;

      case 'othermenu':
      case 'othermenu-v':
      case 'othersmenu':
      case 'othersmenu-v': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let teks = `${ucapanWaktu} ${db.data.users[m.sender].nama} 👋

╭─「 *OTHERS MENU* 」
 • ${prefix}jadibot
 • ${prefix}stopjadibot
 • ${prefix}listjadibot
 • ${prefix}ceknickff
 • ${prefix}ceknickml
 • ${prefix}hdimg
 • ${prefix}recolor
 • ${prefix}dehaze
 • ${prefix}hdvid
 • ${prefix}tourl
 • ${prefix}ssweb
 • ${prefix}nobg
 • ${prefix}resize
 • ${prefix}qcstik
 • ${prefix}qckode
 • ${prefix}stiker
 • ${prefix}smeme
 • ${prefix}swm
 • ${prefix}gtts
 • ${prefix}readvo
 • ${prefix}getvideo
 • ${prefix}getmusic
 • ${prefix}cekkhodam
 • ${prefix}toimg
 • ${prefix}tomp3
 • ${prefix}tovn
 • ${prefix}listpc
 • ${prefix}translate
 • ${prefix}listbahasa
 • ${prefix}toanime
 • ${prefix}toreal
 • ${prefix}ytkomen
 • ${prefix}carbon
 • ${prefix}hitung
 • ${prefix}whatmusic
 • ${prefix}stcrandom
 • ${prefix}kode
 
aspir-v${version} Offc version`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      // === Main Menu

      case 'daftar':
      case 'regis':
      case 'register': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (db.data.users[m.sender].daftar) return m.reply(`Kamu sudah terdaftar!`)
        if (!text) return m.reply(`*METODE DAFTAR*\n#1: ${command} -email youremail@gmail.com\n#2: ${command} -captcha\n#3: ${command} -auto`)
        if (args[0] === "-email" && args[1]) {
          const email = args[1];
          var otp = await randomNomor(1000, 9999);
          db.data.users[m.sender].otp = otp;
          db.data.users[m.sender].email = `${email}`
          try {
            const nodemailer = require('nodemailer')
            let transporter = nodemailer.createTransport({
              service: 'gmail',
              auth: {
                user: 'aspiraass@gmail.com',
                pass: 'cybh reuw atfc mome'
              }
            })

            let mailOptions = {
              from: 'aspir',
              to: email,
              subject: 'Kode Verifikasi OTP',
              html: `
  <div style="background-color: #ffffff; padding: 20px; font-family: Arial, sans-serif; color: #333;">
    <div style="max-width: 600px; margin: auto; background-color: #ffffff; padding: 20px; border-radius: 12px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);">
      
      <div style="text-align: center; margin-bottom: 20px;">
  <img src="${thumb2}" alt="gambar" style="width: 100%; max-width: 1280px; height: auto; border-radius: 12px; box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.2); border: 3px solid #9C5CCE;" />
</div>

<div style="border-top: 2px solid #BA68C8; margin: 20px 0;"></div>

<h2 style="text-align: center; color: #333; font-size: 24px;">Kode Verifikasi OTP</h2>
<p style="text-align: center; font-size: 18px; color: #333;">Kode OTP kamu adalah:</p>
<div style="text-align: center; font-size: 29px; font-weight: bold; color: #BA68C8; margin: 20px 0;">
  ${otp}
</div>

<div style="text-align: center; margin-top: 30px;">
  <a href="https://wa.me/+${global.botNumber}?text=${otp}" 
     style="display: inline-flex; justify-content: center; align-items: center; background-color: #9C5CCE; color: #fff; padding: 8px 20px; font-size: 24px; font-weight: bold; text-decoration: none; border-radius: 8px; box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.15);">

      <img src="https://pomf2.lain.la/f/59pqa98e.png" alt="logo WhatsApp" 
               style="width: 32px; height: 32px;">
        </a>
      </div>

      <p style="text-align: center; color: #666; font-size: 15px; margin-top: 20px;">Silakan masukkan kode ini di obrolan mu dengan aspir</p>

      <p style="text-align: center; color: #666; font-size: 15px;">Terima kasih.</p>
      <p style="text-align: center; color: #999; margin-top: 20px; font-size: 14px;">&copy; 2024 aspir. Seluruh hak cipta dilindungi.</p>
    </div>
  </div>
`
            }

            transporter.sendMail(mailOptions, (error, info) => {
              if (error) {
                console.log('Error: ' + error)
                m.reply('Gagal mengirim kode OTP ke email kamu')
              } else {
                m.reply('Kode OTP berhasil terkirim ke email kamu')
              }
            })
          } catch (err) {
            m.reply('Terjadi kesalahan saat mengirim email.')
          }
        } else if (args[0] === "-captcha") {
          var angka = await randomNomor(1000, 9999)
          db.data.users[m.sender].otp = angka
          db.data.users[m.sender].email = '-'
          try {
            const {
              CaptchaGenerator
            } = require("captcha-canvas");
            const captcha = new CaptchaGenerator()
              .setDimension(250, 450)
              .setCaptcha({
                text: `${angka}`,
                size: 60,
                color: "blue"
              })
              .setDecoy({
                opacity: 0.5
              })
              .setTrace({
                color: "blue"
              });
            const buffer = captcha.generateSync();
            const uploadFile = {
              upload: aspir.waUploadToServer
            };
            var imageMessage = await prepareWAMessageMedia({
              image: buffer,
            },
              uploadFile,
            );
            let msg = generateWAMessageFromContent(m.chat, {
              viewOnceMessage: {
                message: {
                  "messageContextInfo": {
                    "deviceListMetadata": {},
                    "deviceListMetadataVersion": 2
                  },
                  interactiveMessage: proto.Message.InteractiveMessage.create({
                    contextInfo: {
                      mentionedJid: [m.sender],
                      forwardingScore: 9999999,
                      isForwarded: true,
                      forwardedNewsletterMessageInfo: {
                        newsletterJid: chjid + "@newsletter",
                        newsletterName: `Channel ${wm}`,
                        serverMessageId: 145
                      },
                      businessMessageForwardInfo: {
                        businessOwnerJid: aspir.decodeJid(aspir.user.id)
                      },
                    },
                    body: proto.Message.InteractiveMessage.Body.create({
                      text: `\nMasukkan kode verifikasi kamu\nSesuai seperti yang ada digambar...`
                    }),
                    footer: proto.Message.InteractiveMessage.Footer.create({
                      text: `By ${wm}`
                    }),
                    header: proto.Message.InteractiveMessage.Header.create({
                      title: `${monospace("CAPTCHA CODE")}`,
                      subtitle: '',
                      imageMessage: imageMessage.imageMessage,
                      hasMediaAttachment: true
                    }),
                    nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                      buttons: [{
                        text: 'Jgn diedit'
                      }],
                    })
                  })
                }
              }
            }, {
              quoted: m
            })
            aspir.relayMessage(msg.key.remoteJid, msg.message, {
              messageId: msg.key.id
            })
          } catch (err) {
            m.reply('Terjadi kesalahan')
          }
        } else if (args[0] === "-auto") {
          const srlnye = createSerial(5)
          var angk = await randomNomor(20, 700)
          edit2("Mendaftar secara otomatis...", `*Berhasil mendaftar!*\n\n${monospace("INFORMASI  AKUN")}\nNama: Player-${angk}\nID: ${m.sender.split('@')[0]}\nSerial: ${srlnye}`)
          db.data.users[m.sender].daftar = true
          db.data.users[m.sender].nama = `Player-${angk}`
          db.data.users[m.sender].email = '-'
          db.data.users[m.sender].serial = `${srlnye}`
          addRegisteredUser(m.sender, `Player-${angk}`, srlnye)
        }
      }
        break

      case 'unregis':
      case 'unregister': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!db.data.users[m.sender].daftar) return m.reply('Kamu belum terdaftar!')
        if (!args[0]) return m.reply(`Contoh: ${command} serial\n\nKetik ${prefix}infome untuk cek serial`)
        if (args[0] === `${db.data.users[m.sender].serial}`) {
          const lastUnregisTime = db.data.users[m.sender].lastUnregisTime || 0;
          const currentTime = Date.now();
          const sixHoursInMilliseconds = 6 * 60 * 60 * 1000;
          if (currentTime - lastUnregisTime < sixHoursInMilliseconds) {
            const remainingTime = sixHoursInMilliseconds - (currentTime - lastUnregisTime);
            const hours = Math.floor(remainingTime / (60 * 60 * 1000));
            const minutes = Math.floor((remainingTime % (60 * 60 * 1000)) / (60 * 1000));
            return m.reply(`Kamu hanya bisa unregis setiap 6 jam sekali. Coba lagi dalam ${hours} jam dan ${minutes} menit.`);
          }
          edit2("Menghapus data...", "Sukses menghapus data!")
          delete db.data.users[m.sender]
        }
      }
        break

      case 'cn':
      case 'nickname': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!db.data.users[m.sender].daftar) return m.reply('Kamu belum terdaftar!')
        edit2("Mengubah nama...", "Sukses mengubah nama!")
        db.data.users[m.sender].nama = `${text}`

      }
        break

      case 'setmenu': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} v1\n\nTersedia: v1, v2, v3`)
        if (args[0].startsWith('v')) {
          if (!args[0].startsWith('v')) return m.reply(`Harus diawali dengan "v"\nContoh: ${command} v1`)
          if (args[0].length > 2) return m.reply('Maximal 2 karakter!')
          tipemenu = args[0]
          m.reply('Sukses setmenu ke ' + args[0] + '.')
        }
      }
        break

      case 'setallmenu': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} v1\n\nTersedia: v1, v2, v3`)
        if (args[0].startsWith('v')) {
          if (!args[0].startsWith('v')) return m.reply(`Harus diawali dengan "v"\nContoh: ${command} v1`)
          if (args[0].length > 2) return m.reply('Maximal 2 karakter!')
          tipeallmenu = args[0]
          m.reply('Sukses setmenu ke ' + args[0] + '.')
        }
      }
        break

      case 'prefix': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} on/off`)
        if (args[0] === 'on') {
          if (prefixx) return m.reply('Prefix sudah diaktifkan sebelumnya')
          prefixx = true
          m.reply('Sukses mengaktifkan prefix!')
        } else if (args[0] === 'off') {
          if (!prefixx) return m.reply('Prefix sudah dinonaktifkan sebelumnya.')
          prefixx = false
          m.reply('Sukses menonaktifkan prefix!')
        }
      }
        break

      case 'infome': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let {
          rank,
          rankid
        } = await ranke(m.sender)
        let exp = db.data.users[m.sender].exp
        let requireexp = 2400
        const maxRequireExp = 36000
        while (exp >= requireexp && requireexp < maxRequireExp) {
          requireexp += 2400
          if (requireexp > maxRequireExp) {
            requireexp = maxRequireExp
          }
        }
        let teks = `乂 ${monospace("INFORMASI  AKUN")}
 Nama: ${db.data.users[m.sender].nama}
 Profil: ${db.data.users[m.sender].daftar ? 'Sudah terdaftar' : 'Belum terdaftar'}
 Status: ${isOwner ? 'Owner' : isPremium ? 'Premium' : 'User'}
 Level: ${db.data.users[m.sender].level}
 Exp: ${exp}
 Rank: ${rank} ${rankid}
 Serial: ${db.data.users[m.sender].serial}
 
乂 ${monospace("INFORMASI  CUAN")}
 Gold: ${cekGold(m.sender)} gold
 Saldo: Rp. ${toRupiah(cekSaldo(m.sender))} (${toDolar(cekSaldo(m.sender))})
 Limit: ${cekLimit(m.sender)} limit`
        let pps = await aspir.profilePictureUrl(m.sender, "image").catch(() => 'https://telegra.ph/file/6880771a42bad09dd6087.jpg')
        let background = encodeURIComponent("https://telegra.ph/file/ce0d92af0f361dd51a6ea.png")
        let name = encodeURIComponent(pushname)
        let avatar = encodeURIComponent(pps)
        let rankEncoded = encodeURIComponent(rank)
        let rankidEncoded = encodeURIComponent(rankid)
        aspir.sendMessage(m.chat, {
          image: {
            url: `https://api.vreden.my.id/api/saldo?background=${background}&name=${name}&level=${db.data.users[m.sender].level}&rank=${rankEncoded}&rankid=${rankidEncoded}&exp=${exp}&requireexp=${requireexp}&avatar=${avatar}`
          },
          caption: teks
        }, {
          quoted: m
        })
      }
        break

      case 'infobot': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let teks = `乂 ${monospace("INFORMASI  LUAR")}
 Nama: ${botname}
 Owner: ${ownername}
 Prefix: Multi Prefix
 Versi: ${version}
 
乂 ${monospace("INFORMASI  DALAM")}
 Platform: Chrome (Ubuntu)
 Type: Cjs (case)
 Total fitur: ${totalFitur()}
 Total error: 2
 Total user: ${Object.values(db.data.users).length} Users`
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'ch':
      case 'channel': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        aspirv('Channel WhatsApp Alstear')
      }
        break

      case 'sc':
      case 'script': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let teks = `${monospace("SCRIPT aspir 30K")}\nMau nanya-nanya?\n\nChat .owner langsung...`
        m.reply(teks)
      }
        break

      case 'cr':
      case 'credit': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let teks = `${monospace("SCRIPT CREDITS")}\n• Alstear (dev)\n• Sanjaya\n• Arifi Razzaq\n• Yahya\n• Rafael\n• Alpha\n• Rifky\n• Fizzxy\nPenyedia api dan dev. bot lainnya...`
        sendbutton(m.chat, teks, m)
      }
        break

      case 'gold': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        m.reply(`*Info gold kamu*
Name: ${db.data.users[m.sender].nama}
Nomor: ${m.sender.split("@")[0]}
Gold: ${cekGold(m.sender)}`)
      }
        break

      case 'cekpoint':
      case 'point': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        // Import MongoDB dan koneksi database
        const { MongoClient } = require('mongodb');
        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase'; // Nama database
        const collectionName = 'userPoints'; // Nama koleksi

        try {
          await client.connect();
          const db = client.db(dbName);
          const collection = db.collection(collectionName);

          // Ambil nomor pengguna
          const userNumber = m.sender.split('@')[0];

          // Cari data pengguna
          const user = await collection.findOne({ number: userNumber });

          if (!user) {
            return m.reply("Data kamu tidak ditemukan. Silahkan lakukan deposit terlebih dahulu.");
          }

          const userName = user.name || "Pengguna";
          const userBalance = user.balance || 0;

          m.reply(`*Informasi Point Kamu:*\n\nNama: ${userName}\nNomor: ${userNumber}\nSaldo: Rp. ${toRupiah(userBalance)}`);
        } catch (error) {
          console.error('Error:', error);
          m.reply('Terjadi kesalahan saat memeriksa saldo.');
        } finally {
          // await client.close(); // Tutup koneksi database
        }
      }
        break;

      case 'saldo': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        m.reply(`*Info limit kamu*
Name: ${db.data.users[m.sender].nama}
Nomor: ${m.sender.split("@")[0]}
Saldo: Rp. ${toRupiah(cekSaldo(m.sender))}`)
      }
        break

      case 'limit': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        m.reply(`*Info limit kamu*
Name: ${db.data.users[m.sender].nama}
Nomor: ${m.sender.split("@")[0]}
Limit: ${cekLimit(m.sender)}`)
      }
        break

      case 'cekgold': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!froms && !m.quoted) return m.reply(`Tag seseorang yang ingin kamu ${command} nya`)
        if (cekGold(froms) == undefined) return m.reply('Dia gak punya gold sama sekali.')
        if (froms == m.sender) return m.reply(`Ketik ${prefix}gold aja`)
        let txt = `${monospace("CEK GOLD")}\nNama: ${aspir.getName(froms)}\nGold: ${toRupiah(cekGold(froms))}`
        m.reply(txt)
      }
        break

      case 'ceksaldo': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!froms && !m.quoted) return m.reply(`Tag seseorang yang ingin kamu ${command} nya`)
        if (cekSaldo(froms) == undefined) return m.reply('Dia gak punya saldo sama sekali.')
        if (froms == m.sender) return m.reply(`Ketik ${prefix}saldo aja`)
        let txt = `${monospace("CEK SALDO")}\nNama: ${aspir.getName(froms)}\nSaldo: ${toRupiah(cekSaldo(froms))}`
        m.reply(txt)
      }
        break

      case 'ceklimit': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!froms && !m.quoted) return m.reply(`Tag seseorang yang ingin kamu ${command} nya`)
        if (cekLimit(froms) == undefined) return m.reply('Dia gak punya limit sama sekali.')
        if (froms == m.sender) return m.reply(`Ketik ${prefix}limit aja`)
        let txt = `${monospace("CEK LIMIT")}\nNama: ${aspir.getName(froms)}\nLimit: ${toRupiah(cekLimit(froms))}`
        m.reply(txt)
      }
        break

      case 'tfsaldo': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.mentionedJid[0] && !m.quoted) return m.reply('Tag/kutip pesan seseorang!')
        if (!text) return m.reply(`Contoh: ${command} 62xx 1000`)
        let receiver = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net'
        let amount = parseInt(args[1])
        let senderSaldo = cekSaldo(m.sender)
        if (isNaN(args[1]) || args[1] <= 1000) return m.reply('Minimal tfsaldo: 1.000');
        if (senderSaldo < amount) {
          return m.reply(`Saldo tidak cukup. Saldo kamu: Rp. ${toRupiah(senderSaldo)}`)
        }
        minSaldo(m.sender, amount)
        addSaldo(receiver, amount)
        m.reply(`*TRANSFER SALDO BERHASIL*
- Pengirim: ${m.sender.split('@')[0]}
- Penerima: ${receiver.split('@')[0]}
- Jumlah: Rp. ${toRupiah(amount)}`)
      }
        break

      case 'owner': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        await aspir.sendMessage(from, {
          contacts: {
            displayName: `${list.length} kontak`,
            contacts: list
          },
          contextInfo: {
            forwardingScore: 99999999,
            isForwarded: true,
            mentionedJid: null
          }
        }, {
          quoted: m
        })
      }
        break

      case 'ping':
      case 'ping-v':
      case 'srvinfo': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const release = os.release()
        const arch = os.arch()
        const nodeVersion = process.version
        const cpus = os.cpus()
        const cpuModel = cpus[0].model
        const cpuSpeed = cpus[0].speed
        const loadAverage = os.loadavg()
        const cpuStatus = cpus.map(cpu => `Idle ${cpu.times.idle}ms, User ${cpu.times.user}ms, Sys ${cpu.times.sys}ms`)
        const cpuUsage = cpus.map(cpu => ((cpu.times.user + cpu.times.sys) / (cpu.times.user + cpu.times.sys + cpu.times.idle) * 100).toFixed(2) + '%').join(', ')
        const totalMem = os.totalmem()
        const freeMem = os.freemem()
        const usedMem = totalMem - freeMem
        const nou = require("node-os-utils")
        var tot = { totalGb: 'N/A', usedGb: 'N/A', usedPercentage: 'N/A', freeGb: 'N/A', freePercentage: 'N/A' }
        try {
          if (process.platform === 'win32') {
            tot = await nou.drive.info('C:')
          } else {
            tot = await nou.drive.info('/')
          }
        } catch (e) {
          // Disk info not available
        }
        const speed = require('performance-now')
        let timestamp = speed()
        let latensi = speed() - timestamp
        const responseText = `
 *INFO SERVER*
• OS: ${nou.os.type()} (${release})
• Arsitektur: ${arch}
• Versi Node.js: ${nodeVersion}
• IP Address: ${nou.os.ip()}

 *CPU SISTEM*
• Model: ${cpuModel}
• Kecepatan: ${cpuSpeed} MHz
• Beban CPU: ${cpuUsage}
• Load Average (1, 5, 15 menit): ${loadAverage.join(', ')}

 *MEMORI (RAM)*
• Total: ${formatp(totalMem)}
• Digunakan: ${formatp(usedMem)}
• Tersedia: ${formatp(freeMem)}

 *PENYIMPANAN*
• Total: ${tot.totalGb} GB
• Digunakan: ${tot.usedGb} GB (${tot.usedPercentage}%)
• Tersedia: ${tot.freeGb} GB (${tot.freePercentage}%)

 *PING*
• Latensi: ${latensi.toFixed(4)} detik
`
        aspir.sendMessage(m.chat, {
          text: responseText.trim()
        }, {
          quoted: ftext
        })
      }
        break

      case 'runtime': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        m.reply(`Bot runtime: ${runtime(process.uptime())}`)
      }
        break

      case 'payment': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let yow = `${monospace("ALL  PAYMENT")}

*(E-WALLET)*

1. DANA
- ${dana}
2. Gopay
- ${gopay}
3. OVO
- ${ovo}

*(REKENING)*
- ${rek}

© ${storename}`
        aspir.sendMessage(m.chat, {
          text: yow
        }, {
          quoted: ftext
        })
      }
        break

      case 'totalfeature':
      case 'totalfitur': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        m.reply(`${monospace("TOTAL  FITUR")}\nTotal: ${totalFitur()}`)
      }
        break

      case 'request':
      case 'saran': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply('Berikan penjelasan, apa yang ingin kamu sarankan.');
        let senderNumber = m.sender.split("@")[0];
        let requestId = Date.now().toString();
        permintaan[requestId] = {
          sender: senderNumber,
          text: text,
          timestamp: new Date(),
          status: 'Dibuat'
        };
        aspir.sendMessage(owner + "@s.whatsapp.net", {
          text: `*Permintaan dari user*\nID: ${requestId}\nNomor: ${senderNumber}\nTeks: ` + `${kapital(text)}`
        }, {
          quoted: fkontak
        });
        await m.reply('Permintaan berhasil terkirim!');
      }
        break

      case 'cekrequest':
      case 'ceksaran': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let requestId = text.trim();
        if (!permintaan[requestId]) return m.reply('ID permintaan tidak ditemukan atau permintaan sudah tidak valid.');
        let request = permintaan[requestId];
        let permintaanText = `Detail Permintaan:\n\nID: ${requestId}\nNomor: ${request.sender}\nTeks: ${request.text}\nWaktu: ${request.timestamp}\nStatus: ${request.status}`;
        m.reply(permintaanText);
      }
        break

      case 'lapor':
      case 'report': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply('Berikan penjelasan, bug apa yang kamu temui');
        let senderNumber = m.sender.split("@")[0];
        let reportId = Date.now().toString();
        laporan[reportId] = {
          sender: senderNumber,
          text: text,
          timestamp: new Date(),
          status: 'Dibuat'
        };
        aspir.sendMessage(owner + "@s.whatsapp.net", {
          text: `*Laporan dari user*\nID: ${reportId}\nNomor: ${senderNumber}\nTeks: ` + `${kapital(text)}`
        }, {
          quoted: fkontak
        })
        await m.reply('Laporan berhasil terkirim!')
      }
        break

      case 'balas':
      case 'reply': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let args = text.split(' ')
        let reportId = args[0]
        let replyText = args.slice(1).join(' ')
        if (!laporan[reportId]) return m.reply('ID laporan tidak ditemukan atau laporan sudah tidak valid.')
        let recipient = laporan[reportId].sender + '@s.whatsapp.net'
        aspir.sendMessage(recipient, {
          text: `Balasan dari pemilik bot:\n${replyText}`
        }, {
          quoted: fkontak
        })
        await m.reply('Balasan terkirim!')
        delete laporan[reportId]
        aspir.sendMessage(owner + "@s.whatsapp.net", {
          text: `Balasan terkirim ke user dengan ID laporan: ${reportId} dan laporan telah dihapus dari database.`
        }, {
          quoted: fkontak
        })
      }
        break

      case 'laporan':
      case 'reports': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let laporanText = 'Laporan yang belum dibalas:\n\n'
        for (let id in laporan) {
          if (laporan[id].status === 'Dibuat') {
            laporanText += `ID: ${id}\nNomor: ${laporan[id].sender}\nTeks: ${laporan[id].text}\nWaktu: ${laporan[id].timestamp}\n\n`
          }
        }
        m.reply(laporanText)
      }
        break

      case 'hapuslaporan':
      case 'delreports': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let reportId = text.trim();
        if (!laporan[reportId]) return m.reply('ID laporan tidak ditemukan atau laporan sudah tidak valid.')
        delete laporan[reportId]
        m.reply('Laporan berhasil dihapus!')
      }
        break

      case 'ceklaporan':
      case 'cekreports': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let reportId = text.trim();
        if (!laporan[reportId]) return m.reply('ID laporan tidak ditemukan atau laporan sudah tidak valid.')
        let report = laporan[reportId]
        let laporanText = `Detail Laporan:\n\nID: ${reportId}\nNomor: ${report.sender}\nTeks: ${report.text}\nWaktu: ${report.timestamp}\nStatus: ${report.status}`
        m.reply(laporanText)
      }
        break

      case 'delete':
      case 'del': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!froms == botNumber) return m.reply('Kutip pesan bot yang ingin dihapus!')
        aspir.sendMessage(m.chat, {
          delete: {
            remoteJid: m.chat,
            fromMe: true,
            id: m.quoted.id,
            participant: m.quoted.sender
          }
        })
      }
        break

      // === Owner Menu

      case 'addcase': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} case nya`);
        const namaFile = path.join(__dirname, 'aspir.js');
        const caseBaru = `${text}\n\n`;
        const tambahCase = (data, caseBaru) => {
          const posisiDefault = data.lastIndexOf("default:");
          if (posisiDefault !== -1) {
            const kodeBaruLengkap = data.slice(0, posisiDefault) + caseBaru + data.slice(posisiDefault);
            return {
              success: true,
              kodeBaruLengkap
            };
          } else {
            return {
              success: false,
              message: "Tidak dapat menemukan case default di dalam file!"
            };
          }
        };
        fs.readFile(namaFile, 'utf8', (err, data) => {
          if (err) {
            console.error('Terjadi kesalahan saat membaca file:', err);
            return m.reply(`Terjadi kesalahan saat membaca file: ${err.message}`);
          }
          const result = tambahCase(data, caseBaru);
          if (result.success) {
            fs.writeFile(namaFile, result.kodeBaruLengkap, 'utf8', (err) => {
              if (err) {
                console.error('Terjadi kesalahan saat menulis file:', err);
                return m.reply(`Terjadi kesalahan saat menulis file: ${err.message}`);
              } else {
                console.log('Sukses menambahkan case baru:');
                console.log(caseBaru);
                return m.reply('Sukses menambahkan case!');
              }
            });
          } else {
            console.error(result.message);
            return m.reply(result.message);
          }
        });
      }
        break

      case 'delcase': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} nama case`);
        const fs = require('fs').promises;
        async function dellCase(filePath, caseNameToRemove) {
          try {
            let data = await fs.readFile(filePath, 'utf8');
            const regex = new RegExp(`case\\s+'${caseNameToRemove}':[\\s\\S]*?break`, 'g');
            const modifiedData = data.replace(regex, '');
            if (data === modifiedData) {
              m.reply('Case tidak ditemukan atau sudah dihapus.');
              return;
            }
            await fs.writeFile(filePath, modifiedData, 'utf8');
            m.reply('Sukses menghapus case!');
          } catch (err) {
            m.reply(`Terjadi kesalahan: ${err.message}`);
          }
        }
        dellCase('./aspir.js', q);
      }
        break

      case 'getcase': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} 1 caseName atau ${command} 2 caseName1 caseName2`);
        const modeRegex = /^([12])\s+(.+)$/;
        const match = text.match(modeRegex);
        if (!match) return m.reply(`Format tidak valid. Contoh: ${command} 1 caseName atau ${command} 2 caseName1 caseName2`);
        const mode = parseInt(match[1], 10);
        const caseNames = match[2].split(' ').map(name => name.trim()).filter(name => name);
        if (mode === 1 && caseNames.length !== 1) {
          return m.reply(`Untuk mode '1', masukkan satu case name. Contoh: ${command} 1 caseName`);
        }
        if (mode === 2 && (caseNames.length < 1 || caseNames.length > 2)) {
          return m.reply(`Untuk mode '2', masukkan satu atau dua case names. Contoh: ${command} 2 caseName1 caseName2`);
        }
        const getCase = async (caseName) => {
          try {
            const fileContent = await fs.promises.readFile('./aspir.js', "utf-8");
            const caseRegex = new RegExp(`case '${caseName}'[\\s\\S]*?break`, 'g');
            const match = fileContent.match(caseRegex);
            if (!match) {
              return m.reply(`Case '${caseName}' tidak ditemukan.`);
            }
            return match[0];
          } catch (error) {
            return m.reply(`Terjadi kesalahan saat membaca file: ${error.message}`);
          }
        };
        const getCases = async (caseNames) => {
          try {
            const casePromises = caseNames.map(caseName => getCase(caseName));
            const cases = await Promise.all(casePromises);
            return cases.join('\n\n');
          } catch (error) {
            return m.reply(`Terjadi kesalahan: ${error.message}`);
          }
        };

        getCases(caseNames)
          .then(caseCode => m.reply(caseCode))
          .catch(error => m.reply(`Terjadi kesalahan: ${error.message}`));
      }
        break

      case 'cekcase': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} caseName`);
        const caseName = text.trim();
        if (!caseName) return m.reply(`Masukkan nama case yang ingin dicek. Contoh: ${command} caseName`);
        const cekCase = async (caseName) => {
          try {
            const fileContent = await fs.promises.readFile('./aspir.js', "utf-8");
            const caseRegex = new RegExp(`case '${caseName}'[\\s\\S]*?break`, 'g');
            const match = fileContent.match(caseRegex);
            if (!match) {
              return {
                found: false
              };
            }
            const lines = fileContent.split('\n');
            const caseLines = match[0].split('\n');
            const startLine = lines.indexOf(caseLines[0]) + 1;
            const endLine = startLine + caseLines.length - 1;
            return {
              found: true,
              startLine,
              endLine,
              content: match[0]
            };
          } catch (error) {
            return {
              error: `Terjadi kesalahan saat membaca file: ${error.message}`
            };
          }
        };
        const result = await cekCase(caseName);
        if (result.error) {
          m.reply(result.error);
        } else if (result.found) {
          const message = `
*CASE DITEMUKAN!*
• Nama Case: ${caseName}
• Baris Awal: ${result.startLine}
• Baris Akhir: ${result.endLine}

Mau sekalian di ambil?
Ketik .getcase 1 ${caseName}`
          m.reply(message)
          userSessions[m.sender] = {
            caseToRetrieve: result,
            caseName
          };
        } else {
          m.reply(`Case '${caseName}' tidak ditemukan.`);
        }
      }
        break

      case 'listcase': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let {
          listCase
        } = require('./lib/general/scrape')
        m.reply(listCase())
      }
        break

      case 'addfunc':
      case 'addfunction': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} function barunya`);
        const namaFile = path.join(__dirname, 'aspir.js');
        const functionBaru = `${text}\n\n`;
        const tambahFunction = (data, functionBaru) => {
          const posisiButtonUrl = data.indexOf("function buttonurl");
          if (posisiButtonUrl !== -1) {
            const kodeBaruLengkap = data.slice(0, posisiButtonUrl) + functionBaru + data.slice(posisiButtonUrl);
            return {
              success: true,
              kodeBaruLengkap
            };
          } else {
            return {
              success: false,
              message: "Tidak dapat menemukan function buttonurl di dalam file!"
            };
          }
        };
        fs.readFile(namaFile, 'utf8', (err, data) => {
          if (err) {
            console.error('Terjadi kesalahan saat membaca file:', err);
            return m.reply(`Terjadi kesalahan saat membaca file: ${err.message}`);
          }
          const result = tambahFunction(data, functionBaru);
          if (result.success) {
            fs.writeFile(namaFile, result.kodeBaruLengkap, 'utf8', (err) => {
              if (err) {
                console.error('Terjadi kesalahan saat menulis file:', err);
                return m.reply(`Terjadi kesalahan saat menulis file: ${err.message}`);
              } else {
                console.log('Sukses menambahkan function baru:');
                console.log(functionBaru);
                return m.reply('Sukses menambahkan function!');
              }
            });
          } else {
            console.error(result.message);
            return m.reply(result.message);
          }
        });
      }
        break

      case 'delfunc':
      case 'delfunction': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} functionName`);
        const isValidFunctionName = (name) => /^[a-zA-Z_$][0-9a-zA-Z_$]*$/.test(name);
        const deleteFunction = (functionName) => {
          if (!isValidFunctionName(functionName)) return m.reply(`Nama fungsi tidak valid: ${functionName}`);
          try {
            const fileContent = fs.readFileSync('./aspir.js', "utf8");
            const functionRegex = new RegExp(`function\\s+${functionName}\\s*\\([^)]*\\)\\s*{`, "g");
            const match = functionRegex.exec(fileContent);
            if (!match) return m.reply(`Fungsi ${functionName} tidak ditemukan`);
            const functionStart = match.index;
            let braceCount = 0;
            let inString = false;
            let inComment = false;
            let currentChar, prevChar;
            let functionEnd;

            for (let i = functionStart; i < fileContent.length; i++) {
              currentChar = fileContent[i];
              if (prevChar === '/' && currentChar === '*') inComment = true;
              if (prevChar === '*' && currentChar === '/') inComment = false;
              if (!inComment) {
                if (currentChar === '"' || currentChar === "'" || currentChar === '`') inString = !inString;
                if (!inString) {
                  if (currentChar === '{') braceCount++;
                  if (currentChar === '}') braceCount--;
                }
              }
              if (braceCount === 0 && currentChar === '}') {
                functionEnd = i + 1;
                break
              }
              prevChar = currentChar;
            }
            if (functionEnd === undefined) return m.reply(`Fungsi ${functionName} tidak lengkap atau kurung kurawal tidak seimbang`);
            const updatedContent = fileContent.slice(0, functionStart) + fileContent.slice(functionEnd);
            fs.writeFileSync('./aspir.js', updatedContent, "utf8");
            return m.reply(`Fungsi ${functionName} telah dihapus`);
          } catch (err) {
            return m.reply(`Terjadi kesalahan: ${err.message}`);
          }
        };
        m.reply(deleteFunction(q));
      }
        break

      case 'getfunc':
      case 'getfunction': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} functionName`);
        const isValidFunctionName = (name) => /^[a-zA-Z_$][0-9a-zA-Z_$]*$/.test(name);
        const getFunction = (functionName) => {
          if (!isValidFunctionName(functionName)) return m.reply(`Nama fungsi tidak valid: ${functionName}`);
          try {
            const fileContent = fs.readFileSync('./aspir.js', "utf8");

            const functionRegex = new RegExp(`function\\s+${functionName}\\s*\\([^)]*\\)\\s*{`, "g");
            const match = functionRegex.exec(fileContent);
            if (!match) return m.reply(`Fungsi ${functionName} tidak ditemukan`);

            const functionStart = match.index;
            let braceCount = 0;
            let inString = false;
            let inComment = false;
            let currentChar, prevChar;
            for (let i = functionStart; i < fileContent.length; i++) {
              currentChar = fileContent[i];
              if (prevChar === '/' && currentChar === '*') inComment = true;
              if (prevChar === '*' && currentChar === '/') inComment = false;
              if (!inComment) {
                if (currentChar === '"' || currentChar === "'" || currentChar === '`') inString = !inString;
                if (!inString) {
                  if (currentChar === '{') braceCount++;
                  if (currentChar === '}') braceCount--;
                }
              }
              if (braceCount === 0 && currentChar === '}') {
                const functionEnd = i + 1;
                const functionContent = fileContent.slice(functionStart, functionEnd);
                return functionContent;
              }
              prevChar = currentChar;
            }
          } catch (err) {
            return m.reply(`Terjadi kesalahan: ${err.message}`);
          }
        }
        m.reply(`${getFunction(q)}`);
      }
        break

      case 'cekfunc':
      case 'cekfunction': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} functionName`);
        const functionName = text.trim();
        if (!functionName) return m.reply(`Masukkan nama function yang ingin dicek. Contoh: ${command} functionName`);
        const cekFunction = async (functionName) => {
          try {
            const fileContent = await fs.promises.readFile('./aspir.js', "utf-8");
            const functionRegex = new RegExp(`function ${functionName}\\s*\\([\\s\\S]*?\\)\\s*\\{[\\s\\S]*?\\}`, 'g');
            const match = fileContent.match(functionRegex);
            if (!match) {
              return {
                found: false
              };
            }
            const lines = fileContent.split('\n');
            const functionLines = match[0].split('\n');
            const startLine = lines.indexOf(functionLines[0]) + 1;
            const endLine = startLine + functionLines.length - 1;
            return {
              found: true,
              startLine,
              endLine,
              content: match[0]
            };
          } catch (error) {
            return {
              error: `Terjadi kesalahan saat membaca file: ${error.message}`
            };
          }
        };
        const result = await cekFunction(functionName);
        if (result.error) {
          m.reply(result.error);
        } else if (result.found) {
          const message = `
*FUNCTION DITEMUKAN!*
• Nama funct: ${functionName}
• Baris awal: ${result.startLine}
• Baris akhir: ${result.endLine}

Mau sekalian di ambil?
Ketik .getfunc ${functionName}`
          m.reply(message)
          userSessions[m.sender] = {
            functionToRetrieve: result,
            functionName
          };
        } else {
          m.reply(`Function '${functionName}' tidak ditemukan.`);
        }
      }
        break

      case 'addlet': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} let barunya`);
        const namaFile = path.join(__dirname, 'aspir.js');
        const letBaru = `${text}\n\n`;
        const tambahLet = (data, letBaru) => {
          const posisiContacts = data.indexOf("const contacts");
          if (posisiContacts !== -1) {
            const kodeBaruLengkap = data.slice(0, posisiContacts) + letBaru + data.slice(posisiContacts);
            return {
              success: true,
              kodeBaruLengkap
            };
          } else {
            return {
              success: false,
              message: "Tidak dapat menemukan const contacts di dalam file!"
            };
          }
        };
        fs.readFile(namaFile, 'utf8', (err, data) => {
          if (err) {
            console.error('Terjadi kesalahan saat membaca file:', err);
            return m.reply(`Terjadi kesalahan saat membaca file: ${err.message}`);
          }
          const result = tambahLet(data, letBaru);
          if (result.success) {
            fs.writeFile(namaFile, result.kodeBaruLengkap, 'utf8', (err) => {
              if (err) {
                console.error('Terjadi kesalahan saat menulis file:', err);
                return m.reply(`Terjadi kesalahan saat menulis file: ${err.message}`);
              } else {
                console.log('Sukses menambahkan let baru:');
                console.log(letBaru);
                return m.reply('Sukses menambahkan let!');
              }
            });
          } else {
            console.error(result.message);
            return m.reply(result.message);
          }
        });
      }
        break

      case 'dellet': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} letVariableName`);
        const isValidVariableName = (name) => /^[a-zA-Z_$][0-9a-zA-Z_$]*$/.test(name);
        const deleteLet = (variableName) => {
          if (!isValidVariableName(variableName)) return m.reply(`Nama variabel tidak valid: ${variableName}`);
          try {
            const fileContent = fs.readFileSync('./aspir.js', "utf8");
            const letRegex = new RegExp(`\\blet\\s+${variableName}\\s*=\\s*([^;]+);`, "g");
            const match = letRegex.exec(fileContent);
            if (!match) return m.reply(`Variabel ${variableName} tidak ditemukan`);

            const variableStart = match.index;
            const variableEnd = variableStart + match[0].length;
            const updatedContent = fileContent.slice(0, variableStart) + fileContent.slice(variableEnd);
            fs.writeFileSync('./aspir.js', updatedContent, "utf8");
            return m.reply(`Variabel ${variableName} telah dihapus`);
          } catch (err) {
            return m.reply(`Terjadi kesalahan: ${err.message}`);
          }
        };
        m.reply(deleteLet(q));
      }
        break

      case 'getlet': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} letName`);
        const isValidVariableName = (name) => /^[a-zA-Z_$][0-9a-zA-Z_$]*$/.test(name);
        const getLet = (letName) => {
          if (!isValidVariableName(letName)) return m.reply(`Nama variabel tidak valid: ${letName}`);
          try {
            const fileContent = fs.readFileSync('./aspir.js', "utf8");
            const letRegex = new RegExp(`let\\s+${letName}\\s*=`, "g");
            const match = letRegex.exec(fileContent);

            if (!match) return m.reply(`Variabel ${letName} tidak ditemukan`);
            const letStart = match.index;
            let braceCount = 0;
            let inString = false;
            let inComment = false;
            let currentChar, prevChar;

            for (let i = letStart; i < fileContent.length; i++) {
              currentChar = fileContent[i];
              if (prevChar === '/' && currentChar === '*') inComment = true;
              if (prevChar === '*' && currentChar === '/') inComment = false;
              if (!inComment) {
                if (currentChar === '"' || currentChar === "'" || currentChar === '`') {
                  if (inString && currentChar === inString) {
                    inString = false;
                  } else if (!inString) {
                    inString = currentChar;
                  }
                }
                if (!inString && !inComment) {
                  if (currentChar === '{') braceCount++;
                  if (currentChar === '}') braceCount--;
                  if (currentChar === ';' && braceCount === 0) {
                    const letEnd = i + 1;
                    const letContent = fileContent.slice(letStart, letEnd);
                    return letContent;
                  }
                }
              }
              prevChar = currentChar;
            }
          } catch (err) {
            return m.reply(`Terjadi kesalahan: ${err.message}`);
          }
        }
        m.reply(`${getLet(q)}`);
      }
        break

      case 'addconst': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} const barunya`);
        const namaFile = path.join(__dirname, 'aspir.js');
        const constBaru = `${text}\n\n`;
        const tambahConst = (data, constBaru) => {
          const posisiIsAntiLink = data.indexOf("const contacts");
          if (posisiIsAntiLink !== -1) {
            const kodeBaruLengkap = data.slice(0, posisiIsAntiLink) + constBaru + data.slice(posisiIsAntiLink);
            return {
              success: true,
              kodeBaruLengkap
            };
          } else {
            return {
              success: false,
              message: "Tidak dapat menemukan const contacts di dalam file!"
            };
          }
        };
        fs.readFile(namaFile, 'utf8', (err, data) => {
          if (err) {
            console.error('Terjadi kesalahan saat membaca file:', err);
            return m.reply(`Terjadi kesalahan saat membaca file: ${err.message}`);
          }
          const result = tambahConst(data, constBaru);
          if (result.success) {
            fs.writeFile(namaFile, result.kodeBaruLengkap, 'utf8', (err) => {
              if (err) {
                console.error('Terjadi kesalahan saat menulis file:', err);
                return m.reply(`Terjadi kesalahan saat menulis file: ${err.message}`);
              } else {
                console.log('Sukses menambahkan const baru:');
                console.log(constBaru);
                return m.reply('Sukses menambahkan const!');
              }
            });
          } else {
            console.error(result.message);
            return m.reply(result.message);
          }
        });
      }
        break

      case 'getdep':
      case 'getdepencendies': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} 1 depName atau ${command} 2 depName1 depName2`);
        const modeRegex = /^([12])\s+(.+)$/;
        const match = text.match(modeRegex);
        if (!match) return m.reply(`Format tidak valid. Contoh: ${command} 1 depName atau ${command} 2 depName1 depName2`);
        const mode = parseInt(match[1], 10);
        const depNames = match[2].split(' ').map(name => name.trim()).filter(name => name);
        if (mode === 1 && depNames.length !== 1) {
          return m.reply(`Untuk mode '1', masukkan satu dep name. Contoh: ${command} 1 depName`);
        }
        if (mode === 2 && (depNames.length < 1 || depNames.length > 2)) {
          return m.reply(`Untuk mode '2', masukkan satu atau dua dep names. Contoh: ${command} 2 depName1 depName2`);
        }
        const getDependency = async (depName) => {
          try {
            const packageContent = await fs.promises.readFile('./package.json', "utf-8");
            const packageJson = JSON.parse(packageContent);
            const dependencyVersion = packageJson.dependencies[depName] || packageJson.devDependencies[depName];
            if (!dependencyVersion) {
              return m.reply(`Dependency '${depName}' tidak ditemukan.`);
            }
            return `"${depName}": "${dependencyVersion}"`;
          } catch (error) {
            return m.reply(`Terjadi kesalahan saat membaca file: ${error.message}`);
          }
        };
        const getDependencies = async (depNames) => {
          try {
            const depPromises = depNames.map(depName => getDependency(depName));
            const dependencies = await Promise.all(depPromises);
            return dependencies.join('\n\n');
          } catch (error) {
            return m.reply(`Terjadi kesalahan: ${error.message}`);
          }
        };
        getDependencies(depNames)
          .then(dependencyCode => m.reply(dependencyCode))
          .catch(error => m.reply(`Terjadi kesalahan: ${error.message}`));
      }
        break

      case 'gf':
      case 'gfl':
      case 'gantifile': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        let filePath = text.includes('./') ? text : null;

        if (!filePath) {
          if (!m.quoted || m.quoted.mtype !== 'documentMessage') {
            return m.reply('Harap kutip dokumen untuk menggunakan perintah ini tanpa path!');
          }
          const defaultFileName = m.quoted.fileName;
          const allFiles = fs.readdirSync('./', { withFileTypes: true });
          const matchingFiles = allFiles.filter(file => file.name === defaultFileName);

          if (!matchingFiles.length) return m.reply(`File "${defaultFileName}" tidak ditemukan di panel!`);
          filePath = path.join('./', matchingFiles[0].name);
        } else {
          let dir = path.dirname(filePath);
          let fileName = path.basename(filePath);
          if (!fs.existsSync(dir)) return m.reply('Direktori tidak ditemukan!');
          let files = fs.readdirSync(dir);
          if (!files.includes(fileName)) return m.reply('Tidak dapat menemukan file!');
        }

        try {
          let media = await downloadContentFromMessage(m.quoted, "document");
          let buffer = Buffer.from([]);
          for await (const chunk of media) {
            buffer = Buffer.concat([buffer, chunk]);
          }
          fs.writeFileSync(filePath, buffer);
          edit2(`Mengupload file...`, `Sukses mengupload ${path.basename(filePath)}`);
        } catch (err) {
          m.reply('Terjadi kesalahan: ' + err);
        }
      }
        break

      case 'sendcase':
      case 'sendfitur': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!m.quoted) return m.reply('Kutip pesan seseorang!');
        if (!text) return m.reply(`Contoh: ${command} menu`);
        const getCase = async (caseName) => {
          try {
            const fileContent = await fs.promises.readFile('./aspir.js', "utf-8");
            const caseRegex = new RegExp(`case '${caseName}'[\\s\\S]*?break`, 'g');
            const match = fileContent.match(caseRegex);
            if (!match) {
              return m.reply(`Case '${caseName}' tidak ditemukan.`);
            }
            return match[0];
          } catch (error) {
            return m.reply(`Terjadi kesalahan saat membaca file: ${error.message}`);
          }
        };
        const caseName = text.trim();
        getCase(caseName)
          .then(caseCode => {
            const recipient = m.quoted ? m.quoted.sender : m.mentionedJid[0];
            if (!recipient || !recipient.includes('@s.whatsapp.net')) {
              return m.reply('Format ID WhatsApp tidak valid!');
            }
            const sendFeature = async (recipient, caseCode) => {
              try {
                const contact = (await aspir.onWhatsApp(recipient.split('@')[0]))[0] || {};
                if (!contact) return m.reply('Kontak tidak ditemukan di WhatsApp.');
                const message = `Hi, kamu dapet kiriman fitur nih!\n\n${caseCode}`;
                await aspir.sendMessage(recipient, {
                  text: message
                }, {
                  quoted: m
                });
                m.reply('Fitur berhasil terkirim!');
              } catch (error) {
                console.error('Terjadi kesalahan:', error.message);
                m.reply('Terjadi kesalahan saat mengirim fitur: ' + error.message);
              }
            };
            sendFeature(recipient, caseCode);
          })
          .catch(error => m.reply(`Terjadi kesalahan: ${error.message}`));
      }
        break

      case 'backup': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        try {
          edit2('Mengumpulkan semua file ke folder...', 'Sukses backup script.');
          const {
            execSync
          } = require("child_process");
          const ls = (await execSync("ls")).toString().split("\n").filter((pe) =>
            pe != "node_modules" &&
            pe != "session" &&
            pe != "package-lock.json" &&
            pe != "yarn.lock" &&
            pe != "kode.json" &&
            pe != ".bash_history" &&
            pe != "");
          const exec = await execSync(`zip -r Backup.zip ${ls.join(" ")}`);
          await aspir.sendMessage(m.isGroup ? owner + '@s.whatsapp.net' : from, {
            document: await fs.readFileSync('./Backup.zip'),
            mimetype: "application/zip",
            fileName: "Backup.zip",
          }, {
            quoted: m
          });
          await execSync("rm -rf Backup.zip");
        } catch (err) {
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'getsesi':
      case 'getsession': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        preact()
        let sesi = await fs.readFileSync(`./${sessionName}/creds.json`)
        await aspir.sendMessage(m.chat, {
          document: sesi,
          mimetype: 'application/json',
          fileName: 'creds.json'
        }, {
          quoted: m
        })
      }
        break

      case 'delsesi':
      case 'delsession': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        fs.readdir(`./${sessionName}`, async function (err, files) {
          if (err) {
            console.log('Unable to scan directory: ' + err);
            return m.reply('Unable to scan directory: ' + err);
          }
          let filteredArray = await files.filter(item => item.startsWith("pre-key") ||
            item.startsWith("sender-key") || item.startsWith("session-") || item.startsWith("app-state"))
          console.log(filteredArray.length);
          let teks = `Detected ${filteredArray.length} junk files\n\n`
          if (filteredArray.length == 0) return m.reply(teks)
          filteredArray.map(function (err, i) {
            teks += (i + 1) + `. ${e}\n`
          })
          m.reply(teks)
          await sleep(2000)
          m.reply("Menghapus session...")
          await filteredArray.forEach(function (file) {
            fs.unlinkSync(`./${sessionName}/${file}`)
          });
          await sleep(2000)
          m.reply('Sukses menghapus session!')
        });
      }
        break

      case 'ambilsc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!isPc) return onlyPrivat()
        preact()
        let a = getTime().split("T")[1].split("+")[0]
        var name = `aspir-Offc` // Gak bisa pake spasi !
        const ls = (await execSync("ls"))
          .toString()
          .split("\n")
          .filter(
            (pe) =>
              pe != "node_modules" &&
              pe != "session" &&
              pe != "package-lock.json" &&
              pe != "yarn.lock" &&
              pe != ""
          )
        const anu = await execSync(`zip -r ${name}.zip ${ls.join(" ")}`)
        await aspir.sendMessage(owner + '@s.whatsapp.net', {
          document: await fs.readFileSync(`./${name}.zip`),
          fileName: `${name}.zip`,
          mimetype: "application/zip"
        }, {
          quoted: m
        })
        await execSync(`rm -rf ${name}.zip`)
      }
        break

      case 'sendsc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!m.quoted) return m.reply('Kutip pesan seseorang!')
        edit2("Memproses pengiriman...", "Script berhasil terkirim!")
        let a = getTime().split("T")[1].split("+")[0]
        let t = q.split(' ');
        let u = m.quoted ? m.quoted.sender : t[3] ? t[3].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        var name = `aspir-Offc` // Gak bisa pakai spasi !
        const ls = (await execSync("ls"))
          .toString()
          .split("\n")
          .filter(
            (pe) =>
              pe != "node_modules" &&
              pe != "session" &&
              pe != "package-lock.json" &&
              pe != "yarn.lock" &&
              pe != ""
          )
        const anu = await execSync(`zip -r ${name}.zip ${ls.join(" ")}`)
        await aspir.sendMessage(u, {
          document: await fs.readFileSync(`./${name}.zip`),
          fileName: `${name}.zip`,
          mimetype: "application/zip"
        }, {
          quoted: m
        })
        await execSync(`rm -rf ${name}.zip`)
      }
        break

      case 'addreseller':
      case 'addres': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} nomor`)
        bnnd = text.split("|")[0].replace(/[^0-9]/g, '')
        let cekseler = await aspir.onWhatsApp(bnnd + `@s.whatsapp.net`)
        if (cekseler.length == 0) return m.reply(`Masukkan nomor yang aktif!`)
        res.push(bnnd)
        fs.writeFileSync('./data/reseller.json', JSON.stringify(res))
        m.reply(`Berhasil addreseller`)
      }
        break

      case 'delreseller':
      case 'delres': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} nomor`)
        yaki = text.split("|")[0].replace(/[^0-9]/g, '')
        unp = res.indexOf(yaki)
        res.splice(unp, 1)
        fs.writeFileSync('./data/reseller.json', JSON.stringify(res))
        m.reply(`Berhasil delreseller`)
      }
        break

      case 'listreseller':
      case 'listres': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        tekso = `List reseller\nTotal: ${res.length}\n\n`
        for (let i of res) {
          tekso += `• ${i}\n`
        }
        m.reply(tekso.trim())
      }
        break

      case 'addprem':
      case 'addpremium': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} tag/kutip`)
        let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '')
        prem.push(users)
        fs.writeFileSync('./data/premium.json', JSON.stringify(prem))
        m.reply(`Berhasil addpremium`)
      }
        break

      case 'delprem':
      case 'delpremium': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} tag/kutip`)
        let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : q.split("|")[0].replace(/[^0-9]/g, '')
        prem.splice(users, 1)
        fs.writeFileSync('./data/premium.json', JSON.stringify(prem))
        m.reply(`Berhasil delpremium`)
      }
        break

      case 'listprem':
      case 'listpremium': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        teks = `List premium\nTotal: ${prem.length}\n\n`
        for (let kin of prem) {
          teks += `• ${kin}\n`
        }
        m.reply(teks)
      }
        break

      case 'delown':
      case 'addowner': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} tag/kutip`)
        let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '')
        own.push(users)
        fs.writeFileSync('./data/owner.json', JSON.stringify(own))
        m.reply(`Berhasil addowner`)
      }
        break

      case 'delown':
      case 'delowner': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} tag/kutip`)
        let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : q.split("|")[0].replace(/[^0-9]/g, '')
        own.splice(users, 1)
        fs.writeFileSync('./data/owner.json', JSON.stringify(own))
        m.reply(`Berhasil delowner`)
      }
        break

      case 'listown':
      case 'listowner':
      case 'listcreator': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        teks = `List owner\nTotal: ${own.length}\n\n`
        for (let kon of own) {
          teks += `• ${kon}\n`
        }
        m.reply(teks)
      }
        break

      case 'addgold': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} 62xx 1000`);
        let trgt = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
        addGold(trgt, parseInt(args[1]));
        m.reply(`*SUKSES ADD GOLD*\nNomor: ${args[0]}\nGold: Rp. ${toRupiah(args[1])}`);
      }
        break

      case 'mingold': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} 628xx 1000`);
        let target = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
        if (cekGold(target) < parseInt(args[1]) && cekGold(target) !== 0) {
          return m.reply(`Pengurangan sangat berlebihan!`);
        }
        minGold(target, parseInt(args[1]));
        m.reply(`*SUKSES MIN GOLD*\nNomor: ${args[0]}\nGold: Rp. ${toRupiah(parseInt(args[1]))}`);
      }
        break

      case 'addpoint': {
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }

        if (!isOwner) return onlyOwn(); // Periksa apakah pengguna adalah owner
        if (!text) return m.reply(`Contoh: ${command} 62xx 1000`);

        const { MongoClient } = require('mongodb');
        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase';
        const collectionName = 'userPoints';

        let targetNumber = args[0].replace(/[^0-9]/g, '');
        const amountToAdd = parseInt(args[1]);

        if (isNaN(amountToAdd)) {
          return m.reply("Jumlah saldo tidak valid.");
        }

        try {
          await client.connect();
          const db = client.db(dbName);
          const collection = db.collection(collectionName);

          // Cek apakah pengguna sudah ada
          const user = await collection.findOne({ number: targetNumber });

          if (user) {
            // Jika pengguna ada, tambah saldo
            await collection.updateOne(
              { number: targetNumber },
              { $inc: { balance: amountToAdd } }
            );
          } else {
            // Jika pengguna belum ada, buat data baru
            await collection.insertOne({
              number: targetNumber,
              name: "Pengguna Baru", // Default name, bisa disesuaikan
              balance: amountToAdd
            });
          }

          m.reply(`*SUKSES ADD POINT*\nNomor: ${targetNumber}\nSaldo: Rp. ${toRupiah(amountToAdd)}`);
        } catch (error) {
          console.error('Error:', error);
          m.reply('Terjadi kesalahan saat menambahkan saldo.');
        } finally {
          // await client.close();
        }
      }
        break;

      case 'minpoint': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }

        if (!isOwner) return onlyOwn(); // Periksa apakah pengguna adalah owner
        if (!text) return m.reply(`Contoh: ${command} 62xx 1000`);

        const { MongoClient } = require('mongodb');
        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase';
        const collectionName = 'userPoints';

        let targetNumber = args[0].replace(/[^0-9]/g, '');
        const amountToDeduct = parseInt(args[1]);

        if (isNaN(amountToDeduct)) {
          return m.reply("Jumlah point tidak valid.");
        }

        try {
          await client.connect();
          const db = client.db(dbName);
          const collection = db.collection(collectionName);

          // Periksa saldo pengguna terlebih dahulu
          const user = await collection.findOne({ number: targetNumber });
          if (!user) {
            return m.reply("Pengguna tidak ditemukan.");
          }

          if (user.balance < amountToDeduct) {
            return m.reply("Saldo tidak mencukupi untuk pengurangan ini.");
          }

          await collection.updateOne(
            { number: targetNumber },
            { $inc: { balance: -amountToDeduct } }
          );

          m.reply(`*SUKSES MIN POINT*\nNomor: ${targetNumber}\nSaldo: Rp. ${toRupiah(amountToDeduct)}`);
        } catch (error) {
          console.error('Error:', error);
          m.reply('Terjadi kesalahan saat mengurangi saldo.');
        } finally {
          // await client.close();
        }
      }
        break;

      case 'addsaldo': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} 62xx 1000`);
        let trgt = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
        addSaldo(trgt, parseInt(args[1]));
        m.reply(`*SUKSES ADD SALDO*\nNomor: ${args[0]}\nSaldo: Rp. ${toRupiah(args[1])}`);
      }
        break

      case 'minsaldo': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} 628xx 1000`);
        let target = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
        if (cekSaldo(target) < parseInt(args[1]) && cekSaldo(target) !== 0) {
          return m.reply(`Pengurangan sangat berlebihan!`);
        }
        minSaldo(target, parseInt(args[1]));
        m.reply(`*SUKSES MIN SALDO*\nNomor: ${args[0]}\nSaldo: Rp. ${toRupiah(parseInt(args[1]))}`);
      }
        break

      case 'addlimit': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} 62xx 1000`);
        let trgt = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
        addLimit(trgt, parseInt(args[1]));
        m.reply(`*SUKSES ADD LIMIT*\nNomor: ${args[0]}\nLimit: Rp. ${toRupiah(args[1])}`);
      }
        break

      case 'minlimit': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} 628xx 1000`);
        let target = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
        if (cekLimit(target) < parseInt(args[1]) && cekLimit(target) !== 0) {
          return m.reply(`Pengurangan sangat berlebihan!`);
        }
        minLimit(target, parseInt(args[1]));
        m.reply(`*SUKSES MIN LIMIT*\nNomor: ${args[0]}\nLimit: Rp. ${toRupiah(parseInt(args[1]))}`);
      }
        break

      case 'sampah':
      case 'delsampah':
      case 'delsampah2': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()

        const getFiles = (dir) => {
          return fs.readdirSync(dir).filter(v =>
            v.endsWith("gif") || v.endsWith("png") || v.endsWith("mp3") ||
            v.endsWith("mp4") || v.endsWith("jpg") || v.endsWith("jpeg") ||
            v.endsWith("webp") || v.endsWith("webm") ||
            v.endsWith("wav") || v.endsWith("aac") || v.endsWith("flac") ||
            v.endsWith("ogg") || v.endsWith("opus") || v.endsWith("m4a") ||
            v.endsWith("amr") || v.endsWith("3gp")
          ).map(v => `${dir}/${v}`)
        }

        let libFiles = getFiles('./lib')
        let cacheFiles = fs.existsSync('./.cache') ? getFiles('./.cache') : []
        let rootFiles = getFiles('.').filter(v => !v.startsWith('./lib') && !v.startsWith('./.cache'))
        let all = [...libFiles, ...cacheFiles, ...rootFiles]

        let jumlahSampah = all.length
        var teks = `${monospace("Jumlah Sampah")}\n\n`
        teks += `Total: ${jumlahSampah} sampah\n\n`
        teks += all.map(o => `${o}\n`).join("")

        if (jumlahSampah > 0) {
          edit3(teks, `Menghapus ${jumlahSampah} file sampah.`, `Sukses menghapus semua sampah.`)
          all.forEach(file => {
            fs.unlinkSync(file)
          })
        } else {
          edit2(teks, `Tidak ada file sampah untuk dihapus.`)
        }
      }
        break

      case 'clearsesi':
      case 'clearallsesi': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let directoryPath = path.join(`./${sessionName}`) //&& './lib') //path.join();
        fs.readdir(directoryPath, async function (err, files) {
          if (err) {
            return m.reply('Tidak dapat memindai direktori: ' + err);
          }
          let filteredArray = await files.filter(item => item.startsWith("session") || item.startsWith("pre-key") || item.startsWith("sender-key"))
          var teks = `Menghapus ${filteredArray.length} file sampah...`
          if (filteredArray.length == 0) return m.reply(teks)
          /*filteredArray.map(function(e, i){
          teks += (i+1)+`. ${e}\n`
          })*/
          edit2(teks, 'Berhasil menghapus semua sampah')
          await filteredArray.forEach(function (file) {
            fs.unlinkSync(`./${sessionName}/${file}`)
          });
        });
      }
        break

      case 'getdb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        aspir.sendMessage(from, {
          document: fs.readFileSync('./data/db/database.json'),
          caption: 'Database Bot',
          mimetype: 'application/json',
          fileName: 'database.json'
        }, {
          quoted: m
        })
      }
        break

      case 'getfolder': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`*CONTOH PENGGUNAAN*\n\n${command} ./foldername\n\nInfo lebih: $ ls ./`);

        const folderPath = text;
        const zipPath = `${folderPath}.zip`;

        try {
          exec(`zip -r ${zipPath} ${folderPath}`, (error, stdout, stderr) => {
            if (error) {
              console.error(`Error saat mengompresi folder: ${error.message}`);
              return m.reply('Terjadi kesalahan saat mengompresi folder. Pastikan perintah zip tersedia di sistem.');
            }
            if (stderr) console.error(`Stderr: ${stderr}`);
            if (stdout) console.log(`Stdout: ${stdout}`);
            aspir.sendMessage(m.chat, {
              document: fs.readFileSync(zipPath),
              caption: folderPath,
              mimetype: 'application/zip',
              fileName: path.basename(zipPath)
            }, {
              quoted: m
            });
            fs.unlinkSync(zipPath);
          });
        } catch (err) {
          console.error('Terjadi kesalahan:', err);
          m.reply('Terjadi kesalahan saat mengompresi atau mengirim folder.');
        }
      }
        break

      case 'getfile': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!args[0]) return m.reply(`*CONTOH PENGGUNAAN*\n\n${command} ./case.js\nBisa js/json dll.\n\nInfo lebih: $ ls`);

        const filePath = args[0];
        const mimeType = getMimeType(filePath);
        const fileName = path.basename(filePath);

        try {
          aspir.sendMessage(m.chat, {
            document: fs.readFileSync(filePath),
            caption: filePath,
            mimetype: mimeType,
            fileName: fileName
          }, {
            quoted: m
          });
        } catch (err) {
          m.reply('Tidak dapat menemukan file yang kamu cari');
        }
      }
        break

      case 'getfile2': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`*CONTOH PENGGUNAAN*\n\n#1: ${command} ./gambar.jpg\n#2: ${command} ./data/gambar.jpg\n\nInfo lebih: $ ls`);

        const filePath = text;
        const fileName = path.basename(filePath);
        const mimeType = getMimeType(filePath);
        const isImage = /\.(jpg|jpeg|png|gif|bmp|svg|webp|tiff)$/i.test(fileName);

        try {
          if (isImage) {
            aspir.sendMessage(from, {
              image: fs.readFileSync(filePath),
              caption: filePath,
            }, {
              quoted: m
            });
          } else {
            aspir.sendMessage(from, {
              document: fs.readFileSync(filePath),
              caption: filePath,
              mimetype: mimeType,
              fileName: fileName
            }, {
              quoted: m
            });
          }
        } catch (err) {
          m.reply('Tidak dapat menemukan file yang kamu cari');
        }
      }
        break

      case 'addfolder': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text.startsWith("./")) {
          return m.reply(`Format salah. Contoh penggunaan: ${command} ./foldername`);
        }
        let folderPath = path.resolve(text);
        try {
          if (fs.existsSync(folderPath)) {
            return m.reply('Folder sudah ada di lokasi tersebut!');
          }
          fs.mkdirSync(folderPath, {
            recursive: true
          });
          m.reply(`Berhasil membuat folder ${folderPath}`);
        } catch (error) {
          console.error('Error:', error);
          m.reply('Terjadi kesalahan saat membuat folder. Silakan coba lagi.');
        }
      }
        break

      case 'addfile': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text.includes("./")) return m.reply(`Contoh: ${command} ./path/to/file.txt`);
        let filePath = path.resolve(text);
        let dir = path.dirname(filePath);
        let fileName = path.basename(filePath);
        if (!fs.existsSync(dir)) {
          return m.reply('Direktori tidak ditemukan!');
        }
        let media = await downloadContentFromMessage(m.quoted, "document");
        let buffer = Buffer.from([]);
        for await (const chunk of media) {
          buffer = Buffer.concat([buffer, chunk]);
        }
        if (fs.existsSync(filePath)) {
          fs.appendFileSync(filePath, buffer);
          m.reply(`Berhasil menambahkan konten ke ${fileName}`);
        } else {
          fs.writeFileSync(filePath, buffer);
          m.reply(`Berhasil membuat file ${fileName} dan menambahkan konten.`);
        }
      }
        break

      case 'delfolder': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!text) return m.reply(`*CONTOH PENGGUNAAN*\n\n#1: ${command} ./lib\n#2: ${command} ./lib/general\n\nInfo lebih: $ ls`)
        const folderPath = path.resolve(text)
        const basePath = path.resolve('./')
        if (!folderPath.startsWith(basePath)) {
          return m.reply('Kamu tidak memiliki izin untuk menghapus folder ini')
        }
        fs.stat(folderPath, (err, stats) => {
          if (err) {
            return m.reply('Folder yang kamu cari tidak ditemukan')
          }
          if (!stats.isDirectory()) {
            return m.reply('Path yang diberikan bukan sebuah folder')
          }
          fs.rmdir(folderPath, {
            recursive: true
          }, (err) => {
            if (err) {
              console.error(err)
              return m.reply('Tidak dapat menghapus folder yang kamu cari')
            }
            m.reply(`Folder ${path.basename(folderPath)} berhasil dihapus`)
          })
        })
      }
        break

      case 'delfile': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!text) return m.reply(`*CONTOH PENGGUNAAN*\n\n#1: ${command} ./aspir.js\n#2: ${command} ./data/users.json\n\nInfo lebih: $ ls`)

        const filePath = path.resolve(text)
        const basePath = path.resolve('./')
        if (!filePath.startsWith(basePath)) {
          return m.reply('Kamu tidak memiliki izin untuk menghapus file ini')
        }
        try {
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath)
            m.reply(`File ${path.basename(filePath)} berhasil dihapus`)
          } else {
            m.reply('File yang kamu cari tidak ditemukan')
          }
        } catch (err) {
          console.error(err)
          m.reply('Tidak dapat menghapus file yang kamu cari')
        }
      }
        break

      case 'sendfile': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!m.quoted) return m.reply('Kutip pesan seseorang!');
        if (!args[0]) return m.reply(`*CONTOH PENGGUNAAN*\n\n${command} kutip ./case.js\nBisa js/json dll.\n\nInfo lebih: $ ls`);

        const filePath = args[0];
        const mimeType = getMimeType(filePath);
        const fileName = path.basename(filePath);
        const targetUser = m.mentionedJid[0] || (m.quoted ? m.quoted.sender : args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net');

        try {
          aspir.sendMessage(targetUser, {
            document: fs.readFileSync(filePath),
            caption: filePath,
            mimetype: mimeType,
            fileName: fileName
          }, {
            quoted: m
          });
          m.reply(`File ${fileName} berhasil terkirim!`);
        } catch (err) {
          m.reply('Tidak dapat menemukan file yang kamu cari');
        }
      }
        break

      case 'move': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text.includes(",") || !text.includes("./")) return m.reply(`Contoh: ${command} index.js, ./lib`);
        let [sourceFile, destDir] = text.split(",").map(item => item.trim());
        let sourcePath = path.resolve(sourceFile);
        let fileName = path.basename(sourcePath);
        let destDirPath = path.resolve(destDir);
        let destinationPath = path.resolve(destDirPath, fileName);
        const allowedExtensions = ['.js', '.txt', '.json', '.md', '.jpg', '.png', '.webp'];
        if (!allowedExtensions.includes(path.extname(sourcePath))) {
          return m.reply('Jenis file tidak didukung!');
        }
        if (!fs.existsSync(sourcePath)) {
          return m.reply(`File ${sourceFile} tidak ditemukan!`);
        }
        if (!fs.existsSync(destDirPath)) {
          return m.reply(`Direktori tujuan ${destDirPath} tidak ditemukan!`);
        }
        try {
          fs.accessSync(sourcePath, fs.constants.R_OK);
          fs.accessSync(destDirPath, fs.constants.W_OK);
        } catch (err) {
          return m.reply('Akses file atau direktori ditolak!');
        }
        let baseFileName = path.basename(fileName, path.extname(fileName));
        let fileExtension = path.extname(fileName);
        let counter = 1;
        while (fs.existsSync(destinationPath)) {
          destinationPath = path.resolve(destDirPath, `${baseFileName}_clone${counter}${fileExtension}`);
          counter++
        }
        try {
          fs.renameSync(sourcePath, destinationPath);
          m.reply(`*FILE TELAH DIPINDAHKAN*\nNama: ${path.basename(destinationPath)}\nDari: ${sourcePath}\nKe: ${destinationPath}`);
        } catch (err) {
          m.reply(`Gagal memindahkan file: ${err.message}`);
        }
      }
        break

      case 'bcgc':
      case 'bcgrup': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!isPc) return onlyPrivat()
        preact()
        if (!text) m.reply(`Contoh: ${command} teks`)
        let getGroups = await aspir.groupFetchAllParticipating()
        let groups = Object.entries(getGroups).slice(0).map(entry => entry[1])
        let anu = groups.map(v => v.id)
        for (let i of anu) {
          await sleep(1500)
          let metadat72 = await aspir.groupMetadata(i)
          let participanh = await metadat72.participants
          let msg = generateWAMessageFromContent(i, {
            viewOnceMessage: {
              message: {
                "messageContextInfo": {
                  "deviceListMetadata": {},
                  "deviceListMetadataVersion": 2
                },
                interactiveMessage: proto.Message.InteractiveMessage.create({
                  contextInfo: {
                    mentionedJid: participanh.map(a => a.id),
                    forwardingScore: 99999999999,
                    isForwarded: false,
                    forwardedNewsletterMessageInfo: {
                      newsletterJid: chjid + '@newsletter',
                      newsletterName: `Channel ${wm}`,
                      serverMessageId: 145
                    },
                    businessMessageForwardInfo: {
                      businessOwnerJid: aspir.decodeJid(aspir.user.id)
                    },
                  },
                  body: proto.Message.InteractiveMessage.Body.create({
                    text: text
                  }),
                  footer: proto.Message.InteractiveMessage.Footer.create({
                    text: ``
                  }),
                  header: proto.Message.InteractiveMessage.Header.create({
                    title: "",
                    subtitle: "",
                    hasMediaAttachment: false
                  }),
                  nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                    buttons: [{
                      text: '-'
                    }],
                  })
                })
              }
            }
          }, {})
          await aspir.relayMessage(i, msg.message, {
            messageId: msg.key.id
          })
        }
        m.reply(`Berhasil mengirim broadcast ke ${anu.length} grup!`)
      }
        break

      case 'bcimg':
      case 'bcvid': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!isPc) return onlyPrivat()
        if (!isMediaa) return m.reply('Harus berupa gambar/vidio!')
        if (!text) return m.reply(`Contoh: ${command} teks`)
        preact()
        let getGroups = await aspir.groupFetchAllParticipating()
        let groups = Object.entries(getGroups).slice(0).map((entry) => entry[1])
        let anu = groups.map((v) => v.id)
        for (let xnxx of anu) {
          let metadat72 = await aspir.groupMetadata(xnxx)
          let participanh = await metadat72.participants
          if (/image/.test(mime)) {
            media = await aspir.downloadAndSaveMediaMessage(quoted)
            mem = await uptotelegra(media)
            let msg = generateWAMessageFromContent(xnxx, {
              viewOnceMessage: {
                message: {
                  "messageContextInfo": {
                    "deviceListMetadata": {},
                    "deviceListMetadataVersion": 2
                  },
                  interactiveMessage: proto.Message.InteractiveMessage.create({
                    contextInfo: {
                      mentionedJid: participanh.map(a => a.id),
                      forwardingScore: 99999999999,
                      isForwarded: false,
                      forwardedNewsletterMessageInfo: {
                        newsletterJid: chjid + '@newsletter',
                        newsletterName: `Channel ${wm}`,
                        serverMessageId: 145
                      },
                      businessMessageForwardInfo: {
                        businessOwnerJid: aspir.decodeJid(aspir.user.id)
                      },
                    },
                    body: proto.Message.InteractiveMessage.Body.create({
                      text: text
                    }),
                    footer: proto.Message.InteractiveMessage.Footer.create({
                      text: ``
                    }),
                    header: proto.Message.InteractiveMessage.Header.create({
                      title: "",
                      subtitle: "",
                      hasMediaAttachment: true,
                      ...(await prepareWAMessageMedia({
                        image: {
                          url: mem
                        }
                      }, {
                        upload: aspir.waUploadToServer
                      }))
                    }),
                    nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                      buttons: [{
                        text: '-'
                      }],
                    })
                  })
                }
              }
            }, {})
            await aspir.relayMessage(xnxx, msg.message, {
              messageId: msg.key.id
            })
            await sleep(2000)
          } else {
            if (/video/.test(mime)) {
              media1 = await aspir.downloadAndSaveMediaMessage(quoted)
              mem1 = await uptotelegra(media1)
              await aspir.sendMessage(xnxx, {
                video: {
                  url: mem1
                },
                caption: `${kapital(text)}`,
                contextInfo: {
                  mentionedJid: participanh.map(a => a.id)
                }
              }, {
                quoted: m
              })
              await sleep(2000)
            } else {
              await aspir.sendMessage(xnxx, {
                text: `${kapital(text)}`,
                contextInfo: {
                  mentionedJid: participanh.map(a => a.id)
                }
              }, {
                quoted: floc
              })
              await sleep(2000)
            }
          }
          m.reply(`Berhasil mengirim broadcast ke ${anu.length} grup!`)
        }
      }
        break

      case 'adduserdb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!froms) return m.reply('Tag seseorang!')
        if (!db.data.users[froms].daftar) return m.reply('User sudah terdaftar di database!')
        const currentTimee = Date.now()
        global.db.data.users[froms] = {
          daftar: true,
          nama: `${pushname}`,
          otp: randomNomor(1000, 9999),
          email: '-',
          serial: '-',
          aspir: false,
          lastUnregTime: currentTimee,
          gold: 0,
          saldo: 0,
          limit: 0,
          level: 0,
          exp: 0
        }
        var jeje = `Berhasil add @${froms.split('@')[0]} ke database user.`
        await reply(jeje)
      }
        break

      case 'deluserdb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!froms) return m.reply('Tag seseorang!')
        delete db.data.users[froms]
        peeee = `Berhasil del @${froms.split('@')[0]} dari database user.`
        reply(peeee)
      }
        break

      case 'block':
      case 'blok': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!text) return m.reply(`Contoh: ${command} 628xxx`)
        let blok = q.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
        aspir.updateBlockStatus(blok, 'block')
        m.reply(`Berhasil block @${blok.split('@')[0]}`)
      }
        break

      case 'unblock':
      case 'unblok': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!text) return m.reply(`Contoh: ${command} 628xxx`)
        let unblok = q.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
        aspir.updateBlockStatus(unblok, 'unblock')
        m.reply(`Berhasil unblock ${unblok.split('@')[0]}`)
      }
        break

      case 'listblock':
      case 'listblok': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let listblok = await aspir.fetchBlocklist()
        m.reply(`${monospace("LIST  BLOCK")}\n` + `Total: ${listblok == undefined ? '*0* diblokir' : '*' + listblok.length + '* diblokir'}\n\n` + listblok.map(v => '• @' + v.replace(/@.+/, '')).join`\n`)
      }
        break

      case 'publik':
      case 'public': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        aspir.public = true
        m.reply('Sukses mengubah ke mode public')
      }
        break

      case 'self':
      case 'self': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        aspir.public = false
        m.reply('Sukses mengubah ke mode self')
      }
        break

      case 'restart': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!text) return m.reply('Masukan dulu password script ini!')
        const keyData = await axios.get(decodedURL, {
          headers: {
            'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, Gecko) Chrome/95.0.4638.69 Safari/537.36"
          }
        }).then(res => res.data).catch(() => null)
        if (text !== keyData.key) {
          return m.reply('Password salah!')
        } else {
          edit2("Merestart server...", "Sukses merestart server!\nBuka console untuk masukkan password script.")
          await sleep(5000)
          process.exit()
        }
      }
        break

      case 'join':
      case 'joingc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn();
        if (!text) return m.reply(`Contoh: ${command} linkgc`)
        if (!isUrl(args[0]) && !args[0].includes('whatsapp.com')) return m.reply('Harus berupa link grup WhatsApp!')
        aspir.sendMessage(m.chat, {
          text: 'Sukses join ke grup.'
        }, {
          quoted: m
        })
        let result = args[0].split('https://chat.whatsapp.com/')[1]
        await aspir.groupAcceptInvite(result)
      }
        break

      case 'setnamabot': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!text) return m.reply(`Contoh: ${command} aspir`)
        await aspir.updateProfileName(text)
        await m.reply(`Sukses mengganti nama bot!`)
      }
        break

      case 'setbiobot': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!text) return m.reply(`Contoh: ${command} aktif`)
        await aspir.updateProfileStatus(text)
        await m.reply(`Sukses mengganti bio bot!`)
      }
        break

      case 'setppbot': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!quoted) return m.reply(`Kirim/kutip gambar dengan caption ${command}`)
        if (!/image/.test(mime)) return m.reply(`Kirim/kutip gambar dengan caption ${command}`)
        if (/webp/.test(mime)) return m.reply(`Kirim/kutip gambar dengan caption ${command}`)
        let media = await aspir.downloadAndSaveMediaMessage(quoted)
        await aspir.updateProfilePicture(botNumber, {
          url: media
        }).catch((err) => fs.unlinkSync(media))
        m.reply('Sukses mengganti pp bot!')
      }
        break

      case 'delppbot': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        await aspir.removeProfilePicture(botNumber)
        await m.reply(`Sukses menghapus pp bot!`)
      }
        break

      case 'autotyping': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} on/off`)
        if (args[0] === 'on') {
          global.autotyping = true
          await m.reply('Sukses mengaktifkan autotyping.')
        } else if (args[0] === 'off') {
          global.autotyping = false
          await m.reply('Sukses menonaktifkan autotyping.')
        }
      }
        break

      case 'autoread': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} on/off`)
        if (args[0] === 'on') {
          global.autoread = true
          await m.reply('Sukses mengaktifkan autoread.')
        } else if (args[0] === 'off') {
          global.autoread = false
          await m.reply('Sukses menonaktifkan autoread.')
        }
      }
        break

      case 'autobio': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} on/off`)
        if (args[0] === 'on') {
          global.autobio = true
          await m.reply('Sukses mengaktifkan autobio.')
        } else if (args[0] === 'off') {
          global.autobio = false
          await m.reply('Sukses menonaktifkan autobio.')
        }
      }
        break

      case 'anticall': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} on/off`)
        if (args[0] === 'on') {
          global.anticall = true
          await m.reply('Sukses mengaktifkan anticall.')
        } else if (args[0] === 'off') {
          global.anticall = false
          await m.reply('Sukses menonaktifkan anticall.')
        }
      }
        break

      case 'antispam': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args[0]) return m.reply(`Contoh: ${command} on/off`)
        if (args[0] === 'on') {
          global.antispam = true
          await m.reply('Sukses mengaktifkan antispam.')
        } else if (args[0] === 'off') {
          global.antispam = false
          await m.reply('Sukses menonaktifkan antispam.')
        }
      }
        break

      case 'antibot': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isAdmins) return onlyOa()
        if (!args[0]) return m.reply(`Contoh: ${command} on/off`)
        if (args[0] === 'on') {
          global.antibot = true
          await m.reply('Sukses mengaktifkan antibot.')
        } else if (args[0] === 'off') {
          global.antibot = false
          await m.reply('Sukses menonaktifkan antibot.')
        }
      }
        break

      case 'ban': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        try {
          let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          if (own.includes(users)) return m.reply('Masa ke owner sendiri.')
          if (!m.mentionedJid[0] && !m.quoted && !text) return m.reply(`Tag/kutip pesan seseorang!`)
          db.data.users[users].banned = true
          aspir.sendTextWithMentions(m.chat, `Sukses banned user.`, m)
        } catch (err) {
          m.reply(`Tag/kutip pesan seseorang!`)
        }
      }
        break

      case 'unban': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        try {
          let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          if (!m.mentionedJid[0] && !m.quoted && !text) return m.reply(`Tag/kutip pesan seseorang!`)
          db.data.users[users].banned = false
          aspir.sendTextWithMentions(m.chat, `Sukses unbanned user.`, m)
        } catch (err) {
          m.reply(`Tag/kutip pesan seseorang!`)
        }
      }
        break

      case 'listban': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let bannedUsers = Object.keys(db.data.users).filter(user => db.data.users[user].banned)
        if (bannedUsers.length === 0) return m.reply('Tidak ada user yang dibanned')
        let txt = `List user yang dibanned\nTotal: ${bannedUsers.length}\n\n`
        for (let user of bannedUsers) {
          txt += `• @${user.split('@')[0]}\n`
        }
        aspir.sendTextWithMentions(m.chat, txt, m)
      }
        break

      case 'creategc':
      case 'creategrup': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!args.join(" ")) return m.reply(`Contoh: ${command} namagrup`)
        try {
          let cret = await aspir.groupCreate(args.join(" "), [])
          let response = await aspir.groupInviteCode(cret.id)
          let teks2 = `*BERHASIL MEMBUAT GRUP*

• Nama: ${cret.subject}
• Owner: @${cret.owner.split("@")[0]}
• Dibuat: ${moment(cret.creation * 1000).tz("Asia/Kolkata").format("DD/MM/YYYY HH:mm:ss")}
• ID: ${cret.id}
• Link: chat.whatsapp.com/${response}`
          m.reply(teks2)
        } catch {
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'addexc':
      case 'addexcept': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!text) return m.reply(`Contoh: ${command} ./namaFile.js`)
        if (!text.includes('./')) return m.reply(`Contoh: ${command} ./namaFile.js`)
        const namaa = text.trim()
        if (!exceptFiles.includes(namaa)) {
          exceptFiles.push(namaa)
          m.reply(`File ${namaa} berhasil ditambahkan`)
        } else {
          m.reply(`File ${namaa} udah ada sebelumnya`)
        }
      }
        break

      case 'delexc':
      case 'delexcept': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!text) return m.reply(`Contoh: ${command} ./namaFile.js`)
        if (!text.includes('./')) return m.reply(`Contoh: ${command} ./namaFile.js`)
        const namaf = text.trim()
        const index = exceptFiles.indexOf(namaf)
        if (index > -1) {
          exceptFiles.splice(index, 1)
          m.reply(`File ${namaf} berhasil dihapus`)
        } else {
          m.reply(`File ${namaf} tidak ditemukan`)
        }
      }
        break

      case 'listexc':
      case 'listexcept': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (exceptFiles.length === 0) return m.reply('Tidak ada file yang dikecualikan')
        const list = exceptFiles.join('\n')
        m.reply(`List file yang dikecualikan:\n\n${list}`)
      }
        break

      case 'read': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!text) return m.reply(`Contoh: ${command} ./namaFile.js atau ./namaFile.json`)
        const filePath = text.trim()
        if (exceptFiles.includes(filePath)) {
          return m.reply('File tersebut diblok/dikecualikan!')
        }
        try {
          const isinya = await fs.promises.readFile(filePath, "utf-8")
          m.reply(isinya)
        } catch (err) {
          console.error(err)
          m.reply(`Terjadi kesalahan`)
        }
      }
        break

      case 'gh':
      case 'db': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (args.length === 0) {
          m.reply(`
List command di case ${command}:
1. Buat Repository
 • ${command} c-repo namaRepo public/private

2. Hapus Repository
 • ${command} d-repo namaRepo

3. Info Repository
 • ${command} i-repo namaRepo

4. Backup
 • ${command} backup namaRepo ./path
`)
          return
        }
        if (args[0] === 'c-repo') {
          const [repoName, visibility] = [args[1], args[2] || 'public']
          octokit.repos.createForAuthenticatedUser({
            name: repoName,
            private: visibility === 'private'
          }).then(() => {
            m.reply(`Repo ${repoName} berhasil dibuat`)
          }).catch(err => m.reply('Error creating repo'))
        } else if (args[0] === 'd-repo') {
          const repoName = args[1]
          octokit.repos.delete({
            owner: ghh.name,
            repo: repoName
          }).then(() => {
            m.reply(`Repo ${repoName} berhasil dihapus`)
          }).catch(err => m.reply('Error deleting repo'))
        } else if (args[0] === 'i-repo') {
          const repoName = args[1]
          octokit.repos.get({
            owner: ghh.name,
            repo: repoName
          }).then(repo => {
            const info = `*INFO REPOSITORY*
• Nama Repo: ${repo.data.name}
• Deskripsi: ${repo.data.description || 'Tidak ada desk'}
• Status: ${repo.data.private ? 'Private' : 'Public'}
• Dibuat: ${new Date(repo.data.created_at).toLocaleString()}`
            m.reply(info)
          }).catch(err => m.reply('Error fetching repo info'))
        } else if (args[0] === 'backup') {
          try {
            const repoName = args[1]
            const pathTarget = args[2] || '.'
            const isDirectory = fs.lstatSync(pathTarget).isDirectory()
            if (isDirectory) {
              m.reply('Mengumpulkan semua file di folder untuk di-backup...')
              const ls = (execSync(`ls -R ${pathTarget}`)).toString().split("\n").filter(file => file !== "")
              ls.forEach(async (file) => {
                try {
                  const content = fs.readFileSync(`${pathTarget}/${file}`, {
                    encoding: 'base64'
                  })
                  const filePath = file.startsWith('./') ? file.slice(2) : file
                  await octokit.request('PUT /repos/{owner}/{repo}/contents/{path}', {
                    owner: ghh.name,
                    repo: repoName,
                    path: filePath,
                    message: `Backup ${file}`,
                    content: content
                  })
                  m.reply(`File ${file} berhasil di-backup ke repo ${repoName}.`)
                } catch (err) {
                  console.error(`Error backing up file: ${file}`, err)
                  m.reply(`Error backing up file ${file}: ${err.message}`)
                }
              })
            } else {
              const content = fs.readFileSync(pathTarget, {
                encoding: 'base64'
              })
              const filePath = pathTarget.startsWith('./') ? pathTarget.slice(2) : pathTarget
              await octokit.request('PUT /repos/{owner}/{repo}/contents/{path}', {
                owner: ghh.name,
                repo: repoName,
                path: filePath,
                message: `Backup ${filePath}`,
                content: content
              })
              m.reply(`File ${filePath} berhasil di-backup ke repo ${repoName}`)
            }
          } catch (err) {
            console.error(err)
            m.reply(`Terjadi kesalahan saat backup ke GitHub: ${err.message}`)
          }
        } else {
          m.reply('Cmd tidak ditemukan!')
        }
      }
        break

      // === Group Menu

      case 'add': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup();
        if (!isOwner && !isAdmins) return onlyAdmin();
        if (!isBotAdmins) return onlyBotAdmin();
        let users = m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net';
        try {
          const participants = await aspir.groupMetadata(m.chat);
          await aspir.groupParticipantsUpdate(m.chat, [users], 'add');
          m.reply('Sukses add target.');
        } catch (err) {
          m.reply('Terjadi kesalahan.');
        }
      }
        break

      case 'kick': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup();
        if (!isOwner && !isAdmins) return onlyAdmin();
        if (!isBotAdmins) return onlyBotAdmin();
        let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net';
        try {
          const participants = await aspir.groupMetadata(m.chat);
          await aspir.groupParticipantsUpdate(m.chat, [users], 'remove');
          m.reply('Sukses kick target.');
        } catch (err) {
          m.reply('Terjadi kesalahan.');
        }
      }
        break

      case 'linkgc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isBotAdmins) return onlyBotAdmin()
        let responsee = await aspir.groupInviteCode(m.chat)
        aspir.sendTeks(m.chat, `https://chat.whatsapp.com/${responsee}\n\nLink grup: ${groupMetadata.subject}`, m, {
          detectLink: true
        })
      }
        break

      case 'revoke': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isAdmins) return onlyAdmin()
        if (!isBotAdmins) return onlyBotAdmin()
        await aspir.groupRevokeInvite(m.chat)
          .then(res => {
            m.reply(`Sukses menyetel ulang link grup`)
          }).catch(() => m.reply('Terjadi kesalahan'))
      }
        break

      case 'promote': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isOwner && !isAdmins) return onlyAdmin()
        if (!isBotAdmins) return onlyBotAdmin()
        let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
        await aspir.groupParticipantsUpdate(m.chat, [users], 'promote').then((res) => m.reply('Sukses promote target')).catch((err) => m.reply('Terjadi kesalahan'))
      }
        break

      case 'demote': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isOwner && !isAdmins) return onlyAdmin()
        if (!isBotAdmins) return onlyBotAdmin()
        let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
        await aspir.groupParticipantsUpdate(m.chat, [users], 'demote').then((res) => m.reply('Sukses demote target')).catch((err) => m.reply('Terjadi kesalahan'))
      }
        break

      case 'open':
      case 'buka': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isAdmins) return onlyAdmin()
        if (!isBotAdmins) return onlyBotAdmin()
        aspir.groupSettingUpdate(m.chat, 'not_announcement')
        m.reply(`Sukses membuka grup`)
      }
        break

      // case 'close':
      // case 'tutup': {
      //   // Cek apakah pesan berasal dari grup yang diizinkan
      //   if (m.chat == allowedGroupId) {
      //     const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
      //     if (botNumber !== allowedBotNumber) {
      //       console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
      //       return; // Mengakhiri eksekusi jika tidak diizinkan
      //     }
      //   }
      //   if (!m.isGroup) return onlyGrup()
      //   if (!isAdmins) return onlyAdmin()
      //   if (!isBotAdmins) return onlyBotAdmin()
      //   aspir.groupSettingUpdate(m.chat, 'announcement')
      //   m.reply(`Sukses menutup grup`)
      // }
      //   break

      case 'opentime': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isAdmins) return onlyAdmin();
        if (!isBotAdmins) return onlyBotAdmin();
        const timeUnits = {
          detik: 1000,
          menit: 60000,
          jam: 3600000,
          hari: 86400000
        };
        const unit = args[1]?.toLowerCase();
        const multiplier = timeUnits[unit];
        const duration = parseInt(args[0]);
        if (!multiplier || isNaN(duration) || duration <= 0) {
          return m.reply(`Pilih:\nDetik\nMenit\nJam\nHari\n\nContoh: ${command} 10 detik`);
        }
        const timer = duration * multiplier;
        m.reply(`Open time ${duration} ${unit} dimulai dari sekarang!`);
        const sendReminder = (message, delay) => {
          if (timer > delay) {
            setTimeout(() => {
              m.reply(message);
            }, timer - delay);
          }
        };
        sendReminder(`Pengingat: 10 detik lagi grup akan dibuka!`, 10000);
        setTimeout(() => {
          const open = `*[ OPEN TIME ]* Grup telah dibuka!`;
          aspir.groupSettingUpdate(from, 'not_announcement');
          m.reply(open);
        }, timer);
      }
        break

      // case 'closetime': {
      //   // Cek apakah pesan berasal dari grup yang diizinkan
      //   if (m.chat == allowedGroupId) {
      //     const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
      //     if (botNumber !== allowedBotNumber) {
      //       console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
      //       return; // Mengakhiri eksekusi jika tidak diizinkan
      //     }
      //   }
      //   if (!isAdmins) return onlyAdmin();
      //   if (!isBotAdmins) return onlyBotAdmin();
      //   const timeUnits = {
      //     detik: 1000,
      //     menit: 60000,
      //     jam: 3600000,
      //     hari: 86400000
      //   };
      //   const unit = args[1]?.toLowerCase();
      //   const multiplier = timeUnits[unit];
      //   const duration = parseInt(args[0]);
      //   if (!multiplier || isNaN(duration) || duration <= 0) {
      //     return m.reply(`Pilih:\nDetik\nMenit\nJam\nHari\n\nContoh: ${command} 10 detik`);
      //   }
      //   const timer = duration * multiplier;
      //   m.reply(`Close time ${duration} ${unit} dimulai dari sekarang!`);
      //   const sendReminder = (message, delay) => {
      //     if (timer > delay) {
      //       setTimeout(() => {
      //         m.reply(message);
      //       }, timer - delay);
      //     }
      //   };
      //   sendReminder(`Pengingat: 10 detik lagi grup akan ditutup!`, 10000);
      //   setTimeout(() => {
      //     const close = `*[ CLOSE TIME ]* Grup telah ditutup!`;
      //     aspir.groupSettingUpdate(from, 'announcement');
      //     m.reply(close);
      //   }, timer);
      // }
      //   break

      case 'setsubjek':
        if (!m.isGroup) return onlyGrup()
        if (!isAdmins) return onlyAdmin()
        if (!isBotAdmins) return onlyBotAdmin()
        if (args.length < 1) return m.reply(`Contoh: ${command} teks`)
        await aspir.groupUpdateSubject(from, text)
        m.reply(`Sukses mengganti nama grup`)
        break

      case 'setdesk': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isAdmins) return onlyAdmin()
        if (!isBotAdmins) return onlyBotAdmin()
        if (!text) return m.reply(`Contoh: ${command} teks`)
        await aspir.groupUpdateDescription(from, text)
        m.reply(`Sukses mengganti deskripsi grup`)
      }
        break

      case 'setppgc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isAdmins) return onlyAdmin()
        if (!isBotAdmins) return onlyBotAdmin()
        let media = await aspir.downloadAndSaveMediaMessage(quoted)
        await aspir.updateProfilePicture(m.chat, {
          url: media
        }).catch((err) => fs.unlinkSync(media))
        m.reply("Sukses mengganti profil grup")
      }
        break

      case 'delppgc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isAdmins) return onlyAdmin()
        if (!isBotAdmins) return onlyBotAdmin()
        await aspir.removeProfilePicture(from)
        await m.reply(`Sukses menghapus profil grup`)
      }
        break

      case 'getnamagc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isBotAdmins) return onlyBotAdmin()
        aspirv(`${groupMetadata.subject}`)
      }
        break

      case 'getdeskgc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isBotAdmins) return onlyBotAdmin()
        aspirv(`${groupMetadata.desc}`)
      }
        break

      case 'getppgc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        try {
          avatar = await aspir.profilePictureUrl(m.chat, "image")
        } catch {
          avatar = 'https://i0.wp.com/www.gambarunik.id/wp-content/uploads/2019/06/Top-Gambar-Foto-Profil-Kosong-Lucu-Tergokil-.jpg'
        }
        aspir.sendMessage(m.chat, {
          image: {
            url: avatar
          },
          caption: `© ${wm}`
        }, {
          quoted: m
        })
      }
        break

      case 'getname': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (m.quoted) {
          let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          let nama = aspir.getName(users)
          m.reply(nama)
        } else m.reply('Kutip pesan seseorang!')
      }
        break

      case 'getpp': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (m.quoted) {
          let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          try {
            avatar = await aspir.profilePictureUrl(users, "image")
          } catch {
            avatar = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png?q=60'
          }
          aspir.sendMessage(m.chat, {
            image: {
              url: avatar
            },
            caption: `© ${wm}`
          }, {
            quoted: m
          })
        } else m.reply('Kutip pesan seseorang!')
      }
        break

      case 'infogrup':
      case 'infogc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup();
        let admin = groupMetadata.participants.filter(p => p.admin);
        let creationDate = moment(groupMetadata.creation * 1000).format('DD/MM/YY HH:mm');
        let subject = groupMetadata.subject;
        let restrict = groupMetadata.restrict ? 'Hanya admin' : 'Semua peserta';
        let announce = groupMetadata.announce ? 'Hanya admin' : 'Semua peserta';
        let antiLink = db.data.chats[m.chat].antilink ? 'Aktif' : 'Nonaktif';
        let antiLinkgc = db.data.chats[m.chat].antilinkgc ? 'Aktif' : 'Nonaktif';
        let teks = `${monospace("INFO GROUP")}

Nama grup: ${subject}
Total admin: ${admin.length}
Total member: ${groupMetadata.participants.length}
Tgl dibuat: ${creationDate}

Mengedit info grup:
- ${restrict}
Mengirim pesan:
- ${announce}

Anti-link: ${antiLink}
Anti-linkgc: ${antiLinkgc}

Grup ID: ${groupMetadata.id}`;
        sendMenuWithImage(m.chat, teks, m)
      }
        break

      case 'topglobal': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup();
        let ownerIds = JSON.parse(fs.readFileSync('./data/owner.json'), 'utf-8')
        ownerIds = ownerIds.map(id => id + '@s.whatsapp.net');
        let levelOwners = []
        let levelUsers = Object.keys(global.db.data.users)
          .filter(id => !ownerIds.includes(id))
          .map(id => ({
            id,
            level: global.db.data.users[id].level
          }));
        for (let ownerId of ownerIds) {
          if (global.db.data.users[ownerId]) {
            levelOwners.push({
              id: ownerId,
              level: global.db.data.users[ownerId].level
            });
          }
        }
        levelUsers.sort((a, b) => b.level - a.level);
        let top = '*── 「 TOP GLOBAL - LEVEL 」 ──*\n\n';
        let ownerCount = 1;
        for (let i = 0; i < levelOwners.length; i++) {
          let owner = levelOwners[i];
          let levv = db.data.users[owner.id].level
          let {
            rank,
            rankid
          } = await ranke(owner.id)
          top += `${ownerCount}. OWNER\n  • Rank: ${rank} ${rankid}\n  • Level: ${levv}\n  • Exp: ${db.data.users[owner.id].exp}\n\n`;
          ownerCount++;
        }
        let arrTop = [];
        let total = 10;
        if (levelUsers.length < 10) total = levelUsers.length;
        for (let i = 0; i < total; i++) {
          let lev = db.data.users[levelUsers[i].id].level
          top += `*──────────────*\n\n${i + 1}. ${levelUsers[i].id.split("@")[0]}\n  • Level: ${lev}\n  • Exp: ${db.data.users[levelUsers[i].id].exp}\n\n`;
          arrTop.push(levelUsers[i].id)
        }
        mentions(top, arrTop, true);
      }
        break

      case 'toplocal': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup();
        let anggroup = groupMembers.map(a => a.id);
        let ownerIds = JSON.parse(fs.readFileSync('./data/owner.json'), 'utf-8')
        ownerIds = ownerIds.map(id => id + '@s.whatsapp.net');
        let levelUsers = Object.keys(global.db.data.users)
          .filter(id => !ownerIds.includes(id))
          .map(id => ({
            id,
            level: global.db.data.users[id].level
          }));
        levelUsers.sort((a, b) => b.level - a.level);
        let levelGrupUsers = levelUsers.filter(user => anggroup.includes(user.id));
        let levelOwners = []
        for (let ownerId of ownerIds) {
          if (global.db.data.users[ownerId]) {
            levelOwners.push({
              id: ownerId,
              level: global.db.data.users[ownerId].level
            });
          }
        }
        let combinedLevel = levelOwners.concat(levelGrupUsers);
        combinedLevel.sort((a, b) => b.level - a.level);
        let total = combinedLevel.length < 10 ? combinedLevel.length : 10;
        let top = '*── 「 TOP LOCAL - LEVEL 」 ──*\n\n';
        let arrTop = [];
        for (let i = 0; i < total; i++) {
          let user = combinedLevel[i];
          let rolle = db.data.users[user.id].level
          let {
            rank,
            rankid
          } = await ranke(user.id)
          if (ownerIds.includes(user.id)) {
            top += `${i + 1}. OWNER\n  • Rank: ${rank} ${rankid}\n  • Level: ${rolle}\n  • Exp: ${db.data.users[user.id].exp}\n\n`;
          } else {
            top += `${i + 1}. ${user.id.split("@")[0]}\n  • Level: ${rolle}\n  • Exp: ${db.data.users[user.id].exp}\n\n`;
          }
          arrTop.push(user.id)
        }
        mentions(top, arrTop, true);
      }
        break

      case 'leavegc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!isOwner) return onlyOwn()
          await aspir.groupLeave(m.chat)
        } catch (err) {
          console.error(err)
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'q':
      case 'quoted': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.quoted) return m.reply('Reply pesan seseorang!')
        let quo = await aspir.serializeM(await m.getQuotedObj())
        if (!quo.quoted) return m.reply('Pesan yang kamu reply tidak dikirim oleh bot!')
        await quo.quoted.copyNForward(m.chat, true)
      }
        break

      case 'antilink': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isAdmins) return onlyAdmin()
        if (!isBotAdmins) return onlyBotAdmin()
        if (args[0] === 'on') {
          if (db.data.chats[m.chat].antilink) return m.reply(`Sudah aktif sebelumnya`)
          db.data.chats[m.chat].antilink = true
          m.reply('Sukses mengaktifkan antilink!')
        } else if (args[0] === 'off') {
          if (!db.data.chats[m.chat].antilink) return m.reply(`Sudah nonaktifkan sebelumnya`)
          db.data.chats[m.chat].antilink = false
          m.reply('Sukses menonaktifkan antilink!')
        } else {
          m.reply(`Contoh: ${command} on/off`)
        }
      }
        break

      case 'antilinkgc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isAdmins) return onlyAdmin()
        if (!isBotAdmins) return onlyBotAdmin()
        if (args[0] === 'on') {
          if (db.data.chats[m.chat].antilinkgc) return m.reply(`Sudah aktif sebelumnya`)
          db.data.chats[m.chat].antilinkgc = true
          m.reply('Sukses mengaktifkan antilinkgc!')
        } else if (args[0] === 'off') {
          if (!db.data.chats[m.chat].antilinkgc) return m.reply(`Sudah nonaktifkan sebelumnya`)
          db.data.chats[m.chat].antilinkgc = false
          m.reply('Sukses menonaktifkan antilinkgc!')
        } else {
          m.reply(`Contoh: ${command} on/off`)
        }
      }
        break

      case 'h':
      case 'hidetag': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isOwner && !isAdmins) return onlyOa()
        if (m.quoted) {
          aspir.sendMessage(m.chat, {
            forward: m.quoted.fakeObj,
            mentions: participants.map(a => a.id)
          })
        }
        if (!m.quoted) {
          aspir.sendMessage(m.chat, {
            text: q ? q : '',
            mentions: participants.map(a => a.id)
          }, {
            quoted: ftext
          })
        }
      }
        break

      case 'tagall': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isOwner && !isAdmins) return onlyOa()
        if (!isBotAdmins) return onlyBotAdmin()
        let teks = `*👥 Tag All By Admin*
 
Pesan: ${q ? q : 'Tidak ada'}\n\n`
        for (let mem of participants) {
          teks += `• @${mem.id.split('@')[0]}\n`
        }
        aspir.sendMessage(m.chat, {
          text: teks,
          mentions: participants.map(a => a.id)
        }, {
          quoted: m
        })
      }
        break

      case 'totag': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isOwner && !isAdmins) return onlyOa()
        if (!isBotAdmins) return onlyBotAdmin()
        if (!m.quoted) return m.reply(`Kutip pesan dengan caption ${command}`)
        aspir.sendMessage(m.chat, {
          forward: m.quoted.fakeObj,
          mentions: participants.map(a => a.id)
        })
      }
        break

      case 'del2':
      case 'delete2': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isOwner && !isAdmins) return onlyOa()
        if (!isBotAdmins) return onlyBotAdmin()
        if (!m.quoted) return m.reply('Kutip pesan yang ingin dihapus!')
        let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
        await aspir.sendMessage(m.chat, {
          delete: {
            remoteJid: m.chat,
            id: m.quoted.id,
            participant: m.quoted.sender
          }
        })
      }
        break

      case 'banchat':
      case 'mute': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!m.isGroup) return onlyGrup()
        if (!args[0]) return m.reply(`Contoh: ${command} on/off`)
        if (args[0] === 'on') {
          db.data.chats[m.chat].mute = true
          await m.reply('Sukses mute untuk grup ini.')
        } else if (args[0] === 'off') {
          db.data.chats[m.chat].mute = false
          await m.reply('Sukses mute untuk grup ini.')
        }
      }
        break

      case 'afk': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (m.key.fromMe) return m.reply('Bot tidak dapat AFK')
        if (isAfkOn) return m.reply('AFK sudah diaktifkan sebelumnya')
        let reason = text ? text : 'Tidak ada.'
        afk.addAfkUser(m.sender, Date.now(), reason, _afk)
        aspir.sendTextWithMentions(m.chat, `@${m.sender.split('@')[0]} sedang AFK\nAlasan: ${reason}`, m)
      }
        break

      case 'listonline':
      case 'liston': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let id = args && /\d+\-\d+@g.us/.test(args[0]) ? args[0] : m.chat
        let online = [...Object.keys(store.presences[id]), botNumber]
        aspir.sendText(m.chat, 'List Online:\n\n' + online.map(v => '• @' + v.replace(/@.+/, '')).join`\n`, m, {
          mentions: online
        })
      }
        break

      // === Games Menu

      case 'utangga': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let {
          message,
          idGame
        } = mulaiGame(m.sender)
        m.reply(message)
        break
      }

      case 'join2': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let idGame = args[0]
        let hasil = joinGame(idGame, m.sender)
        m.reply(hasil)
        break
      }

      case 'lempar': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let hasil = mainGameAuto(m.sender)
        m.reply(hasil)
        break
      }

      case 'delutg': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let hasil = hapusGameAuto(m.sender)
        m.reply(hasil)
        break
      }

      case 'family100':
      case 'f100': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        var {
          soal,
          jawaban
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/family100.json')));
        console.log('Jawaban: ' + jawaban)
        let famil = []
        for (let i of jawaban) {
          let fefsh = i.split('/') ? i.split('/')[0] : i
          let iuhbs = fefsh.startsWith(' ') ? fefsh.replace(' ', '') : fefsh
          let axsfh = iuhbs.endsWith(' ') ? iuhbs.replace(iuhbs.slice(-1), '') : iuhbs
          famil.push(axsfh.toLowerCase())
        }
        await m.reply(`*GAME FAMILY 100*\n\nSoal: ${soal}\nTotal jawaban: ${jawaban.length}\n\nWaktu: ${gamewaktu} detik`)
        family100[from] = {
          soal: soal,
          jawaban: famil,
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(async function () {
            let jwb = family100[from].jawaban
            if (from in family100) {
              let teks = `*WAKTU HABIS!*\nJawaban yang belum terjawab:\n`
              for (let i of jwb) {
                teks += `\n${i}`
              }
              m.reply(teks)
              delete family100[from];
            };
          }, gamewaktu * 1000)
        }
      }
        break

      case 'suit':
      case 'suitpvp': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (Object.values(suit).find(roof => roof.id.startsWith('suit') && [roof.p, roof.p2].includes(m.sender))) return m.reply(`Selesaikan suit mu yang sebelumnya!`)
        gue = `0@s.whatsapp.net`
        if (!froms) return m.reply(`Siapa yang ingin kamu tantang?\n\nContoh: ${command} @${gue.split('@')[0]}`)
        if (froms === botNumber) return m.reply(`Tidak bisa bermain dengan bot!`)
        if (Object.values(suit).find(roof => roof.id.startsWith('suit') && [roof.p, roof.p2].includes(froms))) return m.reply(`Orang nya lagi main sama yang lain!`)
        var hadiah = randomNomor(10, 20)
        let poin = 10
        let poin_lose = 10
        let timeout = 60000
        let id = 'suit_' + new Date() * 1
        suit[id] = {
          chat: await aspir.sendTeks(from, `@${m.sender.split('@')[0]} menantang @${froms.split('@')[0]} untuk bermain suit\n\nKirim *gas/gak* untuk bermain`, m),
          id: id,
          p: m.sender,
          p2: froms,
          status: 'Wait',
          hadiah: hadiah,
          waktu: setTimeout(() => {
            if (suit[id]) aspir.sendMessage(from, {
              text: `Waktu suit habis!`
            }, {
              quoted: m
            })
            delete suit[id]
          }, 60000),
          poin,
          poin_lose,
          timeout
        }
      }
        break

      case 'ttt':
      case 'ttc':
      case 'tictactoe': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        let TicTacToe = require("./lib/game/tictactoe")
        this.game = this.game ? this.game : {}
        if (Object.values(this.game).find(room => room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender))) return m.reply('Kamu masih didalam game!')
        let room = Object.values(this.game).find(room => room.state === 'WAITING' && (text ? room.name === text : true))
        if (room) {
          m.reply('Lawan bermain ditemukan!')
          room.o = m.chat
          room.game.playerO = m.sender
          room.state = 'PLAYING'
          let arr = room.game.render().map(v => {
            return {
              X: '❌',
              O: '⭕',
              1: '1️⃣',
              2: '2️⃣',
              3: '3️⃣',
              4: '4️⃣',
              5: '5️⃣',
              6: '6️⃣',
              7: '7️⃣',
              8: '8️⃣',
              9: '9️⃣',
            }[v]
          })
          let str = `Room ID: ${room.id}

${arr.slice(0, 3).join('')}
${arr.slice(3, 6).join('')}
${arr.slice(6).join('')}

Menunggu @${room.game.currentTurn.split('@')[0]}

Ketik .nyerah untuk menyerah`
          if (room.x !== room.o) await aspir.sendText(room.x, str, m, {
            mentions: parseMention(str)
          })
          await aspir.sendText(room.o, str, m, {
            mentions: parseMention(str)
          })
        } else {
          room = {
            id: 'tictactoe-' + (+new Date),
            x: m.chat,
            o: '',
            game: new TicTacToe(m.sender, 'o'),
            state: 'WAITING'
          }
          if (text) room.name = text
          m.reply('Menunggu lawan bermain' + (text ? ` mengetik command dibawah ini ${command} ${text}` : ''))
          this.game[room.id] = room
        }
      }
        break

      case 'delttt':
      case 'delttc':
      case 'deltictactoe': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let roomnya = Object.values(this.game).find(room => room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender))
        if (!roomnya) return m.reply(`Kamu sedang tidak bermain tictactoe!`)
        delete this.game[roomnya.id]
        m.reply(`Game tictactoe telah diakhiri!`)
      }
        break

      case 'tebakbom':
      case 'petakbom': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (petakbom[m.sender]) return m.reply(`Sesi game mu belum terselesaikan, lanjutkan:\n\n${petakbom[sender].board.join("")}\n\nKetik ${prefix}delpetakbom untuk menghapus sesi game`);

        function shuffle(array) {
          return array.sort(() => Math.random() - 0.5);
        }
        petakbom[m.sender] = {
          petak: shuffle([0, 0, 0, 2, 0, 2, 0, 2, 0]),
          board: ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣"],
          bomb: 3,
          lolos: 6,
          pick: 0,
          hadiah: randomNomor(5000, 10000),
          nyawa: ["❤️", "❤️", "❤️"]
        };
        await m.reply(`*PETAK BOM*

${petakbom[m.sender].board.slice(0, 3).join("")}
${petakbom[m.sender].board.slice(3, 6).join("")}
${petakbom[m.sender].board.slice(6).join("")}

Pillih angka diatas tetapi berhati-hati
lah, karena ada bom!

Bomb: ${petakbom[m.sender].bomb}
Nyawa: ${petakbom[m.sender].nyawa.join("")}`);
      }
        break

      case 'delpetakbom': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!(m.sender in petakbom)) return m.reply(`Kamu sedang tidak bermain petakbom!`)
        delete petakbom[m.sender];
        m.reply(`Game petakbom telah diakhiri!`)
      }
        break

      case 'casino': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!text) return m.reply(`Contoh: ${command} @tag nominal`)
        let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
        if (!m.mentionedJid[0] && !m.quoted && !text) return m.reply(`Tag/kutip pesan seseorang!`)
        if (fs.existsSync(`./data/${m.chat}.json`)) return m.reply(`Masih ada sesi sebelumnya\nKetik ${prefix}delcasino untuk menghapus sesi`)
        if (!args[1]) return m.reply('Masukkan nominal nya!')
        if (args[1].includes('-')) return m.reply(`Jangan menggunakan -`)
        if (isNaN(parseInt(args[1]))) return m.reply('Nominal harus herupa angka!')
        var anu = cekSaldo(m.sender)
        var ani = cekSaldo(m.mentionedJid[0])
        if (anu < args[1] || anu == 'undefined') return m.reply(`Saldo tidak mencukupi, kumpulkan terlebih dahulu\nKetik ${prefix}saldo untuk mengecek saldo mu`)
        if (ani < args[1] || ani == 'undefined') return m.reply(`Saldo lawan tidak mencukupi untuk bermain dengan mu`)
        var casinoo = setCasino(`${m.chat}`)
        casinoo.Z = m.sender.replace("@s.whatsapp.net", "")
        casinoo.Y = users
        casinoo.nominal = parseInt(args[1])
        fs.writeFileSync(`./data/${m.chat}.json`, JSON.stringify(casinoo, null, 2))
        var starGame = `*🎰 GAME CASINO 💰*\n\n• @${m.sender.replace("@s.whatsapp.net", "")}\nMenantang 乂\n• ${args[0]}\n\nDengan nominal: Rp ${parseInt(args[1])}\nSilahkan tunggu ${args[0]} memilih Y/N`
        buton = `{\"display_text\":\"TERIMA\",\"id\":\"Y\"}`
        butoff = `{\"display_text\":\"TOLAK\",\"id\":\"N\"}`
        let msg = generateWAMessageFromContent(from, {
          viewOnceMessage: {
            message: {
              "messageContextInfo": {
                "deviceListMetadata": {},
                "deviceListMetadataVersion": 2
              },
              interactiveMessage: proto.Message.InteractiveMessage.create({
                body: proto.Message.InteractiveMessage.Body.create({
                  text: starGame
                }),
                footer: proto.Message.InteractiveMessage.Footer.create({
                  text: `By ${wm}`
                }),
                header: proto.Message.InteractiveMessage.Header.create({
                  title: '',
                  gifPlayback: true,
                  subtitle: '',
                  hasMediaAttachment: false
                }),
                nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                  buttons: [{
                    text: '-'
                  }
                  ],
                }),
                contextInfo: {
                  mentionedJid: [m.sender],
                  forwardingScore: 999,
                  isForwarded: false,
                  forwardedNewsletterMessageInfo: {
                    newsletterJid: chjid + '@newsletter',
                    newsletterName: `${wm}`,
                    serverMessageId: 145
                  }
                }
              })
            }
          }
        }, {
          quoted: m
        })
        await aspir.relayMessage(m.chat, msg.message, {
          messageId: msg.key.id
        })
      }
        break

      case 'delcasino': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (fs.existsSync('./data/' + m.chat + '.json')) {
          var csn = JSON.parse(fs.readFileSync('./data/' + m.chat + '.json'))
          if (csn.Z.includes(m.sender)) {
            deleteCasino(m.chat)
            m.reply('Game casino telah diakhiri!')
          } else if (csn.Y.includes(m.sender)) {
            deleteCasino(m.chat)
            m.reply('Game casino telah diakhiri!')
          } else if (isOwner) {
            deleteCasino(m.chat)
            m.reply('Game casino telah diakhiri!')
          } else {
            m.reply('Hanya untuk pemain!')
          }
        } else {
          m.reply('Kamu sedang tidak bermain casino!')
        }
      }
        break

      case 'wwpc':
      case 'ww':
      case 'werewolf': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const resize = async (image, width, height) => {
          const read = await jimp.read(image);
          const data = await read.resize(width, height).getBufferAsync(jimp.MIME_JPEG);
          return data;
        };

        let {
          emoji_role,
          sesi,
          playerOnGame,
          playerOnRoom,
          playerExit,
          dataPlayer,
          dataPlayerById,
          getPlayerById,
          getPlayerById2,
          killWerewolf,
          killww,
          dreamySeer,
          sorcerer,
          protectGuardian,
          roleShuffle,
          roleChanger,
          roleAmount,
          roleGenerator,
          addTimer,
          startGame,
          playerHidup,
          playerMati,
          vote,
          voteResult,
          clearAllVote,
          getWinner,
          win,
          pagi,
          malam,
          skill,
          voteStart,
          voteDone,
          voting,
          run,
          run_vote,
          run_malam,
          runprefixagi
        } = require('./lib/game/werewolf.js')

        // [ Thumbnail ] 
        let thumb =
          "https://user-images.githubusercontent.com/72728486/235316834-f9f84ba0-8df3-4444-81d8-db5270995e6d.jpg";

        const {
          sender,
          chat
        } = m;
        aspir.werewolf = aspir.werewolf ? aspir.werewolf : {};
        const ww = aspir.werewolf ? aspir.werewolf : {};
        const data = ww[chat];
        const value = args[0];
        const target = args[1];
        let byId = getPlayerById2(sender, parseInt(target), ww);
        // [ Membuat Room ]
        if (value === "create") {
          if (chat in ww) return m.reply("Group masih dalam sesi permainan");
          if (playerOnGame(sender, ww) === true)
            return m.reply("Kamu masih dalam sesi game");
          ww[chat] = {
            room: chat,
            owner: sender,
            status: false,
            iswin: null,
            cooldown: null,
            day: 0,
            time: "malem",
            player: [],
            dead: [],
            voting: false,
            seer: false,
            guardian: [],
          };
          await m.reply("Room berhasil dibuat, ketik *.ww join* untuk bergabung");

          // [ Join sesi permainan ]
        } else if (value === "join") {
          if (!ww[chat]) return m.reply("Belum ada sesi permainan");
          if (ww[chat].status === true)
            return m.reply("Sesi permainan sudah dimulai");
          if (ww[chat].player.length > 16)
            return m.reply("Maaf jumlah player telah penuh");
          if (playerOnRoom(sender, chat, ww) === true)
            return m.reply("Kamu sudah join dalam room ini");
          if (playerOnGame(sender, ww) === true)
            return m.reply("Kamu masih dalam sesi game");
          let data = {
            id: sender,
            number: ww[chat].player.length + 1,
            sesi: chat,
            status: false,
            role: false,
            effect: [],
            vote: 0,
            isdead: false,
            isvote: false,
          };
          ww[chat].player.push(data);
          let player = [];
          let text = `\n*⌂ W E R E W O L F - P L A Y E R*\n\n`;
          for (let i = 0; i < ww[chat].player.length; i++) {
            text += `${ww[chat].player[i].number}) @${ww[chat].player[i].id.replace(
              "@s.whatsapp.net",
              ""
            )}\n`;
            player.push(ww[chat].player[i].id);
          }
          text += "\nJumlah player minimal adalah 5 dan maximal 15";
          aspir.sendMessage(
            m.chat, {
            text: text.trim(),
            contextInfo: {
              externalAdReply: {
                title: "W E R E W O L F",
                mediaType: 1,
                renderLargerThumbnail: true,
                thumbnail: await resize(thumb, 300, 175),
                sourceUrl: web,
                mediaUrl: thumb,
              },
              mentionedJid: player,
            },
          }, {
            quoted: m
          }
          );
          // [ Game Play ]
        } else if (value === "start") {
          if (!ww[chat]) return m.reply("Belum ada sesi permainan");
          if (ww[chat].player.length === 0)
            return m.reply("Room belum memiliki player");
          if (ww[chat].player.length < 5)
            return m.reply("Maaf jumlah player belum memenuhi syarat");
          if (playerOnRoom(sender, chat, ww) === false)
            return m.reply("Kamu belum join dalam room ini");
          if (ww[chat].cooldown > 0) {
            if (ww[chat].time === "voting") {
              clearAllVote(chat, ww);
              addTimer(chat, ww);
              return await run_vote(aspir.chat, ww);
            } else if (ww[chat].time === "malem") {
              clearAllVote(chat, ww);
              addTimer(chat, ww);
              return await run_malam(aspir.chat, ww);
            } else if (ww[chat].time === "pagi") {
              clearAllVote(chat, ww);
              addTimer(chat, ww);
              return await runprefixagi(aspir.chat, ww);
            }
          }
          if (ww[chat].status === true)
            return m.reply("Sesi permainan telah dimulai");
          if (ww[chat].owner !== sender)
            return m.reply(
              `Hanya @${ww[chat].owner.split("@")[0]} yang dapat memulai permainan`
            );
          let list1 = "";
          let list2 = "";
          let player = [];
          roleGenerator(chat, ww);
          addTimer(chat, ww);
          startGame(chat, ww);
          for (let i = 0; i < ww[chat].player.length; i++) {
            list1 += `(${ww[chat].player[i].number}) @${ww[chat].player[
              i
            ].id.replace("@s.whatsapp.net", "")}\n`;
            player.push(ww[chat].player[i].id);
          }
          for (let i = 0; i < ww[chat].player.length; i++) {
            list2 += `(${ww[chat].player[i].number}) @${ww[chat].player[
              i
            ].id.replace("@s.whatsapp.net", "")} ${ww[chat].player[i].role === "werewolf" ||
              ww[chat].player[i].role === "sorcerer"
              ? `[${ww[chat].player[i].role}]`
              : ""
              }\n`;
            player.push(ww[chat].player[i].id);
          }
          for (let i = 0; i < ww[chat].player.length; i++) {
            // [ Werewolf ]
            if (ww[chat].player[i].role === "werewolf") {
              if (ww[chat].player[i].isdead != true) {
                var textt = `Hai ${aspir.getName(
                  ww[chat].player[i].id
                )}, Kamu telah dipilih untuk memerankan *Werewolf* ${emoji_role(
                  "werewolf"
                )} pada permainan kali ini, silahkan pilih salah satu player yang ingin kamu makan pada malam hari ini\n*LIST PLAYER*:\n${list2}\n\nKetik *.wwpc kill nomor* untuk membunuh player`;
                await aspir.sendMessage(ww[chat].player[i].id, {
                  text: textt,
                  mentions: player,
                });
              }
              // [ villager ]
            } else if (ww[chat].player[i].role === "warga") {
              if (ww[chat].player[i].isdead != true) {
                let texttt = `*⌂ W E R E W O L F - G A M E*\n\nHai ${aspir.getName(
                  ww[chat].player[i].id
                )} Peran kamu adalah *Warga Desa* ${emoji_role(
                  "warga"
                )}, tetap waspada, mungkin *Werewolf* akan memakanmu malam ini, silakan masuk kerumah masing masing.\n*LIST PLAYER*:\n${list1}`;
                await aspir.sendMessage(ww[chat].player[i].id, {
                  text: texttt,
                  mentions: player,
                });
              }

              // [ Penerawangan ]
            } else if (ww[chat].player[i].role === "seer") {
              if (ww[chat].player[i].isdead != true) {
                let texxt = `Hai ${aspir.getName(
                  ww[chat].player[i].id
                )} Kamu telah terpilih  untuk menjadi *Penerawang* ${emoji_role(
                  "seer"
                )}. Dengan sihir yang kamu punya, kamu bisa mengetahui peran pemain pilihanmu.\n*LIST PLAYER*:\n${list1}\n\nKetik *.wwpc dreamy nomor* untuk melihat role player`;

                await aspir.sendMessage(ww[chat].player[i].id, {
                  text: texxt,
                  mentions: player,
                });
              }

              // [ Guardian ]
            } else if (ww[chat].player[i].role === "guardian") {
              if (ww[chat].player[i].isdead != true) {
                let teext = `Hai ${aspir.getName(
                  ww[chat].player[i].id
                )} Kamu terpilih untuk memerankan *Malaikat Pelindung* ${emoji_role(
                  "guardian"
                )}, dengan kekuatan yang kamu miliki, kamu bisa melindungi para warga, silahkan pilih salah 1 player yang ingin kamu lindungi\n*LIST PLAYER*:\n${list1}\n\nKetik *.wwpc deff nomor* untuk melindungi player`;

                await aspir.sendMessage(ww[chat].player[i].id, {
                  text: teext,
                  mentions: player,
                });
              }

              // [ Sorcerer ]
            } else if (ww[chat].player[i].role === "sorcerer") {
              if (ww[chat].player[i].isdead != true) {
                let textu = `Hai ${aspir.getName(
                  ww[chat].player[i].id
                )} Kamu terpilih sebagai Penyihir ${emoji_role(
                  "sorcerer"
                )}, dengan kekuasaan yang kamu punya, kamu bisa membuka identitas para player, silakan pilih 1 orang yang ingin kamu buka identitasnya\n*LIST PLAYER*:\n${list2}\n\nKetik *.wwpc sorcerer nomor* untuk melihat role player`;

                await aspir.sendMessage(ww[chat].player[i].id, {
                  text: textu,
                  mentions: player,
                });
              }
            }
          }
          await aspir.sendMessage(m.chat, {
            text: "*⌂ W E R E W O L F - G A M E*\n\nGame telah dimulai, para player akan memerankan perannya masing masing, silahkan cek chat pribadi untuk melihat role kalian. Berhati-hatilah para warga, mungkin malam ini adalah malah terakhir untukmu",
            contextInfo: {
              externalAdReply: {
                title: "W E R E W O L F",
                mediaType: 1,
                renderLargerThumbnail: true,
                thumbnail: await resize(thumb, 300, 175),
                sourceUrl: web,
                mediaUrl: thumb,
              },
              mentionedJid: player,
            },
          });
          await run(aspir.chat, ww);
        } else if (value === "kill") {
          let byId = getPlayerById2(sender, parseInt(target), ww)
          if (dataPlayer(sender, ww).role !== "werewolf")
            return m.reply("Peran ini bukan untuk kamu");
          if (byId.db.data.role === "sorcerer")
            return m.reply("Tidak bisa menggunakan skill untuk teman");
          if (playerOnGame(sender, ww) === false)
            return m.reply("Kamu tidak dalam sesi game")
          if (dataPlayer(sender, ww).status === true)
            return m.reply("Skill telah digunakan, skill hanya bisa digunakan sekali setiap malam")
          if (dataPlayer(sender, ww).isdead === true)
            return m.reply("Kamu sudah mati")
          if (!target || target.length < 1 || target.split('').length > 2)
            return m.reply(`Masukan nomor player \nContoh : \n${command} kill 1`)
          if (isNaN(target))
            return m.reply("Gunakan hanya nomor")
          if (byId.db.data.isdead === true)
            return m.reply("Player sudah mati")
          if (byId.db.data.id === sender)
            return m.reply("Tidak bisa menggunakan skill untuk diri sendiri")
          if (byId === false)
            return m.reply("Player tidak terdaftar")
          m.reply("Berhasil membunuh player " + parseInt(target))
            .then(() => {
              dataPlayer(sender, ww).status = true;
              killWerewolf(sender, parseInt(target), ww);
            });
        } else if (value === "dreamy") {
          if (dataPlayer(sender, ww).role !== "seer")
            return m.reply("Peran ini bukan untuk kamu");
          if (playerOnGame(sender, ww) === false)
            return m.reply("Kamu tidak dalam sesi game")
          if (dataPlayer(sender, ww).status === true)
            return m.reply("Skill telah digunakan, skill hanya bisa digunakan sekali setiap malam")
          if (dataPlayer(sender, ww).isdead === true)
            return m.reply("Kamu sudah mati")
          if (!target || target.length < 1 || target.split('').length > 2)
            return m.reply(`Masukan nomor player \nContoh : \n${command} kill 1`)
          if (isNaN(target))
            return m.reply("Gunakan hanya nomor")
          let byId = getPlayerById2(sender, parseInt(target), ww)
          if (byId.db.data.isdead === true)
            return m.reply("Player sudah mati")
          if (byId.db.data.id === sender)
            return m.reply("Tidak bisa menggunakan skill untuk diri sendiri")
          if (byId === false)
            return m.reply("Player tidak terdaftar")
          let dreamy = dreamySeer(sender, parseInt(target), ww);
          m.reply(`Berhasil membuka identitas player ${target} adalah ${dreamy}`)
            .then(() => {
              dataPlayer(sender, ww).status = true;
            });
        } else if (value === "deff") {
          if (dataPlayer(sender, ww).role !== "guardian")
            return m.reply("Peran ini bukan untuk kamu");
          if (playerOnGame(sender, ww) === false)
            return m.reply("Kamu tidak dalam sesi game")
          if (dataPlayer(sender, ww).status === true)
            return m.reply("Skill telah digunakan, skill hanya bisa digunakan sekali setiap malam")
          if (dataPlayer(sender, ww).isdead === true)
            return m.reply("Kamu sudah mati")
          if (!target || target.length < 1 || target.split('').length > 2)
            return m.reply(`Masukan nomor player \nContoh : \n${command} kill 1`)
          if (isNaN(target))
            return m.reply("Gunakan hanya nomor")
          let byId = getPlayerById2(sender, parseInt(target), ww)
          if (byId.db.data.isdead === true)
            return m.reply("Player sudah mati")
          if (byId.db.data.id === sender)
            return m.reply("Tidak bisa menggunakan skill untuk diri sendiri")
          if (byId === false)
            return m.reply("Player tidak terdaftar")
          m.reply(`Berhasil melindungi player ${target}`).then(() => {
            protectGuardian(sender, parseInt(target), ww);
            dataPlayer(sender, ww).status = true;
          });
        } else if (value === "sorcerer") {
          if (dataPlayer(sender, ww).role !== "sorcerer")
            return m.reply("Peran ini bukan untuk kamu");
          if (playerOnGame(sender, ww) === false)
            return m.reply("Kamu tidak dalam sesi game")
          if (dataPlayer(sender, ww).status === true)
            return m.reply("Skill telah digunakan, skill hanya bisa digunakan sekali setiap malam")
          if (dataPlayer(sender, ww).isdead === true)
            return m.reply("Kamu sudah mati")
          if (!target || target.length < 1 || target.split('').length > 2)
            return m.reply(`Masukan nomor player \nContoh : \n${command} kill 1`)
          if (isNaN(target))
            return m.reply("Gunakan hanya nomor")
          let byId = getPlayerById2(sender, parseInt(target), ww)
          if (byId.db.data.isdead === true)
            return m.reply("Player sudah mati")
          if (byId.db.data.id === sender)
            return m.reply("Tidak bisa menggunakan skill untuk diri sendiri")
          if (byId === false)
            return m.reply("Player tidak terdaftar")
          let sorker = sorcerer(sesi(sender), target);
          m.reply(`Berhasil membuka identitas player ${player} adalah ${sorker}`)
            .then(() => {
              dataPlayer(sender, ww).status = true;
            });
        } else if (value === "vote") {
          if (!ww[chat]) return m.reply("Belum ada sesi permainan");
          if (ww[chat].status === false)
            return m.reply("Sesi permainan belum dimulai");
          if (ww[chat].time !== "voting")
            return m.reply("Sesi voting belum dimulai");
          if (playerOnRoom(sender, chat, ww) === false)
            return m.reply("Kamu bukan player");
          if (dataPlayer(sender, ww).isdead === true)
            return m.reply("Kamu sudah mati");
          if (!target || target.length < 1)
            return m.reply("Masukan nomor player");
          if (isNaN(target)) return m.reply("Gunakan hanya nomor");
          if (dataPlayer(sender, ww).isvote === true)
            return m.reply("Kamu sudah melakukan voting");
          b = getPlayerById(chat, sender, parseInt(target), ww);
          if (b.db.data.isdead === true)
            return m.reply(`Player ${target} sudah mati.`);
          if (ww[chat].player.length < parseInt(target))
            return m.reply("Invalid");
          if (getPlayerById(chat, sender, parseInt(target), ww) === false)
            return m.reply("Player tidak terdaftar!");
          vote(chat, parseInt(target), sender, ww);
          return m.reply("✅ Vote");
        } else if (value == "exit") {
          if (!ww[chat]) return m.reply("Tidak ada sesi permainan");
          if (playerOnRoom(sender, chat, ww) === false)
            return m.reply("Kamu tidak dalam sesi permainan");
          if (ww[chat].status === true)
            return m.reply("Permainan sudah dimulai, kamu tidak bisa keluar");
          let exitww = `${m.sender.split("@")[0]} Keluar dari permainan`
          aspir.sendMessage(
            m.chat, {
            text: exitww,
            contextInfo: {
              externalAdReply: {
                title: "W E R E W O L F",
                mediaType: 1,
                renderLargerThumbnail: true,
                thumbnail: await resize(thumb, 300, 175),
                sourceUrl: web,
                mediaUrl: thumb,
              },
              mentionedJid: sender,
            },
          }, {
            quoted: m
          }
          );
          playerExit(chat, sender, ww);
        } else if (value === "delete") {
          if (!ww[chat]) return m.reply("Tidak ada sesi permainan");
          if (ww[chat].owner !== sender)
            return m.reply(
              `Hanya @${ww[chat].owner.split("@")[0]
              } yang dapat menghapus sesi permainan ini`
            );
          m.reply("Sesi permainan berhasil dihapus").then(() => {
            delete ww[chat];
          });
        } else if (value === "player") {
          if (!ww[chat]) return m.reply("Tidak ada sesi permainan");
          if (playerOnRoom(sender, chat, ww) === false)
            return m.reply("Kamu tidak dalam sesi permainan");
          if (ww[chat].player.length === 0)
            return m.reply("Sesi permainan belum memiliki player");
          let player = [];
          let text = "\n*⌂ W E R E W O L F - G A M E*\n\nLIST PLAYER:\n";
          for (let i = 0; i < ww[chat].player.length; i++) {
            text += `(${ww[chat].player[i].number}) @${ww[chat].player[i].id.replace(
              "@s.whatsapp.net",
              ""
            )} ${ww[chat].player[i].isdead === true
              ? `☠️ ${ww[chat].player[i].role}`
              : ""
              }\n`;
            player.push(ww[chat].player[i].id);
          }
          aspir.sendMessage(
            m.chat, {
            text: text,
            contextInfo: {
              externalAdReply: {
                title: "W E R E W O L F",
                mediaType: 1,
                renderLargerThumbnail: true,
                thumbnail: await resize(thumb, 300, 175),
                sourceUrl: web,
                mediaUrl: thumb,
              },
              mentionedJid: player,
            },
          }, {
            quoted: m
          }
          );
        } else {
          let text = `\n*⌂ W E R E W O L F - G A M E*\n\nPermainan Sosial Yang Berlangsung Dalam Beberapa Putaran/ronde. Para Pemain Dituntut Untuk Mencari Seorang Penjahat Yang Ada Dipermainan. Para Pemain Diberi Waktu, Peran, Serta Kemampuannya Masing-masing Untuk Bermain Permainan Ini\n\n*⌂ C O M M A N D*\n`;
          text += ` • ww create\n`;
          text += ` • ww join\n`;
          text += ` • ww start\n`;
          text += ` • ww exit\n`;
          text += ` • ww delete\n`;
          text += ` • ww player\n`;
          text += `\nPermainan ini dapat dimainkan oleh 5 sampai 15 orang.`;
          aspir.sendMessage(
            m.chat, {
            text: text.trim(),
            contextInfo: {
              externalAdReply: {
                title: "W E R E W O L F",
                mediaType: 1,
                renderLargerThumbnail: true,
                thumbnail: await resize(thumb, 300, 175),
                sourceUrl: web,
                mediaUrl: thumb,
              },
            },
          }, {
            quoted: m
          });
        }
      }
        break

      case 'wikwik': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!q) return m.reply(`Contoh: ${command} ayu`)
        const argsLower = args.map(arg => arg.toLowerCase());
        const petarung1 = argsLower[0];
        const petarung2 = argsLower[1];
        const totalRounds = 8;
        let ronde = 1;
        let nyawaPetarung1 = 200;
        let nyawaPetarung2 = 200;

        let result = `🫶 Wikwik antara ${db.data.users[m.sender].nama} dan ${args[0]} dimulai! 🫦\n\n`;

        while (ronde <= totalRounds && nyawaPetarung1 > 0 && nyawaPetarung2 > 0) {
          const pukulan = [
            'ajul gedang', 'gaya marmot', 'gaya roket', 'gaya kucing', 'gaya katak'
          ];

          const pilihanPetarung1 = pukulan[Math.floor(Math.random() * pukulan.length)];
          const pilihanPetarung2 = pukulan[Math.floor(Math.random() * pukulan.length)];

          const damagePetarung1 = Math.floor(Math.random() * 50) + 1;
          const damagePetarung2 = Math.floor(Math.random() * 50) + 1;

          result += `🫦💦 Ronde ${ronde}\n`;
          result += `${db.data.users[m.sender].nama} stamina: ${nyawaPetarung1}\n`;
          result += `${args[0]} stamina: ${nyawaPetarung2}\n`;
          result += `${db.data.users[m.sender].nama}: ${pilihanPetarung1}\n`;
          result += `${args[0]}: ${pilihanPetarung2}\n\n`;

          if (pilihanPetarung1 === pilihanPetarung2) {
            result += `⚔️ Wikwik sedang berlangsung melakukan gaya yang sama! blom ada yang keluar sama sekali.\n`;
          } else {
            result += `💦 ${db.data.users[m.sender].nama} melakukan ${pilihanPetarung1} dan ${args[0]} melakukan ${pilihanPetarung2}!\n`;
            nyawaPetarung1 -= pilihanPetarung2 === 'jab' ? damagePetarung1 : damagePetarung1 + 10;
            nyawaPetarung2 -= pilihanPetarung1 === 'jab' ? damagePetarung2 : damagePetarung2 + 10;
            result += `💔 ${db.data.users[m.sender].nama} menerima jilmek ${nyawaPetarung1 >= 0 ? damagePetarung1 : 0}!\n`;
            result += `💔 ${args[0]} menerima spong ${nyawaPetarung2 >= 0 ? damagePetarung2 : 0}!\n\n--------------------------------------------------\n`;
          }

          ronde++;
        }

        result += `\n⏱️ Wikwik akhirnya berakhir!\n`;
        result += `${db.data.users[m.sender].nama} stamina akhir: ${nyawaPetarung1}\n`;
        result += `${args[0]} stamina akhir: ${nyawaPetarung2}\n`;

        if (nyawaPetarung1 > nyawaPetarung2) {
          result += `👙 ${db.data.users[m.sender].nama} memenangkan pertandingan dengan keluar cairan yang lebih banyak!\n`;
        } else if (nyawaPetarung2 > nyawaPetarung1) {
          result += `🩲 ${args[0]} memenangkan pertandingan dengan keluar cairan yang lebih banyak!\n`;
        } else {
          result += `👙💦 Pertandingan berakhir imbang! Kedua yang wikwik memiliki stamina yang sama.\n`;
        }

        await m.reply(`${result}`);
      }
        break

      case 'ngojek':
      case 'ojek': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} lampung|Jakarta\n\n*PENJELASAN*\n${command} <dari>|<tujuan> / Lampung ke Jakarta`)
        const san = args.join(" ")
        const jay = san.split("|")[0];
        const ya = san.split("|")[1];
        if (!jay) return !0 //malas
        if (!ya) return !0 //nye
        let hah = ["Udin", "Yono", "Agus", "Asep", "Yanto", "Ahmad", "Riski", "Ridho", "Egy", "Pegi", "Rehan", "Yanti", "Putri", "Rahma", "Ica", "Caca", "Ayu", "Rini", "Lani", "Cika", "Nisa", "Alya", "Fikri", "Edo", "Angga", "Putra", "Yahya", "Fahri", "Fadil", "Aldo", "Resky", "Bela", "Kiki", "Zaki", "Reza", "Kak gem", "Uni bakwan"]
        let orgnya = hah[Math.floor(Math.random() * hah.length)]
        let tmpan = `${ya}
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
⬛⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬛
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬜⬜⬛
▫️▫️▫️▫️▫️▫️▫️▫️▫️▫️⬛⬜⬜⬛
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬜⬜⬛
⬛⬜👤⬜⬜⬜⬜⬜⬅️🏍️⬜⬜⬜⬛
⬛🌳🏠⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
${jay}

*INFORMASI*
Lokasi awal: ${jay}
Lokasi tujuan: ${ya}

${orgnya}: 👤 (penumpang)
Ojek: 🏍️ ${db.data.users[m.sender].nama}
Status: Ojek sedang diperjalanan`
        //==============
        let bgt = `${ya}
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
⬛⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬛
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬜⬜⬛
▫️▫️▫️▫️▫️▫️▫️▫️▫️▫️⬛⬜⬜⬛
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬜⬜⬛
⬛⬜⬜⬜⬜🏍️➡️⬜⬜⬜⬜⬜⬜⬛
⬛🌳🏠⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
${jay}

*INFORMASI*
Lokasi awal: ${jay}
Lokasi tujuan: ${ya}

${orgnya}: 👤 (penumpang)
Ojek: 🏍️ ${db.data.users[m.sender].nama}
Status: Mau ke lokasi tujuan (${randomNomor(17, 22)}%)`
        //===============
        let njir = `${ya}
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
⬛⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬛
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬜⬜⬛
▫️▫️▫️▫️▫️▫️▫️▫️▫️▫️⬛⬆️⬜⬛
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛🏍️⬜⬛
⬛⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬛
⬛🌳🏠⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
${jay}

*INFORMASI*
Lokasi awal: ${jay}
Lokasi tujuan: ${ya}

${orgnya}: 👤 (penumpang)
Ojek: 🏍️ ${db.data.users[m.sender].nama}
Status: Mau ke lokasi tujuan (${randomNomor(50, 57)}%)`
        //==============
        let lah = `${ya}
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
⬛⬜👤🏍️⬜⬜⬜⬜⬜⬜⬜⬜⬜⬛
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬜⬜⬛
▫️▫️▫️▫️▫️▫️▫️▫️▫️▫️⬛⬜⬜⬛
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬜⬜⬛
⬛⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬛
⬛🌳🏠⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛
${jay}

*INFORMASI*
Lokasi awal: ${jay}
Lokasi tujuan: ${ya}
Status: Sampai ke tujuan`
        //===============
        let ong = randomNomor(500, 1000)
        let tai = `*BERHASIL NGOJEK*

Informasi penumpang
Nama: ${orgnya}
Ongkos: ${toRupiah(ong)}

Pendapatan Ngojek
Nama: ${db.data.users[m.sender].nama}
Money: ${toRupiah(ong)}`
        addLimit(m.sender, ong)
        edit5(tmpan, bgt, njir, lah, tai)
      }
        break

      case 'tebakgambar': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in tebakgambar) return m.reply('Masih ada sesi yang belum diselesaikan!');
        var {
          img,
          jawaban,
          deskripsi
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebakgambar.json')));
        console.log('Jawaban: ' + jawaban)
        var teks1 = `*GAME TEBAK GAMBAR*\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nDeskripsi: ${deskripsi}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`
        await aspir.sendMessage(from, {
          image: {
            url: img
          },
          caption: teks1
        }, {
          quoted: m
        })
        tebakgambar[from] = {
          soal: img,
          jawaban: jawaban.toLowerCase(),
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(function () {
            if (tebakgambar[from]) m.reply(`*WAKTU HABIS!*\nJawaban: ${tebakgambar[from].jawaban}`);
            delete tebakgambar[from];
          }, gamewaktu * 1000)
        }
      }
        break

      case 'tebakkalimat': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in tebakkalimat) return m.reply('Masih ada sesi yang belum diselesaikan!');
        var {
          soal,
          jawaban
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebakkalimat.json')));
        console.log('Jawaban: ' + jawaban)
        await m.reply(`*GAME TEBAK KALIMAT*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
        tebakkalimat[from] = {
          soal: soal,
          jawaban: jawaban.toLowerCase(),
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(function () {
            if (tebakkalimat[from]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal: ${soal}\n\nAdalah: ${jawaban}`);
            delete tebakkalimat[from];
          }, gamewaktu * 1000)
        }
      }
        break

      case 'tebakkata': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in tebakkata) return m.reply('Masih ada sesi yang belum diselesaikan!');
        var {
          soal,
          jawaban
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebakkata.json')));
        console.log('Jawaban: ' + jawaban)
        await m.reply(`*GAME TEBAK KATA*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
        tebakkata[from] = {
          soal: soal,
          jawaban: jawaban.toLowerCase(),
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(function () {
            if (tebakkata[from]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal: ${soal}\n\nAdalah: ${jawaban}`);
            delete tebakkata[from];
          }, gamewaktu * 1000)
        }
      }
        break

      case 'tebaklirik': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in tebaklirik) return m.reply('Masih ada sesi yang belum diselesaikan!');
        var {
          soal,
          jawaban
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebaklirik.json')));
        console.log('Jawaban: ' + jawaban)
        await m.reply(`*GAME TEBAK LIRIK*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
        tebaklirik[from] = {
          soal: soal,
          jawaban: jawaban.toLowerCase(),
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(function () {
            if (tebaklirik[from]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal:\n${soal}\n\nAdalah: ${jawaban}`);
            delete tebaklirik[from];
          }, gamewaktu * 1000)
        }
      }
        break

      case 'tebakanime': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in tebakanime) return m.reply('Masih ada sesi yang belum diselesaikan!');
        var {
          image,
          jawaban
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebakanime.json')));
        console.log('Jawaban: ' + jawaban)
        var teks1 = `*GAME TEBAK ANIME*\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`
        await aspir.sendMessage(from, {
          image: {
            url: image
          },
          caption: teks1
        }, {
          quoted: m
        })
        tebakanime[m.chat] = {
          soal: image,
          jawaban: jawaban.toLowerCase(),
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(function () {
            if (tebakanime[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban: ${tebakanime[m.chat].jawaban}`);
            delete tebakanime[m.chat];
          }, gamewaktu * 1000)
        }
      }
        break

      case 'tebaklagu': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in tebaklagu) return m.reply('Masih ada sesi yang belum diselesaikan!');
        var {
          soal,
          artis,
          jawaban
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebaklagu.json')));
        console.log('Jawaban: ' + jawaban)
        if (jawaban.toLowerCase() == 'Audio tidak ditemukan, silahkan request ulang!') return m.reply('Terjadi kesalahan')
        var teks1 = `*GAME TEBAK LAGU*\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nArtis: ${artis}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`
        aspir.sendMessage(from, {
          audio: {
            url: soal
          },
          mimetype: 'audio/mpeg',
          ptt: true
        }, {
          quoted: m
        })
        await aspir.sendMessage(from, {
          text: teks1
        }, {
          quoted: m
        })
        tebaklagu[m.chat] = {
          soal: soal,
          jawaban: jawaban.toLowerCase(),
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(function () {
            if (tebaklagu[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban: ${tebaklagu[m.chat].jawaban}`);
            delete tebaklagu[m.chat];
          }, gamewaktu * 1000)
        }
      }
        break

      case 'kuis': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in kuis) return m.reply('Masih ada sesi yang belum diselesaikan!');
        var {
          soal,
          jawaban
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/kuis.json')));
        console.log('Jawaban: ' + jawaban)
        await m.reply(`*GAME KUIS*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
        kuis[m.chat] = {
          soal: soal,
          jawaban: jawaban.toLowerCase(),
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(function () {
            if (kuis[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal:\n${soal}\n\nAdalah: ${jawaban}`);
            delete kuis[m.chat];
          }, gamewaktu * 1000)
        }
      }
        break

      case 'tebakkimia': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in tebakkimia) return m.reply('Masih ada sesi yang belum diselesaikan!');
        var {
          soal,
          jawaban
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebakkimia.json')));
        console.log('Jawaban: ' + jawaban)
        await m.reply(`*GAME TEBAK KIMIA*\nSoal: ${soal}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
        tebakkimia[m.chat] = {
          soal: soal,
          jawaban: jawaban.toLowerCase(),
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(function () {
            if (tebakkimia[m.chat]) m.reply(`*WAKTU HABIS!*\nNama unsur dari lambang ${soal}\n\nAdalah: ${jawaban}`)
            delete tebakkimia[m.chat];
          }, gamewaktu * 1000)
        }
      }
        break

      case 'tebakbendera': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in tebakbendera) return m.reply('Masih ada sesi yang belum diselesaikan!');
        var {
          soal,
          jawaban
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebakbendera.json')));
        console.log('Jawaban: ' + jawaban)
        await m.reply(`*GAME TEBAK BENDERA*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
        tebakbendera[m.chat] = {
          soal: soal,
          jawaban: jawaban.toLowerCase(),
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(function () {
            if (tebakbendera[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal:\n${soal}\n\nAdalah: ${jawaban}`);
            delete tebakbendera[m.chat];
          }, gamewaktu * 1000)
        }
      }
        break

      case 'siapakahaku': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in siapakahaku) return m.reply('Masih ada sesi yang belum diselesaikan!');
        var {
          soal,
          jawaban
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/siapakahaku.json')));
        console.log('Jawaban: ' + jawaban)
        await m.reply(`*GAME SIAPAKAH AKU*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
        siapakahaku[m.chat] = {
          soal: soal,
          jawaban: jawaban.toLowerCase(),
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(function () {
            if (siapakahaku[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal:\n${soal}\n\nAdalah: ${jawaban}`);
            delete siapakahaku[m.chat];
          }, gamewaktu * 1000)
        }
      }
        break

      case 'asahotak': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in asahotak) return m.reply('Masih ada sesi yang belum diselesaikan!');
        var {
          soal,
          jawaban
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/asahotak.json')));
        console.log('Jawaban: ' + jawaban)
        await m.reply(`*GAME ASAH OTAK*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
        asahotak[m.chat] = {
          soal: soal,
          jawaban: jawaban.toLowerCase(),
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(function () {
            if (asahotak[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal:\n${soal}\n\nAdalah: ${jawaban}`);
            delete asahotak[m.chat];
          }, gamewaktu * 1000)
        }
      }
        break

      case 'susunkata': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in susunkata) return m.reply('Masih ada sesi yang belum diselesaikan!');
        var {
          soal,
          jawaban
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/susunkata.json')));
        console.log('Jawaban: ' + jawaban)
        await m.reply(`*GAME SUSUN KATA*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
        susunkata[m.chat] = {
          soal: soal,
          jawaban: jawaban.toLowerCase(),
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(function () {
            if (susunkata[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal:\n${soal}\n\nAdalah: ${jawaban}`);
            delete susunkata[m.chat];
          }, gamewaktu * 1000)
        }
      }
        break

      case 'caklontong': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in caklontong) return m.reply('Masih ada sesi yang belum diselesaikan!');
        var {
          soal,
          jawaban,
          deskripsi
        } = pickRandom(JSON.parse(fs.readFileSync('./lib/game/caklontong.json')));
        console.log(`Jawaban: ${jawaban}\n${deskripsi}`)
        await m.reply(`*GAME CAK LONTONG*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
        caklontong[from] = {
          soal: soal,
          jawaban: jawaban.toLowerCase(),
          hadiah: randomNomor(10, 20),
          waktu: setTimeout(function () {
            if (caklontong[from]) m.reply(`*WAKTU HABIS!*\nJawaban: ${jawaban}\n${deskripsi}`)
            delete caklontong[from];
          }, gamewaktu * 1000)
        }
      }
        break

      case 'math':
      case 'kuismath': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (from in kuismath) return m.reply('Masih ada sesi yang belum diselesaikan!');
        let {
          genMath,
          modes
        } = require('./lib/game/math')
        if (!q) return m.reply(`*MODE*\n• ${Object.keys(modes).join('\n• ')}\n\nContoh: ${command} easy`)
        if (!(Object.keys(modes)).includes(args[0])) return m.reply('Silahkan pilih modenya yang benar!')
        var {
          soal,
          jawaban,
          waktu,
          hadiah
        } = await genMath(q.toLowerCase()).catch((err) => m.reply('Silahkan pilih modenya yang benar!'))
        console.log('Jawaban: ' + jawaban)
        await m.reply(`*GAME KUIS MATH*\nSoal: Berapa hasil dari ${soal.toLowerCase()}\nWaktu: ${waktu / 1000} detik\n\nKetik .nyerah untuk menyerah`)
        kuismath[from] = {
          soal: soal,
          jawaban: jawaban,
          hadiah: randomNomor(2000, hadiah),
          waktu: setTimeout(function () {
            if (kuismath[from]) m.reply(`*WAKTU HABIS!*\nJawaban: ${jawaban}`)
            delete kuismath[from];
          }, waktu)
        }
      }
        break

      case 'tebakgame': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let anu = await fetchJson('https://raw.githubusercontent.com/qisyana/scrape/main/tebakgame.json')
        let result = anu[Math.floor(Math.random() * anu.length)]
        tebakgame[m.chat] = [
          await aspir.sendMessage(m.chat, {
            image: {
              url: result.img
            },
            caption: `Apa nama Game diatas?\n\nWaktu: ${(120000 / 1000).toFixed(2)} detik\n\nKetik .nyerah untuk menyerah`
          }, {
            quoted: m
          }), result, 250,
          setTimeout(() => {
            if (tebakgame[m.chat]) {
              m.reply(waktuHabis(result.jawaban))
              delete tebakgame[m.chat]
            }
          }, 120000)
        ]
      }
        break

      case 'slot': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        try {
          let _spin1 = pickRandom(['1', '2', '3', '4', '5'])
          let _spin2 = pickRandom(['1', '2', '3', '4', '5'])
          let _spin3 = pickRandom(['1', '2', '3', '4', '5'])
          let _spin4 = pickRandom(['1', '2', '3', '4', '5'])
          let _spin5 = pickRandom(['1', '2', '3', '4', '5'])
          let _spin6 = pickRandom(['1', '2', '3', '4', '5'])
          let _spin7 = pickRandom(['1', '2', '3', '4', '5'])
          let _spin8 = pickRandom(['1', '2', '3', '4', '5'])
          let _spin9 = pickRandom(['1', '2', '3', '4', '5'])
          let spin1 = (_spin1 * 1)
          let spin2 = (_spin2 * 1)
          let spin3 = (_spin3 * 1)
          let spin4 = (_spin4 * 1)
          let spin5 = (_spin5 * 1)
          let spin6 = (_spin6 * 1)
          let spin7 = (_spin7 * 1)
          let spin8 = (_spin8 * 1)
          let spin9 = (_spin9 * 1)
          let spins1 = (spin1 == 1 ? '🍊' : spin1 == 2 ? '🍇' : spin1 == 3 ? '🍉' : spin1 == 4 ? '🍌' : spin1 == 5 ? '🍍' : '')
          let spins2 = (spin2 == 1 ? '🍊' : spin2 == 2 ? '🍇' : spin2 == 3 ? '🍉' : spin2 == 4 ? '🍌' : spin2 == 5 ? '🍍' : '')
          let spins3 = (spin3 == 1 ? '🍊' : spin3 == 2 ? '🍇' : spin3 == 3 ? '🍉' : spin3 == 4 ? '🍌' : spin3 == 5 ? '🍍' : '')
          let spins4 = (spin4 == 1 ? '🍊' : spin4 == 2 ? '🍇' : spin4 == 3 ? '🍉' : spin4 == 4 ? '🍌' : spin4 == 5 ? '🍍' : '')
          let spins5 = (spin5 == 1 ? '🍊' : spin5 == 2 ? '🍇' : spin5 == 3 ? '🍉' : spin5 == 4 ? '🍌' : spin5 == 5 ? '🍍' : '')
          let spins6 = (spin6 == 1 ? '🍊' : spin6 == 2 ? '🍇' : spin6 == 3 ? '🍉' : spin6 == 4 ? '🍌' : spin6 == 5 ? '🍍' : '')
          let spins7 = (spin7 == 1 ? '🍊' : spin7 == 2 ? '🍇' : spin7 == 3 ? '🍉' : spin7 == 4 ? '🍌' : spin7 == 5 ? '🍍' : '')
          let spins8 = (spin8 == 1 ? '🍊' : spin8 == 2 ? '🍇' : spin8 == 3 ? '🍉' : spin8 == 4 ? '🍌' : spin8 == 5 ? '🍍' : '')
          let spins9 = (spin9 == 1 ? '🍊' : spin9 == 2 ? '🍇' : spin9 == 3 ? '🍉' : spin9 == 4 ? '🍌' : spin9 == 5 ? '🍍' : '')
          let WinOrLose
          if (spin1 == 1 && spin2 == 1 && spin3 == 1 && spin4 == 1 && spin5 == 1 && spin6 == 1 && spin7 == 1 && spin8 == 1 && spin9 == 1 || spin1 == 2 && spin2 == 2 && spin3 == 2 && spin4 == 2 && spin5 == 2 && spin6 == 2 && spin7 == 2 && spin8 == 2 && spin9 == 2 || spin1 == 3 && spin2 == 3 && spin3 == 3 && spin4 == 3 && spin5 == 3 && spin6 == 3 && spin7 == 3 && spin8 == 3 && spin9 == 3 || spin1 == 4 && spin2 == 4 && spin3 == 4 && spin4 == 4 && spin5 == 4 && spin6 == 4 && spin7 == 4 && spin8 == 4 && spin9 == 4 || spin1 == 5 && spin2 == 5 && spin3 == 5 && spin4 == 5 && spin5 == 5 && spin6 == 5 && spin7 == 5 && spin8 == 5 && spin9 == 5) {
            WinOrLose = "Kamu menang lagi dan mendapatkan 100 saldo!"
            addSaldo(usere, 100)
          } else if (spin4 == 1 && spin5 == 1 && spin6 == 1 || spin4 == 2 && spin5 == 2 && spin6 == 2 || spin4 == 3 && spin5 == 3 && spin6 == 3 || spin4 == 4 && spin5 == 4 && spin6 == 4 || spin4 == 5 && spin5 == 5 && spin6 == 5) {
            WinOrLose = "Kamu menang dan mendapatkan 50 saldo!"
            addSaldo(usere, 50)
          } else if (spin1 == 1 && spin2 == 1 && spin3 == 1 || spin1 == 2 && spin2 == 2 && spin3 == 2 || spin1 == 3 && spin2 == 4 && spin3 == 3 || spin1 == 4 && spin2 == 4 && spin3 == 4 || spin1 == 5 && spin2 == 5 && spin3 == 5 || spin1 == 6 && spin2 == 6 && spin3 == 6 || spin1 == 7 && spin2 == 7 && spin3 == 7 || spin1 == 8 && spin2 == 8 && spin3 == 8 || spin1 == 9 && spin2 == 9 && spin3 == 9) {
            WinOrLose = "Kamu menang dalam pertandingan ini!\n+ 10 saldo"
            addSaldo(usere, 10)
          } else {
            WinOrLose = "Kamu kalah dalam pertandingan ini!"
          }
          ditt(`Memutar...`, `Memutar..`, `Memutar...`, `*—————— 「 GAME  SLOT 」 ——————*

${spins1} ${spins2} ${spins3}
${spins4} ${spins5} ${spins6}
${spins7} ${spins8} ${spins9}

${WinOrLose}`.trim(),)
        } catch (err) {
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'nyerah': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (m.chat in tebakgambar) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = tebakgambar[m.chat]
          clearTimeout(waktu)
          delete tebakgambar[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in tebakkalimat) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = tebakkalimat[m.chat]
          clearTimeout(waktu)
          delete tebakkalimat[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in tebakkata) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = tebakkata[m.chat]
          clearTimeout(waktu)
          delete tebakkata[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in tebaklirik) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = tebaklirik[m.chat]
          clearTimeout(waktu)
          delete tebaklirik[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in tebakanime) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = tebakanime[m.chat]
          clearTimeout(waktu)
          delete tebakanime[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in tebaklagu) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = tebaklagu[m.chat]
          clearTimeout(waktu)
          delete tebaklagu[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in kuis) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = kuis[m.chat]
          clearTimeout(waktu)
          delete kuis[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in tebakkimia) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = tebakkimia[m.chat]
          clearTimeout(waktu)
          delete tebakkimia[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in tebakbendera) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = tebakbendera[m.chat]
          clearTimeout(waktu)
          delete tebakbendera[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in siapakahaku) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = siapakahaku[m.chat]
          clearTimeout(waktu)
          delete siapakahaku[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in asahotak) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = asahotak[m.chat]
          clearTimeout(waktu)
          delete asahotak[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in susunkata) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = susunkata[m.chat]
          clearTimeout(waktu)
          delete susunkata[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in caklontong) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = caklontong[m.chat]
          clearTimeout(waktu)
          delete caklontong[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in kuismath) {
          let {
            soal,
            jawaban,
            hadiah,
            waktu
          } = kuismath[m.chat]
          clearTimeout(waktu)
          delete kuismath[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
          }, {
            quoted: m
          })
        }
        if (m.chat in tebakgame) {
          clearTimeout(tebakgame[m.chat][3])
          delete tebakgame[m.chat]
          return aspir.sendMessage(m.chat, {
            text: `Yahh, masa nyerah :)`
          }, {
            quoted: m
          })
        }
      }
        break

      // === Rpg Menu



      // === Store Menu

      case 'tambah': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text.includes('+')) return m.reply(`Contoh: ${command} angka+angka+...`);
        const arg = args.join(' ');
        const angkaArray = arg.split('+').map(Number);
        const hasil = angkaArray.reduce((acc, num) => acc + num, 0);
        if (isNaN(hasil)) {
          m.reply('Angka tidak valid. Pastikan untuk memasukkan angka yang benar.');
        } else {
          m.reply(`Hasil: ${toRupiah(hasil)}`);
        }
      }
        break

      case 'kurang': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text.includes('-')) return m.reply(`Contoh: ${command} angka-angka-...`);
        const arg = args.join(' ');
        const angkaArray = arg.split('-').map(Number);
        const hasil = angkaArray.reduce((acc, num) => acc - num);
        if (isNaN(hasil)) {
          m.reply('Angka tidak valid. Pastikan untuk memasukkan angka yang benar.');
        } else {
          m.reply(`Hasil: ${toRupiah(hasil)}`);
        }
      }
        break

      case 'kali': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text.includes('*')) return m.reply(`Contoh: ${command} angka*angka*...`);
        const arg = args.join(' ');
        const angkaArray = arg.split('*').map(Number);
        const hasil = angkaArray.reduce((acc, num) => acc * num, 1);
        if (isNaN(hasil)) {
          m.reply('Angka tidak valid. Pastikan untuk memasukkan angka yang benar.');
        } else {
          m.reply(`Hasil: ${toRupiah(hasil)}`);
        }
      }
        break

      case 'bagi': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text.includes('/')) return m.reply(`Contoh: ${command} angka/angka/...`);
        const arg = args.join(' ');
        const angkaArray = arg.split('/').map(Number);
        const hasil = angkaArray.reduce((acc, num) => acc / num);
        if (isNaN(hasil)) {
          m.reply('Angka tidak valid. Pastikan untuk memasukkan angka yang benar.');
        } else {
          m.reply(`Hasil: ${toRupiah(hasil)}`);
        }
      }
        break

      case 'buygold':
      case 'topupg': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Masukkan nominal gold yang ingin dibeli.\nContoh: ${command} 1`);
        const hargaPerGold = 7000;
        const nominal = parseInt(args[0]);
        if (isNaN(nominal) || nominal <= 0) return m.reply('Minimal pembelian 1 gold')
        const totalHarga = nominal * hargaPerGold;
        const saldoSaatIni = cekSaldo(m.sender);
        if (saldoSaatIni < totalHarga) {
          return m.reply(`Info Harga ${nominal} Gold\nSaldo kamu: ${toRupiah(saldoSaatIni)}\nHarga total: Rp. ${toRupiah(totalHarga)}\n\nSaldo kamu tidak cukup.`);
        }

        addGold(m.sender, nominal);
        minSaldo(m.sender, totalHarga);
        const hargaPerGoldFormatted = toRupiah(hargaPerGold);
        const totalHargaFormatted = toRupiah(totalHarga);
        const saldoAkhirFormatted = toRupiah(cekSaldo(m.sender));

        await m.reply(`🔔 Transaksi Berhasil! 🔔\n\n✨ Kamu berhasil membeli ${nominal} gold. ✨\n\nRincian Pembelian:\n${nominal} gold x Rp. ${hargaPerGoldFormatted} = Rp. ${totalHargaFormatted}\n\n💵 Saldo kamu sekarang: Rp. ${saldoAkhirFormatted}`)
      }
        break

      case 'buysaldo':
      case 'topups': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Masukkan nominal saldo yang ingin dibeli.\nContoh: ${command} 1500`)
        const hargaPer1500Saldo = 1000;
        const nominal = parseInt(args[0]);
        if (isNaN(nominal) || nominal < 1500) return m.reply('Minimal pembelian 1500 saldo')
        const totalLimit = Math.ceil(nominal / 1500) * hargaPer1500Saldo;
        const limitSaatIni = cekLimit(m.sender)

        if (limitSaatIni < totalLimit) {
          return m.reply(`Informasi Pembelian Saldo\n\nNominal saldo: ${nominal}\nHarga per 1500 saldo: ${toRupiah(hargaPer1500Saldo)} limit\nTotal limit yang dibutuhkan: ${toRupiah(totalLimit)} limit\n\nLimit kamu saat ini: ${toRupiah(limitSaatIni)}\n\nLimit kamu tidak cukup untuk melakukan pembelian.`);
        }

        addSaldo(m.sender, nominal)
        minLimit(m.sender, totalLimit)
        const hargaPer1500SaldoFormatted = toRupiah(hargaPer1500Saldo);
        const totalLimitFormatted = toRupiah(totalLimit);
        const limitAkhirFormatted = toRupiah(cekLimit(m.sender));
        await m.reply(`🔔 Transaksi Berhasil! 🔔\n\n✨ Kamu berhasil membeli ${nominal} saldo. ✨\n\nRincian Pembelian:\n${nominal} saldo x Rp. ${hargaPer1500SaldoFormatted} (per 1500 saldo) = Rp. ${totalLimitFormatted} limit\n\n💵 Limit kamu sekarang: Rp. ${limitAkhirFormatted}`);
      }
        break

      case 'buy1gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (cekSaldo(m.sender) < 6000) return m.reply(`Saldo kamu kurang\n\nSaldo kamu Rp. ${toRupiah(cekSaldo(m.sender))}\nHarga panel 1GB: Rp. 6.000`)
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "1050"
        let cpu = "30"
        let disk = "1050"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang membuat server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panel ini baik-baik`
        let msg = generateWAMessageFromContent(from, {
          viewOnceMessage: {
            message: {
              "messageContextInfo": {
                "deviceListMetadata": {},
                "deviceListMetadataVersion": 2
              },
              interactiveMessage: proto.Message.InteractiveMessage.create({
                body: proto.Message.InteractiveMessage.Body.create({
                  text: ctf
                }),
                footer: proto.Message.InteractiveMessage.Footer.create({
                  text: `Buy Using Saldo`
                }),
                header: proto.Message.InteractiveMessage.Header.create({

                  title: '',
                  gifPlayback: true,
                  subtitle: '',
                  hasMediaAttachment: false
                }),
                nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                  buttons: [{
                    text: '-'
                  }
                  ],
                }),
                contextInfo: {
                  mentionedJid: [m.sender],
                  forwardingScore: 999,
                  isForwarded: false,
                  forwardedNewsletterMessageInfo: {
                    newsletterJid: chjid + '@newsletter',
                    newsletterName: `${wm}`,
                    serverMessageId: 145
                  }
                }
              })
            }
          }
        }, {
          quoted: m
        })
        await aspir.relayMessage(u, msg.message, {
          messageId: msg.key.id
        })
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`*Sukses membeli panel 1GB*

ID User: ${user.id}
ID Server: ${server.id}

Sisanya dikirim lewat PC`)
        await sleep(1000)
        m.reply(`Sukses membayar seharga Rp. 6.000`)
        minSaldo(m.sender, 6000)
      }
        break

      case 'buy2gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (cekSaldo(m.sender) < 7000) return m.reply(`Saldo kamu kurang\n\nSaldo kamu Rp. ${toRupiah(cekSaldo(m.sender))}\nHarga panel 2GB: Rp. 7.000`)
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "2050"
        let cpu = "60"
        let disk = "2050"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang membuat server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panel ini baik-baik`
        let msg = generateWAMessageFromContent(from, {
          viewOnceMessage: {
            message: {
              "messageContextInfo": {
                "deviceListMetadata": {},
                "deviceListMetadataVersion": 2
              },
              interactiveMessage: proto.Message.InteractiveMessage.create({
                body: proto.Message.InteractiveMessage.Body.create({
                  text: ctf
                }),
                footer: proto.Message.InteractiveMessage.Footer.create({
                  text: `Buy Using Saldo`
                }),
                header: proto.Message.InteractiveMessage.Header.create({

                  title: '',
                  gifPlayback: true,
                  subtitle: '',
                  hasMediaAttachment: false
                }),
                nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                  buttons: [{
                    text: '-'
                  }
                  ],
                }),
                contextInfo: {
                  mentionedJid: [m.sender],
                  forwardingScore: 999,
                  isForwarded: false,
                  forwardedNewsletterMessageInfo: {
                    newsletterJid: chjid + '@newsletter',
                    newsletterName: `${wm}`,
                    serverMessageId: 145
                  }
                }
              })
            }
          }
        }, {
          quoted: m
        })
        await aspir.relayMessage(u, msg.message, {
          messageId: msg.key.id
        })
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`*Sukses membeli panel 2GB*

ID User: ${user.id}
ID Server: ${server.id}

Sisanya dikirim lewat PC`)
        await sleep(1000)
        m.reply(`Sukses membayar seharga Rp. 7.000`)
        minSaldo(m.sender, 7000)
      }
        break

      case 'buy3gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (cekSaldo(m.sender) < 8000) return m.reply(`Saldo kamu kurang\n\nSaldo kamu Rp. ${toRupiah(cekSaldo(m.sender))}\nHarga panel 3GB: Rp. 8.000`)
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "3050"
        let cpu = "120"
        let disk = "3050"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang membuat server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panel ini baik-baik`
        let msg = generateWAMessageFromContent(from, {
          viewOnceMessage: {
            message: {
              "messageContextInfo": {
                "deviceListMetadata": {},
                "deviceListMetadataVersion": 2
              },
              interactiveMessage: proto.Message.InteractiveMessage.create({
                body: proto.Message.InteractiveMessage.Body.create({
                  text: ctf
                }),
                footer: proto.Message.InteractiveMessage.Footer.create({
                  text: `Buy Using Saldo`
                }),
                header: proto.Message.InteractiveMessage.Header.create({

                  title: '',
                  gifPlayback: true,
                  subtitle: '',
                  hasMediaAttachment: false
                }),
                nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                  buttons: [{
                    text: '-'
                  }
                  ],
                }),
                contextInfo: {
                  mentionedJid: [m.sender],
                  forwardingScore: 999,
                  isForwarded: false,
                  forwardedNewsletterMessageInfo: {
                    newsletterJid: chjid + '@newsletter',
                    newsletterName: `${wm}`,
                    serverMessageId: 145
                  }
                }
              })
            }
          }
        }, {
          quoted: m
        })
        await aspir.relayMessage(u, msg.message, {
          messageId: msg.key.id
        })
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`*Sukses membeli panel 3GB*

ID User: ${user.id}
ID Server: ${server.id}

Sisanya dikirim lewat PC`)
        await sleep(1000)
        m.reply(`Sukses membayar seharga Rp. 8.000`)
        minSaldo(m.sender, 8000)
      }
        break

      case 'buy4gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (cekSaldo(m.sender) < 9000) return m.reply(`Saldo kamu kurang\n\nSaldo kamu Rp. ${toRupiah(cekSaldo(m.sender))}\nHarga panel 4GB: Rp. 9.000`)
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "4050"
        let cpu = "120"
        let disk = "4050"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang membuat server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panel ini baik-baik`
        let msg = generateWAMessageFromContent(from, {
          viewOnceMessage: {
            message: {
              "messageContextInfo": {
                "deviceListMetadata": {},
                "deviceListMetadataVersion": 2
              },
              interactiveMessage: proto.Message.InteractiveMessage.create({
                body: proto.Message.InteractiveMessage.Body.create({
                  text: ctf
                }),
                footer: proto.Message.InteractiveMessage.Footer.create({
                  text: `Buy Using Saldo`
                }),
                header: proto.Message.InteractiveMessage.Header.create({

                  title: '',
                  gifPlayback: true,
                  subtitle: '',
                  hasMediaAttachment: false
                }),
                nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                  buttons: [{
                    text: '-'
                  }
                  ],
                }),
                contextInfo: {
                  mentionedJid: [m.sender],
                  forwardingScore: 999,
                  isForwarded: false,
                  forwardedNewsletterMessageInfo: {
                    newsletterJid: chjid + '@newsletter',
                    newsletterName: `${wm}`,
                    serverMessageId: 145
                  }
                }
              })
            }
          }
        }, {
          quoted: m
        })
        await aspir.relayMessage(u, msg.message, {
          messageId: msg.key.id
        })
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`*Sukses membeli panel 4GB*

ID User: ${user.id}
ID Server: ${server.id}

Sisanya dikirim lewat PC`)
        await sleep(1000)
        m.reply(`Sukses membayar seharga Rp. 9.000`)
        minSaldo(m.sender, 9000)
      }
        break

      case 'buy5gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (cekSaldo(m.sender) < 10000) return m.reply(`Saldo kamu kurang\n\nSaldo kamu Rp. ${toRupiah(cekSaldo(m.sender))}\nHarga panel 5GB: Rp. 10.000`)
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "5050"
        let cpu = "120"
        let disk = "5050"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang membuat server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panel ini baik-baik`
        let msg = generateWAMessageFromContent(from, {
          viewOnceMessage: {
            message: {
              "messageContextInfo": {
                "deviceListMetadata": {},
                "deviceListMetadataVersion": 2
              },
              interactiveMessage: proto.Message.InteractiveMessage.create({
                body: proto.Message.InteractiveMessage.Body.create({
                  text: ctf
                }),
                footer: proto.Message.InteractiveMessage.Footer.create({
                  text: `Buy Using Saldo`
                }),
                header: proto.Message.InteractiveMessage.Header.create({

                  title: '',
                  gifPlayback: true,
                  subtitle: '',
                  hasMediaAttachment: false
                }),
                nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                  buttons: [{
                    text: '-'
                  }
                  ],
                }),
                contextInfo: {
                  mentionedJid: [m.sender],
                  forwardingScore: 999,
                  isForwarded: false,
                  forwardedNewsletterMessageInfo: {
                    newsletterJid: chjid + '@newsletter',
                    newsletterName: `${wm}`,
                    serverMessageId: 145
                  }
                }
              })
            }
          }
        }, {
          quoted: m
        })
        await aspir.relayMessage(u, msg.message, {
          messageId: msg.key.id
        })
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`*Sukses membeli panel 5GB*

ID User: ${user.id}
ID Server: ${server.id}

Sisanya dikirim lewat PC`)
        await sleep(1000)
        m.reply(`Sukses membayar seharga Rp. 10.000`)
        minSaldo(m.sender, 10000)
      }
        break

      case 'list': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (db_respon_list.length === 0) return m.reply(`Belum ada list respon didalam database!`)
        if (!isAlreadyResponListGroup(m.chat, db_respon_list)) return m.reply(`Belum ada list respon didalam grup ini!`)
        let teks = `Halo ${db.data.users[m.sender].nama}, Berikut adalah list respon digrup ini.\n\n`
        for (let i of db_respon_list) {
          if (i.id === m.chat) {
            teks += `- ${i.key.toUpperCase()}\n`
          }
        }
        teks += `\n\nUntuk melihat detail produk, silahkan kirim nama produk yang ada Didalam list respon. Misal ${db_respon_list[0].key.toUpperCase()}, maka kirim pesan ${db_respon_list[0].key.toUpperCase()} Kepada Bot`
        aspir.sendMessage(m.chat, {
          text: teks,
          mentions: [m.sender]
        }, {
          quoted: m
        })
      }
        break

      case 'addlist':
        if (!m.isGroup) return onlyGrup()
        if (!isAdmins) return onlyAdmin()
        var args1 = q.split("|")[0].toLowerCase()
        var args2 = q.split("|")[1]
        if (!q.includes("|")) return m.reply(`Gunakan dengan cara ${command} Key|respon\n\nContoh: ${command} tes|apa`)
        if (isAlreadyResponList(m.chat, args1, db_respon_list)) return m.reply(`List respon dengan key: ${args1}\nSudah ada digrup ini!`)
        if (/image/.test(mime)) {
          let qw = m.quoted ? quoted : m
          let media = await aspir.downloadAndSaveMediaMessage(qw)
          const url = await uploadToPomf(media)
          addResponList(m.chat, args1, args2, true, url, db_respon_list)
          m.reply(`Sukses addlist respon\nKey: ${args1}`)
          if (fs.existsSync(media)) fs.unlinkSync(media)
        } else {
          addResponList(m.chat, args1, args2, false, '-', db_respon_list)
          m.reply(`Sukses addlist respon\nKey: ${args1}`)
        }
        break

      case 'dellist':
        if (!m.isGroup) return onlyGrup()
        if (!isAdmins) return onlyAdmin()
        if (db_respon_list.length === 0) return m.reply(`Belum ada list respon didalam database!`)
        if (!text) return m.reply(`Gunakan dengan xara ${command} Key\n\nContoh: ${command} tes`)
        if (!isAlreadyResponList(m.chat, q.toLowerCase(), db_respon_list)) return m.reply(`List respon dengan key: ${q}\ntidak ada didalam grup ini!`)
        delResponList(m.chat, q.toLowerCase(), db_respon_list)
        m.reply(`Sukses dellist respon dengan key: ${q}`)
        break

      case 'update':
      case 'updatelist':
        if (!m.isGroup) return onlyGrup()
        if (!isAdmins) return onlyAdmin()
        var args1 = q.split("|")[0].toLowerCase()
        var args2 = q.split("|")[1]
        if (!q.includes("|")) return m.reply(`Gunakan dengan cara ${command} Key|respon\n\nContoh: ${command} tes|apa`)
        if (!isAlreadyResponListGroup(m.chat, db_respon_list)) return m.reply(`Maaf, untuk key *${args1}* belum terdaftar digrup ini!`)
        if (/image/.test(mime)) {
          let qw = m.quoted ? quoted : m
          let media = await aspir.downloadAndSaveMediaMessage(qw)
          const url = await uploadToPomf(media)
          updateResponList(m.chat, args1, args2, true, url, db_respon_list)
          m.reply(`Berhasil update respon list dengan key *${args1}*`)
          if (fs.existsSync(media)) fs.unlinkSync(media)
        } else {
          updateResponList(m.chat, args1, args2, false, '-', db_respon_list)
          m.reply(`Berhasil update respon list dengan key *${args1}*`)
        }
        break

      case 'addsewa': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (text < 2) return m.reply(`Contoh: ${command} linkgc 30d`)
        var url = args[0]
        url = url.split('https://chat.whatsapp.com/')[1]
        if (!text) return m.reply(`Mau berapa lama?`)
        var da = await aspir.groupAcceptInvite(url)
        if (_sewa.checkSewaGroup(da, sewa)) return m.reply(`Bot sudah disewa oleh grup tersebut!`)
        _sewa.addSewaGroup(da, args[1], sewa)
        m.reply(`Sukses addsewa untuk grup ini.`)
      }
        break

      case 'delsewa': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!m.isGroup) return onlyGrup()
        if (!isSewa) return m.reply(`Bot tidak di sewa grup ini`)
        sewa.splice(_sewa.getSewaPosition(args[0] ? args[0] : m.chat, sewa), 1)
        fs.writeFileSync('./data/sewa.json', JSON.stringify(sewa, null, 2))
        m.reply(`Sukses delsewa untuk grup ini.`)
      }
        break

      case 'checksewa':
      case 'ceksewa': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return warning(mess.OnlyGrup)
        if (!isSewa) return tolakk(`Bot tidak di sewa grup ini!`)
        let ceksewa = ms(_sewa.getSewaExpired(m.chat, sewa) - Date.now())
        let sewanya = `Expired: ${ceksewa.days} hari, ${ceksewa.hours} jam, ${ceksewa.minutes} menit`
        m.reply(sewanya)
      }
        break

      case 'listsewa': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let list_sewa_list = `${monospace("LIST SEWA BOT")}\n\nTotal: ${sewa.length}\n\n`
        let data_array = [];
        for (let x of sewa) {
          list_sewa_list += `Nama: ${await getGcName(x.id)}\nID: ${x.id}\n`
          if (x.expired === 'Permanen') {
            let ceksewa = 'Permanen'
            list_sewa_list += `Expired: Permanen\n\n`
          } else {
            let ceksewa = ms(x.expired - Date.now())
            list_sewa_list += `Expired: ${ceksewa.days} hari, ${ceksewa.hours} jam, ${ceksewa.minutes} menit, ${ceksewa.seconds} detik\n\n`
          }
        }
        aspir.sendMessage(m.chat, {
          text: list_sewa_list
        }, {
          quoted: m
        })
      }
        break

      case 'addproduk': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text.includes(',')) return m.reply(`Contoh: ${command} nama_produk, harga, stok`)
        const [productName, price, stock] = args.join(' ').split(',').map(item => item.trim())
        const harga = parseInt(price, 10)
        const jumlahStok = parseInt(stock, 10)
        if (!productName || isNaN(harga) || isNaN(jumlahStok)) {
          m.reply('Format tidak valid. Pastikan untuk memasukkan nama produk, harga, dan jumlah stok.')
        } else {
          const productExists = cekProduknye(productName)
          if (productExists) {
            m.reply(`Produk dengan nama "${productName}" sudah ada.`)
          } else {
            addprodukzz(productName, harga, jumlahStok)
            m.reply(`Produk "${productName}" telah ditambahkan dengan harga ${toRupiah(harga)} dan stok sebanyak ${jumlahStok} unit.`)
          }
        }
      }
        break

      case 'delproduk': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} nama_produk`)
        const productName = text.trim()
        if (!productName) {
          m.reply('Nama produk tidak valid.')
        } else {
          const productExists = cekProduknye(productName)
          if (productExists) {
            delprodukzz(productName)
            m.reply(`Produk "${productName}" telah dihapus.`)
          } else {
            m.reply(`Produk "${productName}" tidak ditemukan.`)
          }
        }
      }
        break

      case 'updateproduk': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text.includes(',')) return m.reply(`Contoh: ${command} nama_produk, harga, stok`)
        const [productName, price, stock] = args.join(' ').split(',').map(item => item.trim())
        const harga = parseInt(price, 10)
        const jumlahStok = parseInt(stock, 10)
        if (!productName || isNaN(harga) || isNaN(jumlahStok)) {
          m.reply('Format tidak valid. Pastikan untuk memasukkan nama produk, harga, dan jumlah stok.')
        } else {
          const productExists = cekProduknye(productName)
          if (productExists) {
            updprodukzz(productName, harga, jumlahStok)
            m.reply(`Produk "${productName}" telah diperbarui dengan harga ${toRupiah(harga)} dan stok sebanyak ${jumlahStok} unit.`)
          } else {
            m.reply(`Produk "${productName}" tidak ditemukan.`)
          }
        }
      }
        break

      case 'listproduk': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const products = getprodukdb()
        const discounts = getDisczz()
        if (products.length === 0) {
          m.reply('Tidak ada produk yang tersedia saat ini.')
        } else {
          let listText = `List produk yg tersedia:\nTotal: ${products.length}\n\n`
          products.forEach(product => {
            const discount = discounts.find(d => d.produk.toLowerCase() === product.nama.toLowerCase())
            if (discount) {
              const discountPercentage = persenDiskonnya(product.harga, discount.harga_diskon)
              listText += `• ${product.nama}\n  Harga: ~Rp${toRupiah(product.harga)}~ > Rp${toRupiah(discount.harga_diskon)} (${discountPercentage}%)\n  Stok: ${product.stok} unit\n\n`
            } else {
              listText += `• ${product.nama}\n  Harga: Rp${toRupiah(product.harga)}\n  Stok: ${product.stok} unit\n\n`
            }
          })
          m.reply(listText)
        }
      }
        break

      case 'diskon': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text.includes(',')) return m.reply(`Contoh: ${command} nama_produk, harga_diskon, tgl-bln-th`)
        const [productName, discountPriceStr, expirationDate] = args.join(' ').split(',').map(item => item.trim())
        const discountPrice = parseInt(discountPriceStr, 10)
        if (!productName || isNaN(discountPrice) || !expirationDate) {
          m.reply('Format tidak valid. Pastikan untuk memasukkan nama produk, harga diskon, dan tanggal kadaluarsa yang valid.')
        } else {
          const products = getprodukDariFile()
          const product = products.find(p => p.nama.toLowerCase() === productName.toLowerCase())
          if (!product) {
            m.reply(`Produk "${productName}" tidak ditemukan.`)
          } else {
            addDisczz(productName, discountPrice, expirationDate)
            const discountPercentage = persenDiskonnya(product.harga, discountPrice)
            m.reply(`Diskon untuk produk "${productName}" berhasil ditambahkan.\nHarga diskon: Rp${discountPrice}, Berlaku hingga: ${expirationDate} (${discountPercentage}%)`)
          }
        }
      }
        break

      case 'restok': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text.includes(',')) return m.reply(`Contoh: ${command} nama_produk, jumlah_stok`)
        const [productName, stockStr] = args.join(' ').split(',').map(item => item.trim())
        const jumlahStok = parseInt(stockStr, 10)
        if (!productName || isNaN(jumlahStok) || jumlahStok <= 0) {
          m.reply('Format tidak valid. Pastikan untuk memasukkan nama produk dan jumlah stok yang valid.')
        } else {
          const restockedProduct = ngerestokk(productName, jumlahStok)
          if (restockedProduct) {
            m.reply(`Stok produk "${restockedProduct.nama}" telah ditambahkan. Stok saat ini: ${restockedProduct.stok} unit.`)
          } else {
            m.reply(`Produk "${productName}" tidak ditemukan.`)
          }
        }
      }
        break

      case 'beliproduk': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat()
        if (!text.includes(',')) return m.reply(`Contoh: ${command} nama_produk, jumlah`)
        const [productName, quantity] = args.join(' ').split(',').map(item => item.trim())
        const jumlah = parseInt(quantity, 10)
        if (!productName || isNaN(jumlah) || jumlah <= 0) {
          return m.reply('Format tidak valid. Pastikan untuk memasukkan nama produk dan jumlah yang valid.')
        }
        const products = getprodukDariFile();
        const product = products.find(p => p.nama.toLowerCase() === productName.toLowerCase())

        if (!product) {
          return m.reply(`Produk "${productName}" tidak ditemukan.`)
        }
        if (product.stok < jumlah) {
          return m.reply(`Stok untuk produk "${productName}" tidak mencukupi. Tersisa ${product.stok} unit.`)
        }
        const discounts = getDisczz()
        const discount = discounts.find(d => d.produk.toLowerCase() === product.nama.toLowerCase())
        const totalHarga = discount ? discount.harga_diskon * jumlah : product.harga * jumlah
        const transactionId = cIdTrnya()
        m.reply(`
Kamu membeli ${jumlah} produk "${productName}"
Total harga: ${toRupiah(totalHarga)}

Silahkan transfer terlebih dahulu lalu
ketik ${prefix}payment untuk melihat metode pembayaran yang tersedia

Ketik ini...
${prefix}confirm ${transactionId}
${prefix}cancel ${transactionId}
`)
        saveTrnye({
          id: transactionId,
          productName,
          jumlah,
          totalHarga,
          status: 'process',
          buyer: m.sender
        })
        product.stok -= jumlah
        simpenProduknya(products)
      }
        break

      case 'confirm': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat()
        const transactionId = text.trim().split(' ')[0]
        if (!transactionId) return m.reply(`Contoh: ${command} id_transaksi`)
        const transaction = getTrId(transactionId)
        if (!transaction) {
          return m.reply(`Transaksi dengan ID "${transactionId}" tidak ditemukan.`)
        }
        if (transaction.status !== 'process') {
          return m.reply('ID transaksi tidak valid atau tidak dalam status menunggu bukti transfer.')
        }
        transaction.status = 'success'
        simpenSmTr(getSmTr().map(t => t.id === transactionId ? transaction : t))
        m.reply(`Transaksi dengan ID "${transactionId}" telah berhasil dikonfirmasi.`)
      }
        break

      case 'cancel': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat()
        const transactionId = text.trim().split(' ')[0]
        if (!transactionId) return m.reply(`Contoh: ${command} id_transaksi`)
        const transaction = getTrId(transactionId)
        if (!transaction) {
          return m.reply(`Transaksi dengan ID "${transactionId}" tidak ditemukan`)
        }
        if (transaction.status !== 'process') {
          return m.reply('ID transaksi tidak valid atau tidak dalam status menunggu bukti transfer')
        }

        const products = getprodukDariFile()
        const product = products.find(p => p.nama.toLowerCase() === transaction.productName.toLowerCase())
        if (product) {
          product.stok += transaction.jumlah
          simpenProduknya(products)
        }
        transaction.status = 'canceled'
        simpenSmTr(getSmTr().map(t => t.id === transactionId ? transaction : t))
        m.reply(`Transaksi dengan ID "${transactionId}" telah dibatalkan`)
      }
        break

      case 'thistory': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat()
        const option = text.trim().split(' ')[0]
        const userId = m.sender
        const transactions = getSmTr()
        if (option === 'all') {
          const userTransactions = transactions.filter(t => t.buyer === userId)

          if (userTransactions.length === 0) {
            m.reply('Kamu belum memiliki transaksi')
          } else {
            let message = 'Riwayat Transaksi Kamu:\n\n'
            userTransactions.forEach(transaction => {
              message += `ID: ${transaction.id}\nProduk: ${transaction.productName}\nJumlah: ${transaction.jumlah}\nTotal Harga: ${toRupiah(transaction.totalHarga)}\nStatus: ${transaction.status}\n\n`
            })
            m.reply(message)
          }
        } else if (option) {
          const transaction = getTrId(option)
          if (!transaction) {
            m.reply(`Transaksi dengan ID "${option}" tidak ditemukan`);
          } else if (transaction.buyer !== userId) {
            m.reply('Kamu tidak memiliki akses ke transaksi ini')
          } else {
            const message = `ID: ${transaction.id}\nProduk: ${transaction.productName}\nJumlah: ${transaction.jumlah}\nTotal Harga: ${toRupiah(transaction.totalHarga)}\nStatus: ${transaction.status}`
            m.reply(message)
          }
        } else {
          m.reply(`Contoh: ${command} all atau id_transaksi`)
        }
      }
        break

      case 'buysc': {
        if (!isOwner && !isReseller) return onlyOr();

        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            break;
          }
        }

        if (!text) {
          const availableScripts = Object.keys(global.listsc).map(script => `• ${kapital(script)}`).join("\n");
          return m.reply(`Mau beli script apa?\n\nList Script:\n${availableScripts}`);
        }

        const requestedScript = text.toLowerCase();
        if (!listsc[requestedScript]) {
          return m.reply("Script yang lu minta nggak tersedia.");
        }

        if (listsc[requestedScript] === false) {
          return m.reply(`Maaf, stok script *${requestedScript}* saat ini habis.`);
        }

        const transactionPath = './data/gateway/' + m.sender.split("@")[0] + '.json';
        if (fs.existsSync(transactionPath)) {
          return m.reply("Masih ada transaksi yang belum diselesaikan. Ketik *.batalbeli* untuk membatalkan transaksi sebelumnya.");
        }

        const price = parseInt(listsc[requestedScript]);

        const login = await new Saweria().login(sw.email, sw.password);
        if (!login || !login.data || !login.data.user_id) {
          return m.reply("Gagal login ke Saweria. Mohon periksa kredensial atau coba lagi nanti.");
        }

        const userId = login.data.user_id;
        const paymentService = new Saweria(userId);

        const paymentResponse = await paymentService.createPayment(price);
        const qrImage = Buffer.from(paymentResponse.data.qr_image.split(',')[1], 'base64');

        const paymentInfo = `
*INFORMASI PEMBAYARAN:*

• ID Pembayaran: ${paymentResponse.data.id}
• Status Pembayaran: ${paymentResponse.data.status}
• Total Pembayaran: Rp. ${toRupiah(paymentResponse.data.amount)}
• QR Expired: 5 menit

*CATATAN:*
• Kode QR hanya berlaku untuk satu kali transfer.
• Setelah transfer, harap tunggu beberapa saat.
• Jika pembayaran berhasil, bot akan memproses pesanan secara otomatis.
`;
        const object_buy = {
          number: m.sender,
          id: paymentResponse.data.id
        };
        fs.writeFileSync(transactionPath, JSON.stringify(object_buy, null, 3));

        let qrMessage = await aspir.sendMessage(m.chat, { image: qrImage, mimetype: "image/png", caption: paymentInfo }, { quoted: m });

        const transactionData = { number: m.sender, status_deposit: true, invoice_id: paymentResponse.data.id };
        fs.writeFileSync(transactionPath, JSON.stringify(transactionData, null, 3));

        const expiryTimeout = setTimeout(async () => {
          if (fs.existsSync(transactionPath)) {
            let currentTransaction = JSON.parse(fs.readFileSync(transactionPath, 'utf-8'));
            if (currentTransaction.status_deposit === true) {
              currentTransaction.status_deposit = false;
              fs.writeFileSync(transactionPath, JSON.stringify(currentTransaction, null, 3));
              await aspir.sendMessage(m.chat, { text: "Masa berlaku QR pembayaran telah habis." }, { quoted: qrMessage });
              fs.unlinkSync(transactionPath);
              await aspir.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: qrMessage.id, participant: m.sender } });
            }
          }
        }, 300000);

        let paymentStatus = false;
        while (!paymentStatus) {
          try {
            await sleep(7000);

            if (fs.existsSync(transactionPath)) {
              let currentTransaction = JSON.parse(fs.readFileSync(transactionPath, 'utf-8'));
              if (currentTransaction.status_deposit === false) {
                if (expiryTimeout) clearTimeout(expiryTimeout);
                break;
              }

              let paymentCheck = await paymentService.checkPayment(paymentResponse.data.id);
              if (paymentCheck.status) {
                currentTransaction.status_deposit = false;
                fs.writeFileSync(transactionPath, JSON.stringify(currentTransaction, null, 3));

                await aspir.sendMessage(m.chat, { text: "Pembayaran berhasil diterima." }, { quoted: qrMessage });

                if (expiryTimeout) clearTimeout(expiryTimeout);
                await aspir.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: qrMessage.id, participant: m.sender } });

                const scriptFilePath = `./lib/${requestedScript}.zip`;

                if (fs.existsSync(scriptFilePath)) {
                  // Update saldo jika perlu
                  const currentUserData = JSON.parse(fs.readFileSync(transactionPath, 'utf-8'));
                  currentUserData.balance = (currentUserData.balance || 0) - price;
                  fs.writeFileSync(transactionPath, JSON.stringify(currentUserData, null, 3));

                  await aspir.sendMessage(m.isGroup ? owner + '@s.whatsapp.net' : from, {
                    document: await fs.readFileSync(scriptFilePath),
                    mimetype: "application/zip",
                    fileName: `${requestedScript}.zip`
                  }, { quoted: m });

                  m.reply(`Pembelian script *${requestedScript}* berhasil. Cek file di pesan.`);
                } else {
                  m.reply(`File untuk script *${requestedScript}* tidak ditemukan. Hubungi admin.`);
                  console.error(`File script "${requestedScript}" tidak ditemukan di path: ${scriptFilePath}`);
                }
                break;
              }
            }
          } catch (err) {
            console.error("Error dalam pengecekan pembayaran:", err.message);
          }
        }
      }
        break;

      // === Menfes Menu

      case 'anonymous':
      case 'anonymouschat': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat()
        m.reply(`Hai ${db.data.users[m.sender].nama} selamat datang di Anonymous chat!\n\nKetik ${prefix}start untuk memulai sesi chat`)
      }
        break

      case 'start':
      case 'mulai': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat()
        anonymous = anonymous ? anonymous : {}
        if (Object.values(anonymous).find(room => room.check(m.sender))) {
          m.reply(`Kamu masih berada di dalam sesi Anonymous!\n\n${prefix}leave untuk keluar dari sesi chat`)
          return false
        }
        let room = Object.values(anonymous).find(room => room.state === 'WAITING' && !room.check(m.sender))
        if (room) {
          aspir.sendMessage(room.a, {
            text: `Berhasil menemukan partner. Sekarang kamu dapat mengirim pesan!\n\n${prefix}skip untuk mencari partner lain\n${prefix}leave untuk menghentikan sesi chat`
          })
          room.b = m.sender
          room.state = 'CHATTING'
          m.reply(`Berhasil menemukan partner. Sekarang kamu dapat mengirim pesan!\n\n${prefix}skip untuk mencari partner lain\n${prefix}leave untuk menghentikan sesi chat`)
        } else {
          let id = +new Date
          anonymous[id] = {
            id,
            a: m.sender,
            b: '',
            state: 'WAITING',
            check: function (who = '') {
              return [this.a, this.b].includes(who)
            },
            other: function (who = '') {
              return who === this.a ? this.b : who === this.b ? this.a : ''
            },
          }
          m.reply(`Menunggu partner...`)
        }
      }
        break

      case 'leave':
      case 'keluar': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat()
        anonymous = anonymous ? anonymous : {}
        let room = Object.values(anonymous).find(room => room.check(m.sender))
        if (!room) {
          m.reply(`Kamu sedang tidak berada di sesi Anonymous!\n\n${prefix}start untuk memulai sesi chat`)
          return false
        }
        m.reply('Berhasil keluar dari Anonymous chat!')
        let other = room.other(m.sender)
        if (other) await aspir.sendText(other, `Partner telah meninggalkan sesi Anonymous!`, m)
        delete anonymous[room.id]
        if (command === 'leave')
          break
      }
        break

      case 'skip':
      case 'next':
      case 'lanjut': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat()
        anonymous = anonymous ? anonymous : {}
        let romeo = Object.values(anonymous).find(room => room.check(m.sender))
        if (!romeo) {
          m.reply(`Kamu sedang tidak berada di sesi Anonymous!\n\n${prefix}start untuk mencari partner`)
          return false
        }
        let other = romeo.other(m.sender)
        if (other) await aspir.sendText(other, `Partner telah meninggalkan sesi Anonymous!`, m)
        delete anonymous[romeo.id]
        let room = Object.values(anonymous).find(room => room.state === 'WAITING' && !room.check(m.sender))
        if (room) {
          aspir.sendMessage(room.a, {
            text: `Berhasil menemukan partner. Sekarang kamu dapat mengirim pesan!\n\n${prefix}skip untuk mencari partner lain\n${prefix}leave untuk menghentikan sesi chat`
          })
          room.b = m.sender
          room.state = 'CHATTING'
          m.reply(`Berhasil menemukan partner. Sekarang kamu dapat mengirim pesan!\n\n${prefix}skip untuk mencari partner lain\n${prefix}leave untuk menghentikan sesi chat`)
        } else {
          let id = +new Date
          anonymous[id] = {
            id,
            a: m.sender,
            b: '',
            state: 'WAITING',
            check: function (who = '') {
              return [this.a, this.b].includes(who)
            },
            other: function (who = '') {
              return who === this.a ? this.b : who === this.b ? this.a : ''
            },
          }
          m.reply(`Menunggu partner...`)
        }
      }
        break

      case 'confess':
      case 'menfess': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let roof = Object.values(this.menfes).find(menpes => [menpes.sender, menpes.receiver].includes(m.sender))
        if (roof) return m.reply('Lu masih ada di sesi menfess!')

        if (!isPc) return onlyPrivat()
        if (!text) return m.reply(`Contoh: ${command} nama 628xxx Woy`)
        if (!text.includes(' ')) return m.reply(`Contoh: ${command} nama 628xxx Woy`)

        let [namaNya, nomorNya, ...pesanNya] = text.split(' ')
        pesanNya = pesanNya.join(' ')

        if (nomorNya.startsWith('0')) return m.reply(`Contoh: ${command} nama 628xxx Woy`)
        if (isNaN(nomorNya)) return m.reply(`Contoh: ${command} nama 628xxx Woy`)

        let id = m.sender
        this.menfes[id] = {
          id,
          sender: m.sender,
          receiver: nomorNya + "@s.whatsapp.net",
          state: 'WAITING'
        }

        let yoi = `Dari: ${namaNya}\nPesan: ${pesanNya}\n\nKetik *.balasmenfes* untuk menerima menfess\nKetik *.tolakmenfess* untuk menolak menfess`
        await aspir.sendMessage(this.menfes[id].receiver, { text: yoi }, { quoted: floc })
        m.reply('Pesan berhasil dikirim ke nomor tujuan! Semoga dibalas ya...')
      }
        break

      case 'balasconfess':
      case 'balasmenfess': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let roof = Object.values(this.menfes).find(menpes => [menpes.sender, menpes.receiver].includes(m.sender))
        if (!roof) return m.reply("Belum ada sesi menfess sebelumnya!")

        let room = Object.values(this.menfes).find(room => [room.sender, room.receiver].includes(m.sender) && room.state === 'WAITING')
        if (!room) return m.reply("Tidak ada menfess yang menunggu.")

        let other = [room.sender, room.receiver].find(user => user !== m.sender)
        room.state = 'CHATTING'
        this.menfes[room.id] = { ...room }

        await aspir.sendMessage(other, { text: `@${m.sender.split("@")[0]} menerima menfess mu. Sekarang kalian bisa chat melalui bot ini!\n\n*NOTE:* Ketik ${prefix}stopmenfess untuk menghentikan`, mentions: [m.sender] })
        m.reply(`Menfess diterima. Kalian bisa ngobrol sekarang.\n\n*NOTE:* Ketik ${prefix}stopmenfess untuk stop`)
      }
        break

      case 'tolakconfess':
      case 'tolakmenfess': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let roof = Object.values(this.menfes).find(menpes => [menpes.sender, menpes.receiver].includes(m.sender))
        if (!roof) return m.reply("Belum ada sesi menfess sebelumnya!")

        let room = Object.values(this.menfes).find(room => [room.sender, room.receiver].includes(m.sender) && room.state === 'WAITING')
        let other = [room.sender, room.receiver].find(user => user !== m.sender)

        await aspir.sendMessage(other, { text: `${m.sender.split("@")[0]} menolak menfess dari kamu...`, mentions: [m.sender] })
        m.reply('Menfess berhasil ditolak!')
        delete this.menfes[roof.id]
      }
        break

      case 'stopconfess':
      case 'stopmenfess': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let find = Object.values(this.menfes).find(menpes => [menpes.sender, menpes.receiver].includes(m.sender))
        if (!find) return m.reply("Belum ada sesi menfess sebelumnya!")

        let to = find.sender == m.sender ? find.receiver : find.sender
        await aspir.sendMessage(to, { text: `Teman chat telah menghentikan menfess ini...`, mentions: [m.sender] })
        m.reply('Menfess berhasil distop!')
        delete this.menfes[find.id]
      }
        break

      // === Cpanel Menu

      case 'listserver': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let page = args[0] ? args[0] : '1';
        let f = await fetch(domain + "api/application/servers?page=" + page, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        });
        let res = await f.json();
        let servers = res.data;
        let sections = [];
        let messageText = "Berikut list server nya:\n\n";
        for (let server of servers) {
          let s = server.attributes;
          let f3 = await fetch(domain + "api/client/servers/" + s.uuid.split`-`[0] + "/resources", {
            "method": "GET",
            "headers": {
              "Accept": "application/json",
              "Content-Type": "application/json",
              "Authorization": "Bearer " + capikey
            }
          });
          let data = await f3.json();
          let status = data.attributes ? data.attributes.current_state : s.status;
          messageText += `ID server: ${s.id}\n`;
          messageText += `Nama server: ${s.name}\n`;
          messageText += `Status: ${status}\n\n`;
        }
        messageText += `Halaman: ${res.meta.pagination.current_page}/${res.meta.pagination.total_pages}\n`;
        messageText += `Total server: ${res.meta.pagination.count}`;
        await aspir.sendMessage(m.chat, {
          text: messageText
        }, {
          quoted: m
        });
        if (res.meta.pagination.current_page < res.meta.pagination.total_pages) {
          m.reply(`Contoh: ${command} ${res.meta.pagination.current_page + 1} untuk melihat halaman selanjutnya`);
        }
      }
        break

      case 'delserver': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let srv = args[0]
        if (!srv) return m.reply('ID nya mana?')
        let f = await fetch(domain + "api/application/servers/" + srv, {
          "method": "DELETE",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          }
        })
        let res = f.ok ? {
          errors: null
        } : await f.json()
        if (res.errors) return m.reply('Server tidak ditemukan!')
        m.reply('Sukses menghapus server!')
      }
        break

      case 'listuser': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let page = args[0] ? args[0] : '1';
        let f = await fetch(domain + "api/application/users?page=" + page, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        });
        let res = await f.json();
        let users = res.data;
        let messageText = "Berikut list user nya:\n\n";
        for (let user of users) {
          let u = user.attributes;
          messageText += `ID: ${u.id} - Status: ${u.attributes?.user?.server_limit === null ? 'Tidak aktif' : 'Aktif'}\n`;
          messageText += `${u.username}\n`;
          messageText += `${u.first_name} ${u.last_name}\n\n`;
        }
        messageText += `Halaman: ${res.meta.pagination.current_page}/${res.meta.pagination.total_pages}\n`;
        messageText += `Total user: ${res.meta.pagination.count}`;
        await aspir.sendMessage(m.chat, {
          text: messageText
        }, {
          quoted: m
        });
        if (res.meta.pagination.current_page < res.meta.pagination.total_pages) {
          m.reply(`Contoh: ${command} ${res.meta.pagination.current_page + 1} untuk melihat halaman selanjutnya`);
        }
      }
        break

      case 'deluser': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let usr = args[0]
        if (!usr) return m.reply('ID nya mana?')
        let f = await fetch(domain + "api/application/users/" + usr, {
          "method": "DELETE",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        let res = f.ok ? {
          errors: null
        } : await f.json()
        if (res.errors) return m.reply('User tidak ditemukan!')
        m.reply('Sukses menghapus user!')
      }
        break

      case 'addadmin': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let t = text.split(',');
        if (t.length < 3) return m.reply(`Contoh: ${command} email,username,name,nomor`);
        let email = t[0];
        let username = t[1];
        let name = t[2];
        let u = m.quoted ? m.quoted.sender : t[3] ? t[3].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        if (!u) return m.reply(`Contoh: ${command} email,username,name,nomor`);
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = username + "admin"
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": name,
            "last_name": "Admin",
            "root_admin": true,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        m.reply(`${monospace("BERHASIL  CADMIN!")}
• ID: ${user.id}
• UUID: ${user.uuid}
• Email: ${user.email}

Data lainnya sudah terkirim ke
privat chat...`)
        let teksnyo = `*BERIKUT DATA ADMIN PANEL ANDA* ` + readmore + `

• ID: ${user.id}
• UUID: ${user.uuid}
• Email: ${user.email}
• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data admin panel baik-baik`
        sendbutton(u, teksnyo, ftext)
      }
        break

      case 'deladmin': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!args[0]) return m.reply(`Untuk melihat ID silahkan ketik ${prefix}listadmin`)
        let cek = await fetch(domain + "api/application/users?page=1", {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        let res2 = await cek.json();
        let users = res2.data;
        let getid = null
        let idadmin = null
        await users.forEach(async (e) => {
          if (e.attributes.id == args[0] && e.attributes.root_admin == true) {
            getid = e.attributes.username
            idadmin = e.attributes.id
            let delusr = await fetch(domain + `api/application/users/${idadmin}`, {
              "method": "DELETE",
              "headers": {
                "Accept": "application/json",
                "Content-Type": "application/json",
                "Authorization": "Bearer " + apikey
              }
            })
            let res = delusr.ok ? {
              errors: null
            } : await delusr.json()
          }
        })
        if (idadmin == null) return m.reply("ID admin tidak ditemukan!")
        m.reply(`Berhasil del admin panel *${getid}*`)
      }
        break

      case 'listadmin': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let page = args[0] ? args[0] : '1';
        let f = await fetch(domain + "api/application/users?page=" + page, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        });
        let res = await f.json();
        let users = res.data;
        let messageText = "Berikut List Admin:\n\n";
        for (let user of users) {
          let u = user.attributes;
          if (u.root_admin) {
            messageText += `ID: ${u.id} - Status: ${u.attributes?.user?.server_limit === null ? 'Inactive' : 'Active'}\n`;
            messageText += `${u.username}\n`;
            messageText += `${u.first_name} ${u.last_name}\n\n`;
          }
        }
        messageText += `Halaman: ${res.meta.pagination.current_page}/${res.meta.pagination.total_pages}\n`;
        messageText += `Total: ${res.meta.pagination.count}`;
        await aspir.sendMessage(m.chat, {
          text: messageText
        }, {
          quoted: m
        });
        if (res.meta.pagination.current_page < res.meta.pagination.total_pages) {
          m.reply(`Contoh: ${command} ${res.meta.pagination.current_page + 1} untuk melihat halaman selanjutnya`);
        }
      }
        break

      case 'cpanel': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr();

        let t = text.split('-');
        let pilihanUkuran = ['1gb', '2gb', '3gb', '4gb', '5gb', '6gb', '7gb', '8gb', '9gb', '10gb', 'unli'];

        if (t.length < 3) {
          let pilihan = pilihanUkuran.map((ukuran, i) => `• ${i + 1}. ${ukuran}`).join('\n');
          return m.reply(`Silakan pilih ukuran disk:\n\n${pilihan}\n\nContoh: ${command} 1gb-username-nomer-30d`);
        }

        let ukuran = t[0]
        if (!pilihanUkuran.includes(ukuran)) {
          return m.reply(`Ukuran tidak valid! Pilih salah satu dari: ${pilihanUkuran.join(', ')}`);
        }

        let username = t[1];
        let u = m.quoted ? m.quoted.sender : t[2] ? t[2].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let duration = t[3] ? parseInt(t[3].replace('d', '')) : 30;
        let name = username;

        if (!duration || isNaN(duration)) return m.reply("Durasi tidak valid! Contoh: 30d");

        let memo = "1024";
        let disk = "1024";
        let cpu = "30";

        switch (ukuran) {
          case '1gb':
            memo = "1024";
            disk = "1024";
            cpu = "30";
            break;
          case '2gb':
            memo = "2048";
            disk = "2048";
            cpu = "50";
            break;
          case '3gb':
            memo = "3072";
            disk = "3072";
            cpu = "60";
            break;
          case '4gb':
            memo = "4096";
            disk = "4096";
            cpu = "80";
            break;
          case '5gb':
            memo = "5120";
            disk = "5120";
            cpu = "90";
            break;
          case '6gb':
            memo = "6144";
            disk = "6144";
            cpu = "100";
            break;
          case '7gb':
            memo = "7168";
            disk = "7168";
            cpu = "120";
            break;
          case '8gb':
            memo = "8192";
            disk = "8192";
            cpu = "140";
            break;
          case '9gb':
            memo = "9216";
            disk = "9216";
            cpu = "150";
            break;
          case '10gb':
            memo = "10240";
            disk = "10240";
            cpu = "190";
            break;
          case 'unli':
            memo = "0";
            disk = "0";
            cpu = "0";
            break;
          default:
            return m.reply(`Ukuran tidak valid! Pilih salah satu dari: ${pilihanUkuran.join(', ')}`);
        }

        let email = username + "@gmail.com";

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + global.eggs, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang Membuat Server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

 • Username: ${user.username}
 • Password: ${password.toString()}
 • Server: ${domain}

 Simpan data panelmu baik-baik`
        await aspir.sendMessage(u, { text: ctf }, { quoted: m })
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(global.eggs),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo === "Unlimited" ? 0 : memo,
              "swap": 0,
              "disk": disk === "Unlimited" ? 0 : disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(global.locc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`${monospace("SUKSES  CPANEL")}

 ID User : ${user.id}
 ID Server : ${server.id}
 Ram ${memo}
 Disk ${disk}
 Cpu ${cpu}%

 Username dan password telah dikirim
 ke nomer target`)

        setTimeout(async () => {
          let deleteServer = await fetch(`${domain}api/application/servers/${server.id}`, {
            method: 'DELETE',
            headers: {
              "Accept": "application/json",
              "Content-Type": "application/json",
              "Authorization": "Bearer " + apikey
            }
          });
          if (deleteServer.ok) {
            console.log(`Server otomatis dihapus setelah ${duration} hari.`);
          } else {
            console.log("Gagal menghapus server otomatis.");
          }
        }, duration * 24 * 60 * 60 * 1000);
      }
        break;

      case '1gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "1150"
        let cpu = "30"
        let disk = "1150"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang Membuat Server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panelmu baik-baik`
        aspirv(ctf)
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`${monospace("SUKSES  CPANEL")}

ID User : ${user.id}
ID Server : ${server.id}
Ram ${memo}
Disk ${disk}
Cpu ${cpu}%

Username dan password telah dikirim
ke nomer target`)

      }
        break

      case '2gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "2150"
        let cpu = "50"
        let disk = "2150"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang Membuat Server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panelmu baik-baik`
        aspirv(ctf)
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`${monospace("SUKSES  CPANEL")}

ID User : ${user.id}
ID Server : ${server.id}
Ram ${memo}
Disk ${disk}
Cpu ${cpu}%

Username dan password telah dikirim
ke nomer target`)

      }
        break

      case '3gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "3150"
        let cpu = "60"
        let disk = "3150"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang Membuat Server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panelmu baik-baik`
        aspirv(ctf)
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`${monospace("SUKSES  CPANEL")}

ID User : ${user.id}
ID Server : ${server.id}
Ram ${memo}
Disk ${disk}
Cpu ${cpu}%

Username dan password telah dikirim
ke nomer target`)

      }
        break

      case '4gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "4150"
        let cpu = "80"
        let disk = "4150"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang Membuat Server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panelmu baik-baik`
        aspirv(ctf)
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`${monospace("SUKSES  CPANEL")}

ID User : ${user.id}
ID Server : ${server.id}
Ram ${memo}
Disk ${disk}
Cpu ${cpu}%

Username dan password telah dikirim
ke nomer target`)

      }
        break

      case '5gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "5150"
        let cpu = "90"
        let disk = "5150"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang Membuat Server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panelmu baik-baik`
        aspirv(ctf)
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`${monospace("SUKSES  CPANEL")}

ID User : ${user.id}
ID Server : ${server.id}
Ram ${memo}
Disk ${disk}
Cpu ${cpu}%

Username dan password telah dikirim
ke nomer target`)

      }
        break

      case '6gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "6150"
        let cpu = "100"
        let disk = "6150"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang Membuat Server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panelmu baik-baik`
        aspirv(ctf)
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`${monospace("SUKSES  CPANEL")}

ID User : ${user.id}
ID Server : ${server.id}
Ram ${memo}
Disk ${disk}
Cpu ${cpu}%

Username dan password telah dikirim
ke nomer target`)

      }
        break

      case '7gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "7150"
        let cpu = "120"
        let disk = "7150"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang Membuat Server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panelmu baik-baik`
        aspirv(ctf)
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`${monospace("SUKSES  CPANEL")}

ID User : ${user.id}
ID Server : ${server.id}
Ram ${memo}
Disk ${disk}
Cpu ${cpu}%

Username dan password telah dikirim
ke nomer target`)

      }
        break

      case '8gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "8150"
        let cpu = "140"
        let disk = "8150"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang Membuat Server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panelmu baik-baik`
        aspirv(ctf)
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`${monospace("SUKSES  CPANEL")}

ID User : ${user.id}
ID Server : ${server.id}
Ram ${memo}
Disk ${disk}
Cpu ${cpu}%

Username dan password telah dikirim
ke nomer target`)

      }
        break

      case '9gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "9150"
        let cpu = "150"
        let disk = "9150"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang Membuat Server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panelmu baik-baik`
        aspirv(ctf)
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`${monospace("SUKSES  CPANEL")}

ID User : ${user.id}
ID Server : ${server.id}
Ram ${memo}
Disk ${disk}
Cpu ${cpu}%

Username dan password telah dikirim
ke nomer target`)

      }
        break

      case '10gb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "10150"
        let cpu = "190"
        let disk = "10150"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang Membuat Server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panelmu baik-baik`
        aspirv(ctf)
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`${monospace("SUKSES  CPANEL")}

ID User : ${user.id}
ID Server : ${server.id}
Ram ${memo}
Disk ${disk}
Cpu ${cpu}%

Username dan password telah dikirim
ke nomer target`)

      }
        break

      case 'unli': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner && !isReseller) return onlyOr()
        let t = text.split('-');
        if (t.length < 2) return m.reply(`Contoh: ${command} username-nomer`)
        let username = t[0];
        let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
        let name = username
        let egg = global.eggs
        let loc = global.locc
        let memo = "0"
        let cpu = "0"
        let disk = "0"
        let email = username + "@gmail.com"

        if (!u) return
        let d = (await aspir.onWhatsApp(u.split`@`[0]))[0] || {}
        let password = d.exists ? randomKarakter(5) : t[3]
        let deskripsi = `${penghitung}`
        let f = await fetch(domain + "api/application/users", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          },
          "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
          })
        })
        let data = await f.json();
        if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
        let user = data.attributes
        let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
          "method": "GET",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        m.reply(`_Sedang Membuat Server..._`)
        let ctf = `*BERIKUT DATA PANEL ANDA* ` + readmore + `

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panelmu baik-baik`
        aspirv(ctf)
        let data2 = await f2.json();
        let startup_cmd = data2.attributes.startup

        let f3 = await fetch(domain + "api/application/servers", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "name": name,
            "description": deskripsi,
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
            "startup": startup_cmd,
            "environment": {
              "INST": "npm",
              "USER_UPLOAD": "0",
              "AUTO_UPDATE": "0",
              "CMD_RUN": "npm start"
            },
            "limits": {
              "memory": memo,
              "swap": 0,
              "disk": disk,
              "io": 500,
              "cpu": cpu
            },
            "feature_limits": {
              "databases": 0,
              "backups": 0,
              "allocations": 0
            },
            deploy: {
              locations: [parseInt(loc)],
              dedicated_ip: false,
              port_range: [],
            },
          })
        })
        let res = await f3.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        let server = res.attributes
        let p = await m.reply(`${monospace("SUKSES  CPANEL")}

ID User : ${user.id}
ID Server : ${server.id}
Ram ${memo}
Disk ${disk}
Cpu ${cpu}%

Username dan password telah dikirim
ke nomer target`)

      }
        break

      case 'suspend': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let srv = args[0]
        if (!srv) return m.reply('ID nya mana?')
        let f = await fetch(domain + "api/application/servers/" + srv + "/suspend", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        let res = f.ok ? {
          errors: null
        } : await f.json()
        if (res.errors) return m.reply('Server tidak ditemukan')
        m.reply('Sukses suspend server')
      }
        break

      case 'unsuspend': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let srv = args[0]
        if (!srv) return m.reply('ID nya mana?')
        let f = await fetch(domain + "api/application/servers/" + srv + "/unsuspend", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        let res = f.ok ? {
          errors: null
        } : await f.json()
        if (res.errors) return m.reply('Server tidak ditemukan')
        m.reply('Sukses membuka suspend')
      }
        break

      case 'reinstall': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let srv = args[0]
        if (!srv) return m.reply('ID nya mana?')
        let f = await fetch(domain + "api/application/servers/" + srv + "/reinstall", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
          }
        })
        let res = f.ok ? {
          errors: null
        } : await f.json()
        if (res.errors) return m.reply('Server tidak ditemukan')
        m.reply('Mereinstall server...')
      }
        break

      case 'startsrv':
      case 'stopsrv':
      case 'restartsrv': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let action = command.replace('srv', '')
        let srv = args[0]
        if (!srv) return m.reply('ID nya mana?')
        let f = await fetch(domain + "api/client/servers/" + srv + "/power", {
          "method": "POST",
          "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
          },
          "body": JSON.stringify({
            "signal": action
          })
        })
        let res = f.ok ? {
          errors: null
        } : await f.json()
        if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
        m.reply(`Sukses ${action.toUpperCase()} server`)
      }
        break

      // === Digital Ocean

      case 'sisadroplet': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn
        async function getDropletInfo() {
          try {
            const accountResponse = await axios.get('https://api.digitalocean.com/v2/account', {
              headers: {
                Authorization: `Bearer ${apido}`,
              },
            });

            const dropletsResponse = await axios.get('https://api.digitalocean.com/v2/droplets', {
              headers: {
                Authorization: `Bearer ${apido}`,
              },
            });

            if (accountResponse.status === 200 && dropletsResponse.status === 200) {
              const dropletLimit = accountResponse.data.account.droplet_limit;
              const dropletsCount = dropletsResponse.data.droplets.length;
              const remainingDroplets = dropletLimit - dropletsCount;

              return {
                dropletLimit,
                remainingDroplets,
                totalDroplets: dropletsCount,
              };
            } else {
              return new Error('Gagal mendapatkan data akun digital ocean atau droplet!');
            }
          } catch (err) {
            return err;
          }
        }
        async function sisadropletHandler() {
          try {
            if (!isOwner) {
              return onlyOwn()
            }

            const dropletInfo = await getDropletInfo();
            reply(`Sisa droplet yang dapat kamu pakai: ${dropletInfo.remainingDroplets}

Total droplet terpakai: ${dropletInfo.totalDroplets}`);
          } catch (err) {
            reply(`Terjadi kesalahan: ${err}`);
          }
        }
        sisadropletHandler();
      }
        break

      case 'deldroplet': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let dropletId = args[0];
        if (!dropletId) return reply('ID droplet belum diberikan!');
        let deleteDroplet = async () => {
          try {
            let response = await fetch(`https://api.digitalocean.com/v2/droplets/${dropletId}`, {
              method: 'DELETE',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apido}`
              }
            });

            if (response.ok) {
              reply('Droplet berhasil dihapus!');
            } else {
              const errorData = await response.json();
              return new Error(`Gagal menghapus droplet: ${errorData.message}`);
            }
          } catch (error) {
            console.error('Terjadi kesalahan saat menghapus droplet:', error);
            reply('Terjadi kesalahan saat menghapus droplet.');
          }
        };
        deleteDroplet();
      }
        break

      case 'cekdroplet': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let dropletId = args[0];
        if (!dropletId) return reply('ID droplet belum diberikan!');
        const getDropletInfo = async (dropletId) => {
          try {
            const apiUrl = `https://api.digitalocean.com/v2/droplets/${dropletId}`;
            const response = await fetch(apiUrl, {
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apido}`
              }
            });
            if (response.ok) {
              const data = await response.json();
              const droplet = data.droplet;
              const ipv4Addresses = droplet.networks.v4.filter(network => network.type === 'public');
              const ipAddress = ipv4Addresses.length > 0 ? ipv4Addresses[0].ip_address : 'Tidak ada IP!';
              const vpsRam = droplet.memory / 1024;
              return {
                dropletid: droplet.id,
                username: droplet.name,
                ip: ipAddress,
                ram: `${vpsRam} GB`,
                os: droplet.image.distribution,
                cpu: droplet.vcpus > 1 ? `${droplet.vcpus} vCPU` : `${droplet.vcpus} vCPUs`,
                storage: droplet.disk,
                status: droplet.status // Menambahkan status VPS
              };
            } else {
              const errorData = await response.json();
              return new Error(`Gagal memeriksa detail droplet: ${errorData.message}`);
            }
          } catch (err) {
            reply('Terjadi kesalahan saat memeriksa detail droplet:', err.message);
            return new Error('Terjadi kesalahan saat memeriksa detail droplet.');
          }
        };

        getDropletInfo(dropletId)
          .then((info) => {
            let textku = `*DETAIL VPS KAMU*
Droplet ID: ${info.dropletid}
Hostname: ${info.username}
IPv4: ${info.ip}
Ram: ${info.ram}
OS: ${info.os}
CPU: ${info.cpu}
Storage: ${info.storage}
Status: ${info.status}`;
            aspir.sendMessage(m.chat, {
              text: textku
            });
          })
          .catch((err) => {
            reply(err);
            aspir.sendMessage(m.chat, {
              text: 'Terjadi kesalahan saat memeriksa detail VPS.'
            });
          });
      }
        break

      case 'listdroplet': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        try {
          const getDroplets = async () => {
            try {
              const response = await fetch('https://api.digitalocean.com/v2/droplets', {
                headers: {
                  Authorization: "Bearer " + apido
                }
              });
              const data = await response.json();
              return data.droplets || [];
            } catch (err) {
              reply('Error fetching droplets: ' + err);
              return [];
            }
          };

          getDroplets().then(droplets => {
            let totalvps = droplets.length;
            let mesej = `List droplet digital ocean kamu: ${totalvps}\n\n`;

            if (droplets.length === 0) {
              mesej += 'Tidak ada droplet yang tersedia!';
            } else {
              droplets.forEach(droplet => {
                const ipv4Addresses = droplet.networks.v4.filter(network => network.type === "public");
                const ipAddress = ipv4Addresses.length > 0 ? ipv4Addresses[0].ip_address : 'Tidak ada IP!';
                mesej += `Droplet ID: ${droplet.id}
Hostname: ${droplet.name}
Username: Root
IP: ${ipAddress}
Ram: ${droplet.memory} MB
Cpu: ${droplet.vcpus} CPU
OS: ${droplet.image.distribution}
Storage: ${droplet.disk} GB
Status: ${droplet.status}\n`;
              });
            }
            aspir.sendMessage(m.chat, {
              text: mesej
            });
          });
        } catch (err) {
          reply('Terjadi kesalahan saat mengambil data droplet: ' + err);
        }

      }
        break

      case 'vps1g1c': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let hostname = args[0];
        if (!hostname) return reply('Masukkan hostname VPS nya!');

        try {
          let dropletData = {
            name: hostname,
            region: 'sgp1',
            size: 's-1vcpu-1gb',
            image: 'ubuntu-20-04-x64',
            ssh_keys: null,
            backups: false,
            ipv6: true,
            user_data: null,
            private_networking: null,
            volumes: null,
            tags: ['T']
          };

          let password = generateRandomPassword();
          dropletData.user_data = `#cloud-config
password: ${password}
chpasswd: { expire: False }`;

          let response = await fetch('https://api.digitalocean.com/v2/droplets', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': "Bearer " + apido
            },
            body: JSON.stringify(dropletData)
          });

          let responseData = await response.json();

          if (response.ok) {
            let dropletConfig = responseData.droplet;
            let dropletId = dropletConfig.id;

            // Menunggu hingga VPS selesai dibuat
            reply(`Tunggu Sebentar...`);
            await new Promise(resolve => setTimeout(resolve, 60000));

            // Mengambil informasi lengkap tentang VPS
            let dropletResponse = await fetch(`https://api.digitalocean.com/v2/droplets/${dropletId}`, {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': "Bearer " + apido
              }
            });

            let dropletData = await dropletResponse.json();
            // Memeriksa apakah ada alamat IP VPS yang tersedia
            let ipVPS = dropletData.droplet.networks.v4 && dropletData.droplet.networks.v4.length > 0 ? dropletData.droplet.networks.v4[0].ip_address : "Tidak ada alamat IP yang tersedia!";

            let messageText = `VPS berhasil dibuat!\n\n`;

            messageText += `ID: ${dropletId}\n`;
            messageText += `IP VPS: ${ipVPS}\n`;
            messageText += `Password: ${password}\n`;

            await aspir.sendMessage(m.chat, {
              text: messageText
            });
          } else {
            return new Error(`Gagal membuat VPS: ${responseData.message}`);
          }
        } catch (err) {
          console.err(err);
          reply(`Terjadi kesalahan saat membuat VPS: ${err}`);
        }
      }
        break

      case 'vps2g1c': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let hostname = args[0];
        if (!hostname) return reply('Masukkan hostname VPS nya!');

        try {
          let dropletData = {
            name: hostname,
            region: 'sgp1',
            size: 's-1vcpu-2gb',
            image: 'ubuntu-20-04-x64',
            ssh_keys: null,
            backups: false,
            ipv6: true,
            user_data: null,
            private_networking: null,
            volumes: null,
            tags: ['T']
          };

          let password = generateRandomPassword();
          dropletData.user_data = `#cloud-config
password: ${password}
chpasswd: { expire: False }`;

          let response = await fetch('https://api.digitalocean.com/v2/droplets', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': "Bearer " + apido
            },
            body: JSON.stringify(dropletData)
          });

          let responseData = await response.json();

          if (response.ok) {
            let dropletConfig = responseData.droplet;
            let dropletId = dropletConfig.id;

            // Menunggu hingga VPS selesai dibuat
            reply(`Tunggu Sebentar...`);
            await new Promise(resolve => setTimeout(resolve, 60000));

            // Mengambil informasi lengkap tentang VPS
            let dropletResponse = await fetch(`https://api.digitalocean.com/v2/droplets/${dropletId}`, {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': "Bearer " + apido
              }
            });

            let dropletData = await dropletResponse.json();
            // Memeriksa apakah ada alamat IP VPS yang tersedia
            let ipVPS = dropletData.droplet.networks.v4 && dropletData.droplet.networks.v4.length > 0 ? dropletData.droplet.networks.v4[0].ip_address : "Tidak ada alamat IP yang tersedia!";

            let messageText = `VPS berhasil dibuat!\n\n`;

            messageText += `ID: ${dropletId}\n`;
            messageText += `IP VPS: ${ipVPS}\n`;
            messageText += `Password: ${password}\n`;

            await aspir.sendMessage(m.chat, {
              text: messageText
            });
          } else {
            return new Error(`Gagal membuat VPS: ${responseData.message}`);
          }
        } catch (err) {
          console.err(err);
          reply(`Terjadi kesalahan saat membuat VPS: ${err}`);
        }
      }
        break

      case 'vps2g2c': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let hostname = args[0];
        if (!hostname) return reply('Masukkan hostname VPS nya!');

        try {
          let dropletData = {
            name: hostname,
            region: 'sgp1',
            size: 's-2vcpu-2gb',
            image: 'ubuntu-20-04-x64',
            ssh_keys: null,
            backups: false,
            ipv6: true,
            user_data: null,
            private_networking: null,
            volumes: null,
            tags: ['T']
          };

          let password = generateRandomPassword();
          dropletData.user_data = `#cloud-config
password: ${password}
chpasswd: { expire: False }`;

          let response = await fetch('https://api.digitalocean.com/v2/droplets', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': "Bearer " + apido
            },
            body: JSON.stringify(dropletData)
          });

          let responseData = await response.json();

          if (response.ok) {
            let dropletConfig = responseData.droplet;
            let dropletId = dropletConfig.id;

            // Menunggu hingga VPS selesai dibuat
            reply(`Tunggu Sebentar...`);
            await new Promise(resolve => setTimeout(resolve, 60000));

            // Mengambil informasi lengkap tentang VPS
            let dropletResponse = await fetch(`https://api.digitalocean.com/v2/droplets/${dropletId}`, {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': "Bearer " + apido
              }
            });

            let dropletData = await dropletResponse.json();
            // Memeriksa apakah ada alamat IP VPS yang tersedia
            let ipVPS = dropletData.droplet.networks.v4 && dropletData.droplet.networks.v4.length > 0 ? dropletData.droplet.networks.v4[0].ip_address : "Tidak ada alamat IP yang tersedia!";

            let messageText = `VPS berhasil dibuat!\n\n`;

            messageText += `ID: ${dropletId}\n`;
            messageText += `IP VPS: ${ipVPS}\n`;
            messageText += `Password: ${password}\n`;

            await aspir.sendMessage(m.chat, {
              text: messageText
            });
          } else {
            return new Error(`Gagal membuat VPS: ${responseData.message}`);
          }
        } catch (err) {
          console.err(err);
          reply(`Terjadi kesalahan saat membuat VPS: ${err}`);
        }
      }
        break

      case 'vps4g2c': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let hostname = args[0];
        if (!hostname) return reply('Masukkan hostname VPS nya!');

        try {
          let dropletData = {
            name: hostname,
            region: 'sgp1',
            size: 's-2vcpu-4gb',
            image: 'ubuntu-20-04-x64',
            ssh_keys: null,
            backups: false,
            ipv6: true,
            user_data: null,
            private_networking: null,
            volumes: null,
            tags: ['T']
          };

          let password = generateRandomPassword();
          dropletData.user_data = `#cloud-config
password: ${password}
chpasswd: { expire: False }`;

          let response = await fetch('https://api.digitalocean.com/v2/droplets', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': "Bearer " + apido
            },
            body: JSON.stringify(dropletData)
          });

          let responseData = await response.json();

          if (response.ok) {
            let dropletConfig = responseData.droplet;
            let dropletId = dropletConfig.id;

            // Menunggu hingga VPS selesai dibuat
            reply(`Tunggu Sebentar...`);
            await new Promise(resolve => setTimeout(resolve, 60000));

            // Mengambil informasi lengkap tentang VPS
            let dropletResponse = await fetch(`https://api.digitalocean.com/v2/droplets/${dropletId}`, {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': "Bearer " + apido
              }
            });

            let dropletData = await dropletResponse.json();
            // Memeriksa apakah ada alamat IP VPS yang tersedia
            let ipVPS = dropletData.droplet.networks.v4 && dropletData.droplet.networks.v4.length > 0 ? dropletData.droplet.networks.v4[0].ip_address : "Tidak ada alamat IP yang tersedia!";

            let messageText = `VPS berhasil dibuat!\n\n`;

            messageText += `ID: ${dropletId}\n`;
            messageText += `IP VPS: ${ipVPS}\n`;
            messageText += `Password: ${password}\n`;

            await aspir.sendMessage(m.chat, {
              text: messageText
            });
          } else {
            return new Error(`Gagal membuat VPS: ${responseData.message}`);
          }
        } catch (err) {
          console.err(err);
          reply(`Terjadi kesalahan saat membuat VPS: ${err}`);
        }
      }
        break

      case 'vps8g4c': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let hostname = args[0];
        if (!hostname) return reply('Masukkan hostname VPS nya!');

        try {
          let dropletData = {
            name: hostname,
            region: 'sgp1',
            size: 's-4vcpu-8gb',
            image: 'ubuntu-20-04-x64',
            ssh_keys: null,
            backups: false,
            ipv6: true,
            user_data: null,
            private_networking: null,
            volumes: null,
            tags: ['T']
          };

          let password = generateRandomPassword();
          dropletData.user_data = `#cloud-config
password: ${password}
chpasswd: { expire: False }`;

          let response = await fetch('https://api.digitalocean.com/v2/droplets', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': "Bearer " + apido
            },
            body: JSON.stringify(dropletData)
          });

          let responseData = await response.json();

          if (response.ok) {
            let dropletConfig = responseData.droplet;
            let dropletId = dropletConfig.id;

            // Menunggu hingga VPS selesai dibuat
            reply(`Tunggu Sebentar...`);
            await new Promise(resolve => setTimeout(resolve, 60000));

            // Mengambil informasi lengkap tentang VPS
            let dropletResponse = await fetch(`https://api.digitalocean.com/v2/droplets/${dropletId}`, {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': "Bearer " + apido
              }
            });

            let dropletData = await dropletResponse.json();
            let ipVPS = dropletData.droplet.networks.v4 && dropletData.droplet.networks.v4.length > 0 ? dropletData.droplet.networks.v4[0].ip_address : "Tidak ada alamat IP yang tersedia!";

            let messageText = `VPS berhasil dibuat!\n\n`;
            messageText += `ID: ${dropletId}\n`;
            messageText += `IP VPS: ${ipVPS}\n`;
            messageText += `Password: ${password}\n`;

            await aspir.sendMessage(m.chat, {
              text: messageText
            });
          } else {
            return new Error(`Gagal membuat VPS: ${responseData.message}`);
          }
        } catch (err) {
          console.err(err);
          reply(`Terjadi kesalahan saat membuat VPS: ${err}`);
        }
      }
        break

      case 'turnon': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let dropletId = args[0];
        if (!dropletId) return reply('ID droplet belum diberikan!');
        async function turnOnDroplet() {
          try {
            const response = await axios.post(
              `https://api.digitalocean.com/v2/droplets/${dropletId}/actions`, {
              type: 'power_on',
            }, {
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${apido}`,
              },
            }
            );

            if (response.status === 201 && response.data.action && response.data.action.status === 'in-progress') {
              reply('VPS (droplet) sedang dihidupkan...');
            } else {
              reply('Gagal menghidupkan VPS (droplet).');
            }
          } catch (err) {
            reply('Terjadi kesalahan saat menghidupkan VPS (droplet):', err);
          }
        }
        turnOnDroplet();
      }
        break

      case 'turnoff': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let dropletId = args[0];
        if (!dropletId) return reply('ID droplet belum diberikan!');

        async function turnOffDroplet() {
          try {
            const response = await axios.post(
              `https://api.digitalocean.com/v2/droplets/${dropletId}/actions`, {
              type: 'power_off',
            }, {
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${apido}`,
              },
            }
            );

            if (response.status === 201 && response.data.action && response.data.action.status === 'in-progress') {
              reply('VPS (droplet) sedang dimatikan...');
            } else {
              reply('Gagal mematikan VPS (droplet).');
            }
          } catch (err) {
            reply('Terjadi kesalahan saat mematikan VPS (droplet):', err);
          }
        }
        turnOffDroplet();
      }
        break

      case 'restartvps': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let dropletId = args[0];
        if (!dropletId) return reply('ID droplet belum diberikan!');
        const restartVPS = async (dropletId) => {
          try {
            const apiUrl = `https://api.digitalocean.com/v2/droplets/${dropletId}/actions`;

            const response = await fetch(apiUrl, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apido}`
              },
              body: JSON.stringify({
                type: 'reboot'
              })
            });

            if (response.ok) {
              const data = await response.json();
              return data.action;
            } else {
              const errorData = await response.json();
              reply(`Gagal melakukan restart VPS: ${errorData.message}`);
            }
          } catch (err) {
            reply('Terjadi kesalahan saat melakukan restart VPS:', err);
          }
        };

        restartVPS(dropletId)
          .then((action) => {
            reply(`Aksi restart VPS berhasil dimulai. Status aksi: ${action.status}`);
          })
          .catch((err) => {
            reply(err);
          });
      }
        break

      case 'rebuild': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let dropletId = args[0];
        if (!dropletId) return reply('ID droplet belum diberikan!');
        let rebuildVPS = async () => {
          try {
            // Rebuild droplet menggunakan API DigitalOcean
            const response = await fetch(`https://api.digitalocean.com/v2/droplets/${dropletId}/actions`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apido}`
              },
              body: JSON.stringify({
                type: 'rebuild',
                image: 'ubuntu-20-04-x64' // Ganti dengan slug image yang ingin digunakan untuk rebuild (misal: 'ubuntu-18-04-x64')
              })
            });

            if (response.ok) {
              const data = await response.json();
              reply('Rebuild VPS berhasil dimulai. Status aksi:', data.action.status);
              const vpsInfo = await fetch(`https://api.digitalocean.com/v2/droplets/${dropletId}`, {
                method: 'GET',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${apido}`
                }
              });
              if (vpsInfo.ok) {
                const vpsData = await vpsInfo.json();
                const droplet = vpsData.droplet;
                const ipv4Addresses = droplet.networks.v4.filter(network => network.type === 'public');
                const ipAddress = ipv4Addresses.length > 0 ? ipv4Addresses[0].ip_address : 'Tidak ada IP!';

                const textvps = `*VPS BERHASIL DI REBUILD*
IP VPS: ${ipAddress}
SYSTEM IMAGE: ${droplet.image.slug}`;
                await sleep(60000)
                aspir.sendMessage(m.chat, {
                  text: textvps
                });
              } else {
                reply('Gagal mendapatkan informasi VPS setelah rebuild!');
              }
            } else {
              const errorData = await response.json();
              reply('Gagal melakukan rebuild VPS:', errorData.message);
            }
          } catch (err) {
            reply('Terjadi kesalahan saat melakukan rebuild VPS:', err);
          }
        };
        rebuildVPS();
      }
        break

      case 'sendvps': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!text) return m.reply(`Contoh: ${command} 628xxx,ip,ram,harga,password`)
        edit3("Mengirim pesanan...", "Proses hampir selesai", "Sukses mengirim pesanan!")
        var mon = args.join(' ')
        var m1 = mon.split(",")[0]
        var m2 = mon.split(",")[1]
        var m3 = mon.split(",")[2]
        var m4 = mon.split(",")[3]
        var m5 = mon.split(",")[4]
        let mq1 = m1 + '@s.whatsapp.net'
        let ownernya = owner + '@s.whatsapp.net'
        let me = m.sender
        let ments = [mq1, ownernya, me]
        aspir.sendMessage(mq1, {
          text: `*°•——————  ${storename}  ——————•°*

*📦 PESANAN MU DATANG 📦*
Harga: ${m4}
Username: Root
Password: ${m5}
Ram: ${m3}

*°•——————  TOS VPS  ——————•°*

- Jgn sampai kena ddos
- Cpu jgn sampai 120%+
- Panel sus no reff
Melanggar? garansi angus! `
        }, m)
      }
        break

      // === Push Menu

      case 'pushkontak': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!m.isGroup) return onlyGrup()
        if (!text) return m.reply(`Mana teksnya?`)
        let mem = await participants.filter(v => v.id.endsWith('.net')).map(v => v.id)
        let teksnye = `${q}`
        m.reply(`Mengirim pesan ke ${mem.length} orang, waktu selesai ${mem.length * 8} detik`)
        for (let geek of mem) {
          await sleep(5000) // Jedanya
          aspir.sendMessage(geek, {
            text: `${teksnye}`
          }, {
            quoted: m
          })
        }
        await loading()
        m.reply(`Sukses mengirim pesan Ke ${mem.length} orang`)
      }
        break

      case 'pushkontak2': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let idgc = text.split("|")[0]
        let pesan = text.split("|")[1]
        if (!idgc && !pesan) return m.reply(`Contoh: ${command} idgc|pesan`)
        let metaDATA = await aspir.groupMetadata(idgc).catch((e) => m.reply(e))
        let getDATA = await metaDATA.participants.filter(v => v.id.endsWith('.net')).map(v => v.id);
        let count = getDATA.length;
        let sentCount = 0;
        m.reply(`Sedang Push ID...\nMengirim pesan ke ${getDATA.length} orang, waktu selesai ${getDATA.length * 8} detik`)
        for (let i = 0; i < getDATA.length; i++) {
          setTimeout(function () {
            aspir.sendMessage(getDATA[i], {
              text: pesan
            });
            count--;
            sentCount++;
            if (count === 0) {
              m.reply(`Semua pesan telah dikirim!\nJumlah pesan terkirim: ${sentCount}`);
            }
          }, i * 7000); // Jedanya
        }
      }
        break

      case 'pushkontakid': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!isPc) return onlyPrivat()
        if (!text) return m.reply(`Contoh: ${command} idgroup|teks`)
        await loading()
        const groupMetadataa = !m.isGroup ? await aspir.groupMetadata(`${text.split("|")[0]}`).catch(e => { }) : ""
        const participants = !m.isGroup ? await groupMetadataa.participants : ""
        const lalu = await participants.filter(v => v.id.endsWith('.net')).map(v => v.id)
        global.tekspushkon = text.split("|")[1]
        if (isContacts) return
        for (let mem of lalu) {
          if (isContacts) return
          contacts.push(mem)
          fs.writeFileSync('./data/contacts.json', JSON.stringify(contacts))
          if (/image/.test(mime)) {
            media = await aspir.downloadAndSaveMediaMessage(quoted)
            memk = await uptotelegra(media)
            await aspir.sendMessage(mem, {
              image: {
                url: memk
              },
              caption: global.tekspushkon
            })
            await sleep(3000)
          } else {
            await aspir.sendMessage(mem, {
              text: global.tekspushkon
            })
            await sleep(3000)
          }
        }
        try {
          const uniqueContacts = [...new Set(contacts)];
          const vcardContent = uniqueContacts.map((contact, index) => {
            const vcard = [
              "BEGIN:VCARD",
              "VERSION:3.0",
              `FN:thomz[${createSerial(1)}] ${contact.split("@")[0]}`,
              `TEL;type=CELL;type=VOICE;waid=${contact.split("@")[0]}:+${contact.split("@")[0]}`,
              "END:VCARD",
              "",
            ].join("\n");
            return vcard;
          }).join("");
          fs.writeFileSync("./data/contacts.vcf", vcardContent, "utf8");
        } catch (err) {
          reply(util.format(err))
        } finally {
          await aspir.sendMessage(from, {
            document: fs.readFileSync("./data/contacts.vcf"),
            fileName: "contacts.vcf",
            caption: "Pencet file di atas lalu save",
            mimetype: "text/vcard",
          }, {
            quoted: m
          })
          contacts.splice(0, contacts.length)
          fs.writeFileSync("./data/contacts.json", JSON.stringify(contacts))
        }
      }
        break

      case 'pushkontakgc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!m.isGroup) return onlyGrup()
        if (!text) return m.reply(`Contoh: ${command} teks`)
        await loading()
        const groupMetadata = m.isGroup ? await aspir.groupMetadata(from).catch(e => { }) : ""
        const groupOwner = m.isGroup ? groupMetadata.owner : ""
        const participantts = m.isGroup ? await groupMetadata.participants : ""
        const halsss = await participantts.filter(v => v.id.endsWith('.net')).map(v => v.id)
        global.tekspushkonv2 = text
        if (isContacts) return
        for (let men of halsss) {
          contacts.push(men)
          fs.writeFileSync('./data/contacts.json', JSON.stringify(contacts))
          if (/image/.test(mime)) {
            media = await aspir.downloadAndSaveMediaMessage(quoted)
            mem = await uptotelegra(media)
            await aspir.sendMessage(men, {
              image: {
                url: mem
              },
              caption: global.tekspushkonv2
            })
            await sleep(3000)
          } else {
            await aspir.sendMessage(men, {
              text: global.tekspushkonv2
            })
            await sleep(3000)
          }
        }
        m.reply('File kontak sudah di kirim lewat chat pribadi!')
        try {
          const uniqueContacts = [...new Set(contacts)];
          const vcardContent = uniqueContacts.map((contact, index) => {
            const vcard = [
              "BEGIN:VCARD",
              "VERSION:3.0",
              `FN:thomz[${createSerial(1)}] ${contact.split("@")[0]}`,
              `TEL;type=CELL;type=VOICE;waid=${contact.split("@")[0]}:+${contact.split("@")[0]}`,
              "END:VCARD",
              "",
            ].join("\n");
            return vcard;
          }).join("");
          fs.writeFileSync("./data/contacts.vcf", vcardContent, "utf8");
        } catch (err) {
          m.reply(util.format(err))
        } finally {
          await aspir.sendMessage(m.sender, {
            document: fs.readFileSync("./data/contacts.vcf"),
            fileName: "contacts.vcf",
            caption: "Pencet file di atas lalu save",
            mimetype: "text/vcard",
          }, {
            quoted: m
          })
          contacts.splice(0, contacts.length)
          fs.writeFileSync("./data/contacts.json", JSON.stringify(contacts))
        }
      }
        break

      case 'pushkontakidjd': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!text) return m.reply(`Contoh: ${command} idgroup|jeda|Teks`)
        await loading()
        const groupMetadataa = !m.isGroup ? await aspir.groupMetadata(`${q.split("|")[0]}`).catch(e => { }) : ""
        const participantss = !m.isGroup ? await groupMetadataa.participants : ""
        const lalu = await participantss.filter(v => v.id.endsWith('.net')).map(v => v.id)
        global.tekspushkonv3 = q.split("|")[2]
        for (let mem of lalu) {
          if (/image/.test(mime)) {
            media = await aspir.downloadAndSaveMediaMessage(quoted)
            memk = await uptotelegra(media)
            await aspir.sendMessage(men, {
              image: {
                url: mem
              },
              caption: global.tekspushkonv3
            })
            await sleep(q.split("|")[1])
          } else {
            await aspir.sendMessage(mem, {
              text: global.tekspushkonv3
            })
            await sleep(q.split("|")[1])
          }
        }
        m.reply('Berhasil pushkontak!')
      }
        break

      case 'pushkontakgcjd': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!isGroup) return onlyGrup()
        if (!text) return m.reply(`Contoh: ${command} jeda|teks`)
        await loading()
        const halsss = await participants.filter(v => v.id.endsWith('.net')).map(v => v.id)
        global.tekspushkonv4 = text.split("|")[1]
        for (let men of halsss) {
          if (/image/.test(mime)) {
            media = await aspir.downloadAndSaveMediaMessage(quoted)
            mem = await uptotelegra(media)
            await aspir.sendMessage(men, {
              image: {
                url: mem
              },
              caption: global.tekspushkonv4
            })
            await sleep(text.split("|")[0])
          } else {
            await aspir.sendMessage(men, {
              text: tekspushkonv4
            })
            await sleep(text.split("|")[0])
          }
        }
        m.reply('Berhasil pushkontak!')
      }
        break

      case 'savecontact': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyGrup()
        if (!text) return m.reply(`Contoh: ${command} idgrup`)
        preact()
        const groupMetadataa = !isGroup ? await aspir.groupMetadata(`${text}`).catch(e => { }) : ""
        const participants = !isGroup ? await groupMetadataa.participants : ""
        const lalu = await participants.filter(v => v.id.endsWith('.net')).map(v => v.id)
        for (let mem of lalu) {
          if (isContacts) return
          contacts.push(mem)
          fs.writeFileSync('./data/contacts.json', JSON.stringify(contacts))
        }
        try {
          const uniqueContacts = [...new Set(contacts)];
          const vcardContent = uniqueContacts.map((contact, index) => {
            const vcard = [
              "BEGIN:VCARD",
              "VERSION:3.0",
              `FN:WA[${createSerial(2)}] ${contact.split("@")[0]}`,
              `TEL;type=CELL;type=VOICE;waid=${contact.split("@")[0]}:+${contact.split("@")[0]}`,
              "END:VCARD",
              "",
            ].join("\n");
            return vcard;
          }).join("");
          fs.writeFileSync("./data/contacts.vcf", vcardContent, "utf8");
        } catch (err) {
          m.reply(util.format(err))
        } finally {
          await aspir.sendMessage(from, {
            document: fs.readFileSync("./data/contacts.vcf"),
            fileName: "contacts.vcf",
            caption: "Sukses, tinggal save ya kak",
            mimetype: "text/vcard",
          }, {
            quoted: m
          })
          contacts.splice(0, contacts.length)
          fs.writeFileSync("./data/contacts.json", JSON.stringify(contacts))
        }
      }
        break

      case 'savecontact2': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!m.isGroup) return onlyGrup()
        preact()
        const groupmetadata = isGroup ? await aspir.groupMetadata(from).catch(e => { }) : ""
        const groupCreator = isGroup ? groupmetadata.Creator : ""
        const participantts = isGroup ? await groupmetadata.participants : ""
        const halsss = await participantts.filter(v => v.id.endsWith('.net')).map(v => v.id)
        for (let men of halsss) {
          if (isContacts) return
          contacts.push(men)
          fs.writeFileSync('./data/contacts.json', JSON.stringify(contacts))
        }
        m.reply("Sukses, file sudah dikirim lewat privat chat")
        try {
          const uniqueContacts = [...new Set(contacts)];
          const vcardContent = uniqueContacts.map((contact, index) => {
            const vcard = [
              "BEGIN:VCARD",
              "VERSION:3.0",
              `FN:${pushname}`,
              `TEL;type=CELL;type=VOICE;waid=${contact.split("@")[0]}:+${contact.split("@")[0]}`,
              "END:VCARD",
              "",
            ].join("\n");
            return vcard;
          }).join("");
          fs.writeFileSync("./data/contacts.vcf", vcardContent, "utf8");
        } catch (err) {
          m.reply(util.format(err))
        } finally {
          await aspir.sendMessage(senderr, {
            document: fs.readFileSync("./data/contacts.vcf"),
            fileName: "contacts.vcf",
            caption: "Sukses, tinggal save ya kak",
            mimetype: "text/vcard",
          }, {
            quoted: m
          })
          contacts.splice(0, contacts.length)
          fs.writeFileSync("./data/contacts.json", JSON.stringify(contacts))
        }
      }
        break

      case 'save': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let q = text.split('|');
        if (q.length < 2) return m.reply(`Contoh: ${command} nama|nomer`)
        let users = m.mentionedJid[1] ? m.mentionedJid[1] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net';
        let name = q[0];
        let phoneNumber = users.replace(/[^0-9]/g, '');
        if (phoneNumber.length === 11 && phoneNumber.startsWith('0')) {
          phoneNumber = '' + phoneNumber.substr(1);
        } else if (phoneNumber.length === 12 && phoneNumber.startsWith('00')) {
          phoneNumber = phoneNumber.substr(2);
        } else if (phoneNumber.length === 13 && phoneNumber.startsWith('+')) {
          phoneNumber = phoneNumber.substr(1);
        } else if (phoneNumber.length === 10) {
          phoneNumber = '' + phoneNumber;
        }
        phoneNumber = '' + phoneNumber;
        const uniqueContacts = [phoneNumber];
        let vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${name}\nTEL;type=CELL;type=VOICE;waid=${uniqueContacts}:+${uniqueContacts}\nEND:VCARD`
        await aspir.sendMessage(m.chat, {
          contacts: {
            displayName: name,
            contacts: [{
              vcard
            }]
          }
        }, {
          quoted: m
        })
        m.reply(`Berhasil save nomor kamu, Svb ${ownername}`)
      }
        break

      case 'cekidgc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let getGroups = await aspir.groupFetchAllParticipating()
        let groups = Object.entries(getGroups).slice(0).map((entry) => entry[1])
        let anu = groups.map((v) => v.id)
        let teks = `${monospace("LIST  GRUP")}\n\nTotal grup: ${anu.length} Grup\n\n`
        for (let x of anu) {
          let metadata2 = await aspir.groupMetadata(x)
          teks += `- Nama: ${metadata2.subject}\n- ID: ${metadata2.id}\n- Member: ${metadata2.participants.length}\n\n`
        }
        m.reply(teks)
      }
        break

      case 'listgc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let anu = await store.chats.all().filter(v => v.id.endsWith('@g.us')).map(v => v.id)
        let tekslistgc = `${monospace("LIST GRUP CHAT")}\n`
        tekslistgc += `Total: ${anu.length}\n\n`
        for (let e of anu) {
          let metadata = await aspir.groupMetadata(e)
          tekslistgc += `Nama: ${metadata.subject}\n`
          tekslistgc += `Owner: ${metadata.owner !== undefined ? '@' + metadata.owner.split`@`[0] : 'Tidak diketahui'}\n`
          tekslistgc += `ID: ${metadata.id}\n`
          tekslistgc += `Dibuat: ${moment(metadata.creation * 1000).tz('Asia/Jakarta').format('DD/MM/YYYY HH:mm:ss')}\n`
          tekslistgc += `Member: ${metadata.participants.length}\n\n\n`
        }
        m.reply(tekslistgc)
      }
        break

      // === Topup Menu

      case 'getprofil':
      case 'ceksaldoa': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            break;
          }
        }

        // Cek apakah pengirim adalah creator yang diizinkan
        if (!isCreator) return onlyCreator()

        let key = new URLSearchParams();
        key.append("api_key", apikeyAtlantic);

        fetch("https://atlantich2h.com/get_profile", {
          method: "POST",
          body: key,
          redirect: 'follow'
        })
          .then(response => response.json())
          .then(res => {
            if (!res.status) return m.reply('Silahkan sambungkan ip (' + res.message.replace(/[^0-9.]+/g, '') + ') tersebut ke provider');
            m.reply(`*ATLANTIC PEDIA PROFILE*\n*Name:* ${res.data.name}\n*Username:* ${res.data.username}\n*Email:* ${res.data.email}\n*Sisa Saldo:* Rp${toRupiah(res.data.balance)}`);
          });
      }
        break;

      case 'cekip': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isCreator) return onlyCreator()
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let key = new URLSearchParams()
        key.append("api_key", apikeyAtlantic)
        fetch("https://atlantich2h.com/get_profile", {
          method: "POST",
          body: key,
          redirect: 'follow'
        })
          .then(response => response.json())
          .then(res => {
            if (!res.status) return m.reply('Silahkan sambungkan ip (' + res.message.replace(/[^0-9.]+/g, '') + ') tersebut ke provider')
            m.reply('IP sudah tersambung ke server.')
          })
      }
        break

      case 'depo':
      case 'deposit':
      case 'isipoint': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }

        if (!isPc) return onlyPrivate();

        const { MongoClient } = require('mongodb');
        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase';
        const collectionName = 'userPoints';

        if (!args[0]) {
          return m.reply(`Contoh: ${prefix + command} 2000`);
        }

        let nominal = parseInt(args[0]);
        if (isNaN(nominal) || nominal < 2000) {
          return m.reply('Nominal minimal untuk deposit adalah Rp2.000');
        }

        const feePercentage = 2.2 / 100;
        const fee = Math.ceil(nominal * feePercentage);
        const totalAmount = nominal + fee;

        let key = new URLSearchParams();
        key.append("api_key", apikeyAtlantic);
        key.append("reff_id", `dep${Date.now()}`);
        key.append("nominal", totalAmount.toString());
        key.append("type", "ewallet");
        key.append("metode", "qris");

        try {
          const { data: res } = await axios.post("https://atlantich2h.com/deposit/create", key.toString(), {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
          });

          if (!res.status) return m.reply(`Gagal membuat deposit: ${res.message}`);

          const depositId = res.data.id;
          const qrString = res.data.qr_string;
          const qrImageBuffer = await QRCode.toBuffer(qrString);

          const depositInfo = `
*INFORMASI DEPOSIT:*
• ID Deposit: ${depositId}
• Nominal: Rp${toRupiah(nominal)}
• Fee: Rp${toRupiah(fee)}
• Total: Rp${toRupiah(totalAmount)}
• Status: ${res.data.status}
• Expired: ${res.data.expired_at}

*Scan QR untuk membayar.*
\n\n*Note:*
\n1. Jika ingin membatalkan, ketik *.dbatal* ${depositId}
\n2. Jika sudah bayar, ketik *.cairkan* ${depositId}
\n\n Copy Id Deposit di bawah ini:`;

          await aspir.sendMessage(m.chat, {
            image: qrImageBuffer,
            caption: depositInfo,
          }, { quoted: m });

          await aspir.sendMessage(m.chat, {
            text: `${depositId}`,
          }, { quoted: m });

          // Monitor pembayaran setiap 30 detik
          const interval = setInterval(async () => {
            let checkKey = new URLSearchParams();
            checkKey.append("api_key", apikeyAtlantic);
            checkKey.append("id", depositId);
            checkKey.append("action", "true");

            try {
              const { data: checkRes } = await axios.post("https://atlantich2h.com/deposit/instant", checkKey.toString(), {
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
              });

              if (checkRes.data.status === "success") {
                clearInterval(interval); // Hentikan pengecekan berkala

                let nominal = checkRes.data.nominal;
                let totalDiterima = checkRes.data.total_diterima;

                // Kirim pesan bahwa deposit berhasil
                m.reply(`*Deposit Berhasil 🎊*\n\n` +
                  `*ID Deposit:* ${checkRes.data.id}\n` +
                  `*Reff ID:* ${checkRes.data.reff_id}\n` +
                  `*Nominal:* Rp${toRupiah(nominal)}\n` +
                  `*Total Diterima:* Rp${toRupiah(totalDiterima)}\n` +
                  `*Status:* ${checkRes.data.status}\n` +
                  `*Created At:* ${checkRes.data.created_at}\n\n` +
                  `Saldo sebesar Rp${toRupiah(totalDiterima)} telah ditambahkan ke akun Anda.\n` +
                  `Ketik ${prefix}ceksaldo untuk melihat saldo Anda.`);

                // Tambahkan saldo ke MongoDB
                await client.connect();
                const db = client.db(dbName);
                const collection = db.collection(collectionName);

                const user = await collection.findOne({ number: m.sender.split('@')[0] });
                if (user) {
                  await collection.updateOne(
                    { number: m.sender.split('@')[0] },
                    { $inc: { balance: totalDiterima, points: 1 } }
                  );
                } else {
                  await collection.insertOne({
                    number: m.sender.split('@')[0],
                    name: m.senderName || 'Pengguna',
                    balance: totalDiterima,
                    points: 1
                  });
                }
              } else {
                console.log(`Transaksi belum berhasil: ${checkRes.data.status}`);
              }
            } catch (error) {
              console.error('Error saat memproses cek transaksi:', error);
              clearInterval(interval); // Hentikan pengecekan jika terjadi kesalahan
            }
          }, 30000); // Periksa setiap 30 detik
        } catch (error) {
          console.error('Error:', error);
          m.reply('Terjadi kesalahan saat memproses deposit.\nSilahkan hubungi owner untuk melakukan deposit manual.');
        } finally {
          // await client.close();
        }
      }
        break;

      case 'cekstatus': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isCreator) return onlyCreator()
        if (!isPc) return onlyPrivate();

        if (!args[0]) {
          return m.reply('Contoh : .cekstatus ID Depositnya');
        }

        let transactionId = args[0];

        let key = new URLSearchParams();
        key.append("api_key", apikeyAtlantic);
        key.append("id", transactionId);

        try {
          const { data: res } = await axios.post("https://atlantich2h.com/deposit/status", key.toString(), {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
          });

          if (!res.status) return m.reply(`Gagal cek status: ${res.message}`);

          let { id, reff_id, nominal, fee: originalFee, metode, status, created_at } = res.data;

          // Menghitung ulang fee sebagai persen
          let newFee = (nominal * 22) / 1000;

          // Menghitung ulang saldo yang diterima
          let get_balance = nominal - newFee;

          let msg = `*Status Deposit*\n\n*ID Deposit:* ${id}\n*Reff ID:* ${reff_id}\n*Nominal:* Rp${toRupiah(nominal)}\n*Fee:* Rp${toRupiah(newFee)}\n*Saldo Diterima:* Rp${toRupiah(get_balance)}\n*Metode Pembayaran:* ${metode}\n*Status:* ${status}\n*Waktu Pembuatan:* ${created_at}`;

          m.reply(msg);

        } catch (error) {
          console.error('Error:', error);
          m.reply('Terjadi kesalahan saat memeriksa status deposit');
        }
      }
        break;

      case 'dcacel':
      case 'dbatal': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }

        if (!isPc) return onlyPrivate();

        let depositId = args[0] // args[0] adalah ID deposit yang akan dibatalkan
        if (!depositId) {
          return m.reply('Mohon masukkan ID deposit yang ingin dibatalkan')
        }

        let key = new URLSearchParams()
        key.append("api_key", apikeyAtlantic)
        key.append("id", depositId)

        fetch("https://atlantich2h.com/deposit/cancel", {
          method: "POST",
          body: key,
          redirect: 'follow'
        })
          .then(response => response.json())
          .then(res => {
            if (!res.status) return m.reply(`Gagal membatalkan deposit: ${res.message}`)

            m.reply(`*Deposit Berhasil Dibatalkan*\n\n*ID Deposit:* ${res.data.id}\n*Status:* ${res.data.status}\n*Dibuat Pada:* ${res.data.created_at}`)
          })
          .catch(error => {
            console.error(error)
            m.reply('Terjadi kesalahan saat membatalkan deposit')
          })
      }
        break

      case 'cairkan': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivate();

        if (!args[0]) {
          return m.reply(`Contoh: ${prefix}cairkan IDDepositExample123`);
        }

        let depositId = args[0];

        let key = new URLSearchParams();
        key.append("api_key", apikeyAtlantic);
        key.append("id", depositId);
        key.append("action", "true");

        try {
          const { data: res } = await axios.post("https://atlantich2h.com/deposit/instant", key.toString(), {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
          });

          if (res.data.status !== "success") {
            return m.reply(`Deposit gagal diproses:\n\n*ID Deposit:* ${depositId}\n*Status:* ${res.data.status || 'Tidak diketahui'}\nSilakan coba lagi nanti.`);
          }

          let nominal = res.data.nominal;
          let penanganan = res.data.penanganan;
          let totalFee = res.data.total_fee;
          let totalDiterima = res.data.total_diterima;

          // Kirim pesan keberhasilan
          m.reply(`*Deposit Berhasil 🎊*\n\n` +
            `*ID Deposit:* ${res.data.id}\n` +
            `*Reff ID:* ${res.data.reff_id}\n` +
            `*Nominal:* Rp${toRupiah(nominal)}\n` +
            `*Penanganan:* Rp${toRupiah(penanganan)}\n` +
            `*Total Fee:* Rp${toRupiah(totalFee)}\n` +
            `*Total Diterima:* Rp${toRupiah(totalDiterima)}\n` +
            `*Status:* ${res.data.status}\n` +
            `*Created At:* ${res.data.created_at}\n\n` +
            `Saldo sebesar Rp${toRupiah(totalDiterima)} telah dikirimkan ke akun Anda.\n` +
            `Ketik *${prefix}saldo* untuk melihat saldo Anda.`);

          // Tambahkan data ke MongoDB
          const { MongoClient } = require('mongodb');
          const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
          const client = new MongoClient(uri);
          const dbName = 'myDatabase';
          const collectionName = 'userPoints';

          // Ambil nomor pengguna dari pengirim dan format
          const rawNumber = m.sender; // Contoh: 6285778216386@s.whatsapp.net
          const targetNumber = rawNumber.replace(/@.*$/, ''); // Hanya ambil nomor, buang "@s.whatsapp.net"

          // Ambil nama pengguna
          let name = m.pushName || targetNumber; // Gunakan nama dari metadata (pushName). Jika tidak ada, gunakan nomor.

          const pointsToAdd = totalDiterima; // Jumlah poin yang ditambahkan = total diterima

          try {
            await client.connect();
            const db = client.db(dbName);
            const collection = db.collection(collectionName);

            // Cek apakah pengguna sudah ada
            const user = await collection.findOne({ number: targetNumber });

            if (user) {
              // Jika pengguna ada, tambahkan balance
              await collection.updateOne(
                { number: targetNumber },
                { $inc: { balance: pointsToAdd } }
              );
            } else {
              // Jika pengguna belum ada, buat data baru
              await collection.insertOne({
                number: targetNumber,
                name: name, // Simpan nama atau nomor
                balance: pointsToAdd
              });
            }

            m.reply(`*POINT BERHASIL DITAMBAHKAN*\nNomor: ${targetNumber}\nNama: ${name}\nSaldo: Rp${toRupiah(pointsToAdd)}`);
          } catch (error) {
            console.error('Error saat menambahkan data ke database:', error);
            m.reply('Terjadi kesalahan saat menyimpan data ke database.');
          } finally {
            // await client.close();
          }
        } catch (error) {
          console.error('Error saat memproses pencairan deposit:', error);
          m.reply('Terjadi kesalahan saat memproses pencairan deposit.');
        }
      }
        break;

      case 'topup': {
        if (!isCreator) return onlyCreator()
        if (!q) {
          return reply(`Contoh: ${prefix}topup kodeproduk,no/id\n\nMisalnya: ${prefix}topup ML1000,123456781234`);
        }

        let [kodeProduk, userId] = q.split(",");
        if (!userId) return reply("Format salah. Gunakan format: kodeproduk,no/id.");

        // Ambil harga produk dari API Atlantic
        let productData;
        try {
          let response = await fetch("https://atlantich2h.com/layanan/price_list", {
            method: "POST",
            body: new URLSearchParams({ api_key: apikeyAtlantic, type: "prabayar" }),
          });
          let data = await response.json();
          productData = data.data.find(item => item.code === kodeProduk);
        } catch (error) {
          console.error("Error fetching product data:", error);
          return reply("Gagal mengambil harga produk.");
        }

        if (!productData) return reply(`Produk *${kodeProduk}* tidak ditemukan.`);

        // Ambil keuntungan dari database MongoDB
        const { MongoClient } = require("mongodb");
        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase';
        const collectionName = 'userPoints';

        // Mengambil keuntungan dari database
        let keuntungan = 0;
        try {
          await client.connect();
          const db = client.db(dbName);
          const settingsCollection = db.collection('settings');
          const profitSetting = await settingsCollection.findOne({ setting: 'profit' });
          keuntungan = profitSetting?.value || 20; // Default keuntungan 20% jika tidak ada data
        } catch (error) {
          console.error("Error fetching profit from database:", error);
          return reply("Gagal mengambil data keuntungan.");
        } finally {
          // await client.close();
        }

        let hargaAsli = parseInt(productData.price.replace(/[^0-9]/g, ""));
        let hargaTotal = hargaAsli + Math.ceil((keuntungan / 100) * hargaAsli);

        // Langsung proses top-up
        try {
          let params = new URLSearchParams();
          params.append("api_key", apikeyAtlantic);
          params.append("code", kodeProduk);
          params.append("reff_id", require("crypto").randomBytes(5).toString("hex").toUpperCase());
          params.append("target", userId);

          let topupResponse = await axios.post("https://atlantich2h.com/transaksi/create", params.toString(), {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
          });

          if (topupResponse.data.status) {
            // Mengurangi poin setelah berhasil
            await client.connect();
            const db = client.db(dbName);
            const collection = db.collection(collectionName);

            // Periksa saldo pengguna terlebih dahulu
            const user = await collection.findOne({ number: userId });
            if (!user) {
              return reply("Pengguna tidak ditemukan di database poin.");
            } else if (user.balance < hargaTotal) {
              return reply("Saldo poin tidak mencukupi untuk melakukan top-up.");
            } else {
              // Kurangi saldo poin pengguna
              await collection.updateOne(
                { number: userId },
                { $inc: { balance: -hargaTotal } }
              );
              reply(`*Top-up Berhasil!*\n\nProduk: ${topupResponse.data.data.layanan}\nID: ${userId}\nHarga: Rp${toRupiah(hargaTotal)}\nPoin dikurangi: Rp${toRupiah(hargaTotal)}\nSaldo tersisa: Rp${toRupiah(user.balance - hargaTotal)}`);
            }

            // Tambahkan keuntungan ke saldo owner
            const ownerNumber = global.ownerNumber.replace(/[^0-9]/g, '');
            const owner = await collection.findOne({ number: ownerNumber });

            if (owner) {
              await collection.updateOne(
                { number: ownerNumber },
                { $inc: { balance: keuntungan } }
              );
            } else {
              await collection.insertOne({
                number: ownerNumber,
                name: "Owner",
                balance: keuntungan,
              });
            }

          } else {
            reply("Top-up gagal, silahkan hubungi admin.");
          }
        } catch (error) {
          console.error("Top-up Error:", error);
          return reply("Gagal melakukan top-up, silakan coba lagi.");
        }
      }
        break;

      case 'danas': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isCreator) return onlyCreator()
        const { MongoClient } = require('mongodb');
        const fetch = require('node-fetch');
        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase';
        const settingsCollectionName = 'settings'; // Koleksi untuk menyimpan pengaturan seperti profit

        try {
          // Hubungkan ke MongoDB
          await client.connect();
          const db = client.db(dbName);
          const settingsCollection = db.collection(settingsCollectionName);

          // Ambil nilai profit dari database
          const profitSetting = await settingsCollection.findOne({ setting: "profit" });
          const profitPercentage = profitSetting?.value || 20; // Default profit 20% jika tidak ditemukan

          // Buat data untuk request ke API
          let key = new URLSearchParams();
          key.append('api_key', apikeyAtlantic);
          key.append('type', 'prabayar');

          // Fetch data dari API
          const response = await fetch('https://atlantich2h.com/layanan/price_list', {
            method: 'POST',
            body: key,
            redirect: 'follow',
          });
          const res = await response.json();

          if (!res || !res.status) {
            console.error('Error Response:', res);
            reply('Server maintenance atau data tidak valid.');
            return;
          }

          // Proses data harga
          let teks = `*LIST HARGA SALDO DANA*\n\nIngin melakukan topup? ketik *${prefix}topup*\n\n`;

          res.data.sort((a, b) => {
            const aPrice = Number(a.price.replace(/[^0-9.-]+/g, ""));
            const bPrice = Number(b.price.replace(/[^0-9.-]+/g, ""));
            return aPrice - bPrice;
          });

          for (let i of res.data) {
            if (i.provider === "DANA") {
              const basePrice = Number(i.price.replace(/[^0-9.-]+/g, ""));
              const profit = Math.ceil((profitPercentage / 100) * basePrice); // Hitung profit
              const finalPrice = basePrice + profit; // Harga akhir

              teks += `*Kode:* ${i.code}\n*Nama:* ${i.name}\n*Harga:* Rp${toRupiah(finalPrice)}\n*Status:* ${i.status === "available" ? "✅" : "❎"}\n\n`;
            }
          }

          reply(teks);
        } catch (error) {
          console.error('Error saat memproses permintaan:', error);
          reply('Terjadi kesalahan saat memproses data.');
        } finally {
          // Tutup koneksi ke MongoDB
          // await client.close();
        }
      }
        break;

      // === Donlod Menu

      case 'mfdl':
      case 'mediafire': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} linknya`)
          if (!text.includes('mediafire.com')) return m.reply('Harus berupa link mediafire!')
          await preact()
          let api = `https://api.vreden.my.id/api/mediafiredl?url=${text}`
          let res = await fetch(api)
          let data = await res.json()
          fileNama = decodeURIComponent(data.result[0].nama)
          var media = await getBuffer(data.result[0].link)
          if (data.result[0].mime.includes('mp4')) {
            aspir.sendMessage(m.chat, {
              document: media,
              fileName: fileNama,
              mimetype: 'video/mp4'
            }, {
              quoted: m
            })
          } else if (data.result[0].mime.includes('mp3')) {
            aspir.sendMessage(m.chat, {
              document: media,
              fileName: fileNama,
              mimetype: 'audio/mp3'
            }, {
              quoted: m
            })
          } else {
            aspir.sendMessage(m.chat, {
              document: media,
              fileName: fileNama,
              mimetype: 'application/' + data.result[0].mime
            }, {
              quoted: m
            })
          }
        } catch (err) {
          m.reply('Terjadi kesalahan: ' + err)
        }
      }
        break

      case 'tt':
      case 'ttdl':
      case 'tiktok': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          // Cek apakah pesan berasal dari grup yang diizinkan
          if (m.chat == allowedGroupId) {
            const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
            if (botNumber !== allowedBotNumber) {
              console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
              return; // Mengakhiri eksekusi jika tidak diizinkan
            }
          }

          if (!text) return m.reply(`Contoh: ${command} linknya`);
          if (!text.includes('tiktok.com')) return m.reply('Harus berupa link TikTok!');
          preact();

          // Fungsi untuk mengambil data dari API
          const fetchTikTokData = async (url) => {
            const res = await fetch(`${api.xterm.url}/api/downloader/tiktok?url=${url}&key=${api.xterm.key}`)
              .then(response => response.json())
              .catch(err => {
                console.error('Kesalahan API TikTok:', err);
                throw new Error('Gagal mengambil data dari API TikTok.');
              });
            return res;
          };

          // Panggil API
          const response = await fetchTikTokData(text);

          // Validasi respons API
          if (!response.status || !response.data) {
            return m.reply('Media tidak ditemukan atau terjadi kesalahan pada API.');
          }

          const media = response.data.media; // Array media dari respons
          let c = 0;

          for (const item of media) {
            if (item.description.toLowerCase().includes("mp4") || item.description.toLowerCase().includes("video")) {
              if (c === 0) {
                // Kirim video pertama
                await aspir.sendMessage(m.chat, {
                  video: { url: item.url },
                  caption: `© ${wm}`
                }, { quoted: m });
              } else {
                // Kirim video lain di private chat
                await aspir.sendMessage(m.sender, {
                  video: { url: item.url },
                });
              }
              c++;
              await sleep(2000); // Delay untuk menghindari spam
            } else if (item.description.toLowerCase().includes("mp3") || item.description.toLowerCase().includes("audio")) {
              // Kirim audio
              await aspir.sendMessage(m.chat, {
                audio: { url: item.url },
                mimetype: 'audio/mp4',
                ptt: false
              }, { quoted: m });
            }
          }
        } catch (err) {
          console.error('Kesalahan pada TikTok Handler:', err);
          m.reply('Terjadi kesalahan saat mengambil media dari TikTok.');
        }
      }
        break;

      case 'fb':
      case 'fbdl':
      case 'facebook': {
        try {
          if (!text) return m.reply(`Contoh: ${command} linknya`);
          if (!text.includes('facebook.com')) return m.reply('Harus berupa link Facebook!');

          await aspir.sendMessage(m.chat, { react: { text: "⏱️", key: m.key } });

          // Fungsi untuk mengambil data dari API
          const getFacebookVideo = async (url) => {
            try {
              let response = await fetch(`https://btch.us.kg/download/fbdl?url=${encodeURIComponent(url)}`);
              let data = await response.json();
              if (data.status && data.result && data.result.HD) {
                return data.result.HD; // Mengembalikan URL video HD
              } else {
                throw new Error('Media tidak ditemukan atau API tidak memberikan respons yang valid.');
              }
            } catch (err) {
              console.error('Kesalahan API Facebook:', err);
              throw new Error('Gagal mengambil data dari API Facebook.');
            }
          };

          // Mendapatkan URL video HD
          const videoUrl = await getFacebookVideo(text);

          // Mengirim video ke pengguna
          await aspir.sendMessage(m.chat, {
            video: { url: videoUrl },
            caption: `*FACEBOOK VIDEO DOWNLOAD*\n\nLink: ${text}\n\n_Silakan tonton videonya!_`
          }, { quoted: m });

        } catch (err) {
          console.error('Kesalahan pada handler Facebook:', err);
          m.reply('Terjadi kesalahan saat mengambil media. Coba lagi nanti.');
        }
      }
        break;

      case 'ig':
      case 'igdl':
      case 'instagram': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} https://www.instagram.com/reel/xyz/`);
          if (!text.includes('instagram.com')) return m.reply('Harus berupa link Instagram!');

          preact(); // Panggil pre-processing jika ada

          // Fungsi untuk mengambil data dari API
          const fetchInstagramData = async (url) => {
            const res = await fetch(`${api.xterm.url}/api/downloader/instagram?url=${url}&key=${api.xterm.key}`)
              .then(response => response.json())
              .catch(err => {
                console.error('Kesalahan API Instagram:', err);
                throw new Error('Gagal mengambil data dari API Instagram.');
              });
            return res;
          };

          // Panggil API
          const response = await fetchInstagramData(text);

          // Validasi respons API
          if (!response.status || !response.data) {
            return m.reply('Media tidak ditemukan atau terjadi kesalahan pada API.');
          }

          const data = response.data.content[0]; // Ambil konten pertama
          if (!data || !data.url) {
            return m.reply('URL media tidak ditemukan.');
          }

          // Kirim media berdasarkan jenisnya
          if (data.type === 'video') {
            await aspir.sendMessage(m.chat, {
              video: { url: data.url },
              caption: `📖 *Title*: ${response.data.title}\n❤️ *Likes*: ${response.data.likes}\n💬 *Comments*: ${response.data.comments}\n👤 *Account*: ${response.data.accountName}\n🔗 *Post*: ${response.data.postUrl}\n\n© Instagram Downloader`
            }, { quoted: m });
          } else if (data.type === 'image') {
            await aspir.sendMessage(m.chat, {
              image: { url: data.url },
              caption: `📖 *Title*: ${response.data.title}\n❤️ *Likes*: ${response.data.likes}\n💬 *Comments*: ${response.data.comments}\n👤 *Account*: ${response.data.accountName}\n🔗 *Post*: ${response.data.postUrl}\n\n© Instagram Downloader`
            }, { quoted: m });
          } else {
            m.reply('Jenis media tidak dikenali.');
          }
        } catch (err) {
          console.error('Kesalahan pada Instagram Handler:', err);
          m.reply('Terjadi kesalahan saat mengambil media dari Instagram.');
        }
      }
        break

      case 'twdl':
      case 'twitter': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} linknya`)
          await preact()
          let twitter = await twiterdl(text)
          aspir.sendMessage(m.chat, {
            video: {
              url: twitter.data.downloads[1].url
            },
            caption: `© ${wm}`
          }, {
            quoted: m
          })
        } catch (err) {
          m.reply(`Terjadi kesalahan`);
        }
      }
        break

      case 'ccdl':
      case 'capcut': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} linknya`)
          if (!text.includes('capcut.com') && !text.includes('capcut.net')) return m.reply('Harus berupa link capcut!')
          preact()
          let anu = await fetchJson(`https://api.vreden.my.id/api/capcutdl?url=${encodeURIComponent(text)}`)
          if (anu.result && anu.result.url) {
            return await aspir.sendMessage(m.chat, {
              video: {
                url: anu.result.url
              },
              caption: `© ${wm}`
            }, {
              quoted: m
            })
          } else {
            m.reply('Video tidak ditemukan')
          }
        } catch (err) {
          console.error('Kesalahan pada API:', err)
          try {
            let anu = await capcutdl(text)
            return await aspir.sendMessage(m.chat, {
              video: {
                url: `https://ssscap.net${anu.originalVideoUrl}`
              },
              caption: `© ${wm}`
            }, {
              quoted: m
            })
          } catch (err) {
            console.error('Kesalahan pada capcutdl:', err)
            m.reply('Terjadi kesalahan saat mengambil video')
          }
        }
      }
        break

      case 'spotify': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} linknya`)
        if (!text.includes('spotify.com', 'open.spotify')) return m.reply('Harus berupa link spotify!')
        try {
          preact()
          const spotify = await fetchJson(`https://api.vreden.my.id/api/spotify?url=${text}`)
          const details = `• *Judul:* ${spotify.result.title}\n• *Artis:* ${spotify.result.artists}\n• *Rilis:* ${spotify.result.releaseDate}`
          aspir.sendMessage(m.chat, {
            audio: {
              url: spotify.result.music
            },
            mimetype: 'audio/mpeg',
            caption: details,
            ptt: false
          }, {
            quoted: m
          })
        } catch (err) {
          m.reply('Terjadi kesalahan: ' + err)
        }
      }
        break

      case 'gddl':
      case 'gdrive': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} linknya`)
          preact()
          let hao = await fetchJson(`https://api.vreden.my.id/api/drive?url=${encodeURIComponent(text)}`)
          if (hao && hao.result && hao.result.downloadUrl) {
            let fileName = hao.result.fileName
            return await aspir.sendMessage(m.chat, {
              document: {
                url: hao.result.downloadUrl
              },
              mimetype: 'application/zip',
              fileName: fileName
            }, {
              quoted: m
            })
          } else {
            console.error('API gagal respon')
            m.reply('Tidak dapat menemukan file')
          }
        } catch (err) {
          console.error('Kesalahan pada API:', err)
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'tinyurl': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!q) return m.reply(`Contoh: ${command} linknya`);
        fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(q)}`)
          .then(response => response.text())
          .then(body => {
            m.reply(body);
          })
          .catch(err => {
            m.reply('Terjadi kesalahan');
          });

      }
        break

      case 'git':
      case 'gitclone': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!args[0]) return m.reply(`Contoh: ${command} linknya`)
          if (!isUrl(args[0]) && !args[0].includes('github.com')) return m.reply(`Harus berupa link github!`)
          let regex1 = /(?:https|git)(?::\/\/|@)github\.com[\/:]([^\/:]+)\/(.+)/i
          var [, user, repo] = args[0].match(regex1) || []
          repo = repo.replace(/.git$/, '')
          var url = `https://api.github.com/repos/${user}/${repo}/zipball`
          let filename = (await fetch(url, {
            method: 'HEAD'
          })).headers.get('content-disposition').match(/attachment; filename=(.*)/)[1]
          aspir.sendMessage(m.chat, {
            document: {
              url: url
            },
            fileName: filename + '.zip',
            mimetype: 'application/zip'
          }, {
            quoted: m
          })
        } catch (err) {
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'happymod': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} mobile legends`)
          await preact()
          let result = await happymod(text)
          let teks = result.map((v, i) => {
            return `
*${i + 1}.* ${v.name}
- Link: ${v.link}
`.trim()
          }).filter(v => v).join('\n\n\n')
          await m.reply(teks)
        } catch (err) {
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'xvideodl':
      case 'xvidl': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} linknya`)
        try {
          let res = await fetchJson(`https://api.agatz.xyz/api/xvideodown?url=${text}`)
          let ror = res.data
          let cpt = `*XVIDEO - DOWNLOAD*\n\nJudul: ${kapital(ror.title)}\nViews: ${ror.views}\nLike: ${ror.like_count}\nDislike: ${ror.dislike_count}`
          await aspir.sendMessage(m.chat, { video: { url: ror.url }, caption: cpt }, { quoted: m })
        } catch (err) {
          console.error(err)
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'xnxxdl':
      case 'xnxdl': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} linknya`)
        try {
          let res = await fetchJson(`https://api.agatz.xyz/api/xnxxdown?url=${text}`)
          let ror = res.data
          let cpt = `*XVIDEO - DOWNLOAD*\n\nJudul: ${kapital(ror.title)}\nDurasi: ${ror.duration}\nInfo: ${ror.info}`
          await aspir.sendMessage(m.chat, { video: { url: ror.files.low }, caption: cpt }, { quoted: m })
        } catch (err) {
          console.error(err)
          m.reply('Terjadi kesalahan')
        }
      }
        break

      // === Chatai Menu

      case 'ai':
      case 'chatgpt':
      case 'aspirai': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            m.reply('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            break;
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} hai aspir`)

          async function AI(content) {
            try {
              const response = await axios.post('https://luminai.my.id/', { content, cName: "S-AI", cID: "S-AIbAQ0HcC" });

              return response.data
            } catch (error) {
              console.error(error)
              throw error
            }
          }
          let sai = await AI(text)
          m.reply(sai.result)
        } catch (err) {
          console.error(err)
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'ai2':
      case 'chatgpt2':
      case 'aspirai2': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} hai aspir`);

          async function AI2(content) {
            try {
              const response = await axios.post('https://luminai.my.id/', { content });
              console.log(response.data);
              return response.data;
            } catch (error) {
              console.error(error);
              throw error;
            }
          }
          let result = await AI2(text)
          const gpt = result.result

          m.reply(gpt);
        } catch (err) {
          console.error(err);
          m.reply('Terjadi kesalahan');
        }
      }
        break

      case 'ai3':
      case 'tomas':
      case 'thomas': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} hai thomas`);

          const prompt = `Nama kamu Thomas dan diciptakan oleh Alstear, sifat kamu cuek dan dingin. Gunakan bahasa gua dan lu, jawab semua pertanyaan secara singkat.`;
          const requestData = { logic: prompt, text: text };

          // Jika ada gambar yang dikutip
          if (quoted && /image/.test(quoted.mimetype || quoted.msg.mimetype)) {
            requestData.imageBuffer = await quoted.download();
          }

          // Kirim permintaan ke API eksternal
          let response = await axios.post('https://luminai.my.id/', requestData);
          const gpt = response.data.result;

          // Kirim hasil dalam bentuk audio
          await aspir.sendMessage(m.chat, {
            audio: {
              url: `https://ai.xterm.codes/api/text2speech/elevenlabs?text=${encodeURIComponent(gpt)}&key=Fourstore&voice=thomas_shelby`
            },
            mimetype: 'audio/mpeg',
            ptt: true
          }, { quoted: m });
        } catch (err) {
          console.error(err);
          m.reply('Terjadi kesalahan');
        }
      }
        break;

      case 'ai4':
      case 'dam':
      case 'adam': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} hai adam`);

          const prompt = `Kamu adalah Adam, robot AI pintar yang dibuat oleh Alstear. Jawablah pertanyaan ini dengan ringkas dan baku.`;
          const requestData = { logic: prompt, text: text };

          if (quoted && /image/.test(quoted.mimetype || quoted.msg.mimetype)) {
            requestData.imageBuffer = await quoted.download();
          }

          let response = await axios.post('https://luminai.my.id/', requestData);
          const gpt = response.data.result;

          await aspir.sendMessage(m.chat, {
            audio: {
              url: `https://ai.xterm.codes/api/text2speech/elevenlabs?text=${encodeURIComponent(gpt)}&key=Fourstore&voice=adam`
            },
            mimetype: 'audio/mpeg',
            ptt: true
          }, { quoted: m });
        } catch (err) {
          console.error(err);
          m.reply('Terjadi kesalahan');
        }
      }
        break;

      case 'simi':
      case 'simisimi': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} hai simi`);
          const apiUrl = `https://api.vreden.my.id/api/simi?query=${encodeURIComponent(text)}&lang=id`;
          const gpt = `${apiUrl.result}`;

          m.reply(gpt);
        } catch (err) {
          console.error(err);
          m.reply('Terjadi kesalahan');
        }
      }
        break

      case 'luminai': {
        // Cek jika bot bukan dari nomor tertentu dan berada di grup tertentu
        if (m.isGroup && m.chat === "120363179758438812@g.us" && m.sender !== "6288210545011@s.whatsapp.net") {
          return console.log("Fitur ini tidak dapat digunakan di grup ini dengan bot ini.");
        }

        // Cek input teks
        if (!text) {
          return m.reply(`Contoh penggunaan: ${command} Hai LuminAI!`);
        }

        // Data permintaan ke API LuminAI
        const requestData = {
          content: text,
          user: m.sender
        };
        const quoted = m && (m.quoted || m);

        try {
          let response;

          // Jika pengguna mengutip gambar, tambahkan buffer gambar ke permintaan
          if (quoted && /image/.test(quoted.mimetype || quoted.msg.mimetype)) {
            requestData.imageBuffer = await quoted.download();
          }

          // Panggil API LuminAI
          const luminResponse = await axios.post('https://luminai.my.id/', requestData);
          const resultText = luminResponse.data.result;

          if (!resultText) {
            return m.reply('Gagal mendapatkan respons dari LuminAI.');
          }

          // Panggil API TTS TikTok untuk menghasilkan suara
          const ttsApiUrl = `https://itzpire.com/tools/tts-tiktok?text=${encodeURIComponent(resultText)}&id=br_001`;
          const ttsResponse = await axios.get(ttsApiUrl, { responseType: 'arraybuffer' });

          if (!ttsResponse || ttsResponse.status !== 200) {
            return m.reply('Gagal mendapatkan respons audio dari API TTS.');
          }

          // Simpan audio sementara ke file lokal
          const fs = require('fs');
          const util = require('util');
          const audioPath = './data/output.mp3';
          await util.promisify(fs.writeFile)(audioPath, ttsResponse.data);

          // Kirimkan file audio ke pengguna
          await aspir.sendMessage(m.chat, {
            audio: { url: audioPath },
            mimetype: "audio/mpeg",
            ptt: true
          }, { quoted: m });

          // Hapus file sementara setelah terkirim
          fs.unlinkSync(audioPath);

        } catch (err) {
          console.error('Terjadi kesalahan:', err);
          m.reply('Terjadi kesalahan, coba lagi nanti.');
        }
      }
        break;

      case 'gem': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }

        const Gemini = require('btch-gemini');
        const initialMessages = [
          {
            role: "system",
            content: `Hi! 😊 Saya adalah Aspira Zenith menggunakan model Meta LLaMA. Saya dibuat oleh seseorang bernama Alstear. 
            Saya adalah Aspira Zenith, asisten bot yang bisa menyimpan nama Anda sebagai "${m.pushName || "User"}", 
            berbicara dalam bahasa Indonesia, dan selalu berusaha membantu dengan cara yang ramah dan menyenangkan. Ayo ngobrol!`
          },
          { role: "user", content: text || "" } // Pastikan `text` tidak undefined
        ];

        try {
          // Jika ada media gambar yang dikutip
          if (mime && /image/.test(mime) && /image\/(jpe?g|png)/.test(mime)) {
            const media = await aspir.downloadAndSaveMediaMessage(quoted);

            try {
              let url = await uploadToPomf(media);
              const imageResponse = await Gemini.gemini_image(
                JSON.stringify(initialMessages), // Konversi menjadi string
                url
              );

              if (typeof imageResponse === 'object' && imageResponse.content) {
                // Balas hanya isi dari respons gambar
                m.reply(imageResponse.content);
                return; // Mengakhiri eksekusi setelah menangani gambar
              } else {
                m.reply('Tidak ada konten yang tersedia dari respons gambar.');
                return;
              }
            } catch (err) {
              try {
                let urll = await uploadToCdn(media);
                const imageResponse = await Gemini.gemini_image(
                  JSON.stringify(initialMessages),
                  urll
                );

                if (typeof imageResponse === 'object' && imageResponse.content) {
                  m.reply(imageResponse.content);
                  return; // Mengakhiri eksekusi setelah menangani gambar
                } else {
                  m.reply('Tidak ada konten yang tersedia dari respons gambar.');
                  return;
                }
              } catch (err) {
                m.reply(`Gagal mengunggah media: ${err.message}`);
                return; // Mengakhiri eksekusi jika ada kesalahan
              }
            } finally {
              try {
                await fs.unlinkSync(media); // Hapus file media setelah selesai
              } catch (err) {
                console.error('Gagal menghapus file:', err.message);
              }
            }
          }

          // Panggil API Chat jika tidak ada gambar
          const chatResponse = await Gemini.gemini_chat(JSON.stringify(initialMessages)); // Konversi ke string

          // Ambil hanya nilai dari content
          const chatContent = chatResponse?.content || 'Tidak ada konten yang tersedia';
          m.reply(chatContent);
        } catch (error) {
          console.error('Terjadi kesalahan:', error.message);
          m.reply('Terjadi kesalahan, coba lagi nanti.');
        }
      }
        break;

      case 'gpt':
      case 'gptpro': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} hai gpt`);
          const apiUrl = await fetchJson(`https://api.agatz.xyz/api/gptlogic?logic=Generate%20humanized%20chatgpt%20text%20in%20Indonesian,%20you%20are%20an%20AI%20assistant%20named%20GPT&p=${encodeURIComponent(text)}`)
          const gpt = apiUrl.data.result

          m.reply(`${gpt}`)
        } catch (err) {
          console.error(err);
          m.reply('Terjadi kesalahan');
        }
      }
        break

      case 'aspira': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!args[0]) return m.reply(`Contoh: ${command} on/off`)
        if (args[0] === 'on') {
          if (db.data.users[m.sender].aspir) return m.reply('Udah on sebelumnya')
          db.data.users[m.sender].aspir = true
          m.reply('Berhasil ke mode on!')
        } else if (args[0] === 'off') {
          if (!db.data.users[m.sender].aspir) return m.reply('Udah off sebelumnya')
          db.data.users[m.sender].aspir = false
          m.reply('Berhasil ke mode off!')
        }
      }
        break

      case 'bochi':
      case 'bocchi': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return reply(`Contoh: ${command} Hai, perkenalkan dirimu`)
        let kasuami = await fetchJson(`https://api.kyuurzy.site/api/ai/Bocchi?query=${text}`)
        aspir.sendMessage(m.chat, {
          text: `${kasuami.result}`
        }, {
          quoted: m
        })
      }
        break

      case 'lora': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPremium) return onlyPrem()
        let [text1, text2] = text.split("|")
        console.log({
          text1,
          text2
        })
        if (!text1 || !text2) {
          return m.reply(`*INI TUTORIAL NYA*\n\nPerhatikan petunjuk berikut ini!\n( StableDiffusion - Lora++ )\n\nContoh: ${command} <ID>|<prompt>\n\n ID adalah jumlah model yang tersedia dalam daftar\n\n*(ID) (NAME)*\n \n1. (Donghua#01)\n2. (YunXi - PerfectWorld)\n3. (Sea God (Tang San) - Douluo Dalu)\n4. (XiaoYiXian - Battle Through the Heavens)\n5. (God of Angels (Xian Renxue) - Douluo Dalu)\n6. (Sheng Cai'er - Throne of Seals)\n7. (HuTao - Genshin Impact)\n8. (TangWutong - Unrivaled Tang Sect)\n9. (CaiLin (Medusa) - Battle Through the Heavens)\n10. (Elaina - Majo No TabiTabi)\n11. (Jiang Nanan - The Unrivaled Tang Sect)\n12. (Cailin (Queen Medusa) - BTTH ( 4KUltraHD))\n13. (MaXiaoTao - The Unrivaled Tang Sect)\n14. (Yor Forger - Spy x Family)\n15. (Boboiboy Galaxy)\n16. (Hisoka morow)\n17. (Ling Luochen - Unrivaled Tang Sect)\n18. (Tang Wutong - Unrivaled Tang Sect)\n19. (Huo Yuhao - Unrivaled Tang Sect)`)
        }
        await preact()
        let imageUrl = `https://ai.xterm.codes/api/text2img/instant-lora?id=${encodeURIComponent(text1)}&prompt=${encodeURIComponent(text2)}&key=Fourstore`
        await aspir.sendMessage(m.chat, {
          image: {
            url: imageUrl
          }
        }, {
          quoted: m
        })
      }
        break

      case 'joko': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} hai bowo`)
        try {
          let pp = "Kamu berperan sebagai presiden Indonesia yang bernama Prabowo Subianto, sifat dan cara bicara kamu sama seperti diri nya."
          let response = await fetch(`https://api.agatz.xyz/api/gptlogic?logic=${encodeURIComponent(pp)}&p=${encodeURIComponent(text)}`)
          if (!response.ok) return m.reply('Gagal mendapatkan respons dari API.')
          let data = await response.json()
          if (data && data.data.result) {
            m.reply(data.data.result)
            aspir.sendMessage(m.chat, {
              audio: {
                url: `https://ai.xterm.codes/api/text2speech/elevenlabs?text=${data.data.result}&key=Fourstore&voice=jokowi`
              },
              mimetype: "audio/mpeg",
              ptt: true
            }, {
              quoted: m
            })
          }
        } catch (err) {
          m.reply('Terjadi kesalahan, coba lagi nanti.')
        }
      }
        break

      case 'pira': {
        const axios = require('axios'); // Pastikan axios diimpor

        // Membuat instance axios dengan konfigurasi yang diberikan
        const api = axios.create({
          baseURL: 'https://luminai.my.id',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'User-Agent': 'Axios-Instance/1.0',
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache',
            'X-Requested-With': 'XMLHttpRequest',
            'Accept-Encoding': 'gzip, deflate, br'
          }
        });

        // Pastikan pesan hanya berasal dari grup yang diizinkan
        if (m.chat === allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            break;
          }
        }

        if (!text) {
          return m.reply(`Contoh: ${command} hai caiaxeldrako`);
        }

        try {
          // Payload yang akan dikirim ke API
          const payload = {
            content: text, // Gunakan input dari pengguna
            cID: "caierisember", // ID agent
            cName: "caierisember" // Samakan dengan cID
          };

          // Kirim permintaan ke API menggunakan instance axios
          const response = await api.post('/', payload);

          if (!response.data || !response.data.result) {
            return m.reply('Gagal mendapatkan respons dari API.');
          }

          let result = response.data.result;

          // Kirim hasil respons ke chat
          m.reply(result);
        } catch (error) {
          const errorMessage = error.response
            ? error.response.data.message || 'Kesalahan respons dari server'
            : error.message;
          m.reply(`Terjadi kesalahan: ${errorMessage}`);
        }
      }
        break;

      case 'gptgo': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} teks`)
        let goo = await fetchJson(`https://api.agatz.xyz/api/megpt?message=${encodeURIComponent(text)}`)
        let jwb = goo.data
        m.reply(jwb)
      }
        break

      case 'blackbox': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply('Mau nanya apa?')
        async function vAI(content) {
          try {
            const response = await axios.post('https://luminai.my.id/', { content, cName: "aspir", cID: "aspir0Uf9A72" });

            return response.data
          } catch (error) {
            console.error(error)
            throw error
          }
        }
        let kon = await vAI(text)
        m.reply(kon.result)
      }
        break

      // === Search Menu

      case 'playstore':
      case 'pstore': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} whatsapp`)
        try {
          let loo = await fetchJson(`https://api.vreden.my.id/api/playstore?query=${encodeURIComponent(text)}`)
          let yoo = loo.result[0]
          let tekz = `••••>> *${yoo.nama.toUpperCase()}*`
          tekz += `\nDeveloper: ${yoo.developer}`
          tekz += `\nRating: ${yoo.rate2}`
          tekz += `\nLink: ${yoo.link}`
          tekz += `\nLink dev: ${yoo.link_dev}\n\n© ${wm}`
          await aspir.sendMessage(m.chat, { image: { url: yoo.img }, caption: tekz }, { quoted: m })
        } catch (err) {
          console.error(err)
          m.reply(err)
        }
      }
        break

      case 'google': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} aspir`)
        const apiKey = 'AIzaSyAajE2Y-Kgl8bjPyFvHQ-PgRUSMWgBEsSk'
        const cx = 'e5c2be9c3f94c4bbb'
        const query = encodeURIComponent(text)
        const url = `https://www.googleapis.com/customsearch/v1?q=${query}&key=${apiKey}&cx=${cx}`
        fetch(url).then(response => response.json()).then(data => {
          if (data.items && data.items.length > 0) {
            let teks = `Hasil pencarian Google: ${kapital(text)}\n\n`
            data.items.forEach(item => {
              teks += `• Judul: ${item.title}\n`
              teks += `• Deskripsi: ${item.snippet}\n`
              teks += `• Link: ${item.link}\n\n`
            })
            m.reply(teks)
          } else {
            m.reply('Tidak ada hasil yang ditemukan')
          }
        }).catch(err => {
          m.reply('Terjadi kesalahan')
        })
      }
        break

      case 'gimage': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} aspir`)
        preact()

        try {
          const pp = await fetchJson(`https://api.agatz.xyz/api/gimage?message=${encodeURIComponent(text)}`)
          aspir.sendMessage(m.chat, {
            image: {
              url: pp.data[0].url
            },
            caption: `© ${wm}\n\nLink: ${pp.data[0].url}`
          }, {
            quoted: m
          })
        } catch (err) {
          try {
            const apiKey = '45573590-441d776ae672c55f87af2ebb1'
            const url = `https://pixabay.com/api/?key=${apiKey}&q=${encodeURIComponent(text)}&image_type=photo&per_page=5`

            let response = await axios.get(url);
            let images = response.data.hits;

            if (!images || images.length === 0) {
              return m.reply('Gambar tidak ditemukan di kedua sumber.');
            }

            let result1 = images[Math.floor(Math.random() * images.length)];
            let result2 = images[Math.floor(Math.random() * images.length)];

            aspir.sendMessage(m.chat, {
              image: {
                url: result1.webformatURL
              },
              caption: `© ${wm}\n\nLink: ${result1.largeImageURL}`
            }, {
              quoted: m
            });

            aspir.sendMessage(m.chat, {
              image: {
                url: result2.webformatURL
              },
              caption: `© ${wm}\n\nLink: ${result2.largeImageURL}`
            }, {
              quoted: m
            });

          } catch (err) {
            m.reply(`Terjadi kesalahan: ${err.toString()}`);
          }
        }
      }
        break

      case 'yts':
      case 'ytsearch': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} aku yang tersakiti`)
        try {
          preact()
          let searchResults = await search(text)
          let videos = searchResults.all
          let teks = `*YOUTUBE - SEARCH*\n\nHasil dari: ` + `${kapital(text)}` + `\n\n`
          for (let i of videos) {
            teks += `Judul: ${i.title}\nChannel: ${i.author.name}\nDurasi: ${i.timestamp}\nViews: ${toRupiah(i.views)}\nDiupload: ${i.ago}\nLink: ${i.url}\n\n`
          }
          aspir.sendMessage(m.chat, {
            image: {
              url: videos[0].thumbnail
            },
            caption: teks
          }, {
            quoted: m
          })
        } catch (err) {
          m.reply(`Terjadi kesalahan: ${err}`)
        }
      }
        break

      case 'play': {
        // Impor Ytdl di dalam case play
        const { Ytdl } = require('./lib/general/scrape');

        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            break;
          }
        }

        if (!text) return m.reply('Masukkan Judul Contoh\nContoh La Vagualette!');

        await reply("Mohon Tunggu Sebentar...");

        try {
          // URL API untuk pencarian lagu
          const searchApiUrl = `https://api.agatz.xyz/api/ytsearch?message=${encodeURIComponent(text)}`;
          const searchData = (await axios.get(searchApiUrl)).data;

          // Pilih hasil pertama dari data pencarian
          const data = searchData.data[0];
          if (!data) return reply("Lagu tidak ditemukan.");

          // Teks yang akan dikirimkan
          const tekswait = `_###_ YOUTUBE PLAYER ###

- Judul: ${data.title}
- Artis: ${data.author.name}
- URL: ${data.url}`;

          // Mengirim pesan informasi lagu
          await aspir.sendMessage(m.chat, {
            text: `${tekswait}`,
            contextInfo: {
              mentionedJid: [m.sender],
              externalAdReply: {
                showAdAttribution: true,
                title: `${data.title}`,
                body: "YOUTUBE SEARCH & DOWNLOAD",
                thumbnailUrl: data.thumbnail,
                mediaType: 1,
                renderLargerThumbnail: true
              }
            }
          }, { quoted: m });

          // Fungsi untuk mengunduh audio dengan Ytdl
          const downloadMp3 = async (link) => {
            try {
              let p = await Ytdl(link, 4, 1); // Gunakan Ytdl untuk mendapatkan URL audio
              await aspir.sendMessage(m.chat, {
                audio: { url: p.link },
                mimetype: 'audio/mpeg'
              }, { quoted: m });
            } catch (err) {
              console.error(err);
              m.reply("Gagal mengunduh file audio.");
            }
          };

          // Memanggil fungsi downloadMp3 dengan URL lagu
          await downloadMp3(data.url);

        } catch (error) {
          console.error(error);
          m.reply("Terjadi kesalahan saat mengambil file audio.");
        }
      }
        break;

      case 'ytmp4': {
        // Impor Ytdl di dalam case
        const { Ytdl } = require('./lib/general/scrape');

        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            break;
          }
        }

        if (!text) return m.reply(`Contoh: ${prefix + command} linknya`);
        if (!text.match(/youtu\.?be/)) return m.reply('Harus berupa link YouTube!');

        await aspir.sendMessage(m.chat, { react: { text: "⏱️", key: m.key } });

        try {
          // Fungsi untuk mengunduh video dengan Ytdl
          const downloadMp4 = async (link) => {
            try {
              let p = await Ytdl(link, 4, 0); // Menggunakan Ytdl untuk mendapatkan URL video
              return p.link; // Mengembalikan URL video
            } catch (err) {
              console.error(err);
              throw new Error("Gagal mendapatkan URL video.");
            }
          };

          // Mendapatkan link video
          const videoUrl = await downloadMp4(text);

          // Mengirim file video dalam format MP4
          await aspir.sendMessage(m.chat, {
            video: { url: videoUrl },
            caption: `*YOUTUBE MP4 DOWNLOAD*\n\nLink: ${text}\n\n_Silakan tonton videonya!_`
          }, { quoted: m });
        } catch (error) {
          console.error(error); // Logging error untuk diagnosis
          m.reply("Terjadi kesalahan saat mengunduh video. Coba lagi nanti.");
        }
      }
        break;

      case 'ytaudio':
      case 'ytmp3': {
        // Impor Ytdl di dalam case
        const { Ytdl } = require('./lib/general/scrape');

        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            break;
          }
        }

        if (!text) return m.reply(`Contoh: ${prefix + command} linknya`);
        if (!text.match(/youtu\.?be/)) return m.reply('Harus berupa link YouTube!');

        await aspir.sendMessage(m.chat, { react: { text: "⏱️", key: m.key } });

        try {
          // Fungsi untuk mengunduh audio dengan Ytdl
          const downloadMp3 = async (link) => {
            try {
              let p = await Ytdl(link, 4, 1); // Gunakan Ytdl untuk mendapatkan URL audio
              return p.link; // Mengembalikan link audio
            } catch (err) {
              console.error(err);
              throw new Error("Gagal mendapatkan URL audio.");
            }
          };

          // Mendapatkan link audio
          const audioUrl = await downloadMp3(text);

          // Mengirim file audio dalam format MP3
          await aspir.sendMessage(m.chat, {
            audio: { url: audioUrl },
            mimetype: 'audio/mpeg'
          }, { quoted: m });
        } catch (error) {
          console.error(error); // Logging untuk diagnosis error
          m.reply("Terjadi kesalahan saat mengunduh audio. Coba lagi nanti.");
        }
      }
        break;

      case 'ttsearch':
      case 'tiktoksearch': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} christy jkt48`)
          await preact()
          let serach = await tiktokSearchVideo(text)
          let teks = '*TIKTOK - SEARCH*\n\n'
          let no = 1
          for (let i of serach.videos) {
            let sut = await JSON.stringify(i.author)
            teks += `• No Urutan: ${no++}\n• Capt: ${i.title}\n• Username: ${i.author.unique_id}\n• Nickname: ${i.author.nickname}\n• Durasi: ${toRupiah(i.duration)} detik\n• Like: ${toRupiah(i.digg_count)}\n• Komentar: ${toRupiah(i.comment_count)}\n• Share: ${toRupiah(i.share_count)}\n• Url: https://www.tiktok.com/@${i.author.unique_id}/video/${i.video_id}\n\n\n`
          }
          aspir.sendMessage(m.chat, {
            video: {
              url: `https://tikwm.com${serach.videos[0].play}`
            },
            caption: teks
          }, {
            quoted: m
          })
        } catch (err) {
          m.reply(`Terjadi kesalahan`);
        }
      }
        break

      case 'ttget': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} 1`)
          if (!m.quoted) return m.reply('Reply pesan ttsearch bot!')
          let urls = quoted.text.match(new RegExp(/(http(?:s)?:\/\/)?(?:www\.)?(?:tiktok\.com\/@[^\/]+\/video\/(\d+))|(http(?:s)?:\/\/)?vm\.tiktok\.com\/([^\s&]+)|(http(?:s)?:\/\/)?vt\.tiktok\.com\/([^\s&]+)/, 'gi'))
          if (!urls) return m.reply(`Mungkin pesan yang kamu reply tidak mengandung hasil ttsearch`)
          await preact()
          let anu = await fetchJson(`https://api.vreden.my.id/api/tiktok?url=${urls[text - 1]}`)
          let c = 0
          for (let imgs of anu.result.data) {
            if (imgs.type == "nowatermark") {
              aspir.sendMessage(m.chat, {
                video: {
                  url: imgs.url
                },
                caption: `© ${wm}`
              }, {
                quoted: m
              })
            } else if (imgs.type == "photo") {
              if (c == 0) await aspir.sendMessage(m.chat, {
                image: {
                  url: imgs.url
                },
                caption: `© ${wm}\n\n${m.isGroup ? 'Sisa foto dikirim di privat chat' : ""}`
              }, {
                quoted: m
              })
              else await aspir.sendMessage(m.sender, {
                image: {
                  url: imgs.url
                }
              }, {
                quoted: m
              })
              c += 1
              await sleep(2000)
            }
          }
        } catch (err) {
          try {
            const data = await tiktokdl(urls[text - 1])
            console.log(data)
            aspir.sendMessage(m.chat, {
              video: {
                url: data.video
              },
              caption: `© ${wm}`
            }, {
              quoted: m
            })
          } catch (err) {
            m.reply('Terjadi kesalahan')
          }
        }
      }
        break

      case 'spotifys':
      case 'spotifysearch': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} aku yang tersakiti`)
        let results = await searchSpotifyTracks(text);
        if (!results || results.length === 0) return m.reply('Lagu tidak ditemukan.')
        let firstResult = results[0];
        let spotifyAPI = await fetchJson(`https://api.vreden.my.id/api/spotify?url=${firstResult.external_urls.spotify}`)
        await preact()
        let teks = `*SPOTIFY - SEARCH*\n\n`
        for (let track of results) {
          teks += `*• Title:* ${track.name}\n`
          teks += `*• Artist:* ${track.artists.map(artist => artist.name).join(', ')}\n`
          teks += `*• Link:* ${track.external_urls.spotify}\n\n`
        }
        aspir.sendMessage(m.chat, {
          image: {
            url: spotifyAPI.result.cover
          },
          caption: teks
        }, {
          quoted: m
        })
      }
        break

      case 'pinterest':
      case 'pin': {
        const { generateWAMessageContent } = require('@whiskeysockets/baileys');
        if (!text) return m.reply(`*Contoh :* ${prefix + command} Freya JKT48`);

        await aspir.sendMessage(m.chat, { react: { text: "⏱️", key: m.key } });

        async function createImage(url) {
          const { imageMessage } = await generateWAMessageContent({ image: { url } }, { upload: aspir.waUploadToServer });
          return imageMessage;
        }

        function shuffleArray(array) {
          for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
          }
        }

        let push = [];
        try {
          let { data } = await axios.get(`https://www.pinterest.com/resource/BaseSearchResource/get/?source_url=%2Fsearch%2Fpins%2F%3Fq%3D${text}&data=%7B%22options%22%3A%7B%22isPrefetch%22%3Afalse%2C%22query%22%3A%22${text}%22%2C%22scope%22%3A%22pins%22%2C%22no_fetch_context_on_resource%22%3Afalse%7D%2C%22context%22%3A%7B%7D%7D&_=1619980301559`);

          let res = data.resource_response.data.results.map(v => v.images.orig.url);
          shuffleArray(res);
          let ult = res.splice(0, 5);

          for (let i = 0; i < ult.length; i++) {
            push.push({
              body: proto.Message.InteractiveMessage.Body.fromObject({ text: `Image ke - ${i + 1}` }),
              footer: proto.Message.InteractiveMessage.Footer.fromObject({ text: global.wm }),
              header: proto.Message.InteractiveMessage.Header.fromObject({
                title: 'Hasil.',
                hasMediaAttachment: true,
                imageMessage: await createImage(ult[i])
              }),
              nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.fromObject({
                buttons: [{
                  name: "single_select",
                  buttonParamsJson: JSON.stringify({
                    title: "MENU",
                    sections: [{
                      title: `List Yang Sering Dipakai`,
                      highlight_label: `Populer`,
                      rows: [
                        { title: "TIKTOK VIDEO", description: "Download Video Type", id: `${prefix}tt-video ${q}` },
                        { title: "TIKTOK AUDIO", description: "Download Audio Type", id: `${prefix}tt-audio ${q}` },
                        { title: "TIKTOK SLIDE", description: "Download Slide Type", id: `${prefix}ttslide ${q}` }
                      ]
                    }]
                  })
                }]
              })
            });
          }

          const bot = generateWAMessageFromContent(m.chat, {
            viewOnceMessage: {
              message: {
                messageContextInfo: { deviceListMetadata: {}, deviceListMetadataVersion: 2 },
                interactiveMessage: proto.Message.InteractiveMessage.fromObject({
                  body: proto.Message.InteractiveMessage.Body.create({ text: ('SUCCESS') }),
                  footer: proto.Message.InteractiveMessage.Footer.create({ text: global.botname }),
                  header: proto.Message.InteractiveMessage.Header.create({ hasMediaAttachment: false }),
                  carouselMessage: proto.Message.InteractiveMessage.CarouselMessage.fromObject({ cards: push })
                })
              }
            }
          }, {});

          await aspir.relayMessage(m.chat, bot.message, { messageId: bot.key.id });

        } catch (error) {
          console.error('Error fetching Pinterest data:', error);
          m.reply('There was an error fetching data from Pinterest.');
        }
      }
        break;

      case 'news': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} teknologi`);

        aspir.sendMessage(m.chat, {
          react: {
            text: `📰`,
            key: m.key
          }
        });

        try {
          let anu = await fetchJson(`https://newsapi.org/v2/everything?q=${encodeURIComponent(text)}&apiKey=3cda4de297d2474ba036b3529265ca49`);
          let articles = anu.articles;
          if (!articles.length) return m.reply('Tidak ada berita yang ditemukan.');

          let result = articles[Math.floor(Math.random() * articles.length)];
          let newsContent = `*${result.title}*\n\n${result.description}\n\n[Read more](${result.url})`;

          aspir.sendMessage(m.chat, {
            text: newsContent
          }, {
            quoted: m
          });
        } catch (err) {
          m.reply('Terjadi kesalahan saat mencari berita.');
        }
      }
        break

      case 'wiki': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} JavaScript`);

        aspir.sendMessage(m.chat, {
          react: {
            text: `📚`,
            key: m.key
          }
        });

        try {
          let anu = await fetchJson(`https://en.wikipedia.org/w/api.php?action=query&format=json&titles=${encodeURIComponent(text)}&prop=extracts&exintro&explaintext`);
          let page = Object.values(anu.query.pages)[0];
          if (!page.extract) return m.reply('Artikel tidak ditemukan.');

          let wikiContent = `*${page.title}*\n\n${page.extract}`;

          aspir.sendMessage(m.chat, {
            text: wikiContent
          }, {
            quoted: m
          });
        } catch (err) {
          m.reply('Terjadi kesalahan saat mencari artikel Wikipedia.');
        }
      }
        break

      case 'npms':
      case 'npmsearch': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh ${command} nama package`)
        let res = await fetch(`http://registry.npmjs.com/-/v1/search?text=${text}`)
        let { objects } = await res.json()
        if (!objects.length) return m.reply('Tidak ditemukan')
        let txt = objects.map(({ package: pkg }) => {
          return `*${pkg.name}* (v${pkg.version})\n_${pkg.links.npm}_\n_${pkg.description}_`
        }).join`\n\n`
        m.reply(txt)
      }
        break

      case 'lirik':
      case 'liriklagu': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} laskar pelangi`)
        try {
          let sik = await fetchJson(`https://btch.us.kg/lirik?text=${encodeURIComponent(text)}`)
          let cak = sik.result
          let teks = `••••>>   *${cak.title.toUpperCase()}\n\n*Artis:* ${cak.artist}\n*Rilis:* ${cak.releasedAt}\n*Penonton:* ${toRupiah(cak.stats.pageviews)}\n\n••••>>   *LIRIK*   <<••••\n\n${cak.lyrics}\n\n© *${cak.artist}*`
          await aspir.sendMessage(m.chat, { image: { url: `${cak.thumbnail}` }, caption: teks }, { quoted: m })
        } catch (err) {
          m.reply('Terjadi kesalahan: ' + err)
        }
      }
        break

      case 'kodepos': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply('Mau kota mana?')
        try {
          let jr = await fetchJson(`https://itzpire.com/search/kodepos?query=${encodeURIComponent(text)}`)
          let jo = jr.data
          let txt = `Hasil searching ${kapital(text)}:\n\n`

          jo.forEach(item => {
            txt += `Kode Pos: ${item.code}\n`
            txt += `Desa/Kelurahan: ${item.village}\n`
            txt += `Kecamatan: ${item.district}\n`
            txt += `Kabupaten/Kota: ${item.regency}\n`
            txt += `Provinsi: ${item.province}\n`
            txt += `Koordinat: ${item.latitude}, ${item.longitude}\n`
            txt += `Elevasi: ${item.elevation} m\n`
            txt += `Zona Waktu: ${item.timezone}\n\n`
          })

          m.reply(txt)
        } catch (err) {
          console.error(err)
          m.reply('Ada kesalahan saat mengambil data')
        }
      }
        break

      case 'xvideos':
      case 'xvidsearch': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} pink pussy`)
        try {
          preact()
          let searchResults = await fetchJson(`https://api.agatz.xyz/api/xvideo?message=${text}`)
          let videos = searchResults.data
          let teks = `*XVIDEO - SEARCH*\n\nHasil dari: ` + `${kapital(text)}` + `\n\n`
          for (let i of videos) {
            teks += `Judul: ${kapital(i.title)}\nDurasi: ${i.duration}\nLink: ${i.url}\n\n`
          }
          aspir.sendMessage(m.chat, {
            image: {
              url: videos[0].thumb
            },
            caption: teks
          }, {
            quoted: m
          })
        } catch (err) {
          m.reply(`Terjadi kesalahan: ${err}`)
        }
      }
        break

      case 'xnxxs':
      case 'xnxxsearch': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} pink pussy`)
        try {
          preact()
          let searchResults = await fetchJson(`https://api.agatz.xyz/api/xnxx?message=${text}`)
          let videos = searchResults.data.result
          let teks = `*XVIDEO - SEARCH*\n\nHasil dari: ` + `${kapital(text)}` + `\n\n`
          for (let i of videos) {
            teks += `Judul: ${kapital(i.title)}\nInfo: ${i.info}\nLink: ${i.link}\n\n`
          }
          await aspir.sendMessage(m.chat, { text: teks }, { quoted: m })
        } catch (err) {
          m.reply(`Terjadi kesalahan: ${err}`)
        }
      }
        break

      case 'recipe':
      case 'resep': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} pizza`)

        const url = `https://btch.us.kg/cariresep?query=${text}`
        const result = await fetchJson(url)

        if (!result.hasil || !result.hasil.data || result.hasil.data.length === 0) {
          return m.reply('Gagal mengambil data')
        }

        let message = `*LIST RESEP ${text.toUpperCase()}:*\n\n`
        result.hasil.data.forEach((item, index) => {
          message += `${index + 1}. *${item.judul}*\n${item.link}\n\n`
        })

        m.reply(message.trim())
      }
        break

      case 'bacaresep':
      case 'baca-resep': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} linknya`)

        const url = `https://btch.us.kg/bacaresep?link=${encodeURIComponent(text)}`
        const result = await fetchJson(url)

        if (!result.hasil || !result.hasil.data) {
          return m.reply('Gagal mengambil data')
        }

        const { judul, waktu_masak, hasil, tingkat_kesulitan, thumb, bahan, langkah_langkah } = result.hasil.data

        let message = `🍽️ *••> ${judul.toUpperCase()}*\n\n`
        message += `*• Waktu Masak*: ${waktu_masak}\n`
        message += `*• Hasil:* ${hasil}\n`
        message += `*• Tingkat Kesulitan:* ${tingkat_kesulitan}\n\n`
        message += `*• Bahan:*\n${bahan}\n`
        message += `*• Langkah-Langkah:*\n${langkah_langkah}`

        aspir.sendMessage(m.chat, { image: { url: thumb }, caption: message })
      }
        break

      case 'weather':
      case 'weatherinfo':
      case 'cuaca':
      case 'infocuaca': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} Jakarta`)

        const url = `https://btch.us.kg/weather?text=${encodeURIComponent(text)}`
        const result = await fetchJson(url)

        if (!result.status || !result.result) {
          return m.reply('Gagal mengambil data')
        }

        const { location, country, weather, currentTemp, maxTemp, minTemp, humidity, windSpeed } = result.result

        let message = `🌤️ *••> INFO  CUACA*\n\n`
        message += `*• Lokasi:* ${location}, ${country}\n`
        message += `*• Cuaca:* ${weather}\n`
        message += `*• Suhu:* ${currentTemp}\n`
        message += `*• Max Suhu:* ${maxTemp}\n`
        message += `*• Min Suhu:* ${minTemp}\n`
        message += `*• Kelembapan:* ${humidity}\n`
        message += `*• Kecepatan Angin:* ${windSpeed}`

        m.reply(message)
      }
        break

      case 'calender':
      case 'kalender': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const [bulan, tahun] = text.split(' ')
        if (!bulan || !tahun) return m.reply('Masukkan bulan dan tahun dengan: <bulan> <tahun>')
        if (isNaN(bulan) || bulan < 1 || bulan > 12) {
          return m.reply(`Bulan harus berupa angka antara 1-12.\nContoh: ${command} 5 2024 untuk Maret 2024`)
        }

        const url = `https://btch.us.kg/kalender?bulan=${bulan}&tahun=${tahun}`
        const result = await fetchJson(url)

        if (!result.status || !result.result || result.result.length === 0) {
          return m.reply('Tidak ada data apapun')
        }

        let message = `*KALENDER BULAN INI*\n\n`
        result.result.forEach(holiday => {
          message += `*• Tanggal:* ${holiday.holiday_date}\n`
          message += `*• Nama:* ${holiday.holiday_name}\n`
          message += `*• Libur Nasional:* ${holiday.is_national_holiday ? 'Ya' : 'Tidak'}\n\n`
        })

        m.reply(message)
      }
        break

      case 'gempa':
      case 'infogempa': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const url = `https://btch.us.kg/gempa`
        const result = await fetchJson(url)

        if (!result || result.status !== 200 || !result.result) {
          return m.reply('Gagal mengambil data')
        }

        const { tanggal, jam, lintang, bujur, magnitude, kedalaman, potensi, wilayah, image } = result.result

        let message = `🌍 *••> INFO  GEMPA*\n\n`
        message += `*• Tanggal:* ${tanggal}\n`
        message += `*• Lokasi:* ${wilayah}\n`
        message += `*• Lintang:* ${lintang}\n*• Bujur:* ${bujur}\n`
        message += `*• Magnitude: ${magnitude}\n`
        message += `*• Kedalaman:* ${kedalaman}\n`
        message += `*• Potensi:* ${potensi}`

        await aspir.sendMessage(m.chat, { image: { url: image }, caption: message })
      }
        break

      case 'ppcp':
      case 'couple':
      case 'ppcouple': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const url = `https://btch.us.kg/ppcp`
        const result = await fetchJson(url)

        if (!result || !result.status) {
          return m.reply('Gagal mengambil data')
        }

        const { male, female } = result

        await aspir.sendMessage(m.chat, { image: { url: male }, caption: '👨 PP Couple Cowok' })
        await aspir.sendMessage(m.chat, { image: { url: female }, caption: '👩 PP Couple Cewek' })
      }
        break

      case 'jarak': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text.includes('|')) return m.reply(`Contoh: ${command} Bekasi|Jakarta\nNote: dari|ke`)
        let [lc1, lc2] = text.split('|')
        if (!lc1 || !lc2) return m.reply(`Contoh: ${command} Bekasi|Jakarta\nNote: dari|ke`)
        try {
          let res = await fetchJson(`https://btch.us.kg/jarak?dari=${encodeURIComponent(lc1)}&ke=${encodeURIComponent(lc2)}`)
          let ror = res.url
          await aspir.sendMessage(m.chat, { image: { url: ror.data }, caption: ror.desc }, { quoted: m })
        } catch (err) {
          console.error(err)
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'jadwaltv': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} indosiar`)

          const res = await fetchJson(`https://btch.us.kg/jadwaltv?tv=${encodeURIComponent(text.toLowerCase())}`)
          if (res.tv_available) {
            if (!res.result) return m.reply('Jadwal tidak ditemukan untuk channel tersebut.')
            let jadwal = `Jadwal TV ${text.charAt(0).toUpperCase() + text.slice(1)}:\n`
            res.result.result.forEach(item => {
              jadwal += `\n🔹 ${item.date} - ${item.event}\n`
              jadwal += `────────────────────────\n`
            })
            m.reply(jadwal)
          } else {
            m.reply(res.tv_available)
          }
        } catch (err) {
          m.reply('Terjadi kesalahan: ' + err)
        }
      }
        break

      // === Nsfw Menu

      case 'nsfw': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!isAdmins) return onlyAdmin()
        if (!isBotAdmins) return onlyBotAdmin()
        if (args[0] === 'on') {
          if (db.data.chats[m.chat].nsfw) return m.reply(`Sudah aktif sebelumnya`)
          db.data.chats[m.chat].nsfw = true
          m.reply('Sukses mengaktifkan nsfw!')
        } else if (args[0] === 'off') {
          if (!db.data.chats[m.chat].nsfw) return m.reply(`Sudah nonaktifkan sebelumnya`)
          db.data.chats[m.chat].nsfw = false
          m.reply('Sukses menonaktifkan nsfw!')
        } else {
          m.reply(`Contoh: ${command} on/off`)
        }
      }
        break

      case 'waifu':
      case 'neko':
      case 'shinobu':
      case 'megumin':
      case 'bully':
      case 'cuddle':
      case 'cry':
      case 'hug':
      case 'awoo':
      case 'kiss':
      case 'lick':
      case 'pat':
      case 'smug':
      case 'bonk':
      case 'yeet':
      case 'blush':
      case 'smile':
      case 'wave':
      case 'highfive':
      case 'handhold':
      case 'nom':
      case 'bite':
      case 'glomp':
      case 'slap':
      case 'kill':
      case 'kick':
      case 'happy':
      case 'wink':
      case 'poke':
      case 'dance':
      case 'cringe':
      case 'trap':
      case 'blowjob':
      case 'hentai':
      case 'boobs':
      case 'ass':
      case 'pussy':
      case 'thighs':
      case 'lesbian':
      case 'lewdneko':
      case 'cum': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!m.isGroup) return onlyGrup()
        if (!db.data.chats[m.chat].nsfw) return m.reply('Fitur Nsfw belum diaktifkan digrup ini')
        preact
        try {
          let haha = await fetchJson(`https://rule34.xxx/index.php?page=dapi&s=post&q=index&tags=${command}&json=1`)
          if (haha && haha[0]?.file_url) {
            let imgUrl = haha[0].file_url
            aspir.sendMessage(m.chat, {
              image: {
                url: imgUrl
              },
              caption: global.wm
            }, {
              quoted: m
            })
          }
        } catch (err) {
          try {
            let atuh = await fetchJson(`https://api.waifu.pics/nsfw/${command}`)
            if (atuh.url) {
              aspir.sendMessage(m.chat, {
                image: {
                  url: atuh.url
                },
                caption: global.wm
              }, {
                quoted: m
              })
            }
          } catch (err) {
            let sok = await fetchJson(`https://api.waifu.pics/sfw/${command}`)
            if (sok.url) {
              aspir.sendMessage(m.chat, {
                image: {
                  url: sok.url
                },
                caption: global.wm
              }, {
                quoted: m
              })
            }
          }
        }
      }
        break

      // === Ephoto Menu

      case 'glitchtext':
      case 'writetext':
      case 'advancedglow':
      case 'typographytext':
      case 'pixelglitch':
      case 'neonglitch':
      case 'flagtext':
      case 'flag3dtext':
      case 'deletingtext':
      case 'blackpinkstyle':
      case 'glowingtext':
      case 'underwatertext':
      case 'logomaker':
      case 'cartoonstyle':
      case 'papercutstyle':
      case 'watercolortext':
      case 'effectclouds':
      case 'blackpinklogo':
      case 'gradienttext':
      case 'summerbeach':
      case 'luxurygold':
      case 'multicoloredneon':
      case 'sandsummer':
      case 'galaxywallpaper':
      case '1917style':
      case 'makingneon':
      case 'royaltext':
      case 'freecreate':
      case 'galaxystyle':
      case 'lighteffects': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} Toyaa`)
        preact()
        let link
        if (/glitchtext/.test(command)) link = 'https://en.ephoto360.com/create-digital-glitch-text-effects-online-767.html'
        if (/writetext/.test(command)) link = 'https://en.ephoto360.com/write-text-on-wet-glass-online-589.html'
        if (/advancedglow/.test(command)) link = 'https://en.ephoto360.com/advanced-glow-effects-74.html'
        if (/typographytext/.test(command)) link = 'https://en.ephoto360.com/create-typography-text-effect-on-pavement-online-774.html'
        if (/pixelglitch/.test(command)) link = 'https://en.ephoto360.com/create-pixel-glitch-text-effect-online-769.html'
        if (/neonglitch/.test(command)) link = 'https://en.ephoto360.com/create-impressive-neon-glitch-text-effects-online-768.html'
        if (/flagtext/.test(command)) link = 'https://en.ephoto360.com/nigeria-3d-flag-text-effect-online-free-753.html'
        if (/flag3dtext/.test(command)) link = 'https://en.ephoto360.com/free-online-american-flag-3d-text-effect-generator-725.html'
        if (/deletingtext/.test(command)) link = 'https://en.ephoto360.com/create-eraser-deleting-text-effect-online-717.html'
        if (/blackpinkstyle/.test(command)) link = 'https://en.ephoto360.com/online-blackpink-style-logo-maker-effect-711.html'
        if (/glowingtext/.test(command)) link = 'https://en.ephoto360.com/create-glowing-text-effects-online-706.html'
        if (/underwatertext/.test(command)) link = 'https://en.ephoto360.com/3d-underwater-text-effect-online-682.html'
        if (/logomaker/.test(command)) link = 'https://en.ephoto360.com/free-bear-logo-maker-online-673.html'
        if (/cartoonstyle/.test(command)) link = 'https://en.ephoto360.com/create-a-cartoon-style-graffiti-text-effect-online-668.html'
        if (/papercutstyle/.test(command)) link = 'https://en.ephoto360.com/multicolor-3d-paper-cut-style-text-effect-658.html'
        if (/watercolortext/.test(command)) link = 'https://en.ephoto360.com/create-a-watercolor-text-effect-online-655.html'
        if (/effectclouds/.test(command)) link = 'https://en.ephoto360.com/write-text-effect-clouds-in-the-sky-online-619.html'
        if (/blackpinklogo/.test(command)) link = 'https://en.ephoto360.com/create-blackpink-logo-online-free-607.html'
        if (/gradienttext/.test(command)) link = 'https://en.ephoto360.com/create-3d-gradient-text-effect-online-600.html'
        if (/summerbeach/.test(command)) link = 'https://en.ephoto360.com/write-in-sand-summer-beach-online-free-595.html'
        if (/luxurygold/.test(command)) link = 'https://en.ephoto360.com/create-a-luxury-gold-text-effect-online-594.html'
        if (/multicoloredneon/.test(command)) link = 'https://en.ephoto360.com/create-multicolored-neon-light-signatures-591.html'
        if (/sandsummer/.test(command)) link = 'https://en.ephoto360.com/write-in-sand-summer-beach-online-576.html'
        if (/galaxywallpaper/.test(command)) link = 'https://en.ephoto360.com/create-galaxy-wallpaper-mobile-online-528.html'
        if (/1917style/.test(command)) link = 'https://en.ephoto360.com/1917-style-text-effect-523.html'
        if (/makingneon/.test(command)) link = 'https://en.ephoto360.com/making-neon-light-text-effect-with-galaxy-style-521.html'
        if (/royaltext/.test(command)) link = 'https://en.ephoto360.com/royal-text-effect-online-free-471.html'
        if (/freecreate/.test(command)) link = 'https://en.ephoto360.com/free-create-a-3d-hologram-text-effect-441.html'
        if (/galaxystyle/.test(command)) link = 'https://en.ephoto360.com/create-galaxy-style-free-name-logo-438.html'
        if (/lighteffects/.test(command)) link = 'https://en.ephoto360.com/create-light-effects-green-neon-online-429.html'
        let haldwhd = await ephoto(link, q)
        try {
          await aspir.sendMessage(m.chat, {
            image: {
              url: haldwhd
            },
            caption: global.wm
          }, {
            quoted: m
          })
        } catch (err) {
          m.reply('Terjadi Kesalahan')
        }
      }
        break

      // === Cecan Menu

      case 'hijaber':
      case 'jeni':
      case 'jiso':
      case 'justina':
      case 'rose':
      case 'ryujin': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let asup = await fetchJson(`https://raw.githubusercontent.com/vreden/vreden-asupan/main/${command}.json`)
        const url = await pickRandom(asup)
        aspir.sendMessage(m.chat, {
          image: {
            url: url
          },
          caption: global.wm
        }, {
          quoted: m
        })
      }
        break

      case 'malaysia':
      case 'vietnam':
      case 'korea':
      case 'indonesia':
      case 'japan':
      case 'thailand':
      case 'china': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        try {
          let cecan = await fetchJson(`https://api.agatz.xyz/api/${command}`)
          const url = cecan.data.url
          aspir.sendMessage(m.chat, {
            image: {
              url: url
            },
            caption: global.wm
          }, {
            quoted: m
          })
        } catch (err) {
          let cecan = await fetchJson(`https://api.agatz.xyz/api/Japan`)
          const url = cecan.data.url
          aspir.sendMessage(m.chat, {
            image: {
              url: url
            },
            caption: global.wm
          }, {
            quoted: m
          })
        }
      }
        break

      // === Cogan Menu

      case 'wuyifan':
      case 'suga':
      case 'parkchanyeol':
      case 'ohsehun':
      case 'luhan':
      case 'kimtaehyung':
      case 'kimsoek':
      case 'kimnanjoon':
      case 'kimminseok':
      case 'kimjunmyeon':
      case 'kimjong':
      case 'kimjondae':
      case 'jungkook':
      case 'jimin':
      case 'jhope':
      case 'huangzitao':
      case 'dohkyungsoo':
      case 'baekhyung': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        let cogan = await getBuffer(`https://api.zeeoneofc.my.id/api/cogan/${command}?apikey=${global.onekey}`)
        await aspir.sendMessage(m.chat, {
          image: cogan,
          caption: global.wm
        }, {
          quoted: m
        })
      }
        break

      // === Tools Menu

      case 'to64':
      case 'tobase64': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} teksnya`)
        const base = await toBase64(text)
        reply(base)
      }
        break

      case 'toutf':
      case 'toori': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} teksnya`)
        const ori = await toOriginal(text)
        reply(ori)
      }
        break

      case 'enc':
      case 'encrypt':
      case 'obfus':
      case 'obfuscate': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!m.quoted) return m.reply('Kutip pesan dokumen!')
        try {
          preact()
          const fileName = m.quoted.fileName;
          if (!fileName.endsWith('.js') && !fileName.endsWith('.json')) {
            return m.reply('Kutip pesan dokumen, js dan json!')
          }
          let media = await downloadContentFromMessage(m.quoted, "document")
          let buffer = Buffer.from([])
          for await (const chunk of media) {
            buffer = Buffer.concat([buffer, chunk])
          }
          let originalCode = buffer.toString('utf-8')
          let obfuscationResult = await obfus1(originalCode)
          const obfuscatedFileName = `obfuscated_${fileName}`
          const obfuscatedFilePath = path.join(__dirname, obfuscatedFileName)
          fs.writeFileSync(obfuscatedFilePath, obfuscationResult.result)
          const fileBuffer = fs.readFileSync(obfuscatedFilePath)
          aspir.sendMessage(m.chat, {
            document: fileBuffer,
            caption: `Hasil obfuscation dari ${fileName}`,
            mimetype: fileName.endsWith('.js') ? 'application/js' : 'application/json',
            fileName: fileName
          }, {
            quoted: m
          })
          await fs.unlinkSync(obfuscatedFilePath)
        } catch (err) {
          console.error('Terjadi kesalahan:', err)
        }
      }
        break

      case 'enc2':
      case 'encrypt2':
      case 'obfus2':
      case 'obfuscate2': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!m.quoted) return m.reply('Kutip pesan dokumen!')
        try {
          preact()
          const fileName = m.quoted.fileName;
          if (!fileName.endsWith('.js') && !fileName.endsWith('.json')) {
            return m.reply('Kutip pesan dokumen, js dan json!')
          }
          let media = await downloadContentFromMessage(m.quoted, "document")
          let buffer = Buffer.from([])
          for await (const chunk of media) {
            buffer = Buffer.concat([buffer, chunk])
          }
          let originalCode = buffer.toString('utf-8')
          let obfuscationResult = await obfus2(originalCode)
          const obfuscatedFileName = `obfuscated_${fileName}`
          const obfuscatedFilePath = path.join(__dirname, obfuscatedFileName)
          fs.writeFileSync(obfuscatedFilePath, obfuscationResult.result)
          const fileBuffer = fs.readFileSync(obfuscatedFilePath)
          aspir.sendMessage(m.chat, {
            document: fileBuffer,
            caption: `Hasil obfuscation dari ${fileName}`,
            mimetype: fileName.endsWith('.js') ? 'application/js' : 'application/json',
            fileName: fileName
          }, {
            quoted: m
          })
          await fs.unlinkSync(obfuscatedFilePath)
        } catch (err) {
          console.error('Terjadi kesalahan:', err)
        }
      }
        break

      case 'noenc':
      case 'decrypt':
      case 'deobfus': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} teksnya`)
        const noenc = await deobfusc(text)
        reply(noenc)
      }
        break

      case 'rawgh':
      case 'raw':
      case 'toraw': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} link github format ori`)
        if (!text.includes('github.com')) return m.reply('Harus berupa link github ori!')
        const raw = await toGhRaw(text)
        reply(raw)
      }
        break

      case 'togh':
      case 'togithub': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} link github format raw`)
        if (!text.includes('raw.githubusercontent')) return m.reply('Harus berupa link github format raw!')
        const gh = await toGhOri(text)
        reply(gh)
      }
        break

      case 'nuliskanan': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} Toyaa`)
        try {
          preact()
          const tulisan = body.slice(11)
          aspir.sendMessage(m.chat, {
            image: {
              url: `https:\/\/api.zeeoneofc.my.id/api/canvas/${command}?text=${encodeURIComponent(text)}&apikey=${global.onekey}`
            },
            caption: global.wm
          }, {
            quoted: m
          })
        } catch {
          m.reply('Terjadi kesalahan: ' + err.toString())
        }
      }
        break

      case 'nuliskiri': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} Toyaa`)
        try {
          preact()
          const tulisan = body.slice(11)
          aspir.sendMessage(m.chat, {
            image: {
              url: `https:\/\/api.zeeoneofc.my.id/api/canvas/${command}?text=${encodeURIComponent(text)}&apikey=${global.onekey}`
            },
            caption: global.wm
          }, {
            quoted: m
          })
        } catch {
          m.reply('Terjadi kesalahan: ' + err.toString())
        }
      }
        break

      case 'foliokanan': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} Toyaa`)
        try {
          preact()
          const tulisan = body.slice(11)
          aspir.sendMessage(m.chat, {
            image: {
              url: `https:\/\/api.zeeoneofc.my.id/api/canvas/${command}?text=${encodeURIComponent(text)}&apikey=${global.onekey}`
            },
            caption: global.wm
          }, {
            quoted: m
          })
        } catch {
          m.reply('Terjadi kesalahan: ' + err.toString())
        }
      }
        break

      case 'foliokiri': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} Toyaa`)
        try {
          preact()
          const tulisan = body.slice(11)
          aspir.sendMessage(m.chat, {
            image: {
              url: `https:\/\/api.zeeoneofc.my.id/api/canvas/${command}?text=${encodeURIComponent(text)}&apikey=${global.onekey}`
            },
            caption: global.wm
          }, {
            quoted: m
          })
        } catch {
          m.reply('Terjadi kesalahan: ' + err.toString())
        }
      }
        break

      case 'beauty': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!m.quoted) return m.reply('Kutip pesan dokumen!')
        try {
          preact()
          const fileName = m.quoted.fileName
          if (!fileName.endsWith('.js') && !fileName.endsWith('.json')) {
            return m.reply('Kutip pesan dokumen, js dan json!')
          }
          let media = await downloadContentFromMessage(m.quoted, "document")
          let buffer = Buffer.from([])
          for await (const chunk of media) {
            buffer = Buffer.concat([buffer, chunk])
          }
          let originalCode = buffer.toString('utf-8')
          let bResult = await rapihin(originalCode)
          const bFileName = `beauty_${fileName}`
          const bFilePath = path.join(__dirname, bFileName)
          fs.writeFileSync(bFilePath, bResult)
          const fileBuffer = fs.readFileSync(bFilePath)
          aspir.sendMessage(m.chat, {
            document: fileBuffer,
            caption: `Hasil beauty dari ${fileName}`,
            mimetype: fileName.endsWith('.js') ? 'application/js' : 'application/json',
            fileName: fileName
          }, {
            quoted: m
          })
          await fs.unlinkSync(bFilePath)
        } catch (err) {
          console.error('Terjadi kesalahan:', err)
        }
      }
        break

      case 'flatten': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        if (!m.quoted) return m.reply('Kutip pesan dokumen!')
        try {
          preact()
          const fileName = m.quoted.fileName
          if (!fileName.endsWith('.js') && !fileName.endsWith('.json')) {
            return m.reply('Kutip pesan dokumen, js dan json!')
          }
          let media = await downloadContentFromMessage(m.quoted, "document")
          let buffer = Buffer.from([])
          for await (const chunk of media) {
            buffer = Buffer.concat([buffer, chunk])
          }
          let originalCode = buffer.toString('utf-8')
          let bResult = await rapihin2(originalCode)
          const bFileName = `beauty_${fileName}`
          const bFilePath = path.join(__dirname, bFileName)
          fs.writeFileSync(bFilePath, bResult)
          const fileBuffer = fs.readFileSync(bFilePath)
          aspir.sendMessage(m.chat, {
            document: fileBuffer,
            caption: `Hasil flatten dari ${fileName}`,
            mimetype: fileName.endsWith('.js') ? 'application/js' : 'application/json',
            fileName: fileName
          }, {
            quoted: m
          })
          await fs.unlinkSync(bFilePath)
        } catch (err) {
          console.error('Terjadi kesalahan:', err)
        }
      }
        break

      case 'cfps': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!/video/.test(mime)) {
          return m.reply(`Kirim/kutip video dengan caption ${command}`)
        }
        if (!args[0]) return m.reply(`Contoh: ${command} 60`)
        preact()
        let qw = m.quoted ? quoted : m
        let media = await aspir.downloadAndSaveMediaMessage(qw)

        try {
          const originalFPS = await detekFps(media)
          const targetFPS = args[0]
          await ubahFps(media, "./lib/undefined2.mp4", targetFPS)

          await aspir.sendMessage(m.chat, {
            video: fs.readFileSync("./lib/undefined2.mp4"),
            caption: `Video ini diubah ke ${targetFPS} FPS, FPS asli: ${originalFPS}`
          }, {
            quoted: m
          })

        } catch (error) {
          console.error('Error:', error)
          m.reply('Terjadi kesalahan: ' + error)
        } finally {
          if (fs.existsSync(media)) fs.unlinkSync(media)
          if (fs.existsSync("./lib/undefined2.mp4")) fs.unlinkSync("./lib/undefined2.mp4")
        }
      }
        break

      case 'setspeed': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!/video/.test(mime)) {
          return m.reply(`Kirim/kutip video dengan caption ${command}`)
        }
        if (!args[0]) return m.reply(`Contoh: ${command} 1.5x`)
        preact()
        let qw = m.quoted ? quoted : m
        let media = await aspir.downloadAndSaveMediaMessage(qw)

        try {
          const outputPath = './lib/speed_video.mp4'
          const kecepatan = args[0]
          await speedVideo(media, outputPath, kecepatan)

          await aspir.sendMessage(m.chat, {
            video: fs.readFileSync(outputPath),
            caption: `Video berhasil diubah ke kecepatan ${kecepatan}!`
          }, {
            quoted: m
          })
        } catch (error) {
          console.error('Error:', error)
          m.reply('Terjadi kesalahan: ' + error)
        } finally {
          if (fs.existsSync(media)) fs.unlinkSync(media)
          if (fs.existsSync('./lib/speed_video.mp4')) fs.unlinkSync('./lib/speed_video.mp4')
        }
      }
        break

      case 'totxt': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!/audio/.test(mime) && !/ogg/.test(mime)) return m.reply(`Kutip audio dengan caption ${command}`)
        try {
          let qw = m.quoted ? m.quoted : m
          let media = await aspir.downloadAndSaveMediaMessage(qw)
          let yop = await audio2txt(media)
          m.reply(yop)
        } catch (err) {
          console.error(err)
          m.reply('Terjadi kesalahan saat memproses audio.')
        }
      }
        break

      case 'get': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} linknya`)
        if (!text.includes('http')) return m.reply(`Contoh: ${command} linknya`)

        try {
          const data = await axios.get(text)
          const contentType = data.headers["content-type"]

          if (contentType.startsWith('image/')) {
            aspir.sendMessage(m.chat, {
              image: { url: text },
              caption: `${text}\n\n*Headers Respons:*\n${Object.entries(data.headers).map(([key, value]) => `*${key}:* ${value}`).join('\n')}`
            }, { quoted: m })

          } else if (contentType.startsWith('video/')) {
            aspir.sendMessage(m.chat, {
              video: { url: text },
              caption: `${text}\n\n*Headers Respons:*\n${Object.entries(data.headers).map(([key, value]) => `*${key}:* ${value}`).join('\n')}`
            }, { quoted: m })

          } else if (contentType.startsWith('audio/')) {
            aspir.sendMessage(m.chat, {
              audio: { url: text },
              mimetype: 'audio/mpeg'
            }, { quoted: m })

          } else {
            m.reply(util.format(data.data))

            const saveFileToDisk = async (url, outputPath) => {
              const response = await axios.get(url, { responseType: 'arraybuffer' })
              const contentType = response.headers['content-type']
              const ext = contentType.split('/')[1] || 'bin'
              const filePath = `${outputPath}.${ext}`

              return new Promise((resolve, reject) => {
                fs.writeFile(filePath, response.data, (err) => {
                  if (err) reject(err)
                  else resolve({ file: filePath, ext, mime: contentType })
                })
              })
            }

            try {
              const buffer = await aspir.downloadAndSaveMediaMessage(m.quoted || m)
              await sleep(2000)

              const mimeType = await getMimeType(buffer)
              aspir.sendMessage(m.chat, {
                document: fs.readFileSync(buffer),
                mimetype: mimeType,
                fileName: `get-data.${mimeType}`
              }, { quoted: m })

              fs.unlinkSync(buffer)
            } catch (error) {
              console.error('Gagal menyimpan:', error)
            }
          }
        } catch (error) {
          m.reply(error)
          console.error('Error:', error)
        }
      }
        break

      case 'ocr': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!/image/.test(mime)) return m.reply('Harus berupa gambar!')
        let media = await aspir.downloadAndSaveMediaMessage(quoted)
        preact()

        try {
          let url = await uploadToPomf(media)
          let jr = await fetchJson(`https://itzpire.com/tools/ocr?url=${encodeURIComponent(url)}`)
          let jw = jr.data
          m.reply(`*Overlay:* ${jw.TextOverlay.HasOverlay ? 'Yes' : 'No'}\n*Message:* ${jw.Message ? jw.Message : 'Nothing'}\n*Hasil OCR:* ${jw.ParsedText}`)
        } catch (err) {
          console.error(err)
          m.reply(err)
        }

        await fs.unlinkSync(media)
      }
        break

      // === Voice Menu

      case 'bass':
      case 'blown':
      case 'deep':
      case 'earrape':
      case 'fast':
      case 'fat':
      case 'nightcore':
      case 'reverse':
      case 'robot':
      case 'slow':
      case 'smooth':
      case 'tupai':
      case 'echo':
      case 'flanger':
      case 'vaporwave':
      case 'treble':
      case 'vibrato':
      case 'distortion':
      case 'karaoke':
      case 'chipmunk': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          let set
          if (command === 'bass') set = "-af equalizer=f=54:width_type=o:width=2:g=20"
          if (command === 'blown') set = "-af acrusher=.1:1:64:0:log"
          if (command === 'deep') set = "-af atempo=4/4,asetrate=44500*2/3"
          if (command === 'earrape') set = "-af volume=12"
          if (command === 'fast') set = '-filter:a "atempo=1.63,asetrate=44100"'
          if (command === 'fat') set = '-filter:a "atempo=1.6,asetrate=22100"'
          if (command === 'nightcore') set = "-filter:a atempo=1.06,asetrate=44100*1.25"
          if (command === 'reverse') set = '-filter_complex "areverse"'
          if (command === 'robot') set = "-filter_complex \"afftfilt=real='hypot(re,im)*sin(0)':imag='hypot(re,im)*cos(0)':win_size=512:overlap=0.75\""
          if (command === 'slow') set = '-filter:a "atempo=0.7,asetrate=44100"'
          if (command === 'smooth') set = "-filter:v \"minterpolate='mi_mode=mci:mc_mode=aobmc:vsbmc=1:fps=120'\""
          if (command === 'tupai') set = '-filter:a "atempo=0.5,asetrate=65100"'
          if (command === 'echo') set = '-af "aecho=0.8:0.88:60:0.4"'
          if (command === 'flanger') set = '-af "flanger"'
          if (command === 'vaporwave') set = "-filter:a atempo=0.8,asetrate=44100*0.9"
          if (command === 'treble') set = "-af treble=g=5"
          if (command === 'vibrato') set = "-af vibrato=f=5"
          if (command === 'distortion') set = "-af adistort"
          if (command === 'karaoke') set = "-af stereotools=mlev=0.03"
          if (command === 'chipmunk') set = '-filter:a "asetrate=22100,atempo=1.5"'

          if (quoted && quoted.mimetype && quoted.mimetype.startsWith('audio')) {
            preact
            let media = await aspir.downloadAndSaveMediaMessage(quoted)
            let ran = getRandom(".mp3")
            exec(`ffmpeg -i ${media} ${set} ${ran}`, (err, stderr, stdout) => {
              fs.unlinkSync(media)
              if (err) return m.reply(err.toString())
              let buff = fs.readFileSync(ran)
              aspir.sendMessage(m.chat, {
                audio: buff,
                mimetype: "audio/mpeg"
              }, {
                quoted: m
              })
              fs.unlinkSync(ran)
            })
          } else {
            m.reply(`Kutip audionya!`)
          }
        } catch (err) {
          m.reply(err.toString())
        }
      }
        break

      // === Fun Menu

      case 'apakah': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} saya ganteng?`)
        const jawaban = ['Iya', 'Mungkin iya', 'Mungkin', 'Gak', 'Mungkin gak', 'Gak tau']
        const coli = jawaban[Math.floor(Math.random() * jawaban.length)]
        m.reply(`*Pertanyaan:* Apakah ${text}\n*Jawaban:* ${coli}`)
      }
        break

      case 'bisakah': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} saya jadi kaya?`)
        const jawaban = ['Bisa banget', 'Bisa', 'Mungkin bisa', 'Mungkin', 'Gak bisa', 'Mungkin gak bisa', 'Gak bisa lah', 'Gak tau']
        const coli = jawaban[Math.floor(Math.random() * jawaban.length)]
        m.reply(`*Pertanyaan:* Bisakah ${text}\n*Jawaban:* ${coli}`)
      }
        break

      case 'kapankah': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} saya kaya?`)
        const jawabanWaktu = [
          'Bentar lagi',
          'Nunggu kiamat dulu',
          'Kapan-kapan',
          'Besok',
          'Pas lu tidur',
          'Gw juga gak tau kapan'
        ]
        const waktuRandom = Math.floor(Math.random() * 10) + 1
        const unitWaktu = ['minggu', 'bulan', 'tahun']
        const unitWaktuRandom = unitWaktu[Math.floor(Math.random() * unitWaktu.length)]
        const jawaban = [...jawabanWaktu, `${waktuRandom} ${unitWaktuRandom} lagi`]
        const hasilJawaban = jawaban[Math.floor(Math.random() * jawaban.length)]
        m.reply(`*Pertanyaan:* Kapankah ${text}\n*Jawaban:* ${hasilJawaban}`)
      }
        break

      case 'cekganteng': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} nama seseorang atau tag`)
        const jawaban1 = ['ganteng', 'jelek']
        const coli1 = jawaban1[Math.floor(Math.random() * jawaban1.length)]

        const jawaban = [randomNomor(2, 100) + `% ${coli1}`, 'Ganteng', 'Ganteng amat', 'Lumayan', 'Jelek', 'Jelek amat']
        const coli = jawaban[Math.floor(Math.random() * jawaban.length)]
        m.reply(`*Pertanyaan:* Cekganteng ${text}\n*Jawaban:* ${coli}`)
      }
        break

      case 'cekcantik': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} nama seseorang atau tag`)
        const jawaban1 = ['cantik', 'jelek']
        const coli1 = jawaban1[Math.floor(Math.random() * jawaban1.length)]

        const jawaban = [randomNomor(2, 100) + `% ${coli1}`, 'Cantik', 'Cantik amat', 'Lumayan', 'Jelek', 'Jelek amat']
        const coli = jawaban[Math.floor(Math.random() * jawaban.length)]
        m.reply(`*Pertanyaan:* Cekcantik ${text}\n*Jawaban:* ${coli}`)
      }
        break

      case 'cekgay': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} nama seseorang atau tag`)
        const jawaban1 = ['gay', 'raja gay']
        const coli1 = jawaban1[Math.floor(Math.random() * jawaban1.length)]

        const jawaban = [randomNomor(2, 100) + `% ${coli1}`, 'Gay', 'Gay amat', 'Mayan', 'Gak', 'Gak lah']
        const coli = jawaban[Math.floor(Math.random() * jawaban.length)]
        m.reply(`*Pertanyaan:* Cekgay ${text}\n*Jawaban:* ${coli}`)
      }
        break

      case 'ceklesbi': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} nama seseorang atau tag`)
        const jawaban1 = ['lesbi', 'ratu lesbi']
        const coli1 = jawaban1[Math.floor(Math.random() * jawaban1.length)]

        const jawaban = [randomNomor(2, 100) + `% ${coli1}`, 'Lesbi', 'Lesbi amat', 'Mayan', 'Gak', 'Gak lah']
        const coli = jawaban[Math.floor(Math.random() * jawaban.length)]
        m.reply(`*Pertanyaan:* Ceklesbi ${text}\n*Jawaban:* ${coli}`)
      }
        break

      case 'sifat':
      case 'ceksifat': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} nama seseorang atau tag`)
        const sifat = [
          'Periang', 'Pemalu', 'Pendiam', 'Perhatian', 'Sabar', 'Cepat marah',
          'Ceroboh', 'Pekerja keras', 'Ambisius', 'Bijaksana', 'Manja', 'Kreatif',
          'Penyayang', 'Suka membantu', 'Pendendam', 'Penuh semangat', 'Romantis',
          'Cepat bosan', 'Penuh rencana', 'Suka menunda', 'Penuh rahasia',
          'Cuek', 'Penuh percaya diri', 'Pemikir', 'Suka bercanda', 'Jujur',
          'Penyendiri', 'Penuh kejutan', 'Pemalu tapi hangat', 'Bergairah',
          'Suka berdiskusi', 'Tegas', 'Suka menyendiri', 'Ramah', 'Misterius',
          'Perasa', 'Bijak', 'Tertutup', 'Suka tantangan', 'Optimis', 'Pencemas',
          'Suka menjadi pusat perhatian', 'Setia', 'Suka berpetualang', 'Gugup',
          'Sensitif', 'Suka ngatur', 'Tangguh', 'Serius', 'Mudah marah',
          'Pandai berdamai', 'Terlalu perfeksionis', 'Sederhana', 'Penuh kasih sayang',
          'Penuh energi', 'Introvert', 'Extrovert', 'Ambivert', 'Kocak', 'Logis',
          'Penyendiri tapi bisa bersosialisasi', 'Penuh ide', 'Sangat disiplin',
          'Berani mengambil risiko', 'Suka mengalah', 'Senang bergaul', 'Suka berolahraga',
          'Mudah terpengaruh', 'Bergantung pada orang lain', 'Penuh semangat hidup',
          'Terlalu banyak bicara', 'Sangat memperhatikan detail', 'Suka memberi nasihat'
        ]
        const coli = sifat[Math.floor(Math.random() * sifat.length)]
        m.reply(`*Pertanyaan:* Ceksifat ${text}\n*Jawaban:* ${coli}`)
      }
        break

      case 'cekhobi':
      case 'cekhoby':
      case 'cekhobby': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} nama seseorang atau tag`)
        const hobi = [
          'Membaca buku', 'Berenang', 'Olahraga', 'Memasak', 'Menulis', 'Bermain game',
          'Menonton film', 'Travelling', 'Mendaki gunung', 'Fotografi', 'Melukis',
          'Musik', 'Berkebun', 'Menggambar', 'Berburu', 'Mendengarkan podcast',
          'Berbelanja', 'Mengoleksi barang antik', 'Berkendara motor', 'Menyelam',
          'Bermain olahraga tim', 'Memancing', 'Menjahit', 'Mencipta seni', 'Seni bela diri',
          'Coding', 'Yoga', 'Meditasi', 'Menulis puisi', 'Sewaktu-waktu berkumpul dengan teman',
          'Berkreasi dengan DIY', 'Mendengarkan musik klasik', 'Menari', 'Bermain alat musik',
          'Mendengarkan cerita horor', 'Berselancar', 'Bermain skateboard', 'Camping',
          'Main kartu', 'Bermain catur', 'Bermain puzzle', 'Mempelajari bahasa baru',
          'Mengajar', 'Berkumpul di acara komunitas', 'Fotografi alam', 'Menulis cerita fiksi',
          'Berkendara sepeda', 'Main cosplay', 'Kegiatan sosial', 'Melakukan eksperimen kimia',
          'Astrologi', 'Bermain dengan hewan peliharaan', 'Memperbaiki barang rusak', 'Berkunjung ke museum',
          'Bermain tenis', 'Main golf', 'Bermain voli', 'Panjat tebing', 'Mendekorasi rumah',
          'Sewaktu-waktu berkemah', 'Bermain basket', 'Membuat kerajinan tangan', 'Bermain piano',
          'Bermain gitar', 'Mendengarkan musik rock', 'Main drum', 'Mengecat', 'Mengoleksi kartu',
          'Sains eksperimen', 'Menciptakan aplikasi', 'Menjahit pakaian', 'Bermain frisbee',
          'Bermain dengan teknologi', 'Berkendara mobil', 'Berkunjung ke pantai', 'Main catur',
          'Mengunjungi tempat bersejarah', 'Berkebun tanaman hias', 'Menciptakan game', 'Bermain tenis meja',
          'Bermain dengan mainan robotik', 'Bergabung dengan klub diskusi', 'Berkarya di YouTube', 'Menulis blog'
        ]
        const coli = hobi[Math.floor(Math.random() * hobi.length)]
        m.reply(`*Pertanyaan:* Cekhoby ${text}\n*Jawaban:* ${coli}`)
      }
        break

      case 'jodoh':
      case 'cekjodoh': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let target = text ? text : m.sender
        let member = participants.map(u => u.id)
        let jodoh = member[Math.floor(Math.random() * member.length)]
        let jawab = target === m.sender
          ? `*JODOHKU*\nJodohmu yaitu @${jodoh.split('@')[0]} 😂`
          : `*JODOHNYA ${target.split('@')[0].toUpperCase()}*\n@${target.split('@')[0]} ❤️ @${jodoh.split('@')[0]}`

        let menst = [target, jodoh]

        aspir.sendMessage(from, { text: jawab, mentions: menst }, { quoted: m })
      }
        break

      // === Islamic Menu

      case 'jadwalsholat': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }

        // Jika di luar grup resmi, fitur bisa digunakan oleh bot mana saja
        if (!text) return m.reply('Mau kota mana?');
        try {
          let jir = await fetchJson(`https://btch.us.kg/jadwalsholat?text=${encodeURIComponent(text)}`);

          // Validasi respons API
          if (!jir || jir.status !== true || !jir.result) {
            return m.reply(`Gagal mendapatkan jadwal untuk kota "${text}". Pesan: ${jir?.result || 'Tidak diketahui'}`);
          }

          let ye = jir.result.data[0]?.timings || {};
          let tks = `\n*JADWAL SHOLAT ${text.toUpperCase()}*
        Shubuh: ${ye.Fajr || '-'}
        Dzuhur: ${ye.Dhuhr || '-'}
        Ashar: ${ye.Asr || '-'}
        Maghrib: ${ye.Maghrib || '-'}
        Isya: ${ye.Isha || '-'}
        Imsak: ${ye.Imsak || '-'}
        Matahari Terbit: ${ye.Sunrise || '-'}
        Matahari Terbenam: ${ye.Sunset || '-'}\n`;

          m.reply(tks);
        } catch (err) {
          console.error(err);
          m.reply('Gagal mendapatkan jadwal, coba lagi nanti');
        }
      }
        break;

      case 'asmaulhusna': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          let jir = await fetchJson('https://islamic-api-zhirrr.vercel.app/api/asmaulhusna')
          let ye = jir.data

          let tks = '*ASMAUL HUSNA*\n\n' + ye.map((item) => {
            return `Urutan: ${item.index}\nLatin: ${item.latin}\nArab: ${item.arabic}\nTerjemahan ID: ${item.translation_id}\nTerjemahan EN: ${item.translation_en}\n`
          }).join('\n')

          m.reply(tks)
        } catch (err) {
          console.error(err)
          m.reply('Error cuy, coba lagi ntar!')
        }
      }
        break

      case 'niatsholat': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          let jir = await fetchJson('https://islamic-api-zhirrr.vercel.app/api/niatshalat')
          let niatSholat = jir

          if (!text) {
            let daftarNiat = '*DAFTAR NIAT SHOLAT*\n\n' + niatSholat.map((item) => `- ${item.name}`).join('\n')
            daftarNiat += '\n\nKetik *.niatsholat [nama sholat]* untuk melihat niat, contoh: *.niatsholat subuh*'
            m.reply(daftarNiat)
          } else {
            let hasil = niatSholat.find((item) => item.name.toLowerCase().includes(text.toLowerCase()))

            if (hasil) {
              let tks = `*${hasil.name.toUpperCase()}*\n\n` +
                `Arab: ${hasil.arabic}\n` +
                `Latin: ${hasil.latin}\n` +
                `Terjemahan: ${hasil.terjemahan}`
              m.reply(tks)
            } else {
              m.reply('Niat sholat yang lu cari ga ketemu cuy. Cek lagi nama sholatnya!')
            }
          }
        } catch (err) {
          console.error(err)
          m.reply('Error cuy, coba lagi ntar!')
        }
      }
        break

      case 'surah': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) {
            m.reply('Ketik nomor surahnya! Contoh: *.surah 1* buat ambil ayat-ayat dari Al-Fatihah')
            return
          }

          let response = await fetchJson(`https://btch.us.kg/surah?no=${text}`)
          let data = response.result

          if (data.length > 0) {
            let surahText = data.map((ayat, index) =>
              `Ayat ${index + 1}:\n` +
              `Arab: ${ayat.arab}\n` +
              `Latin: ${ayat.latin}\n` +
              `Terjemahan: ${ayat.rumi}\n`
            ).join('\n\n')

            m.reply(surahText)
          } else {
            m.reply('Gak ketemu, cek lagi nomor surahnya!')
          }
        } catch (err) {
          console.error(err)
          m.reply('Error cuy, coba lagi ntar!')
        }
      }
        break

      case 'doa':
      case 'berdoa': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          let jir = await fetchJson('https://doa-doa-api-ahmadramadhan.fly.dev/api')
          let daftarDoa = jir

          if (!text) {
            let listDoa = '*DAFTAR DOA*\n\n' + daftarDoa.map((item) => `- ${item.doa}`).join('\n')
            listDoa += '\n\nKetik *.doa [nama doa]* untuk melihat doa, contoh: *.doa doa sebelum tidur*'
            m.reply(listDoa)
          } else {
            let hasil = daftarDoa.find((item) => item.doa.toLowerCase().includes(text.toLowerCase()))

            if (hasil) {
              let tks = `*${hasil.doa.toUpperCase()}*\n\n` +
                `Ayat: ${hasil.ayat}\n` +
                `Latin: ${hasil.latin}\n` +
                `Artinya: ${hasil.artinya}`
              m.reply(tks)
            } else {
              m.reply('Doa yang lu cari ga ketemu cuy. Cek lagi nama doanya!')
            }
          }
        } catch (err) {
          console.error(err)
          m.reply('Error cuy, coba lagi ntar!')
        }
      }
        break

      case 'gislam': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply('Mau cari tentang apa?')
        async function islam(query) {
          try {
            const response = await fetchJson(`https://artikel-islam.netlify.app/.netlify/functions/api/ms?page=1&s=${encodeURIComponent(query)}`)
            if (response.success) {
              const articles = response.data.data
              let message = `Total artikel: ${articles.length}\n\n`
              articles.forEach((article, index) => {
                message += `${index + 1}. Judul: ${article.title}\nURL: ${article.url}\n\n`
              })
              return message
            } else {
              return 'Gagal mengambil data'
            }
          } catch (error) {
            return 'Terjadi kesalahan saat mengambil data'
          }
        }
        let lp = await islam(text)
        m.reply(lp)
      }
        break

      case 'kataislam': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        async function AI(content) {
          try {
            const response = await axios.post('https://luminai.my.id/', { content, cName: "S-AI", cID: "S-AIbAQ0HcC" });

            return response.data
          } catch (error) {
            console.error(error)
            throw error
          }
        }
        let qe = 'Berikan satu kata-kata atau quotes Islamic random yang sangat memotivasi, dan menginspirasi, jawab langsung ke intinya!'
        let qo = await AI(qe)
        m.reply(qo.result)
      }
        break

      case 'pantunislam': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        async function AI(content) {
          try {
            const response = await axios.post('https://luminai.my.id/', { content, cName: "S-AI", cID: "S-AIbAQ0HcC" });

            return response.data
          } catch (error) {
            console.error(error)
            throw error
          }
        }
        let qe = 'Berikan satu kata-kata pantun Islamic random yang sangat memotivasi, dan menginspirasi, jawab langsung ke intinya!'
        let qo = await AI(qe)
        m.reply(qo.result)
      }
        break

      // === Maker Menu

      case 'txt2img': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} beautiful girl with handsome man`)
        preact()
        await aspir.sendMessage(m.chat, { image: { url: `https://btch.us.kg/v1/text2img?text=${encodeURIComponent(text)}` }, caption: wm }, { quoted: m })
      }
        break

      case 'txt2imgv2': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} beautiful girl with handsome man`)
        preact()
        await aspir.sendMessage(m.chat, { image: { url: `https://btch.us.kg/v2/text2img?text=${encodeURIComponent(text)}` }, caption: wm }, { quoted: m })
      }
        break

      case 'txt2imgv3': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} beautiful girl with handsome man`)
        preact()
        await aspir.sendMessage(m.chat, { image: { url: `https://btch.us.kg/v4/text2img?text=${encodeURIComponent(text)}` }, caption: wm }, { quoted: m })
      }
        break

      case 'txt2imgv4': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} beautiful girl with handsome man`)
        preact()
        await aspir.sendMessage(m.chat, { image: { url: `https://btch.us.kg/v5/text2img?text=${encodeURIComponent(text)}` }, caption: wm }, { quoted: m })
      }
        break

      case 'txt2imgv5': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} beautiful girl with handsome man`)
        preact()
        await aspir.sendMessage(m.chat, { image: { url: `https://btch.us.kg/v6/text2img?text=${encodeURIComponent(text)}` }, caption: wm }, { quoted: m })
      }
        break

      case 'txt2imgv6': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} beautiful girl with handsome man`)
        preact()
        await aspir.sendMessage(m.chat, { image: { url: `https://btch.us.kg/ai/text2img?text=${encodeURIComponent(text)}` }, caption: wm }, { quoted: m })
      }
        break

      case 'emojimix': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text.includes('+')) return m.reply(`Contoh: ${command} 😂+😭`)
        let [emoji1, emoji2] = text.split('+')
        if (!emoji1 || !emoji2) return m.reply(`Contoh: ${command} 😂+😭`)
        try {
          let res = await fetch(`https://btch.us.kg/emojimix?emoji1=${encodeURIComponent(emoji1)}&emoji2=${encodeURIComponent(emoji2)}`)
          let buffer = await res.buffer()
          await aspir.sendImageAsSticker(m.chat, buffer, m, {
            packname: ``,
            author: `${author}`
          })
        } catch (err) {
          console.error(err)
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'attp':
      case 'ttp': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} Teks Lu`)
        try {
          let res = await fetch(`https://btch.us.kg/${command}?text=${encodeURIComponent(text)}`)
          if (!res.ok) throw new Error('Gagal mendapatkan respon')
          let buffer = await res.buffer()
          await aspir.sendImageAsSticker(m.chat, buffer, m, {
            packname: ``,
            author: `${author}`
          })
        } catch (err) {
          console.error(err)
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'brat': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${p_c} hai`)
        if (text.length > 250) return m.reply(`Karakter terbatas, max 250!`)
        preact()
        let res = await fetch(`https://api.siputzx.my.id/api/m/brat?text=${text}`)
        let buffer = await res.buffer()
        await aspir.sendImageAsSticker(m.chat, buffer, m, {
          packname: ``,
          author: `${author} | ${db.data.users[m.sender].nama}`
        })
      }
        break

      // === Nokos Menu 

      case 'done': {
        const jam = moment.tz('asia/jakarta').format('HH:mm:ss')
        const tanggal = moment().tz("Asia/Jakarta").format("ll")
        let tek = (`「 *TRANSAKSI BERHASIL* 」\n\n\`\`\`📆 TANGGAL : ${tanggal}\n⌚ JAM     : ${jam}\n✨ STATUS  : Berhasil\`\`\`\n\nTerimakasih Telah order di *Alstear Store*\nNext Order ya🙏`)
        let btn_menu = [
          { buttonId: `${prefix}aokeguwgw`, buttonText: { displayText: 'OKE THENKS👍' }, type: 1 },
        ]
        aspir.sendMessage(from,
          { text: tek })
      }
        break

      case 'setprofit': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const ownerNumber = "6285778216386"; // Nomor yang diizinkan untuk mengatur profit
        if (sender.split('@')[0] !== ownerNumber) {
          return reply('Perintah ini hanya dapat digunakan oleh pemilik bot.');
        }

        const { MongoClient } = require('mongodb');
        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase';
        const collectionName = 'settings';

        const newProfit = parseFloat(q);
        if (isNaN(newProfit) || newProfit < 0) {
          return reply('Profit tidak valid. Masukkan nilai dalam format angka, contoh: 10 untuk 10%.');
        }

        try {
          await client.connect();
          const db = client.db(dbName);
          const collection = db.collection(collectionName);

          // Update atau masukkan profit ke database
          await collection.updateOne(
            { setting: 'profit' },
            { $set: { value: newProfit } },
            { upsert: true } // Buat dokumen jika belum ada
          );

          reply(`Profit berhasil diatur menjadi ${newProfit}%.`);
        } catch (error) {
          console.error('Error:', error);
          reply('Terjadi kesalahan saat mengatur profit.');
        } finally {
          // await client.close();
        }
      }
        break;

      case 'buynokos': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat();
        if (!q) return reply(`Masukkan ID service\nUntuk mengecek service ID, bisa ketik *.listapk*`);

        const { MongoClient } = require('mongodb');
        const axios = require('axios');
        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase';
        const collectionName = 'userPoints';

        try {
          await client.connect();
          const db = client.db(dbName);
          const collection = db.collection(collectionName);

          // Ambil data harga service dari API
          const cekhar = await fetchJson(`https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=services&country=`);
          const service = cekhar.data.find(item => item.id == q);

          if (!service) {
            return reply('Service ID tidak ditemukan.');
          }

          const price = parseInt(service.price);

          // Ambil nilai profit dari database
          const settingsCollection = db.collection('settings');
          const profitSetting = await settingsCollection.findOne({ setting: 'profit' });
          const profitPercentage = profitSetting?.value || 0; // Default profit = 0 jika tidak ditemukan
          const profit = Math.ceil(price * (profitPercentage / 100));

          // Hitung harga akhir (termasuk profit)
          const finalPrice = price + profit;

          // Periksa saldo pengguna
          const userNumber = sender.split('@')[0];
          const user = await collection.findOne({ number: userNumber });

          if (!user || user.balance < finalPrice) {
            return reply(
              `Yahh, saldo kamu kurang nih kak untuk membeli nokos dengan harga Rp${finalPrice} (termasuk ppn Rp${profit}).\n\n` +
              `Silahkan ketik *#deposit* untuk menambahkan saldo Anda 😊`
            );
          }

          // Pesan API untuk melakukan order
          const config = {
            method: 'POST',
            url: `https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=order&service=${q}&operator=any`,
          };

          const response = await axios(config);

          if (response.data.status == false) {
            return reply(JSON.stringify(response.data.data.msg, null, '\t'));
          }

          if (response.data.status == true) {
            // Kirim detail pembelian ke pengguna
            reply(
              `♥︎  ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗠𝗘𝗠𝗕𝗨𝗔𝗧 𝗡𝗢𝗠𝗢𝗥 ☽ˊˎ-\n` +
              `┣❏ *🏷️ ID TRANSAKSI:* ${response.data.data.id}\n` +
              `┣❏ *💰 HARGA:* Rp ${finalPrice}\n` +
              `┣❏ *📟 NUMBER:* ${response.data.data.number}\n` +
              `┣❏ *🛠️ SERVICE ID:* ${response.data.data.service_id}\n` +
              `┣❏ *📛 NAMA APLIKASI:* ${response.data.data.service_name}\n` +
              `┣❏ *📍 OPERATOR:* ${response.data.data.operator}\n` +
              `┗━━━━━━━━━━━━━━━━━━❍\n\n` +
              `> Note:\n` +
              `1. Jika ada masalah dengan nomor, ketik *.batal* ${response.data.data.id}.\n` +
              `2. Untuk mengecek SMS, ketik *.ceksms* ${response.data.data.id}.\n` +
              `3. Jika *.ceksms* error, silakan ketik *.resend* ${response.data.data.id}.`
            );

            // Kirim pesan ke owner
            aspir.sendMessage(`${global.ownerNumber}`, {
              text: `♥︎  ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗠𝗘𝗠𝗕𝗨𝗔𝗧 𝗡𝗢𝗠𝗢𝗥 ☽ˊˎ-\n` +
                `┣❏ *🏷️ ID TRANSAKSI:* ${response.data.data.id}\n` +
                `┣❏ *💰 HARGA:* Rp ${finalPrice}\n` +
                `┣❏ *📟 NUMBER:* ${response.data.data.number}\n` +
                `┣❏ *🛠️ SERVICE ID:* ${response.data.data.service_id}\n` +
                `┣❏ *📛 NAMA APLIKASI:* ${response.data.data.service_name}\n` +
                `┗━━━━━━━━━━━━━━━━━━❍`,
            }, { quoted: m });

            // Kurangi saldo pengguna di database
            await collection.updateOne(
              { number: userNumber },
              { $inc: { balance: -finalPrice } }
            );

            // Tambahkan profit ke saldo owner
            const ownerNumber = global.ownenumber.replace(/[^0-9]/g, '');
            const owner = await collection.findOne({ number: ownerNumber });

            if (owner) {
              await collection.updateOne(
                { number: ownerNumber },
                { $inc: { balance: profit } }
              );
            } else {
              await collection.insertOne({
                number: ownerNumber,
                name: "Owner",
                balance: profit,
              });
            }
          }
        } catch (error) {
          console.error('Error:', error);
          reply('Terjadi kesalahan saat memproses permintaan.');
        } finally {
          // await client.close();
        }
      }
        break;

      case 'listapk': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat();

        // Validasi input (negara harus diisi)
        if (!q) {
          return m.reply(
            `Masukkan nama negara dengan format:\n\n` +
            `*#${command} [nama negara]*\n\n` +
            `Untuk melihat daftar negara yang tersedia, ketik: *#negara*`
          );
        }

        try {
          // Panggil API VirtuSim untuk mendapatkan daftar aplikasi
          const response = await fetchJson(
            `https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=services&country=${q}`
          );

          // Periksa apakah respons berhasil
          if (!response.status) {
            const errorMsg = response.data?.msg || 'Terjadi kesalahan pada API.';
            return m.reply(`Gagal: ${errorMsg}`);
          }

          // Validasi data respons yang berhasil
          const services = response.data;
          if (!services || !Array.isArray(services)) {
            return m.reply(
              `Data tidak valid atau respons dari API salah.\n` +
              `Silakan coba lagi nanti.`
            );
          }

          // Jika tidak ada data, kirim pesan error
          if (services.length === 0) {
            return m.reply(
              `Tidak ada aplikasi yang tersedia untuk negara *${q}*.\n` +
              `Silakan periksa kembali nama negara atau coba negara lain.`
            );
          }

          // Ambil nilai profit dari database
          const { MongoClient } = require('mongodb');
          const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
          const client = new MongoClient(uri);
          const dbName = 'myDatabase';
          const collectionName = 'settings';

          let profit = 0;
          try {
            await client.connect();
            const db = client.db(dbName);
            const settings = await db.collection(collectionName).findOne({ setting: 'profit' });
            profit = settings?.value || 0; // Default profit = 0 jika tidak ada di database
          } catch (dbError) {
            console.error('Database error:', dbError);
          } finally {
            // await client.close();
          }

          // Format daftar aplikasi menjadi teks
          let teks = `*🛍️ DAFTAR APLIKASI YANG TERSEDIA UNTUK NEGARA ${q.toUpperCase()}*\n\n`;
          services.forEach((item, index) => {
            const adjustedPrice = Math.ceil(item.price * (1 + profit / 100));
            teks += `*${index + 1}. ${item.name}*\n`;
            teks += `ID Layanan: ${item.id}\n`;
            teks += `Harga: Rp ${adjustedPrice}\n`;
            teks += `Tersedia: ${item.tersedia}\n`;
            teks += `Kategori: ${item.category}\n\n`;
          });

          // Kirim pesan daftar aplikasi dengan thumbnail
          await aspir.sendMessage(from, {
            image: { url: "https://pomf2.lain.la/f/wxb2jr8e.jpg" },
            caption: teks
          });
        } catch (error) {
          console.error('Error:', error);
          m.reply(
            `Terjadi kesalahan saat mengambil data aplikasi untuk negara *${q}*.\n` +
            `Silakan coba lagi nanti atau hubungi admin jika masalah berlanjut.`
          );
        }
      }
        break;

      case 'negara':
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        reply(`*--BERIKUT NEGARA YANG TERSEDIA--*
  
›  australia
›  brazil
›  china
›  colombia
›  england
›  france
›  germany
›  india
›  indonesia
›  malaysia
›  netherland
›  philippine
›  russia
›  thailand
›  turkey
›  usa      `)
        break

      case 'ceksms': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat();
        if (!isPremium) return onlyPrem()
        if (!q) return reply(`_*Note*_ :\n1. Masukan Id Transaksi anda\n2. Id Pesanan Bisa Di cek Saat Transaksi`)
        const axios = require("axios");
        var config = {
          method: 'GET',
          url: 'https://virtusim.com/api/json.php?api_key=' + apikeyVirtuSim + '&action=status&id=' + q
        }
        axios(config)
          .then(function (response) {
            if (response.data.status == false) return reply(JSON.stringify(response.data.data.msg, null, '\t'));
            if (response.data.status == true) {
              reply(`♥︎ ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗦𝗧𝗔𝗧𝗨𝗦 𝗦𝗠𝗦 ☽ˊˎ-
┣❏ *🏷️ ID:* ${response.data.data.id}
┣❏ *✉️ SMS:* ${response.data.data.sms}
┣❏ *📂 STATUS:* ${response.data.data.status}
┣❏ *📟 NUMBER:* ${response.data.data.number}
┣❏ *📛 SERVICE NAME:* ${response.data.data.service_name}
┗━━━━━━━━━━━━━━━━━━❍

> Note :
1. Jika 5 Mnit Otp Belum Masuk Silahkan Ketik *.batal* ${response.data.data.id}`)
            }
          })
          .catch(function (error) {
            // Penanganan kesalahan jika ada
            console.error('Error:', error);
            reply(JSON.stringify(error, null, '\t'));
          });
      }
        break

      case 'cekapk': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat();

        let s = q.split('-');
        let a = s[0]; // Nama aplikasi
        let n = s[1]; // Nama negara

        // Validasi input
        if (!a || !n) {
          return reply(
            `Gunakan kata command: ${prefix + command} Apk-Negara\n` +
            `Contoh: ${prefix + command} Whatsapp-Indonesia\n\n` +
            `_Untuk Isian Apk, Mohon gunakan huruf besar di awal, seterusnya harus huruf kecil_\n\n` +
            `Untuk cek negara yang tersedia ketik #negara`
          );
        }

        try {
          // Panggil API
          var response = await fetchJson(
            `https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=services&country=${n}`
          );

          // Periksa respons API
          if (!response || !response.data) {
            return reply(`Terjadi kesalahan saat mengambil data. Silakan coba lagi.`);
          }

          if (response.status === false) {
            return reply(`Layanan tidak tersedia untuk negara ${n}`);
          }

          // Cari aplikasi berdasarkan nama
          const foundApp = response.data.find((item) => item.name === a);

          if (!foundApp) {
            return reply(`Aplikasi *${a}* tidak ditemukan untuk negara *${n}*.`);
          }

          // Ambil nilai profit dari database
          const { MongoClient } = require('mongodb');
          const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
          const client = new MongoClient(uri);
          const dbName = 'myDatabase';
          const collectionName = 'settings';

          let profit = 0;
          try {
            await client.connect();
            const db = client.db(dbName);
            const settings = await db.collection(collectionName).findOne({ setting: 'profit' });
            profit = settings?.value || 0; // Default profit = 0 jika tidak ada di database
          } catch (dbError) {
            console.error('Database error:', dbError);
          } finally {
            // await client.close();
          }

          // Hitung harga dengan profit
          const adjustedPrice = Math.ceil(foundApp.price * (1 + profit / 100));

          // Format pesan hasil
          reply(
            `*♥︎  ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 📍𝗛𝗔𝗥𝗚𝗔  *${q.toUpperCase()}* ☽ˊˎ-\n` +
            `┣❏ 📝 *ID:* ${foundApp.id}\n` +
            `┣❏ 🛍️ *Apk:* ${foundApp.name}\n` +
            `┣❏ 🏷️ *Harga:* Rp ${adjustedPrice}\n` +
            `┣❏ 🛒 *Tersedia:* ${foundApp.tersedia}\n` +
            `┗━━━━━━━━━━━━━━━━━━❍\n` +
            `> Cara Order: \n` +
            `1. Lihat Id Aplikasi yg ber emoji 📝\n` +
            `2. Ketik buynokos + id aplikasi\n` +
            `3. Kalau Sudah Ketik Ceksms\n` +
            `4. Kurang Paham? ketik .owner`
          );
        } catch (error) {
          console.error('Error:', error);
          reply(
            `Terjadi kesalahan:\n${JSON.stringify(error, null, 2)}\n\n` +
            `_Silahkan lapor ke owner jika ada masalah, ketik #owner untuk melaporkan._`
          );
        }
      }
        break;

      case 'batal': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat();

        if (!q) {
          return reply(
            `*Note:*\n` +
            `1. Masukan ID Transaksi anda.\n` +
            `2. ID Pesanan dapat dicek saat transaksi.`
          );
        }

        const axios = require('axios');
        const { MongoClient } = require('mongodb');
        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase';
        const collectionName = 'userPoints';

        try {
          // Validasi variabel `sender`
          const targetNumber = sender ? sender.replace(/[^0-9]/g, '') : null;

          if (!targetNumber) {
            return reply('Nomor pengirim tidak valid.');
          }

          // Konfigurasi permintaan API
          const config = {
            method: 'GET',
            url: `https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=set_status&id=${q}&status=2`,
          };

          // Panggil API untuk membatalkan transaksi
          const response = await axios(config);

          if (!response.data) {
            return reply('Tidak ada respons dari API.');
          }

          if (response.data.status === false) {
            return reply(
              `♥︎ ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗦𝗧𝗔𝗧𝗨𝗦 𝗖𝗔𝗡𝗖𝗘𝗟 ☽ˊˎ-\n` +
              `┣❏ *🏷️ID:* ${response.data.data?.id || 'Tidak Tersedia'}\n` +
              `┣❏ *💌 PESAN:* ${response.data.msg || 'Tidak Tersedia'}\n` +
              `┣❏ *📛NAMA APLIKASI:* ${response.data.data?.service_name || 'Tidak Tersedia'}\n` +
              `┗━━━━━━━━━━━━━━━━━━❍`
            );
          }

          if (response.data.status === true) {
            const serviceName = response.data.data?.service_name || '';

            // Ambil data harga dan profit dari API VirtuSim
            const cekser = await fetchJson(
              `https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=services&country=`
            );

            if (!cekser || !cekser.data) {
              return reply('Gagal mendapatkan data harga aplikasi.');
            }

            const service = cekser.data.find((item) => item.name === serviceName);

            if (!service) {
              return reply('Layanan tidak ditemukan.');
            }

            const price = parseInt(service.price); // Harga aplikasi

            // Hubungkan ke database MongoDB
            await client.connect();
            const db = client.db(dbName);
            const collection = db.collection(collectionName);

            // Ambil nilai profit dari database
            const settingsCollection = db.collection('settings');
            const profitSetting = await settingsCollection.findOne({ setting: 'profit' });
            const profitPercentage = profitSetting?.value || 0; // Default profit = 0 jika tidak ditemukan
            const profit = Math.ceil(price * (profitPercentage / 100));
            const refundAmount = price;

            // Tambahkan saldo pengguna
            const user = await collection.findOne({ number: targetNumber });

            if (user) {
              await collection.updateOne(
                { number: targetNumber },
                { $inc: { balance: refundAmount } }
              );
            } else {
              await collection.insertOne({
                number: targetNumber,
                name: "Pengguna Baru", // Default name
                balance: refundAmount,
              });
            }

            // Validasi variabel `global.ownerNumber`
            const ownerNumber = global?.ownernumber?.replace(/[^0-9]/g, '') || null;

            if (ownerNumber) {
              const owner = await collection.findOne({ number: ownerNumber });

              if (owner && profit > 0) {
                await collection.updateOne(
                  { number: ownerNumber },
                  { $inc: { balance: -profit } }
                );
              }
            } else {
              console.warn('Owner number tidak ditemukan atau tidak valid.');
            }

            // Kirim pesan sukses
            aspir.sendMessage(
              from,
              {
                text: `♥︎ ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗦𝗧𝗔𝗧𝗨𝗦 𝗖𝗔𝗡𝗖𝗘𝗟 ☽ˊˎ-\n` +
                  `┣❏ *🏷️ID:* ${response.data.data.id}\n` +
                  `┣❏ *💌 PESAN:* ${response.data.msg}\n` +
                  `┣❏ *📛NAMA APLIKASI:* ${response.data.data.service_name}\n` +
                  `┗━━━━━━━━━━━━━━━━━━❍\n\n` +
                  `*POINT DITAMBAHKAN!*\nNomor: ${targetNumber}\nSaldo: Rp. ${toRupiah(refundAmount)}\n\n` +
                  `> Note: \n1. Mohon bilang ke Owner untuk mengembalikan saldo anda.\n2. Nomor Owner: Ketik *.owner*`,
              },
              { quoted: m }
            );
          }
        } catch (error) {
          console.error('Error:', error);
          reply(
            `Terjadi kesalahan:\n${error.message || 'Tidak diketahui'}\n\n` +
            `_Silahkan lapor ke owner jika ada masalah, ketik #owner untuk melaporkan._`
          );
        } finally {
          // await client.close();
        }
      }
        break;

      case 'sendsms': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat();
        if (!q) return reply(`*Note :*\n1. Masukan Id Transaksi anda\n2. Id Pesanan Bisa Di cek Saat Transaksi`)
        const axios = require("axios");
        var config = {
          method: 'GET',
          url: 'https://virtusim.com/api/json.php?api_key=' + apikeyVirtuSim + '&action=set_status&id=' + q + '&status=1'
        }
        axios(config)
          .then(function (response) {
            if (response.data.status == false) return reply(`♥︎ ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗦𝗧𝗔𝗧𝗨𝗦 𝗖𝗔𝗡𝗖𝗘𝗟 ☽ˊˎ-
┣❏ *🏷️ ID:* ${response.data.data.id}
┣❏ *💌 PESAN:* ${response.data.msg}
┣❏ *📛NAMA APLIKASI:* ${response.data.data.service_name}
┗━━━━━━━━━━━━━━━━━━❍

> Note :\n1. Silahkan ketik #resend  ${response.data.data.id} Untuk mengirim ulang sms`)
            if (response.data.status == true) {
              reply(`♥︎ ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗦𝗧𝗔𝗧𝗨𝗦 𝗖𝗔𝗡𝗖𝗘𝗟 ☽ˊˎ-
┣❏ *🏷️ ID:* ${response.data.data.id}
┣❏ *💌 PESAN:* ${response.data.msg}
┣❏ *📛 NAMA APLIKASI:* ${response.data.data.service_name}
┗━━━━━━━━━━━━━━━━━━❍

> Note :\n1. Silahkan gunakan kata command .*ceksms* ${response.data.data.id} untuk mengecek sms\n2. Jikalau sms masih blom bisa, silahkan ketik *.resend* ${response.data.data.id} `)
            }
          })
          .catch(function (error) {
            // Penanganan kesalahan jika ada
            console.error('Error:', error);
            reply(JSON.stringify(error, null, '\t'));
          });
      }
        break

      case 'resend': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat();
        if (!q) return reply(`*Note :*\n1. Masukan Id Transaksi anda\n2. Id Pesanan Bisa Di cek Saat Transaksi`)
        const axios = require("axios");
        var config = {
          method: 'GET',
          url: 'https://virtusim.com/api/json.php?api_key=' + apikeyVirtuSim + '&action=set_status&id=' + q + '&status=3'
        }
        axios(config)
          .then(function (response) {
            if (response.data.status == false) return reply(`♥︎ ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗠𝗘𝗡𝗚𝗨𝗕𝗔𝗛 𝗦𝗠𝗦☽ˊˎ-
┣❏ *🏷️ ID:* ${response.data.data.id}
┣❏ *💌 PESAN:* ${response.data.msg}
┣❏ *📛 NAMA APLIKASI:* ${response.data.data.service_name}
┗━━━━━━━━━━━━━━━━━━❍

> Note :\n1. Silahkan tunggu beberapa saat, dan coba lagi`)
            if (response.data.status == true) {
              reply(`♥︎ ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗠𝗘𝗡𝗚𝗨𝗕𝗔𝗛 𝗦𝗠𝗦☽ˊˎ-
┣❏ *🏷️ ID:* ${response.data.data.id}
┣❏ *💌 PESAN:* ${response.data.msg}
┣❏ *📛 NAMA APLIKASI:* ${response.data.data.service_name}
┗━━━━━━━━━━━━━━━━━━❍

> Note :\n1. Silahkan ketik *.ceksms* ${response.data.data.id}  untuk cek sms otp`)
            }
          })
          .catch(function (error) {
            // Penanganan kesalahan jika ada
            console.error('Error:', error);
            reply(JSON.stringify(error, null, '\t'));
          });
      }
        break

      case 'nokos_telkomsel': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat();
        if (!q) return reply(`Masukkan ID service\nUntuk mengecek service ID, bisa ketik *.listapk*`);

        const { MongoClient } = require('mongodb');
        const axios = require('axios');

        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase';
        const collectionName = 'userPoints';

        try {
          // Hubungkan ke MongoDB
          await client.connect();
          const db = client.db(dbName);
          const collection = db.collection(collectionName);

          // Ambil data harga dari API
          const cekhar = await fetchJson(`https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=services&country=`);
          const service = cekhar.data.find(item => item.id == q);

          if (!service) {
            return reply('Service ID tidak ditemukan.');
          }

          const price = parseInt(service.price);

          // Ambil nilai profit dari database
          const settingsCollection = db.collection('settings');
          const profitSetting = await settingsCollection.findOne({ setting: 'profit' });
          const profitPercentage = profitSetting?.value || 0; // Default profit = 0 jika tidak ditemukan
          const profit = Math.ceil(price * (profitPercentage / 100));

          // Hitung harga akhir (termasuk profit)
          const finalPrice = price + profit;

          // Cek poin pengguna di database
          const userNumber = sender.split('@')[0];
          const user = await collection.findOne({ number: userNumber });

          if (!user || user.points < finalPrice) {
            return reply(
              `Yahh, poin kamu kurang nih kak untuk membeli nokos dengan harga ${finalPrice} (termasuk ppn Rp${profit}).\n\n` +
              `Silakan ketik *${prefix}tambahpoin* untuk menambahkan poin Anda ??`
            );
          }

          // Proses pemesanan nomor
          const config = {
            method: 'POST',
            url: `https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=order&service=${q}&operator=telkomsel`
          };

          const response = await axios(config);

          if (!response.data.status) {
            return reply(JSON.stringify(response.data.data.msg, null, '\t'));
          }

          if (response.data.status) {
            // Kirim detail pembelian ke pengguna
            reply(
              `♥︎  ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗠𝗘𝗠𝗕𝗨𝗔𝗧 𝗡𝗢𝗠𝗢𝗥 ☽ˊˎ-\n` +
              `┣❏ *🏷️ ID TRANSAKSI:* ${response.data.data.id}\n` +
              `┣❏ *💰 HARGA:* ${finalPrice} poin\n` +
              `┣❏ *📟 NUMBER:* ${response.data.data.number}\n` +
              `┣❏ *🛠️ SERVICE ID:* ${response.data.data.service_id}\n` +
              `┣❏ *📍 OPERATOR:* ${response.data.data.operator}\n` +
              `┣❏ *📛 SERVICE NAME:* ${response.data.data.service_name}\n` +
              `┗━━━━━━━━━━━━━━━━━━❍\n\n` +
              `> Note :\n` +
              `1. Jika ada masalah dengan nomor, ketik *.batal* ${response.data.data.id}\n` +
              `2. Cara cek SMS, ketik *.ceksms* ${response.data.data.id}\n` +
              `3. Kalau *.ceksms* error, silakan ketik *.resend* ${response.data.data.id}`
            );

            // Kurangi poin pengguna di database
            await collection.updateOne(
              { number: userNumber },
              { $inc: { points: -finalPrice } }
            );

            // Tambahkan profit ke saldo owner
            const ownerNumber = global.ownerNumber.replace(/[^0-9]/g, '');
            const owner = await collection.findOne({ number: ownerNumber });

            if (owner) {
              await collection.updateOne(
                { number: ownerNumber },
                { $inc: { points: profit } }
              );
            } else {
              await collection.insertOne({
                number: ownerNumber,
                name: "Owner",
                points: profit,
              });
            }
          }
        } catch (error) {
          console.error('Error:', error);
          reply('Terjadi kesalahan saat memproses permintaan.');
        } finally {
          // await client.close();
        }
      }
        break;

      case 'nokos_indosat': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat();
        if (!q) return reply(`Masukkan ID service\nUntuk mengecek service ID, bisa ketik *.listapk*`);

        const { MongoClient } = require('mongodb');
        const axios = require('axios');

        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase';
        const collectionName = 'userPoints';

        try {
          // Hubungkan ke MongoDB
          await client.connect();
          const db = client.db(dbName);
          const collection = db.collection(collectionName);

          // Ambil data harga dari API
          const cekhar = await fetchJson(`https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=services&country=`);
          const service = cekhar.data.find(item => item.id == q);

          if (!service) {
            return reply('Service ID tidak ditemukan.');
          }

          const price = parseInt(service.price);

          // Ambil nilai profit dari database
          const settingsCollection = db.collection('settings');
          const profitSetting = await settingsCollection.findOne({ setting: 'profit' });
          const profitPercentage = profitSetting?.value || 0; // Default profit = 0 jika tidak ditemukan
          const profit = Math.ceil(price * (profitPercentage / 100));

          // Hitung harga akhir (termasuk profit)
          const finalPrice = price + profit;

          // Cek poin pengguna di database
          const userNumber = sender.split('@')[0];
          const user = await collection.findOne({ number: userNumber });

          if (!user || user.points < finalPrice) {
            return reply(
              `Yahh, poin kamu kurang nih kak untuk membeli nokos dengan harga ${finalPrice} (termasuk ppn Rp${profit}).\n\n` +
              `Silakan ketik *${prefix}tambahpoin* untuk menambahkan poin Anda 😊`
            );
          }

          // Proses pemesanan nomor
          const config = {
            method: 'POST',
            url: `https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=order&service=${q}&operator=indosat`
          };

          const response = await axios(config);

          if (!response.data.status) {
            return reply(JSON.stringify(response.data.data.msg, null, '\t'));
          }

          if (response.data.status) {
            // Kirim detail pembelian ke pengguna
            reply(
              `♥︎  ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗠𝗘𝗠𝗕𝗨𝗔𝗧 𝗡𝗢𝗠𝗢𝗥 ☽ˊˎ-\n` +
              `┣❏ *🏷️ ID TRANSAKSI:* ${response.data.data.id}\n` +
              `┣❏ *💰 HARGA:* ${finalPrice} poin\n` +
              `┣❏ *📟 NUMBER:* ${response.data.data.number}\n` +
              `┣❏ *🛠️ SERVICE ID:* ${response.data.data.service_id}\n` +
              `┣❏ *📍 OPERATOR:* ${response.data.data.operator}\n` +
              `┣❏ *📛 SERVICE NAME:* ${response.data.data.service_name}\n` +
              `┗━━━━━━━━━━━━━━━━━━❍\n\n` +
              `> Note :\n` +
              `1. Jika ada masalah dengan nomor, ketik *.batal* ${response.data.data.id}\n` +
              `2. Cara cek SMS, ketik *.ceksms* ${response.data.data.id}\n` +
              `3. Kalau *.ceksms* error, silakan ketik *.resend* ${response.data.data.id}`
            );

            // Kurangi poin pengguna di database
            await collection.updateOne(
              { number: userNumber },
              { $inc: { points: -finalPrice } }
            );

            // Tambahkan profit ke saldo owner
            const ownerNumber = global.ownerNumber.replace(/[^0-9]/g, '');
            const owner = await collection.findOne({ number: ownerNumber });

            if (owner) {
              await collection.updateOne(
                { number: ownerNumber },
                { $inc: { points: profit } }
              );
            } else {
              await collection.insertOne({
                number: ownerNumber,
                name: "Owner",
                points: profit,
              });
            }
          }
        } catch (error) {
          console.error('Error:', error);
          reply('Terjadi kesalahan saat memproses permintaan.');
        } finally {
          // await client.close();
        }
      }
        break;

      case 'nokos_axis': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat();
        if (!q) return reply(`Masukkan ID service\nUntuk mengecek service ID, bisa ketik *.listapk*`);

        const { MongoClient } = require('mongodb');
        const axios = require('axios');

        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase';
        const collectionName = 'userPoints';

        try {
          // Hubungkan ke MongoDB
          await client.connect();
          const db = client.db(dbName);
          const collection = db.collection(collectionName);

          // Ambil data harga dari API
          const cekhar = await fetchJson(`https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=services&country=`);
          const service = cekhar.data.find(item => item.id == q);

          if (!service) {
            return reply('Service ID tidak ditemukan.');
          }

          const price = parseInt(service.price);

          // Ambil nilai profit dari database
          const settingsCollection = db.collection('settings');
          const profitSetting = await settingsCollection.findOne({ setting: 'profit' });
          const profitPercentage = profitSetting?.value || 0; // Default profit = 0 jika tidak ditemukan
          const profit = Math.ceil(price * (profitPercentage / 100));

          // Hitung harga akhir (termasuk profit)
          const finalPrice = price + profit;

          // Cek poin pengguna di database
          const userNumber = sender.split('@')[0];
          const user = await collection.findOne({ number: userNumber });

          if (!user || user.points < finalPrice) {
            return reply(
              `Yahh, poin kamu kurang nih kak untuk membeli nokos dengan harga ${finalPrice} (termasuk ppn Rp${profit}).\n\n` +
              `Silakan ketik *${prefix}tambahpoin* untuk menambahkan poin Anda 😊`
            );
          }

          // Proses pemesanan nomor
          const config = {
            method: 'POST',
            url: `https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=order&service=${q}&operator=axis`
          };

          const response = await axios(config);

          if (!response.data.status) {
            return reply(JSON.stringify(response.data.data.msg, null, '\t'));
          }

          if (response.data.status) {
            // Kirim detail pembelian ke pengguna
            reply(
              `♥︎  ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗠𝗘𝗠𝗕𝗨𝗔𝗧 𝗡𝗢𝗠𝗢𝗥 ☽ˊˎ-\n` +
              `┣❏ *🏷️ ID TRANSAKSI:* ${response.data.data.id}\n` +
              `┣❏ *💰 HARGA:* ${finalPrice} poin\n` +
              `┣❏ *📟 NUMBER:* ${response.data.data.number}\n` +
              `┣❏ *🛠️ SERVICE ID:* ${response.data.data.service_id}\n` +
              `┣❏ *📍 OPERATOR:* ${response.data.data.operator}\n` +
              `┣❏ *📛 SERVICE NAME:* ${response.data.data.service_name}\n` +
              `┗━━━━━━━━━━━━━━━━━━❍\n\n` +
              `> Note :\n` +
              `1. Jika ada masalah dengan nomor, ketik *.batal* ${response.data.data.id}\n` +
              `2. Cara cek SMS, ketik *.ceksms* ${response.data.data.id}\n` +
              `3. Kalau *.ceksms* error, silakan ketik *.resend* ${response.data.data.id}`
            );

            // Kurangi poin pengguna di database
            await collection.updateOne(
              { number: userNumber },
              { $inc: { points: -finalPrice } }
            );

            // Tambahkan profit ke saldo owner
            const ownerNumber = global.ownerNumber.replace(/[^0-9]/g, '');
            const owner = await collection.findOne({ number: ownerNumber });

            if (owner) {
              await collection.updateOne(
                { number: ownerNumber },
                { $inc: { points: profit } }
              );
            } else {
              await collection.insertOne({
                number: ownerNumber,
                name: "Owner",
                points: profit,
              });
            }
          }
        } catch (error) {
          console.error('Error:', error);
          reply('Terjadi kesalahan saat memproses permintaan.');
        } finally {
          // await client.close();
        }
      }
        break;

      case 'nokos_three': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat();
        if (!q) return reply(`Masukkan ID service\nUntuk mengecek service ID, bisa ketik *.listapk*`);

        const { MongoClient } = require('mongodb');
        const axios = require('axios');

        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase';
        const collectionName = 'userPoints';

        try {
          // Hubungkan ke MongoDB
          await client.connect();
          const db = client.db(dbName);
          const collection = db.collection(collectionName);

          // Ambil data harga dari API
          const cekhar = await fetchJson(`https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=services&country=`);
          const service = cekhar.data.find(item => item.id == q);

          if (!service) {
            return reply('Service ID tidak ditemukan.');
          }

          const price = parseInt(service.price);

          // Ambil nilai profit dari database
          const settingsCollection = db.collection('settings');
          const profitSetting = await settingsCollection.findOne({ setting: 'profit' });
          const profitPercentage = profitSetting?.value || 0; // Default profit = 0 jika tidak ditemukan
          const profit = Math.ceil(price * (profitPercentage / 100));

          // Hitung harga akhir (termasuk profit)
          const finalPrice = price + profit;

          // Cek poin pengguna di database
          const userNumber = sender.split('@')[0];
          const user = await collection.findOne({ number: userNumber });

          if (!user || user.points < finalPrice) {
            return reply(
              `Yahh, poin kamu kurang nih kak untuk membeli nokos dengan harga ${finalPrice} (termasuk ppn Rp${profit}).\n\n` +
              `Silakan ketik *${prefix}tambahpoin* untuk menambahkan poin Anda 😊`
            );
          }

          // Proses pemesanan nomor
          const config = {
            method: 'POST',
            url: `https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=order&service=${q}&operator=three`
          };

          const response = await axios(config);

          if (!response.data.status) {
            return reply(JSON.stringify(response.data.data.msg, null, '\t'));
          }

          if (response.data.status) {
            // Kirim detail pembelian ke pengguna
            reply(
              `♥︎  ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗠𝗘𝗠𝗕𝗨𝗔𝗧 𝗡𝗢𝗠𝗢𝗥 ☽ˊˎ-\n` +
              `┣❏ *🏷️ ID TRANSAKSI:* ${response.data.data.id}\n` +
              `┣❏ *💰 HARGA:* ${finalPrice} poin\n` +
              `┣❏ *📟 NUMBER:* ${response.data.data.number}\n` +
              `┣❏ *🛠️ SERVICE ID:* ${response.data.data.service_id}\n` +
              `┣❏ *📍 OPERATOR:* ${response.data.data.operator}\n` +
              `┣❏ *📛 SERVICE NAME:* ${response.data.data.service_name}\n` +
              `┗━━━━━━━━━━━━━━━━━━❍\n\n` +
              `> Note :\n` +
              `1. Jika ada masalah dengan nomor, ketik *.batal* ${response.data.data.id}\n` +
              `2. Cara cek SMS, ketik *.ceksms* ${response.data.data.id}\n` +
              `3. Kalau *.ceksms* error, silakan ketik *.resend* ${response.data.data.id}`
            );

            // Kurangi poin pengguna di database
            await collection.updateOne(
              { number: userNumber },
              { $inc: { points: -finalPrice } }
            );

            // Tambahkan profit ke saldo owner
            const ownerNumber = global.ownerNumber.replace(/[^0-9]/g, '');
            const owner = await collection.findOne({ number: ownerNumber });

            if (owner) {
              await collection.updateOne(
                { number: ownerNumber },
                { $inc: { points: profit } }
              );
            } else {
              await collection.insertOne({
                number: ownerNumber,
                name: "Owner",
                points: profit,
              });
            }
          }
        } catch (error) {
          console.error('Error:', error);
          reply('Terjadi kesalahan saat memproses permintaan.');
        } finally {
          // await client.close();
        }
      }
        break;

      case 'nokos_smartfren': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isPc) return onlyPrivat();
        if (!q) return reply(`Masukkan ID service\nUntuk mengecek service ID, bisa ketik *.listapk*`);

        const { MongoClient } = require('mongodb');
        const axios = require('axios');

        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira';
        const client = new MongoClient(uri);
        const dbName = 'myDatabase';
        const collectionName = 'userPoints';

        try {
          // Hubungkan ke MongoDB
          await client.connect();
          const db = client.db(dbName);
          const collection = db.collection(collectionName);

          // Ambil data harga dari API
          const cekhar = await fetchJson(`https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=services&country=`);
          const service = cekhar.data.find(item => item.id == q);

          if (!service) {
            return reply('Service ID tidak ditemukan.');
          }

          const price = parseInt(service.price);

          // Ambil nilai profit dari database
          const settingsCollection = db.collection('settings');
          const profitSetting = await settingsCollection.findOne({ setting: 'profit' });
          const profitPercentage = profitSetting?.value || 0; // Default profit = 0 jika tidak ditemukan
          const profit = Math.ceil(price * (profitPercentage / 100));

          // Hitung harga akhir (termasuk profit)
          const finalPrice = price + profit;

          // Cek poin pengguna di database
          const userNumber = sender.split('@')[0];
          const user = await collection.findOne({ number: userNumber });

          if (!user || user.points < finalPrice) {
            return reply(
              `Yahh, poin kamu kurang nih kak untuk membeli nokos dengan harga ${finalPrice} (termasuk ppn Rp${profit}).\n\n` +
              `Silakan ketik *${prefix}tambahpoin* untuk menambahkan poin Anda 😊`
            );
          }

          // Proses pemesanan nomor
          const config = {
            method: 'POST',
            url: `https://virtusim.com/api/json.php?api_key=${apikeyVirtuSim}&action=order&service=${q}&operator=smartfren`
          };

          const response = await axios(config);

          if (!response.data.status) {
            return reply(JSON.stringify(response.data.data.msg, null, '\t'));
          }

          if (response.data.status) {
            // Kirim detail pembelian ke pengguna
            reply(
              `♥︎  ∩_._∩\n（˵• ֊ •˵)♥︎\n╭━∪━∪─☾ 𝗠𝗘𝗠𝗕𝗨𝗔𝗧 𝗡𝗢𝗠𝗢𝗥 ☽ˊˎ-\n` +
              `┣❏ *🏷️ ID TRANSAKSI:* ${response.data.data.id}\n` +
              `┣❏ *💰 HARGA:* ${finalPrice} poin\n` +
              `┣❏ *📟 NUMBER:* ${response.data.data.number}\n` +
              `┣❏ *🛠️ SERVICE ID:* ${response.data.data.service_id}\n` +
              `┣❏ *📍 OPERATOR:* ${response.data.data.operator}\n` +
              `┣❏ *📛 SERVICE NAME:* ${response.data.data.service_name}\n` +
              `┗━━━━━━━━━━━━━━━━━━❍\n\n` +
              `> Note :\n` +
              `1. Jika ada masalah dengan nomor, ketik *.batal* ${response.data.data.id}\n` +
              `2. Cara cek SMS, ketik *.ceksms* ${response.data.data.id}\n` +
              `3. Kalau *.ceksms* error, silakan ketik *.resend* ${response.data.data.id}`
            );

            // Kurangi poin pengguna di database
            await collection.updateOne(
              { number: userNumber },
              { $inc: { points: -finalPrice } }
            );

            // Tambahkan profit ke saldo owner
            const ownerNumber = global.ownerNumber.replace(/[^0-9]/g, '');
            const owner = await collection.findOne({ number: ownerNumber });

            if (owner) {
              await collection.updateOne(
                { number: ownerNumber },
                { $inc: { points: profit } }
              );
            } else {
              await collection.insertOne({
                number: ownerNumber,
                name: "Owner",
                points: profit,
              });
            }
          }
        } catch (error) {
          console.error('Error:', error);
          reply('Terjadi kesalahan saat memproses permintaan.');
        } finally {
          // await client.close();
        }
      }
        break;

      // === Others Menu

      case 'jadibot': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (isOwner && isPremium) {
          jadibot(aspir, m, m.chat)
        } else {
          m.reply('Fitur khusus owner dan premium!')
        }
      }
        break

      case 'stopjadibot': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (isOwner && isPremium) {
          m.reply('Sukses!')
          setTimeout(() => {
            stopjadibot(aspir, m, m.chat)
          }, 400)
        } else {
          m.reply('Fitur khusus owner dan premium!')
        }
      }
        break

      case 'listjadibot': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (isOwner && isPremium) {
          listjadibot(aspir, m)
        } else {
          m.reply('Fitur khusus owner dan premium!')
        }
      }
        break

      case 'ceknickff': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let ffnick = q.split(" ")[0]
        if (!ffnick) return m.reply(`ID FF nya mana?`)
        let nick1 = `${ffnick}`
        axios('https://ariepulsa.com/api/get-nickname-game', {
          method: 'POST',
          data: new URLSearchParams(Object.entries({
            api_key: ariekey,
            action: 'get-nickname-game',
            layanan: 'free-fire',
            target: nick1,
          }))
        }).then((res) => {
          if (res.data.status == false) {
            m.reply(`${res.data.data.pesan}`)
          }
          if (res.data.status == true) {
            m.reply(`── 「  *YOUR NICKNAME*  」 ──\n\nGame: FreeFire\nID Game: ${ffnick}\nNickName: ${res.data.data.nickname}\n\n© ${storename}`)
          }
        })
      }
        break

      case 'ceknickml': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        let mlidnick = q.split(" ")[0]
        let mlzonenick = q.split(" ")[1]
        if (!mlidnick) return m.reply(`ID ML nya mana?\nContoh: ${command} 12255668 1244`)
        if (!mlzonenick) return m.reply(`ID server nya mana?\nContoh: ${command} 12255668 1244`)
        let nickid = `${mlidnick}`
        let nickzone = `${mlzonenick}`
        axios('https://ariepulsa.com/api/get-nickname-game', {
          method: 'POST',
          data: new URLSearchParams(Object.entries({
            api_key: ariekey,
            action: 'get-nickname-game',
            layanan: 'mobile-legends',
            target: nickid,
            no_meter: nickzone,
          }))
        }).then((res) => {
          if (res.data.status == false) {
            m.reply(`${res.data.data.pesan}`)
          }
          if (res.data.status == true) {
            m.reply(`── 「  *YOUR NICKNAME*  」 ──\n\nGame: Mobile Lengeds\nID Game: ${mlidnick}\nServer: (${mlzonenick})\nNickName: ${res.data.data.nickname}\n\n© ${storename}`)
          }
        })
      }
        break

      case 'hd':
      case 'hdr':
      case 'hdimg':
      case 'remini':
      case 'enhance': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!/image/.test(mime)) return m.reply(`Kirim/kutip gambar dengan caption ${command}`)
        await preact();

        let media;
        try {
          const {
            remini
          } = require('./lib/general/scrape');
          media = await quoted.download();
          let proses = await remini(media, "enhance");
          aspir.sendMessage(m.chat, {
            image: proses,
            caption: 'Sukses'
          }, {
            quoted: m
          });
        } catch (err) {
          try {
            if (!media) media = await quoted.download()
            let url = await uploadToPomf(media)
            aspir.sendMessage(m.chat, {
              image: {
                url: `https://ai.xterm.codes/api/tools/remini?url=${url}&key=Fourstore`
              },
              caption: 'Sukses'
            }, {
              quoted: m
            });
          } catch (err) {
            m.reply('Error saat mengirim gambar: ' + err.message);
          }
        }
      }
        break;

      case 'recolor': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!/image/.test(mime)) return m.reply(`Kirim/kutip gambar dengan caption ${command}`)
        await preact()
        const {
          remini
        } = require('./lib/general/scrape')
        let media = await quoted.download()
        let proses = await remini(media, "recolor");
        aspir.sendMessage(m.chat, {
          image: proses,
          caption: 'Sukses'
        }, {
          quoted: m
        })
      }
        break

      case 'dehaze': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!/image/.test(mime)) return m.reply(`Kirim/kutip gambar dengan caption ${command}`)
        await preact()
        const {
          remini
        } = require('./lib/general/scrape')
        let media = await quoted.download()
        let proses = await remini(media, "dehaze");
        aspir.sendMessage(m.chat, {
          image: proses,
          caption: 'Sukses'
        }, {
          quoted: m
        })
      }
        break

      case 'tourl': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!/image/.test(mime) && !/video/.test(mime) && !/audio/.test(mime) && !/webp/.test(mime)) return m.reply('Harus berupa vidio, gambar, audio, stiker')
        let media = await aspir.downloadAndSaveMediaMessage(quoted)
        preact()

        try {
          let url = await uploadToPomf(media)
          m.reply(`Link: ${url}`)
        } catch (err) {
          try {
            let urll = await uploadToCdn(media)
            m.reply(`Link: ${urll}`)
          } catch (err) {
            m.reply(err)
          }
        }

        await fs.unlinkSync(media)
      }
        break;

      case 'ssweb': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return m.reply('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
          }
        }
        if (!args[0]) return m.reply(`Contoh: ${command} linknya`)
        try {
          await preact()
          await aspir.sendMessage(m.chat, {
            image: {
              url: `https://api.vreden.my.id/api/ssweb?url=${args[0]}&type=phone`
            },
            caption: `© ${wm}`
          }, {
            quoted: m
          })
        } catch (err) {
          console.error(err)
          return m.reply('Gagal mengambil screenshot web.')
        }
      }
        break;

      case 'removebg':
      case 'nobg': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!/image/.test(mime)) return m.reply(`Kirim/kutip gambar/stiker dengan caption ${command}`)
        preact()
        let {
          removeBg
        } = require('./lib/general/scrape')
        let img = await quoted.download()
        let image = await removeBg(img)
        let result = await Buffer.from(image, "base64")
        aspir.sendImage(m.chat, result, `© ${wm}`, m)
      }
        break

      case 'resize': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!args[0]) return m.reply(`Contoh ${command} 300x300\nPanjangxlebar`)
        await preact()
        let panjang = q.split('x')[0]
        let lebar = q.split('x')[1]
        let media = await aspir.downloadAndSaveMediaMessage(quoted)
        let ran = getRandom('.jpeg')
        exec(`ffmpeg -i ${media} -vf scale=${panjang}:${lebar} ${ran}`, async (err) => {
          fs.unlinkSync(media)
          if (err) return m.reply(`Terjadi kesalahan`)
          let buffer453 = fs.readFileSync(ran)
          await aspir.sendMessage(m.chat, {
            mimetype: 'image/jpeg',
            image: buffer453
          }, {
            quoted: m
          })
          fs.unlinkSync(ran)
        })
      }
        break

      case 'qc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!q) return m.reply(`Contoh: ${prefix + command} Halo`);
        if (text.length > 80) return m.reply(`Maximal 80 Karakter!`);

        aspir.sendMessage(m.chat, { react: { text: `⏱`, key: m.key } });

        let message = text;
        let backgroundColor = '#ffffff'; // Warna selalu putih

        let obj = {
          type: 'quote',
          format: 'png',
          backgroundColor,
          width: 512,
          height: 768,
          scale: 2,
          messages: [
            {
              entities: [],
              avatar: true,
              from: {
                id: 1,
                name: pushname,
                photo: {
                  url: await aspir.profilePictureUrl(m.sender, "image").catch(() => 'https://telegra.ph/file/6880771a42bad09dd6087.jpg'),
                }
              },
              text: message,
              replyMessage: {},
            },
          ],
        };

        let response = await axios.post('https://quotly.netorare.codes/generate', obj, {
          headers: {
            'Content-Type': 'application/json',
          },
        });

        let buffer = Buffer.from(response.data.result.image, 'base64');
        aspir.sendImageAsSticker(m.chat, buffer, m, { packname: ``, author: `${global.author}` });
      }
        break;

      case 'qccolor':
      case 'qcstick': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!args[0]) return m.reply(`Contoh: ${command} white halo`)
        if (!args[1]) return m.reply(`Contoh: ${command} white halo`)
        if (text.length > 80) return m.reply(`Maximal 80 karakter!`)
        preact()
        let [color, ...message] = text.split(' ');
        message = m.quoted ? m.quoted : message.join(' ');
        let backgroundColor;
        switch (color) {
          case 'pink':
            backgroundColor = '#f68ac9';
            break
          case 'blue':
            backgroundColor = '#6cace4';
            break
          case 'red':
            backgroundColor = '#f44336';
            break
          case 'green':
            backgroundColor = '#4caf50';
            break
          case 'yellow':
            backgroundColor = '#ffeb3b';
            break
          case 'purple':
            backgroundColor = '#9c27b0';
            break
          case 'darkblue':
            backgroundColor = '#0d47a1';
            break
          case 'lightblue':
            backgroundColor = '#03a9f4';
            break
          case 'ash':
            backgroundColor = '#9e9e9e';
            break
          case 'orange':
            backgroundColor = '#ff9800';
            break
          case 'black':
            backgroundColor = '#000000';
            break
          case 'white':
            backgroundColor = '#ffffff';
            break
          case 'teal':
            backgroundColor = '#008080';
            break
          case 'lightpink':
            backgroundColor = '#FFC0CB';
            break
          case 'chocolate':
            backgroundColor = '#A52A2A';
          case 'salmon':
            backgroundColor = '#FFA07A';
            break
          case 'magenta':
            backgroundColor = '#FF00FF';
            break
          case 'tan':
            backgroundColor = '#D2B48C';
            break
          case 'wheat':
            backgroundColor = '#F5DEB3';
            break
          case 'deeppink':
            backgroundColor = '#FF1493';
            break
          case 'fire':
            backgroundColor = '#B22222';
            break
          case 'skyblue':
            backgroundColor = '#00BFFF';
            break
          case 'orange':
            backgroundColor = '#FF7F50';
            break
          case 'brightskyblue':
            backgroundColor = '#1E90FF';
            break
          case 'hotpink':
            backgroundColor = '#FF69B4';
            break
          case 'lightskyblue':
            backgroundColor = '#87CEEB';
            break
          case 'seagreen':
            backgroundColor = '#20B2AA';
            break
          case 'darkred':
            backgroundColor = '#8B0000';
            break
          case 'orangered':
            backgroundColor = '#FF4500';
            break
          case 'cyan':
            backgroundColor = '#48D1CC';
            break
          case 'violet':
            backgroundColor = '#BA55D3';
            break
          case 'mossgreen':
            backgroundColor = '#00FF7F';
            break
          case 'darkgreen':
            backgroundColor = '#008000';
            break
          case 'navyblue':
            backgroundColor = '#191970';
            break
          case 'darkorange':
            backgroundColor = '#FF8C00';
            break
          case 'darkpurple':
            backgroundColor = '#9400D3';
            break
          case 'fuchsia':
            backgroundColor = '#FF00FF';
            break
          case 'darkmagenta':
            backgroundColor = '#8B008B';
            break
          case 'darkgray':
            backgroundColor = '#2F4F4F';
            break
          case 'peachpuff':
            backgroundColor = '#FFDAB9';
            break
          case 'darkishgreen':
            backgroundColor = '#BDB76B';
            break
          case 'darkishred':
            backgroundColor = '#DC143C';
            break
          case 'goldenrod':
            backgroundColor = '#DAA520';
            break
          case 'darkishgray':
            backgroundColor = '#696969';
            break
          case 'darkishpurple':
            backgroundColor = '#483D8B';
            break
          case 'gold':
            backgroundColor = '#FFD700';
            break
          case 'silver':
            backgroundColor = '#C0C0C0';
            break
          default:
            return m.reply('Warna tersebut tidak ditemukan!')
        }
        let obj = {
          type: 'quote',
          format: 'png',
          backgroundColor,
          width: 1900,
          height: 1024,
          scale: 100,
          messages: [{
            entities: [],
            avatar: true,
            from: {
              id: 1,
              name: db.data.users[m.sender].nama,
              photo: {
                url: await aspir.profilePictureUrl(m.sender, "image").catch(() => 'https://telegra.ph/file/6880771a42bad09dd6087.jpg'),
              }
            },
            text: message,
            replyMessage: {},
          },],
        };
        let response = await axios.post('https://quotly.netorare.codes/generate', obj, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        let buffer = Buffer.from(response.data.result.image, 'base64');
        aspir.sendImageAsSticker(m.chat, buffer, m, {
          packname: ``,
          author: `${author}`
        })
      }
        break

      case 'qckode':
      case 'kodeqc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        m.reply(`${monospace("LIST  WARNA")}\n\n• Pink\n• Blue\n• Red\n• Green\n• Yellow\n• Purple\n• Darkblue\n• Lightblue\n• Ash\n• Orange\n• black\n• White\n• Teal\n• Lightpink\n• Chocolate\n• Salmon\n• Magenta\n• Tan\n• Wheat\n• Deeppink\n• Fire\n• Skyblue\n• Safron\n• Brightskyblue\n• Hotpink\n• Lightskyblue\n• Seagreen\n• Darkred\n• Orangered\n• Cyan\n• Violet\n• Mossgreen\n• Darkgreen\n• Navyblue\n• Darkorange\n• Darkpurple\n• Fuchsia\n• Darkmagenta\n• Darkgray\n• Peachpuff\n• Plackishgreen\n• Darkishred\n• Goldenrod\n• Darkishgray\n• Darkishpurple\n• Gold\n• Silver`)
      }
        break

      case 's':
      case 'stiker':
      case 'sticker': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!quoted) return m.reply(`Kirim/kutip gambar dengan caption ${command}`)
        preact()
        if (/image/.test(mime)) {
          let media = await aspir.downloadAndSaveMediaMessage(quoted, +new Date * 1)
          await aspir.imgToSticker(m.chat, media, m, {
            packname: ``,
            author: author
          })
          await fs.unlinkSync(media)
        } else if (/video/.test(mime)) {
          if ((quoted.msg || quoted).seconds > 25) return m.reply('Maksimal 25 detik!')
          let media = await aspir.downloadAndSaveMediaMessage(quoted, +new Date * 1)
          await aspir.vidToSticker(m.chat, media, m, {
            packname: ``,
            author: author
          })
          await fs.unlinkSync(media)
        } else if (/sticker/.test(mime)) {
          let media = await aspir.downloadAndSaveMediaMessage(quoted, +new Date * 1)
          await aspir.sendStickerFromUrl(m.chat, media, m, {
            packname: ``,
            author: author
          })
          await fs.unlinkSync(media)
        } else m.reply(`Kirim/kutip gambar dengan caption ${command}`)
      }
        break

      case 'smeme': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!/webp/.test(mime) && /image/.test(mime)) {
          preact()
          atas = text.split('|')[0] ? text.split('|')[0] : '-'
          bawah = text.split('|')[1] ? text.split('|')[1] : '-'
          mee = await aspir.downloadAndSaveMediaMessage(quoted)
          mem = await uploadToPomf(mee)
          let smeme = `https://api.memegen.link/images/custom/${encodeURIComponent(atas)}/${encodeURIComponent(bawah)}.png?background=${mem}`
          var smem = await getBuffer(smeme)
          await aspir.imgToSticker(m.chat, smem, m, { packname: '', author: author })
        } else {
          m.reply(`Kirim/kutip gambar dengan caption ${command} San|Abc`)
        }
      }
        break

      case 'wm':
      case 'swm': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!quoted) return m.reply(`Kirim/kutip stiker lalu ketik ${command} teks1|teks2`)

        let [teks1, teks2] = text.split('|').map(v => v || '')
        preact()

        let processSticker = async (media, type) => {
          await aspir[`${type}ToSticker`](m.chat, media, m, { packname: teks1, author: teks2 })
        }

        if (m.quoted.isAnimated) {
          let media = await aspir.downloadAndSaveMediaMessage(quoted, new Date * 1)
          let buffer = await getBuffer(await webp2mp4File(await pomfCDN(media)))
          await processSticker(buffer, 'vid')
        } else if (/image/.test(mime)) {
          let media = await quoted.download()
          await processSticker(media, 'img')
        } else if (/video/.test(mime)) {
          if ((quoted.msg || quoted).seconds > 18) return m.reply('Maksimal 18 detik!')
          let media = await quoted.download()
          await processSticker(media, 'vid')
        } else {
          m.reply(`Kirim/kutip stiker lalu ketik ${command} teks1|teks2`)
        }
      }
        break

      case 'gtts':
      case 'say': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} aku sayang toya`)
        await preact()
        aspir.sendMessage(m.chat, {
          audio: {
            url: `https://itzpire.com/tools/tts-google?text=${encodeURIComponent(text)}&lang=id&slow=true`
          },
          mimetype: 'audio/mpeg',
          ptt: true
        }, {
          quoted: m
        })
      }
        break

      case 'see':
        {
          if (!m.quoted) return;
          try {
            let msg = m.quoted.fakeObj.message.viewOnceMessageV2.message;
            console.log(msg);
            let type = Object.keys(msg)[0];
            let media = await downloadContentFromMessage(
              msg[type],
              type == "imageMessage" ? "image" : "video",
            );
            let buffer = Buffer.from([]);
            for await (const chunk of media) {
              buffer = Buffer.concat([buffer, chunk]);
            }
            if (/video/.test(type)) {
              await aspir.sendMessage(m.chat, { video: buffer }, { quoted: m });
            } else if (/image/.test(type)) {
              await aspir.sendMessage(m.chat, { image: buffer }, { quoted: m });
            }
          } catch (e) {
            console.log(e);
          }
        }
        break;

      case 'getvideo': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} 1`)
        if (!m.quoted) return m.reply('Reply pesan ytsearch bot!')
        let urls = quoted.text.match(new RegExp(/(?:https?:\/\/)?(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/(?:watch|v|embed|shorts)(?:\.php)?(?:\?.*v=|\/))([a-zA-Z0-9\_-]+)/, 'gi'))
        if (!urls) return m.reply(`Mungkin pesan yang kamu reply tidak mengandung hasil ytsearch`)
        await preact()
        downloadMp4(urls[text - 1])
      }
        break

      case 'getmusic': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} 1`)
        if (!m.quoted) return m.reply('Reply pesan ytsearch bot!')
        let urls = quoted.text.match(new RegExp(/(?:https?:\/\/)?(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/(?:watch|v|embed|shorts)(?:\.php)?(?:\?.*v=|\/))([a-zA-Z0-9\_-]+)/, 'gi'))
        if (!urls) return m.reply(`Mungkin pesan yang kamu reply tidak mengandung hasil ytsearch`)
        await preact()
        downloadMp3(urls[text - 1])
      }
        break

      case 'cekodam':
      case 'cekkodam':
      case 'cekkhodam': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} toya`)
        const khodam = pickRandom([
          "Kaleng Cat Avian",
          "Pipa Rucika",
          "Botol Tupperware",
          "Badut Mixue",
          "Sabun GIV",
          "Sandal Swallow",
          "Jarjit",
          "Ijat",
          "Fizi",
          "Mail",
          "Ehsan",
          "Upin",
          "Ipin",
          "Sungut Lele",
          "Tok Dalang",
          "Opah",
          "Opet",
          "Alul",
          "Pak Vinsen",
          "Maman Resing",
          "Pak RT",
          "Admin ETI",
          "Bung Towel",
          "Lumpia Basah",
          "Martabak Manis",
          "Baso Tahu",
          "Tahu Gejrot",
          "Dimsum",
          "Seblak Ceker",
          "Telor Gulung",
          "Tahu Aci",
          "Tempe Mendoan",
          "Nasi Kucing",
          "Kue Cubit",
          "Tahu Sumedang",
          "Nasi Uduk",
          "Wedang Ronde",
          "Kerupuk Udang",
          "Cilok",
          "Cilung",
          "Kue Sus",
          "Jasuke",
          "Seblak Makaroni",
          "Sate Padang",
          "Sayur Asem",
          "Kromboloni",
          "Marmut Pink",
          "Belalang Mullet",
          "Kucing Oren",
          "Lintah Terbang",
          "Singa Paddle Pop",
          "Macan Cisewu",
          "Vario Mber",
          "Beat Mber",
          "Supra Geter",
          "Oli Samping",
          "Knalpot Racing",
          "Jus Stroberi",
          "Jus Alpukat",
          "Alpukat Kocok",
          "Es Kopyor",
          "Es Jeruk",
          "Cappucino Cincau",
          "Jasjus Melon",
          "Teajus Apel",
          "Pop ice Mangga",
          "Teajus Gulabatu",
          "Air Selokan",
          "Air Kobokan",
          "TV Tabung",
          "Keran Air",
          "Tutup Panci",
          "Kotak Amal",
          "Tutup Termos",
          "Tutup Botol",
          "Kresek Item",
          "Kepala Casan",
          "Ban Serep",
          "Kursi Lipat",
          "Kursi Goyang",
          "Kulit Pisang",
          "Warung Madura",
          "Gorong-gorong",
          "Tai Kuda",
          "Tikus Kentut",
          "Banteng Merah",
          "Bajigur",
          "Bakso Sumatra",
          "Neymar Bogor",
          "Christiano Rojali",
          "Batagor",
          "Seblak Kalimantan",
          "Macan Putih",
          "Harimau Sumatra",
          "Harimau Putih",
          "Singa",
          "Raja Iblis",
          "Telur Betawi",
          "Cilok Goreng",
        ])
        const response = `
${monospace("CEK  KHODAM")}
- Nama: ` + `${kapital(text)}` + `
- Khodam: ${khodam}
`
        m.reply(response)
        try {
          let tek = `Khodam nya ${text}, adalah: ${khodam}`
          await sleep(50)
          aspir.sendMessage(m.chat, {
            audio: {
              url: `https://itzpire.com/tools/tts-google?text=${encodeURIComponent(tek)}&lang=id&slow=true`
            },
            mimetype: 'audio/mpeg',
            ptt: true
          }, {
            quoted: m
          })
        } catch (err) {
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'toimage':
      case 'toimg': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!/webp/.test(mime)) return m.reply(`Kutip stiker dengan caption ${command}`)
          await preact()
          let media = await aspir.downloadAndSaveMediaMessage(quoted)
          let ran = await getRandom('.png')
          exec(`ffmpeg -i ${media} ${ran}`, (err) => {
            fs.unlinkSync(media)
            let buffer = fs.readFileSync(ran)
            aspir.sendMessage(from, {
              image: buffer
            }, {
              quoted: m
            })
            fs.unlinkSync(ran)
          })
        } catch (err) {
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'toaudio':
      case 'tomp3': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!/video/.test(mime) && !/audio/.test(mime)) return m.reply(`Kirim/kutip vidio/vn dengan caption ${command}`)
        await preact()
        let media = await quoted.download()
        let {
          toAudio
        } = require('./lib/general/exif')
        let audio = await toAudio(media, 'mp4')
        aspir.sendMessage(m.chat, {
          audio,
          mimetype: 'audio/mpeg'
        }, {
          quoted: m
        })
      }
        break

      case 'tovn': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!/video/.test(mime) && !/audio/.test(mime)) return m.reply(`Kirim/kutip vidio/audio dengan caption ${command}`)
          await preact()
          var media = await m.quoted.download()
          let {
            toAudio
          } = require('./lib/general/exif')
          let audio = await toAudio(media, 'mp4')
          aspir.sendMessage(from, {
            audio,
            mimetype: 'audio/mpeg',
            ptt: true
          }, {
            quoted: m
          })
        } catch (err) {
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'listpc': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!isOwner) return onlyOwn()
        let anulistp = await store.chats.all().filter(v => v.id.endsWith('.net')).map(v => v.id)
        let teks = `${monospace("LIST PRIVAT CHAT")}\nTotal: ${anulistp.length}\n\n`
        for (let i of anulistp) {
          let nama = store.messages[i].array[0].pushName
          teks += `Nama: ${nama}\nUser: @${i.split('@')[0]}\nChat: https://wa.me/${i.split('@')[0]}\n\n\n`
        }
        aspir.sendTeks(m.chat, teks, m)
      }
        break

      case 'translate':
      case 'tr': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Kirim/kutip pesan yang ingin di translate!\nContoh: ${command} en apa kabar?\n\nen = kode bahasa\nInfo lebih: .listbahasa`)
          let teks = m.quoted ? quoted.text : quoted.text.split(args[0])[1]
          trlt(teks, {
            to: args[0]
          }).then((res) => {
            aspir.sendText(m.chat, `${res.text}`, m)
          })
        } catch (err) {
          m.reply(`Terjadi kesalahan`)
        }
      }
        break

      case 'listbahasa': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          var clear = ["auto", "isSupported", "getCode"]
          var teks = `List Bahasa Yang Tersedia\n\n`
          for (let i in trlt.languages) {
            if (!clear.includes(i)) {
              teks += `${i}  •>  ${trlt.languages[i]}\n`
            }
          }
          sendMenuWithImage(m.chat, teks, m)
        } catch (err) {
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'toanime':
      case 'toreal': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!/image/.test(mime)) return m.reply(`Kirim/kutip gambar dengan caption ${command}`)
          const api = {
            xterm: {
              url: "https://ai.xterm.codes",
              key: "Fourstore"
            }
          }
          await preact()
          let type = "anime2d"
          if (["jadinyata", "toreal"].includes(command)) {
            type = "anime2real"
          }
          let tryng = 0
          const media = await aspir.downloadAndSaveMediaMessage(quoted)
          let tph = await uploadToPomf(media)
          let ai = await fetch(api.xterm.url + "/api/img2img/filters?action=" + type + "&url=" + tph + "&key=" + api.xterm.key).then(a => a.json())
          console.log(ai)
          if (!ai.status) return reply(ai?.msg || "Error!")
          while (tryng < 55) {
            let s = await fetch(api.xterm.url + "/api/img2img/filters/batchProgress?id=" + ai.id).then(a => a.json())
            if (s.status == 3) {
              return aspir.sendMessage(m.chat, {
                image: {
                  url: s.url
                }
              }, {
                quoted: m
              })
            }
            if (s.status == 4) {
              return m.reply('Maaf terjadi kesalhan. coba gunakan gambar lain.')
            }
            await new Promise(resolve => setTimeout(resolve, 5000))
          }
        } catch (err) {
          console.error(err)
          m.reply('Terjadi kesalahan')
        }
      }
        break

      case 'ytkomen': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} Toyaa`)
        preact()
        try {
          let avatar
          try {
            avatar = await aspir.profilePictureUrl(m.sender, 'image')
          } catch {
            avatar = 'https://telegra.ph/file/c3f3d2c2548cbefef1604.jpg'
          }
          let buffer = await getBuffer(`https://some-random-api.com/canvas/misc/youtube-comment?comment=${encodeURIComponent(text)}&avatar=${encodeURIComponent(avatar)}&username=${pushname}`)
          await aspir.sendMessage(m.chat, {
            image: buffer,
            caption: global.wm
          }, {
            quoted: m
          })
        } catch (err) {
          m.reply('Terjadi Kesalahan: ' + err.toString())
        }
      }
        break

      case 'carbon': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        preact()
        if (m.quoted) {
          tulisan = m.quoted.text
        } else {
          tulisan = text
        }
        if (!tulisan) return m.reply(`Contoh: ${command} Toyaa`)
        try {
          let buffer = await CarbonifyV1(tulisan)
          await aspir.sendMessage(m.chat, {
            image: buffer,
            caption: global.wm
          }, {
            quoted: m
          })
        } catch (error) {
          try {
            let buffer = await CarbonifyV2(tulisan)
            await aspir.sendMessage(m.chat, {
              image: buffer,
              caption: global.wm
            }, {
              quoted: m
            })
          } catch (err) {
            m.reply('Terjadi kesalahan: ' + err.toString())
          }
        }
      }
        break

      case 'hitung': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!text) return m.reply(`Contoh: ${command} teksnya`)
        const paragraf = text.split('\n\n').filter(par => par.trim() !== '');
        const jumlahParagraf = paragraf.length;
        const paragrafPertama = paragraf[0] || 'Tidak ada paragraf';
        const paragrafTerakhir = paragraf[jumlahParagraf - 1] || 'Tidak ada paragraf';
        const jumlahLine = text.split('\n').filter(line => line.trim() !== '').length;
        const jumlahSpasi = (text.match(/ /g) || []).length;
        const jumlahHurufBesar = (text.match(/[A-Z]/g) || []).length;
        const jumlahHurufKecil = (text.match(/[a-z]/g) || []).length;
        const jumlahAngka = (text.match(/[0-9]/g) || []).length;
        const jumlahSymbol = (text.match(/[!@#$%^&*(),.?:{}|<>]/g) || []).length
        let tekz = `*INFO/JUMLAH TEKS*\nTeks: ${toRupiah(text.length)}\nLine: ${toRupiah(jumlahLine)}\nParagraf: ${toRupiah(jumlahParagraf)}\nSpasi: ${toRupiah(jumlahSpasi)}\nHuruf besar: ${toRupiah(jumlahHurufBesar)}\nHuruf kecil: ${toRupiah(jumlahHurufKecil)}\n\n*ANGKA & SYMBOL*\nAngka: ${toRupiah(jumlahAngka)}\nSymbol: ${toRupiah(jumlahSymbol)}\n\n*PARAGRAF P&T*\n*Paragraf pertama:* ${paragrafPertama}\n\n*Paragraf terakhir:* ${paragrafTerakhir}\n\nHanya fitur gabut :v`;
        m.reply(tekz)
      }
        break

      case 'whatmusic': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        if (!/audio/.test(mime) && !/ogg/.test(mime)) return m.reply('Harus berupa gambar!')
        let media = await aspir.downloadAndSaveMediaMessage(quoted)
        preact()

        try {
          let url = await uploadToPomf(media)
          let jr = await fetchJson(`https://btch.us.kg/whatmusic?url=${encodeURIComponent(url)}`)
          m.reply(jr.result)
        } catch (err) {
          console.error(err)
          m.reply(err)
        }

        await fs.unlinkSync(media)
      }
        break

      case 'stcrandom': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        try {
          if (!text) return m.reply(`Contoh: ${command} dino`)
          const res1 = await fetchJson(`https://api.agatz.xyz/api/sticker?message=${encodeURIComponent(text)}`)
          const sticker1Url = res1.data.sticker_url[Math.floor(Math.random() * res1.data.sticker_url.length)]
          const buffer = await fetch(sticker1Url).then(res => res.buffer())
          await aspir.sendImageAsSticker(m.chat, buffer, m, { packname: '', author: author })
        } catch (err) {
          try {
            const res2 = await fetchJson(`https://itzpire.com/search/sticker?query=${encodeURIComponent(text)}`)
            const sticker2Url = res2.data.sticker_url[Math.floor(Math.random() * res2.data.sticker_url.length)]
            const buffer = await fetch(sticker2Url).then(res => res.buffer())
            await aspir.sendImageAsSticker(m.chat, buffer, m, { packname: '', author: author })
          } catch (err) {
            m.reply('Terjadi kesalahan: ' + err)
          }
        }
      }
        break

      case 'daimg': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (m.chat == allowedGroupId) {
          const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
          if (botNumber !== allowedBotNumber) {
            console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
            return; // Mengakhiri eksekusi jika tidak diizinkan
          }
        }
        const userId = m.sender;
        const currentTime = new Date().getTime();

        // Periksa apakah pengguna dalam periode cooldown
        if (userLastUsage[userId] && (currentTime - userLastUsage[userId] < cooldownTime)) {
          return m.reply("Jangan spam kontol. Fitur akan bisa digunakan lagi dalam waktu 10 detik.");
        }

        // Perbarui waktu terakhir penggunaan fitur oleh pengguna
        userLastUsage[userId] = currentTime;

        if (!text) return m.reply(`*Contoh :* ${prefix + command} future girl, mecha 4K`);

        await aspir.sendMessage(m.chat, { react: { text: "⏱️", key: m.key } });

        try {
          let imgBuffer = await generateImage(text);
          if (!imgBuffer) throw new Error('Image buffer is undefined');

          const imgMsg = { image: imgBuffer, caption: `Nih Om` };
          await aspir.sendMessage(m.chat, imgMsg, { quoted: m });
        } catch (error) {
          console.error('Error in generateImage:', error);
          m.reply('Terjadi kesalahan saat menghasilkan gambar.');
        }
      }
        break;

      case 'pw':
      case 'pass':
      case 'password':
      case 'kode': {
        // Cek apakah pesan berasal dari grup yang diizinkan
        if (!m.isGroup || m.chat !== allowedGroupId) {
          m.reply(
            'Maaf, fitur ini hanya dapat digunakan di grup 𝕬𝖘𝖕𝖎𝖗𝖆 𝕭𝖔𝖙.\nSilahkan masuk grup menggunakan link berikut:\nhttps://chat.whatsapp.com/JMxvNANUV1gEXKmXMl3zvO'
          );
          break;
        }

        // Cek apakah nomor bot sesuai dengan yang diizinkan
        const botNumber = await aspir.decodeJid(aspir.user.id); // Ambil nomor bot
        if (botNumber !== allowedBotNumber) {
          console.log('Fitur ini hanya dapat digunakan oleh bot resmi di grup ini.');
          break;
        }

        const generatedCode = generateRandomKey(); // Buat kode acak
        const userNumber = m.sender; // Ambil nomor pengguna (contoh: "628123456789@s.whatsapp.net")

        // Import MongoDB dan koneksi database
        const { MongoClient } = require('mongodb');
        const uri = 'mongodb+srv://shopalstear:300505Amela@aspira.wxyqt.mongodb.net/?retryWrites=true&w=majority&appName=Aspira'; // Ganti <username> dan <password>
        const client = new MongoClient(uri);
        const dbName = 'myDatabase'; // Ganti dengan nama database Anda
        const collectionName = 'userCodes'; // Ganti dengan nama koleksi Anda

        // Fungsi untuk mengirim pesan pribadi
        const sendPrivateMessage = async (message) => {
          await aspir.sendMessage(userNumber, { text: message }); // Pastikan 'aspir' adalah instance dari bot Anda
        };

        try {
          // Koneksikan ke MongoDB
          await client.connect();
          const db = client.db(dbName);
          const collection = db.collection(collectionName);

          // Cek apakah pengguna sudah memiliki kode
          const existingUser = await collection.findOne({ user: userNumber });

          if (existingUser) {
            // Jika pengguna sudah ada, kirim kode lama ke pengguna secara pribadi
            await sendPrivateMessage(`Anda sudah memiliki Kode.\nKode lama Anda: ${existingUser.code}`);
          } else {
            // Jika pengguna belum ada, buat data baru
            const newData = { code: generatedCode, user: userNumber };

            // Simpan data baru ke MongoDB
            await collection.insertOne(newData);

            // Kirim kode baru ke pengguna secara pribadi
            await sendPrivateMessage(`Kode Anda: ${generatedCode}`);
          }

          // Konfirmasi di grup bahwa kode telah dikirim secara pribadi
          m.reply('Kode Anda telah dikirim melalui pesan pribadi. Silakan cek chat pribadi Anda.');
        } catch (error) {
          console.error('Terjadi kesalahan:', error);
          m.reply('Terjadi kesalahan saat memproses permintaan Anda. Silakan coba lagi nanti.');
        } finally {
          // Tutup koneksi MongoDB
          // await client.close();
        }
      }
        break;

      case 'meta-ai':
      case 'meta':
      case 'zenith':
        try {
          if (!text) return m.reply('Mana teks yang ingin kamu tanyakan? 🤔 Contoh: meta-ai Halo apa kabar');
          const Together = require("together-ai");
          const together = new Together({
            apiKey: '9f97bf298c9f6151b7e1cbbe6a407dd693c56f126945b4487f3827742d118afd'
          });
          const initialMessages = [
            {
              role: "system",
              content: `Hi! 😊 Saya adalah Aspira Zenith menggunakan model Meta LLaMA. Saya dibuat oleh seseorang bernama Alstear. 
                Saya adalah Aspira Zenith, asisten bot yang bisa menyimpan nama Anda sebagai "${m.pushName || "User"}", 
                berbicara dalam bahasa Indonesia, dan selalu berusaha membantu dengan cara yang ramah dan menyenangkan. Ayo ngobrol!`
            },
            { role: "user", content: text }
          ];
          const response = await together.chat.completions.create({
            messages: initialMessages,
            model: "meta-llama/Llama-3.3-70B-Instruct-Turbo",
            max_tokens: null,
            temperature: 0.7,
            top_p: 0.7,
            top_k: 50,
            repetition_penalty: 1,
            stop: ["<|eot_id|>", "<|eom_id|>"],
            stream: true
          });
          let generatedResponse = "";
          for await (const token of response) {
            if (token.choices && token.choices[0] && token.choices[0].delta && token.choices[0].delta.content) {
              generatedResponse += token.choices[0].delta.content;
            }
          }
          if (!generatedResponse.trim()) {
            generatedResponse = "Maaf, saya tidak bisa memberikan jawaban untuk pertanyaan Anda. 😔";
          }
          generatedResponse += " ✨";
          await aspir.sendMessage(from, { text: generatedResponse }, { quoted: m });
        } catch (error) {
          console.error("Error handling meta-ai:", error);
          await aspir.sendMessage(from, { text: "⚠️ Terjadi kesalahan saat memproses permintaan Meta-AI. Coba lagi nanti ya! 🙏" }, { quoted: m });
        }
        break

      case 'csong': {
        // Ini menggunakan event stream. Sesuaikan dengan kode Anda.
        const axios = require('axios');

        const SongGenerator = (prompt) => {
          return new Promise(async (resolve, reject) => {
            try {
              const response = await axios({
                method: 'post',
                url: `${api.xterm.url}/api/audioProcessing/song-generator`,
                params: { prompt, key: api.xterm.key },
                responseType: 'stream'
              });

              response.data.on('data', (chunk) => {
                try {
                  const eventString = chunk.toString();
                  const eventData = eventString.match(/data: (.+)/);

                  if (eventData && eventData[1]) {
                    const data = JSON.parse(eventData[1]);

                    switch (data.status) {
                      case 'queueing':
                        console.log('Queueing:', data.msg);
                        m.reply(`Queueing: ${data.msg}`);
                        break;
                      case 'generating':
                        console.log('Generating:', data.msg);
                        m.reply(`Generating: ${data.msg}`);
                        break;
                      case 'failed':
                        response.data.destroy();
                        reject(new Error(data.msg));
                        m.reply(`Gagal membuat lagu: ${data.msg}`);
                        break;
                      case 'success':
                        response.data.destroy();
                        aspir.sendMessage(m.chat, {
                          audio: { url: data.result.audio_url },
                          mimetype: 'audio/mpeg',
                          ptt: false
                        }, { quoted: m });
                        break;
                      default:
                        console.log('Unknown status:', data);
                    }
                  }
                } catch (e) {
                  console.error('Error processing chunk:', e.message);
                  response.data.destroy();
                  reject(e);
                  m.reply(`Error processing chunk: ${e.message}`);
                }
              });

              response.data.on('error', (err) => {
                console.error('Stream error:', err.message);
                reject(err);
                m.reply(`Stream error: ${err.message}`);
              });
            } catch (error) {
              console.error('Error:', error.message);
              reject(error);
              m.reply(`Terjadi kesalahan: ${error.message}`);
            }
          });
        };

        if (!text) return m.reply('Harap masukkan prompt untuk membuat lagu!');

        m.reply('Membuat lagu berdasarkan prompt Anda, harap tunggu...');

        SongGenerator(text)
          .then(({ result }) => {
            console.log('Song generated successfully:', result);

          })
          .catch((error) => {
            console.error('Failed to generate song:', error.message);
            m.reply(`Gagal membuat lagu: ${error.message}`);
          });
      }
        break;

      // ==========================

      default:

        // </> FUNGSI ASPIR </>

        const SimiBella = true; // Jangan dihilangkan, ini adalah konfigurasi penting

        let messageText = m.text.trim().toLowerCase();

        // Cek apakah pesan adalah perintah untuk menyalakan atau mematikan auto-reply
        if (bedy.toLowerCase() == "autoai on") {
          db.data.users[m.sender].aspir = true;
          aspir.sendText(m.chat, "Auto-reply di private chat telah diaktifkan.", m);
          return;
        }

        if (bedy.toLowerCase() == "autoai off") {
          db.data.users[m.sender].aspir = false;
          aspir.sendText(m.chat, "Auto-reply di private chat telah dinonaktifkan.", m);
          return;
        }

        

        // Lanjutkan dengan logika lainnya
        const mention = m.message.extendedTextMessage?.contextInfo?.mentionedJid?.length > 0
          ? m.message.extendedTextMessage.contextInfo.mentionedJid
          : m.message.extendedTextMessage?.contextInfo?.participant
            ? [m.message.extendedTextMessage.contextInfo.participant]
            : [];

        const isBotMention = mention.includes(botNumber);
        const isMitiMentioned = /\bmiti\b|\bmit\b/.test(messageText);
        const ignoredNames = ["alicia", "alic", "lic", "zee", "azizi"];
        const isIgnoredNameMentioned = ignoredNames.some(name => new RegExp(`\\b${name}\\b`, 'i').test(messageText));
        const isReplyToBot = m.message.extendedTextMessage?.contextInfo?.quotedMessage?.conversation &&
          m.message.extendedTextMessage.contextInfo.participant === botNumber;

        // Auto-read functionality
        if (isCmd && global.autoread) {
          const readkey = { remoteJid: m.chat, id: m.key.id, participant: m.isGrup ? m.key.participant : undefined };
          await aspir.readMessages([readkey]);
        }

        if (SimiBella && !m.key.fromMe) {
          // Skip jika text kosong
          if (!messageText || messageText.trim() === '') return;
          
          // Skip jika pesan dari bot sendiri (cek prefix ILSYM)
          if (m.key.id.startsWith('ILSYM')) return;
          
          if (/^.*false|disable|(turn)?off|0/i.test(m.text)) return;
          if (m.chat == allowedGroupId) {
            const botNumber = await aspir.decodeJid(aspir.user.id);
            if (botNumber !== allowedBotNumber) return;
          }

          if (isIgnoredNameMentioned) return;
          
          // Get custom AI name for mention detection
          const userAiName = db.data.users[m.sender]?.aiName || 'Miti';
          const userAiNameLower = userAiName.toLowerCase();
          const isCustomNameMentioned = new RegExp(`\\b${userAiNameLower}\\b`, 'i').test(messageText);
          
          // Kondisi untuk trigger AI response
          const shouldRespond = (!isGrup && db.data.users[m.sender].aspir) || 
                               isMitiMentioned || 
                               isCustomNameMentioned || 
                               isBotMention || 
                               isReplyToBot;
          
          if (!shouldRespond) return;

          // Get user context dari MongoDB (dengan cache)
          const userContext = await getUserContext(m.sender);
          
          // Gunakan nama dari context, atau WA name sebagai default
          let name = userContext.nama || aspir.getName(m.sender);
          const currentTime = new Date().toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta" });
          const currentDate = new Date().toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta" });

          // Build context string dari fakta user
          const contextInfo = buildContextString(userContext);
          
          // Build system prompt dengan instruksi untuk extract nama
          const customRole = db.data.users[m.sender]?.aiRole || '';
          let systemPrompt;
          
          const nameInstruction = `PENTING: Jika user memberitahu namanya atau minta dipanggil dengan nama tertentu, SELALU gunakan nama tersebut untuk memanggilnya. Nama user saat ini: ${name}.`;
          
          if (customRole) {
            systemPrompt = `Nama kamu adalah ${userAiName}. ${customRole} Bahasa kamu adalah bahasa Indonesia. ${nameInstruction} ${contextInfo} Waktu saat ini adalah ${currentTime}, tanggal ${currentDate}.`;
          } else {
            systemPrompt = `Nama kamu adalah ${userAiName}${userAiName === 'Miti' ? ' (nama lengkap: Miti Hikari)' : ''}. Kamu adalah AI yang dibuat oleh Alstear. Sifatmu baik, ramah, dan lucu. Gunakan bahasa Indonesia tidak formal seperti sehari-hari. ${nameInstruction} ${contextInfo} Waktu: ${currentTime}, ${currentDate}.`; 
          }

          try {
            // ========== DETERMINE INPUT & OUTPUT TYPE ==========
            const quoted = m.quoted || null;
            const quotedMime = quoted?.mimetype || quoted?.msg?.mimetype || '';
            const isUserVoice = m.mimetype && /audio\/(opus|ogg|mpeg)/.test(m.mimetype);
            const isQuotedVoice = /audio\/(opus|ogg|mpeg)/.test(quotedMime);
            const voiceKeywords = /\b(vn|voice|suara|balas\s*(pake|pakai)?\s*(vn|voice|suara)|voice\s*note)\b/i;
            const textKeywords = /\b(text|teks|ketik|tulis|typing|balas\s*(pake|pakai)?\s*(text|teks|ketikan|tulisan)|jawab\s*(pake|pakai)?\s*(text|teks))\b/i;
            
            // ========== GET REPLY CONTEXT ==========
            let replyContext = '';
            if (quoted && quoted.text) {
              replyContext = `[User membalas pesan: "${quoted.text.substring(0, 200)}"]\n\n`;
            }
            
            // ========== PROCESS USER VOICE INPUT ==========
            let userMessage = messageText;
            if (isUserVoice) {
              try {
                const media = await aspir.downloadAndSaveMediaMessage(m);
                if (media) {
                  // Pakai whisper-node untuk STT (offline)
                  const whisper = require('whisper-node').default;
                  const transcript = await whisper(media, {
                    modelName: 'base',
                    language: 'id'
                  });
                  
                  if (transcript && transcript.length > 0) {
                    userMessage = transcript.map(t => t.speech).join(' ');
                  }
                  if (fs.existsSync(media)) fs.unlinkSync(media);
                }
              } catch (e) {
                console.error('Error transcribing voice:', e);
              }
              
              if (!userMessage || userMessage === messageText) {
                return m.reply('Maaf, aku tidak bisa mendengar voice note-mu. Coba kirim ulang ya!');
              }
            }
            
            // ========== DETERMINE RESPONSE TYPE (after transcription) ==========
            // Check keywords in final userMessage (after voice transcription if any)
            let wantVoiceResponse = false;
            if (textKeywords.test(userMessage)) {
              wantVoiceResponse = false; // User explicitly wants text
            } else if (voiceKeywords.test(userMessage)) {
              wantVoiceResponse = true; // User explicitly wants voice
            } else if (isUserVoice || isQuotedVoice) {
              wantVoiceResponse = true; // Mirror: voice input = voice output
            }
            
            // ========== PROCESS QUOTED VOICE ==========
            if (isQuotedVoice && !isUserVoice) {
              try {
                const media = await aspir.downloadAndSaveMediaMessage(quoted);
                if (media) {
                  // Pakai whisper-node untuk STT (offline)
                  const whisper = require('whisper-node').default;
                  const transcript = await whisper(media, {
                    modelName: 'base',
                    language: 'id'
                  });
                  
                  if (transcript && transcript.length > 0) {
                    const text = transcript.map(t => t.speech).join(' ');
                    replyContext = `[User membalas voice note dengan isi: "${text.substring(0, 200)}"]\n\n`;
                  }
                  if (fs.existsSync(media)) fs.unlinkSync(media);
                }
              } catch (e) {
                console.error('Error transcribing quoted voice:', e);
              }
            }

            // ========== CALL GROQ API ==========
            const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
              method: 'POST',
              headers: {
                'Authorization': `Bearer ${global.groqApiKey}`,
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                model: 'llama-3.1-8b-instant',
                messages: [
                  { role: 'system', content: systemPrompt },
                  { role: 'user', content: replyContext + userMessage }
                ],
                max_tokens: 500,
                temperature: 0.7
              })
            });

            const groqData = await groqResponse.json();
            response = groqData.choices?.[0]?.message?.content || 'Maaf, aku gagal memproses pesanmu.';

            // ========== SEND RESPONSE (VOICE OR TEXT) ==========
            if (wantVoiceResponse) {
              try {
                const audioPath = `./data/miti_${Date.now()}.wav`;
                const ttsText = response.substring(0, 500);

                let ttsSuccess = false;
                try {
                  // Using node-edge-tts for Indonesian TTS synthesis
                  const edgeTTS = require('node-edge-tts');

                  // Create a write stream to save the audio file
                  const writer = fs.createWriteStream(audioPath);

                  // Generate TTS with the correct API
                  await new Promise((resolve, reject) => {
                    edgeTTS
                      .execute(ttsText, { voice: "id-ID-ArdiNeural" }) // Indonesian voice
                      .pipe(writer);

                    writer.on('finish', resolve);
                    writer.on('error', reject);
                  });

                  await aspir.sendMessage(m.chat, { audio: { url: audioPath }, mimetype: "audio/mpeg", ptt: true }, { quoted: m });
                  ttsSuccess = true;
                } catch (ttsError) {
                  console.error('Edge TTS failed:', ttsError.message);
                }

                // Clean up audio file if it exists
                if (fs.existsSync(audioPath)) fs.unlinkSync(audioPath);

                // Fallback: If TTS failed, just send the text response
                if (!ttsSuccess) {
                  m.reply(response);
                }
              } catch (e) {
                console.error('TTS Error:', e);
                m.reply(response);
              }
            } else {
              m.reply(response);
            }
            
            // Background: Extract nama jika user memberitahu nama baru
            (async () => {
              try {
                // Cek apakah pesan mengandung indikasi nama (hemat token)
                const namaKeywords = /nama|panggil|sebut|aku\s+\w+|gw\s+\w+|gue\s+\w+|saya\s+\w+/i;
                if (!namaKeywords.test(messageText)) return;
                
                const extractResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                  method: 'POST',
                  headers: {
                    'Authorization': `Bearer ${global.groqApiKey}`,
                    'Content-Type': 'application/json'
                  },
                  body: JSON.stringify({
                    model: 'llama-3.1-8b-instant',
                    messages: [
                      { role: 'system', content: 'Ekstrak nama panggilan yang user inginkan dari pesan. Jika user memberitahu namanya atau minta dipanggil dengan nama tertentu, jawab HANYA dengan nama tersebut (1 kata). Jika tidak ada, jawab "NONE".' },
                      { role: 'user', content: messageText }
                    ],
                    max_tokens: 20,
                    temperature: 0
                  })
                });
                const extractData = await extractResponse.json();
                const extractedName = extractData.choices?.[0]?.message?.content?.trim() || '';
                
                if (extractedName && extractedName !== 'NONE' && extractedName.length >= 2 && extractedName.length <= 20) {
                  await updateUserContext(m.sender, { nama: extractedName });
                }
              } catch (e) { }
            })();
          } catch (err) {
            console.error("Terjadi kesalahan:", err);
          }
        }

        // AKHIR FITUR MITI

        if ((budy) && [`${db.data.users[m.sender].otp}`].includes(budy) && !m.fromMe) {
          if (db.data.users[m.sender].daftar) return m.reply(`Kamu sudah terdaftar!`)
          const srlnye = createSerial(5)
          var angka = await randomNomor(20, 700)
          m.reply(`*Berhasil mendaftar!*\n\n${monospace("INFORMASI  AKUN")}\nNama: Player-${angka}\nID: ${m.sender.split('@')[0]}\nSerial: ${srlnye}`)
          db.data.users[m.sender].daftar = true
          db.data.users[m.sender].nama = `Player-${angka}`
          db.data.users[m.sender].otp = `${db.data.users[m.sender].otp}`
          db.data.users[m.sender].email = `${db.data.users[m.sender].email}`
          db.data.users[m.sender].serial = `${srlnye}`
          addRegisteredUser(m.sender, `Player-${angka}`, srlnye)
        }

        if (m.chat.endsWith('@s.whatsapp.net')) {
          anonymous = anonymous ? anonymous : {}
          let room = Object.values(anonymous).find(room => [room.a, room.b].includes(m.sender) && room.state === 'CHATTING')
          if (room) {
            if (/^.*(start|leave|next)/.test(m.text)) return
            if (['.start', '.leave', '.next', '.mulai', '.keluar', '.lanjut', '.skip'].includes(m.text)) return
            let other = [room.a, room.b].find(user => user !== m.sender)
            m.copyNForward(other, true, m.quoted && m.quoted.fromMe ? {
              contextInfo: {
                ...m.msg.contextInfo,
                forwardingScore: 0,
                isForwarded: true,
                participant: other
              }
            } : {})
          }
          return !0
        }

        if (m.chat.endsWith('@s.whatsapp.net')) {
          let room = Object.values(this.menfes).find(room => [room.sender, room.receiver].includes(m.sender) && room.state === 'CHATTING')
          if (room) {
            let other = room.sender == m.sender ? room.receiver : room.sender
            m.copyNForward(other, true, m.quoted && m.quoted.fromMe ? {
              contextInfo: {
                ...m.msg.contextInfo,
                forwardingScore: 0,
                isForwarded: true,
                participant: other
              }
            } : {})
          }
          return true
        }
    }

    let lastErrorSentTime = 0
  } catch (err) {
    console.log(util.format(err))
    let e = String(err)
    const cooldownTime = 30000
    const currentTime = new Date().getTime()
    if (currentTime - lastErrorSentTime > cooldownTime) {
      lastErrorSentTime = currentTime
      aspir.sendMessage(global.owner + '@s.whatsapp.net', {
        text: "Hi developer, tolong perbaiki beberapa ini\n\n" + util.format(err)
      })
    }
  }
}

module.exports = aspir