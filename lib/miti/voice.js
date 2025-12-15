/**
 * MITI VOICE MODULE
 * Handles voice/TTS responses for Miti
 */

const fs = require('fs');
const path = require('path');
const config = require('./config');

/**
 * Determine if Miti should reply with voice
 * @param {string} userText - User's message text
 * @param {boolean} userSentVoice - Did user send voice note
 * @param {boolean} wasInVoiceMode - Was previous conversation in voice mode  
 * @param {boolean} isReplyToMitiVoice - Is user replying to Miti's voice
 * @returns {boolean} Should reply with voice
 */
function shouldReplyWithVoice(userText, userSentVoice, wasInVoiceMode, isReplyToMitiVoice) {
    const lower = userText.toLowerCase();

    // Check for explicit voice request
    const requestVoice = /(?:balas|bales|reply)?\s*(?:pake|pakai|dengan|dgn|in)?\s*(?:suara|voice|audio|vn)/i.test(lower);

    // Check for explicit text request  
    const requestText = /(?:balas|bales|reply)?\s*(?:pake|pakai|dengan|dgn|in)?\s*(?:text|teks|tulisan)/i.test(lower);

    if (requestText) return false;
    if (requestVoice) return true;

    // Auto voice mode if user sent voice or replying to Miti voice
    if (userSentVoice || isReplyToMitiVoice || wasInVoiceMode) {
        return true;
    }

    return false; // Default: text mode
}

/**
 * Generate voice/TTS from text using Groq
 * @param {string} text - Text to convert to speech
 * @param {string} groqApiKey - Groq API key
 * @returns {Promise<Buffer>} Audio buffer
 */
async function generateVoiceReply(text, groqApiKey) {
    try {
        // Use Groq TTS API (if available) or fallback to other TTS
        const response = await fetch('https://api.groq.com/openai/v1/audio/speech', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${groqApiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'distil-whisper-large-v3-en',
                input: text,
                voice: config.tts.defaultVoice
            })
        });

        if (response.ok) {
            const arrayBuffer = await response.arrayBuffer();
            return Buffer.from(arrayBuffer);
        }

        // Fallback: return null to use text reply
        return null;

    } catch (err) {
        console.error('[MITI VOICE] Error generating TTS:', err.message);
        return null;
    }
}

/**
 * Send voice message via WhatsApp
 * @param {object} aspir - WhatsApp client instance
 * @param {string} chat - Chat ID
 * @param {Buffer} audioBuffer - Audio buffer
 * @param {object} quoted - Quoted message
 */
async function sendVoiceMessage(aspir, chat, audioBuffer, quoted) {
    try {
        // Save to temp file
        const tempPath = path.join(config.paths.tempAudio, `miti_voice_${Date.now()}.mp3`);

        // Ensure directory exists
        if (!fs.existsSync(config.paths.tempAudio)) {
            fs.mkdirSync(config.paths.tempAudio, { recursive: true });
        }

        fs.writeFileSync(tempPath, audioBuffer);

        // Send as voice note
        await aspir.sendMessage(chat, {
            audio: { url: tempPath },
            mimetype: 'audio/mpeg',
            ptt: true
        }, { quoted });

        // Clean up
        setTimeout(() => {
            if (fs.existsSync(tempPath)) {
                fs.unlinkSync(tempPath);
            }
        }, 5000);

    } catch (err) {
        console.error('[MITI VOICE] Error sending voice:', err.message);
        throw err;
    }
}

module.exports = {
    shouldReplyWithVoice,
    generateVoiceReply,
    sendVoiceMessage
};
