export const medidas = { ancho: 8.5, fondo: 14.9, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.5, D = 14.9;
  const NEGRO = 0x17181b, BLANCO = 0xf0f0ee, GRIS = 0xb4b3ad, CLARO = 0xd3d2cc;
  const MURO = 0x8f8b84, LADR = 0x9a6650, OSC = 0x25272a;

  // ---------- Massing ----------
  caja(0, W, 0, 3.0, 1.7, D, 'concreto', MURO);        // ground floor body
  caja(0, W, 3.0, 6.3, 0, D, 'concreto', MURO);        // upper body
  caja(0, 0.7, 0, 3.0, 0, 1.7, 'concreto', GRIS);      // left pier
  caja(6.9, W, 0, 3.0, 0, 1.7, 'concreto', CLARO);     // wide right pier
  caja(0.7, 6.9, 0, 0.06, 0, 1.7, 'concreto', 0x9c9a94); // entrance floor

  // ---------- Parapets and roof ----------
  caja(0, W, 6.3, 7.0, 0, 0.2, 'concreto', MURO);
  caja(0, 0.18, 6.3, 6.65, 0.2, D, 'ladrillo', LADR);
  caja(W - 0.18, W, 6.3, 6.65, 0.2, D, 'ladrillo', LADR);
  caja(0.18, W - 0.18, 6.3, 6.65, D - 0.18, D, 'ladrillo', LADR);
  techo(0.18, W - 0.18, 0.2, D - 0.18, 6.32, 'concreto', 0x77756f);
  for (let i = 0; i < 2; i++) {
    const z = 4.2 + i * 4.6;
    caja(3.0, 5.5, 6.3, 6.5, z, z + 1.8, 'concreto', 0x99968f);
    techo(3.1, 5.4, z + 0.1, z + 1.7, 6.52, 'vidrio', 0x8fa3aa);
  }
  // Steel struts holding the billboard from behind
  for (let i = 0; i < 4; i++) {
    const x = 1.1 + i * 2.1;
    caja(x - 0.04, x + 0.04, 6.3, 6.85, 0.2, 0.32, 'metal', 0x55575a);
  }

  // ---------- Recessed ground floor entrance ----------
  caja(0.7, 6.9, 2.62, 3.0, 0.06, 0.55, 'metal', CLARO);  // roller shutter housing
  caja(0.7, 0.8, 0.06, 2.62, 0.18, 0.3, 'metal', 0x8b8d8e);
  caja(6.8, 6.9, 0.06, 2.62, 0.18, 0.3, 'metal', 0x8b8d8e);
  for (let i = 0; i < 3; i++) {
    const y = 2.7 + i * 0.09;
    pano('frente', 0.75, 6.85, y, y + 0.018, 0.05, 'metal', 0x9a9b99);
  }
  pano('frente', 0.7, 6.9, 0.06, 3.0, 1.68, 'liso', 0xdededa);
  pano('der', 0.06, 1.68, 0.06, 2.95, 0.715, 'liso', 0xcfcfca);
  pano('izq', 0.06, 1.68, 0.06, 2.95, 6.885, 'liso', 0xcfcfca);
  ventana('frente', 1.0, 5.3, 0.12, 2.55, 1.66,
    { vidrio: 0xaab4b6, marco: 0xc9cac7, grosor: 0.06, nx: 3, ny: 1 });
  // Narrow dark door at the right of the opening
  caja(5.65, 6.55, 0.06, 2.15, 1.58, 1.7, 'metal', OSC);
  caja(6.36, 6.41, 1.0, 1.2, 1.54, 1.58, 'metal', 0xb8babb);

  // Pier details
  pano('frente', 0, 0.7, 0, 0.35, -0.012, 'concreto', 0x85837d);
  pano('frente', 6.9, W, 0, 0.35, -0.012, 'concreto', 0x96948e);
  caja(7.62, 7.7, 0, 3.0, -0.07, 0, 'metal', 0xe0dfda);     // downpipe
  caja(7.05, 7.4, 1.25, 1.7, -0.05, 0, 'metal', 0x9fa1a0);  // meter box

  // ---------- Black billboard covering the whole upper facade ----------
  const p = -0.28;
  caja(0, W, 3.0, 7.1, p, 0, 'liso', NEGRO);
  caja(0, W, 7.1, 7.15, p, 0.02, 'metal', 0x2d2f33);
  caja(0, W, 2.95, 3.0, p, 0.02, 'metal', 0x2d2f33);
  const op = { fondo: NEGRO, tinta: BLANCO };
  const ps = p - 0.012;
  aviso('frente', 0.75, 7.75, 6.42, 6.95, ps, 'www.cilsa.com.co', op);
  aviso('frente', 2.95, 7.6, 4.5, 5.68, ps, 'CILSA', op);
  aviso('frente', 1.1, 7.3, 3.56, 3.84, ps, 'Acabados para la construcción', op);
  aviso('frente', 1.1, 7.3, 3.1, 3.54, ps, 'Cel: 316 410 87 66', op);

  // Dotted crescent logo: each dot is a hexagon made of two quads
  const punto = (x, y, r) => {
    const v = [];
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3;
      v.push([x + r * Math.cos(a), y + r * Math.sin(a), ps]);
    }
    cuad(v[0], v[1], v[2], v[3], 'liso', BLANCO);
    cuad(v[3], v[4], v[5], v[0], 'liso', BLANCO);
  };
  const arcos = [
    [1.0, 0.45, 0.085, 6],
    [1.45, 0.68, 0.115, 9],
    [1.9, 0.91, 0.105, 12],
    [2.35, 1.13, 0.075, 15]
  ];
  for (let i = 0; i < arcos.length; i++) {
    const rx = arcos[i][0], ry = arcos[i][1], r = arcos[i][2], n = arcos[i][3];
    for (let k = 0; k < n; k++) {
      const a = (92 + 170 * (k + (i % 2) * 0.35) / n) * Math.PI / 180;
      const x = 3.7 + rx * Math.cos(a), y = 5.1 + ry * Math.sin(a);
      if (x + r > 2.93 && y + r > 4.48 && y - r < 5.7) continue;
      punto(x, y, r);
    }
  }

  // ---------- Blank party walls: exposed slab bands ----------
  pano('izq', 0, D, 2.9, 3.12, -0.0 + 0.0, 'concreto', 0xa19e97);
  pano('der', 0, D, 2.9, 3.12, W, 'concreto', 0xa19e97);

  // ---------- Back facade ----------
  rejilla(0.5, W - 0.5, 3.9, 5.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D,
      { vidrio: 0x54636b, marco: 0xc4c5c2, saliente: 0, nx: 2 });
  }, { margenX: 0.4, margenY: 0.05 });
  ventana('fondo', 4.6, 7.4, 1.0, 2.3, D,
    { vidrio: 0x54636b, marco: 0xc4c5c2, saliente: 0, nx: 3 });
  pano('fondo', 1.4, 2.4, 0, 2.15, D, 'metal', 0x55585a);
}
