export const medidas = { ancho: 31.1, fondo: 26.9, alto: 32.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa9653f, LD = 0x8d5135, LA = 0xae6844, M = 0x33302c, TUBO = 0x6e4030;
  const OSC = 0x465157, MED = 0x7f8c90, CLA = 0xc3cbca, GRIS = 0x8a857c;
  const F = 0.1, N = 2.1;            // front plane, recess plane
  const B0 = 4.2, H = 2.7, NP = 9;   // first upper floor, storey height, upper storeys
  const R = B0 + H * NP;             // roof 28.5
  const P = R + 0.7;                 // parapet top
  const S = 0.8, T = 2.4;            // sill and head within a storey
  const base = i => B0 + H * i;

  // ---------- main volumes ----------
  caja(1, 27, 0, R, N, 15, 'ladrillo', L);
  caja(1, 12.6, 0, R, 15, 20.9, 'ladrillo', L);
  caja(20, 27, 0, R, 15, 15.7, 'ladrillo', L);
  caja(24, 27, 0, R, 15.7, 16.9, 'ladrillo', L);
  caja(0.1, 1, 0, R, 4, 8, 'ladrillo', L);
  // front layer
  caja(0.9, 5, 0, R, F, N, 'ladrillo', L);
  caja(8.5, 10.5, 0, R, F, N, 'ladrillo', L);
  caja(10.5, 16.4, 0, B0, F, N, 'ladrillo', L);
  caja(22.2, 25.3, B0, R, F, N, 'ladrillo', L);
  caja(16.3, 16.55, B0, R, F, N, 'ladrillo', L);
  // recessed ground floor under the overhang
  caja(16.4, 27, 0, B0, 1.3, N, 'ladrillo', LD);

  // ---------- brick bands of the living-room bays ----------
  for (let i = 0; i <= NP; i++) {
    const y0 = i === 0 ? B0 : base(i - 1) + T;
    const y1 = i === NP ? R : base(i) + S;
    caja(10.5, 22.2, y0, y1, F, N, 'ladrillo', L);
  }

  // ---------- bays: 0 = glazed, 1 = recessed balcony (bottom to top) ----------
  const izqB = [1, 0, 0, 0, 1, 1, 0, 1, 0];
  const derB = [1, 0, 1, 1, 0, 1, 0, 1, 0];
  const c1 = [CLA, MED, MED, MED, CLA, OSC, MED, MED, MED];
  const c2 = [OSC, CLA, OSC, MED, OSC, OSC, CLA, OSC, OSC];
  const c3 = [OSC, MED, OSC, OSC, CLA, OSC, CLA, OSC, MED];
  const c4 = [MED, MED, CLA, MED, CLA, MED, MED, OSC, OSC];
  const vidriada = (a0, a1, y0, y1, col, nx) => {
    caja(a0, a1, y0, y1, F + 0.03, N, 'liso', 0x4b3a31);
    ventana('frente', a0 + 0.02, a1 - 0.02, y0, y1, F, {vidrio: col, marco: M, nx: nx, ny: 1});
  };
  const balcon = (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.15, a1 - 0.15, y0, y1 - 0.1, N, {vidrio: OSC, marco: M, nx: 3, ny: 1});
    baranda('frente', a0, a1, y0, F + 0.08, {alto: 0.42, color: M, vidrio: 0x87969a});
  };
  for (let i = 0; i < NP; i++) {
    const y0 = base(i) + S, y1 = base(i) + T;
    vidriada(10.5, 13.1, y0, y1, c1[i], 3);
    if (izqB[i]) balcon(13.1, 16.3, y0, y1);
    else vidriada(13.1, 16.3, y0, y1, c2[i], 2);
    if (derB[i]) balcon(16.55, 20.2, y0, y1);
    else vidriada(16.55, 20.2, y0, y1, c3[i], 3);
    vidriada(20.2, 22.2, y0, y1, c4[i], 2);
    if (i < 3) ventana('frente', 22.8, 24.75, y0, y1, F, {vidrio: i === 2 ? CLA : MED, marco: M, nx: 2, ny: 1});
  }

  // ---------- slot with small windows (x 5..8.5) ----------
  caja(5, 8.5, R - 0.45, R, F, N, 'ladrillo', L);
  for (let i = -1; i < NP; i++) {
    const y0 = (i < 0 ? 1.2 : base(i) + 0.85), y1 = y0 + 1.35;
    ventana('der', 0.6, 1.7, y0, y1, 5, {vidrio: i % 3 === 1 ? CLA : MED, marco: M});
    ventana('frente', 5.6, 6.95, y0 + 0.15, y1, N, {vidrio: OSC, marco: M, nx: 2, ny: 1});
    ventana('frente', 7.4, 8.15, y0, y1, N, {vidrio: MED, marco: M});
  }

  // ---------- left glazed corner ----------
  for (let i = 0; i <= NP; i++) {
    const y0 = i === 0 ? 0 : base(i - 1) + T;
    const y1 = i === NP ? R : base(i) + S;
    caja(0.1, 1, y0, y1, F, 4, 'ladrillo', L);
    if (i < NP) {
      const a = base(i) + S, b = base(i) + T;
      caja(0.25, 1, a, b, 0.25, 4, 'vidrio', 0xb4c2c5);
      caja(0.2, 0.3, a, b, 0.2, 0.3, 'metal', M);
      caja(0.2, 0.28, a, b, 2.1, 2.18, 'metal', M);
      caja(0.2, 0.95, a, a + 0.07, 0.2, 4, 'metal', M);
    }
  }

  // ---------- right glazed corner, above the annex ----------
  caja(25.3, 27, B0, base(3) + S, F, N, 'ladrillo', L);
  for (let i = 3; i < NP; i++) {
    const a = base(i) + S, b = base(i) + T;
    const y1 = i === NP - 1 ? R : base(i + 1) + S;
    caja(25.3, 27, b, y1, F, N, 'ladrillo', L);
    caja(25.3, 26.88, a, b, F + 0.12, N, 'vidrio', i < 5 ? CLA : MED);
    caja(26.82, 26.93, a, b, F + 0.07, F + 0.18, 'metal', M);
    caja(26.05, 26.12, a, b, F + 0.07, F + 0.16, 'metal', M);
    caja(25.3, 25.38, a, b, F + 0.05, F + 0.16, 'metal', M);
    caja(25.3, 26.93, a, a + 0.07, F + 0.05, N, 'metal', M);
    caja(25.3, 26.93, b - 0.07, b, F + 0.05, N, 'metal', M);
  }

  // ---------- lower annex with terrace ----------
  const AF = -0.25, AT = base(3), AP = AT + 0.95;
  caja(27, 30.9, 0, B0, 1.3, 17.7, 'ladrillo', LD);
  caja(27, 30.9, B0, AT, N, 17.7, 'ladrillo', LA);
  caja(25.1, 30.9, B0, AT, AF, N, 'ladrillo', LA);
  caja(25.1, 30.9, AT, AT + 0.7, AF, F, 'ladrillo', LA);
  caja(27, 30.9, AT, AP, AF, F, 'ladrillo', LA);
  caja(30.65, 30.9, AT, AP, F, 17.7, 'ladrillo', LA);
  caja(27, 30.65, AT, AP, 17.45, 17.7, 'ladrillo', LA);
  caja(27, 30.9, AP, AP + 0.07, AF, F, 'concreto', LD);
  techo(27, 30.65, F, 17.45, AT + 0.02, 'concreto', 0x9a6a54);
  for (let i = 0; i < 3; i++) {
    const b = base(i);
    ventana('frente', 25.55, 27.15, b + 1.4, b + 2.05, AF, {vidrio: OSC, marco: M, nx: 2, ny: 1});
    ventana('frente', 27.7, 30.4, b + 0.8, b + 2.35, AF, {vidrio: i === 1 ? CLA : MED, marco: M, nx: 3, ny: 1});
  }

  // barrel canopy over the terrace
  const cx = 28.95, rx = 1.95, ys = AP + 0.45, rise = 1.5, seg = 10, za = 0.3, zb = 6.5;
  const px = k => cx - rx * Math.cos(Math.PI * k / seg);
  const py = k => ys + rise * Math.sin(Math.PI * k / seg);
  for (let k = 0; k < seg; k++) {
    cuad([px(k), py(k), za], [px(k + 1), py(k + 1), za], [px(k + 1), py(k + 1), zb], [px(k), py(k), zb], 'liso', 0x7b6350);
    for (let j = 0; j < 4; j++) {
      const z = za + (zb - za) * j / 3;
      cuad([px(k), py(k) + 0.03, z], [px(k + 1), py(k + 1) + 0.03, z], [px(k + 1), py(k + 1) - 0.13, z], [px(k), py(k) - 0.13, z], 'metal', 0x3d342c);
    }
  }
  for (let j = 0; j < 4; j++) {
    const z = za + (zb - za) * j / 3;
    caja(30.78, 30.88, AT, ys + 0.05, z - 0.05, z + 0.05, 'metal', 0x4a4035);
    caja(27, 27.1, AT, ys + 0.05, z - 0.05, z + 0.05, 'metal', 0x4a4035);
    caja(27, 30.88, ys - 0.04, ys + 0.04, z - 0.03, z + 0.03, 'metal', 0x4a4035);
  }
  caja(30.8, 30.9, ys - 0.06, ys + 0.06, za, zb, 'metal', 0x4a4035);
  caja(27, 27.1, ys - 0.06, ys + 0.06, za, zb, 'metal', 0x4a4035);

  // ---------- ground floor ----------
  ventana('frente', 9.2, 12, 1.9, 3.75, F, {vidrio: OSC, marco: M, nx: 4, ny: 1});
  ventana('frente', 12.4, 16.2, 1.9, 3.75, F, {vidrio: CLA, marco: M, nx: 4, ny: 1});
  ventana('frente', 1.8, 4, 1.4, 2.9, F, {vidrio: MED, marco: M, nx: 2, ny: 1});
  ventana('frente', 18.8, 22.2, 3.35, 4.05, 1.3, {vidrio: OSC, marco: M, nx: 4, ny: 1});
  ventana('frente', 22.8, 24.9, 3.35, 4.05, 1.3, {vidrio: OSC, marco: M, nx: 3, ny: 1});
  ventana('frente', 28.6, 30.3, 0, 2.5, 1.3, {vidrio: OSC, marco: M, nx: 2, ny: 1});
  caja(22.3, 22.7, 0, B0, 0.5, 1.3, 'ladrillo', LD);
  caja(25.2, 25.6, 0, B0, 0.3, 1.3, 'ladrillo', LD);
  pano('frente', 16.4, 30.9, 0, 0.4, 1.28, 'concreto', 0x7d6a5e);

  // ---------- downpipes ----------
  caja(9.2, 9.3, 0, R, F - 0.09, F, 'metal', TUBO);
  caja(4.75, 4.84, 0, R, F - 0.09, F, 'metal', TUBO);
  caja(24.95, 25.05, B0, AT + 0.8, F - 0.09, F, 'metal', TUBO);
  caja(24.95, 25.25, AT + 0.75, AT + 0.85, F - 0.09, F, 'metal', TUBO);
  caja(25.15, 25.25, AT + 0.75, R, F - 0.09, F, 'metal', TUBO);

  // ---------- right side of the tower ----------
  for (let i = 3; i < NP; i++) {
    const b = base(i);
    ventana('der', 5, 6.1, b + 0.55, b + 2.35, 27, {vidrio: OSC, marco: M, nx: 2, ny: 1});
    ventana('der', 6.5, 7.6, b + 0.55, b + 2.35, 27, {vidrio: MED, marco: M, nx: 2, ny: 1});
    ventana('der', 10.2, 11.5, b + 1.6, b + 2.15, 27, {vidrio: OSC, marco: M, nx: 2, ny: 1});
    ventana('der', 14, 15.5, b + 0.8, b + 2.2, 27, {vidrio: MED, marco: M, nx: 2, ny: 1});
  }

  // ---------- left side and back (inferred) ----------
  for (let i = 0; i < NP; i++) {
    const y0 = base(i) + 0.85, y1 = base(i) + 2.3;
    ventana('izq', 9.6, 11.4, y0, y1, 1, {vidrio: MED, marco: M, nx: 2, ny: 1});
    ventana('izq', 13.2, 14.2, y0 + 0.5, y1, 1, {vidrio: OSC, marco: M});
    ventana('izq', 16.6, 18.8, y0, y1, 1, {vidrio: MED, marco: M, nx: 2, ny: 1});
    ventana('fondo', 2, 4.6, y0, y1, 20.9, {vidrio: MED, marco: M, nx: 3, ny: 1});
    ventana('fondo', 5.8, 6.9, y0 + 0.5, y1, 20.9, {vidrio: OSC, marco: M});
    ventana('fondo', 8.3, 11.4, y0, y1, 20.9, {vidrio: MED, marco: M, nx: 3, ny: 1});
    ventana('fondo', 14, 15.6, y0, y1, 15, {vidrio: OSC, marco: M, nx: 2, ny: 1});
    ventana('fondo', 17, 18.8, y0, y1, 15, {vidrio: MED, marco: M, nx: 2, ny: 1});
    ventana('fondo', 21, 23, y0, y1, 15.7, {vidrio: MED, marco: M, nx: 2, ny: 1});
  }

  // ---------- roof and parapets ----------
  techo(1, 27, F, 15, R + 0.02, 'concreto', GRIS);
  techo(1, 12.6, 15, 20.9, R + 0.02, 'concreto', GRIS);
  const e = 0.25;
  const pret = (x0, x1, z0, z1) => {
    caja(x0, x1, R, P, z0, z1, 'ladrillo', L);
    caja(x0, x1, P, P + 0.06, z0, z1, 'concreto', LD);
  };
  pret(0.1, 27, F, F + e);
  pret(0.1, 0.1 + e, F + e, 8);
  pret(0.1 + e, 1, 8 - e, 8);
  pret(1, 1 + e, 8, 20.9);
  pret(1 + e, 12.6, 20.9 - e, 20.9);
  pret(12.6 - e, 12.6, 15, 20.9 - e);
  pret(12.6, 20, 15 - e, 15);
  pret(20, 24, 15.7 - e, 15.7);
  pret(24, 27, 16.9 - e, 16.9);
  pret(27 - e, 27, F + e, 16.9 - e);

  // rooftop volumes: front block with chimneys, higher block at the back right
  caja(14.6, 21.2, R, R + 2.2, 1.8, 7, 'ladrillo', LD);
  techo(14.6, 21.2, 1.8, 7, R + 2.22, 'concreto', GRIS);
  caja(16, 17.4, R + 2.2, R + 2.65, 2, 3.4, 'ladrillo', LD);
  caja(17.9, 18.6, R + 2.2, R + 3.4, 1.9, 2.6, 'ladrillo', L);
  caja(15, 15.4, R + 2.2, R + 2.8, 2.2, 2.6, 'ladrillo', L);
  caja(20.5, 26.98, R, R + 3.3, 8.6, 15.6, 'ladrillo', L);
  techo(20.5, 26.98, 8.6, 15.6, R + 3.32, 'concreto', GRIS);
  caja(20.5, 26.98, R + 3.3, R + 3.7, 8.6, 8.85, 'ladrillo', L);
  caja(26.73, 26.98, R + 3.3, R + 3.7, 8.85, 15.6, 'ladrillo', L);
  caja(20.5, 26.73, R + 3.3, R + 3.7, 15.35, 15.6, 'ladrillo', L);
  caja(20.5, 20.75, R + 3.3, R + 3.7, 8.85, 15.35, 'ladrillo', L);
  caja(23.5, 26.98, R, R + 1.5, 5.2, 8.6, 'ladrillo', L);
  ventana('der', 10.2, 11.5, R + 1.5, R + 2.05, 26.98, {vidrio: OSC, marco: M, nx: 2, ny: 1});
}
