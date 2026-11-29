const forward = async (m, { conn, cli }) => {
  const reply = m.quoted;

  if (!reply) {
    await conn.sendMessage(
      m.chat,
      {
        text: "🪻:الرجاء الرد على الرساله",
        contextInfo: cli.config.info.channel,
      },
      { quoted: m },
    );
    return;
  }
  await reply.forward(m.chat);
  await conn.sendMessage(
    m.chat,
    {
      text: "🪻: تم اعادة التوجيه",
      contextInfo: cli.config.info.channel,
    },
    { quoted: m },
  );
};

forward.command = ["توجيه"];
forward.usage = ["توجيه"];
forward.owner = true;
forward.category = "owners";
export default forward;