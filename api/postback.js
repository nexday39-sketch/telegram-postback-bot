export default async function handler(req, res) {
  const { cid, sum, s1, s2 } = req.query;

  const BOT_TOKEN = process.env.8559368509:AAGAwgE6iT8AICsr56rbF5WeZ9vtEbbg4Go;
  const CHAT_ID = process.env.7258735064;

  const message = `
🟢 *Konversi Baru!*
💰 Jumlah: $${sum || 0}
🆔 Click ID: ${cid || 'N/A'}
📊 Sub1: ${s1 || '-'}
📊 Sub2: ${s2 || '-'}
  `;

  const telegramUrl = `https://api.telegram.org/bot${8559368509:AAGAwgE6iT8AICsr56rbF5WeZ9vtEbbg4Go}/sendMessage`;

  try {
    await fetch(telegramUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: 7258735064,
        text: message,
        parse_mode: "Markdown"
      })
    });

    res.status(200).send("OK");
  } catch (error) {
    console.error("Gagal kirim ke Telegram:", error);
    res.status(500).send("Error");
  }
}
