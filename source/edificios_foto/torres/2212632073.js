export const medidas = { ancho: 24.4, fondo: 17.9, alto: 49.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // bloque de ladrillo de 17 pisos: alas con pares de ventanas, bahía gris central y balcones
  const VID = 0x5f6c74, LAD = 0xa05c40, GRI = 0x6d6c63, BAL = 0x74736a, OSC = 0x33363a, MET = 0x4a4c4e;
  const W = 24.4, D = 17.9, N = 17, H = 2.65, Y0 = 0.6, YT = Y0 + N * H, YR = YT + 1.1;
  const A0 = 2.1, A1 = 6.8, B0 = W - 6.8, B1 = W - 2.1, Z = 1.1, ZL = 3.4;
  // volúmenes
  caja(A0, B1, 0, YR, Z, D - Z, 'ladrillo', LAD);
  caja(0.2, A0, 0, YR, ZL, D - ZL, 'concreto', GRI);
  caja(B1, W - 0.2, 0, YR, ZL, D - ZL, 'concreto', GRI);
  [[A0, A1], [B0, B1]].forEach(a => { caja(a[0], a[1], 0, YR, 0.15, Z, 'ladrillo', LAD); caja(a[0], a[1], 0, YR, D - Z, D - 0.15, 'ladrillo', LAD); });
  const franjas = (k, a0, a1, p, s, m, c) => {
    pano(k, a0, a1, Y0, YT, p + s * 0.08, 'vidrio', VID);
    for (let f = 0; f <= N; f++) pano(k, a0, a1, f ? Y0 + f * H - 0.35 : 0, f < N ? Y0 + f * H + 0.95 : YR, p + s * 0.14, m, c);
  };
  [['frente', 0.15, Z, -1], ['fondo', D - 0.15, D - Z, 1]].forEach(q => {
    const k = q[0], p = q[1], r = q[2], s = q[3];
    // alas: dos ventanas con panel gris en medio
    [[A0, A1], [B0, B1]].forEach(a => {
      const c = (a[0] + a[1]) / 2;
      franjas(k, c - 1.75, c + 1.75, p, s, 'liso', LAD);
      for (let f = 0; f < N; f++) pano(k, c - 0.45, c + 0.45, Y0 + f * H + 0.95, Y0 + (f + 1) * H - 0.35, p + s * 0.14, 'liso', GRI);
    });
    // bahía gris y puertas de los balcones
    const m = W / 2, t = 2.0;
    franjas(k, m - t, m + t, r, s, 'concreto', GRI);
    pano(k, m - 0.15, m + 0.15, 0, YR, r + s * 0.2, 'concreto', GRI);
    [[A1 + 0.1, m - t - 0.7], [m + t + 0.7, B0 - 0.1]].forEach(a => pano(k, a[0], a[1], Y0, YT, r + s * 0.08, 'vidrio', OSC));
    const z0 = Math.min(r, p + s * 1.0), z1 = Math.max(r, p + s * 1.0), bz0 = k === 'frente' ? z0 : r, bz1 = k === 'frente' ? r : D;
    for (let f = 1; f < N; f++) {
      const y = Y0 + f * H;
      // cada cuatro pisos la losa corre de lado a lado
      if (f % 4 === 1 && f > 1) caja(A1 - 0.3, B0 + 0.3, y - 0.25, y + 0.75, bz0, bz1, 'concreto', BAL);
      else [[A1, m - t - 0.3], [m + t + 0.3, B0]].forEach(a => caja(a[0], a[1], y - 0.25, y + 0.6, bz0, bz1, 'concreto', BAL));
    }
  });
  // testeros grises, casi ciegos, con una columna de ventanas angostas a cada borde
  [['izq', 0.2, -1], ['der', W - 0.2, 1]].forEach(q => [ZL + 0.5, D - ZL - 1.3].forEach(z => franjas(q[0], z, z + 0.8, q[1], q[2], 'concreto', GRI)));
  // remate y primer piso
  caja(W / 2 - 3, W / 2 + 3, YR, 49.4, D / 2 - 2.5, D / 2 + 2.5, 'concreto', GRI);
  ventana('frente', W / 2 - 1.8, W / 2 + 1.8, 0.1, 2.5, Z - 0.22, {vidrio: OSC, marco: MET, nx: 3, ny: 1});
}
