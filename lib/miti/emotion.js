/**
 * MITI EMOTION DETECTION MODULE
 * Detects emotional state from user messages
 */

/**
 * Detect emotion from message using keyword patterns
 * @param {string} message - User message
 * @returns {string} Detected emotion
 */
function detectEmotion(message) {
    const lower = message.toLowerCase();

    // Sad emotions
    if (/\b(sedih|galau|kangen|rindu|nangis|sakit|patah|putus|pergi|hilang|kesepian|lonely|mau dia|pengen dia)\b/i.test(lower)) {
        return 'sad';
    }

    // Frustrated/angry emotions
    if (/\b(kesel|marah|bete|sebel|capek|lelah|stress|muak|benci)\b/i.test(lower)) {
        return 'frustrated';
    }

    // Happy emotions
    if (/\b(seneng|senang|happy|bahagia|cinta|sayang|love)\b/i.test(lower)) {
        return 'happy';
    }

    // Confused emotions
    if (/\b(bingung|g tau|gatau|ga tau|gak tau|entah|gimana ya)\b/i.test(lower)) {
        return 'confused';
    }

    // Anxious emotions
    if (/\b(cemas|takut|khawatir|worry|anxious|overthink|kepikiran)\b/i.test(lower)) {
        return 'anxious';
    }

    // Needy/manja emotions
    if (/\b(manja|perhatiin|temenin|peluk|sayang dong)\b/i.test(lower)) {
        return 'needy';
    }

    return 'neutral';
}

/**
 * Get emotional response context based on emotion
 * @param {string} emotion - Detected emotion
 * @returns {string} Context to add to AI prompt
 */
function getEmotionalContext(emotion) {
    const contexts = {
        sad: 'User sedang sedih. Beri respon yang supportive dan empati, tapi tetap dengan gaya tsundere-manja kamu.',
        frustrated: 'User sedang kesal. Beri comfort tapi jangan terlalu lebay, tetap tsundere tapi caring.',
        happy: 'User sedang senang! Ikut senang juga tapi jangan kelewat excited, tetap playful.',
        confused: 'User bingung. Help dia tapi dengan cara yang cute dan playful.',
        anxious: 'User cemas. Tenangkan dengan cara yang manja tapi nggak menggurui.',
        needy: 'User lagi butuh perhatian. Give affection tapi tetap dengan tsundere charm kamu.',
        neutral: 'Respon dengan gaya tsundere-manja yang playful dan caring seperti biasa.'
    };

    return contexts[emotion] || contexts.neutral;
}

module.exports = {
    detectEmotion,
    getEmotionalContext
};
