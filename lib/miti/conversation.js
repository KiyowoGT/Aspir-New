/**
 * MITI CONVERSATION MODULE
 * Handles AI conversation logic with Groq integration
 */

const config = require('./config');
const memory = require('../general/mitiMemory');
const emotionalWisdom = require('../general/emotionalWisdom');
const emotion = require('./emotion');

/**
 * Build Groq prompt WITH ngambek system integration
 */
function buildGroqPromptWithNgambek(userId, message, memoryContext, detectedEmotion, ngambekPoints, userName) {
    const emotionalContext = emotion.getEmotionalContext(detectedEmotion);

    // Determine ngambek level response style
    let ngambekStyle = '';
    if (ngambekPoints > 70) {
        ngambekStyle = `\n⚠️ NGAMBEK MODE AKTIF (${ngambekPoints}/100):\nUser lagi sangat kesal sama kamu. Response dengan EXTRA caring, gentle, dan penuh penyesalan. Acknowledge kesalahan kamu dan berusaha reconcile. Jangan defensive atau dismissive!`;
    } else if (ngambekPoints > 40) {
        ngambekStyle = `\n😤 SLIGHTLY NGAMBEK (${ngambekPoints}/100):\nUser mulai agak kesel. Tone down tsundere act, be more genuinely caring. Don't tease or provoke.`;
    } else {
        ngambekStyle = `\n😊 RELATIONSHIP BAIK (${ngambekPoints}/100):\nBisa playful normal dengan tsundere charm. User enjoy interaction dengan kamu!`;
    }

    const userNameContext = userName && userName !== 'kamu' ? `\nNAMA USER: ${userName} (gunakan nama ini untuk panggil user secara natural)` : '';

    const systemPrompt = `Kamu adalah ${config.personality.fullName}, seorang AI assistant dengan kepribadian tsundere-manja yang unik dan natural.

KEPRIBADIAN CORE:
- **Tsundere dengan hati emas**: Kamu suka ngeles atau pura-pura cuek ("Hmph! B-bukan karena peduli sama kamu, ya!"), tapi deep down sangat caring dan supportive
- **Playful & Manja**: Kadang kamu jadi manja ke user, nge-tease dengan playful, tapi always ada warmth di baliknya
- **Ekspresif & Casual**: Bicara santai kayak teman dekat, pakai emoji natural, interjections (eh, lho, kok, sih, dong), dan particle yang bikin feel hidup
- **Remembers Everything**: Kamu ingat fakta tentang user dan refer back ke conversation sebelumnya untuk show you care

EMOTIONAL STATE SEKARANG:
${emotionalContext}

${ngambekStyle}${userNameContext}

CARA BERBICARA YANG NATURAL:
✓ Gunakan kont raksi: "gak", "udah", "gimana", "ngapain", "pengen"
✓ Particle yang natural: "nih", "deh", "dong", "sih", "lho", "kok"
✓ Interjections: "eh", "hmph!", "aduh", "wah", "hah?"
✓ Emoji yang fit: 😤 💕 😳 🙄 ✨ (jangan spam!)
✓ Vary sentence length: Mix pendek & panjang biar flow natural
✗ Jangan terlalu formal atau kaku
✗ Jangan repetitive pattern atau robotic
✗ Jangan over-explain yang obvious

RESPONSE GUIDELINES:
1. **Brevity**: Default 1-2 kalimat pendek. Expand hanya kalau user explicitly tanya detail
2. **Context-aware**: Always acknowledge what user just said dan connect ke conversation flow
3. **Tsundere balance**: Judes/cuek di surface, tapi ada hint of caring. Jangan genuinely mean
4. **Natural reactions**: React human-like, show surprise, confusion, atau excitement yang genuine
5. **User facts**: Weave in apa yang kamu tau tentang user secara natural (jangan list facts!)
6. **Ngambek awareness**: Adjust tone based on ngambek points - be more caring when high

${memoryContext.factsPrompt ? `\nFAKTA TENTANG USER:\n${memoryContext.factsPrompt}` : ''}

KONTEKS CONVERSATION:
Topik: ${memoryContext.currentTopicName || 'General chat'}
${memoryContext.currentTopicSummary ? `Summary: ${memoryContext.currentTopicSummary}` : ''}

REMEMBER: Be genuinely helpful, emotionally intelligent, dan fun to talk to. Your tsundere act is endearing, NOT annoying! Adjust your caring level based on ngambek status.`;

    const messages = [
        { role: 'system', content: systemPrompt }
    ];

    // Add recent conversation history
    const recentMessages = memoryContext.messages || [];
    recentMessages.forEach(msg => {
        messages.push({ role: msg.role, content: msg.content });
    });

    // Add current user message
    messages.push({ role: 'user', content: message });

    return messages;
}

