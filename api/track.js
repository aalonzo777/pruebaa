
let sqlClient;

async function getSql() {
  if (!process.env.DATABASE_URL) {
    throw new Error("Falta DATABASE_URL");
  }

  if (!sqlClient) {
    const { neon } = await import("@neondatabase/serverless");
    sqlClient = neon(process.env.DATABASE_URL);
  }

  return sqlClient;
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).end();
  }

  try {
    const body = typeof req.body === "string"
      ? JSON.parse(req.body || "{}")
      : (req.body || {});

    const { sid, type, data } = body;

    const allowed = [
      "open",
      "click",
      "response_blocked",
      "answer",
      "completed",
      "close"
    ];

    if (!sid || !allowed.includes(type)) {
      return res.status(400).json({ error: "Evento inválido" });
    }

    const sql = await getSql();

    await sql`
      INSERT INTO eventos (sid, type, data, ua)
      VALUES (
        ${String(sid).slice(0, 20)},
        ${type},
        ${JSON.stringify(data ?? null)}::jsonb,
        ${String(req.headers["user-agent"] || "").slice(0, 200)}
      )
    `;

    return res.status(200).json({ ok: true });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error al guardar" });
  }
};
