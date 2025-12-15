/**
 * MITI CONFIGURATION
 * Centralized configuration for Miti AI Assistant
 */

const path = require('path');

module.exports = {
    // Groq API Keys Rotation
    groqApiKeys: [
        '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',
        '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',
        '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'
    ],

    currentGroqIndex: 0,

    // Get next Groq API key (rotation)
    getNextGroqKey() {
        const key = this.groqApiKeys[this.currentGroqIndex];
        this.currentGroqIndex = (this.currentGroqIndex + 1) % this.groqApiKeys.length;
        return key;
    },

    // TTS (Text-to-Speech) Settings
    tts: {
        defaultVoice: 'alloy', // Groq TTS voice
        model: 'distil-whisper-large-v3-en',
        enabled: true
    },

    // Image Generation Settings
    imageGeneration: {
        enabled: true,
        defaultPromptPrefix: 'anime style, cute tsundere girl, beautiful eyes, high quality, detailed, ',
        apis: [
            { name: 'NEKOLABS_FLUX_PRO', priority: 1 },
            { name: 'FLUX_SCHNELL', priority: 2 },
            { name: 'DEEPAI', priority: 3 },
            { name: 'PRODIA', priority: 4 }
        ]
    },

    // Miti Personality
    personality: {
        name: 'Miti',
        fullName: 'Aspira Miti',
        style: 'tsundere-manja',
        traits: [
            'Tsundere but caring',
            'Playful and teasing',
            'Emotionally supportive',
            'Remembers user context',
            'Uses casual Indonesian'
        ]
    },

    // Conversation Settings
    conversation: {
        maxHistoryLength: 10,
        contextTimeout: 30 * 60 * 1000, // 30 minutes
        enableMemory: true,
        enableEmotionDetection: true
    },

    // Paths
    paths: {
        memory: path.join(__dirname, '..', '..', 'data', 'db', 'mitiMemory.json'),
        tempAudio: path.join(__dirname, '..', '..', 'tmp')
    }
};
