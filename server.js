const express = require("express");
const axios = require("axios");
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static("public"));

app.post("/download", async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL tidak boleh kosong" });
  }

  try {
    // Contoh pakai API publik (bisa diganti kalau mati)
    const response = await axios.get(
      `https://api.tiklydown.eu.org/api/download?url=${encodeURIComponent(url)}`
    );

    const data = response.data;

    if (!data || !data.video?.noWatermark) {
      return res.status(500).json({ error: "Gagal ambil video" });
    }

    res.json({
      success: true,
      downloadUrl: data.video.noWatermark
    });

  } catch (err) {
    res.status(500).json({ error: "API error / link tidak valid" });
  }
});
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("Server jalan di http://localhost:" + port);
});