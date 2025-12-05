const { fetchJson } = require('../lib/general/myfunc.js');

module.exports = {
  command: ['ps'],
  tags: ['information'],
  help: ['playstore', 'pstore'].map((a) => `${a} *text*`),
  group: true,
  private: true,
  execute: async (m, { aspir, text, command }) => {
    if (!text) {
      return m.reply(`Contoh: ${command} whatsapp`);
    }

    console.log(`Command received in chat: ${m.chat}, command: ${command}, text: ${text}`);

    try {
      console.log(`Fetching API with query: ${text}`);
      let loo = await fetchJson(`https://api.vreden.my.id/api/playstore?query=${encodeURIComponent(text)}`);
      console.log('API Response:', loo);

      if (!loo.result || loo.result.length === 0) {
        return m.reply('Data tidak ditemukan.');
      }

      let yoo = loo.result[0];
      let tekz = `••••>> *${yoo.nama.toUpperCase()}*`;
      tekz += `\nDeveloper: ${yoo.developer}`;
      tekz += `\nRating: ${yoo.rate2}`;
      tekz += `\nLink: ${yoo.link}`;
      tekz += `\nLink dev: ${yoo.link_dev}\n\n© aspir-2024`;

      await aspir.sendMessage(
        m.chat,
        { image: { url: yoo.img }, caption: tekz },
        { quoted: m }
      );
    } catch (err) {
      console.error('Error occurred:', err);
      m.reply('Terjadi kesalahan: ' + (err.message || err));
    }
  }
};
