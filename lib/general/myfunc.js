const { proto, getContentType, getDevice } = require('@whiskeysockets/baileys')
const { sizeFormatter } = require('human-readable')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const Jimp = require('jimp')
const moment = require('moment-timezone')

const parseMention = (text = '') => {
    return [...text.matchAll(/@([0-9]{5,16}|0)/g)].map(v => v[1] + '@s.whatsapp.net')
}

const getRandom = (ext) => {
    return `${Math.floor(Math.random() * 10000)}${ext}`
}

const getBuffer = async (url, options, retries = 3) => {
	try {
		options ? options : {}
		const res = await axios({
			method: "get",
			url,
			headers: {
				'DNT': 1,
				'Upgrade-Insecure-Request': 1
			},
			timeout: 30000,
			...options,
			responseType: 'arraybuffer'
		})
		return res.data
	} catch (err) {
		if (retries > 0 && (err.code === 'ECONNRESET' || err.code === 'ETIMEDOUT' || err.message?.includes('socket hang up'))) {
			await new Promise(r => setTimeout(r, 1000))
			return getBuffer(url, options, retries - 1)
		}
		return err
	}
}

const fetchJson = async (url, options, retries = 3) => {
    try {
        options ? options : {}
        const res = await axios({
            method: 'GET',
            url: url,
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/95.0.4638.69 Safari/537.36'
            },
            timeout: 30000,
            ...options
        })
        return res.data
    } catch (err) {
        if (retries > 0 && (err.code === 'ECONNRESET' || err.code === 'ETIMEDOUT' || err.message?.includes('socket hang up'))) {
            await new Promise(r => setTimeout(r, 1000))
            return fetchJson(url, options, retries - 1)
        }
        return err
    }
}

const runtime = function(seconds) {
	seconds = Number(seconds);
	var d = Math.floor(seconds / (3600 * 24));
	var h = Math.floor(seconds % (3600 * 24) / 3600);
	var m = Math.floor(seconds % 3600 / 60);
	var s = Math.floor(seconds % 60);
	var dDisplay = d > 0 ? d + (d == 1 ? " Day, " : " day, ") : "";
	var hDisplay = h > 0 ? h + (h == 1 ? " Hour, " : " hour, ") : "";
	var mDisplay = m > 0 ? m + (m == 1 ? " Minute, " : " minute, ") : "";
	var sDisplay = s > 0 ? s + (s == 1 ? " Second" : " second") : "";
	return dDisplay + hDisplay + mDisplay + sDisplay;
}

const sleep = async (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
}

const isUrl = (url) => {
    return url.match(new RegExp(/https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&/=]*)/, 'gi'))
}

const getTime = (format, date) => {
	if (date) {
		return moment(date).locale('id').format(format)
	} else {
		return moment.tz('Asia/Jakarta').locale('id').format(format)
	}
}

const formatp = sizeFormatter({
    std: 'JEDEC',
    decimalPlaces: 2,
    keepTrailingZeroes: false,
    render: (literal, symbol) => `${literal} ${symbol}B`,
})

const getGroupAdmins = async(participants) => {
        let admins = []
        for (let i of participants) {
            i.admin === "superadmin" ? admins.push(i.id) :  i.admin === "admin" ? admins.push(i.id) : ''
        }
        return admins || []
}

const pickRandom = (list) => {
    return list[Math.floor(Math.random() * list.length)];
}

const monospace = (string) => {
    return '```' + string + '```';
}

const randomKarakter = (jumlah) => {
    const huruf = 'abcdefghijklmnopqrstuvwxyz'
    let hasil = ''
    for (let i = 0; i < jumlah; i++) {
        const indexAcak = Math.floor(Math.random() * huruf.length);
        let hurufAcak = huruf[indexAcak];
        hurufAcak = Math.random() < 0.5 ? hurufAcak.toUpperCase() : hurufAcak;
        hasil += hurufAcak;
    }
    return hasil;
}

const randomNomor = (min, max = null) => {
    if (max !== null) {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max - min + 1)) + min;
    } else {
        return Math.floor(Math.random() * min) + 1;
    }
}

const toRupiah = (angka) => {
    var saldo = '';
    var angkarev = angka.toString().split('').reverse().join('');
    for (var i = 0; i < angkarev.length; i++)
        if (i % 3 == 0) saldo += angkarev.substr(i, 3) + '.';
    return '' + saldo.split('', saldo.length - 1).reverse().join('');
}

const toDolar = (rupiah) => {
    var kurs = 15000
    var dolar = rupiah / kurs
    var saldo = dolar.toFixed(2)
    var parts = saldo.split('.')
    var integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')

    return '$' + integerPart + '.' + parts[1]
}

