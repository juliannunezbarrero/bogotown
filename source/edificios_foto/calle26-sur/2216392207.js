export const medidas = { ancho: 10.1, fondo: 16.2, alto: 13.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, B = 16.0;
  const BRICK = 0xbd8a6b, CREAM = 0xd8cfbd, DARK = 0x33292a, GATE = 0x4a3b36;
  const FRAME = 0x3a3230, GLASS = 0x7d8a90, PALE = 0xb4bab9, CONC = 0x9a9389;
  const Y1 = 2.65, YR = 11.0;

  // ---------- Main massing ----------
  caja(0, W, 0, Y1, 1.0, B, 'liso', 0x5a4a43);
  caja(0, W, Y1, YR, 0.12, B, 'ladrillo', 0xa9785c);
  // brick skin in front, leaving the right-hand cream strip slightly recessed
  caja(0, 7.65, Y1, YR, 0, 0.12, 'ladrillo', BRICK);
  caja(7.65, W, 10.85, YR, 0, 0.12, 'ladrillo', BRICK);
  // cream strip
  pano('frente', 7.65, W, Y1, 10.85, 0.11, 'liso', CREAM);
  caja(W - 0.1, W, Y1, 10.85, 0.02, 0.12, 'liso', CREAM);
  // slab edge above the ground floor
  caja(0, W, Y1 - 0.12, Y1, 0.02, 1.0, 'concreto', 0xb9ab98);
  // party wall ends beside the recessed ground floor
  caja(0, 0.18, 0, Y1 - 0.12, 0.05, 1.0, 'ladrillo', 0x8a4a3c);
  caja(W - 0.18, W, 0, Y1 - 0.12, 0.05, 1.0, 'liso', CREAM);

  // ---------- Diamond security grille ----------
  function rombos(a0, a1, y0, y1, z, color) {
    const s = 0.3, t = 0.014, w = a1 - a0, h = y1 - y0;
    for (let c = s; c < w + h - 0.02; c += s) {
      const u0 = Math.max(0, c - h), u1 = Math.min(w, c);
      if (u1 - u0 < 0.05) continue;
      const v0 = c - u0, v1 = c - u1;
      const lo = v => y0 + Math.max(0, v - t), hi = v => y0 + Math.min(h, v + t);
      cuad([a0 + u0, lo(v0), z], [a0 + u1, lo(v1), z], [a0 + u1, hi(v1), z], [a0 + u0, hi(v0), z], 'liso', color);
      cuad([a1 - u0, lo(v0), z], [a1 - u1, lo(v1), z], [a1 - u1, hi(v1), z], [a1 - u0, hi(v0), z], 'liso', color);
    }
  }

  // ---------- Main facade windows ----------
  const pisos = [[4.0, 5.4], [6.75, 8.15], [9.4, 10.75]];
  for (let i = 0; i < 3; i++) {
    const y0 = pisos[i][0], y1 = pisos[i][1];
    const top = i === 2;
    const marco = top ? 0x8d8a85 : FRAME;
    const v = i === 1 ? PALE : GLASS;
    const o = { vidrio: v, marco: marco, grosor: 0.06 };
    // cream panel joining the pair
    caja(3.87, 4.73, y0 - 0.03, y1 + 0.03, -0.025, 0.02, 'liso', CREAM);
    if (top) {
      ventana('frente', 1.6, 3.87, y0, y1, 0, { vidrio: v, marco: marco, grosor: 0.06, nx: 2 });
      ventana('frente', 4.73, 6.75, y0, y1, 0, { vidrio: v, marco: marco, grosor: 0.06, nx: 2 });
      ventana('frente', 7.72, 9.96, y0, y1, 0.11, { vidrio: v, marco: marco, grosor: 0.06, nx: 2 });
    } else {
      ventana('frente', 1.6, 2.08, y0, y1, 0, o);
      ventana('frente', 2.08, 3.87, y0, y1, 0, o);
      ventana('frente', 4.73, 6.25, y0, y1, 0, o);
      ventana('frente', 6.25, 6.75, y0, y1, 0, o);
      ventana('frente', 7.72, 9.5, y0, y1, 0.11, o);
      ventana('frente', 9.5, 9.96, y0, y1, 0.11, o);
    }
    if (i === 0) {
      rombos(2.15, 3.8, y0 + 0.07, y1 - 0.07, -0.035, 0xd5d3cb);
      rombos(4.8, 6.18, y0 + 0.07, y1 - 0.07, -0.035, 0xd5d3cb);
      rombos(7.79, 9.43, y0 + 0.07, y1 - 0.07, 0.075, 0xd5d3cb);
    }
    // thin sills
    caja(1.55, 3.87, y0 - 0.06, y0, -0.08, 0.02, 'concreto', 0xa58672);
    caja(4.73, 6.8, y0 - 0.06, y0, -0.08, 0.02, 'concreto', 0xa58672);
    caja(7.67, 10.0, y0 - 0.06, y0, 0.02, 0.13, 'concreto', 0xbfb5a3);
  }
  // small plate on the cream strip, too small to read in the photos
  caja(7.95, 8.75, 2.86, 3.08, 0.08, 0.12, 'liso', 0x77716a);

  // ---------- Ground floor: dark slatted garage gates ----------
  function porton(a0, a1, hojas) {
    const z = 0.8, yt = Y1 - 0.12;
    caja(a0, a1, 0, yt, z, 1.0, 'metal', DARK);
    caja(a0, a1, 0.04, 0.16, z - 0.07, z, 'metal', GATE);
    caja(a0, a1, yt - 0.14, yt, z - 0.07, z, 'metal', GATE);
    const n = Math.round((a1 - a0) / 0.17), d = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x = a0 + (i + 0.5) * d;
      caja(x - 0.045, x + 0.045, 0.1, yt - 0.06, z - 0.05, z, 'metal', GATE);
    }
    for (let j = 0; j <= hojas; j++) {
      const x = Math.min(a1 - 0.1, Math.max(a0, a0 + (a1 - a0) * j / hojas - 0.05));
      caja(x, x + 0.1, 0, yt, z - 0.09, z, 'metal', 0x3d302c);
    }
  }
  porton(0.18, 6.85, 4);
  porton(7.75, W - 0.18, 2);
  // pedestrian entrance, set deeper between the gates
  caja(6.85, 7.75, 0, Y1 - 0.12, 0.96, 1.0, 'liso', 0x211b1b);
  caja(6.95, 7.65, 0, 2.15, 0.91, 0.97, 'metal', 0x35292a);
  ventana('frente', 7.02, 7.58, 1.15, 2.05, 0.91, { vidrio: 0x3b4244, marco: 0x2a2222, grosor: 0.04, saliente: 0.03, nx: 2 });
  caja(7.5, 7.55, 0.95, 1.1, 0.86, 0.92, 'metal', 0xa8a49a);

  // ---------- Roof slab and parapets ----------
  techo(0, W, 0, B, YR + 0.01, 'concreto', 0x8c867d);
  caja(0, 6.6, YR, 11.35, 0, 0.18, 'ladrillo', BRICK);
  caja(6.6, W, YR, 11.85, 0, 0.18, 'ladrillo', BRICK);
  caja(0, 6.6, 11.35, 11.41, -0.04, 0.22, 'concreto', 0xa58672);
  caja(6.56, W, 11.85, 11.91, -0.04, 0.22, 'concreto', 0xa58672);
  caja(0, 0.16, YR, 11.41, 0.18, B, 'ladrillo', 0xa9785c);
  caja(W - 0.16, W, YR, 11.85, 0.18, B, 'ladrillo', 0xa9785c);
  caja(0.16, W - 0.16, YR, 11.8, B - 0.16, B, 'ladrillo', 0xa9785c);
  baranda('frente', 0.05, 6.55, 11.41, 0.1, { alto: 0.85, color: 0x37302f, cada: 0.16 });
  baranda('izq', 0.12, 3.2, 11.41, 0.08, { alto: 0.85, color: 0x37302f, cada: 0.2 });

  // ---------- Penthouse: rear volume behind the terrace ----------
  caja(0.16, W - 0.16, YR, 13.55, 3.2, 11.5, 'liso', 0xcbbda5);
  ventana('frente', 0.45, 1.75, 11.75, 13.25, 3.2, { vidrio: GLASS, marco: 0x5a4334, nx: 2 });
  ventana('frente', 2.0, 4.9, 11.1, 13.25, 3.2, { vidrio: 0x68747a, marco: 0x5a4334, nx: 4 });
  caja(0.02, W - 0.02, 13.55, 13.7, 2.7, 11.8, 'liso', 0x453b38);
  techo(0.1, W - 0.1, 2.8, 11.7, 13.71, 'concreto', 0x7d746c);
  caja(0.02, 5.3, 13.5, 13.6, 2.6, 2.72, 'metal', 0x2f2a2a);

  // ---------- Penthouse: dark glazed enclosure at front right ----------
  const GX = 5.3, GZ = 0.55, GR = W - 0.1;
  caja(GX, GR, YR, 13.72, GZ, 3.2, 'liso', 0x3a3636);
  ventana('frente', GX + 0.04, GR - 0.04, 11.95, 13.62, GZ, { vidrio: 0x424d55, marco: 0x282526, nx: 5, grosor: 0.08 });
  ventana('izq', GZ + 0.05, 3.15, 11.15, 13.62, GX, { vidrio: 0x46525a, marco: 0x282526, nx: 3, ny: 2 });
  ventana('der', GZ + 0.05, 3.15, 11.95, 13.62, GR, { vidrio: 0x424d55, marco: 0x282526, nx: 3 });
  caja(GX - 0.15, W, 13.72, 13.84, GZ - 0.2, 3.5, 'metal', 0x2c292a);
  techo(GX - 0.1, W - 0.05, GZ - 0.15, 3.45, 13.85, 'metal', 0x6d6c6b);

  // rooftop details
  caja(2.2, 3.4, 13.7, 13.92, 8.4, 9.6, 'concreto', CONC);
  caja(6.7, 7.9, 13.7, 13.82, 7.2, 8.6, 'metal', 0x777777);
  techo(6.78, 7.82, 7.28, 8.52, 13.83, 'vidrio', 0x8fa3aa);

  // ---------- Back facade (inferred) ----------
  for (let i = 0; i < 3; i++) {
    const y0 = pisos[i][0], y1 = pisos[i][1];
    caja(0, W, y0 - 1.3, y0 - 1.12, B - 0.02, B + 0.05, 'concreto', CONC);
    ventana('fondo', 0.9, 3.3, y0, y1, B, { vidrio: GLASS, marco: FRAME, nx: 3 });
    ventana('fondo', 4.4, 5.4, y0 + 0.5, y1, B, { vidrio: PALE, marco: FRAME });
    ventana('fondo', 6.7, 9.2, y0, y1, B, { vidrio: GLASS, marco: FRAME, nx: 3 });
  }
  ventana('fondo', 1.0, 3.2, 1.0, 2.2, B, { vidrio: GLASS, marco: FRAME, nx: 2 });
  caja(4.4, 5.4, 0, 2.15, B - 0.02, B + 0.05, 'metal', GATE);
  ventana('fondo', 6.8, 9.1, 1.0, 2.2, B, { vidrio: GLASS, marco: FRAME, nx: 2 });
  ventana('fondo', 1.2, 4.2, 11.9, 13.2, 11.5, { vidrio: GLASS, marco: FRAME, nx: 3 });
  ventana('fondo', 5.8, 8.8, 11.9, 13.2, 11.5, { vidrio: GLASS, marco: FRAME, nx: 3 });

  // Side facades are blank party walls: only the floor slab lines show
  for (let i = 0; i < 3; i++) {
    const y = 5.3 + i * 2.7;
    if (y < YR) {
      pano('izq', 0.15, B, y, y + 0.18, 0.002, 'concreto', CONC);
      pano('der', 0.15, B, y, y + 0.18, W - 0.002, 'concreto', CONC);
    }
  }
}
