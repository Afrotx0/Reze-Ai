import { Scrapy } from "meowsab";

const handler = async (m, { conn, command, text }) => {
  if (!text) throw '*❲ ❤️ ❳ ~ حط رابط جنب الامر ~ ❲ 💙 ❳ *';
  
  if (!text.match(/youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\//)) {
    throw '*❌ ~ الرابط مش صحيح ~ حط رابط يوتيوب صحيح*';
  }
  
  try {
    const isAudio = command === "يوت_اغنيه" || command === "ytmp3";
    
    await conn.sendMessage(m.chat, { react: { text: '⏳', key: m.key } });

    const res = await (isAudio ? Scrapy.ytmp3(text) : Scrapy.ytmp4(text));
    
    if (!res || !res.downloadUrl) {
      throw '❌ فشل في جلب رابط التحميل، جرب رابط آخر.';
    }
    
    const type = isAudio ? 'اغـانـي' : 'فيـديـوز';
    let caption = `*🐞 YouTube | يـوتـيـوب ${type} 🐞*\n\n`;
    caption += `*❲ 📽️ ❳ الـعـنـون:* ${res.title || 'غير معروف'}\n`;
    caption += `*❲ 📢 ❳ الـقـنـاة:* ${res.channel || 'غير معروف'}\n\n`;
    caption += `> _*جارٍ الإرسال...*_`;
    
    await conn.sendMessage(m.chat, { 
      text: caption,
      contextInfo: {
        externalAdReply: {
          title: res.title || 'YouTube Download',
          body: 'بواسطة: 𝐵𝛩𝑇 𝐖𝐇𝐀𝐓𝐒𝐀𝐏𝐏 𝐁𝐋𝐀𝐂𝐊',
          thumbnailUrl: res.thumbnail,
          mediaType: 1,
          renderLargerThumbnail: true
        }
      }
    });
    
    await conn.sendMessage(m.chat, isAudio ? { 
      audio: { url: res.downloadUrl }, 
      mimetype: 'audio/mpeg'
    } : { 
      video: { url: res.downloadUrl }, 
      caption: `*تم التحميل بنجاح: ${res.title}*`
    }, { quoted: m });

  } catch (e) {
    console.error(e);
    throw '❌ حدث خطأ أثناء الاتصال بـ API التحميل. قد يكون الرابط غير مدعوم أو الـ API متوقف.';
  }
};

handler.command = ['يوت_اغنيه', 'يوتيوب', "ytmp3", "ytmp4"];
export default handler;
