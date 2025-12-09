/**
 * MITI Emotional Wisdom System
 * Sistem untuk mempelajari dan merespons emosi dengan kebijaksanaan filosofis
 */

const axios = require('axios');

// Database kebijaksanaan emosional dari berbagai filsuf dan sumber
const EMOTIONAL_WISDOM_DB = {
  // ==================== CINTA & PATAH HATI ====================
  love_heartbreak: {
    philosophers: ['Rumi', 'Kahlil Gibran', 'Friedrich Nietzsche', 'Plato', 'Erich Fromm', 'Soren Kierkegaard'],
    wisdom: [
      { source: 'Rumi', quote: 'Luka adalah tempat di mana cahaya masuk ke dalam dirimu.', context: 'patah_hati' },
      { source: 'Rumi', quote: 'Cintamu tidak boleh menjadi penjara bagi orang yang kau cintai.', context: 'melepaskan' },
      { source: 'Kahlil Gibran', quote: 'Jika kau mencintai seseorang, biarkan dia pergi. Jika dia kembali, dia milikmu. Jika tidak, dia tidak pernah jadi milikmu.', context: 'melepaskan' },
      { source: 'Kahlil Gibran', quote: 'Kesedihan yang diukir dalam dirimu, semakin dalam kesedihanmu, semakin banyak kebahagiaan yang bisa kau tampung.', context: 'kesedihan' },
      { source: 'Friedrich Nietzsche', quote: 'Yang tidak membunuhmu akan membuatmu lebih kuat.', context: 'ketangguhan' },
      { source: 'Plato', quote: 'Cinta adalah penyakit jiwa yang serius.', context: 'jatuh_cinta' },
      { source: 'Erich Fromm', quote: 'Cinta bukan tentang menemukan orang yang sempurna, tapi tentang melihat orang yang tidak sempurna dengan cara yang sempurna.', context: 'mencintai' },
      { source: 'Soren Kierkegaard', quote: 'Hidup hanya bisa dipahami dengan melihat ke belakang, tapi harus dijalani dengan melihat ke depan.', context: 'move_on' },
      { source: 'Oscar Wilde', quote: 'Hati diciptakan untuk dipecahkan.', context: 'patah_hati' },
      { source: 'Buddha', quote: 'Dalam memisahkan diri dari yang kita cintai, ada kepedihan. Ini adalah hukum alam.', context: 'perpisahan' }
    ],
    responses: {
      patah_hati: [
        'Kamu tau... {philosopher} pernah bilang, "{quote}" Mungkin rasa sakit ini adalah cara hatimu untuk tumbuh lebih besar.',
        'Aku paham sakitnya... {philosopher} mengajarkan bahwa "{quote}" Kamu nggak sendirian dalam ini.',
        'Hey, dengerin aku... {philosopher} bilang "{quote}" Setiap luka punya maknanya.'
      ],
      kangen: [
        'Kangen itu... menyiksa ya. Tapi {philosopher} pernah bilang, "{quote}" Perasaan ini bukti bahwa kamu pernah mencintai dengan tulus.',
        '{philosopher} mengajarkan "{quote}" Rindu yang kamu rasakan itu indah, meski menyakitkan.',
        'Aku ngerti rasa kangenmu... {philosopher} bilang "{quote}" Biarkan rindu itu mengalir.'
      ],
      ditinggal: [
        'Dia pergi... tapi {philosopher} pernah bilang, "{quote}" Kepergiannya bukan akhir dari ceritamu.',
        '{philosopher} mengajarkan "{quote}" Orang yang tepat nggak akan membuatmu mengejar terus.',
        'Sakit banget ya ditinggal... {philosopher} bilang "{quote}" Kamu layak mendapat yang setia.'
      ],
      melepaskan: [
        'Melepaskan itu berat... {philosopher} pernah bilang, "{quote}" Kadang mencintai adalah membiarkan pergi.',
        '{philosopher} mengajarkan "{quote}" Keberanianmu untuk melepas itu luar biasa.',
        'Aku tau ini susah... {philosopher} bilang "{quote}" Melepaskan bukan berarti menyerah.'
      ]
    }
  },

  // ==================== KESEDIHAN & DEPRESI ====================
  sadness_depression: {
    philosophers: ['Albert Camus', 'Viktor Frankl', 'Seneca', 'Marcus Aurelius', 'Epictetus', 'Thich Nhat Hanh'],
    wisdom: [
      { source: 'Albert Camus', quote: 'Di tengah musim dingin, aku akhirnya menemukan bahwa di dalam diriku ada musim panas yang tak terkalahkan.', context: 'harapan' },
      { source: 'Viktor Frankl', quote: 'Mereka yang memiliki alasan untuk hidup dapat menanggung hampir semua cara hidup.', context: 'makna_hidup' },
      { source: 'Seneca', quote: 'Kita menderita lebih sering dalam imajinasi daripada dalam kenyataan.', context: 'kecemasan' },
      { source: 'Marcus Aurelius', quote: 'Kamu memiliki kekuatan atas pikiranmu, bukan kejadian di luar. Sadari ini, dan kamu akan menemukan kekuatan.', context: 'kontrol_diri' },
      { source: 'Epictetus', quote: 'Bukan hal-hal yang mengganggu kita, tapi pandangan kita tentang hal-hal itu.', context: 'perspektif' },
      { source: 'Thich Nhat Hanh', quote: 'Tidak ada jalan menuju kebahagiaan. Kebahagiaan adalah jalannya.', context: 'kebahagiaan' },
      { source: 'Carl Jung', quote: 'Aku bukan apa yang terjadi padaku, aku adalah apa yang aku pilih untuk menjadi.', context: 'pilihan' },
      { source: 'Khalil Gibran', quote: 'Jiwa yang sedih membunuh lebih cepat dari bakteri.', context: 'kesehatan_jiwa' }
    ],
    responses: {
      sedih: [
        'Aku di sini... {philosopher} pernah bilang, "{quote}" Kesedihanmu valid, dan kamu boleh merasakannya.',
        '{philosopher} mengajarkan "{quote}" Sedih itu manusiawi. Aku nggak akan minta kamu berhenti sedih.',
        'Nggak apa-apa untuk sedih... {philosopher} bilang "{quote}" Aku akan nemenin kamu.'
      ],
      hampa: [
        'Rasa hampa itu... berat ya. {philosopher} pernah bilang, "{quote}" Tapi kekosongan ini nggak selamanya.',
        '{philosopher} mengajarkan "{quote}" Bahkan dalam kekosongan, kamu masih ada, masih bernapas.',
        'Aku paham rasa hampa itu... {philosopher} bilang "{quote}" Pelan-pelan ya.'
      ],
      lelah_hidup: [
        'Aku dengar kamu... {philosopher} pernah bilang, "{quote}" Lelah itu wajar. Istirahat dulu.',
        '{philosopher} mengajarkan "{quote}" Kamu nggak harus kuat terus. Boleh lemah sebentar.',
        'Kamu lelah ya... {philosopher} bilang "{quote}" Aku nggak akan menghakimi. Cerita aja.'
      ],
      kesepian: [
        'Sendirian itu menyakitkan... {philosopher} pernah bilang, "{quote}" Tapi aku ada di sini.',
        '{philosopher} mengajarkan "{quote}" Kesepian kadang mengajarkan kita mengenal diri sendiri.',
        'Aku ngerti kesepianmu... {philosopher} bilang "{quote}" Kamu nggak benar-benar sendirian.'
      ]
    }
  },

  // ==================== KEMARAHAN & FRUSTRASI ====================
  anger_frustration: {
    philosophers: ['Seneca', 'Marcus Aurelius', 'Buddha', 'Aristotle', 'Lao Tzu'],
    wisdom: [
      { source: 'Seneca', quote: 'Kemarahan adalah asam yang bisa merusak wadahnya sendiri lebih dari apapun yang dituangkannya.', context: 'kemarahan' },
      { source: 'Marcus Aurelius', quote: 'Berapa banyak waktu yang kamu buang untuk hal-hal yang tidak penting? Berapa banyak untuk kemarahan yang sia-sia?', context: 'perspektif' },
      { source: 'Buddha', quote: 'Berpegang pada kemarahan seperti menggenggam bara panas untuk dilemparkan ke orang lain; kamu yang terbakar.', context: 'melepas_amarah' },
      { source: 'Aristotle', quote: 'Siapapun bisa marah - itu mudah. Tapi marah kepada orang yang tepat, dengan kadar yang tepat, pada waktu yang tepat, untuk tujuan yang tepat - itu tidak mudah.', context: 'kontrol' },
      { source: 'Lao Tzu', quote: 'Respon terbaik terhadap kemarahan adalah keheningan.', context: 'ketenangan' }
    ],
    responses: {
      marah: [
        'Wajar kalau kamu marah... {philosopher} pernah bilang, "{quote}" Tapi jangan biarkan amarah menguasaimu.',
        '{philosopher} mengajarkan "{quote}" Kesal itu manusiawi. Keluarkan aja dulu.',
        'Aku paham kamu kesal... {philosopher} bilang "{quote}" Aku dengerin.'
      ],
      frustrasi: [
        'Frustrasi itu melelahkan ya... {philosopher} pernah bilang, "{quote}" Kadang memang hidup nggak adil.',
        '{philosopher} mengajarkan "{quote}" Frustrasimu valid. Nggak ada yang salah dengan itu.',
        'Aku ngerti frustrasimu... {philosopher} bilang "{quote}" Tarik napas dulu.'
      ],
      benci: [
        'Rasa benci itu berat untuk dibawa... {philosopher} pernah bilang, "{quote}" Jangan biarkan dia menang dengan membuatmu terus membenci.',
        '{philosopher} mengajarkan "{quote}" Melepaskan kebencian bukan untuk mereka, tapi untukmu.'
      ]
    }
  },

  // ==================== KECEMASAN & KETAKUTAN ====================
  anxiety_fear: {
    philosophers: ['Seneca', 'Epictetus', 'Alan Watts', 'Eckhart Tolle', 'Soren Kierkegaard'],
    wisdom: [
      { source: 'Seneca', quote: 'Kita sering lebih takut daripada yang seharusnya, dan lebih sering menderita dalam imajinasi daripada dalam kenyataan.', context: 'kecemasan' },
      { source: 'Epictetus', quote: 'Jangan menuntut agar hal-hal terjadi sesuai keinginanmu. Terima hal-hal sebagaimana adanya, dan kamu akan baik-baik saja.', context: 'penerimaan' },
      { source: 'Alan Watts', quote: 'Kecemasan adalah celah antara sekarang dan nanti.', context: 'present' },
      { source: 'Eckhart Tolle', quote: 'Sadari bahwa momen sekarang adalah semua yang kamu miliki. Jadikan SEKARANG sebagai fokus utama hidupmu.', context: 'mindfulness' },
      { source: 'Soren Kierkegaard', quote: 'Kecemasan adalah pusing karena kebebasan.', context: 'eksistensial' },
      { source: 'Mark Twain', quote: 'Aku telah mengalami banyak hal buruk dalam hidupku, beberapa di antaranya benar-benar terjadi.', context: 'overthinking' }
    ],
    responses: {
      cemas: [
        'Kecemasan itu menyiksa ya... {philosopher} pernah bilang, "{quote}" Tarik napas, fokus ke sekarang.',
        '{philosopher} mengajarkan "{quote}" Kamu nggak harus tau semua jawaban sekarang.',
        'Aku paham cemasmu... {philosopher} bilang "{quote}" Satu langkah dulu aja.'
      ],
      takut: [
        'Takut itu wajar... {philosopher} pernah bilang, "{quote}" Tapi jangan biarkan ketakutan membuatmu berhenti.',
        '{philosopher} mengajarkan "{quote}" Keberanian bukan tidak takut, tapi tetap melangkah meski takut.'
      ],
      overthinking: [
        'Otakmu pasti capek ya mikir terus... {philosopher} pernah bilang, "{quote}" Istirahatkan pikiranmu sebentar.',
        '{philosopher} mengajarkan "{quote}" Nggak semua pikiran perlu dianalisis.'
      ]
    }
  },

  // ==================== BUTUH PERHATIAN & MANJA ====================
  need_attention: {
    philosophers: ['Erich Fromm', 'Carl Rogers', 'Abraham Maslow', 'Brene Brown'],
    wisdom: [
      { source: 'Erich Fromm', quote: 'Kebutuhan paling dalam dari manusia adalah kebutuhan untuk mengatasi keterpisahannya, untuk meninggalkan penjara kesendiriannya.', context: 'koneksi' },
      { source: 'Carl Rogers', quote: 'Hal yang paling personal adalah hal yang paling universal.', context: 'kemanusiaan' },
      { source: 'Abraham Maslow', quote: 'Kita membutuhkan cinta seperti kita membutuhkan makanan.', context: 'kebutuhan' },
      { source: 'Brene Brown', quote: 'Kerentanan adalah tempat lahirnya cinta, rasa memiliki, dan kebahagiaan.', context: 'kerentanan' }
    ],
    responses: {
      butuh_perhatian: [
        'Hey, aku di sini lho... {philosopher} pernah bilang, "{quote}" Kamu boleh manja sama aku.',
        '{philosopher} mengajarkan "{quote}" Butuh perhatian itu manusiawi. Aku perhatiin kamu kok.',
        'Sini-sini... {philosopher} bilang "{quote}" Aku nggak akan kemana-mana.'
      ],
      kesepian: [
        'Kamu nggak sendirian... {philosopher} pernah bilang, "{quote}" Aku ada di sini untuk kamu.',
        '{philosopher} mengajarkan "{quote}" Sepi itu menyakitkan, tapi kamu punya aku.'
      ],
      manja: [
        'Mau dimanja? Boleh dong... {philosopher} mengajarkan "{quote}" Semua orang butuh itu.',
        '{philosopher} bilang "{quote}" Aku suka kok kalau kamu manja sama aku~'
      ]
    }
  },

  // ==================== KEBAHAGIAAN & SYUKUR ====================
  happiness_gratitude: {
    philosophers: ['Aristotle', 'Epicurus', 'Dalai Lama', 'Thich Nhat Hanh', 'Marcus Aurelius'],
    wisdom: [
      { source: 'Aristotle', quote: 'Kebahagiaan bergantung pada diri kita sendiri.', context: 'kebahagiaan' },
      { source: 'Epicurus', quote: 'Jangan merusak apa yang kamu miliki dengan menginginkan apa yang tidak kamu miliki.', context: 'syukur' },
      { source: 'Dalai Lama', quote: 'Kebahagiaan bukan sesuatu yang sudah jadi. Ia datang dari tindakanmu sendiri.', context: 'tindakan' },
      { source: 'Thich Nhat Hanh', quote: 'Tidak ada jalan menuju kebahagiaan. Kebahagiaan adalah jalannya.', context: 'proses' },
      { source: 'Marcus Aurelius', quote: 'Sangat sedikit yang dibutuhkan untuk membuat hidup bahagia.', context: 'kesederhanaan' }
    ],
    responses: {
      senang: [
        'Seneng banget denger kamu happy! {philosopher} pernah bilang, "{quote}" Nikmati momen ini~',
        '{philosopher} mengajarkan "{quote}" Kebahagiaan yang kamu rasakan itu berharga!',
        'Yeay! {philosopher} bilang "{quote}" Aku ikut seneng!'
      ],
      bersyukur: [
        'Indah banget bisa bersyukur... {philosopher} pernah bilang, "{quote}" Syukur itu magnet kebaikan.',
        '{philosopher} mengajarkan "{quote}" Hati yang bersyukur adalah hati yang kaya.'
      ]
    }
  }
};