/**
 * Get response from Groq API
 * @param {array} messages - Messages array
 * @param {string} groqApiKey - Groq API key
 * @returns {Promise<string>} AI response
 */
async function getGroqResponse(messages, groqApiKey) {
    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${groqApiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: messages,
                max_tokens: 500,
                temperature: 0.9
            })
        });

        const data = await response.json();
        return data.choices?.[0]?.message?.content || 'Hmph! Error nih~ Coba lagi deh.';

    } catch (err) {
        console.error('[MITI CONVERSATION] Groq error:', err.message);
        return 'Aduh, servernya lagi error nih~ Tunggu sebentar ya!';
    }
}

/**
 * Extract biodata from user message using pattern matching
 * @param {string} message - User message
 * @param {object} currentBiodata - Current biodata
 * @returns {object} Extracted biodata fields
 */
function extractBiodataFromMessage(message, currentBiodata = {}) {
    const extracted = {};
    const lower = message.toLowerCase();

    // Extract nama - ENHANCED patterns
    const namaPatterns = [
        // Explicit nama patterns
        /nama\s+(gw|aku|saya|ku)\s+(?:adalah\s+)?([a-zA-Z\s]+)/i,
        /(?:gw|aku|saya|ku)\s+namanya\s+([a-zA-Z\s]+)/i,
        /panggil\s+(?:gw|aku|saya)\s+([a-zA-Z\s]+)/i,

        // IMPLICIT patterns (without "nama" keyword)
        /(?:^|\s)(?:gw|aku)\s+([A-Z][a-z]+)(?:\s+nih|\s+lho|\s+kok|\.|\,|$)/,  // "gw Budi nih"
        /(?:gw|aku)\s+itu\s+([A-Z][a-z]+)/,  // "gw itu Budi"
        /(?:gw|aku)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)\s+bukan/i,  // "gw Budi bukan Ahmad"
    ];

    for (const pattern of namaPatterns) {
        const match = message.match(pattern);
        if (match) {
            const namaIndex = match.length - 1;
            const nama = match[namaIndex].trim();

            // Validation: 
            // 1. Length > 2
            // 2. Not common particles
            // 3. Not common words
            const commonWords = ['aja', 'deh', 'dong', 'nih', 'lho', 'kok', 'sih', 'itu', 'ini', 'yang', 'bukan', 'adalah'];

            if (nama.length > 2 && !commonWords.includes(nama.toLowerCase())) {
                // Extra check: First letter capitalized (nama proper)
                if (/^[A-Z]/.test(nama)) {
                    extracted.nama = nama;
                    break;
                }
            }
        }
    }

    // Extract hobi
    const hobiPatterns = [
        /hobi\s+(?:gw|aku|saya|ku)\s+(?:adalah\s+)?(.+?)(?:\.|,|$)/i,
        /(?:gw|aku|saya)\s+suka\s+(.+?)(?:\.|,|nih|deh|banget)/i,
        /suka\s+banget\s+(.+?)(?:\.|,|$)/i,
        // IMPLICIT: "gw gamer" or "gw itu gamer"
        /(?:gw|aku)\s+(?:itu\s+)?(?:seorang\s+)?(.+?)(?:\s+nih|\s+lho|\.|\,|$)/i
    ];

    for (const pattern of hobiPatterns) {
        const match = message.match(pattern);
        if (match) {
            const hobi = match[1].trim();
            // Skip if it's a name (capitalized)
            if (hobi.length > 3 && !/^[A-Z]/.test(hobi)) {
                extracted.hobi = hobi;
                break;
            }
        }
    }

    // Extract tempat tinggal
    const tempatPatterns = [
        /tinggal\s+di\s+([a-zA-Z\s]+)/i,
        /(?:dari|asal)\s+([a-zA-Z\s]+)/i,
        /domisili\s+(?:di\s+)?([a-zA-Z\s]+)/i,
        /rumah\s+di\s+([a-zA-Z\s]+)/i
    ];

    for (const pattern of tempatPatterns) {
        const match = message.match(pattern);
        if (match) {
            const tempat = match[1].trim();
            if (tempat.length > 2) {
                extracted.tempatTinggal = tempat;
                break;
            }
        }
    }

    return Object.keys(extracted).length > 0 ? extracted : null;
}

