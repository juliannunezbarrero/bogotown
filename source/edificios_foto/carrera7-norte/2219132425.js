export const medidas = { ancho: 34, fondo: 29, alto: 27 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb0714f, L2 = 0xa2643f, L3 = 0xbd8160, OSC = 0x8a5238;
  const VERDE = 0x4f6655, TERR = 0xa8765a, VID = 0x34424c, MAR = 0x3a302b, PLANTA = 0x4d6b35;
  const ZB = 28.9;

  // window with brick sill and lintel
  function vent(a0, a1, y0, y1, z, nx) {
    ventana('frente', a0, a1, y0, y1, z, {vidrio: VID, marco: MAR, nx: nx, ny: 1});
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.22, y0 - 0.06, z - 0.15, z + 0.05, 'ladrillo', OSC);
  }

  // chimney with the open slot at its top
  function chimenea(x0, x1, z0, z1, y0, y1, col) {
    const w = (x1 - x0) * 0.27;
    caja(x0, x1, y0, y1 - 1.3, z0, z1, 'ladrillo', col);
    caja(x0, x0 + w, y1 - 1.3, y1 - 0.35, z0, z1, 'ladrillo', col);
    caja(x1 - w, x1, y1 - 1.3, y1 - 0.35, z0, z1, 'ladrillo', col);
    caja(x0, x1, y1 - 0.35, y1, z0, z1, 'ladrillo', col);
    pano('frente', x0 + w, x1 - w, y1 - 1.3, y1 - 0.35, (z0 + z1) / 2, 'liso', 0x3b2a22);
    pano('fondo', x0 + w, x1 - w, y1 - 1.3, y1 - 0.35, (z0 + z1) / 2, 'liso', 0x3b2a22);
  }

  // sloping green roof with closed sides and back
  function techoVerde(x0, x1, z0, z1, y0, y1) {
    inclinado(x0, x1, y0 + 0.12, z0, y1, z1, 'metal', VERDE);
    pano('frente', x0, x1, y0, y0 + 0.12, z0, 'metal', 0x3d5044);
    const ym = (y0 + 0.12 + y1) / 2, zm = (z0 + z1) / 2;
    [x0, x1].forEach(x => cuad([x, y0, z0], [x, y0, z1], [x, y1, z1], [x, ym, zm], 'ladrillo', L));
    pano('fondo', x0, x1, y0, y1, z1, 'ladrillo', L);
    const n = Math.round((x1 - x0) / 0.9);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      inclinado(x - 0.04, x + 0.04, y0 + 0.16, z0, y1 + 0.04, z1, 'metal', 0x3f5547);
    }
  }

  // terraced tier: volume, brick fins, windows, parapet
  function nivel(x0, x1, z0, y0, y1, zSig, col, o) {
    caja(x0, x1, y0, y1, z0, ZB, 'ladrillo', col);
    const pisos = Math.round((y1 - y0) / 3), n = o.n || 3, b = (x1 - x0) / n;
    for (let i = 0; i <= n; i++) {
      const c = Math.min(Math.max(x0 + b * i, x0 + 0.2), x1 - 0.2);
      caja(c - 0.2, c + 0.2, y0, y1 + (i % 2 ? 1.25 : 0.9), z0 - 0.3, z0 + 0.3, 'ladrillo', i % 2 ? L3 : col);
    }
    for (let p = 0; p < pisos; p++) {
      const y = y0 + p * 3;
      if (p > 0) caja(x0, x1, y - 0.15, y + 0.12, z0 - 0.12, z0 + 0.05, 'ladrillo', OSC);
      for (let i = 0; i < n; i++) {
        if (o.puerta === i && y === 0) continue;
        const a = x0 + b * i, t = (i + p + (o.s || 0)) % 3;
        if (t === 0) vent(a + 0.45, a + b - 0.45, y + 0.35, y + 2.5, z0, 3);
        else if (t === 1) vent(a + 0.8, a + b - 0.8, y + 0.9, y + 2.5, z0, 2);
        else {
          vent(a + 0.45, a + b * 0.62, y + 0.35, y + 2.5, z0, 2);
          vent(a + b * 0.74, a + b - 0.4, y + 1.2, y + 2.5, z0, 1);
        }
      }
      if (o.izq || o.der) {
        const cara = o.izq ? 'izq' : 'der', px = o.izq ? x0 : x1;
        for (let z = z0 + 1.6, k = 0; z < 26.5; z += 4.4, k++) {
          const w = (k + p) % 2 ? 1.1 : 2;
          ventana(cara, z, z + w, y + 0.9, y + 2.4, px, {vidrio: VID, marco: MAR, nx: w > 1.5 ? 2 : 1});
        }
      }
      for (let i = 0; i < n; i++) {
        const a = x0 + b * i;
        ventana('fondo', a + 0.8, a + b - 0.8, y + 0.9, y + 2.4, ZB, {vidrio: VID, marco: MAR, nx: 2});
      }
    }
    // terrace
    techo(x0, x1, z0, zSig, y1 + 0.02, 'ladrillo', TERR);
    caja(x0, x1, y1, y1 + 0.6, z0, z0 + 0.25, 'ladrillo', col);
    baranda('frente', x0 + 0.4, x1 - 0.4, y1 + 0.6, z0 + 0.12, {alto: 0.4, color: 0x4a3d36, cada: 0.6});
    caja(x0, x0 + 0.25, y1, y1 + 0.8, z0 + 0.25, zSig, 'ladrillo', col);
    caja(x1 - 0.25, x1, y1, y1 + 0.8, z0 + 0.25, zSig, 'ladrillo', col);
    caja(x0 + b + 0.3, x0 + 2 * b - 0.3, y1, y1 + 0.85, z0 + 0.25, z0 + 0.7, 'liso', PLANTA);
  }

  // LEFT WING
  nivel(0.1, 10.9, 0.3, 0, 6, 4.5, L, {izq: true, s: 0});
  nivel(0.1, 10.9, 4.5, 6, 9, 8.5, L3, {izq: true, s: 1});
  nivel(0.1, 10.9, 8.5, 9, 12, 11, L, {izq: true, s: 2});
  caja(0.1, 10.9, 12, 14, 11, ZB, 'ladrillo', L);
  rejilla(0.3, 10.7, 12.3, 13.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 11, {vidrio: VID, marco: MAR, nx: 2});
  }, {margenX: 0.2, margenY: 0.05});
  techoVerde(0.1, 10.9, 10.8, 15.5, 14, 16.2);
  caja(0.1, 10.9, 14, 16.2, 15.5, ZB, 'ladrillo', L2);
  techo(0.1, 10.9, 15.5, ZB, 16.22, 'ladrillo', TERR);

  // RECESSED CENTRE
  nivel(10.9, 23.1, 5.3, 0, 9, 9, L2, {puerta: 1, s: 1});
  nivel(10.9, 23.1, 9, 9, 12, 12.5, L, {s: 0});
  nivel(10.9, 23.1, 12.5, 12, 15, 16, L3, {s: 2});
  nivel(10.9, 23.1, 16, 15, 18, 19.5, L, {s: 1});
  // entrance
  ventana('frente', 15.6, 18.4, 0.05, 2.5, 5.3, {vidrio: 0x26323a, marco: 0x2b2522, nx: 4, grosor: 0.1});
  caja(15.2, 18.8, 2.55, 2.8, 5.02, 5.4, 'concreto', 0xb5aa9a);

  // RIGHT WING
  nivel(23.1, 33.9, 0.3, 0, 9, 3.8, L3, {der: true, s: 2});
  nivel(23.1, 33.9, 3.8, 9, 12, 7.8, L, {der: true, s: 0});
  nivel(23.1, 33.9, 7.8, 12, 15, 12, L2, {der: true, s: 1});
  nivel(23.1, 33.9, 12, 15, 18, 18, L3, {der: true, s: 2});

  // wing flanks overlooking the front court
  for (let p = 0; p < 3; p++) {
    const y = p * 3;
    if (p < 2) ventana('der', 1.6, 3.6, y + 0.9, y + 2.4, 10.9, {vidrio: VID, marco: MAR, nx: 2});
    ventana('izq', 1.6, 3.4, y + 0.9, y + 2.4, 23.1, {vidrio: VID, marco: MAR, nx: 2});
  }

  // small green roof between the upper terraces
  caja(12, 17, 15, 16.9, 13.9, 16, 'ladrillo', L);
  ventana('frente', 12.4, 16.6, 15.4, 16.7, 13.9, {vidrio: VID, marco: MAR, nx: 4});
  techoVerde(11.9, 17.1, 13.7, 16.1, 16.9, 18.3);

  // UPPER TOWER AT THE BACK, stepping down to the right
  function torre(x0, x1, z0, y0, y1, col, n, pisos, yv) {
    caja(x0, x1, y0, y1, z0, ZB, 'ladrillo', col);
    const b = (x1 - x0) / n;
    for (let p = 0; p < pisos; p++) {
      const y = yv + p * 3;
      for (let i = 0; i < n; i++) {
        const a = x0 + b * i, ancha = (i + p) % 2 === 0;
        const m = ancha ? 0.35 : 0.75;
        vent(a + m, a + b - m, y + (ancha ? 0.5 : 0.9), y + 2.3, z0, ancha ? 2 : 1);
        ventana('fondo', a + 0.6, a + b - 0.6, y + 0.8, y + 2.3, ZB, {vidrio: VID, marco: MAR, nx: 2});
      }
      caja(x0, x1, y + 2.55, y + 2.75, z0 - 0.12, z0 + 0.05, 'ladrillo', OSC);
    }
    techo(x0, x1, z0, ZB, y1 + 0.02, 'concreto', 0x9a8778);
    caja(x0, x1, y1, y1 + 0.5, z0, z0 + 0.25, 'ladrillo', col);
    caja(x0, x1, y1, y1 + 0.5, ZB - 0.25, ZB, 'ladrillo', col);
    caja(x0, x0 + 0.25, y1, y1 + 0.5, z0 + 0.25, ZB - 0.25, 'ladrillo', col);
    caja(x1 - 0.25, x1, y1, y1 + 0.5, z0 + 0.25, ZB - 0.25, 'ladrillo', col);
  }
  torre(5.5, 12.5, 19.5, 16, 25.4, L3, 3, 3, 16.3);
  torre(12.5, 18.5, 20.3, 17.9, 24.5, L, 3, 2, 18.3);
  torre(18.5, 23.4, 21.2, 17.9, 23.4, L2, 2, 1, 18.9);
  torre(25, 31.5, 18.5, 17.9, 22.8, L3, 3, 1, 18.6);
  for (let p = 0; p < 3; p++) {
    ventana('izq', 21.3, 22.7, 17.1 + p * 3, 18.6 + p * 3, 5.5, {vidrio: VID, marco: MAR});
    ventana('izq', 25, 27, 17.1 + p * 3, 18.6 + p * 3, 5.5, {vidrio: VID, marco: MAR, nx: 2});
  }
  ventana('der', 21, 23, 19.4, 21, 31.5, {vidrio: VID, marco: MAR, nx: 2});
  ventana('der', 25, 26.2, 19.4, 21, 31.5, {vidrio: VID, marco: MAR});

  // vertical brick piers and chimneys that break the skyline
  chimenea(0.4, 1.6, 9.2, 10.4, 12, 16.6, L3);
  chimenea(9.3, 10.6, 9.2, 10.5, 12, 17, L);
  chimenea(3.4, 4.6, 16.4, 17.8, 16.1, 19, L2);
  chimenea(11.2, 12.3, 10, 11.3, 12, 15.4, L);
  chimenea(18.4, 19.7, 13.6, 15, 15, 19.6, L3);
  chimenea(21.6, 22.9, 17, 18.4, 18, 21.4, L);
  chimenea(23.5, 24.7, 9, 10.4, 15, 19.8, L3);
  chimenea(29.2, 30.4, 5, 6.3, 12, 16.2, L);
  chimenea(32.2, 33.5, 13.5, 15, 18, 22.4, L2);
  chimenea(31.9, 33.3, 19.5, 21, 18, 24, L);
  chimenea(7, 8.3, 23, 24.4, 25.4, 27, L);
  chimenea(16.4, 17.7, 23, 24.4, 24.5, 26.6, L3);
  chimenea(21.4, 22.6, 24, 25.3, 23.4, 25.5, L);
}
