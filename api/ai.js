const TARGET_URL = "https://factchat-cloud.mindlogic.ai/v1/api/openai/chat/completions";

function getApiKey() {
  return (
    process.env.MINDLOGIC_API_KEY ||
    process.env.OPENAI_API_KEY ||
    process.env.VITE_OPENAI_API_KEY ||
    ""
  );
}

async function readBody(req) {
  let data = "";
  for await (const chunk of req) {
    data += chunk;
  }
  return data;
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Method Not Allowed" });
    return;
  }

  const apiKey = getApiKey();
  if (!apiKey) {
    res.status(500).json({ error: "Missing API key" });
    return;
  }

  const rawBody = req.body ? (typeof req.body === "string" ? req.body : JSON.stringify(req.body)) : await readBody(req);

  try {
    const upstream = await fetch(TARGET_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: rawBody
    });

    const text = await upstream.text();
    const contentType = upstream.headers.get("content-type") || "application/json";

    res.status(upstream.status);
    res.setHeader("Content-Type", contentType);
    res.send(text);
  } catch (error) {
    res.status(502).json({ error: "Upstream request failed" });
  }
}
