export const medidas = { ancho: 12.9, fondo: 25.1, alto: 9.9 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.9, D = 25.1, G = 0.25;
  const BLANCO = 0xe4e4e1, REMATE = 0xd2d2ce, NEGRO = 0x1d1f22, POSTE = 0xdcdbd3;
  const MARRON = 0x4a3a2e, LAMA = 0x3a2b23, AZUL = 0x2f4b5e, BEIGE = 0xcbb78c;
  const OSCURO = 0x20282d, GRIS = 0x4b5052, ORO = 0xb79a62;

  // ---------- Massing ----------
  caja(0, W, 0, 5.4, G, D, 'liso', 0xd9d9d5);
  caja(0, W, 5.4, 8.2, 0, D, 'ladrillo', BLANCO);
  // lower left parapet
  caja(0, 3.7, 8.2, 8.75, 0, 0.25, 'ladrillo', BLANCO);
  caja(0, 0.25, 8.2, 8.75, 0.25, D, 'ladrillo', BLANCO);
  // taller right parapet that carries the lettering
  caja(3.7, W, 8.2, 9.6, 0, 0.3, 'ladrillo', BLANCO);
  caja(3.7, 3.95, 8.2, 9.6, 0.3, 9, 'ladrillo', BLANCO);
  caja(W - 0.25, W, 8.2, 9.6, 0.3, 9, 'ladrillo', BLANCO);
  caja(3.95, W - 0.25, 8.2, 9.6, 8.75, 9, 'ladrillo', BLANCO);
  // rear parapets
  caja(W - 0.25, W, 8.2, 8.75, 9, D, 'ladrillo', BLANCO);
  caja(0.25, W - 0.25, 8.2, 8.75, D - 0.25, D, 'ladrillo', BLANCO);
  // copings
  caja(0, 3.7, 8.75, 8.8, 0, 0.3, 'liso', REMATE);
  caja(3.7, W, 9.6, 9.65, 0, 0.34, 'liso', REMATE);

  // ---------- Roof ----------
  techo(0.25, W - 0.25, 0.3, D - 0.25, 8.22, 'concreto', 0x8d8c87);
  caja(5.2, 7.0, 8.2, 9.2, 11, 12.6, 'metal', 0xa9adae);
  caja(8.6, 9.8, 8.2, 9.1, 12, 13.2, 'metal', 0x9ca0a1);
  caja(3, 5.6, 8.2, 9.5, 18.5, 21.5, 'liso', 0xcfcfca);
  // small floodlights on top of the parapet
  [7.95, 9.65].forEach(function(x){
    caja(x - 0.02, x + 0.02, 9.6, 9.84, 0.1, 0.14, 'metal', 0x333333);
    caja(x - 0.12, x + 0.12, 9.8, 9.9, 0.04, 0.18, 'metal', 0x333333);
  });

  // ---------- Upper floor, front ----------
  ventana('frente', 5.67, 12.1, 5.88, 7.98, 0, {vidrio: BEIGE, marco: MARRON, grosor: 0.08, saliente: 0.06, nx: 7, ny: 1});
  ventana('frente', 0.85, 3.35, 6.6, 8.0, 0, {vidrio: BEIGE, marco: MARRON, grosor: 0.08, saliente: 0.06, nx: 3, ny: 1});
  caja(5.6, 12.17, 7.98, 8.04, -0.05, 0, 'liso', REMATE);
  caja(0.78, 3.42, 6.52, 6.6, -0.07, 0, 'liso', REMATE);
  // corner pilaster
  caja(12.3, W, 5.85, 9.6, -0.04, 0, 'ladrillo', BLANCO);

  // painted lettering on the white wall
  aviso('frente', 8.55, 9.65, 9.16, 9.4, -0.02, 'MAMMA', {fondo: BLANCO, tinta: 0x2d3d4b});
  aviso('frente', 6.9, 10.95, 8.2, 9.14, -0.02, 'LE GRAND', {fondo: BLANCO, tinta: 0x2d4356});
  aviso('frente', 11.05, 11.65, 8.52, 8.82, -0.02, '116', {fondo: BLANCO, tinta: 0x2d3d4b});

  // ---------- Black fascia and box sign ----------
  caja(0, W, 5.38, 5.85, -0.22, G, 'liso', NEGRO);
  caja(0, W, 5.34, 5.38, -0.12, G, 'metal', 0x3a3d40);
  caja(4.25, 7.3, 5.36, 6.2, -0.42, -0.02, 'metal', 0x17191c);
  aviso('frente', 4.3, 7.25, 5.4, 6.16, -0.44, 'LE GRAND 116', {fondo: 0x17191c, tinta: 0xa9c3d1});

  // ---------- Shopfront ----------
  const ejes = [0.06, 0.75, 1.92, 3.07, 4.25, 5.6, 6.85, 8.1, 9.45, 10.75, 12.05, 12.84];
  const textos = ['', 'THÉ', 'LATTE', 'LE GRAIN', 'GATEAU', 'SOUPES', 'CREPE', 'PIZZA', 'TARTAR', 'PATE', 'STEAK'];

  // transom panels with gold words
  for (let i = 0; i < 11; i++) {
    const a = ejes[i], b = ejes[i + 1];
    pano('frente', a, b, 4.64, 5.34, G - 0.02, 'vidrio', GRIS);
    if (textos[i]) {
      const c = (a + b) / 2, m = Math.min(0.48, (b - a) / 2 - 0.08);
      aviso('frente', c - m, c + m, 4.84, 5.1, G - 0.04, textos[i], {fondo: GRIS, tinta: ORO});
    }
  }
  caja(0, W, 4.56, 4.66, 0.1, G, 'liso', POSTE);

  // white posts (the large bakery pane is only divided in the transom)
  for (let i = 0; i < ejes.length; i++) {
    const y0 = (i === 1 || i === 2) ? 4.6 : 0;
    caja(ejes[i] - 0.06, ejes[i] + 0.06, y0, 5.36, 0.06, G, 'liso', POSTE);
  }

  // bakery window
  ventana('frente', 0.12, 3.01, 1.45, 4.56, G, {vidrio: OSCURO, marco: 0x2a2b2c, grosor: 0.06, saliente: 0.05});
  aviso('frente', 0.45, 2.7, 3.15, 3.55, G - 0.07, 'BOULANGERIE', {fondo: 0x20282d, tinta: ORO});
  aviso('frente', 0.85, 2.3, 2.8, 3.08, G - 0.07, 'LE GRAND', {fondo: 0x20282d, tinta: ORO});

  function zocalo(a, b){
    caja(a, b, 0, 1.38, 0.15, G, 'liso', AZUL);
    caja(a, b, 1.38, 1.45, 0.1, G, 'liso', 0x25333d);
    // tile joints
    for (let k = 1; k < 6; k++) {
      pano('frente', a, b, k * 0.23, k * 0.23 + 0.015, 0.14, 'liso', 0x55707f);
    }
    const n = Math.max(2, Math.round((b - a) / 0.3));
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      pano('frente', x - 0.007, x + 0.007, 0, 1.38, 0.14, 'liso', 0x55707f);
    }
  }
  zocalo(0.12, 3.01);

  // fixed louvres
  function persiana(a, b, y0, y1){
    pano('frente', a, b, y0, y1, G - 0.02, 'liso', 0x1c1613);
    const n = Math.round((y1 - y0) / 0.17), h = (y1 - y0) / n;
    for (let k = 0; k < n; k++) {
      caja(a, b, y0 + k * h + 0.02, y0 + k * h + h * 0.62, 0.14, G, 'liso', LAMA);
    }
  }

  // slatted shutter hinged at the top and propped outwards
  function abatible(a, b){
    const yA = 4.56, zA = 0.12, yB = 3.8, zB = -0.85;
    const pt = function(x, t, s){ return [x, yA + (yB - yA) * t + s, zA + (zB - zA) * t]; };
    cuad(pt(a, 0, 0), pt(b, 0, 0), pt(b, 1, 0), pt(a, 1, 0), 'liso', 0x4b4038);
    const n = 8;
    for (let k = 0; k < n; k++) {
      const t0 = (k + 0.2) / n, t1 = (k + 0.65) / n;
      [0.02, -0.02].forEach(function(s){
        cuad(pt(a, t0, s), pt(b, t0, s), pt(b, t1, s), pt(a, t1, s), 'liso', 0x9a9185);
      });
    }
    [0.035, -0.035].forEach(function(s){
      cuad(pt(a, 0, s), pt(a + 0.07, 0, s), pt(a + 0.07, 1, s), pt(a, 1, s), 'liso', POSTE);
      cuad(pt(b - 0.07, 0, s), pt(b, 0, s), pt(b, 1, s), pt(b - 0.07, 1, s), 'liso', POSTE);
    });
    caja(a, b, yB - 0.05, yB + 0.05, zB - 0.03, zB + 0.03, 'liso', POSTE);
    // props back to the posts
    [a, b - 0.03].forEach(function(x){
      cuad([x, 3.8, zB], [x + 0.03, 3.8, zB], [x + 0.03, 3.1, 0.2], [x, 3.1, 0.2], 'metal', POSTE);
    });
  }

  for (let i = 3; i < 11; i++) {
    const a = ejes[i] + 0.06, b = ejes[i + 1] - 0.06;
    const abierta = i === 3 || i === 5 || i === 7 || i === 9;
    if (i === 5) {
      // entrance
      ventana('frente', a, b, 0.05, 3.1, G, {vidrio: OSCURO, marco: 0x2b2522, grosor: 0.08, saliente: 0.08, nx: 2, ny: 1});
      ventana('frente', a, b, 3.1, 4.56, G, {vidrio: OSCURO, marco: 0x2b2522, grosor: 0.06, saliente: 0.05});
      caja((a + b) / 2 - 0.1, (a + b) / 2 - 0.07, 1.0, 1.6, 0.1, G, 'metal', 0xb8b8b4);
    } else {
      zocalo(a, b);
      if (abierta) {
        ventana('frente', a, b, 1.45, 4.56, G, {vidrio: OSCURO, marco: 0x2b2522, grosor: 0.06, saliente: 0.05, nx: 1, ny: 2});
      } else {
        ventana('frente', a, b, 1.45, 2.5, G, {vidrio: OSCURO, marco: 0x2b2522, grosor: 0.06, saliente: 0.05});
        persiana(a, b, 2.5, 4.56);
      }
    }
    if (abierta) abatible(a, b);
  }

  // ---------- Right side: mostly blank white wall ----------
  pano('der', G, D, 0, 0.5, W - 0.001 + 0.001, 'concreto', 0xa5a49e);
  for (let k = 0; k < 3; k++) {
    const z = 11 + k * 4.4;
    ventana('der', z, z + 2.2, 6.4, 7.7, W - 0.06, {vidrio: 0x46545c, marco: MARRON, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
  }

  // ---------- Back ----------
  rejilla(0.6, W - 0.6, 5.9, 7.7, 4, 1, function(a0, a1, y0, y1){
    ventana('fondo', a0, a1, y0, y1, D - 0.06, {vidrio: 0x46545c, marco: MARRON, saliente: 0.06, nx: 3, ny: 1});
  }, {margenX: 0.4, margenY: 0.1});
  rejilla(4, W - 0.6, 1.6, 3.6, 3, 1, function(a0, a1, y0, y1){
    ventana('fondo', a0, a1, y0, y1, D - 0.06, {vidrio: 0x3b474e, marco: MARRON, saliente: 0.06, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0.1});
  pano('fondo', 1.2, 2.4, 0, 2.3, D, 'metal', 0x55585a);
}
