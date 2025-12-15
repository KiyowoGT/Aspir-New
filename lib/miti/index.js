/**
 * MITI - Main Entry Point
 * Aspira Miti AI Assistant Module
 * 
 * This is the main orchestrator for all Miti functionality.
 * Use this module from aspir.js to handle all Miti interactions.
 */

const config = require('./config');
const voice = require('./voice');
const image = require('./image');
const emotion = require('./emotion');
const conversation = require('./conversation');
const memory = require('../general/mitiMemory');

/**
 * Main handler for Miti messages
 * This should be called from aspir.js when a message needs Miti processing
 * 
 * @param {object} aspir - WhatsApp client instance
 * @param {object} m - Message object
 * @param {string} userText - User's message text
 * @param {object} options - Additional options
 * @returns {Promise<void>}
 */
async function handleMessage(aspir, m, userText, options = {}) {
    try {
        const userId = m.sender;
        const isAudio = m.message?.audioMessage || false;

        // 1. Determine if should reply with voice
        const voiceState = voice.shouldReplyWithVoice(
            userText,
            isAudio,
            options.wasInVoiceMode || false,
            options.isReplyToMitiVoice || false
        );

        console.log(`[MITI] Processing message from ${userId.split('@')[0]}, voice: ${voiceState}`);

        // 2. Handle special commands
        if (/pap\s+miti/i.test(userText)) {
            return await handlePapMiti(aspir, m);
        }

        // 3. Get AI conversation response
        const { text: aiResponse, emotion: detectedEmotion } = await conversation.handleConversation(
            userId,
            userText,
            { aspir, m, ...options }  // Pass aspir and m for getName() and biodata
        );

        // 4. Reply with voice or text
        if (voiceState && config.tts.enabled) {
            const groqApiKey = config.getNextGroqKey();
            const audioBuffer = await voice.generateVoiceReply(aiResponse, groqApiKey);

            if (audioBuffer) {
                await voice.sendVoiceMessage(aspir, m.chat, audioBuffer, m);
                return;
            }
        }

        // Fallback: text reply
        await aspir.sendMessage(m.chat, { text: aiResponse }, { quoted: m });

    } catch (err) {
        console.error('[MITI] Error in handleMessage:', err.message);
        await aspir.sendMessage(m.chat, {
            text: 'Aduh~ Ada yang error nih. Coba lagi nanti ya!'
        }, { quoted: m });
    }
}

/**
 * Handle "pap miti" command
 * Generates and sends Miti's image
 */
async function handlePapMiti(aspir, m) {
    try {
        await aspir.sendMessage(m.chat, {
            text: '*Ehh?!* Kamu mau pap aku? 😳\nY-yaudah deh... Tunggu sebentar ya~'
        }, { quoted: m });

        // Detect emotion for appropriate image
        const detectedEmotion = emotion.detectEmotion(m.text || '');

        // Generate image
        const { buffer: imgBuffer, api: usedApi } = await image.generatePapMiti(detectedEmotion);

        // Send image
        await aspir.sendMessage(m.chat, {
            image: imgBuffer,
            caption: `*Hmph!* I-ini buat kamu... 💕\nJangan salah pakai ya! 😤\n\n_Generated with ${usedApi}_`
        }, { quoted: m });

    } catch (err) {
        console.error('[MITI] Error in pap miti:', err.message);
        await aspir.sendMessage(m.chat, {
            text: 'Hmph! Gabisa nge pap sekarang... Error nih! 😤'
        }, { quoted: m });
    }
}

// Export main handler and sub-modules
module.exports = {
    // Main handler
    handleMessage,
    handlePapMiti,

    // Sub-modules (for advanced usage)
    config,
    voice,
    image,
    emotion,
    conversation,
    memory
};
