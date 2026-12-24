export const medidas = { ancho: 10.4, fondo: 24.5, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.4;
  const BLANCO = 0xe9eaec, BLANCO2 = 0xdcdee1, SOMBRA = 0xc9ccd1;
  const GRIS = 0x9a9c9e, NEGRO = 0x24262a, VID = 0x4c5862, MARCO = 0x6f757b;
  const LADR = 0x9c5a45;

  // ---------- Main volumes ----------
  caja(0, W, 0, 3.0, 1.0, 20, 'liso', BLANCO2);
  caja(0, W, 3.0, 5.95, 0.7, 20, 'liso', BLANCO);
  caja(0, W, 0, 3.1, 20, 24.5, 'liso', BLANCO2);
  techo(0.15, W - 0.15, 20.05, 24.35, 3.12, 'concreto', GRIS);
  // entrance plinth in brick
  caja(0, W, 0, 0.14, -0.35, 1.0, 'ladrillo', LADR);

  // ---------- Slab between floors and side cornices ----------
  caja(0, W, 2.75, 3.25, 0.0, 1.0, 'liso', BLANCO);
  caja(0, 3.5, 5.72, 6.1, 0.0, 0.8, 'liso', BLANCO);
  caja(7.1, W, 5.72, 6.1, 0.0, 0.8, 'liso', BLANCO);
  caja(0, 3.5, 6.1, 6.16, -0.05, 0.8, 'metal', SOMBRA);
  caja(7.1, W, 6.1, 6.16, -0.05, 0.8, 'metal', SOMBRA);
  // end walls
  caja(0, 0.28, 0, 5.72, 0.0, 1.0, 'liso', BLANCO);
  caja(W - 0.28, W, 0, 5.72, 0.0, 1.0, 'liso', BLANCO);

  // ---------- Taller central portal ----------
  caja(3.5, 3.9, 0, 6.95, -0.25, 1.4, 'liso', BLANCO);
  caja(6.7, 7.1, 0, 6.95, -0.25, 1.4, 'liso', BLANCO);
  caja(3.9, 6.7, 5.6, 6.95, -0.2, 1.4, 'liso', BLANCO);
  caja(3.9, 6.7, 2.75, 3.6, -0.1, 0.8, 'liso', BLANCO);
  caja(3.45, 7.15, 6.95, 7.02, -0.3, 1.45, 'liso', BLANCO2);
  // splayed outer faces of the portal piers
  cuad([3.9, 3.6, -0.1], [3.9, 5.6, -0.1], [4.1, 5.6, 0.7], [4.1, 3.6, 0.7], 'liso', BLANCO2);
  cuad([6.7, 3.6, -0.1], [6.7, 5.6, -0.1], [6.5, 5.6, 0.7], [6.5, 3.6, 0.7], 'liso', BLANCO2);
  // large upper window
  ventana('frente', 4.1, 6.5, 3.6, 5.6, 0.7, {vidrio: VID, marco: MARCO, nx: 2, ny: 4, grosor: 0.05});

  // ---------- Upper side bays: curved white box, glazing around it ----------
  function cuerpoCurvo(x0, x1, y0, y1){
    const n = 8, zb = 0.7, ze = 0.28, zm = 0.0;
    const P = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, u = 2 * t - 1;
      P.push([x0 + (x1 - x0) * t, zm + (ze - zm) * u * u]);
    }
    for (let i = 0; i < n; i++) {
      const a = P[i], b = P[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', BLANCO);
      cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y1, zb], [a[0], y1, zb], 'liso', BLANCO2);
    }
    cuad([x0, y0, ze], [x0, y1, ze], [x0, y1, zb], [x0, y0, zb], 'liso', BLANCO2);
    cuad([x1, y0, ze], [x1, y1, ze], [x1, y1, zb], [x1, y0, zb], 'liso', BLANCO2);
  }
  const op = {vidrio: VID, marco: MARCO, grosor: 0.05};
  // left bay
  cuerpoCurvo(0.6, 2.5, 3.25, 5.3);
  ventana('frente', 0.28, 0.6, 3.25, 5.3, 0.7, op);
  ventana('frente', 2.5, 3.5, 3.4, 5.3, 0.7, {...op, ny: 3});
  ventana('frente', 0.28, 3.5, 5.3, 5.72, 0.7, {...op, nx: 4});
  // right bay (mirrored)
  cuerpoCurvo(7.9, 9.8, 3.25, 5.3);
  ventana('frente', 9.8, 10.12, 3.25, 5.3, 0.7, op);
  ventana('frente', 7.1, 7.9, 3.4, 5.3, 0.7, {...op, ny: 3});
  ventana('frente', 7.1, 10.12, 5.3, 5.72, 0.7, {...op, nx: 4});

  // ---------- Ground floor with black security grilles ----------
  function reja(x0, x1, y0, y1, z){
    const n = Math.max(2, Math.round((x1 - x0) / 0.16));
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - 0.03) * i / n;
      caja(x, x + 0.03, y0, y1, z, z + 0.03, 'metal', NEGRO);
    }
    for (const y of [y0, (y0 + y1) / 2, y1 - 0.04])
      caja(x0, x1, y, y + 0.04, z, 1.0, 'metal', NEGRO);
  }
  const og = {vidrio: 0x39424a, marco: NEGRO, grosor: 0.05};
  ventana('frente', 0.6, 1.8, 0.8, 2.5, 1.0, {...og, nx: 2});
  reja(0.6, 1.8, 0.8, 2.5, 0.88);
  ventana('frente', 2.2, 3.3, 0.8, 2.5, 1.0, {...og, nx: 2});
  reja(2.2, 3.3, 0.8, 2.5, 0.88);
  // glazed entrance, door leaf and side light
  ventana('frente', 4.05, 5.15, 0.14, 2.6, 1.0, {...og, nx: 2, ny: 2});
  reja(4.05, 5.15, 0.14, 2.6, 0.88);
  caja(5.15, 5.4, 0.14, 2.75, 0.8, 1.0, 'liso', BLANCO);
  ventana('frente', 5.4, 6.55, 0.14, 2.6, 1.0, {...og, nx: 2, ny: 2});
  reja(5.4, 6.55, 0.14, 2.6, 0.88);
  ventana('frente', 7.35, 8.4, 0.8, 2.5, 1.0, {...og, nx: 2});
  reja(7.35, 8.4, 0.8, 2.5, 0.88);
  ventana('frente', 8.8, 9.9, 0.8, 2.5, 1.0, {...og, nx: 2});
  reja(8.8, 9.9, 0.8, 2.5, 0.88);

  // ---------- Roof ----------
  techo(0.15, W - 0.15, 0.8, 19.85, 5.97, 'concreto', GRIS);
  caja(0, 0.15, 5.95, 6.25, 0.8, 20, 'liso', BLANCO2);
  caja(W - 0.15, W, 5.95, 6.25, 0.8, 20, 'liso', BLANCO2);
  caja(0.15, W - 0.15, 5.95, 6.25, 19.85, 20, 'liso', BLANCO2);
  // set-back rooftop volume
  caja(2.6, 7.8, 5.95, 8.0, 6.5, 14, 'liso', BLANCO);
  caja(2.5, 7.9, 8.0, 8.12, 6.4, 14.1, 'liso', SOMBRA);
  ventana('frente', 3.1, 5.0, 6.7, 7.6, 6.5, {...op, nx: 3});
  ventana('frente', 5.4, 7.3, 6.7, 7.6, 6.5, {...op, nx: 3});
  ventana('izq', 8.0, 10.0, 6.7, 7.6, 2.6, {...op, nx: 3});
  ventana('der', 8.0, 10.0, 6.7, 7.6, 7.8, {...op, nx: 3});
  // stair head
  caja(6.0, 7.8, 8.12, 8.8, 11, 13.8, 'liso', BLANCO2);
  caja(5.95, 7.85, 8.8, 8.9, 10.95, 13.85, 'liso', SOMBRA);

  // black water tanks
  function tanque(cx, cz, y0, h, r){
    const n = 12, a = [];
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2;
      a.push([Math.cos(t), Math.sin(t)]);
    }
    const r1 = r * 0.86;
    for (let i = 0; i < n; i++) {
      const p = a[i], q = a[(i + 1) % n];
      cuad([cx + p[0] * r1, y0, cz + p[1] * r1], [cx + q[0] * r1, y0, cz + q[1] * r1],
           [cx + q[0] * r, y0 + h, cz + q[1] * r], [cx + p[0] * r, y0 + h, cz + p[1] * r], 'liso', NEGRO);
    }
    for (let i = 0; i < n; i += 2) {
      const p = a[i], q = a[i + 1], s = a[(i + 2) % n];
      cuad([cx, y0 + h, cz], [cx + p[0] * r, y0 + h, cz + p[1] * r],
           [cx + q[0] * r, y0 + h, cz + q[1] * r], [cx + s[0] * r, y0 + h, cz + s[1] * r], 'liso', 0x303338);
    }
  }
  caja(0.7, 2.1, 5.95, 6.45, 4.3, 5.7, 'concreto', GRIS);
  tanque(1.4, 5.0, 6.45, 1.1, 0.6);
  caja(8.4, 9.8, 5.95, 6.45, 4.3, 5.7, 'concreto', GRIS);
  tanque(9.1, 5.0, 6.45, 1.1, 0.6);

  // ---------- Back facade (inferred) ----------
  rejilla(0.6, 9.8, 3.9, 5.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 20, {...op, nx: 3});
  }, {margenX: 0.4, margenY: 0});
  ventana('fondo', 1.0, 3.6, 1.0, 2.4, 24.5, {...op, nx: 3});
  ventana('fondo', 6.8, 9.4, 1.0, 2.4, 24.5, {...op, nx: 3});
  pano('fondo', 4.7, 5.7, 0, 2.2, 24.5, 'metal', 0x55595e);
}