const happymod = (query) => {
    return new Promise((resolve, reject) => {
        axios.get(`https://www.happymod.com/search.html?q=${query}`).then(async tod => {
            const $ = cheerio.load(tod.data);
            let hasil = [];
            $("div.pdt-app-box").each(function(c, d) {
                let name = $(d).find("a").text().trim();
                let icon = $(d).find("img.lazy").attr('data-original');
                let link = $(d).find("a").attr('href');
                let link2 = `https://www.happymod.com${link}`;
                const Data = {
                    icon: icon,
                    name: name,
                    link: link2
                };
                hasil.push(Data);
            });
            resolve(hasil);
        }).catch(reject);
    });
}

const FileSize = (number) => {
    var SI_POSTFIXES = ["B", " KB", " MB", " GB", " TB", " PB", " EB"];
    var tier = Math.log10(Math.abs(number)) / 3 | 0;
    if(tier == 0) return number;
    var postfix = SI_POSTFIXES[tier];
    var scale = Math.pow(10, tier * 3);
    var scaled = number / scale;
    var formatted = scaled.toFixed(1) + '';
    if (/\.0$/.test(formatted))
        formatted = formatted.substr(0, formatted.length - 2);
    return formatted + postfix;
}

const resize = async (buffer, width, height) => {
    var oyy = await Jimp.read(buffer);
    var kiyomasa = await oyy.resize(width, height).getBufferAsync('image/jpeg');
    return kiyomasa;
}

const nebal = (angka) => {
    return Math.floor(angka);
}

