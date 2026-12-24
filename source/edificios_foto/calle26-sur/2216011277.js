export const medidas = { ancho: 21.3, fondo: 15.3, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d5cc, LATERAL = 0xc3c5c2, VERDE = 0x93a874, VERDE2 = 0x7f9866;
  const OSCURO = 0x4b7c5e, OSCURO2 = 0x3c674e, ALU = 0xb4b9b5, NEGRO = 0x34383a;
  const PATIO = 0xbfc0b8, TECHO = 0x85857f;
  const Y0 = 3.9, H = 2.75, YR = 14.7, YT = 15.4;
  const vidrios = [0x7c8688, 0x927f72, 0x68767c, 0x8c9390, 0x5f6c72];
  const torres = [2.7, 11.7], AT = 3.6;
  const cuerpos = [6.3, 15.3], AC = 5.4;

  // ---------- Main massing ----------
  caja(2.7, 20.7, 0, Y0, 1.7, 10.6, 'liso', BLANCO);
  caja(2.7, 20.7, Y0, 13.45, 1.3, 10.6, 'liso', BLANCO);
  caja(2.7, 20.7, 13.45, YR, 1.5, 10.6, 'liso', BLANCO);
  caja(12, 20.7, 0, YR, 10.6, 15, 'liso', PATIO);
  techo(3.4, 20.7, 1.6, 10.6, YR + 0.03, 'concreto', TECHO);
  techo(12, 20.7, 10.6, 15, YR + 0.03, 'concreto', TECHO);

  // ---------- Oblique left party wall ----------
  const YL = 15.0;
  cuad([2.7, Y0, 0.3], [0, Y0, 12.9], [0, YL, 12.9], [2.7, YL, 0.3], 'concreto', LATERAL);
  cuad([2.4, 0, 1.7], [0, 0, 12.9], [0, Y0, 12.9], [2.4, Y0, 1.7], 'concreto', LATERAL);
  cuad([2.7, Y0, 0.3], [2.7, 3.7, 0.3], [2.4, 2.5, 1.7], [2.4, Y0, 1.7], 'concreto', LATERAL);
  cuad([2.7, 3.7, 0.3], [2.4, 2.5, 1.7], [2.7, 2.5, 1.7], [2.7, 3.1, 1.0], 'liso', VERDE2);
  cuad([2.4, 0, 1.7], [2.7, 0, 1.7], [2.7, Y0, 1.7], [2.4, Y0, 1.7], 'liso', VERDE);
  cuad([0, 0, 12.9], [2.9, 0, 13.1], [2.9, YL, 13.1], [0, YL, 12.9], 'liso', PATIO);
  cuad([2.9, 0, 13.1], [3.4, 0, 10.6], [3.4, YL, 10.6], [2.9, YL, 13.1], 'liso', PATIO);
  cuad([2.7, YL, 0.3], [0, YL, 12.9], [2.9, YL, 13.1], [3.4, YL, 10.6], 'concreto', TECHO);
  cuad([2.7, YR, 0.3], [3.4, YR, 10.6], [3.4, YL, 10.6], [2.7, YL, 0.3], 'liso', LATERAL);

  // ---------- Slightly oblique right party wall ----------
  cuad([20.7, 0, 1.7], [21.3, 0, 15], [21.3, YR, 15], [20.7, YR, 1.7], 'concreto', LATERAL);
  cuad([20.7, YR, 1.7], [21.3, YR, 15], [20.7, YR, 15], [20.7, YR, 8], 'concreto', TECHO);
  pano('fondo', 20.7, 21.3, 0, YR, 15, 'liso', PATIO);

  // ---------- Projecting green towers ----------
  torres.forEach((t, n) => {
    const e = t + AT, yTop = Y0 + 3 * H;
    // window plane and side piers
    caja(t, e, Y0, yTop, 0.65, 1.7, 'concreto', VERDE);
    caja(t, e, yTop, YT, 0.65, 3.2, 'concreto', OSCURO);
    [[t, t + 0.45], [e - 0.5, e]].forEach(([a, b]) => {
      caja(a, b, Y0, yTop, 0.3, 0.65, 'concreto', VERDE);
      caja(a, b, yTop, YT, 0.3, 0.65, 'concreto', OSCURO);
      // diagonal bracket below the overhang
      [a, b].forEach(x => cuad([x, Y0, 0.3], [x, 3.7, 0.3], [x, 2.5, 1.7], [x, Y0, 1.7], 'concreto', VERDE2));
      cuad([a, 3.7, 0.3], [b, 3.7, 0.3], [b, 2.5, 1.7], [a, 2.5, 1.7], 'concreto', VERDE2);
      pano('frente', a, b, 3.7, Y0, 0.3, 'concreto', VERDE);
      // ground floor columns
      caja(a, b, 0, 2.7, 1.4, 1.75, 'concreto', VERDE2);
    });
    // top fascia
    caja(t + 0.45, e - 0.5, 14.95, YT, 0.3, 0.65, 'concreto', OSCURO);
    caja(t, e, YT - 0.12, YT, 0.22, 0.32, 'liso', OSCURO2);

    for (let k = 0; k < 4; k++) {
      const y = Y0 + k * H, top = k === 3;
      const c = top ? OSCURO : VERDE, c2 = top ? OSCURO2 : 0x5f7a52;
      caja(t + 0.4, e, y, y + 1.1, 0, 0.66, 'concreto', c);
      caja(t + 0.36, e, y + 1.1, y + 1.18, -0.05, 0.66, 'liso', c2);
      const w0 = t + 0.5, w1 = e - 0.55;
      ventana('frente', w0, w1, y + 1.2, y + (top ? 2.28 : 2.7), 0.65,
        {vidrio: vidrios[(k + n * 2) % 5], marco: ALU, nx: 3, ny: 1});
      if (top) caja(t + 0.45, e - 0.5, y + 2.3, 14.96, 0.45, 0.66, 'concreto', OSCURO);
    }

    // recessed ground floor of the tower
    pano('frente', t + 0.45, e - 0.5, 0, Y0, 1.68, 'concreto', VERDE2);
    ventana('frente', t + 0.6, e - 0.65, 2.25, 3.75, 1.67,
      {vidrio: n ? 0x7d8480 : 0x8a8a62, marco: 0xa9aca4, nx: 3, ny: 1});
    for (let i = 1; i < 12; i++) {
      const x = t + 0.6 + i * 0.196;
      pano('frente', x, x + 0.025, 2.28, 3.72, 1.59, 'metal', 0xc0c2b8);
    }
    if (n === 0) {
      // entrance
      caja(t + 0.6, e - 0.6, 0, 2.05, 1.6, 1.7, 'liso', 0x5b4438);
      ventana('frente', t + 0.75, t + 1.75, 0.05, 1.9, 1.6, {vidrio: 0x2c2f30, marco: 0x2a2623, nx: 2, ny: 3});
      ventana('frente', t + 1.85, e - 0.7, 0.05, 1.9, 1.6, {vidrio: 0x34383a, marco: 0x2a2623, nx: 2, ny: 3});
    } else {
      ventana('frente', t + 0.6, e - 0.65, 0.4, 1.25, 1.67, {vidrio: 0x46594c, marco: 0x7fa07c, nx: 2});
      for (let i = 1; i < 14; i++) {
        const x = t + 0.6 + i * 0.168;
        pano('frente', x, x + 0.06, 0.42, 1.23, 1.59, 'metal', 0x86a884);
      }
    }
  });

  // ---------- White bays ----------
  cuerpos.forEach((b, n) => {
    const e = b + AC;
    const vanos = [[b + 0.15, b + 2.5], [b + 2.8, b + 5.25]];
    for (let k = 0; k < 4; k++) {
      const y = Y0 + k * H;
      caja(b, e, k ? y - 0.15 : y, y + 1.3, 1.12, k === 3 ? 1.52 : 1.32, 'liso', BLANCO);
      caja(b, e, y + 1.3, y + 1.37, 1.05, k === 3 ? 1.52 : 1.32, 'liso', 0x7c8a72);
      // small vents
      [b + 1.2, b + 3.9].forEach(x => {
        pano('frente', x, x + 0.2, y + 0.5, y + 0.7, 1.1, 'liso', 0x6d6f69);
      });
      if (k < 3) {
        vanos.forEach(([a0, a1], i) => {
          ventana('frente', a0, a1, y + 1.4, y + 2.58, 1.3,
            {vidrio: vidrios[(k * 2 + i + n) % 5], marco: i ? 0x8b918d : ALU, nx: 2, ny: 1});
        });
        caja(b + 2.52, b + 2.78, y + 1.37, y + 2.6, 1.16, 1.32, 'liso', 0xa9b594);
      }
    }
    // glazed, set-back top storey
    ventana('frente', b + 0.05, e - 0.05, 13.55, 14.65, 1.5, {vidrio: 0x4d575b, marco: NEGRO, nx: 7, ny: 1});
    pano('frente', b + 0.05, e - 0.05, 13.88, 13.93, 1.42, 'metal', NEGRO);
    caja(b, e, YR, YR + 0.14, 1.05, 1.75, 'liso', 0x62665f);

    // ground floor
    vanos.forEach(([a0, a1], i) => {
      ventana('frente', a0, a1, 2.45, 3.75, 1.7, {vidrio: i ? 0x80756a : 0x858a86, marco: 0x9fa39c, nx: 3, ny: 1});
      for (let q = 1; q < 13; q++) {
        const x = a0 + q * (a1 - a0) / 13;
        pano('frente', x, x + 0.025, 2.48, 3.72, 1.62, 'metal', 0xc6c8be);
      }
    });
    caja(b + 2.52, b + 2.78, 2.4, Y0, 1.6, 1.72, 'liso', VERDE);
    caja(b, e, 1.2, 2.32, 1.35, 1.72, 'liso', 0xc4cbb9);
    caja(b, e, 2.32, 2.4, 1.29, 1.72, 'liso', VERDE2);
    caja(b, e, 0, 0.3, 1.5, 1.72, 'concreto', 0x8c948a);
    const fin = n ? b + 3.7 : e - 0.15;
    const huecos = n ? [[b + 0.15, fin]] : [[b + 0.15, b + 2.5], [b + 2.8, fin]];
    huecos.forEach(([a0, a1]) => {
      ventana('frente', a0, a1, 0.35, 1.15, 1.7, {vidrio: 0x4c5c50, marco: 0x86a884, nx: 2});
      const m = Math.round((a1 - a0) / 0.19);
      for (let q = 1; q < m; q++) {
        const x = a0 + q * (a1 - a0) / m;
        pano('frente', x, x + 0.07, 0.38, 1.12, 1.62, 'metal', 0x8fae8b);
      }
    });
    if (n) {
      // white openwork block screen at the far right end
      pano('frente', b + 3.9, e - 0.1, 0, 1.2, 1.48, 'liso', 0x2f3332);
      rejilla(b + 3.9, e - 0.1, 0, 1.2, 7, 6, (a0, a1, y0, y1, i, j) => {
        if ((i + j) % 2 === 0) pano('frente', a0, a1, y0, y1, 1.46, 'liso', 0xe4e5df);
      }, {margenX: 0, margenY: 0});
    }
  });

  // ---------- Rear facades ----------
  for (let k = 0; k < 5; k++) {
    const y = k === 0 ? 1.2 : Y0 + (k - 1) * H;
    const y0 = y + 1.1, y1 = y + 2.4;
    [[4.3, 6.3], [7.0, 8.4], [9.2, 11.2]].forEach(([a, b], i) => {
      ventana('fondo', a, b, y0, y1, 10.6, {vidrio: vidrios[(k + i) % 5], marco: ALU, nx: 2});
    });
    [[12.8, 14.8], [15.6, 17.0], [17.9, 20.0]].forEach(([a, b], i) => {
      ventana('fondo', a, b, y0, y1, 15, {vidrio: vidrios[(k + i + 2) % 5], marco: ALU, nx: 2});
    });
    ventana('izq', 12, 13.6, y0, y1, 12, {vidrio: vidrios[k % 5], marco: ALU, nx: 2});
  }
  caja(5.2, 6.2, 0, 2.1, 10.55, 10.66, 'metal', 0x5d655f);

  // ---------- Roof ----------
  caja(3.4, 12, YR, YR + 0.3, 10.42, 10.6, 'liso', PATIO);
  caja(12, 20.7, YR, YR + 0.3, 14.82, 15, 'liso', PATIO);
  caja(12, 12.18, YR, YR + 0.3, 10.6, 14.82, 'liso', PATIO);
  caja(20.52, 20.7, YR, YR + 0.3, 1.75, 14.82, 'liso', LATERAL);
  // metal flue near the left wall
  caja(2.25, 2.5, YL, 15.6, 3.6, 3.85, 'metal', 0x55585a);
  caja(2.12, 2.63, 15.6, 15.7, 3.47, 3.98, 'metal', 0x46494b);
  // antenna mast
  caja(9.4, 9.46, YR, 17.3, 3, 3.06, 'metal', 0x5b625f);
  // small roof vent on the right bay
  caja(16.6, 16.95, YR, 15.3, 3.2, 3.55, 'metal', 0x6a6d6c);
}
