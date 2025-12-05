module.exports = {
  command: ['ping', 'p'],
  tags: ['info'],
  help: ['ping', 'p'],
  group: true,
  private: true,
  
  execute: async (m, { aspir }) => {
    const start = Date.now()
    await aspir.sendMessage(m.chat, { text: 'Pong!' }, { quoted: m })
    const end = Date.now()
    await aspir.sendMessage(m.chat, { text: `Response time: ${end - start}ms` }, { quoted: m })
  }
}
