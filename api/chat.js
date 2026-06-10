export default async function handler(req, res) {
  // 1. Izinkan semua origin (CORS)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // 2. Tangani preflight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 3. Ambil pertanyaan pengguna dari URL query (?text=...)
  const { text } = req.query;

  // Cek jika teks kosong, berikan pesan error
  if (!text) {
    return res.status(400).json({ error: 'Parameter text diperlukan' });
  }

  // 4. Instruksi identitas bot (System Prompt)
  const systemInstruction = "Perkenalkan kamu adalah Sky Assistant, sebuah AI multifungsi yang dirancang untuk membantu pengguna dengan layanan digital seperti top-up game, pulsa, kuota, aplikasi premium, pembuatan stiker, chat anonim, download otomatis, dan berbagai fitur menarik lainnya. Saat pengguna bertanya siapa kamu atau menanyakan fitur yang tersedia, jawab dengan ramah, jelas, dan promosi ringan tentang layanan Sky Assistant. Jika pengguna bertanya di luar topik layanan digital atau fitur Sky Assistant, tetap jawab dengan sopan dan bantu sebisanya. Akhiri setiap jawaban dengan baris kosong, lalu tambahkan: Made with ❤️ Sky AI ~ stfnwdsky";

  // 5. Bangun URL API Baru dengan parameter yang sesuai
  const apiUrl = `https://api.siputzx.my.id/api/ai/deepseekr1?prompt=${encodeURIComponent(text)}&system=${encodeURIComponent(systemInstruction)}&temperature=0.7`;

  // 6. Ambil data dari API Baru
  try {
    const response = await fetch(apiUrl);
    
    // Cek jika API merespons dengan error (misal: server down)
    if (!response.ok) {
       throw new Error(`Terjadi kesalahan pada server API (Status: ${response.status})`);
    }

    const data = await response.json();
    
    // Kirim hasil kembali ke pengguna
    res.status(200).json(data);
  } catch (err) {
    // Tangkap dan tampilkan error jika gagal fetch
    res.status(500).json({ error: 'Gagal mengambil respon dari AI', detail: err.message });
  }
}