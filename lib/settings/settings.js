const fs = require('fs')
const path = require('path')

// Initialize global database
global.db = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'db', 'database.json'), 'utf8'))

global.storename = "Alstear"
global.botname = "Aspira"
global.ownername = "Alstear"
global.creator = "6285778216386"
global.owner = "6285778216386"
global.version = "2.7"

global.packname = "Aspira"
global.author = "Sticker"
global.web = ""
global.wm = "Alstear-V.21"
global.chjid = ""

global.sessionName = "session"
global.botNumber = "6288210545011"

global.sch = "https://whatsapp.com/channel/0029VaeTP0A9RZAc27eGzW1Q"
global.sgc = "https://chat.whatsapp.com/JMxvNANUV1gEXKmXMl3zvO"
global.stg = ""
global.syt = "https://youtube.com/@alstear-v.21?si=4SFBa_DaT229haHF"
global.sig = "-"
global.thumb = "https://pomf2.lain.la/f/26ffiono.jpg"
global.thumb2 = "https://pomf2.lain.la/f/2f6pcdox.jpg"

global.dana = ""
global.gopay = ""
global.ovo = ""
global.pulsa = ""
global.rek = ""

// Set store
global.memberID = "-"
global.pin = "-"
global.pw = "-"
global.merchant = "-"
global.codeqr = "-"
global.keyorkut = "-"

// Kalo gk ada
global.qris = ""
// Ubah ke false, hapus " "

global.skizapi = "AdpStore"
global.neoxrapi = "b70gy1"
global.ariekey = "APIKEY"
global.onekey = "FNrR3eiJR6PFeZW"
global.apikeyVirtuSim = "Av0xSrW3w5U9BXRp2qkGIdHL84msgl"
// ========== GROQ API KEY ROTATION SYSTEM ==========
// 3 API Keys dengan rotasi bergantian (satu key sampai limit, baru pindah)
global.groqApiKeys = [
    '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',
    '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',
    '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'
];
global.groqKeyIndex = 0;
global.groqKeyUsage = { count: 0, resetTime: Date.now() };
const GROQ_MAX_RPM = 5; // Max requests per minute per key (5 = lebih cepat rotate)
const GROQ_RESET_INTERVAL = 60000; // 1 menit

// Function untuk get API key - bergantian satu per satu
global.getGroqApiKey = () => {
    const now = Date.now();

    // Reset count jika sudah lewat 1 menit
    if (now - global.groqKeyUsage.resetTime >= GROQ_RESET_INTERVAL) {
        global.groqKeyUsage = { count: 0, resetTime: now };
    }

    // Cek apakah key saat ini sudah limit
    if (global.groqKeyUsage.count >= GROQ_MAX_RPM) {
        // Pindah ke key berikutnya
        global.groqKeyIndex = (global.groqKeyIndex + 1) % global.groqApiKeys.length;
        global.groqKeyUsage = { count: 0, resetTime: now };
        console.log(`[GROQ] Switched to key ${global.groqKeyIndex + 1}`);
    }

    global.groqKeyUsage.count++;
    console.log(`[GROQ] Key ${global.groqKeyIndex + 1}, count: ${global.groqKeyUsage.count}/${GROQ_MAX_RPM}`);
    return global.groqApiKeys[global.groqKeyIndex];
};

// Backward compatibility
Object.defineProperty(global, 'groqApiKey', {
    get: function () { return global.getGroqApiKey(); }
});

// Buat cpanel, dll.
global.domain = "https://panelpribad.heavencraft.my.id/auth/login"
global.apikey = "ptlc_IxcYxAmAI7ujh3Yv7GN8eWh0DHYi1ISeo4Fo23zwbMh"
global.capikey = "ptla_VfiAIhwRz9TwS1aYGgD8aQA2WfVppIvQwzdMMwGfdDt"
global.eggs = "15"
global.locc = "1"
// Akhir domain harus ada /

// Buat cvps, dll.
global.apido = "APIKEY"

global.mess = {
    owner: "Fitur khusus owner!",
    prem: "Fitur khusus premium!",
    grup: "Fitur khusus grup chat!",
    privat: "Fitur khusus privat chat!",
    admin: "Fitur khusus admin!",
    botadmin: "Bot bukan admin!",
    op: "Fitur khusus owner dan premium!",
    or: "Fitur khusus owner dan reseller!",
    ob: "Fitur khusus owner dan bot!",
    oa: "Fitur khusus owner dan admin!"
}

// Username Saweria
global.sw = {
    email: "",
    password: "",
    username: ""
}

// Harga script
global.listsc = {
    aspir: "30000",
}

// true pake prefix
global.autoReplyPrivate = true;
global.prefixx = true
// false no prefix

// Rek. v1/v3
global.tipemenu = "v1"
global.tipeallmenu = "v1"
// v1 sampai v3

global.autotyping = false
global.autoread = true
global.autobio = true
global.anticall = true
global.antispam = false
global.antibot = false
global.welcome = true // welcome+left

// Github settings
global.ghh = {
    name: "",
    token: ""
}

global.gamewaktu = 60
global.limit = 15

global.bejir = (a, b) => {
    let bjir =
    {
        key: {
            remoteJid: 'status@broadcast',
            participant: '0@s.whatsapp.net'
        },
        message: {
            orderMessage: {
                itemCount: 1000,
                status: 1, surface: 1,
                message: a, orderTitle: '', thumbnail: b,
                sellerJid: '0@s.whatsapp.net'
            }
        }
    };
    return bjir
}

// NOTE
// true aktif & false nonaktif

fs.watchFile(__filename, () => {
    fs.unwatchFile(__filename)
    console.log(`Update ${__filename}`)
    delete require.cache[__filename]
    require(__filename)
})
