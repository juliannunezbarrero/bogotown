export const medidas = { ancho: 4.7, fondo: 5.6, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d4d3, MURO = 0xc3c6c9, JUNTA = 0x9c9a8e, GRIS = 0x85857f;
  const MARCO = 0x4a2f28, VIDRIO = 0x2b3138, ACERO = 0x3a3d42, TEJA = 0x8b6a5a;

  // ---------- Street perimeter wall ----------
  const HM = 2.85;
  caja(0, 4.7, 0, HM, 0, 0.2, 'concreto', MURO);
  caja(0, 4.7, HM, HM + 0.06, -0.03, 0.23, 'concreto', 0x6f6c66);
  caja(0, 4.7, 0, 0.12, -0.02, 0.02, 'concreto', 0x8d8f88);
  for (const x of [0.2, 2.6]) caja(x, x + 0.09, 0, HM, -0.025, 0.02, 'concreto', JUNTA);
  // side walls and yard
  caja(0, 0.15, 0, HM, 0.2, 1.6, 'concreto', MURO);
  caja(4.55, 4.7, 0, HM, 0.2, 1.6, 'concreto', MURO);
  techo(0.15, 4.55, 0.2, 1.6, 0.03, 'concreto', 0x8a8a84);
  // green address plate
  caja(2.74, 3.5, 2.2, 2.4, -0.02, 0.01, 'metal', 0x1f6b45);
  aviso('frente', 2.75, 3.49, 2.21, 2.39, -0.03, '108 - 35', {fondo: 0x1f6b45, tinta: 0xf0f4ee});

  // ---------- Razor wire ----------
  const cy = HM + 0.27, R = 0.24, r = 0.222, N = 10;
  for (let i = 0; i < 17; i++) {
    const cx = 0.27 + i * 0.26;
    for (let k = 0; k < N; k++) {
      const a = k * 2 * Math.PI / N, b = (k + 1) * 2 * Math.PI / N;
      const P = (q, t) => [cx + q * Math.cos(t), cy + q * Math.sin(t), 0.1 + 0.3 * q * Math.sin(t)];
      cuad(P(R, a), P(R, b), P(r, b), P(r, a), 'metal', 0x6a6d72);
    }
  }
  for (const x of [0.02, 1.55, 3.1]) caja(x, x + 0.035, HM, HM + 0.55, 0.08, 0.115, 'metal', ACERO);
  caja(4.62, 4.67, HM, HM + 1.05, 0.07, 0.12, 'metal', ACERO);
  for (const y of [cy - 0.1, cy + 0.12]) caja(0.02, 4.67, y, y + 0.012, 0.09, 0.102, 'metal', ACERO);

  // ---------- Main two-storey white volume (right) ----------
  const F = 1.6, B = 5.5, HT = 5.5;
  caja(1.55, 4.62, 0, HT, F, B, 'liso', BLANCO);
  caja(1.55, 4.62, 2.62, 2.74, F - 0.04, F + 0.02, 'concreto', 0xb0b0aa);
  // projecting eave and roof
  caja(1.4, 4.7, HT, HT + 0.1, F - 0.38, 5.6, 'liso', 0xc4c3bd);
  caja(1.38, 4.7, HT + 0.1, HT + 0.24, F - 0.42, 5.6, 'concreto', GRIS);
  const TR = HT + 0.24;
  for (let i = 0; i < 11; i++) {
    const x = 1.45 + i * 0.3;
    caja(x, x + 0.08, TR, TR + 0.035, F - 0.4, 5.58, 'concreto', 0x77776f);
  }

  // upper brown-framed windows
  const vent = {vidrio: VIDRIO, marco: MARCO, grosor: 0.06, saliente: 0.06};
  ventana('frente', 1.98, 2.98, 4.02, 5.18, F, {...vent, nx: 3, ny: 1});
  ventana('frente', 3.34, 4.42, 4.02, 5.18, F, {...vent, nx: 2, ny: 1});
  caja(1.93, 3.03, 3.95, 4.02, F - 0.09, F + 0.02, 'concreto', 0xa9a8a1);
  caja(3.29, 4.47, 3.95, 4.02, F - 0.09, F + 0.02, 'concreto', 0xa9a8a1);
  // ground floor behind the wall
  ventana('frente', 2.9, 4.3, 0.95, 2.2, F, {...vent, nx: 3, ny: 1});
  caja(1.85, 2.65, 0, 2.15, F - 0.05, F + 0.02, 'liso', MARCO);

  // ---------- Lower volume (left) with pitched roof ----------
  const HL = 4.2, HC = 4.75;
  caja(0.05, 1.55, 0, HL, F, B, 'liso', 0xcac9c4);
  ventana('frente', 0.34, 0.74, 3.42, 3.95, F, {...vent, grosor: 0.05, nx: 2, ny: 1});
  ventana('frente', 0.94, 1.46, 3.38, 3.98, F, {...vent, grosor: 0.05, nx: 3, ny: 1});
  ventana('frente', 0.4, 1.3, 0.95, 2.1, F, {...vent, nx: 2, ny: 1});
  cuad([0.05, HL, F], [0.05, HC, 3.4], [0.05, HC, 3.7], [0.05, HL, B], 'liso', 0xcac9c4);
  caja(0, 1.55, HL - 0.06, HL + 0.02, F - 0.2, F + 0.05, 'concreto', GRIS);
  inclinado(0, 1.55, HL + 0.02, F - 0.2, HC + 0.02, 3.4, 'ladrillo', TEJA);
  techo(0, 1.55, 3.4, 3.7, HC + 0.02, 'ladrillo', 0x7b5c4f);
  inclinado(0, 1.55, HC + 0.02, 3.7, HL + 0.02, 5.58, 'ladrillo', TEJA);
  caja(0, 1.55, HL - 0.06, HL + 0.02, B - 0.05, 5.58, 'concreto', GRIS);

  // ---------- Back (inferred) ----------
  ventana('fondo', 2.0, 2.9, 4.0, 5.1, B, {...vent, nx: 2, ny: 1});
  ventana('fondo', 3.4, 4.3, 4.0, 5.1, B, {...vent, nx: 2, ny: 1});
  ventana('fondo', 3.2, 4.3, 1.0, 2.2, B, {...vent, nx: 2, ny: 1});
  ventana('fondo', 0.4, 1.2, 3.0, 3.9, B, {...vent, nx: 2, ny: 1});
  caja(1.9, 2.7, 0, 2.1, B - 0.02, B + 0.04, 'liso', MARCO);

  // ---------- Roof: water tank on brick base ----------
  const tx = 3.5, tz = 2.7, tr = 0.36, y0 = TR + 0.24, y1 = y0 + 0.72, S = 12;
  caja(3.02, 4.02, TR, y0, 2.25, 3.15, 'ladrillo', 0x7d5140);
  const Q = (k, y, q) => {
    const a = k * 2 * Math.PI / S;
    return [tx + q * Math.cos(a), y, tz + q * Math.sin(a)];
  };
  for (let k = 0; k < S; k++) {
    cuad(Q(k, y0, tr), Q(k + 1, y0, tr), Q(k + 1, y1, tr), Q(k, y1, tr), 'liso', 0x4b5049);
    cuad(Q(k, y1 - 0.09, tr + 0.025), Q(k + 1, y1 - 0.09, tr + 0.025), Q(k + 1, y1, tr + 0.025), Q(k, y1, tr + 0.025), 'liso', 0x3d423d);
  }
  for (let k = 0; k < S; k += 2)
    cuad([tx, y1, tz], Q(k, y1, tr + 0.025), Q(k + 1, y1, tr + 0.025), Q(k + 2, y1, tr + 0.025), 'liso', 0x565b54);
  caja(3.92, 3.96, TR, y0 + 0.4, 2.3, 2.34, 'metal', 0x8b8f92);

  // TV antenna
  const ax = 3.6, az = 3.4;
  caja(ax, ax + 0.03, TR, 7.38, az, az + 0.03, 'metal', 0x6e7276);
  caja(ax - 0.4, ax + 0.4, 7.2, 7.225, az, az + 0.025, 'metal', 0x6e7276);
  for (let i = 0; i < 6; i++) {
    const x = ax - 0.38 + i * 0.15, l = 0.13 + i * 0.025;
    caja(x, x + 0.015, 7.205, 7.22, az - l, az + l, 'metal', 0x6e7276);
  }
}