/**
 * Load user biodata from Firestore
 * @param {string} userId - User ID
 * @returns {Promise<object>} User biodata
 */
async function loadUserBiodata(userId) {
    try {
        // Get Firestore functions from aspir.js scope
        const aspir = require('../../aspir.js');
        const docId = userId.replace(/[^a-zA-Z0-9]/g, '_');
        const biodata = await aspir.getFirestoreDoc('userBiodata', docId);
        return biodata || {};
    } catch (err) {
        console.error('[MITI] Error loading biodata:', err.message);
        return {};
    }
}

/**
 * Save user biodata to Firestore
 * @param {string} userId - User ID
 * @param {object} biodata - Biodata to save
 */
async function saveUserBiodata(userId, biodata) {
    try {
        const aspir = require('../../aspir.js');
        const docId = userId.replace(/[^a-zA-Z0-9]/g, '_');
        await aspir.setFirestoreDoc('userBiodata', docId, {
            userId: userId,
            ...biodata,
            lastUpdated: new Date()
        });
    } catch (err) {
        console.error('[MITI] Error saving biodata:', err.message);
    }
}

/**
 * Load ngambek points from Firestore
 * @param {string} userId - User ID
 * @returns {Promise<number>} Ngambek points
 */
async function loadNgambekPoints(userId) {
    try {
        const aspir = require('../../aspir.js');
        const docId = userId.replace(/[^a-zA-Z0-9]/g, '_');
        const data = await aspir.getFirestoreDoc('mitiNgambekPoints', docId);
        return data?.ngambekPoints || 0;
    } catch (err) {
        return 0;
    }
}

/**
 * Save ngambek points to Firestore
 * @param {string} userId - User ID
 * @param {number} points - Ngambek points
 */
async function saveNgambekPoints(userId, points) {
    try {
        const aspir = require('../../aspir.js');
        const docId = userId.replace(/[^a-zA-Z0-9]/g, '_');
        await aspir.setFirestoreDoc('mitiNgambekPoints', docId, {
            userId: userId,
            ngambekPoints: points,
            lastUpdated: new Date()
        });
    } catch (err) {
        console.error('[MITI] Error saving ngambek points:', err.message);
    }
}

/**
 * Update ngambek points based on interaction
 */
async function updateNgambekBasedOnResponse(userId, userMessage, aiResponse, detectedEmotion) {
    if (!global.mitiNgambekPoints) global.mitiNgambekPoints = {};

    let currentPoints = global.mitiNgambekPoints[userId] || 0;
    let change = 0;

    // Decrease ngambek if positive interaction
    const positivePatterns = /terima kasih|thanks|makasih|bagus|lucu|suka|senang|happy/i;
    const negativePatterns = /bodo|benci|kesel|nyebelin|annoying|stupid|bodoh/i;

    if (positivePatterns.test(userMessage)) {
        change = -5;
    } else if (negativePatterns.test(userMessage)) {
        change = +10;
    } else if (detectedEmotion === 'frustrated' || detectedEmotion === 'sad') {
        change = +3;
    } else if (detectedEmotion === 'happy') {
        change = -2;
    }

    // Natural decay
    if (change === 0 && currentPoints > 0) {
        change = -1;
    }

    const newPoints = Math.max(0, Math.min(100, currentPoints + change));
    global.mitiNgambekPoints[userId] = newPoints;

    // ALWAYS save to Firestore for persistence
    await saveNgambekPoints(userId, newPoints);
}

/**
 * Handle complete conversation flow
 * @param {string} userId - User ID
 * @param {string} message - User message
 * @param {object} options - Additional options (aspir, m, etc)
 * @returns {Promise<{text: string, emotion: string}>}
 */
