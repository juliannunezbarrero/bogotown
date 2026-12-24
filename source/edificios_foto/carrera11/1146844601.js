export const medidas = { ancho: 26.3, fondo: 25.9, alto: 56.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xaaa394, CON2 = 0xb7b0a1, LAD = 0xa8674a, MARCO = 0x2c2f31;
  const NF = 18, H = 2.7, F0 = 5.2, B = 4.2, ROOF = 53.8, TOP = 54.3;
  const VID = [0x8f9ca4, 0xa9b3b8, 0x7d8b94, 0xb9bfc0, 0x98a5ac];
  const piso = i => F0 + i * H;
  const tono = (i, j) => VID[(i * 7 + j * 3 + ((i * j) % 4)) % 5];

  // underside of a raised volume (visible from the street)
  const cielo = (x0, x1, z0, z1, y) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', 0x8f897d);

  // brick body with concrete floor bands
  function cuerpo(x0, x1, z0, z1, ex, ez) {
    caja(x0, x1, B, ROOF, z0, z1, 'ladrillo', LAD);
    cielo(x0 - ex, x1 + ex, z0 - ez, z1 + ez, B);
    for (let i = 0; i < NF; i++) {
      caja(x0 - ex, x1 + ex, i === 0 ? B : piso(i) - 0.4, piso(i), z0 - ez, z1 + ez, 'concreto', CON2);
    }
    techo(x0, x1, z0, z1, ROOF + 0.02, 'concreto', 0x85817a);
  }

  // side elevation: 4 bays (brick, brick, brick with slit window, window)
  function lateral(cara, p, z0, z1, ventanaAlFondo) {
    const s = cara === 'der' ? 1 : -1;
    const w = (z1 - z0) / 4;
    for (let k = 1; k < 4; k++) {
      const z = z0 + k * w;
      caja(s > 0 ? p - 0.05 : p - 0.18, s > 0 ? p + 0.18 : p + 0.05, B, TOP, z - 0.08, z + 0.08, 'concreto', CON);
    }
    const kv = ventanaAlFondo ? 3 : 0;
    const ks = ventanaAlFondo ? 2 : 1;
    const a0 = z0 + kv * w + 0.12, a1 = z0 + (kv + 1) * w - 0.12;
    const c = ventanaAlFondo ? z0 + (ks + 1) * w - 0.5 : z0 + ks * w + 0.5;
    for (let i = 0; i < NF; i++) {
      const y = piso(i);
      ventana(cara, a0, a1, y + 0.45, y + 2.28, p, { vidrio: tono(i, kv + 2), marco: MARCO, nx: 2 });
      pano(cara, c - 0.36, c + 0.36, y + 1.6, y + 2.1, p + s * 0.02, 'metal', MARCO);
      pano(cara, c - 0.29, c + 0.29, y + 1.67, y + 2.03, p + s * 0.035, 'vidrio', 0x59646a);
    }
  }

  // tower slab. principal = long glazed face towards the street
  function torre(X0, X1, Z0, Z1, principal) {
    const x0 = X0 + 0.3, x1 = X1 - 0.3, z0 = Z0 + 0.3, z1 = Z1 - 0.3;
    cuerpo(x0, x1, z0, z1, 0.08, 0.08);

    // parapet
    caja(x0 - 0.1, x1 + 0.1, 53.4, TOP, z0 - 0.1, z0 + 0.12, 'concreto', CON2);
    caja(x0 - 0.1, x1 + 0.1, 53.4, TOP, z1 - 0.12, z1 + 0.1, 'concreto', CON2);
    caja(x0 - 0.1, x0 + 0.12, 53.4, TOP, z0 + 0.12, z1 - 0.12, 'concreto', CON2);
    caja(x1 - 0.12, x1 + 0.1, 53.4, TOP, z0 + 0.12, z1 - 0.12, 'concreto', CON2);

    // notched corner columns, running from the ground to the top
    for (const ix of [0, 1]) for (const iz of [0, 1]) {
      const xa = ix ? X1 - 0.75 : X0, xb = ix ? X1 : X0 + 0.75;
      const za = iz ? Z1 - 0.8 : Z0, zb = iz ? Z1 : Z0 + 0.8;
      caja(ix ? xa : xa + 0.2, ix ? xb - 0.2 : xb, 0, TOP + 0.03, za, zb, 'concreto', CON);
      caja(xa, xb, 0, TOP + 0.01, iz ? za + 0.01 : za + 0.22, iz ? zb - 0.22 : zb - 0.01, 'concreto', CON2);
    }

    // long face: W B B W | W W W W | W B B W
    const cara = principal ? 'frente' : 'fondo';
    const p = principal ? z0 : z1;
    const s = principal ? -1 : 1;
    const b0 = X0 + 0.75, b1 = X1 - 0.75, w = (b1 - b0) / 12;
    for (let k = 1; k < 12; k++) {
      const x = b0 + k * w;
      if (k === 4 || k === 8) {
        caja(x - 0.27, x + 0.27, B, TOP + 0.02, principal ? Z0 : p - 0.05, principal ? p + 0.05 : Z1, 'concreto', CON);
        // heavier pier at ground level
        caja(x - 0.4, x + 0.4, 0, B + 0.02, principal ? Z0 : Z1 - 1.7, principal ? Z0 + 1.7 : Z1, 'concreto', CON);
      } else {
        caja(x - 0.08, x + 0.08, B, TOP, principal ? p - 0.2 : p - 0.05, principal ? p + 0.05 : p + 0.2, 'concreto', CON);
      }
    }
    for (let k = 0; k < 12; k++) {
      if (k === 1 || k === 2 || k === 9 || k === 10) continue;
      const a0 = b0 + k * w + (k === 4 || k === 8 ? 0.3 : 0.11);
      const a1 = b0 + (k + 1) * w - (k === 3 || k === 7 ? 0.3 : 0.11);
      const m = a0 + (a1 - a0) * 0.34;
      for (let i = 0; i < NF; i++) {
        const y0 = piso(i) + 0.02, y1 = piso(i) + 2.28, yt = y0 + 0.55;
        let v = tono(i, k);
        if (principal && i === 0 && k === 11) v = 0x4a3a33;
        if (principal) {
          ventana(cara, a0, a1, y0, y1, p, { vidrio: v, marco: MARCO, grosor: 0.08 });
          pano(cara, a0, a1, yt - 0.05, yt + 0.05, p - 0.05, 'metal', MARCO);
          pano(cara, m - 0.035, m + 0.035, yt, y1, p - 0.05, 'metal', MARCO);
        } else {
          pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', MARCO);
          pano(cara, a0 + 0.08, a1 - 0.08, yt + 0.05, y1 - 0.08, p + s * 0.04, 'vidrio', v);
          pano(cara, a0 + 0.08, a1 - 0.08, y0 + 0.08, yt - 0.05, p + s * 0.04, 'vidrio', v);
          pano(cara, m - 0.035, m + 0.035, yt, y1, p + s * 0.055, 'metal', MARCO);
        }
      }
      if (principal && (k === 8 || k === 11)) {
        baranda(cara, a0, a1, piso(2), p - 0.08, { alto: 0.65, color: MARCO, cada: 0.2 });
      }
    }

    // short faces: the window bay is next to the recess between slabs
    lateral('der', x1, Z0 + 0.8, Z1 - 0.8, principal);
    lateral('izq', x0, Z0 + 0.8, Z1 - 0.8, principal);
  }

  // ---- H-shaped tower: front slab, back slab and linking core ----
  torre(0.3, 25.6, 0, 9.4, true);
  torre(0.1, 26.2, 18.0, 25.9, false);
  cuerpo(6.7, 19.1, 9.1, 18.3, 0.08, 0);
  caja(6.6, 6.82, 53.4, TOP, 9.2, 18.2, 'concreto', CON2);
  caja(18.98, 19.2, 53.4, TOP, 9.2, 18.2, 'concreto', CON2);
  for (const c of ['izq', 'der']) {
    const s = c === 'der' ? 1 : -1, p = s > 0 ? 19.1 : 6.7;
    for (const z of [11.9, 15.5]) {
      caja(s > 0 ? p - 0.05 : p - 0.18, s > 0 ? p + 0.18 : p + 0.05, B, TOP, z - 0.08, z + 0.08, 'concreto', CON);
    }
    for (let i = 0; i < NF; i++) {
      const y = piso(i);
      pano(c, 12.8, 14.6, y + 0.7, y + 2.2, p + s * 0.02, 'metal', MARCO);
      pano(c, 12.88, 13.66, y + 0.78, y + 2.12, p + s * 0.04, 'vidrio', tono(i, 5));
      pano(c, 13.74, 14.52, y + 0.78, y + 2.12, p + s * 0.04, 'vidrio', tono(i, 6));
    }
  }

  // ---- roof: lift machine room and water tank over the core ----
  caja(9.2, 16.6, ROOF, 56.2, 11.0, 16.8, 'concreto', 0x9d978a);
  caja(9.0, 16.8, 56.2, 56.4, 10.8, 17.0, 'concreto', CON2);
  pano('frente', 12.3, 13.3, ROOF + 0.05, 55.9, 10.98, 'metal', 0x4b4f50);

  // ---- ground floor: raised terrace, open pilotis and recessed lobby ----
  const LOSETA = 0x8a4c3a;
  caja(0.5, 25.4, 0, 0.3, 0.3, 9.2, 'ladrillo', LOSETA);
  caja(6.7, 19.1, 0, 0.3, 9.2, 18.2, 'ladrillo', LOSETA);
  caja(0.3, 26.0, 0, 0.3, 18.2, 25.7, 'ladrillo', LOSETA);
  caja(9.4, 16.6, 0, 0.1, -1.1, 0.3, 'concreto', 0x9c8d80);
  caja(9.4, 16.6, 0, 0.2, -0.6, 0.3, 'concreto', 0xa39487);

  caja(7.3, 18.6, 0.3, B, 5.5, 22.0, 'ladrillo', 0x94573f);
  // glazed lobby front
  caja(14.7, 16.3, 0.3, B, 4.3, 5.6, 'concreto', 0x9a9385);
  ventana('frente', 7.5, 10.9, 0.35, 4.0, 5.5, { vidrio: 0x3a4145, marco: 0x232527, nx: 3, ny: 2 });
  ventana('frente', 11.1, 14.5, 0.35, 4.0, 5.5, { vidrio: 0x343b3f, marco: 0x232527, nx: 4, ny: 2 });
  ventana('frente', 16.5, 18.4, 0.35, 4.0, 5.5, { vidrio: 0x3a4145, marco: 0x232527, nx: 2, ny: 2 });
  ventana('der', 6.2, 8.8, 0.35, 3.6, 18.6, { vidrio: 0x3a4145, marco: 0x232527, nx: 3 });
  ventana('izq', 6.2, 8.8, 0.35, 3.6, 7.3, { vidrio: 0x3a4145, marco: 0x232527, nx: 3 });
  ventana('fondo', 8.0, 12.4, 0.35, 3.6, 22.0, { vidrio: 0x3a4145, marco: 0x232527, nx: 4 });
  pano('fondo', 14.5, 16.5, 0.3, 2.7, 22.03, 'metal', 0x4a4d4e);

  // concrete entrance canopy crossing in front of the two central piers
  caja(8.5, 17.8, 2.7, 3.25, -1.4, 2.4, 'concreto', 0xa9a99b);
  cielo(8.5, 17.8, -1.4, 2.4, 2.7);

  // tiled planters attached to the terrace, with low hedge
  for (const [a, b] of [[0.3, 9.2], [16.8, 25.6]]) {
    caja(a, b, 0, 0.8, -1.3, 0.05, 'ladrillo', 0x8f4f3b);
    caja(a + 0.1, b - 0.1, 0.8, 1.15, -1.2, -0.05, 'liso', 0x8f9a33);
  }
}
