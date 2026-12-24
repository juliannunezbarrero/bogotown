export const medidas = { ancho: 95.6, fondo: 18.6, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb27f61, BRICK2 = 0xa97759, PANEL = 0x6c6656, FRAME = 0x2c2d2e;
  const FIN = 0x8d887b, DARK = 0x1d1e1f, ROOF = 0x77736c, PIPE = 0x8a4f3c, COPING = 0x8f6650;
  const GLASS = [0x8e9ba3, 0x76848c, 0xa3adb1, 0x69767d];
  const H = 15.7, TOP = 16.2;
  const X0 = 0.15, X1 = 95.45, STUB = 2.6;
  const W = (X1 - X0 - 2 * STUB) / 6;
  const mx = i => X0 + STUB + W * i;
  const sill = k => 1.5 + 2.5 * k;
  const head = k => sill(k) + 1.35;

  // ---------- volumes: staggered blocks, brick, flat roof with parapet ----------
  function bloque(x0, x1, z0, z1, col){
    caja(x0, x1, 0, H, z0, z1, 'ladrillo', col);
    techo(x0 + 0.25, x1 - 0.25, z0 + 0.25, z1 - 0.25, H + 0.02, 'concreto', ROOF);
    const t = 0.25;
    caja(x0, x1, H, TOP, z0, z0 + t, 'ladrillo', col);
    caja(x0, x1, H, TOP, z1 - t, z1, 'ladrillo', col);
    caja(x0, x0 + t, H, TOP, z0 + t, z1 - t, 'ladrillo', col);
    caja(x1 - t, x1, H, TOP, z0 + t, z1 - t, 'ladrillo', col);
    pano('frente', x0, x1, TOP - 0.07, TOP, z0 - 0.015, 'concreto', COPING);
  }
  const SZ0 = 4.0, SZ1 = 18.4;
  bloque(X0, mx(0), SZ0, SZ1, BRICK2);
  bloque(mx(0), mx(1), 0, 14, BRICK);
  bloque(mx(1), mx(3), 2.6, 15.6, BRICK);
  bloque(mx(3), mx(4), 4.8, 17.6, BRICK);
  bloque(mx(4), mx(6), 0, 14, BRICK);
  bloque(mx(6), X1, SZ0, SZ1, BRICK2);

  // ---------- slatted openings ----------
  function lamas(a0, a1, y0, y1, p, n){
    pano('frente', a0, a1, y0, y1, p - 0.02, 'vidrio', 0x3a4145);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, p - 0.17, p, 'concreto', FIN);
    const s = (a1 - a0 - 0.09) / (n - 1);
    for (let i = 0; i < n; i++) {
      const a = a0 + s * i;
      caja(a, a + 0.09, y0, y1 + 0.04, p - 0.16, p, 'concreto', FIN);
    }
  }
  function lamasPlanas(cara, a0, a1, y0, y1, p, n){
    const s = (cara === 'izq' || cara === 'frente') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'vidrio', 0x3a4145);
    const d = (a1 - a0 - 0.12) / (n - 1);
    for (let i = 0; i < n; i++) {
      pano(cara, a0 + d * i, a0 + d * i + 0.12, y0, y1, p + s * 0.04, 'concreto', FIN);
    }
  }

  // ---------- facade module ----------
  // tipoR: slats of the narrow bay on the left of its window; esp: mirrored
  function modulo(x0, p, tipoR, esp, cara, seed){
    const fr = cara === 'frente';
    const off = fr ? -0.02 : 0.02;
    const r = (u0, u1) => esp ? [x0 + W - u1, x0 + W - u0] : [x0 + u0, x0 + u1];
    const longA = r(1.0, 4.8);
    const cortaA = tipoR ? r(2.7, 4.8) : r(1.0, 3.1);
    const lamA = tipoR ? r(1.05, 2.35) : r(3.45, 4.75);
    const chica = r(7.0, 8.45);
    const longB = r(9.0, 14.2);
    const cortaB = r(9.0, 11.8);
    const lamB = r(12.3, 14.15);
    const vent = (q, k, nx, c) => ventana(cara, q[0], q[1], sill(k), head(k), p,
      { vidrio: GLASS[(seed + k + c) % 4], marco: FRAME, nx: nx, ny: 1 });

    for (let k = 0; k < 6; k += 2) {
      // lower floor of each pair: short windows, small window and slats
      vent(cortaA, k, fr ? 3 : 2, 0);
      vent(cortaB, k, fr ? 4 : 2, 1);
      vent(chica, k, fr ? 2 : 1, 2);
      if (fr) {
        lamas(lamA[0], lamA[1], sill(k), head(k) - 0.1, p, 5);
        lamas(lamB[0], lamB[1], sill(k), head(k) - 0.1, p, 7);
      } else {
        lamasPlanas(cara, lamA[0], lamA[1], sill(k), head(k) - 0.1, p, 4);
        lamasPlanas(cara, lamB[0], lamB[1], sill(k), head(k) - 0.1, p, 5);
      }
      // olive render panel between the paired windows
      pano(cara, cortaA[0], cortaA[1], head(k), sill(k + 1), p + off, 'concreto', PANEL);
      pano(cara, cortaB[0], cortaB[1], head(k), sill(k + 1), p + off, 'concreto', PANEL);
      // upper floor of each pair: long windows
      vent(longA, k + 1, fr ? 5 : 3, 1);
      vent(longB, k + 1, fr ? 6 : 3, 3);
    }
    // dark ventilation slot at the foot of the wall
    const b1 = r(1.0, 5.6), b2 = r(8.6, 14.0);
    pano(cara, b1[0], b1[1], 0.05, 0.25, p + off, 'liso', DARK);
    pano(cara, b2[0], b2[1], 0.05, 0.25, p + off, 'liso', DARK);
    if (fr) {
      const v = r(5.5, 6.5);
      caja(v[0], v[1], 0, 0.65, p - 0.12, p, 'metal', DARK);
      const d = r(14.5, 14.57);
      caja(d[0], d[1], 0, H, p - 0.08, p, 'metal', PIPE);
    }
  }

  const planta = [
    { z0: 0,   z1: 14,   R: false, e: false },
    { z0: 2.6, z1: 15.6, R: true,  e: false },
    { z0: 2.6, z1: 15.6, R: true,  e: false },
    { z0: 4.8, z1: 17.6, R: true,  e: false },
    { z0: 0,   z1: 14,   R: true,  e: false },
    { z0: 0,   z1: 14,   R: false, e: true }
  ];
  for (let i = 0; i < 6; i++) {
    const m = planta[i];
    modulo(mx(i), m.z0, m.R, m.e, 'frente', i);
    modulo(mx(i), m.z1, m.R, m.e, 'fondo', i + 2);
    // inferred entrances from the inner courtyard
    const d0 = m.e ? mx(i) + W - 6.6 : mx(i) + 5.2;
    ventana('fondo', d0, d0 + 1.4, 0.05, 2.25, m.z1, { vidrio: 0x59666c, marco: FRAME, nx: 2, ny: 1 });
    caja(d0 - 0.2, d0 + 1.6, 2.4, 2.55, m.z1, m.z1 + 0.8, 'concreto', PANEL);
  }

  // ---------- recessed end volumes: narrow windows on floors 1, 3 and 5 ----------
  for (let k = 0; k < 6; k += 2) {
    const o = { vidrio: GLASS[k % 4], marco: FRAME, nx: 2, ny: 1 };
    ventana('frente', X0 + 1.45, X0 + 2.05, sill(k), head(k) - 0.1, SZ0, o);
    ventana('frente', mx(6) + 0.55, mx(6) + 1.15, sill(k), head(k) - 0.1, SZ0, o);
    // side walls of the projecting front volumes
    ventana('der', 1.9, 3.4, sill(k), head(k), mx(6), o);
    ventana('izq', 1.9, 3.4, sill(k), head(k), mx(0), o);
  }

  // ---------- outer side facades ----------
  const lados = [['izq', X0, -1], ['der', X1, 1]];
  for (let s = 0; s < 2; s++) {
    const cara = lados[s][0], p = lados[s][1], q = p + lados[s][2] * 0.02;
    for (let k = 0; k < 6; k += 2) {
      ventana(cara, 7.6, 9.7, sill(k), head(k), p, { vidrio: GLASS[(k + s) % 4], marco: FRAME, nx: 3, ny: 1 });
      lamasPlanas(cara, 10.1, 11.4, sill(k), head(k) - 0.1, p, 5);
      pano(cara, 7.6, 9.7, head(k), sill(k + 1), q, 'concreto', PANEL);
      ventana(cara, 7.6, 11.4, sill(k + 1), head(k + 1), p, { vidrio: GLASS[(k + s + 1) % 4], marco: FRAME, nx: 5, ny: 1 });
      ventana(cara, 14.4, 15.8, sill(k), head(k), p, { vidrio: GLASS[(k + s + 2) % 4], marco: FRAME, nx: 2, ny: 1 });
    }
    pano(cara, 6.5, 16.5, 0.05, 0.25, q, 'liso', DARK);
  }

  // ---------- narrow windows in the walls where the blocks step ----------
  for (let k = 2; k < 6; k += 2) {
    const o = { vidrio: 0x66747b, marco: FRAME, nx: 1, ny: 1 };
    ventana('der', 1.6, 2.2, sill(k), head(k) - 0.1, mx(1), o);
    ventana('izq', 3.5, 4.2, sill(k), head(k) - 0.1, mx(4), o);
  }

  // ---------- low roof vents, hidden behind the parapet ----------
  for (let i = 0; i < 6; i++) {
    const zc = (planta[i].z0 + planta[i].z1) / 2;
    caja(mx(i) + 6.6, mx(i) + 8.0, H, TOP - 0.05, zc - 0.7, zc + 0.7, 'concreto', 0x8b867c);
  }
}
