export const medidas = { ancho: 12.1, fondo: 40.1, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa2a3a1, BLANCO = 0xdadad6, CAFE = 0x7b5b40, CAFE2 = 0x5a3426;
  const VERDE = 0x2f5a40, VERDE2 = 0x234632, OSCURO = 0x2c2b29, CLARO = 0xe8e8e4, VID = 0x3a444a;
  const H = 10.1, TOP = 12.6, PISO = 2.5;

  // ---------- Footprint: strips in depth, [z0, z1, x] for each side ----------
  const izq = [
    [0.1, 1.25, 3.3], [1.25, 5.9, 1.45], [5.9, 15.6, 0.8], [15.6, 25.2, 1.7],
    [25.2, 30, 0.85], [30, 39.1, 1.7]
  ];
  const der = [
    [0.1, 1.25, 8.0], [1.25, 18.8, 11.95], [18.8, 21.6, 11.0], [21.6, 39.1, 11.95]
  ];
  const MED = 6;

  // ---------- Main volumes ----------
  for (let i = 1; i < izq.length; i++) {
    const s = izq[i];
    caja(s[2], MED, 0, H, i === 1 ? 1.5 : s[0], s[1], 'concreto', BLANCO);
  }
  for (let i = 1; i < der.length; i++) {
    const s = der[i];
    caja(MED, s[2], 0, H, i === 1 ? 1.5 : s[0], s[1], 'concreto', BLANCO);
  }
  // grey painted brick end wall facing the street
  caja(1.45, 11.95, 0, H, 1.25, 1.5, 'ladrillo', GRIS);
  // cantilevered brown brick bay with its stepped base
  caja(3.3, 8.0, 2.6, H, 0.1, 1.25, 'ladrillo', CAFE);
  caja(3.45, 7.85, 2.3, 2.6, 0.28, 1.25, 'liso', CAFE2);

  // ---------- Mansard roof ----------
  // outline of one side, inset by d (negative = overhang)
  function borde(lista, sg, d) {
    const pts = [];
    const n = lista.length;
    for (let i = 0; i < n; i++) {
      const s = lista[i];
      let a = d, b = -d;
      if (i > 0) a = sg * (s[2] - lista[i - 1][2]) > 0 ? d : -d;
      if (i < n - 1) b = sg * (lista[i + 1][2] - s[2]) > 0 ? d : -d;
      pts.push([s[2] - sg * d, s[0] + a]);
      pts.push([s[2] - sg * d, s[1] + b]);
    }
    return pts;
  }
  function anillo(d0, y0, d1, y1, color) {
    const L0 = borde(izq, -1, d0), L1 = borde(izq, -1, d1);
    const R0 = borde(der, 1, d0), R1 = borde(der, 1, d1);
    const q = (a, b, c, d) => cuad(
      [a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], 'liso', color);
    for (let i = 0; i < L0.length - 1; i++) q(L0[i], L0[i + 1], L1[i + 1], L1[i]);
    for (let i = 0; i < R0.length - 1; i++) q(R0[i], R0[i + 1], R1[i + 1], R1[i]);
    const l = L0.length - 1, r = R0.length - 1;
    q(L0[0], R0[0], R1[0], L1[0]);
    q(L0[l], R0[r], R1[r], L1[l]);
  }
  anillo(0, 9.98, -0.1, 9.98, VERDE2);
  anillo(-0.1, 9.98, -0.1, 10.14, VERDE2);
  anillo(-0.1, 10.14, 0.5, TOP, VERDE);
  const tl = borde(izq, -1, 0.5), tr = borde(der, 1, 0.5);
  for (let i = 0; i < tl.length; i += 2) techo(tl[i][0], MED, tl[i][1], tl[i + 1][1], TOP, 'concreto', 0x4a5a50);
  for (let i = 0; i < tr.length; i += 2) techo(MED, tr[i][0], tr[i][1], tr[i + 1][1], TOP, 'concreto', 0x4a5a50);

  // roof vents and hatch
  caja(6.3, 6.6, TOP, 13.05, 1.9, 2.2, 'metal', 0xd2d4d2);
  caja(6.2, 6.7, 13.05, 13.15, 1.8, 2.3, 'metal', 0xb9bcba);
  caja(5.2, 7.4, TOP, 13.1, 19.2, 21.4, 'concreto', 0xb5b6b2);
  caja(6.3, 6.6, TOP, 13.05, 33, 33.3, 'metal', 0xd2d4d2);

  // ---------- Dormer windows set into the mansard ----------
  const DY0 = 10.85, DY1 = 12.1;
  function buhFrente(a0, a1, plano) {
    const p = plano + 0.07;
    caja(a0 - 0.1, a1 + 0.1, DY0 - 0.08, DY1 + 0.08, p, p + 0.6, 'liso', VERDE2);
    ventana('frente', a0, a1, DY0, DY1, p, { vidrio: VID, marco: OSCURO, grosor: 0.05 });
  }
  function buhFondo(a0, a1, plano) {
    const p = plano - 0.07;
    caja(a0 - 0.1, a1 + 0.1, DY0 - 0.08, DY1 + 0.08, p - 0.6, p, 'liso', VERDE2);
    ventana('fondo', a0, a1, DY0, DY1, p, { vidrio: VID, marco: OSCURO, grosor: 0.05 });
  }
  function buhDer(a0, a1, plano) {
    const p = plano - 0.07;
    caja(p - 0.6, p, DY0 - 0.08, DY1 + 0.08, a0 - 0.1, a1 + 0.1, 'liso', VERDE2);
    ventana('der', a0, a1, DY0, DY1, p, { vidrio: VID, marco: OSCURO, grosor: 0.06, nx: 2 });
  }
  function buhIzq(a0, a1, plano) {
    const p = plano + 0.07;
    caja(p, p + 0.6, DY0 - 0.08, DY1 + 0.08, a0 - 0.1, a1 + 0.1, 'liso', VERDE2);
    ventana('izq', a0, a1, DY0, DY1, p, { vidrio: VID, marco: CLARO, grosor: 0.06, nx: 3 });
  }

  // ---------- Street facade: blank ground floor, three window levels, mansard ----------
  for (let f = 1; f <= 3; f++) {
    const y = f * PISO;
    // narrow windows in the grey wall, with sills
    const chicas = [[2.4, 2.85], [8.6, 9.05]];
    for (const v of chicas) {
      ventana('frente', v[0], v[1], y + 1.2, y + 2.2, 1.25, { vidrio: VID, marco: OSCURO, grosor: 0.06, ny: 2 });
      caja(v[0] - 0.06, v[1] + 0.06, y + 1.1, y + 1.18, 1.17, 1.25, 'concreto', 0x8c8d8a);
    }
    // wide bay window with white side leaves
    ventana('frente', 4.1, 5.5, y + 0.85, y + 2.4, 0.1, { vidrio: VID, marco: OSCURO, grosor: 0.06, nx: 3 });
    caja(4.16, 4.58, y + 0.92, y + 2.33, 0.03, 0.1, 'liso', CLARO);
    caja(5.02, 5.44, y + 0.92, y + 2.33, 0.03, 0.1, 'liso', CLARO);
    // narrow bay window
    ventana('frente', 6.55, 7.0, y + 1.2, y + 2.2, 0.1, { vidrio: VID, marco: OSCURO, grosor: 0.06, ny: 2 });
  }
  buhFrente(4.3, 4.85, 0.1);
  buhFrente(6.5, 7.05, 0.1);
  buhFrente(9.1, 9.65, 1.25);
  buhFrente(2.3, 2.75, 1.25);
  // small green plaque near the right corner
  caja(10.95, 11.6, 3.2, 3.5, 1.2, 1.25, 'liso', 0x1f4a35);

  // ---------- Right side: white wall with paired dark windows ----------
  const vd = [2.3, 5.1, 8.9, 11.7, 15.3, 23.0, 26.2, 29.0, 32.8, 35.8];
  for (const z of vd) {
    for (let f = 0; f < 4; f++) {
      const y = f * PISO;
      ventana('der', z, z + 1.4, y + 1.0, y + 2.3, 11.95, { vidrio: VID, marco: OSCURO, grosor: 0.07, nx: 2 });
      caja(11.95, 12.03, y + 0.88, y + 0.97, z - 0.05, z + 1.45, 'concreto', 0xb9b9b5);
    }
    buhDer(z + 0.1, z + 1.3, 11.95);
  }
  // recessed stairwell with the entrance
  for (let f = 1; f < 4; f++) {
    ventana('der', 19.4, 21.0, f * PISO + 0.7, f * PISO + 2.2, 11.0, { vidrio: VID, marco: OSCURO, nx: 2, ny: 2 });
  }
  ventana('der', 19.4, 21.0, 0.05, 2.2, 11.0, { vidrio: VID, marco: VERDE2, grosor: 0.1, nx: 2 });
  caja(11.0, 11.95, 2.35, 2.5, 18.8, 21.6, 'concreto', 0xb0b1ad);

  // ---------- Left side: stepped volumes with wide light-framed windows ----------
  const vi = [
    [2.4, 4.8, 1.45], [6.5, 8.9, 0.8], [12.4, 14.8, 0.8], [16.3, 18.3, 1.7],
    [22.2, 24.4, 1.7], [26.4, 28.8, 0.85], [31.0, 33.4, 1.7], [35.6, 38.0, 1.7]
  ];
  for (const v of vi) {
    for (let f = 0; f < 4; f++) {
      const y = f * PISO;
      ventana('izq', v[0], v[1], y + 0.9, y + 2.3, v[2], { vidrio: VID, marco: CLARO, grosor: 0.08, nx: 3 });
      caja(v[2] - 0.08, v[2], y + 0.76, y + 0.87, v[0] - 0.05, v[1] + 0.05, 'concreto', 0xb9b9b5);
    }
    buhIzq(v[0], v[1], v[2]);
  }
  // brown vertical strips with narrow windows
  const tiras = [[9.9, 11.4, 0.8], [19.4, 21.0, 1.7]];
  for (const t of tiras) {
    caja(t[2] - 0.05, t[2], 0, 9.98, t[0], t[1], 'ladrillo', CAFE);
    for (let f = 0; f < 4; f++) {
      const y = f * PISO, c = (t[0] + t[1]) / 2;
      ventana('izq', c - 0.4, c + 0.4, y + 0.9, y + 2.3, t[2] - 0.05, { vidrio: VID, marco: OSCURO, grosor: 0.06 });
    }
  }

  // ---------- Back: grey brick end wall ----------
  pano('fondo', 1.7, 11.95, 0, 9.98, 39.11, 'ladrillo', GRIS);
  const vf = [[2.9, 3.4], [5.0, 6.4], [7.6, 8.1], [9.9, 10.4]];
  for (const v of vf) {
    for (let f = 0; f < 4; f++) {
      const y = f * PISO;
      ventana('fondo', v[0], v[1], y + 1.1, y + 2.25, 39.11, {
        vidrio: VID, marco: OSCURO, grosor: 0.06, nx: v[1] - v[0] > 1 ? 2 : 1
      });
    }
    buhFondo(v[0], v[0] + 0.55, 39.1);
  }
}
