module.exports = async (req, res) => {
  try {
    const r = await fetch('https://gxayoyxfhlvpvxosprim.supabase.co/rest/v1/rpc/ping', {
      method: 'POST',
      headers: { apikey: 'sb_publishable_uOndkHfor-WteyFzLYeMVQ_0CGAsqmS', 'Content-Type': 'application/json' },
      body: '{}'
    });
    const body = await r.text();
    res.status(r.ok ? 200 : 502).json({ ok: r.ok, status: r.status, db: body.slice(0, 200), at: new Date().toISOString() });
  } catch (e) {
    res.status(502).json({ ok: false, error: String(e) });
  }
};
