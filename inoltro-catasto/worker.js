// Inoltro DOMUS per il catasto (Cloudflare Worker).
// Il WMS dell'Agenzia delle Entrate non lascia leggere le risposte a una pagina web (niente CORS):
// questo inoltro interroga SOLO quel servizio, per un punto (lat, lng) in Italia, e aggiunge il permesso
// per la mappa DOMUS. Non salva nulla. Dati: Agenzia delle Entrate, cartografia catastale, CC BY 4.0.
const WMS = 'https://wms.cartografia.agenziaentrate.gov.it/inspire/wms/ows01.php';
const ORIGINI = ['https://domusing-arch.github.io', 'null'];   // 'null' = file aperto con doppio clic

export default {
  async fetch(req) {
    const origine = req.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': ORIGINI.includes(origine) ? origine : ORIGINI[0], 'Vary': 'Origin' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: { ...cors, 'Access-Control-Allow-Methods': 'GET' } });
    const u = new URL(req.url), lat = +u.searchParams.get('lat'), lng = +u.searchParams.get('lng');
    if (!(lat > 35 && lat < 48 && lng > 6 && lng < 19.5)) return new Response('lat e lng in Italia', { status: 400, headers: cors });
    const d = 0.00015;
    const q = `${WMS}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=CP.CadastralZoning,CP.CadastralParcel` +
      `&QUERY_LAYERS=CP.CadastralZoning,CP.CadastralParcel&STYLES=&CRS=EPSG:4258` +
      `&BBOX=${(lat - d).toFixed(7)},${(lng - d).toFixed(7)},${(lat + d).toFixed(7)},${(lng + d).toFixed(7)}` +
      `&WIDTH=101&HEIGHT=101&I=50&J=50&INFO_FORMAT=text/html&FEATURE_COUNT=5`;
    const r = await fetch(q, { cf: { cacheTtl: 86400, cacheEverything: true } });
    return new Response(await r.text(), { status: r.status, headers: { ...cors, 'Content-Type': 'text/html; charset=utf-8' } });
  },
};
