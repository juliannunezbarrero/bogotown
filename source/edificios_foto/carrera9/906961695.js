export const medidas = { ancho: 9.9, fondo: 19.2, alto: 9.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0xb9832f, OCRE2 = 0xa87428, CLARO = 0xc9c3b4, VERDE = 0x1f5a41, VERDE2 = 0x17452f;
  const NAR = 0xd9573a, NAR2 = 0xa83c26, VID = 0x33424c, MARCO = 0xd8d6cf, GRIS = 0x8d8b85;
  const X0 = 0.1, X1 = 9.8, ZB = 18.95, H = 8.4;
  const TX = 9.9 / 11.898, TZ = 6.6 / 11.898;
  // Oblique main facade: s = metres along it, d = metres outward
  const F = (s, y, d) => [TX * s - TZ * d, y, 6.96 - TZ * s - TX * d];
  const SA = X0 / TX, SB = X1 / TX;
  const zA = 6.96 - TZ * SA, zB = 6.96 - TZ * SB;
  const plano = (s0, s1, y0, y1, d, m, c) =>
    cuad(F(s0, y0, d), F(s1, y0, d), F(s1, y1, d), F(s0, y1, d), m, c);
  const bloque = (s0, s1, y0, y1, d0, d1, m, c) => {
    plano(s0, s1, y0, y1, d1, m, c);
    cuad(F(s0, y1, d0), F(s1, y1, d0), F(s1, y1, d1), F(s0, y1, d1), m, c);
    cuad(F(s0, y0, d0), F(s1, y0, d0), F(s1, y0, d1), F(s0, y0, d1), m, c);
    cuad(F(s0, y0, d0), F(s0, y0, d1), F(s0, y1, d1), F(s0, y1, d0), m, c);
    cuad(F(s1, y0, d0), F(s1, y0, d1), F(s1, y1, d1), F(s1, y1, d0), m, c);
  };
  const ventObl = (s0, s1, y0, y1, nx, ny) => {
    const g = 0.07;
    plano(s0, s1, y0, y1, 0.025, 'vidrio', VID);
    bloque(s0 - g, s1 + g, y0 - g, y0, 0, 0.09, 'metal', MARCO);
    bloque(s0 - g, s1 + g, y1, y1 + g, 0, 0.09, 'metal', MARCO);
    bloque(s0 - g, s0, y0, y1, 0, 0.07, 'metal', MARCO);
    bloque(s1, s1 + g, y0, y1, 0, 0.07, 'metal', MARCO);
    for (let i = 1; i < nx; i++) {
      const s = s0 + (s1 - s0) * i / nx;
      bloque(s - 0.025, s + 0.025, y0, y1, 0, 0.06, 'metal', MARCO);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      bloque(s0, s1, y - 0.025, y + 0.025, 0, 0.06, 'metal', MARCO);
    }
  };

  // Main massing: rear box plus the front wedge
  caja(X0, X1, 0, H, zA, ZB, 'liso', OCRE);
  plano(SA, SB, 0, H, 0, 'liso', OCRE);
  pano('der', zB, zA, 0, H, X1, 'liso', OCRE2);
  const m = F((SA + SB) / 2, H, 0);
  cuad([X0, H, zA], m, [X1, H, zB], [X1, H, zA], 'concreto', GRIS);
  techo(X0, X1, zA, ZB, H + 0.015, 'concreto', GRIS);

  // Parapets with pale coping
  bloque(SA + 0.1, SB, H - 0.05, 8.65, -0.15, 0.05, 'liso', OCRE);
  bloque(SA + 0.1, SB, 8.65, 8.73, -0.18, 0.1, 'concreto', CLARO);
  caja(X0, X0 + 0.15, H, 8.65, zA, ZB, 'liso', OCRE);
  caja(X0 - 0.05, X0 + 0.18, 8.65, 8.73, zA, ZB, 'concreto', CLARO);
  caja(X1 - 0.15, X1, H, 8.65, zB + 0.1, ZB, 'liso', OCRE2);
  caja(X1 - 0.18, X1 + 0.03, 8.65, 8.73, zB + 0.1, ZB, 'concreto', CLARO);
  caja(X0, X1, H, 8.65, ZB - 0.15, ZB, 'liso', OCRE2);
  caja(X0, X1, 8.65, 8.73, ZB - 0.18, ZB + 0.03, 'concreto', CLARO);

  // Raised rear-left rooftop volume
  caja(X0, 5.6, H, 9.5, 10.6, ZB, 'liso', OCRE);
  caja(X0 - 0.05, 5.7, 9.5, 9.62, 10.45, ZB + 0.05, 'concreto', CLARO);
  ventana('frente', 1.2, 2.8, 8.72, 9.3, 10.6, {vidrio: VID, marco: MARCO, nx: 2});
  pano('frente', 3.8, 4.7, H, 9.42, 10.57, 'metal', 0x6b6a66);

  // Main facade: mostly blank wall, wide windows toward the right end
  ventObl(7.6, 11.3, 6.3, 7.6, 4, 1);
  ventObl(7.6, 11.3, 3.75, 5.1, 4, 1);
  // White security bars, second floor
  for (let i = 0; i <= 18; i++) {
    const s = 7.6 + 3.7 * i / 18;
    plano(s - 0.015, s + 0.015, 3.7, 5.15, 0.11, 'metal', 0xe4e2dc);
  }
  for (let j = 0; j < 3; j++) {
    bloque(7.55, 11.35, 3.72 + j * 0.69, 3.76 + j * 0.69, 0, 0.12, 'metal', 0xe4e2dc);
  }
  // Subtle floor line
  bloque(SA + 0.1, SB, 5.55, 5.63, 0, 0.04, 'liso', OCRE2);

  // Slab above the ground floor
  bloque(0.32, SB, 2.68, 2.86, 0, 0.28, 'concreto', CLARO);
  caja(0.02, X0, 2.68, 2.86, zA, ZB, 'concreto', CLARO);

  // Ground floor: green metal gates
  bloque(0.25, 5.1, 0.08, 2.62, 0, 0.06, 'metal', VERDE);
  for (let i = 0; i <= 16; i++) {
    const s = 0.28 + 4.75 * i / 16;
    const w = i % 4 === 0 ? 0.05 : 0.02;
    bloque(s, s + w, 0.08, 2.62, 0.06, i % 4 === 0 ? 0.13 : 0.09, 'metal', VERDE2);
  }
  bloque(0.25, 5.1, 1.3, 1.37, 0.06, 0.12, 'metal', VERDE2);
  bloque(0.25, 5.1, 2.1, 2.16, 0.06, 0.12, 'metal', VERDE2);

  // Ground floor: orange frontage with doors and barred panes
  bloque(5.3, SB - 0.05, 0, 2.66, 0, 0.08, 'liso', NAR);
  for (let k = 0; k < 4; k++) {
    const a = 5.55 + k * 1.55, b = a + 1.3;
    bloque(a - 0.05, b + 0.05, 0.08, 2.4, 0.08, 0.11, 'metal', NAR2);
    plano(a + 0.05, b - 0.05, 0.15, 1.05, 0.13, 'metal', NAR);
    plano(a + 0.05, b - 0.05, 1.15, 2.3, 0.13, 'vidrio', VID);
    for (let i = 1; i < 5; i++) {
      const s = a + 0.05 + 1.2 * i / 5;
      plano(s - 0.02, s + 0.02, 1.15, 2.3, 0.15, 'metal', NAR);
    }
    bloque(a + 0.05, b - 0.05, 1.7, 1.75, 0.11, 0.16, 'metal', NAR);
  }
  bloque(8.52, 8.57, 0.9, 1.3, 0.08, 0.17, 'metal', 0x3a3a3a);

  // Left side: window stack near the corner and others toward the back
  const zs = [[7.6, 9.0], [11.6, 13.0], [15.4, 17.2]];
  for (let i = 0; i < 3; i++) {
    const a = zs[i][0], b = zs[i][1];
    ventana('izq', a, b, 6.3, 7.6, X0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', a, b, i === 0 ? 4.45 : 3.8, 5.1, X0, {vidrio: VID, marco: MARCO, nx: 2});
  }
  pano('izq', zA + 0.1, 14.5, 0.08, 2.62, X0 - 0.03, 'metal', VERDE);
  for (let i = 0; i <= 14; i++) {
    const z = zA + 0.12 + 7.35 * i / 14;
    caja(0.03, X0, 0.08, 2.62, z, z + 0.05, 'metal', VERDE2);
  }
  caja(0.03, X0, 1.3, 1.37, zA + 0.1, 14.5, 'metal', VERDE2);

  // Back: plain service facade
  for (let f = 0; f < 3; f++) {
    const y = [1.1, 3.85, 6.35][f];
    ventana('fondo', 1.3, 2.9, y, y + 1.2, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 6.8, 8.4, y, y + 1.2, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }
  pano('fondo', 4.3, 5.3, 0, 2.15, ZB + 0.03, 'metal', VERDE2);

  // Rooftop water tank on a plinth
  caja(7.0, 8.6, H, 8.6, 14.5, 16.1, 'concreto', GRIS);
  caja(7.2, 8.4, 8.6, 9.5, 14.7, 15.9, 'liso', 0x3b4246);
}
