/**
 * MITI ADVANCED MEMORY SYSTEM
 * Sistem memory komprehensif untuk AI Miti dengan fitur:
 * 1. Time-based session detection
 * 2. Semantic topic detection
 * 3. Multi-topic memory
 * 4. User facts extraction
 * 5. Conversation summarization
 * 6. Topic tagging
 */

const fs = require('fs');
const path = require('path');

// ========== KONFIGURASI ==========
const CONFIG = {
  SESSION_TIMEOUT: 30 * 60 * 1000,      // 30 menit - reset session jika idle
  MAX_HISTORY_PER_TOPIC: 15,             // Max pesan per topik
  MAX_TOPICS: 10,                         // Max topik yang disimpan
  SUMMARIZE_AFTER: 8,                     // Buat ringkasan setelah X pesan
  MAX_FACTS: 20,                          // Max fakta per user
  MEMORY_FILE: path.join(__dirname, '..', '..', 'data', 'db', 'mitiMemory.json')
};

// ========== IN-MEMORY CACHE ==========
let memoryCache = {};
let lastSaveTime = 0;

// ========== LOAD/SAVE MEMORY ==========
function loadMemory() {
  try {
    if (fs.existsSync(CONFIG.MEMORY_FILE)) {
      const data = fs.readFileSync(CONFIG.MEMORY_FILE, 'utf8');
      memoryCache = JSON.parse(data);
    }
  } catch (err) {
    console.error('[MITI MEMORY] Error loading memory:', err.message);
    memoryCache = {};
  }
}

