export const medidas = { ancho: 10.2, fondo: 17.1, alto: 6.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, B = 17.0;
  const BLANCO = 0xeeeeec, BLANCO2 = 0xe2e3e2, SUCIO = 0xb9b8b2, LATERAL = 0xd6d4cd;
  const MARCO = 0x4a4238, NEGRO = 0x15171a, PERFIL = 0xe8eaec, GRIS = 0xa9adad;
  const PERSIANA = 0x7d7257, OSCURO = 0x3b3835;
  const F = 1.8;   // upper facade plane, set back behind the shopfront
  const R = 2.02;  // recessed left part of the upper facade

  // ---------- main two-storey volume ----------
  caja(0, W, 0, 6.2, R, B, 'liso', LATERAL);
  caja(4.85, W, 3.0, 6.2, F, R, 'liso', BLANCO);
  caja(0, 4.85, 6.0, 6.2, F, R, 'liso', BLANCO);
  caja(0, 0.12, 3.0, 6.0, F, R, 'liso', BLANCO);
  pano('frente', 0.12, 4.85, 3.0, 6.0, R - 0.01, 'liso', BLANCO2);

  // parapets, coping and roof
  caja(0, W, 6.2, 6.55, F, F + 0.2, 'liso', BLANCO);
  caja(0, W, 6.55, 6.65, F - 0.06, F + 0.25, 'concreto', SUCIO);
  caja(0, 0.18, 6.2, 6.5, F + 0.2, B, 'liso', LATERAL);
  caja(W - 0.18, W, 6.2, 6.5, F + 0.2, B, 'liso', LATERAL);
  caja(0.18, W - 0.18, 6.2, 6.5, B - 0.18, B, 'liso', LATERAL);
  techo(0.18, W - 0.18, F + 0.2, B - 0.18, 6.22, 'concreto', 0x8f8d87);
  caja(4.1, 6.1, 6.2, 6.42, 8.5, 10.5, 'metal', GRIS);
  techo(4.2, 6.0, 8.6, 10.4, 6.43, 'vidrio', 0x8fa0a8);
  // rain stains below the coping
  for (let i = 0; i < 22; i++) {
    const x = 0.35 + i * 0.44 + (i % 3) * 0.06;
    pano('frente', x, x + 0.05, 6.47 - (i % 4) * 0.02, 6.55, F - 0.01, 'liso', 0x9b9a94);
  }

  // ---------- upper left window: splayed bay ----------
  const y0 = 4.3, y1 = 5.88, zf = 1.68;
  const a = 0.3, b = 0.65, c = 3.88, d = 4.15;
  ventana('frente', b, c, y0, y1, zf, {vidrio: OSCURO, marco: MARCO, grosor: 0.07, saliente: 0.04, nx: 1, ny: 1});
  for (const x of [1.75, 2.85]) pano('frente', x, x + 0.025, y0 + 0.07, y1 - 0.07, zf - 0.03, 'metal', 0x39342e);
  cuad([a, y0, R], [b, y0, zf], [b, y1, zf], [a, y1, R], 'vidrio', OSCURO);
  cuad([c, y0, zf], [d, y0, R], [d, y1, R], [c, y1, zf], 'vidrio', OSCURO);
  cuad([a, y1, R], [b, y1, zf], [c, y1, zf], [d, y1, R], 'metal', MARCO);
  cuad([a, y0, R], [b, y0, zf], [c, y0, zf], [d, y0, R], 'metal', MARCO);
  caja(a - 0.05, a + 0.05, y0, y1, R - 0.07, R, 'metal', MARCO);
  caja(d - 0.05, d + 0.05, y0, y1, R - 0.07, R, 'metal', MARCO);

  // ---------- upper right window: narrow / 3 wide / narrow ----------
  const cortes = [5.02, 5.3, 6.65, 8.2, 9.52, 9.86];
  for (let i = 0; i < 5; i++) {
    const lateral = i === 0 || i === 4;
    ventana('frente', cortes[i], cortes[i + 1], y0, y1, F, {
      vidrio: lateral ? 0x5d5648 : PERSIANA, marco: MARCO, grosor: 0.05, saliente: 0.06, nx: 1, ny: 1
    });
  }
  caja(6.61, 6.7, y0, y1, F - 0.07, F, 'metal', 0x25231f);
  caja(8.14, 8.27, y0, y1, F - 0.07, F, 'metal', 0x25231f);
  // venetian blind slats
  for (let i = 1; i < 4; i++) {
    for (let k = 1; k < 14; k++) {
      const y = y0 + 0.07 + k * 0.104;
      pano('frente', cortes[i] + 0.09, cortes[i + 1] - 0.09, y, y + 0.014, F - 0.045, 'liso', k < 7 ? 0xa3946c : 0x968a6b);
    }
  }
  caja(4.97, 9.91, y0 - 0.05, y0, F - 0.08, F, 'liso', BLANCO2);

  // ---------- projecting ground floor ----------
  const T = 3.12;
  caja(0.05, 2.1, 0, T, 0.08, R, 'liso', 0x2a2c2e);
  caja(2.76, W - 0.05, 0, T, 0.08, R, 'liso', 0x1c1e20);
  caja(2.1, 2.76, 2.6, T, 0.08, R, 'liso', 0x2a2c2e);
  // open entrance, really recessed
  pano('frente', 2.1, 2.76, 0, 2.6, R - 0.02, 'liso', 0x77777a);
  caja(2.1, 2.76, 0, 0.04, 0.05, R, 'concreto', 0x8c8a85);

  // frame: plinth, lintel, posts
  caja(0, 2.1, 0, 0.12, 0, 0.1, 'metal', PERFIL);
  caja(2.76, W, 0, 0.12, 0, 0.1, 'metal', PERFIL);
  caja(0, W, 2.6, 2.76, -0.02, 0.1, 'metal', PERFIL);
  caja(0, W, 3.06, 3.14, 0, 0.1, 'metal', PERFIL);
  for (const x of [0, 3.87, 6.87, W - 0.09]) caja(x, x + 0.09, 0, T, -0.02, 0.1, 'metal', PERFIL);
  for (const x of [1.38, 2.06, 2.72]) caja(x, x + 0.06, 0, 2.6, -0.01, 0.1, 'metal', PERFIL);

  // frosted glass on the left
  pano('frente', 0.09, 1.38, 0.12, 2.6, 0.05, 'vidrio', 0xc3d3cf);
  caja(0.72, 0.74, 0.12, 2.6, 0.03, 0.08, 'metal', 0xaebdb9);

  // white barred gate
  pano('frente', 1.44, 2.06, 0.12, 2.6, 0.06, 'liso', 0x5b5e61);
  for (let i = 0; i < 6; i++) {
    const x = 1.47 + i * 0.105;
    caja(x, x + 0.035, 0.12, 2.6, 0.0, 0.08, 'metal', PERFIL);
  }
  caja(1.44, 2.06, 1.25, 1.36, -0.01, 0.08, 'metal', PERFIL);
  caja(1.44, 2.06, 2.48, 2.6, -0.01, 0.08, 'metal', PERFIL);

  // black reflective shopfront
  const bahias = [[2.78, 3.87], [3.96, 6.87], [6.96, W - 0.09]];
  for (const [p, q] of bahias) {
    pano('frente', p, q, 0.12, 2.6, 0.05, 'vidrio', NEGRO);
    if (q - p > 2) {
      const m = (p + q) / 2;
      caja(m - 0.008, m + 0.008, 0.12, 2.6, 0.035, 0.08, 'metal', 0x303336);
    }
  }
  // dark transom strip
  for (const [p, q] of [[0.09, 3.87], [3.96, 6.87], [6.96, W - 0.09]])
    pano('frente', p, q, 2.76, 3.06, 0.05, 'vidrio', 0x34373a);
  // small yellow sticker
  aviso('frente', 9.86, 10.08, 2.38, 2.57, 0.03, '5', {fondo: 0xe6d42e, tinta: 0x222222});

  // sides of the ground-floor extension
  pano('izq', 0.1, F, 0.12, 2.6, 0.03, 'vidrio', 0xb4c4c0);
  pano('der', 0.1, F, 0.12, 2.6, W - 0.03, 'vidrio', 0x24272a);
  for (const x of [0, W - 0.06]) {
    caja(x, x + 0.06, 2.6, 2.76, 0.1, R, 'metal', PERFIL);
    caja(x, x + 0.06, 0, 0.12, 0.1, R, 'metal', PERFIL);
    caja(x, x + 0.06, 0, T, 0.9, 0.97, 'metal', PERFIL);
  }

  // ---------- corrugated two-tier canopy on light trusses ----------
  const zA = -0.6, zM = 0.75;
  // front tier truss
  caja(0, W, 3.1, 3.14, zA + 0.08, zA + 0.12, 'metal', GRIS);
  caja(0, W, 3.3, 3.34, zA + 0.08, zA + 0.12, 'metal', GRIS);
  for (let i = 0; i <= 12; i++) {
    const x = i * (W - 0.04) / 12;
    caja(x, x + 0.04, 3.1, 3.34, zA + 0.08, zA + 0.12, 'metal', GRIS);
    caja(x, x + 0.04, 3.1, 3.14, zA + 0.1, 0.1, 'metal', GRIS);
  }
  caja(0.05, W - 0.05, T, 3.34, 0.15, R, 'liso', 0x3a3d3f);
  caja(0, W, 3.34, 3.37, zA, zM, 'metal', 0xdfe2e2);
  // upper tier
  caja(0.05, W - 0.05, 3.37, 3.6, zM + 0.1, R, 'liso', 0x3a3d3f);
  caja(0, W, 3.56, 3.6, zM, zM + 0.05, 'metal', GRIS);
  for (let i = 0; i <= 12; i++) {
    const x = i * (W - 0.04) / 12;
    caja(x, x + 0.04, 3.36, 3.6, zM - 0.01, zM + 0.1, 'metal', GRIS);
  }
  caja(0, W, 3.6, 3.63, zM - 0.1, F + 0.01, 'metal', 0xdfe2e2);
  // corrugation ribs
  const n = 68, paso = W / n;
  for (let i = 0; i < n; i++) {
    const x = i * paso;
    caja(x + 0.03, x + 0.1, 3.365, 3.4, zA - 0.01, zM, 'metal', 0xf3f4f4);
    caja(x + 0.03, x + 0.1, 3.625, 3.66, zM - 0.11, F + 0.01, 'metal', 0xf3f4f4);
  }

  // ---------- back facade (inferred) ----------
  pano('fondo', 0, W, 0, 6.2, B + 0.005, 'liso', 0xdcdad3);
  for (const [p, q] of [[0.9, 3.5], [4.2, 6.0], [6.7, 9.3]])
    ventana('fondo', p, q, 4.3, 5.7, B + 0.01, {vidrio: 0x4a5256, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 0.9, 3.5, 1.1, 2.4, B + 0.01, {vidrio: 0x4a5256, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 6.7, 9.3, 1.1, 2.4, B + 0.01, {vidrio: 0x4a5256, marco: MARCO, nx: 3, ny: 1});
  caja(4.6, 5.6, 0, 2.2, B - 0.02, B + 0.05, 'metal', 0x8b9092);
}