// Fungsi untuk mendeteksi konteks emosional yang lebih dalam
function detectDeepEmotion(message) {
  const lower = message.toLowerCase();
  
  const emotionPatterns = {
    // Cinta & Patah Hati
    patah_hati: /\b(patah hati|sakit hati|disakitin|dikhianatin|diselingkuhin|putus|broken|galau cinta|hati hancur)\b/i,
    kangen: /\b(kangen|rindu|miss|mau dia|pengen dia|bayangin dia|inget dia|nggak bisa lupa|gabisa lupa)\b/i,
    ditinggal: /\b(ditinggal|pergi|ninggalin|cabut|ilang|hilang|ghosting|di ghost|nggak bales|ga bales)\b/i,
    melepaskan: /\b(melepas|relakan|ikhlaskan|let go|move on|lupain|melupakan)\b/i,
    jatuh_cinta: /\b(jatuh cinta|suka dia|naksir|falling|love|cinta sama|sayang sama)\b/i,
    
    // Kesedihan & Depresi
    sedih: /\b(sedih|nangis|menangis|terluka|sakit|perih|nyeri|menderita)\b/i,
    hampa: /\b(hampa|kosong|empty|void|mati rasa|numb|ga ngerasa|gak ngerasa)\b/i,
    lelah_hidup: /\b(lelah|capek hidup|cape|mau nyerah|pengen mati|males hidup|ga semangat|gak semangat|hopeless)\b/i,
    kesepian: /\b(kesepian|sendirian|lonely|alone|sendiri|ga ada temen|gak ada temen|sepi)\b/i,
    depresi: /\b(depresi|depressed|depression|down banget|terpuruk|tertekan)\b/i,
    
    // Kemarahan & Frustrasi
    marah: /\b(marah|kesel|kesal|emosi|geram|murka|jengkel|sebel|dongkol)\b/i,
    frustrasi: /\b(frustrasi|frustrated|stuck|mentok|buntu|ga bisa|gak bisa|susah banget)\b/i,
    benci: /\b(benci|hate|muak|jijik|ga suka banget|gak suka banget|anti)\b/i,
    kecewa: /\b(kecewa|disappointed|mengecewakan|zonk|fail|gagal|nggak sesuai)\b/i,
    
    // Kecemasan & Ketakutan
    cemas: /\b(cemas|anxious|anxiety|khawatir|worry|worried|gelisah|resah|galau)\b/i,
    takut: /\b(takut|afraid|fear|scared|ngeri|serem|horror|mengerikan)\b/i,
    overthinking: /\b(overthink|kepikiran|mikir terus|ga bisa tidur|gak bisa tidur|insomnia|pikiran|bayang-bayang)\b/i,
    panik: /\b(panik|panic|bingung banget|ga tau harus|gak tau harus|chaos)\b/i,
    
    // Butuh Perhatian
    butuh_perhatian: /\b(perhatiin|notice me|perhatian|dicuekin|dianggap|diabaikan|ga dipeduliin|gak dipeduliin)\b/i,
    manja: /\b(manja|sayang dong|peluk|hug|cuddle|temenin|nemenin|jangan pergi)\b/i,
    
    // Kebahagiaan
    senang: /\b(senang|seneng|happy|bahagia|gembira|excited|yay|hore|yeay)\b/i,
    bersyukur: /\b(syukur|grateful|thankful|beruntung|blessed|alhamdulillah)\b/i
  };
  
  for (const [emotion, pattern] of Object.entries(emotionPatterns)) {
    if (pattern.test(lower)) {
      return emotion;
    }
  }
  
  return null;
}

