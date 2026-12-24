export const medidas = { ancho: 20.0, fondo: 33.8, alto: 20.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xad6d4c, BR2 = 0x98593c, OSC = 0x2a2625, MAD = 0x8a4a2c;
  const GRIS = 0x8c8880, CLARO = 0xc9c6bf;
  const VC = 0xb4bcbe, VM = 0x7d898d, VO = 0x465056;
  const H = 15.5, W = 0.7, WR = 1.2, S = 4.0;   // roof edge, left wall plane, right wall plane, bay underside
  const BX0 = 4.4, BX1 = 14.9, EX = 10.8;
  const sill = [2.3, 5.0, 7.7, 10.4, 13.1];

  // ---------- main volumes ----------
  caja(0, EX, 0, S, W, 14, 'ladrillo', BR);
  caja(EX, BX1, 0, S, 5, 14, 'ladrillo', BR2);
  caja(0, BX1, S, H, W, 14, 'ladrillo', BR);
  caja(BX1, 20, 0, H, WR, 14, 'ladrillo', BR);
  caja(BX0, BX1, S, H, 0, W, 'ladrillo', BR);
  // rear: narrower link with light wells, then back block
  caja(3, 17, 0, H, 14, 20, 'ladrillo', BR);
  caja(0, 20, 0, H, 20, 33.8, 'ladrillo', BR);

  // undersides of the bay and the entrance porch
  cuad([BX0, S - 0.01, 0], [EX, S - 0.01, 0], [EX, S - 0.01, W], [BX0, S - 0.01, W], 'liso', 0xb39a84);
  cuad([EX, S - 0.01, 0], [BX1, S - 0.01, 0], [BX1, S - 0.01, 5], [EX, S - 0.01, 5], 'liso', 0xb39a84);

  // ---------- paired windows, left and right wings ----------
  function par(a0, a1, y0, y1, p, reja, tono) {
    const m = (a0 + a1) / 2;
    caja(m - 0.12, m + 0.12, y0, y1, p - 0.04, p + 0.02, 'liso', MAD);
    const o = { vidrio: tono, marco: OSC, nx: reja ? 6 : 2, ny: reja ? 5 : 1 };
    ventana('frente', a0, m - 0.12, y0, y1, p, o);
    ventana('frente', m + 0.12, a1, y0, y1, p, o);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, p - 0.08, p + 0.02, 'ladrillo', BR2);
  }
  const tonos = [VM, VM, VC, VC, VC];
  for (let i = 0; i < 5; i++) {
    par(0.75, 3.8, sill[i], sill[i] + 1.4, W, i === 0, tonos[i]);
    par(15.5, 18.6, sill[i], sill[i] + 1.4, WR, i === 0, i % 2 ? VM : VC);
  }

  // ---------- projecting bay: wide / narrow / narrow / wide ----------
  const cortes = [[4.52, 7.72], [7.86, 9.72], [9.9, 11.76], [11.9, 14.82]];
  const tb = [
    [VO, VM, VC, VO],
    [VO, VM, VC, VC],
    [VC, VC, VM, VO],
    [VC, VC, VM, VC]
  ];
  for (let i = 1; i < 5; i++) {
    const y0 = sill[i] - 0.1, y1 = sill[i] + 1.55;
    cortes.forEach((c, k) => {
      ventana('frente', c[0], c[1], y0, y1, 0, { vidrio: tb[i - 1][k], marco: OSC, grosor: 0.08 });
      if (k < 3) caja(c[1], cortes[k + 1][0], y0, y1, -0.05, 0.02, 'liso', MAD);
    });
    // continuous dark sill and head
    caja(BX0, BX1, y0 - 0.1, y0, -0.1, 0.02, 'liso', OSC);
    caja(BX0, BX1, y1, y1 + 0.06, -0.08, 0.02, 'liso', OSC);
    // glazed corner on the right return
    ventana('der', 0.06, 0.66, y0, y1, BX1, { vidrio: VM, marco: OSC });
    // small vents in the brick bands
    pano('frente', 9.65, 9.95, y1 + 0.3, y1 + 0.55, -0.015, 'liso', 0x6b3c28);
  }
  pano('frente', 6.9, 7.2, 4.35, 4.6, -0.015, 'liso', 0x6b3c28);
  // railing in front of the third-storey right panes
  baranda('frente', 9.9, 14.8, 7.6, -0.08, { alto: 0.55, color: OSC, cada: 0.18 });

  // ---------- ground floor ----------
  ventana('frente', 4.85, 7.95, 2.2, 3.8, W, { vidrio: VO, marco: OSC, nx: 6, ny: 4 });
  caja(7.95, 8.13, 2.2, 3.8, W - 0.05, W + 0.02, 'liso', MAD);
  ventana('frente', 8.13, 10.1, 2.2, 3.8, W, { vidrio: VC, marco: OSC, nx: 2 });
  caja(4.8, 10.15, 2.1, 2.2, W - 0.09, W + 0.02, 'ladrillo', BR2);
  aviso('frente', 9.3, 10.55, 1.55, 2.02, W - 0.02, '54-34', { fondo: BR, tinta: 0x2b1d18 });
  pano('frente', 1.2, 1.85, 1.4, 1.85, W - 0.02, 'metal', 0xb08a48);
  // half-basement vents
  ventana('frente', 1.0, 4.0, 0.75, 1.1, W, { vidrio: 0x25282a, marco: OSC, nx: 6 });
  ventana('frente', 6.6, 7.3, 0.65, 1.15, W, { vidrio: 0x25282a, marco: OSC, nx: 2 });
  // white downpipe at the left edge
  caja(0.06, 0.16, 0, H, W - 0.1, W + 0.02, 'metal', 0xd8d5cf);

  // name on the band above the entrance
  aviso('frente', 10.5, 14.6, 4.15, 4.72, -0.03, 'ALHAMBRA VII', { fondo: BR, tinta: 0x15110f });

  // ---------- recessed entrance ----------
  for (let s = 0; s < 7; s++) {
    caja(EX, BX1, s * 0.17, (s + 1) * 0.17, 1.2 + s * 0.3, 5, 'concreto', 0x9b8f84);
  }
  ventana('frente', 11.3, 13.5, 1.19, 3.6, 5, { vidrio: 0x2f373a, marco: OSC, nx: 3 });
  pano('frente', 13.8, 14.5, 2.2, 3.1, 4.97, 'metal', 0x5a5450);
  // stair handrails
  [12.4, 14.7].forEach(x => {
    caja(x - 0.03, x + 0.03, 0, 1.05, 1.22, 1.28, 'metal', OSC);
    caja(x - 0.03, x + 0.03, 1.15, 2.15, 3.3, 3.36, 'metal', OSC);
    cuad([x, 0.97, 1.25], [x, 1.05, 1.25], [x, 2.15, 3.33], [x, 2.07, 3.33], 'metal', OSC);
    cuad([x, 0.52, 1.25], [x, 0.57, 1.25], [x, 1.67, 3.33], [x, 1.62, 3.33], 'metal', OSC);
  });

  // ---------- glazed attic ----------
  const AZ = 8;
  caja(0.3, BX0, H, 16.95, 0.95, AZ, 'liso', 0x4a4744);
  caja(BX0, 11.2, H, 17.35, 0.25, AZ, 'liso', 0x4a4744);
  caja(0.2, BX0, 16.95, 17.07, 0.8, AZ + 0.1, 'metal', OSC);
  caja(BX0 - 0.1, 11.35, 17.35, 17.5, 0.08, AZ + 0.1, 'metal', OSC);
  rejilla(0.35, 4.35, H + 0.08, 16.9, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.95, { vidrio: i % 2 ? VM : 0x8f9896, marco: OSC });
  }, { margenX: 0.02, margenY: 0 });
  rejilla(4.45, 11.15, H + 0.08, 17.3, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.25, { vidrio: i > 3 ? VC : (i % 2 ? VO : VM), marco: i > 3 ? 0xd0d0cc : OSC });
  }, { margenX: 0.02, margenY: 0 });
  rejilla(1.0, 7.8, H + 0.08, 16.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.3, { vidrio: VM, marco: OSC });
  }, { margenX: 0.03, margenY: 0 });
  rejilla(0.35, 7.8, H + 0.08, 17.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 11.2, { vidrio: VC, marco: OSC });
  }, { margenX: 0.03, margenY: 0 });

  // ---------- roof surfaces, terrace, parapets ----------
  techo(11.2, BX1, 0.2, 14, H + 0.02, 'concreto', 0x9a6a55);
  techo(BX1, 19.8, 1.4, 14, H + 0.02, 'concreto', 0x9a6a55);
  techo(0.2, 11.2, AZ, 14, H + 0.02, 'concreto', GRIS);
  techo(3.2, 16.8, 14, 20, H + 0.02, 'concreto', GRIS);
  techo(0.2, 19.8, 20, 33.6, H + 0.02, 'concreto', GRIS);
  const VB = 0xc3d2d4;
  baranda('frente', 11.4, BX1 - 0.1, H, 0.15, { alto: 0.9, color: 0xb9bdbd, vidrio: VB });
  baranda('der', 0.15, 1.3, H, BX1 - 0.1, { alto: 0.9, color: 0xb9bdbd, vidrio: VB });
  baranda('frente', BX1, 19.8, H, 1.35, { alto: 0.9, color: 0xb9bdbd, vidrio: VB });
  baranda('der', 1.35, 13.9, H, 19.85, { alto: 0.9, color: 0xb9bdbd, vidrio: VB });
  caja(0, 0.2, H, H + 0.5, AZ + 0.2, 14, 'ladrillo', BR);
  caja(0, 0.2, H, H + 0.5, 20, 33.8, 'ladrillo', BR);
  caja(19.8, 20, H, H + 0.5, 20, 33.8, 'ladrillo', BR);
  caja(0.2, 19.8, H, H + 0.5, 33.6, 33.8, 'ladrillo', BR);
  caja(0.2, 3, H, H + 0.5, 20, 20.2, 'ladrillo', BR);
  caja(17, 19.8, H, H + 0.5, 20, 20.2, 'ladrillo', BR);
  caja(3, 3.2, H, H + 0.5, 14, 20, 'ladrillo', BR);
  caja(16.8, 17, H, H + 0.5, 14, 20, 'ladrillo', BR);

  // stair / lift core carrying the water tanks
  caja(8.6, 13.6, H, 18.1, 8.1, 12.5, 'liso', CLARO);
  caja(8.5, 13.7, 18.1, 18.22, 8.0, 12.6, 'concreto', GRIS);
  ventana('der', 9.3, 10.3, H + 0.05, 17.6, 13.6, { vidrio: VO, marco: OSC });
  function tanque(cx, cz, r, y0, y1) {
    const N = 12, inf = [], sup = [];
    for (let i = 0; i < N; i++) {
      const t = i * 2 * Math.PI / N;
      inf.push([cx + r * 0.86 * Math.cos(t), y0, cz + r * 0.86 * Math.sin(t)]);
      sup.push([cx + r * Math.cos(t), y1, cz + r * Math.sin(t)]);
    }
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      cuad(inf[i], inf[j], sup[j], sup[i], 'liso', i % 2 ? 0x2b5078 : 0x274a70);
    }
    for (let i = 1; i < N - 1; i += 2) {
      cuad(sup[0], sup[i], sup[i + 1], sup[(i + 2) % N], 'liso', 0x35618c);
    }
  }
  tanque(10.4, 9.3, 0.95, 18.2, 19.8);
  tanque(12.5, 9.8, 0.8, 18.2, 19.3);
  // TV antenna
  caja(9.0, 9.05, 18.2, 20.6, 8.6, 8.65, 'metal', 0x77797a);
  caja(8.4, 9.7, 20.3, 20.34, 8.6, 8.65, 'metal', 0x77797a);
  for (let k = 0; k < 5; k++) {
    const x = 8.45 + k * 0.29;
    caja(x, x + 0.03, 20.3, 20.34, 8.3, 8.95, 'metal', 0x77797a);
  }

  // ---------- light wells and rear facade ----------
  for (let i = 0; i < 5; i++) {
    const y0 = sill[i], y1 = y0 + 1.4;
    [14.7, 17.5].forEach(z => {
      ventana('izq', z, z + 1.8, y0, y1, 3, { vidrio: VM, marco: OSC, nx: 2 });
      ventana('der', z, z + 1.8, y0, y1, 17, { vidrio: VM, marco: OSC, nx: 2 });
    });
    [[1, 4], [5.6, 9.2], [10.8, 14.4], [16, 19]].forEach((c, k) => {
      ventana('fondo', c[0], c[1], y0, y1, 33.8, { vidrio: (i + k) % 2 ? VM : VC, marco: OSC, nx: 3 });
    });
  }
  ventana('fondo', 9.4, 10.6, 0, 2.1, 33.8, { vidrio: VO, marco: OSC });
}
