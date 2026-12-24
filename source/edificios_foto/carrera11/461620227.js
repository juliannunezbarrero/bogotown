export const medidas = { ancho: 24.6, fondo: 74.6, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0xb4b8b8, JUNTA = 0x8b9091, REMATE = 0x969b9c, BASE = 0xcfcfc9;
  const VID = 0x39444a, VID2 = 0x55636a, MARCO = 0x2e3133, ALETA = 0xd4d6d3;
  const CREMA = 0xcbc5a8, CUBIERTA = 0x85857f;
  const R = 0.22; // recess of the window ribbons

  // One ribbon of windows on a recessed plane, with light vertical fins
  function cinta(cara, a0, a1, y0, y1, p, paso, aletas){
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const a = a0 + i * w;
      ventana(cara, a + 0.03, a + w - 0.03, y0 + 0.02, y1 - 0.02, p,
        {vidrio: (i * 7 + Math.round(y0)) % 5 === 0 ? VID2 : VID, marco: MARCO, grosor: 0.05, saliente: 0.04});
    }
    if (!aletas) return;
    for (let i = 0; i <= n; i++){
      const a = Math.min(a1 - 0.035, Math.max(a0 + 0.035, a0 + i * w));
      const b0 = a - 0.035, b1 = a + 0.035;
      if (cara === 'frente') caja(b0, b1, y0, y1, p - 0.14, p + 0.02, 'metal', ALETA);
      if (cara === 'fondo') caja(b0, b1, y0, y1, p - 0.02, p + 0.14, 'metal', ALETA);
      if (cara === 'izq') caja(p - 0.14, p + 0.02, y0, y1, b0, b1, 'metal', ALETA);
      if (cara === 'der') caja(p - 0.02, p + 0.14, y0, y1, b0, b1, 'metal', ALETA);
    }
  }

  // Vertical joints of the metal cladding
  function juntas(cara, a0, a1, y0, y1, p, paso){
    const n = Math.round((a1 - a0) / paso);
    const w = (a1 - a0) / n;
    for (let i = 1; i < n; i++){
      const a = a0 + i * w;
      pano(cara, a - 0.014, a + 0.014, y0, y1, p, 'liso', JUNTA);
    }
  }

  function parapeto(x0, x1, z0, z1, y0, y1, color){
    const t = 0.2;
    caja(x0, x1, y0, y1, z0, z0 + t, 'liso', color);
    caja(x0, x1, y0, y1, z1 - t, z1, 'liso', color);
    caja(x0, x0 + t, y0, y1, z0 + t, z1 - t, 'liso', color);
    caja(x1 - t, x1, y0, y1, z0 + t, z1 - t, 'liso', color);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y0 + 0.02, 'concreto', CUBIERTA);
  }

  // ---------- MAIN THREE-STOREY BLOCK ----------
  const X0 = 2.95, X1 = 24.5, Z0 = 0.3, Z1 = 24;
  const filas = [[2.5, 4.2], [6.0, 7.65], [9.4, 11.0]];
  const bandas = [[4.2, 6.0], [7.65, 9.4], [11.0, 12.2]];

  caja(X0, X1, 0, 2.5, Z0, Z1, 'concreto', BASE);
  for (const [y0, y1] of bandas) caja(X0, X1, y0, y1, Z0, Z1, 'liso', PANEL);
  parapeto(X0, X1, Z0, Z1, 12.2, 12.6, PANEL);

  for (const [y0, y1] of filas){
    caja(X0 + R, X1 - R, y0, y1, Z0 + R, Z1, 'liso', 0x3b3f41);
    cinta('frente', X0 + R, X1 - R, y0, y1, Z0 + R, 1.13, true);
    cinta('izq', Z0 + R, 14.3, y0, y1, X0 + R, 1.15, true);
    cinta('der', Z0 + R, 22.8, y0, y1, X1 - R, 1.15, true);
    // solid ends of the side ribbons
    caja(X0, X0 + 0.5, y0, y1, 14.3, Z1, 'liso', PANEL);
    caja(X1 - 0.5, X1, y0, y1, 22.8, Z1, 'liso', PANEL);
    // projecting sill
    caja(X0 - 0.03, X1 + 0.03, y0 - 0.07, y0, Z0 - 0.04, Z1 - 0.1, 'metal', REMATE);
    // dark lintel shadow line
    pano('frente', X0, X1, y1, y1 + 0.05, Z0 - 0.008, 'metal', 0x6d7274);
    pano('izq', Z0, 16, y1, y1 + 0.05, X0 - 0.008, 'metal', 0x6d7274);
    pano('der', Z0, Z1, y1, y1 + 0.05, X1 + 0.008, 'metal', 0x6d7274);
  }

  const alturas = [[4.26, 5.92], [7.71, 9.32], [11.06, 12.53]];
  for (const [y0, y1] of alturas){
    juntas('frente', X0, X1, y0, y1, Z0 - 0.012, 0.6);
    juntas('izq', Z0, 16, y0, y1, X0 - 0.012, 0.6);
    juntas('der', Z0, Z1, y0, y1, X1 + 0.012, 0.6);
  }

  // metal coping
  caja(X0 - 0.03, X1 + 0.03, 12.54, 12.62, Z0 - 0.04, Z0 + 0.22, 'metal', REMATE);
  caja(X0 - 0.03, X0 + 0.22, 12.54, 12.62, Z0 + 0.22, Z1 - 0.1, 'metal', REMATE);
  caja(X1 - 0.22, X1 + 0.03, 12.54, 12.62, Z0 + 0.22, Z1 - 0.1, 'metal', REMATE);

  // painted lettering along the base
  aviso('frente', 4.9, 24.3, 0.45, 2.35, Z0 - 0.02, 'RESISTENCIA', {fondo: 0xc6c8c6, tinta: 0x2b2e33});
  caja(X0, X1, 0, 0.3, Z0 - 0.05, Z0 + 0.05, 'concreto', 0x74756f);

  // air conditioner in the first ribbon
  caja(10.8, 11.55, 2.5, 3.08, Z0 - 0.12, Z0 + 0.25, 'metal', 0xd9dad5);
  pano('frente', 10.88, 11.3, 2.57, 3.01, Z0 - 0.13, 'metal', 0x6f7474);

  // downpipe and floodlights on the parapet
  caja(9.87, 9.95, 11.0, 12.6, Z0 - 0.09, Z0 + 0.02, 'metal', 0x2d3032);
  caja(6.2, 6.65, 12.2, 12.32, Z0 - 0.3, Z0 + 0.02, 'metal', 0x777c7d);
  caja(17.8, 18.25, 12.2, 12.32, Z0 - 0.3, Z0 + 0.02, 'metal', 0x777c7d);

  // left side ground floor: mural and entrance
  pano('izq', 1.2, 9.6, 0.35, 2.3, X0 - 0.015, 'liso', 0x5b86a8);
  ventana('izq', 11.2, 13.4, 0.05, 2.35, X0, {vidrio: VID, marco: 0x4a4f51, nx: 2, ny: 1});
  caja(X0 - 0.2, X0 + 0.1, 2.36, 2.46, 11.0, 13.6, 'concreto', BASE);

  // ---------- CREAM STAIR TOWER (left projection) ----------
  caja(0.6, 5.2, 0, 13.0, 16.25, 23.4, 'concreto', CREMA);
  caja(0.43, 5.35, 13.0, 13.3, 16.05, 23.55, 'concreto', 0xd8d3ba);
  for (const y of [3.2, 6.7, 10.2]){
    ventana('izq', 18.6, 21.0, y, y + 1.3, 0.6, {vidrio: VID, marco: MARCO, nx: 3});
  }
  ventana('frente', 1.1, 2.2, 0.05, 2.3, 16.25, {vidrio: VID, marco: 0x4a4f51});

  // ---------- REAR TWO-STOREY WINGS (inferred) ----------
  const traseros = [
    [2.95, 24, 37.8],
    [4.05, 37.8, 51.3],
    [3.25, 51.3, 73.75]
  ];
  for (let k = 0; k < traseros.length; k++){
    const [x0, z0, z1] = traseros[k];
    const ultimo = k === 2;
    caja(x0, X1, 0, 2.5, z0, z1, 'concreto', BASE);
    caja(x0, X1, 4.2, 6.0, z0, z1, 'liso', PANEL);
    caja(x0, X1, 7.65, 8.7, z0, z1, 'liso', PANEL);
    parapeto(x0, X1, z0, z1, 8.7, 9.1, PANEL);
    for (const [y0, y1] of [filas[0], filas[1]]){
      caja(x0 + R, X1 - R, y0, y1, z0, ultimo ? z1 - R : z1, 'liso', 0x3b3f41);
      const zi = ultimo ? 57.5 : z0 + 0.4;
      const zf = ultimo ? z1 - R : z1 - 0.4;
      cinta('izq', zi, zf, y0, y1, x0 + R, 1.9, false);
      cinta('der', z0 + 0.4, zf, y0, y1, X1 - R, 1.9, false);
      // solid piers between wings
      caja(X1 - 0.5, X1, y0, y1, z0, z0 + 0.4, 'liso', PANEL);
      if (!ultimo){
        caja(x0, x0 + 0.5, y0, y1, z0, z0 + 0.4, 'liso', PANEL);
        caja(x0, x0 + 0.5, y0, y1, z1 - 0.4, z1, 'liso', PANEL);
        caja(X1 - 0.5, X1, y0, y1, z1 - 0.4, z1, 'liso', PANEL);
      } else {
        cinta('fondo', x0 + R, X1 - R, y0, y1, z1 - R, 1.5, true);
      }
    }
  }
  // rear service door
  ventana('fondo', 12.6, 14.8, 0.05, 2.3, 73.75, {vidrio: VID, marco: 0x4a4f51, nx: 2});

  // second, lower stair projection at the left rear
  caja(0.35, 5.0, 0, 9.7, 51.4, 57.35, 'concreto', CREMA);
  caja(0.27, 5.1, 9.7, 9.95, 51.3, 57.42, 'concreto', 0xd8d3ba);
  for (const y of [3.0, 6.4]){
    ventana('izq', 53.2, 55.6, y, y + 1.3, 0.35, {vidrio: VID, marco: MARCO, nx: 3});
  }

  // back wall of the high block above the rear wing
  for (let i = 0; i < 9; i++){
    const a = 6.2 + i * 1.95;
    ventana('fondo', a, a + 1.75, 9.6, 10.9, Z1, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- ROOF EQUIPMENT ----------
  caja(15.5, 18.5, 12.2, 13.1, 16.5, 19.5, 'concreto', 0xb5b3a8);
  caja(9.0, 10.4, 12.2, 12.9, 13.0, 14.4, 'metal', 0xa3a8a8);
  caja(11.2, 12.6, 12.2, 12.9, 13.0, 14.4, 'metal', 0xa3a8a8);
  for (let i = 0; i < 4; i++){
    caja(12.5, 15.0, 8.7, 9.15, 28 + i * 11, 30 + i * 11, 'liso', 0xb5b3a8);
    techo(12.65, 14.85, 28.15 + i * 11, 29.85 + i * 11, 9.17, 'vidrio', VID2);
  }
}
