const handler = async (m, { conn, args }) => {
  try {
    const union = await (await import("meowsab")).Api.name("auralix");
    const res = await union.url("/image/matching-pp", {});
    
    const data = typeof res === 'string' ? JSON.parse(res) : res;
    const boy = data.data?.boy || data.boy;
    const girl = data.data?.girl || data.girl;

    if (!boy || !girl) throw new Error("مفيش صور");

    await conn.buttonV2(m.chat, {
      text: "# Boy 🚹",
      footer: "> ⦂ 𝐫𝐞𝐳𝐞 ↚ 𝐛𝐲 : AFROTO ╷",
      image: boy,
      buttons: [
        {
          name: "cta_url",
          buttonParamsJson: JSON.stringify({
            display_text: "📎╎ قــنــاتــي ",
            url: "https://whatsapp.com/channel/0029VacWb364dTnEKmVWd628",
            merchant_url: "https://whatsapp.com/channel/0029VacWb364dTnEKmVWd628"
          })
        }
      ],
      newsletter: {
        name: '𝐵𝛩𝑇 𝐖𝐇𝐀𝐓𝐒𝐀𝐏𝐏 𝐁𝐋𝐀𝐂𝐊 🇪🇬 ~ 𝐂𝐡𝐚𝐧𝐧𝐞𝐥 🕷️',
        jid: '120363291329944922@newsletter'
      }
    }, { quoted: m });

    return await conn.buttonV2(m.chat, {
      text: "# girl 🚺",
      footer: "> ⦂ 𝐫𝐞𝐳𝐞 ↚ 𝐛𝐲 : AFROTO ╷",
      image: girl,
      buttons: [
        {
          name: "quick_reply",
          buttonParamsJson: JSON.stringify({
            display_text: "▶️ ╎ الـتـالـي ",
            id: ".تطقيم"
          })
        }
      ],
      newsletter: {
        name: '𝐵𝛩𝑇 𝐖𝐇𝐀𝐓𝐒𝐀𝐏𝐏 𝐁𝐋𝐀𝐂𝐊 🇪🇬 ~ 𝐂𝐡𝐚𝐧𝐧𝐞𝐥 🕷️',
        jid: '120363291329944922@newsletter'
      }
    }, { quoted: m });

  } catch (e) {
    m.reply(`*⪩ حصل خطأ: ↯ •*\n${e.message}`);
  }
};

handler.usage = ["تطقيم"];
handler.category = "group";
handler.command = ["ماتشينج", "تطقيم"];

export default handler;