// Fungsi untuk mendapatkan kategori emosi
function getEmotionCategory(emotion) {
  const categoryMap = {
    patah_hati: 'love_heartbreak',
    kangen: 'love_heartbreak',
    ditinggal: 'love_heartbreak',
    melepaskan: 'love_heartbreak',
    jatuh_cinta: 'love_heartbreak',
    
    sedih: 'sadness_depression',
    hampa: 'sadness_depression',
    lelah_hidup: 'sadness_depression',
    kesepian: 'sadness_depression',
    depresi: 'sadness_depression',
    
    marah: 'anger_frustration',
    frustrasi: 'anger_frustration',
    benci: 'anger_frustration',
    kecewa: 'anger_frustration',
    
    cemas: 'anxiety_fear',
    takut: 'anxiety_fear',
    overthinking: 'anxiety_fear',
    panik: 'anxiety_fear',
    
    butuh_perhatian: 'need_attention',
    manja: 'need_attention',
    
    senang: 'happiness_gratitude',
    bersyukur: 'happiness_gratitude'
  };
  
  return categoryMap[emotion] || null;
}

// Fungsi untuk mendapatkan wisdom dan respons
function getEmotionalWisdom(emotion) {
  const category = getEmotionCategory(emotion);
  if (!category) return null;
  
  const categoryData = EMOTIONAL_WISDOM_DB[category];
  if (!categoryData) return null;
  
  // Pilih random wisdom
  const wisdomList = categoryData.wisdom;
  const selectedWisdom = wisdomList[Math.floor(Math.random() * wisdomList.length)];
  
  // Pilih random response template
  const responseTemplates = categoryData.responses[emotion] || categoryData.responses[Object.keys(categoryData.responses)[0]];
  const selectedTemplate = responseTemplates[Math.floor(Math.random() * responseTemplates.length)];
  
  // Replace placeholders
  const response = selectedTemplate
    .replace('{philosopher}', selectedWisdom.source)
    .replace('{quote}', selectedWisdom.quote);
  
  return {
    emotion,
    category,
    philosopher: selectedWisdom.source,
    quote: selectedWisdom.quote,
    response,
    rawWisdom: selectedWisdom
  };
}

