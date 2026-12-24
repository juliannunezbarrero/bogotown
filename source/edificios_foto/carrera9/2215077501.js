export const medidas = { ancho: 19.8, fondo: 8.3, alto: 10.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xa99b7e, TAN2 = 0x94876c, BLANCO = 0xd3d6db, LAD = 0xb5694a, LAD2 = 0x9a5540;
  const GRIS = 0x77756f, NEGRO = 0x1d2022, VID = 0x2c3640, MARCO = 0x30343a;
  const F = 0.3, R = 19.35, B = 8.3, H = 8.1, T = 8.35;

  // ---------- main volumes ----------
  caja(2.7, R, 0, H, F, B, 'concreto', TAN);
  caja(0, 2.7, 0, 7.6, 2.8, B, 'concreto', BLANCO);
  techo(2.7, R, F, B, H + 0.01, 'concreto', 0x85827a);
  techo(0, 2.7, 2.8, B, 7.61, 'concreto', 0x85827a);

  // parapets
  caja(2.7, R, H, T, F, F + 0.16, 'concreto', TAN2);
  caja(2.7, 2.86, H, T, F + 0.16, B, 'concreto', TAN2);
  caja(R - 0.16, R, H, T, F + 0.16, B, 'liso', BLANCO);
  caja(2.86, R - 0.16, H, T, B - 0.16, B, 'concreto', TAN2);
  caja(0, 2.7, 7.6, 7.8, 2.8, 2.95, 'liso', BLANCO);
  caja(0, 0.15, 7.6, 7.8, 2.95, B, 'liso', BLANCO);
  caja(0.15, 2.7, 7.6, 7.8, B - 0.15, B, 'liso', BLANCO);

  // ---------- blank front wall: stains, joints, pipe ----------
  const fp = (x0, x1, y0, y1, z, c) => pano('frente', x0, x1, y0, y1, z, 'liso', c);
  fp(2.7, R, 0, 0.5, F - 0.01, 0x877b64);
  for (let i = 0; i < 26; i++) {
    const x = 2.9 + i * 0.62;
    const l = 0.18 + ((i * 7) % 5) * 0.09;
    fp(x, x + 0.22 + (i % 3) * 0.1, H - l, H + 0.15, F - 0.008, 0x8d8068);
  }
  fp(13.66, 13.8, 4.3, 8.0, F - 0.01, 0x9a9484);
  caja(10.35, 10.47, 3.1, 7.7, F - 0.1, F, 'liso', 0xc5b99f);
  caja(10.3, 10.52, 7.55, 7.75, F - 0.12, F, 'liso', 0x8c6d55);
  fp(18.3, 18.55, 6.65, 7.35, F - 0.012, 0xb98468);
  fp(18.33, 18.43, 6.75, 7.4, F - 0.018, 0xcfc4ae);

  // small irregular opening near the right end
  fp(17.62, 18.24, 4.3, 5.25, F - 0.01, 0xc3b69b);
  ventana('frente', 17.72, 18.12, 4.42, 5.14, F - 0.012, {vidrio: 0x23282c, marco: 0x6f6759, grosor: 0.05, saliente: 0.03});

  // ---------- graffiti ----------
  const letra = (x, y, w, h, s, borde, relleno, claro) => {
    const q = (a, b, c, d, z, col) => cuad(
      [x + a * w, y + b * h, z], [x + c * w, y + b * h, z],
      [x + c * w + s, y + d * h, z], [x + a * w + s, y + d * h, z], 'liso', col);
    q(-0.05, -0.05, 1.05, 1.05, F - 0.015, borde);
    q(0.05, 0.05, 0.95, 0.95, F - 0.023, relleno);
    q(0.34, 0.16, 0.5, 0.42, F - 0.031, borde);
    q(0.42, 0.58, 0.68, 0.78, F - 0.031, borde);
    q(0.12, 0.7, 0.24, 0.9, F - 0.031, claro);
    q(0.72, 0.12, 0.8, 0.5, F - 0.031, claro);
  };
  const yr = [0, 0.14, -0.08, 0.1, -0.04, 0.12, 0.02];
  for (let i = 0; i < 7; i++)
    letra(3.0 + i * 0.96, 2.05 + yr[i], 0.86, 1.2 + yr[6 - i], (i % 2 ? 0.14 : -0.1), 0x4a2f3a, 0xc9808a, 0xe0aeb2);
  for (let i = 0; i < 5; i++)
    letra(14.3 + i * 0.86, 2.0 + yr[i], 0.76, 1.15 + yr[i + 1], (i % 2 ? -0.12 : 0.14), 0x25272a, 0xaaa9a5, 0xd2d1cc);
  // faded yellow burger
  const hb = [[11.1, 12.5, 2.3, 2.55], [10.95, 12.65, 2.62, 2.8], [10.95, 12.65, 2.87, 3.05], [11.05, 12.55, 3.12, 3.35], [11.3, 12.3, 3.35, 3.55]];
  for (let i = 0; i < hb.length; i++)
    fp(hb[i][0], hb[i][1], hb[i][2], hb[i][3], F - 0.015, i === 1 ? 0xb8a5a0 : 0xc4ad68);

  // ---------- discs and cylinders ----------
  const plato = (cx, cy, cz, r, col) => {
    const n = 10;
    for (let i = 0; i < n; i += 2) {
      const p = k => {
        const a = k * Math.PI * 2 / n;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a), cz + r * 0.25 * Math.sin(a)];
      };
      cuad([cx, cy, cz], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  };
  // white dish on the front wall, by the corner
  caja(18.86, 18.92, 4.0, 4.06, -0.12, F, 'metal', 0x8b8d8e);
  plato(18.89, 4.05, -0.1, 0.36, 0xd9d8d2);
  // dark dish on the roof, left
  caja(4.27, 4.33, H, 8.85, 1.97, 2.03, 'metal', 0x4a4c4e);
  plato(4.3, 8.8, 1.96, 0.38, 0x33373b);

  // ---------- white side facade (three storeys) ----------
  pano('der', F, B, 0, H, R + 0.01, 'liso', BLANCO);
  caja(R, R + 0.09, 2.8, H, F + 0.02, F + 0.12, 'liso', 0xeceded);
  caja(R, R + 0.05, 5.38, 5.48, F + 0.12, B, 'liso', 0xbfc3c9);
  const cols = [[0.75, 2.75, 3], [3.85, 5.05, 2], [6.0, 8.0, 3]];
  for (let k = 0; k < 2; k++) {
    const y0 = k ? 6.15 : 3.5;
    for (let i = 0; i < 3; i++) {
      const c = cols[i];
      caja(R, R + 0.06, y0 - 0.32, y0 - 0.06, c[0], c[1], 'ladrillo', LAD2);
      caja(R, R + 0.13, y0 - 0.06, y0, c[0] - 0.06, c[1] + 0.06, 'concreto', 0xb9b7b2);
      ventana('der', c[0], c[1], y0, y0 + 1.45, R + 0.012, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.07, nx: c[2], ny: 2});
    }
  }
  // slab / canopy above the ground floor
  caja(R, 19.7, 2.68, 2.82, F, B, 'liso', 0xe4e5e6);
  caja(R, 19.62, 2.42, 2.68, 3.2, B, 'liso', 0x3f6fa8);
  // ground floor: shopfront, entrance and shutter
  pano('der', F, B, 0, 0.35, R + 0.02, 'concreto', 0x85847f);
  ventana('der', 0.7, 2.75, 0.55, 2.3, R + 0.02, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(R, R + 0.07, 0, 2.3, 3.35, 4.45, 'metal', 0x4b5158);
  ventana('der', 3.5, 4.3, 1.35, 2.15, R + 0.07, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.03});
  caja(R, R + 0.05, 0, 2.38, 5.0, 8.0, 'metal', 0x8e959c);
  for (let i = 0; i < 11; i++)
    caja(R + 0.05, R + 0.08, 0.1 + i * 0.2, 0.15 + i * 0.2, 5.0, 8.0, 'metal', 0x727980);

  // ---------- set-back white section, left ----------
  // Mostly hidden in the photos: its glazing is inferred. It is enlarged to storey height
  // to supply the required street-facing glass, because the visible front wall is blank.
  pano('frente', 0, 2.7, 0, 7.6, 2.79, 'liso', BLANCO);
  for (let k = 0; k < 3; k++) {
    const y0 = 0.1 + k * 2.5;
    caja(0.06, 2.64, y0 - 0.08, y0, 2.68, 2.8, 'concreto', 0xb9b7b2);
    ventana('frente', 0.1, 2.6, y0, y0 + 2.36, 2.785, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  }

  // ---------- rooftop: left brick room with corrugated roof ----------
  caja(5.9, 10.1, H, 10.25, 0.7, 4.6, 'ladrillo', LAD);
  caja(5.7, 10.3, 10.25, 10.33, 0.5, 4.8, 'metal', 0x4b4643);
  for (let i = 0; i < 23; i++)
    caja(5.74 + i * 0.2, 5.84 + i * 0.2, 10.33, 10.39, 0.5, 4.8, 'metal', 0x5a5450);
  caja(5.88, 10.12, 9.1, 9.16, 0.68, 4.62, 'concreto', 0xa58470);

  // ---------- rooftop: right brick rooms ----------
  caja(11.6, 14.0, H, 9.45, 3.2, B, 'ladrillo', LAD);
  caja(11.5, 14.0, 9.45, 9.54, 3.1, B, 'concreto', 0x8a5a4a);
  caja(14.0, R, H, 10.0, 3.7, B, 'ladrillo', LAD);
  caja(13.9, R + 0.1, 10.0, 10.12, 3.6, B, 'concreto', 0x7d5145);
  caja(R, R + 0.02, T, 8.5, 3.7, B, 'concreto', 0xb9b7b2);
  caja(R - 0.3, R + 0.025, 8.5, 10.0, 3.68, 3.95, 'concreto', 0xa9a49a);

  // ---------- water tank stand and tanks ----------
  caja(13.4, 15.6, H, 9.55, 1.8, 3.4, 'concreto', GRIS);
  caja(13.3, 15.7, 9.55, 9.68, 1.7, 3.5, 'concreto', 0x9b978d);
  for (let i = 0; i < 5; i++)
    fp(13.65 + i * 0.36, 13.87 + i * 0.36, 8.75 + (i % 2) * 0.1, 9.25 + (i % 2) * 0.1, 1.79, 0x4c4d4d);
  const cil = (cx, cz, r0, r1, y0, y1, col) => {
    const n = 12;
    const p = (k, r, y) => {
      const a = k * Math.PI * 2 / n;
      return [cx + r * Math.cos(a), y, cz + r * Math.sin(a)];
    };
    for (let i = 0; i < n; i++)
      cuad(p(i, r0, y0), p(i + 1, r0, y0), p(i + 1, r1, y1), p(i, r1, y1), 'liso', col);
    for (let i = 0; i < n; i += 2)
      cuad([cx, y1, cz], p(i, r1, y1), p(i + 1, r1, y1), p(i + 2, r1, y1), 'liso', col);
  };
  const tanques = [[13.95, 2.5], [15.02, 2.75]];
  for (let i = 0; i < 2; i++) {
    const t = tanques[i];
    cil(t[0], t[1], 0.42, 0.5, 9.68, 10.6, NEGRO);
    cil(t[0], t[1], 0.53, 0.53, 10.52, 10.64, 0x2b2f31);
    cil(t[0], t[1], 0.5, 0.18, 10.64, 10.8, NEGRO);
  }
  caja(15.58, 15.64, 9.6, 10.7, 2.2, 2.26, 'metal', 0xb9bbbb);

  // sloping light slab coming down from the tank stand
  cuad([15.6, 9.62, 1.9], [17.7, H, 1.9], [17.7, H, 3.2], [15.6, 9.62, 3.2], 'concreto', 0xc4bfb2);
  cuad([15.6, 9.44, 1.9], [17.45, H, 1.9], [17.7, H, 1.9], [15.6, 9.62, 1.9], 'concreto', 0xb0aa9c);
  cuad([15.6, 9.44, 3.2], [17.45, H, 3.2], [17.7, H, 3.2], [15.6, 9.62, 3.2], 'concreto', 0xb0aa9c);

  // ---------- back: blank party wall with slab lines ----------
  for (let k = 1; k < 3; k++)
    pano('fondo', 0, R, k * 2.7, k * 2.7 + 0.18, B, 'concreto', TAN2);
}
