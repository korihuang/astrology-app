export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }

  const { endpoint, body } = req.body;
  const VALID_ENDPOINTS = [
    'chart/birth-chart', 'chart/transit', 'chart/synastry', 'chart/solar-return',
    'chart-data/birth-chart', 'chart-data/transit', 'chart-data/synastry', 'chart-data/solar-return'
  ];
  if (!VALID_ENDPOINTS.includes(endpoint)) {
    res.status(400).json({ error: 'Invalid endpoint' }); return;
  }

  try {
    const response = await fetch(`https://astrologer.p.rapidapi.com/api/v5/${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'astrologer.p.rapidapi.com',
        'x-rapidapi-key': process.env.RAPIDAPI_KEY
      },
      body: JSON.stringify(body)
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
