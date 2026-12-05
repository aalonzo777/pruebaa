// Vercel Serverless Function: registra visitas, clics y respuestas en Supabase.
// Configura SUPABASE_URL y SUPABASE_SERVICE_KEY en Vercel > Settings > Environment Variables.
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body || {};
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON' });
    }
  }

  const { sid, type, data } = body;
  if (!sid || !type) {
    return res.status(400).json({ error: 'sid and type are required' });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) {
    console.error('Missing Supabase environment variables');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/rest/v1/eventos`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({
        sid: String(sid).slice(0, 20),
        type: String(type).slice(0, 40),
        data: data ?? null,
        ua: String(req.headers['user-agent'] || '').slice(0, 200)
      })
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error('Supabase insert failed:', response.status, detail);
      return res.status(502).json({ error: 'Database insert failed' });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Tracking error:', error);
    return res.status(500).json({ error: 'Tracking failed' });
  }
};