function saveMemory() {
  try {
    // Throttle save - max setiap 5 detik
    const now = Date.now();
    if (now - lastSaveTime < 5000) return;
    lastSaveTime = now;
    
    const dir = path.dirname(CONFIG.MEMORY_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(CONFIG.MEMORY_FILE, JSON.stringify(memoryCache, null, 2));
  } catch (err) {
    console.error('[MITI MEMORY] Error saving memory:', err.message);
  }
}

// Load memory saat module di-require
loadMemory();

// ========== STRUKTUR DATA USER ==========
function initUserMemory(userId) {
  if (!memoryCache[userId]) {
    memoryCache[userId] = {
      // Session tracking
      lastMessageTime: Date.now(),
      currentSessionId: generateSessionId(),
      
      // Multi-topic memory
      topics: {},           // { topicId: { name, messages[], summary, lastActive } }
      currentTopicId: null,
      
      // User facts (persistent)
      facts: {
        nama: '',
        panggilan: '',
        umur: '',
        lokasi: '',
        hobi: [],
        preferensi: [],
        pekerjaan: '',
        custom: {}          // Fakta custom lainnya
      },
      
      // Global summaries
      topicSummaries: [],   // Ringkasan semua topik yang pernah dibahas
      
      // Statistics
      totalMessages: 0,
      createdAt: Date.now()
    };
  }
  return memoryCache[userId];
}

function generateSessionId() {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function generateTopicId() {
  return `topic_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
}

// ========== SESSION MANAGEMENT ==========
function checkSessionTimeout(userId) {
  const user = initUserMemory(userId);
  const now = Date.now();
  const timeSinceLastMessage = now - user.lastMessageTime;
  
  if (timeSinceLastMessage > CONFIG.SESSION_TIMEOUT) {
    // Session timeout - mulai session baru
    return {
      isNewSession: true,
      previousSessionDuration: timeSinceLastMessage,
      previousTopicId: user.currentTopicId
    };
  }
  
  return { isNewSession: false };
}

function startNewSession(userId) {
  const user = initUserMemory(userId);
  
  // Simpan ringkasan topik lama jika ada
  if (user.currentTopicId && user.topics[user.currentTopicId]) {
    const oldTopic = user.topics[user.currentTopicId];
    if (oldTopic.messages.length > 0 && !oldTopic.summary) {
      // Mark untuk summarization nanti
      oldTopic.needsSummary = true;
    }
  }
  
  user.currentSessionId = generateSessionId();
  user.currentTopicId = null;
  user.lastMessageTime = Date.now();
  saveMemory();
  
  return user.currentSessionId;
}

// ========== TOPIC MANAGEMENT ==========
async function detectTopic(userId, message, groqApiKey) {
  const user = initUserMemory(userId);

  // Ambil topik-topik yang ada
  const existingTopics = Object.entries(user.topics).map(([id, topic]) => ({
    id,
    name: topic.name,
    summary: topic.summary || '',
    lastMessage: topic.messages[topic.messages.length - 1]?.content || ''
  }));

  // Jika tidak ada topik atau pesan pertama, buat topik baru
  if (existingTopics.length === 0) {
    return await createNewTopic(userId, message, groqApiKey);
  }

  try {
    // Check for simple continuation: if current topic exists and message doesn't clearly indicate a new topic
    const currentTopic = user.currentTopicId ? user.topics[user.currentTopicId] : null;

    // Simple heuristics to avoid Groq call for obvious continuations
    const newTopicIndicators = ['topik', 'ganti', 'lain', 'beda', 'tukar', 'pindah', 'bukan', 'sebenarnya'];
    const hasNewTopicIndicators = newTopicIndicators.some(indicator =>
      message.toLowerCase().includes(indicator)
    );

    if (currentTopic && !hasNewTopicIndicators && user.currentTopicId) {
      // Check if message seems related to current topic using keywords
      const currentTopicKeywords = (currentTopic.name + ' ' + (currentTopic.summary || '')).toLowerCase();
      const messageLower = message.toLowerCase();

      // If message contains keywords from current topic, continue it
      if (currentTopicKeywords.split(' ').some(keyword =>
          keyword.length > 3 && messageLower.includes(keyword)
      )) {
        return { isNew: false, topicId: user.currentTopicId, topicName: currentTopic.name };
      }

      // If it's a very short/quick response like "ya", "oke", "hmm", likely continuation
      if (message.trim().split(' ').length <= 3 &&
          ['ya', 'oke', 'okee', 'hmm', 'ya', 'yap', 'iy', 'iyaa', 'gitu', 'sama', 'itu', 'tdk', 'tidak'].includes(message.trim().toLowerCase())) {
        return { isNew: false, topicId: user.currentTopicId, topicName: currentTopic.name };
      }
    }

    // Gunakan Groq untuk deteksi apakah ini topik baru atau lanjutan (hanya jika diperlukan)
    const topicListStr = existingTopics.map((t, i) =>
      `${i + 1}. [${t.id}] ${t.name}${t.summary ? ` - ${t.summary.substring(0, 50)}...` : ''}`
    ).join('\n');

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: `Kamu adalah sistem deteksi topik yang sangat akurat. Analisis pesan user dengan cermat dan tentukan:
1. Apakah ini LANJUTAN dari topik yang ada (jika terkait), atau TOPIK BARU (jika benar-benar berbeda)?
2. Jika lanjutan, klasifikasikan seberapa kuat hubungannya (sangat kuat, kuat, sedang, lemah)
3. Jika baru, beri nama topik (max 3 kata dalam bahasa Indonesia)

Kriteria:
- Jika pesan terkait langsung dengan topik tertentu (80%+ relevan): CONTINUE|topic_id
- Jika pesan terkait sedikit tapi masih dalam konteks: CONTINUE|topic_id (dengan tingkat hubungan ringan)
- Jika pesan tidak terkait sama sekali dengan semua topik: NEW|nama_topik

Format jawaban HARUS tepat seperti ini:
- Jika lanjutan kuat: CONTINUE|topic_id
- Jika lanjutan ringan: CONTINUE|topic_id
- Jika baru: NEW|nama_topik

Topik yang ada:
${topicListStr || 'Belum ada topik'}

PESAN USER: "${message}"

JAWABAN (hanya 1 baris sesuai format):`
          },
          { role: 'user', content: `PESAN USER: "${message}"` }
        ],
        max_tokens: 100,
        temperature: 0.1
      })
    });

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content?.trim() || '';

    if (result.startsWith('CONTINUE|')) {
      const topicId = result.replace('CONTINUE|', '').trim();
      if (user.topics[topicId]) {
        return { isNew: false, topicId, topicName: user.topics[topicId].name };
      }
    }

    if (result.startsWith('NEW|')) {
      const topicName = result.replace('NEW|', '').trim();
      return await createNewTopic(userId, message, groqApiKey, topicName);
    }

    // Fallback: cek similarity dengan current topic menggunakan semantic similarity
    if (user.currentTopicId && user.topics[user.currentTopicId]) {
      // Jika tidak yakin, coba deteksi dengan semantic similarity
      const currentTopic = user.topics[user.currentTopicId];
      const similarity = await calculateSemanticSimilarity(message, currentTopic.name + ' ' + (currentTopic.summary || ''), groqApiKey);

      // Jika similarity > 0.3 (30%), lanjutkan topik yang sama
      if (similarity > 0.3) {
        return { isNew: false, topicId: user.currentTopicId, topicName: currentTopic.name };
      }
    }

    // Jika tidak ada hubungan yang jelas, buat topik baru
    return await createNewTopic(userId, message, groqApiKey);

  } catch (err) {
    console.error('[MITI MEMORY] Error detecting topic:', err.message);
    // Fallback: gunakan current topic atau buat baru
    if (user.currentTopicId) {
      const currentTopicName = user.topics[user.currentTopicId]?.name || 'General';
      return { isNew: false, topicId: user.currentTopicId, topicName: currentTopicName };
    }
    return await createNewTopic(userId, message, groqApiKey);
  }
}

async function createNewTopic(userId, message, groqApiKey, suggestedName = null) {
  const user = initUserMemory(userId);
  const topicId = generateTopicId();

  let topicName = suggestedName;

  // Generate nama topik jika belum ada
  if (!topicName) {
    // Try simple keyword-based naming first
    const messageLower = message.toLowerCase();

    // Look for common topic indicators in the message
    if (messageLower.includes('gambar') || messageLower.includes('foto') || messageLower.includes('pict') || messageLower.includes('image')) {
      topicName = 'Gambar';
    } else if (messageLower.includes('video') || messageLower.includes('animasi') || messageLower.includes('movie')) {
      topicName = 'Video';
    } else if (messageLower.includes('musik') || messageLower.includes('lagu') || messageLower.includes('music') || messageLower.includes('song')) {
      topicName = 'Musik';
    } else if (messageLower.includes('code') || messageLower.includes('coding') || messageLower.includes('program')) {
      topicName = 'Coding';
    } else if (messageLower.includes('cari') || messageLower.includes('search') || messageLower.includes('info') || messageLower.includes('google')) {
      topicName = 'Pencarian';
    } else if (messageLower.includes('foto') || messageLower.includes('pap') || messageLower.includes('selfie') || messageLower.includes('picture') || messageLower.includes('pict') || messageLower.includes('photo')) {
      topicName = 'Pap Miti';
    } else if (message.length > 50) { // Long messages likely general chat
      topicName = 'Obrolan Umum';
    } else {
      // Only call Groq for complex topic naming
      try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${groqApiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: 'llama-3.1-8b-instant',
            messages: [
              {
                role: 'system',
                content: 'Beri nama topik percakapan ini dalam 2-3 kata bahasa Indonesia. Jawab HANYA nama topiknya, tanpa penjelasan.'
              },
              { role: 'user', content: message }
            ],
            max_tokens: 20,
            temperature: 0.3
          })
        });

        const data = await response.json();
        topicName = data.choices?.[0]?.message?.content?.trim() || 'Obrolan Umum';
      } catch {
        topicName = 'Obrolan Umum';
      }
    }
  }

  // Cleanup topik lama jika sudah terlalu banyak
  const topicIds = Object.keys(user.topics);
  if (topicIds.length >= CONFIG.MAX_TOPICS) {
    // Hapus topik paling lama yang tidak aktif
    const sortedTopics = topicIds
      .map(id => ({ id, lastActive: user.topics[id].lastActive }))
      .sort((a, b) => a.lastActive - b.lastActive);

    // Hapus 3 topik terlama
    for (let i = 0; i < 3 && i < sortedTopics.length; i++) {
      // Simpan summary sebelum hapus
      const oldTopic = user.topics[sortedTopics[i].id];
      if (oldTopic.summary) {
        user.topicSummaries.push({
          name: oldTopic.name,
          summary: oldTopic.summary,
          date: new Date(oldTopic.lastActive).toLocaleDateString('id-ID')
        });
        // Keep max 20 summaries
        if (user.topicSummaries.length > 20) {
          user.topicSummaries = user.topicSummaries.slice(-20);
        }
      }
      delete user.topics[sortedTopics[i].id];
    }
  }

  user.topics[topicId] = {
    name: topicName,
    messages: [],
    summary: '',
    needsSummary: false,
    lastActive: Date.now(),
    createdAt: Date.now()
  };

  user.currentTopicId = topicId;
  saveMemory();

  return { isNew: true, topicId, topicName };
}

// ========== MESSAGE MANAGEMENT ==========
function addMessage(userId, role, content, topicId = null) {
  const user = initUserMemory(userId);
  const targetTopicId = topicId || user.currentTopicId;
  
  if (!targetTopicId || !user.topics[targetTopicId]) {
    console.error('[MITI MEMORY] No active topic for message');
    return;
  }
  
  const topic = user.topics[targetTopicId];
  
  topic.messages.push({
    role,
    content,
    timestamp: Date.now()
  });
  
  // Trim jika terlalu banyak
  if (topic.messages.length > CONFIG.MAX_HISTORY_PER_TOPIC) {
    topic.messages = topic.messages.slice(-CONFIG.MAX_HISTORY_PER_TOPIC);
  }
  
  topic.lastActive = Date.now();
  user.lastMessageTime = Date.now();
  user.totalMessages++;
  
  // Check apakah perlu summarize
  if (topic.messages.length >= CONFIG.SUMMARIZE_AFTER && !topic.summary) {
    topic.needsSummary = true;
  }
  
  saveMemory();
}

function getRecentMessages(userId, topicId = null, limit = 10) {
  const user = initUserMemory(userId);
  const targetTopicId = topicId || user.currentTopicId;
  
  if (!targetTopicId || !user.topics[targetTopicId]) {
    return [];
  }
  
  const topic = user.topics[targetTopicId];
  const now = Date.now();
  
  // Filter hanya pesan dalam 30 menit terakhir DAN dalam topik yang sama
  return topic.messages
    .filter(msg => (now - msg.timestamp) < CONFIG.SESSION_TIMEOUT)
    .slice(-limit)
    .map(msg => ({ role: msg.role, content: msg.content }));
}

// ========== USER FACTS MANAGEMENT ==========
async function extractAndSaveFacts(userId, message, groqApiKey) {
  const user = initUserMemory(userId);

  // Quick check - skip jika tidak ada indikasi fakta
  const factKeywords = /nama|panggil|umur|usia|tinggal|hobi|suka|kerja|kerjaan|profesi|sekolah|kuliah|benci|tidak suka|favorit|alamat|kota|asal|lives?\s+in/i;
  if (!factKeywords.test(message.toLowerCase())) return;

  // Additional quick check: skip if message is too general or short
  if (message.length < 10 || ['hai', 'hi', 'halo', 'oke', 'ya', 'tidak', 'okee', 'hmm', 'ya', 'yap'].includes(message.toLowerCase().trim())) {
    return;
  }

  try {
    // First, try simple regex-based extraction for common patterns
    const simpleExtractions = {};

    // Extract name patterns
    const nameMatch = message.match(/(?:namaku|saya|aku|panggil saya|panggil aku|kamu bisa panggil saya|kamu bisa panggil aku)\s+(?:si\s+)?(\w+)/i);
    if (nameMatch && nameMatch[1]) {
      simpleExtractions.panggilan = nameMatch[1];
    }

    // Extract age patterns
    const ageMatch = message.match(/(?:umur|usia|berumur|berusia)\s*(\d{1,2})/i);
    if (ageMatch && ageMatch[1]) {
      simpleExtractions.umur = ageMatch[1];
    }

    // Extract location patterns
    const locationMatch = message.match(/(?:tinggal|lives?\s+in|asal|kota|dari)\s+(?:di\s+)?(?:kota\s+)?(\w+)/i);
    if (locationMatch && locationMatch[1]) {
      simpleExtractions.lokasi = locationMatch[1];
    }

    // Extract work patterns
    const workMatch = message.match(/(?:kerja|bekerja|profesi|pekerjaan|kerjaan|jadi|sebagai)\s+(?:sebagai\s+|di\s+)?([^.,!?]+)/i);
    if (workMatch && workMatch[1]) {
      simpleExtractions.pekerjaan = workMatch[1].trim();
    }

    // Update facts directly if we have simple extractions
    if (Object.keys(simpleExtractions).length > 0) {
      if (simpleExtractions.panggilan) user.facts.panggilan = simpleExtractions.panggilan;
      if (simpleExtractions.umur) user.facts.umur = simpleExtractions.umur;
      if (simpleExtractions.lokasi) user.facts.lokasi = simpleExtractions.lokasi;
      if (simpleExtractions.pekerjaan) user.facts.pekerjaan = simpleExtractions.pekerjaan;
      saveMemory();
    }

    // Only call Groq for more complex fact extraction if needed
    const needDetailedExtraction = Object.keys(simpleExtractions).length === 0 ||
      message.toLowerCase().includes('suka') ||
      message.toLowerCase().includes('hobi') ||
      message.toLowerCase().includes('benci') ||
      message.toLowerCase().includes('tidak suka');

    if (!needDetailedExtraction) return;

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: `Ekstrak fakta personal dari pesan user. Jawab dalam format JSON:
{
  "nama": "nama lengkap jika disebutkan atau null",
  "panggilan": "nama panggilan yang diminta atau null",
  "umur": "umur jika disebutkan atau null",
  "lokasi": "kota/tempat tinggal atau null",
  "hobi": ["hobi1", "hobi2"] atau null,
  "pekerjaan": "pekerjaan/profesi atau null",
  "preferensi": ["suka X", "tidak suka Y"] atau null,
  "lainnya": {"key": "value"} untuk fakta lain atau null
}
Jika tidak ada fakta, jawab: {}`
          },
          { role: 'user', content: message }
        ],
        max_tokens: 200,
        temperature: 0
      })
    });

    const data = await response.json();
    const resultText = data.choices?.[0]?.message?.content?.trim() || '{}';

    // Parse JSON
    let facts;
    try {
      // Handle jika ada markdown code block
      const jsonMatch = resultText.match(/\{[\s\S]*\}/);
      facts = JSON.parse(jsonMatch ? jsonMatch[0] : resultText);
    } catch {
      return;
    }

    // Update facts
    if (facts.nama) user.facts.nama = facts.nama;
    if (facts.panggilan) user.facts.panggilan = facts.panggilan;
    if (facts.umur) user.facts.umur = facts.umur;
    if (facts.lokasi) user.facts.lokasi = facts.lokasi;
    if (facts.pekerjaan) user.facts.pekerjaan = facts.pekerjaan;

    if (facts.hobi && Array.isArray(facts.hobi)) {
      const existingHobi = new Set(user.facts.hobi || []);
      facts.hobi.forEach(h => existingHobi.add(h));
      user.facts.hobi = [...existingHobi].slice(0, 10);
    }

    if (facts.preferensi && Array.isArray(facts.preferensi)) {
      const existingPref = new Set(user.facts.preferensi || []);
      facts.preferensi.forEach(p => existingPref.add(p));
      user.facts.preferensi = [...existingPref].slice(0, 15);
    }

    if (facts.lainnya && typeof facts.lainnya === 'object') {
      Object.assign(user.facts.custom, facts.lainnya);
      // Limit custom facts
      const customKeys = Object.keys(user.facts.custom);
      if (customKeys.length > CONFIG.MAX_FACTS) {
        const toRemove = customKeys.slice(0, customKeys.length - CONFIG.MAX_FACTS);
        toRemove.forEach(k => delete user.facts.custom[k]);
      }
    }

    saveMemory();

  } catch (err) {
    console.error('[MITI MEMORY] Error extracting facts:', err.message);
  }
}

function getUserFacts(userId) {
  const user = initUserMemory(userId);
  return user.facts;
}

function buildFactsPrompt(userId) {
  const facts = getUserFacts(userId);
  const parts = [];
  
  if (facts.nama) parts.push(`Nama lengkap user: ${facts.nama}`);
  if (facts.panggilan) parts.push(`User ingin dipanggil: ${facts.panggilan}`);
  if (facts.umur) parts.push(`Umur: ${facts.umur}`);
  if (facts.lokasi) parts.push(`Tinggal di: ${facts.lokasi}`);
  if (facts.pekerjaan) parts.push(`Pekerjaan: ${facts.pekerjaan}`);
  if (facts.hobi?.length) parts.push(`Hobi: ${facts.hobi.join(', ')}`);
  if (facts.preferensi?.length) parts.push(`Preferensi: ${facts.preferensi.join(', ')}`);
  
  const customFacts = Object.entries(facts.custom || {});
  if (customFacts.length) {
    parts.push(`Info lain: ${customFacts.map(([k, v]) => `${k}: ${v}`).join(', ')}`);
  }
  
  return parts.length ? `\n\n[FAKTA TENTANG USER]\n${parts.join('\n')}` : '';
}

// ========== SEMANTIC SIMILARITY CALCULATION ==========
async function calculateSemanticSimilarity(text1, text2, groqApiKey) {
  // First, try a simple keyword overlap as a fast fallback
  const words1 = text1.toLowerCase().split(/\W+/).filter(w => w.length > 2);
  const words2 = text2.toLowerCase().split(/\W+/).filter(w => w.length > 2);

  const commonWords = words1.filter(word => words2.includes(word));
  const keywordSimilarity = commonWords.length / Math.max(words1.length, words2.length);

  // If keyword similarity is high (>0.4) or very low (<0.1), return early without Groq call
  if (keywordSimilarity > 0.4 || keywordSimilarity < 0.1) {
    return keywordSimilarity;
  }

  // Only make Groq call for medium similarity cases that need semantic understanding
  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: `Kamu adalah sistem perbandingan teks. Hitung kesamaan semantik antara dua teks dalam skala 0-1 (0 = tidak sama sekali, 1 = identik).
Fokus pada makna/topik/konten, bukan kesamaan kata.
Contoh:
- "Aku suka makan nasi goreng" vs "Nasi goreng adalah makananku favorit" = tinggi (~0.8)
- "Aku suka makan" vs "Cuaca hari ini cerah" = rendah (~0.1)

Hanya jawab ANGKA antara 0-1, tidak perlu penjelasan.`
          },
          {
            role: 'user',
            content: `Teks 1: "${text1}"\nTeks 2: "${text2}"\n\nSimilariy (0-1):`
          }
        ],
        max_tokens: 10,
        temperature: 0
      })
    });

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content?.trim() || '0';

    // Ambil hanya angka
    const similarity = parseFloat(result.match(/\d+\.?\d*/)?.[0] || '0');
    return Math.min(1, Math.max(0, similarity)); // Batasi 0-1

  } catch (err) {
    console.error('[MITI MEMORY] Error calculating semantic similarity:', err.message);
    return keywordSimilarity; // Fallback to keyword similarity
  }
}

// ========== SUMMARIZATION ==========
async function summarizeTopic(userId, topicId, groqApiKey) {
  const user = initUserMemory(userId);
  
  if (!user.topics[topicId]) return;
  
  const topic = user.topics[topicId];
  if (topic.messages.length < 4) return; // Terlalu sedikit untuk disummarize
  
  try {
    const conversationText = topic.messages
      .map(m => `${m.role === 'user' ? 'User' : 'Miti'}: ${m.content}`)
      .join('\n');
    
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: 'Buat ringkasan SINGKAT (max 2 kalimat) dari percakapan ini. Fokus pada poin utama dan kesimpulan. Bahasa Indonesia.'
          },
          { role: 'user', content: conversationText }
        ],
        max_tokens: 100,
        temperature: 0.3
      })
    });
    
    const data = await response.json();
    const summary = data.choices?.[0]?.message?.content?.trim() || '';
    
    if (summary) {
      topic.summary = summary;
      topic.needsSummary = false;
      saveMemory();
    }
    
    return summary;
    
  } catch (err) {
    console.error('[MITI MEMORY] Error summarizing topic:', err.message);
  }
}

async function summarizeIfNeeded(userId, groqApiKey) {
  const user = initUserMemory(userId);
  
  // Cari topik yang perlu disummarize
  for (const [topicId, topic] of Object.entries(user.topics)) {
    if (topic.needsSummary && topic.messages.length >= CONFIG.SUMMARIZE_AFTER) {
      await summarizeTopic(userId, topicId, groqApiKey);
    }
  }
}

// ========== BUILD CONTEXT FOR GROQ ==========
function buildContextForGroq(userId) {
  const user = initUserMemory(userId);

  // 1. Recent messages dari current topic
  const recentMessages = getRecentMessages(userId, null, 10);

  // 2. Ringkasan topik lain yang relevan
  const otherTopicsSummary = Object.entries(user.topics)
    .filter(([id]) => id !== user.currentTopicId)
    .filter(([, topic]) => topic.summary)
    .map(([, topic]) => `[${topic.name}]: ${topic.summary}`)
    .slice(0, 3)
    .join('\n');

  // 3. Ringkasan topik-topik lama
  const oldSummaries = user.topicSummaries
    .slice(-3)
    .map(s => `[${s.date} - ${s.name}]: ${s.summary}`)
    .join('\n');

  // 4. Current topic info
  const currentTopic = user.currentTopicId ? user.topics[user.currentTopicId] : null;

  return {
    messages: recentMessages,
    currentTopicName: currentTopic?.name || 'Obrolan Baru',
    currentTopicSummary: currentTopic?.summary || '',
    otherTopicsSummary,
    oldSummaries,
    factsPrompt: buildFactsPrompt(userId),
    isNewSession: recentMessages.length === 0
  };
}

// ========== TOPIC TRANSITION DETECTION ==========
async function detectTopicTransition(userId, message, groqApiKey) {
  const user = initUserMemory(userId);

  // Analisis apakah user sedang mencoba mengganti topik
  try {
    const currentTopic = user.currentTopicId ? user.topics[user.currentTopicId] : null;
    const currentTopicName = currentTopic?.name || 'Belum ada topik';

    // Quick pattern-based detection first
    const transitionKeywords = ['topik', 'ganti', 'lain', 'beda', 'tukar', 'pindah', 'bukan', 'sebenarnya', 'sekarang', 'sebelumnya'];
    const hasTransitionIndicators = transitionKeywords.some(keyword =>
      message.toLowerCase().includes(keyword)
    );

    if (hasTransitionIndicators) {
      return {
        transitionType: 'KEMUNGKINAN_PERUBAHAN_TINGGI',
        reason: 'pesan mengandung indikator perubahan topik',
        isTransition: true
      };
    }

    // Check if message is a short reply (likely continuation)
    if (message.trim().split(' ').length <= 3 &&
        ['ya', 'oke', 'okee', 'hmm', 'ya', 'yap', 'iy', 'iyaa', 'gitu', 'sama', 'itu', 'tdk', 'tidak', 'mungkin', 'bisa'].includes(message.trim().toLowerCase())) {
      return {
        transitionType: 'TETAP_SAMA',
        reason: 'pesan adalah balasan pendek',
        isTransition: false
      };
    }

    // Ambil beberapa pesan terakhir untuk konteks
    const recentMessages = user.currentTopicId ?
      user.topics[user.currentTopicId]?.messages.slice(-3).map(m => m.content).join(' | ') || ''
      : '';

    // If no clear indicators, use Groq for semantic analysis (less frequent)
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: `Analisis apakah user sedang mengganti topik percakapan saat ini atau tetap dalam topik yang sama.

Kriteria:
- Jika pesan user jelas merujuk ke topik baru (menggunakan kata "topik", "ganti", "lain", "beda", dll): KEMUNGKINAN_PERUBAHAN_TINGGI
- Jika pesan user terkait dengan percakapan sebelumnya: TETAP_SAMA
- Jika pesan user sangat berbeda dari topik sekarang: KEMUNGKINAN_PERUBAHAN_RENDAH

Current topic: ${currentTopicName}
Recent conversation: ${recentMessages}

Balas TEPAT dalam format: [KEMUNGKINAN_PERUBAHAN_TINGGI|TETAP_SAMA|KEMUNGKINAN_PERUBAHAN_RENDAH] - alasan singkat`
          },
          { role: 'user', content: `Message: "${message}"` }
        ],
        max_tokens: 100,
        temperature: 0.2
      })
    });

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content?.trim() || 'TETAP_SAMA - default';

    return {
      transitionType: result.split(' - ')[0],
      reason: result.split(' - ')[1] || '',
      isTransition: result.includes('KEMUNGKINAN_PERUBAHAN')
    };

  } catch (err) {
    console.error('[MITI MEMORY] Error detecting topic transition:', err.message);
    return { transitionType: 'TETAP_SAMA', reason: 'error fallback', isTransition: false };
  }
}

// ========== MAIN FUNCTION: PROCESS MESSAGE ==========
async function processMessage(userId, message, groqApiKey) {
  const user = initUserMemory(userId);

  // 1. Check session timeout
  const sessionStatus = checkSessionTimeout(userId);

  if (sessionStatus.isNewSession) {
    // Summarize topik lama sebelum reset
    if (sessionStatus.previousTopicId) {
      await summarizeTopic(userId, sessionStatus.previousTopicId, groqApiKey);
    }
    startNewSession(userId);
  }

  // 2. Detect topic transition first
  const transitionStatus = await detectTopicTransition(userId, message, groqApiKey);

  // 3. Detect topic (baru atau lanjutan) - bisa override jika memang jelas ganti topik
  let topicResult;
  if (transitionStatus.isTransition && transitionStatus.transitionType === 'KEMUNGKINAN_PERUBAHAN_TINGGI') {
    // Jika jelas ganti topik, buat topik baru
    topicResult = await createNewTopic(userId, message, groqApiKey);
  } else {
    // Jika tidak, gunakan deteksi topik normal
    topicResult = await detectTopic(userId, message, groqApiKey);
    user.currentTopicId = topicResult.topicId;
  }

  // 4. Add message to topic
  addMessage(userId, 'user', message, topicResult.topicId);

  // 5. Extract facts (async, non-blocking)
  extractAndSaveFacts(userId, message, groqApiKey).catch(() => {});

  // 6. Summarize if needed (async, non-blocking)
  summarizeIfNeeded(userId, groqApiKey).catch(() => {});

  // 7. Build context
  const context = buildContextForGroq(userId);

  return {
    ...context,
    isNewTopic: topicResult.isNew,
    topicName: topicResult.topicName,
    sessionStatus,
    topicTransition: transitionStatus
  };
}

// ========== SAVE ASSISTANT RESPONSE ==========
function saveAssistantMessage(userId, response) {
  const user = initUserMemory(userId);
  if (user.currentTopicId) {
    addMessage(userId, 'assistant', response, user.currentTopicId);
  }
}

// ========== EXPORTS ==========
module.exports = {
  processMessage,
  saveAssistantMessage,
  getUserFacts,
  buildFactsPrompt,
  getRecentMessages,
  summarizeTopic,
  CONFIG
};
