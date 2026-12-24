export const medidas = { ancho: 14.2, fondo: 32.3, alto: 8.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x8d867a, MURO = 0xa19c92, VERDE = 0x1f4a30, VERDE_OSC = 0x15301f;
  const NEGRO = 0x1b1e1f, LONA = 0xa9b5a3, LONA_V = 0x2f5e3c, OCRE = 0xb5802c;
  const VID = 0x46534f, VID_OSC = 0x1f2826;
  const X0 = 0.2, X1 = 14.15, G0 = 1.0, G1 = 13.5, ZF = 1.4;

  // ---------- Massing ----------
  caja(X0, X1, 0, 7.5, 2.4, 26, 'concreto', MURO);
  caja(X0, X1, 0, 4.0, 26, 32.0, 'concreto', MURO);
  techo(X0 + 0.2, X1 - 0.2, 2.6, 25.8, 7.52, 'concreto', 0x77756f);
  techo(X0 + 0.2, X1 - 0.2, 26, 31.8, 4.02, 'concreto', 0x7d7a73);
  // parapets
  caja(X0, X0 + 0.2, 7.5, 7.85, 2.4, 26, 'concreto', MURO);
  caja(X1 - 0.2, X1, 7.5, 7.85, 2.4, 26, 'concreto', MURO);
  caja(X0 + 0.2, X1 - 0.2, 7.5, 7.85, 25.8, 26, 'concreto', MURO);
  caja(X0, X0 + 0.2, 4.0, 4.4, 26, 32.0, 'concreto', MURO);
  caja(X1 - 0.2, X1, 4.0, 4.4, 26, 32.0, 'concreto', MURO);
  caja(X0 + 0.2, X1 - 0.2, 4.0, 4.4, 31.8, 32.0, 'concreto', MURO);

  // stone-like end piers framing the glass
  caja(X0, G0, 0, 7.85, 1.1, 2.4, 'concreto', PIEDRA);
  caja(G1, X1, 0, 7.8, 1.0, 2.4, 'concreto', PIEDRA);
  for (let k = 1; k < 7; k++) {
    caja(X0, G0, k * 1.12, k * 1.12 + 0.025, 1.085, 1.12, 'concreto', 0x6d675d);
    caja(G1, X1, k * 1.12, k * 1.12 + 0.025, 0.985, 1.02, 'concreto', 0x6d675d);
  }
  aviso('frente', 0.42, 0.72, 2.55, 2.72, 1.07, '15', {fondo: 0x1d6b45, tinta: 0xffffff});

  // ---------- Upper floor: mirrored curtain wall ----------
  caja(G0, G1, 2.5, 7.9, ZF, 2.4, 'metal', NEGRO);
  rejilla(G0, G1, 4.35, 6.18, 10, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF, {vidrio: VID, marco: NEGRO, grosor: 0.025, saliente: 0.025});
  }, {margenX: 0, margenY: 0});
  rejilla(G0, G1, 6.32, 7.8, 10, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF, {vidrio: 0x5d6b68, marco: NEGRO, grosor: 0.025, saliente: 0.025});
  }, {margenX: 0, margenY: 0});
  // projecting dark band between glass rows, and top coping
  caja(G0, G1, 6.18, 6.32, ZF - 0.12, ZF, 'metal', NEGRO);
  caja(G0, G1, 7.8, 7.92, ZF - 0.1, ZF + 0.2, 'metal', 0x2a2d2e);

  // floodlights on arms along the top edge
  for (const x of [1.4, 4.4, 7.3, 10.2, 13.0]) {
    caja(x - 0.02, x + 0.02, 7.9, 8.12, ZF + 0.02, ZF + 0.06, 'metal', 0x3a3a3a);
    caja(x - 0.02, x + 0.02, 8.08, 8.12, ZF - 0.5, ZF + 0.06, 'metal', 0x3a3a3a);
    caja(x - 0.12, x + 0.12, 8.03, 8.17, ZF - 0.65, ZF - 0.48, 'metal', 0x55585a);
  }

  // ---------- Ground floor ----------
  // 1: large dark shop window
  caja(G0, 4.85, 0, 2.5, ZF, 2.4, 'liso', VERDE);
  ventana('frente', 1.08, 4.65, 0.2, 2.42, ZF, {vidrio: VID_OSC, marco: VERDE_OSC, grosor: 0.07, saliente: 0.05, nx: 3, ny: 1});
  // 2: recessed dark entrance
  pano('frente', 4.85, 5.75, 0, 2.5, 2.38, 'liso', 0x101412);
  ventana('frente', 4.95, 5.65, 0.05, 2.3, 2.36, {vidrio: 0x141a19, marco: VERDE_OSC, grosor: 0.08, saliente: 0.04});
  caja(4.77, 4.87, 0, 2.5, ZF - 0.05, ZF + 0.02, 'liso', VERDE);
  caja(5.73, 5.83, 0, 2.5, ZF - 0.05, ZF + 0.02, 'liso', VERDE);
  // 3: green panelled wall with the two signs
  caja(5.75, 9.65, 0, 2.5, ZF, 2.4, 'liso', VERDE);
  for (let i = 0; i < 4; i++) {
    const a = 5.92 + i * 0.93;
    caja(a, a + 0.8, 0.2, 1.05, ZF - 0.025, ZF, 'liso', 0x285a3b);
  }
  caja(5.92, 7.35, 1.2, 2.25, ZF - 0.04, ZF, 'liso', 0xc09544);
  // oval emblem on the ochre sign
  for (let i = 0; i < 16; i++) {
    const t0 = i * Math.PI / 8, t1 = (i + 1) * Math.PI / 8;
    const cx = 6.75, cy = 1.73, z = ZF - 0.055;
    cuad([cx, cy, z], [cx + 0.46 * Math.cos(t0), cy + 0.36 * Math.sin(t0), z],
      [cx + 0.46 * Math.cos((t0 + t1) / 2), cy + 0.36 * Math.sin((t0 + t1) / 2), z],
      [cx + 0.46 * Math.cos(t1), cy + 0.36 * Math.sin(t1), z], 'liso', 0x2c4a2a);
  }
  aviso('frente', 6.45, 7.05, 1.6, 1.86, ZF - 0.07, 'PASTA', {fondo: 0xc09544, tinta: 0x2c4a2a});
  caja(7.6, 9.3, 1.15, 2.28, ZF - 0.04, ZF, 'liso', 0xd9dcd8);
  aviso('frente', 7.68, 9.22, 1.9, 2.2, ZF - 0.055, 'ABRIMOS TODOS LOS DIAS', {fondo: 0xd9dcd8, tinta: 0x26302c});
  for (const x of [7.8, 8.6]) caja(x, x + 0.5, 1.45, 1.78, ZF - 0.055, ZF - 0.03, 'liso', 0x6b7671);
  caja(7.8, 9.1, 1.27, 1.33, ZF - 0.055, ZF - 0.03, 'liso', 0x6b7671);

  // 4: ochre timber door between columns
  caja(9.65, 11.35, 0, 2.5, ZF + 0.2, 2.4, 'liso', VERDE_OSC);
  for (const x of [9.65, 11.13]) {
    caja(x, x + 0.22, 0, 2.5, ZF - 0.1, ZF + 0.22, 'liso', OCRE);
    caja(x - 0.05, x + 0.27, 0, 0.2, ZF - 0.15, ZF + 0.22, 'liso', 0x96691f);
    caja(x - 0.05, x + 0.27, 2.3, 2.42, ZF - 0.15, ZF + 0.22, 'liso', 0x96691f);
  }
  caja(9.87, 11.13, 0, 2.3, ZF + 0.12, ZF + 0.2, 'liso', 0x9c6c24);
  ventana('frente', 10.1, 10.9, 0.75, 2.05, ZF + 0.12, {vidrio: 0x4a4a38, marco: OCRE, grosor: 0.07, saliente: 0.04, nx: 3, ny: 4});
  caja(10.1, 10.9, 0.15, 0.62, ZF + 0.09, ZF + 0.12, 'liso', OCRE);
  caja(10.97, 11.02, 0.95, 1.2, ZF + 0.05, ZF + 0.12, 'metal', 0xc9b26a);

  // 5: green wall with window at the right end
  caja(11.35, G1, 0, 2.5, ZF, 2.4, 'liso', VERDE);
  ventana('frente', 11.55, 13.35, 1.1, 2.35, ZF, {vidrio: VID_OSC, marco: VERDE_OSC, grosor: 0.08, saliente: 0.05, nx: 2, ny: 1});
  for (const x of [11.55, 12.48]) caja(x, x + 0.87, 0.2, 0.95, ZF - 0.025, ZF, 'liso', 0x285a3b);
  // plinth
  caja(G0, 4.77, 0, 0.12, ZF - 0.04, ZF, 'concreto', 0x4a4d48);
  caja(5.83, 9.6, 0, 0.12, ZF - 0.04, ZF, 'concreto', 0x4a4d48);
  caja(11.4, G1, 0, 0.12, ZF - 0.04, ZF, 'concreto', 0x4a4d48);

  // ---------- Three sloping canvas awnings ----------
  const toldos = [[1.0, 4.62], [4.72, 7.72], [7.8, 13.95]];
  const zA = 0.05, yA = 2.78, yB = 4.38;
  for (const [a, b] of toldos) {
    inclinado(a, b, yA, zA, yB, ZF, 'liso', LONA);
    // underside
    cuad([a, yA - 0.03, zA + 0.02], [b, yA - 0.03, zA + 0.02], [b, yB - 0.04, ZF], [a, yB - 0.04, ZF], 'liso', 0x6f7d6d);
    // valance: pale strip above green strip
    caja(a, b, 2.7, 2.79, zA, zA + 0.03, 'liso', LONA);
    caja(a, b, 2.45, 2.7, zA, zA + 0.03, 'liso', LONA_V);
    // top roller and side arms
    caja(a, Math.min(b, G1), yB - 0.04, yB + 0.05, ZF - 0.08, ZF, 'metal', 0x3b4540);
    for (const x of [a + 0.02, b - 0.06]) {
      caja(x, x + 0.04, 2.7, 2.74, zA + 0.02, ZF, 'metal', 0x2a332e);
    }
    // canvas seams
    const n = Math.round((b - a) / 1.5);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      cuad([x - 0.01, yA + 0.012, zA], [x + 0.01, yA + 0.012, zA], [x + 0.01, yB + 0.012, ZF], [x - 0.01, yB + 0.012, ZF], 'liso', 0x96a391);
    }
  }
  const letra = {fondo: LONA_V, tinta: 0xe6eadf};
  aviso('frente', 3.4, 4.5, 2.48, 2.67, zA - 0.012, 'PASTA DIVINA', letra);
  aviso('frente', 8.1, 9.4, 2.48, 2.67, zA - 0.012, 'Ristorante - Bar', letra);
  aviso('frente', 12.7, 13.85, 2.48, 2.67, zA - 0.012, 'PREMIUM CAFFE', letra);

  // ---------- Back (inferred) ----------
  rejilla(1.0, 13.4, 4.9, 6.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26, {vidrio: 0x4b5a5c, marco: 0x3a3d3e, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0});
  rejilla(3.2, 13.4, 1.1, 2.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32.0, {vidrio: 0x4b5a5c, marco: 0x3a3d3e, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0});
  caja(1.3, 2.4, 0, 2.3, 31.98, 32.05, 'metal', 0x4a5350);

  // ---------- Roof details (inferred, kept below the parapet line) ----------
  for (const z of [8, 14, 20]) {
    caja(5.6, 8.6, 7.5, 7.75, z, z + 2, 'concreto', 0x8b8880);
    techo(5.75, 8.45, z + 0.15, z + 1.85, 7.77, 'vidrio', 0x6a7a7c);
  }
  caja(10.8, 12.2, 7.5, 8.2, 17, 18.2, 'metal', 0x9a9d9c);
  caja(2.0, 3.0, 7.5, 8.1, 21, 22, 'metal', 0x9a9d9c);
}