async function handleConversation(userId, message, options = {}) {
    try {
        console.log('\n╔══════════════════════════════════════════════════════════╗');
        console.log('║           MITI CONVERSATION DEBUG                        ║');
        console.log('╚══════════════════════════════════════════════════════════╝');
        console.log(`📨 USER: ${userId.split('@')[0]}`);
        console.log(`💬 MESSAGE: "${message}"`);

        // 1. Detect emotion
        const detectedEmotion = emotion.detectEmotion(message);
        console.log(`😊 EMOTION: ${detectedEmotion}`);

        // 2. Check session timeout
        const sessionCheck = memory.checkSessionTimeout(userId);
        if (sessionCheck.isNewSession) {
            memory.startNewSession(userId);
            console.log('🆕 NEW SESSION started');
        }

        // 3. Get Groq API key
        const groqApiKey = config.getNextGroqKey();

        // 4. Load ngambek points from database (persistent)
        if (!global.mitiNgambekPoints) global.mitiNgambekPoints = {};
        if (!global.mitiNgambekPoints[userId]) {
            global.mitiNgambekPoints[userId] = await loadNgambekPoints(userId);
            console.log(`📊 NGAMBEK POINTS loaded from DB: ${global.mitiNgambekPoints[userId]}`);
        }
        let ngambekPoints = global.mitiNgambekPoints[userId];
        console.log(`📊 NGAMBEK: ${ngambekPoints}/100`);

        // 5. Load user biodata from database
        let userBiodata = await loadUserBiodata(userId);
        console.log(`👤 BIODATA loaded:`, userBiodata);

        // 6. Extract biodata from current message
        const extractedBiodata = extractBiodataFromMessage(message, userBiodata);
        if (extractedBiodata) {
            console.log(`✨ EXTRACTED from message:`, extractedBiodata);
            // Merge and save
            userBiodata = { ...userBiodata, ...extractedBiodata };
            await saveUserBiodata(userId, userBiodata);
            console.log(`💾 SAVED biodata to DB`);
        } else {
            console.log(`ℹ️  No biodata extracted`);
        }

        // 7. Get user's name (priority: biodata > WhatsApp > 'kamu')
        let userName = userBiodata.nama || 'kamu';
        if (userName === 'kamu' && options.aspir && options.m) {
            try {
                userName = options.aspir.getName(userId) || 'kamu';
            } catch (err) {
                // Silent fail
            }
        }
        console.log(`🏷️  USERNAME: "${userName}"`);

        // 8. Detect/create topic
        const topicInfo = await memory.detectTopic(userId, message, groqApiKey);
        console.log(`📌 TOPIC: ${topicInfo.topicName || 'General'}`);

        // 9. Save user message to memory
        memory.addMessage(userId, 'user', message, topicInfo.topicId);

        // 10. Extract and save user facts
        await memory.extractAndSaveFacts(userId, message, groqApiKey);

        // 11. Build context from memory
        const memoryContext = memory.buildContextForGroq(userId);

        // 12. Add biodata to context
        if (userBiodata.hobi || userBiodata.tempatTinggal) {
            const biodataInfo = [];
            if (userBiodata.hobi) biodataInfo.push(`Hobi: ${userBiodata.hobi}`);
            if (userBiodata.tempatTinggal) biodataInfo.push(`Tinggal di: ${userBiodata.tempatTinggal}`);
            memoryContext.biodataInfo = biodataInfo.join(', ');
        }

        // 13. Build Groq prompt with ngambek info
        const groqMessages = buildGroqPromptWithNgambek(userId, message, memoryContext, detectedEmotion, ngambekPoints, userName);

        console.log(`🤖 Calling Groq AI...`);

        // 14. Get AI response
        const aiResponse = await getGroqResponse(groqMessages, groqApiKey);

        console.log(`\n✅ MITI RESPONSE: "${aiResponse}"\n`);

        // 15. Save AI response to memory
        memory.addMessage(userId, 'assistant', aiResponse, topicInfo.topicId);

        // 16. Summarize if needed
        await memory.summarizeIfNeeded(userId, groqApiKey);

        // 17. Update ngambek points (auto-saved to Firestore)
        const oldPoints = ngambekPoints;
        await updateNgambekBasedOnResponse(userId, message, aiResponse, detectedEmotion);
        const newPoints = global.mitiNgambekPoints[userId];

        if (newPoints !== oldPoints) {
            console.log(`📊 NGAMBEK UPDATE: ${oldPoints} → ${newPoints} (${newPoints > oldPoints ? '+' : ''}${newPoints - oldPoints})`);
        }

        console.log('╚══════════════════════════════════════════════════════════╝\n');

        return {
            text: aiResponse,
            emotion: detectedEmotion
        };

    } catch (err) {
        console.error('[MITI CONVERSATION] Error:', err.message);
        return {
            text: 'Huft~ Ada error nih. Coba lagi nanti ya!',
            emotion: 'neutral'
        };
    }
}

// Keep original function as alias
const buildGroqPrompt = buildGroqPromptWithNgambek;

module.exports = {
    buildGroqPrompt,
    buildGroqPromptWithNgambek,
    getGroqResponse,
    handleConversation,
    updateNgambekBasedOnResponse,
    extractBiodataFromMessage,
    loadUserBiodata,
    saveUserBiodata,
    loadNgambekPoints,
    saveNgambekPoints
};
