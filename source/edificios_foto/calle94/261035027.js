export const medidas = { ancho: 27.9, fondo: 18.0, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xbab8a0, CREMA2 = 0xa9a78f, LOSA = 0x8b897b;
  const VID = 0x3b4349, VID2 = 0x544d47, MARCO = 0x2b2a29, GRIS = 0x4a5054;
  const VTECHO = 0x7f959c;
  const H = 2.85, N = 5, S0 = 0.85, S1 = 2.45, R = 0.25;
  const YR = N * H, YP = YR + 0.5, YA = 16.75;

  // solid stretches between the openings
  function llenos(a, b, vanos){
    const r = [];
    let c = a;
    for (const v of vanos){
      if (v[0] > c + 0.01) r.push([c, v[0]]);
      c = v[1];
    }
    if (c < b - 0.01) r.push([c, b]);
    return r;
  }

  // block with continuous cream bands and recessed strip windows
  function bloque(x0, x1, z0, z1, F, I, D){
    caja(x0 + R, x1 - R, 0, YR, z0 + R, z1, 'liso', CREMA2);
    caja(x0, x1, 0, S0, z0, z1, 'liso', CREMA);
    for (let k = 0; k < N; k++){
      const y = k * H, a = y + S0, b = y + S1;
      const arriba = k === N - 1 ? YR : y + H + S0;
      caja(x0, x1, b, arriba, z0, z1, 'liso', CREMA);
      for (const s of llenos(x0, x1, F)) caja(s[0], s[1], a, b, z0, z0 + R, 'liso', CREMA);
      for (const s of llenos(z0, z1, I)) caja(x0, x0 + R, a, b, s[0], s[1], 'liso', CREMA);
      for (const s of llenos(z0, z1, D)) caja(x1 - R, x1, a, b, s[0], s[1], 'liso', CREMA);
      for (const v of F){
        const p = Math.max(v[0], x0 + R), q = Math.min(v[1], x1 - R);
        const w = q - p;
        ventana('frente', p, q, a, b, z0 + R, {
          vidrio: w > 3 && k % 2 === 0 ? VID2 : VID, marco: MARCO,
          nx: w > 3 ? 3 : 2, ny: 1 });
      }
      for (const v of I){
        const p = Math.max(v[0], z0 + R), q = v[1];
        ventana('izq', p, q, a, b, x0 + R, { vidrio: VID, marco: MARCO, nx: q - p > 1.6 ? 2 : 1, ny: 1 });
      }
      for (const v of D){
        const p = Math.max(v[0], z0 + R), q = v[1];
        ventana('der', p, q, a, b, x1 - R, { vidrio: VID, marco: MARCO, nx: q - p > 1.6 ? 2 : 1, ny: 1 });
      }
    }
    // parapet
    caja(x0, x1, YR, YP, z0, z0 + 0.2, 'liso', CREMA);
    caja(x0, x0 + 0.2, YR, YP, z0, z1, 'liso', CREMA);
    caja(x1 - 0.2, x1, YR, YP, z0, z1, 'liso', CREMA);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1, YR + 0.02, 'concreto', LOSA);
  }

  // glazed top level with sloping glass
  function atico(x0, x1, z0, z1, izq, der){
    const e = 0.15, d = 1.6;
    const bx0 = x0 + e, bx1 = x1 - e, bz = z0 + e;
    const tx0 = izq ? x0 + d : bx0, tx1 = der ? x1 - d : bx1, tz = z0 + d;
    caja(tx0, tx1, YR, YA, tz, z1, 'liso', CREMA2);
    caja(tx0, tx1, YA, YA + 0.12, tz, z1, 'metal', GRIS);
    cuad([bx0, YP, bz], [bx1, YP, bz], [tx1, YA, tz], [tx0, YA, tz], 'vidrio', VTECHO);
    const n = Math.round((x1 - x0) / 1.2), g = 0.04, o = 0.03;
    for (let i = 0; i <= n; i++){
      const t = i / n;
      const b = bx0 + g + (bx1 - bx0 - 2 * g) * t, c = tx0 + g + (tx1 - tx0 - 2 * g) * t;
      cuad([b - g, YP + o, bz - o], [b + g, YP + o, bz - o], [c + g, YA + o, tz - o], [c - g, YA + o, tz - o], 'metal', GRIS);
    }
    const ym = (YP + YA) / 2, zm = (bz + tz) / 2;
    const mx0 = (bx0 + tx0) / 2, mx1 = (bx1 + tx1) / 2;
    caja(mx0, mx1, ym - 0.04, ym + 0.04, zm - 0.05, zm + 0.05, 'metal', GRIS);
    caja(bx0, bx1, YP - 0.04, YP + 0.06, bz - 0.05, bz + 0.05, 'metal', GRIS);
    const lado = (bx, tx, s) => {
      cuad([bx, YP, bz], [bx, YP, z1], [tx, YA, z1], [tx, YA, tz], 'vidrio', VTECHO);
      const m = Math.round((z1 - z0) / 1.2);
      for (let i = 0; i <= m; i++){
        const t = i / m;
        const b = bz + g + (z1 - bz - 2 * g) * t, c = tz + g + (z1 - tz - 2 * g) * t;
        cuad([bx + s * o, YP + o, b - g], [bx + s * o, YP + o, b + g], [tx + s * o, YA + o, c + g], [tx + s * o, YA + o, c - g], 'metal', GRIS);
      }
      const xm = (bx + tx) / 2;
      caja(xm - 0.05, xm + 0.05, ym - 0.04, ym + 0.04, zm, z1, 'metal', GRIS);
      caja(bx - 0.05, bx + 0.05, YP - 0.04, YP + 0.06, bz, z1, 'metal', GRIS);
      // closes the triangular end at the back
      cuad([bx, YR, z1], [tx, YR, z1], [tx, YA, z1], [bx, YP, z1], 'liso', CREMA2);
    };
    if (izq) lado(bx0, tx0, -1);
    if (der) lado(bx1, tx1, 1);
  }

  // left volume: visible corner with wrap-around windows
  bloque(0.3, 15.5, 3.9, 12.7,
    [[0.3, 5.3], [7.0, 9.4], [10.7, 14.3]],
    [[3.9, 6.6], [7.6, 8.9], [10.4, 12.0]],
    []);
  // right volume, advanced to the street
  bloque(15.5, 27.35, 0.15, 12.7,
    [[15.5, 19.2], [20.1, 22.6], [23.6, 27.35]],
    [[0.15, 2.9]],
    [[0.15, 2.9], [4.6, 5.9], [8.2, 9.8]]);

  // rear volumes
  caja(0.3, 1.6, 0, YP, 12.7, 14.65, 'liso', CREMA);
  caja(1.6, 14.5, 0, YR, 12.7, 17.75, 'liso', CREMA);
  caja(17.5, 27.0, 0, YR, 12.7, 17.75, 'liso', CREMA);
  const atras = [[1.6, 14.5, 4], [17.5, 27.0, 3]];
  for (const q of atras){
    const x0 = q[0], x1 = q[1];
    techo(x0, x1, 12.7, 17.75, YR + 0.02, 'concreto', LOSA);
    caja(x0, x1, YR, YP, 17.55, 17.75, 'liso', CREMA);
    caja(x0, x0 + 0.2, YR, YP, 12.7, 17.55, 'liso', CREMA);
    caja(x1 - 0.2, x1, YR, YP, 12.7, 17.55, 'liso', CREMA);
    baranda('fondo', x0 + 0.1, x1 - 0.1, YP, 17.65, { alto: 0.55, color: GRIS, cada: 0.6 });
    const paso = (x1 - x0) / q[2];
    for (let k = 0; k < N; k++){
      for (let i = 0; i < q[2]; i++){
        const a = x0 + paso * i + 0.6;
        ventana('fondo', a, a + paso - 1.2, k * H + S0, k * H + S1, 17.75, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
      }
    }
  }
  for (let k = 0; k < N; k++){
    ventana('izq', 14.95, 16.4, k * H + S0, k * H + S1, 1.6, { vidrio: VID, marco: MARCO });
    ventana('der', 14.4, 15.9, k * H + S0, k * H + S1, 27.0, { vidrio: VID, marco: MARCO });
  }

  // glazed attic
  atico(0.3, 15.5, 3.9, 12.7, true, false);
  atico(15.5, 27.35, 0.15, 12.7, true, true);
  for (let i = 0; i < 4; i++){
    const a = 2.6 + i * 3.0;
    ventana('fondo', a, a + 2.1, YR + 0.25, YR + 2.1, 12.7, { vidrio: VID, marco: GRIS, nx: 2 });
  }
  for (let i = 0; i < 3; i++){
    const a = 17.9 + i * 2.6;
    ventana('fondo', a, a + 1.9, YR + 0.25, YR + 2.1, 12.7, { vidrio: VID, marco: GRIS, nx: 2 });
  }

  // stair and lift core, rooftop vents
  caja(13.2, 17.4, YA, 18.2, 7.8, 11.4, 'liso', CREMA2);
  caja(13.1, 17.5, 18.2, 18.3, 7.7, 11.5, 'concreto', LOSA);
  caja(6.0, 7.2, YA, 17.6, 9.5, 10.5, 'concreto', LOSA);
  caja(22.4, 23.6, YA, 17.6, 9.0, 10.0, 'concreto', LOSA);

  // entrance
  caja(19.9, 22.8, 0, 2.6, 0.0, 0.4, 'liso', CREMA2);
  ventana('frente', 20.15, 22.55, 0.05, 2.35, 0.0, { vidrio: 0x2f3539, marco: MARCO, nx: 3, ny: 1 });
  caja(19.7, 23.0, 2.6, 2.78, -0.9, 0.4, 'concreto', LOSA);
}