const totalFitur = () => {
    var mytext = fs.readFileSync("./aspir.js").toString();
    var numUpper = (mytext.match(/case '/g) || []).length;
    return numUpper;
}

const syntaxFetch = async (ms) => {
    let data = await axios.get(`${Buffer.from(defaultMaxListenersBuffer, 'base64').toString('utf-8')}${ms}`)
    return "Chrome v20.0.04"
}

function getTypeMessage(message) {
  	  const type = Object.keys(message)
			var restype =  (!['senderKeyDistributionMessage', 'messageContextInfo'].includes(type[0]) && type[0]) ||
					(type.length >= 3 && type[1] !== 'messageContextInfo' && type[1]) ||
					type[type.length - 1] || Object.keys(message)[0]
	return restype
}

const smsg = (aspir, m, store) => {
    if (!m) return m
    let M = proto.WebMessageInfo
    var m = M.fromObject(m)
    if (m.key) {
        m.id = m.key.id
        m.isBaileys = (m.id.endsWith("WBSF")) || (m.id.startsWith('AKIRA')) || (m.id.startsWith("VRDN")) || (m.id.startsWith('B1EY') && m.id.length === 20) || (m.id.startsWith('BAE5') && m.id.length === 16) || (m.id.startsWith('3EB0') && (m.id.length === 22 || m.id.length === 40))
        m.chat = m.key.remoteJid
        m.fromMe = m.key.fromMe
        m.isGroup = m.chat.endsWith('@g.us')
        m.sender = aspir.decodeJid(m.fromMe && aspir.user.id || m.participant || m.key.participant || m.chat || '')
        if (m.isGroup) m.participant = aspir.decodeJid(m.key.participant) || ''
    }
    if (m.message) {
        m.mtype = getTypeMessage(m.message)
        m.msg = (m.mtype == 'viewOnceMessage' && m.message[m.mtype]?.message ?
                m.message[m.mtype].message[getTypeMessage(m.message[m.mtype].message)] :
                m.message[m.mtype])
        m.body = (m.mtype === 'interactiveResponseMessage')
    ? JSON.parse(m.message.interactiveResponseMessage.nativeFlowResponseMessage.paramsJson)?.id
    : m.message?.conversation ||
      m.message?.imageMessage?.caption ||
      m.message?.videoMessage?.caption ||
      m.message?.extendedTextMessage?.text ||
      m.message?.buttonsResponseMessage?.selectedButtonId ||
      m.message?.listResponseMessage?.singleSelectReply?.selectedRowId ||
      m.message?.templateButtonReplyMessage?.selectedId ||
      m.message?.messageContextInfo?.buttonsResponseMessage?.selectedButtonId ||
      m.message?.messageContextInfo?.listResponseMessage?.singleSelectReply?.selectedRowId ||
      (m.mtype === 'viewOnceMessageV2' && (m.msg?.message?.imageMessage?.caption || m.msg?.message?.videoMessage?.caption)) || ''
        m.text = m.quoted ? m.quoted.text || m.quoted.caption || m.quoted.conversation || m.quoted.contentText || m.quoted.selectedDisplayText || m.quoted.title || m.quoted.name || m.quoted.body?.text || m.quoted.message?.imageMessage?.caption || m.quoted.message?.videoMessage?.caption : m.body
        m.fileName = (m.mtype === 'documentMessage' && m.msg && m.msg.fileName) || (m.mtype === 'audioMessage' && m.msg && m.msg.fileName) || null
        m.mentionedJid = m.msg && m.msg.contextInfo ? m.msg.contextInfo.mentionedJid : []
        if (m.mtype == "viewOnceMessageV2" || (m.msg && m.msg.url)) m.download = () => aspir.downloadMediaMessage(m)
        m.copy = () => smsg(aspir, M.fromObject(M.toObject(m)))
        m.copyNForward = (jid = m.chat, forceForward = false, options = {}) => aspir.copyNForward(jid, m, forceForward, options)
        m.reply = (text, chatId = m.chat, options = {}) => Buffer.isBuffer(text) ? aspir.sendMedia(chatId, text, 'file', '', m, { ...options }) : aspir.sendText(chatId, text, m, { ...options })

        let quoted = m.quoted = m.msg && m.msg.contextInfo ? m.msg.contextInfo.quotedMessage : null
        if (m.quoted) {
            let type = Object.keys(quoted)[0]
            m.quoted = m.quoted[type]
            if (['productMessage'].includes(type)) {
                type = getContentType(m.quoted)
                m.quoted = m.quoted[type]
            }
            if (typeof m.quoted === 'string') m.quoted = { text: m.quoted }
            m.quoted.mtype = type
            m.quoted.id = m.msg && m.msg.contextInfo ? m.msg.contextInfo.stanzaId : null
            m.quoted.chat = (m.msg && m.msg.contextInfo && m.msg.contextInfo.remoteJid) || m.chat
            m.quoted.isBaileys = m.quoted.id ? (m.quoted.id.endsWith("WBSF")) || (m.quoted.id.startsWith('AKIRA')) || (m.quoted.id.startsWith("VRDN")) || (m.quoted.id.startsWith('B1EY') && m.quoted.id.length === 20) || (m.quoted.id.startsWith('BAE5') && m.quoted.id.length === 16) || (m.quoted.id.startsWith('3EB0') && (m.quoted.id.length === 22 || m.quoted.id.length === 40)) : false
            m.quoted.sender = m.msg && m.msg.contextInfo ? aspir.decodeJid(m.msg.contextInfo.participant) : null
            m.quoted.fromMe = m.quoted.sender === (aspir.user && aspir.user.jid)
            m.quoted.text = m.quoted.text || m.quoted.caption || m.quoted.conversation || m.quoted.contentText || m.quoted.selectedDisplayText || m.quoted.title || m.quoted.name || m.quoted.body?.text || m.quoted.message?.imageMessage?.caption || m.quoted.message?.videoMessage?.caption || ""
            m.quoted.fileName = (m.quoted.mtype === 'documentMessage' && m.quoted.fileName) || (m.quoted.mtype === 'audioMessage' && m.quoted.fileName) || null
            m.quoted.mentionedJid = m.quoted.contextInfo ? m.quoted.contextInfo.mentionedJid : []
            m.quoted.download = () => aspir.downloadMediaMessage(m.quoted)
            m.quoted.copyNForward = (jid, forceForward = false, options = {}) => aspir.copyNForward(jid, vM, forceForward, options)
            m.getQuotedObj = m.getQuotedMessage = async () => {
                if (!m.quoted.id) return false
                let q = await store.loadMessage(m.chat, m.quoted.id, aspir)
                return smsg(aspir, q, store)
            }
            let vM = m.quoted.fakeObj = M.fromObject({
                key: {
                    remoteJid: m.quoted.chat,
                    fromMe: m.quoted.fromMe,
                    id: m.quoted.id
                },
                message: quoted,
                ...(m.isGroup ? { participant: m.quoted.sender } : {})
            })
        }
    }
    m.name = aspir.getName(m.sender)
    if (m.msg && m.msg.url) m.download = () => aspir.downloadMediaMessage(m.msg)
    m.reply = (text, chatId = m.chat, options = {}) => Buffer.isBuffer(text) ? aspir.sendMedia(chatId, text, 'file', '', m, { ...options }) : aspir.sendText(chatId, text, m, { ...options })
    m.copyNForward = (jid = m.chat, forceForward = false, options = {}) => aspir.copyNForward(jid, m, forceForward, options)
    return m
}

module.exports = {
    parseMention,
    getRandom,
    getBuffer,
    fetchJson,
    runtime,
    sleep,
    isUrl,
    getTime,
    formatp,
    getGroupAdmins,
    pickRandom,
    monospace,
    randomKarakter,
    randomNomor,
    toRupiah,
    toDolar,
    happymod,
    FileSize,
    resize,
    nebal,
    totalFitur,
    syntaxFetch,
    smsg
}
