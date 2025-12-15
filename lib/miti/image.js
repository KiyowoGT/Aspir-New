/**
 * MITI IMAGE GENERATION MODULE  
 * Handles image generation for Miti (pap miti, etc)
 */

const axios = require('axios');
const { InferenceClient } = require('@huggingface/inference');
const config = require('./config');

/**
 * Simplify prompt to avoid rate limits
 * @param {string} prompt - Original prompt
 * @returns {string} Simplified prompt
 */
function simplifyPrompt(prompt) {
    let simplified = prompt.trim();
    if (simplified.length > 200) {
        simplified = simplified.substring(0, 200);
    }
    // Remove repeated words
    simplified = simplified.replace(/\b(\w+)\s+\1\b/gi, '$1');
    return simplified;
}

/**
 * Generate Miti image using multiple fallback APIs
 * @param {string} prompt - Image generation prompt
 * @returns {Promise<{buffer: Buffer, api: string}>} Image buffer and API name used
 */
async function generateMitiImage(prompt) {
    let imageBuffer = null;
    let usedApi = null;

    const simplifiedPrompt = simplifyPrompt(prompt);

    //METHOD 1: NEKOLABS FLUX PRO (Primary)
    if (!imageBuffer) {
        try {
            const nekolabsRes = await axios.get(
                `https://api.nekolabs.web.id/image-generation/flux/pro?prompt=${encodeURIComponent(simplifiedPrompt)}&ratio=1:1`,
                { timeout: 120000 }
            );

            if (nekolabsRes.data?.success && nekolabsRes.data?.result) {
                const imgUrl = nekolabsRes.data.result;
                const imgData = await axios.get(imgUrl, { responseType: 'arraybuffer', timeout: 60000 });
                if (imgData.data && imgData.data.byteLength > 1000) {
                    imageBuffer = Buffer.from(imgData.data);
                    usedApi = 'NEKOLABS_FLUX_PRO';
                }
            }
        } catch (e) {
            // Silent fail, try next API
        }
    }

    // METHOD 2: FLUX HuggingFace (Primary Fallback)
    if (!imageBuffer) {
        try {
            const hfClient = new InferenceClient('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');
            const hfImage = await hfClient.textToImage({
                provider: 'nebius',
                model: 'black-forest-labs/FLUX.1-schnell',
                inputs: simplifiedPrompt,
                parameters: { num_inference_steps: 4 }
            });

            if (hfImage) {
                const arrayBuffer = await hfImage.arrayBuffer();
                imageBuffer = Buffer.from(arrayBuffer);
                usedApi = 'FLUX_HF';
            }
        } catch (e) {
            // Silent fail, try next API
        }
    }

    // METHOD 3: FLUX Siputzx API
    if (!imageBuffer) {
        try {
            const res = await axios.get(
                `https://api.siputzx.my.id/api/ai/flux?prompt=${encodeURIComponent(simplifiedPrompt)}`,
                { responseType: 'arraybuffer', timeout: 120000 }
            );

            if (res.data && res.data.byteLength > 1000) {
                imageBuffer = Buffer.from(res.data);
                usedApi = 'FLUX_SIPUT';
            }
        } catch (e) {
            // Silent fail, try next API
        }
    }

    // METHOD 4: PRODIA API
    if (!imageBuffer) {
        try {
            const res = await axios.get(
                `https://api.siputzx.my.id/api/ai/prodia?prompt=${encodeURIComponent(prompt)}`,
                { responseType: 'arraybuffer', timeout: 120000 }
            );

            if (res.data && res.data.byteLength > 1000) {
                imageBuffer = Buffer.from(res.data);
                usedApi = 'PRODIA';
            }
        } catch (e) { }
    }

    if (!imageBuffer) {
        throw new Error('Failed to generate image with all APIs');
    }

    return { buffer: imageBuffer, api: usedApi };
}

/**
 * Generate "pap miti" image with tsundere theme
 * @param {string} emotion - Emotion state (happy, sad, angry, etc)
 * @returns {Promise<{buffer: Buffer, api: string}>}
 */
async function generatePapMiti(emotion = 'neutral') {
    const emotionPrompts = {
        happy: 'cute anime girl smiling, happy expression, cheerful, kawaii',
        sad: 'anime girl with sad expression, gentle tears, emotional',
        angry: 'tsundere anime girl, pouty face, slightly annoyed, cute',
        neutral: 'beautiful anime girl, tsundere expression, elegant pose',
        shy: 'shy anime girl blushing, cute embarrassed expression'
    };

    const selectedPrompt = emotionPrompts[emotion] || emotionPrompts.neutral;
    const fullPrompt = `${config.imageGeneration.defaultPromptPrefix}${selectedPrompt}, masterpiece, best quality`;

    return await generateMitiImage(fullPrompt);
}

module.exports = {
    generateMitiImage,
    generatePapMiti,
    simplifyPrompt
};
