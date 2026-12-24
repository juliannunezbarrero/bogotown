export const medidas = { ancho: 25.9, fondo: 8.0, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3df, PIEDRA = 0x9c9184, PIEDRA2 = 0x938879, PIEDRA3 = 0xa69b8d;
  const REMATE = 0x5f5b56, VIDRIO = 0x55687a, MARCO = 0xc9cbca, REJA = 0xb4b2ac, OSCURO = 0x2b2e32;
  const SOF = 3.35, HA = 8.0, HB = 7.55, HN = 7.3;

  // ---------- main white body ----------
  caja(1.4, 25.5, 0, 6.9, 0.45, 7.95, 'liso', BLANCO);
  techo(1.4, 25.5, 0.45, 7.95, 6.92, 'concreto', 0x85827c);
  // parapets
  caja(1.4, 25.5, 6.9, HN, 0.45, 0.65, 'liso', BLANCO);
  caja(1.4, 25.5, 6.9, HN, 7.75, 7.95, 'liso', BLANCO);
  caja(25.3, 25.5, 6.9, HN, 0.65, 7.75, 'liso', BLANCO);
  caja(1.4, 1.6, 6.9, HN, 0.65, 7.75, 'liso', BLANCO);
  caja(1.4, 25.5, HN, HN + 0.08, 7.72, 7.97, 'concreto', REMATE);
  caja(25.27, 25.52, HN, HN + 0.08, 0.45, 7.72, 'concreto', REMATE);

  // ---------- stone cladding: slabs with subtle tone changes ----------
  function sillares(cara, a0, a1, y0, y1, p) {
    const nx = Math.max(1, Math.round((a1 - a0) / 1.05));
    const ny = Math.max(1, Math.round((y1 - y0) / 0.52));
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny, g = 0.012;
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        const k = (i * 7 + j * 5 + i * j * 3) % 6;
        const c = k === 0 ? PIEDRA3 : (k === 3 ? PIEDRA2 : PIEDRA);
        pano(cara, a0 + i * w + g, a0 + (i + 1) * w - g, y0 + j * h + g, y0 + (j + 1) * h - g, p - 0.012, 'concreto', c);
      }
    }
  }
  const JUNTA = 0x7d7469;

  // ---------- corner stone volume with chamfered corner ----------
  const xa = 0.95, xb = 9.0, zc = 1.0, xc = 1.95, zf = 0.03, zb = 3.5;
  caja(xc, xb, SOF, HA, zf, zb, 'concreto', JUNTA);
  caja(xa, xc, SOF, HA, zc, zb, 'concreto', JUNTA);
  cuad([xa, SOF, zc], [xc, SOF, zf], [xc, HA, zf], [xa, HA, zc], 'concreto', PIEDRA);
  // soffit and top of the chamfer
  const mx = (xa + xc) / 2;
  cuad([xa, SOF, zc], [xc, SOF, zf], [xc, SOF, zc], [mx, SOF, zc], 'concreto', PIEDRA2);
  cuad([xa, HA, zc], [xc, HA, zf], [xc, HA, zc], [mx, HA, zc], 'concreto', REMATE);
  // horizontal joints on the chamfer
  for (let j = 1; j < 9; j++) {
    const y = SOF + j * (HA - SOF) / 9;
    cuad([xa - 0.008, y - 0.012, zc - 0.008], [xc - 0.008, y - 0.012, zf - 0.008],
         [xc - 0.008, y + 0.012, zf - 0.008], [xa - 0.008, y + 0.012, zc - 0.008], 'concreto', JUNTA);
  }
  sillares('frente', xc, xb, SOF, HA, zf);
  sillares('izq', zc, zb, SOF, HA, xa);
  // coping
  caja(xc, xb + 0.04, HA, HA + 0.1, zf - 0.06, zf + 0.2, 'concreto', REMATE);
  caja(xa - 0.05, xa + 0.2, HA, HA + 0.1, zc, zb + 0.04, 'concreto', REMATE);
  cuad([xa - 0.05, HA, zc], [xc, HA, zf - 0.06], [xc, HA + 0.1, zf - 0.06], [xa - 0.05, HA + 0.1, zc], 'concreto', REMATE);
  cuad([xa - 0.05, HA + 0.1, zc], [xc, HA + 0.1, zf - 0.06], [xc, HA + 0.1, zf + 0.2], [xa + 0.2, HA + 0.1, zc], 'concreto', REMATE);

  // ---------- rear stone volume on the left side ----------
  const xr = 0.16;
  caja(xr, 3.4, SOF - 0.1, HB, 4.35, 7.95, 'concreto', JUNTA);
  sillares('izq', 4.35, 7.95, SOF - 0.1, HB, xr);
  sillares('frente', xr, 1.4, SOF - 0.1, HB, 4.35);
  caja(xr - 0.05, xr + 0.2, HB, HB + 0.1, 4.3, 7.97, 'concreto', REMATE);
  caja(xr + 0.2, 3.4, HB, HB + 0.1, 4.3, 4.55, 'concreto', REMATE);
  // white recess between both volumes
  caja(1.36, 1.62, HN, HN + 0.08, 3.5, 4.35, 'concreto', REMATE);

  // ---------- remaining stone volumes on the long facade ----------
  const vols = [[10.1, 17.2, HB], [18.3, 25.45, HA]];
  for (const [a, b, h] of vols) {
    caja(a, b, SOF, h, zf, 3.5, 'concreto', JUNTA);
    sillares('frente', a, b, SOF, h, zf);
    caja(a - 0.04, b + 0.03, h, h + 0.1, zf - 0.06, zf + 0.2, 'concreto', REMATE);
    caja(a - 0.04, a + 0.2, h, h + 0.1, zf + 0.2, 3.52, 'concreto', REMATE);
    caja(b - 0.2, b + 0.03, h, h + 0.1, zf + 0.2, 3.52, 'concreto', REMATE);
  }
  // coping over the white recesses
  caja(9.0, 10.1, HN, HN + 0.08, 0.41, 0.68, 'concreto', REMATE);
  caja(17.2, 18.3, HN, HN + 0.08, 0.41, 0.68, 'concreto', REMATE);

  // ---------- upper windows ----------
  const opV = { vidrio: VIDRIO, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 3 };
  ventana('izq', 1.2, 3.1, 4.25, 6.2, xa - 0.02, opV);
  ventana('izq', 5.3, 7.2, 4.1, 5.95, xr - 0.02, opV);
  const altas = [[4.7, 6.8], [12.6, 14.7], [20.8, 22.9]];
  for (const [a, b] of altas) {
    ventana('frente', a, b, 4.25, 6.2, zf - 0.02, opV);
    caja(a - 0.08, b + 0.08, 4.15, 4.24, zf - 0.09, zf + 0.02, 'concreto', PIEDRA3);
  }
  caja(xa - 0.09, xa + 0.02, 4.15, 4.24, 1.12, 3.18, 'concreto', PIEDRA3);
  caja(xr - 0.09, xr + 0.02, 4.0, 4.09, 5.22, 7.28, 'concreto', PIEDRA3);

  // ---------- Bancolombia sign on the short facade ----------
  caja(xa - 0.12, xa + 0.02, 3.38, 4.05, 1.05, 3.5, 'metal', 0x4b4c50);
  aviso('izq', 1.08, 3.47, 3.41, 4.02, xa - 0.135, 'Bancolombia', { fondo: 0x4b4c50, tinta: 0xf2f2f0 });

  // ---------- barred ground floor openings ----------
  function reja(cara, a0, a1, y0, y1, p) {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: OSCURO, marco: REJA, grosor: 0.06, saliente: 0.07 });
    const n = Math.max(3, Math.round((y1 - y0) / 0.22));
    for (let i = 1; i < n; i++) {
      const y = y0 + i * (y1 - y0) / n;
      if (cara === 'izq') caja(p - 0.06, p + 0.01, y - 0.025, y + 0.025, a0 + 0.04, a1 - 0.04, 'metal', REJA);
      else caja(a0 + 0.04, a1 - 0.04, y - 0.025, y + 0.025, p - 0.06, p + 0.01, 'metal', REJA);
    }
    for (let i = 1; i < 3; i++) {
      const c = a0 + i * (a1 - a0) / 3;
      if (cara === 'izq') caja(p - 0.08, p + 0.01, y0, y1, c - 0.02, c + 0.02, 'metal', REJA);
      else caja(c - 0.02, c + 0.02, y0, y1, p - 0.08, p + 0.01, 'metal', REJA);
    }
  }
  const xg = 1.4, zg = 0.45;
  reja('izq', 0.75, 2.35, 0.2, 2.8, xg);
  reja('izq', 2.75, 4.25, 0.2, 2.8, xg);
  reja('izq', 4.65, 6.1, 0.2, 2.8, xg);
  // dark entrance at the far end
  pano('izq', 6.45, 7.7, 0.05, 2.8, xg - 0.02, 'metal', 0x34363a);
  ventana('izq', 6.5, 7.65, 0.1, 2.75, xg - 0.02, { vidrio: OSCURO, marco: 0x55575a, nx: 2 });

  // long facade: small barred window near the corner, then openings
  reja('frente', 2.1, 3.2, 1.2, 2.15, zg);
  reja('frente', 10.9, 13.0, 0.2, 2.8, zg);
  reja('frente', 14.2, 16.3, 0.2, 2.8, zg);
  reja('frente', 19.2, 21.3, 0.2, 2.8, zg);
  reja('frente', 7.0, 8.1, 1.2, 2.15, zg);
  ventana('frente', 22.8, 24.0, 0.05, 2.7, zg, { vidrio: OSCURO, marco: 0x55575a, nx: 2 });

  // small equipment box below the corner overhang
  caja(1.62, 2.0, 2.85, 3.2, 0.3, 0.47, 'metal', 0x6a6a68);

  // grey base strips between openings
  const zocF = [[1.4, 10.85], [13.05, 14.15], [16.35, 19.15], [21.35, 22.75], [24.05, 25.5]];
  for (const [a, b] of zocF) caja(a, b, 0, 0.18, zg - 0.03, zg + 0.02, 'concreto', 0x9b9993);
  caja(xg - 0.03, xg + 0.02, 0, 0.18, 0.45, 6.4, 'concreto', 0x9b9993);

  // ---------- back: plain rendered wall with modest windows ----------
  for (let i = 0; i < 5; i++) {
    const a = 4.2 + i * 4.4;
    ventana('fondo', a, a + 1.4, 4.4, 5.7, 7.95, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }
  pano('fondo', 1.4, 25.5, 0, 0.3, 7.965, 'concreto', 0x9b9993);

  // ---------- roof equipment ----------
  caja(14.0, 15.6, 6.9, 7.7, 5.0, 6.2, 'metal', 0xa9aaa8);
  caja(21.0, 22.0, 6.9, 7.6, 5.2, 6.2, 'metal', 0xa9aaa8);
}