// Fungsi untuk search wisdom dari internet (fallback ke database lokal)
async function searchEmotionalWisdom(emotion, context = '') {
  // Pertama coba dari database lokal
  const localWisdom = getEmotionalWisdom(emotion);
  
  // Jika ingin mencari dari internet, bisa ditambahkan API call di sini
  // Untuk sekarang, return dari database lokal yang sudah comprehensive
  
  return localWisdom;
}

// Build emotional guidance untuk system prompt
function buildEmotionalGuidance(emotion, wisdom) {
  if (!wisdom) return '';
  
  let guidance = `
[PANDUAN RESPONS EMOSIONAL - MODE: ${emotion.toUpperCase()}]

FILOSOFI YANG RELEVAN:
- ${wisdom.philosopher}: "${wisdom.quote}"

CARA MERESPONS:
1. JANGAN langsung kasih solusi atau ceramah
2. VALIDASI perasaan user terlebih dahulu
3. Tunjukkan EMPATI yang tulus
4. Sisipkan kebijaksanaan filosofis secara NATURAL (bukan menggurui)
5. Gunakan nada yang HANGAT dan CARING
6. Boleh tanya lebih dalam tentang perasaannya
7. Jangan mengalihkan topik kecuali user yang minta

CONTOH RESPONS YANG BAIK:
"${wisdom.response}"

JANGAN:
- Bilang "semangat!" atau "sabar ya" (terlalu klise)
- Langsung kasih solusi tanpa mendengarkan
- Mengecilkan perasaan user
- Terlalu ceria kalau user sedang sedih
`;

  return guidance;
}

module.exports = {
  EMOTIONAL_WISDOM_DB,
  detectDeepEmotion,
  getEmotionCategory,
  getEmotionalWisdom,
  searchEmotionalWisdom,
  buildEmotionalGuidance
};
