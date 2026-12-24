export const medidas = { ancho: 73.8, fondo: 70.5, alto: 31 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xcbc5b7, CONC = 0xaba79c, LOSA = 0x99958a, NEGRO = 0x2a2b30;
  const VID = 0x8ea4b8, VIDP = 0x6c7d88, MARCO = 0xb4b6b5, GRIS = 0x55585b, CUB = 0x7d7b75;
  const X0 = 12.75, X1 = 72.25, Z0 = 11.3, ZB = 61.3;
  const Y1 = 6.2, YT = 14.15, YR = 14.8;

  // ---------- Two-storey podium ----------
  caja(X0, X1 - 0.5, 0, 5.75, Z0 + 0.5, ZB, 'liso', GRIS);
  caja(X0, X1, 5.7, Y1, Z0, 41.3, 'concreto', CONC);
  caja(X0, X1 - 0.5, 5.7, Y1, 41.3, ZB, 'concreto', CONC);
  techo(X0 + 0.3, X1 - 0.8, 34.2, ZB - 0.3, Y1 + 0.03, 'concreto', CUB);
  caja(X0, X1, 0, 0.4, Z0 + 0.1, Z0 + 0.6, 'concreto', 0x8c8981);
  caja(X1 - 0.6, X1 - 0.1, 0, 0.4, Z0 + 0.1, 41.2, 'concreto', 0x8c8981);
  caja(X0, X1, 3.0, 3.55, Z0 + 0.15, Z0 + 0.6, 'concreto', CONC);
  caja(X1 - 0.6, X1 - 0.15, 3.0, 3.55, Z0 + 0.2, 41.2, 'concreto', CONC);

  // front bays
  const nb = 10, pb = (X1 - X0) / nb, pz = Z0 + 0.5;
  for (let i = 0; i <= nb; i++) {
    const c = Math.min(X1 - 0.4, Math.max(X0, X0 + i * pb - 0.2));
    caja(c, c + 0.4, 0, 5.75, Z0 + 0.03, Z0 + 0.6, 'concreto', CONC);
  }
  for (let i = 0; i < nb; i++) {
    const a = X0 + i * pb + 0.24, b = X0 + (i + 1) * pb - 0.24;
    ventana('frente', a, b, 3.6, 5.65, pz, {vidrio: VIDP, marco: MARCO, nx: 4});
    if (i === 3) {
      // white shutters
      caja(a, a + 2.5, 0.1, 2.9, Z0 + 0.3, Z0 + 0.6, 'metal', 0xd9d9d5);
      caja(a + 2.8, b, 0.1, 2.9, Z0 + 0.3, Z0 + 0.6, 'metal', 0xc4c5c2);
    } else {
      ventana('frente', a, b, 0.42, 2.95, pz, {vidrio: i < 3 ? 0x3d4448 : VIDP, marco: MARCO, nx: i === 9 ? 6 : 4});
    }
  }
  // shops of the left block
  const cartel = (a, b, y0, y1, t, f, k) => {
    caja(a, b, y0, y1, Z0 + 0.02, Z0 + 0.3, 'liso', f);
    aviso('frente', a + 0.03, b - 0.03, y0 + 0.03, y1 - 0.03, Z0 - 0.02, t, {fondo: f, tinta: k});
  };
  cartel(X0 + pb + 0.3, X0 + pb + 2.8, 2.7, 4.5, 'TIENDA', 0x1f6b46, 0xffffff);
  cartel(X0 + pb + 3.1, X0 + 2 * pb - 0.3, 3.4, 5.4, 'MODA', 0xb3202c, 0xffffff);
  cartel(X0 + 2 * pb + 0.3, X0 + 3 * pb - 0.3, 2.8, 3.6, 'OFERTAS', 0xc0232d, 0xffffff);
  cartel(X0 + 4 * pb + 0.3, X0 + 5 * pb - 0.3, 2.9, 3.7, 'SERVICIOS', 0x3b56a5, 0xffffff);
  // bank at the corner
  cartel(X1 - 5.6, X1 - 0.5, 2.98, 3.7, 'DAVIVIENDA', 0xd8d6d2, 0xc8202b);
  caja(X1 - 6.15, X1 - 5.6, 2.98, 3.7, Z0 + 0.02, Z0 + 0.3, 'liso', 0xd0202c);

  // right side bays
  const ns = 5, ps = (41.2 - Z0) / ns, px = X1 - 0.5;
  for (let i = 0; i <= ns; i++) {
    const c = Math.min(40.8, Math.max(Z0 + 0.03, Z0 + i * ps - 0.2));
    caja(X1 - 0.6, X1 - 0.03, 0, 5.75, c, c + 0.4, 'concreto', CONC);
  }
  for (let i = 0; i < ns; i++) {
    const a = Z0 + i * ps + 0.24, b = Z0 + (i + 1) * ps - 0.24;
    ventana('der', a, b, 3.6, 5.65, px, {vidrio: VIDP, marco: MARCO, nx: 4});
    ventana('der', i === 0 ? a + 2.4 : a, i === 4 ? b - 1.7 : b, 0.42, 2.95, px, {vidrio: VIDP, marco: MARCO, nx: i === 0 || i === 4 ? 3 : 4});
  }
  caja(X1 - 0.6, X1 - 0.05, 0, 2.6, Z0 + 0.43, Z0 + 2.6, 'metal', 0x77797c);
  pano('der', Z0 + 0.9, Z0 + 2.1, 1.3, 2.1, X1 - 0.03, 'metal', 0x4a4c50);
  caja(X1 - 0.6, X1 - 0.2, 0.3, 2.9, 39.2, 40.8, 'liso', 0xc92a2c);

  // ---------- Low wing at the rear right, stepping forward ----------
  const XW = 73.6, zW = 41.2;
  caja(66, XW - 0.4, 0, 5.6, zW, ZB, 'liso', GRIS);
  caja(66, XW, 5.4, 6.05, zW, ZB, 'concreto', CONC);
  caja(71.6, XW, 0, 5.5, zW, zW + 1.7, 'concreto', 0xb9b4a6);
  caja(XW - 0.5, XW - 0.05, 2.8, 3.3, zW + 1.6, ZB, 'concreto', CONC);
  const zi = zW + 1.7, pw = (ZB - zi) / 4;
  const tcol = [0x2f62a8, 0x2a7fae, 0xd8dcdc, 0x3b6f80];
  const ttxt = ['OPTICA', 'SALUD', 'CAFETERIA', 'PAPELERIA'];
  for (let i = 0; i < 4; i++) {
    const a = zi + i * pw + 0.15, b = zi + (i + 1) * pw - 0.3;
    caja(XW - 0.5, XW - 0.03, 0, 5.5, b, b + 0.3, 'concreto', CONC);
    ventana('der', a, b - 0.05, 3.4, 5.3, XW - 0.4, {vidrio: VIDP, marco: MARCO, nx: 4});
    ventana('der', a, b - 0.05, 0.2, 2.7, XW - 0.4, {vidrio: VIDP, marco: MARCO, nx: 3});
    caja(XW - 0.45, XW, 2.75, 3.45, a + 0.2, b - 0.3, 'liso', tcol[i]);
    aviso('der', a + 0.25, b - 0.35, 2.8, 3.4, XW + 0.03, ttxt[i], {fondo: tcol[i], tinta: i === 2 ? 0x2a6a55 : 0xffffff});
  }

  // ---------- Office blocks ----------
  const pisos = [[6.9, 8.8], [9.6, 11.4], [12.2, 14.1]];
  const R = 1.3, ZF = 33.8;
  // travertine volume with clerestory glazing at the top
  const piedra = (x0, x1, z0, z1, caras) => {
    caja(x0, x1, Y1 - 0.02, 12.5, z0, z1, 'concreto', PIEDRA);
    caja(x0 + 0.08, x1 - 0.08, 12.45, YT + 0.02, z0 + 0.08, z1 - 0.08, 'liso', 0x4a4d50);
    for (const c of caras) {
      const fx = c === 'frente' || c === 'fondo';
      const a = fx ? x0 + 0.1 : z0 + 0.1, b = fx ? x1 - 0.1 : z1 - 0.1;
      const p = c === 'frente' ? z0 + 0.08 : c === 'fondo' ? z1 - 0.08 : c === 'izq' ? x0 + 0.08 : x1 - 0.08;
      ventana(c, a, b, 12.52, 14.12, p, {vidrio: VID, marco: MARCO, nx: Math.max(1, Math.round((b - a) / 1.4))});
    }
  };
  // recessed ribbon windows, with a fin between bays
  const cintas = (cara, a0, a1, p, bays, nx) => {
    const w = (a1 - a0) / bays;
    for (let i = 0; i < bays; i++) {
      for (const f of pisos) {
        ventana(cara, a0 + i * w + 0.12, a0 + (i + 1) * w - 0.12, f[0], f[1], p, {vidrio: VID, marco: MARCO, nx: nx});
      }
      if (i > 0) {
        const c = a0 + i * w;
        if (cara === 'frente') caja(c - 0.1, c + 0.1, Y1, YT, p - 0.15, p + 0.1, 'liso', 0x3a3c40);
        else if (cara === 'fondo') caja(c - 0.1, c + 0.1, Y1, YT, p - 0.1, p + 0.15, 'liso', 0x3a3c40);
        else if (cara === 'der') caja(p - 0.1, p + 0.15, Y1, YT, c - 0.1, c + 0.1, 'liso', 0x3a3c40);
        else caja(p - 0.15, p + 0.1, Y1, YT, c - 0.1, c + 0.1, 'liso', 0x3a3c40);
      }
    }
  };
  const cubierta = (x0, x1) => {
    caja(x0, x1, YT, YR, Z0, ZF, 'concreto', LOSA);
    techo(x0 + 0.4, x1 - 0.4, Z0 + 0.4, ZF - 0.4, YR + 0.03, 'concreto', CUB);
  };

  // right (corner) block
  const A0 = 52.1;
  caja(A0 + 0.1, X1 - R, Y1 - 0.02, YT + 0.02, Z0 + R, ZF - R, 'liso', NEGRO);
  piedra(70.45, X1, Z0, 19.65, ['frente', 'der']);
  piedra(A0, 59.5, Z0, 18, ['frente', 'izq', 'der']);
  piedra(68.8, X1, 30.2, ZF, ['der', 'fondo', 'frente']);
  piedra(A0, 56, 28, ZF, ['fondo']);
  cintas('frente', 59.5, 70.45, Z0 + R, 2, 5);
  cintas('der', 19.65, 30.2, X1 - R, 2, 5);
  cintas('fondo', 56, 68.8, ZF - R, 2, 3);
  cubierta(A0, X1);
  // small windows on the returns of the stone volumes
  for (const y of [7.7, 10.4]) {
    ventana('der', Z0 + 0.4, Z0 + 1.0, y, y + 0.5, 59.5, {vidrio: 0x3a4248, marco: 0x4a4c4e});
    ventana('frente', 71.25, 71.9, y, y + 0.5, 30.2, {vidrio: 0x3a4248, marco: 0x4a4c4e});
    ventana('der', 13.2, 14.0, y, y + 0.5, 47.3, {vidrio: 0x3a4248, marco: 0x4a4c4e});
  }
  aviso('frente', 52.6, 56.2, 9.1, 10.3, Z0 - 0.03, 'DIAN', {fondo: PIEDRA, tinta: 0xf1f1ee});

  // left block
  const B1 = 47.3;
  caja(X0 + R, B1 - 0.1, Y1 - 0.02, YT + 0.02, Z0 + R, ZF - R, 'liso', NEGRO);
  piedra(44.5, B1, Z0, 18, ['frente', 'der']);
  piedra(X0, 18.5, Z0, 18.5, ['frente', 'izq', 'der']);
  piedra(X0, 16.5, 29.5, ZF, ['izq', 'fondo']);
  piedra(43.3, B1, 28, ZF, ['fondo']);
  cintas('frente', 18.5, 44.5, Z0 + R, 4, 5);
  cintas('izq', 18.5, 29.5, X0 + R, 2, 3);
  cintas('fondo', 16.5, 43.3, ZF - R, 4, 3);
  cubierta(X0, B1);

  // recessed link between both blocks
  caja(B1 - 0.3, A0 + 0.3, Y1 - 0.02, 14.4, 15.8, 30, 'liso', 0x45474a);
  techo(B1, A0, 15.8, 30, 14.43, 'concreto', CUB);
  for (const f of pisos) {
    ventana('frente', B1 + 0.2, A0 - 0.2, f[0], f[1], 15.8, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', B1 + 0.2, A0 - 0.2, f[0], f[1], 30, {vidrio: VID, marco: MARCO, nx: 3});
  }

  // ---------- Low annex on the left and rear ----------
  caja(0.1, X0 + 0.05, 0, 6.2, 11.2, 61.2, 'concreto', 0xa39f95);
  caja(0.1, 12.5, 0, 6.2, 1.85, 11.3, 'liso', 0x34373b);
  caja(0.1, 12.5, 0, 6.2, 61.1, 70.3, 'concreto', 0xa39f95);
  caja(0.06, 12.54, 3.4, 6.5, 1.8, 11.25, 'metal', 0x2d6da3);
  techo(0.4, 12.3, 11.6, 70, 6.23, 'metal', 0x85868a);
  ventana('frente', 1, 5.8, 0.4, 3.0, 1.85, {vidrio: VIDP, marco: MARCO, nx: 4});
  ventana('frente', 6.8, 11.6, 0.4, 3.0, 1.85, {vidrio: VIDP, marco: MARCO, nx: 4});
  for (let i = 0; i < 5; i++) {
    ventana('fondo', 16 + i * 11, 21 + i * 11, 3.6, 5.2, ZB, {vidrio: VIDP, marco: MARCO, nx: 3});
  }

  // ---------- Roof elements ----------
  caja(62, 66.5, YR, 16.4, 22, 26.5, 'concreto', 0x9b978d);
  caja(28, 33, YR, 16.4, 21, 25.5, 'concreto', 0x9b978d);
  for (let i = 0; i < 4; i++) {
    caja(20 + i * 11, 25 + i * 11, Y1, 6.9, 43, 54, 'metal', 0x9a9c9d);
  }
  // lattice antenna mast
  const mx = 56.3, mz = 22.8, m = 0.28;
  caja(mx - 0.5, mx + 0.5, YR, 15.1, mz - 0.5, mz + 0.5, 'concreto', LOSA);
  for (const s of [-1, 1]) for (const t of [-1, 1]) {
    caja(mx + s * m - 0.035, mx + s * m + 0.035, 15.05, 29, mz + t * m - 0.035, mz + t * m + 0.035, 'metal', 0x8d8f93);
  }
  for (let i = 0; i < 14; i++) {
    const y = 15.9 + i;
    caja(mx - m - 0.03, mx + m + 0.03, y, y + 0.05, mz - m - 0.03, mz + m + 0.03, 'metal', 0x8d8f93);
  }
  caja(mx - 0.04, mx + 0.04, 28.85, 31, mz - 0.04, mz + 0.04, 'metal', 0x8d8f93);
}
