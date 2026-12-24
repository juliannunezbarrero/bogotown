export const medidas = { ancho: 13, fondo: 24, alto: 12.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x77767a, CLARO = 0xbab6b1, LADO = 0x838186, OSCURO = 0x56575d;
  const MARCO = 0x4b4238, VID = 0x30353a, PERSIANA = 0x8f9291, BRONCE = 0x51493a;
  const W = 13, F = 0.4, ZM = 14, H = 11.6, HB = 12.6;

  // ---------- Main volumes ----------
  caja(0, W, 0, 11.3, F, ZM, 'concreto', GRIS);
  caja(0, W, 0, HB - 0.3, ZM, 24, 'concreto', LADO);

  // Side wall finishes: light plaster on the left, dark cladding on the right
  pano('izq', F, ZM, 0, 11.3, -0.005 + 0.005, 'concreto', LADO);
  caja(W - 0.03, W, 0, 11.3, F + 0.02, ZM, 'liso', OSCURO);

  // Front volume parapets and roof
  caja(0, W, 11.3, H, F, F + 0.2, 'concreto', GRIS);
  caja(0, 0.2, 11.3, H, F + 0.2, ZM, 'concreto', LADO);
  caja(W - 0.2, W, 11.3, H, F + 0.2, ZM, 'liso', OSCURO);
  techo(0.2, W - 0.2, F + 0.2, ZM, 11.32, 'concreto', 0x8b8984);

  // Taller rear volume parapets and roof
  caja(0, W, HB - 0.3, HB, ZM, ZM + 0.2, 'concreto', LADO);
  caja(0, W, HB - 0.3, HB, 23.8, 24, 'concreto', LADO);
  caja(0, 0.2, HB - 0.3, HB, ZM + 0.2, 23.8, 'concreto', LADO);
  caja(W - 0.2, W, HB - 0.3, HB, ZM + 0.2, 23.8, 'liso', OSCURO);
  techo(0.2, W - 0.2, ZM + 0.2, 23.8, HB - 0.28, 'concreto', 0x8b8984);

  // ---------- Light pillar rising above the roof ----------
  caja(5.1, 6.2, 0, 12.8, 0, 1.3, 'concreto', CLARO);
  caja(5.2, 6.1, 11.3, 12.45, 1.3, 2.3, 'concreto', GRIS);
  caja(5.1, 6.3, 12.8, 12.9, 0, 1.4, 'concreto', CLARO);
  caja(5.12, 6.3, 12.45, 12.57, 1.3, 2.4, 'liso', OSCURO);
  pano('der', 1.45, 2.15, 11.85, 12.35, 6.11, 'liso', 0x303135);

  // ---------- Light E-shaped frame on the right ----------
  caja(9.1, 10.2, 0, 9.05, 0, F, 'concreto', CLARO);
  const bandas = [[2.45, 3.45], [5.25, 6.25], [8.05, 9.05]];
  for (const [y0, y1] of bandas) {
    caja(10.2, 12.45, y0, y1, 0, F, 'concreto', CLARO);
    caja(2.35, 5.1, y0, y1, 0, F, 'concreto', CLARO);
  }

  // Grey spandrels in the centre bay, recessed between pillar and pier
  for (const [y0, y1] of bandas) {
    caja(6.2, 9.1, y0, y1, 0.25, F, 'concreto', GRIS);
  }

  // Projecting grey lintel along the top floor
  caja(2.0, 5.1, 10.9, 11.55, 0.08, F, 'concreto', GRIS);
  caja(6.2, 12.3, 10.9, 11.55, 0.08, F, 'concreto', GRIS);
  caja(0, 5.1, H, H + 0.06, F - 0.04, F + 0.24, 'metal', 0x4d4e53);
  caja(6.2, W, H, H + 0.06, F - 0.04, F + 0.24, 'metal', 0x4d4e53);

  // ---------- Upper-floor windows ----------
  const pisos = [[3.5, 5.2], [6.3, 8.0]];
  for (const [y0, y1] of pisos) {
    // Left bay: large pane plus a narrow side pane
    ventana('frente', 2.6, 4.45, y0, y1, F, {vidrio: VID, marco: MARCO});
    ventana('frente', 4.45, 5.08, y0, y1, F, {vidrio: VID, marco: MARCO});
    // Centre bay
    ventana('frente', 6.22, 8.45, y0, y1, F, {vidrio: VID, marco: MARCO});
    ventana('frente', 8.45, 9.08, y0, y1, F, {vidrio: VID, marco: MARCO});
    // Right bay
    ventana('frente', 10.22, 11.6, y0, y1, F, {vidrio: VID, marco: MARCO});
    ventana('frente', 11.6, 12.1, y0, y1, F, {vidrio: VID, marco: MARCO});
  }

  // Top floor: blinds behind the left window, long strip on the right
  ventana('frente', 2.6, 4.45, 9.1, 10.88, F, {vidrio: PERSIANA, marco: MARCO});
  ventana('frente', 4.45, 5.08, 9.1, 10.88, F, {vidrio: 0x6d706f, marco: MARCO});
  for (let i = 1; i < 9; i++) {
    const y = 9.15 + i * 0.185;
    pano('frente', 2.7, 4.38, y, y + 0.035, F - 0.05, 'liso', 0xaaa9a5);
  }
  ventana('frente', 6.22, 7.6, 9.1, 10.88, F, {vidrio: 0x9a9890, marco: MARCO});
  ventana('frente', 7.6, 9.3, 9.1, 10.88, F, {vidrio: 0x85847d, marco: MARCO});
  ventana('frente', 9.3, 11.35, 9.1, 10.88, F, {vidrio: 0x8d8c85, marco: MARCO});
  ventana('frente', 11.35, 12.1, 9.1, 10.88, F, {vidrio: 0x77786f, marco: MARCO});

  // ---------- Continuous vertical glazed strip on the left ----------
  const tira = [[0.3, 2.4], [3.3, 5.2], [6.2, 8.0], [9.2, 10.9]];
  for (let i = 0; i < tira.length; i++) {
    const [y0, y1] = tira[i];
    ventana('frente', 1.0, 1.9, y0, y1, F, {vidrio: VID, marco: MARCO, nx: 2});
    if (i < tira.length - 1) {
      ventana('frente', 1.0, 1.9, y1, tira[i + 1][0], F, {vidrio: BRONCE, marco: MARCO});
    }
  }

  // ---------- Sale signs on the second-floor windows ----------
  aviso('frente', 3.45, 4.35, 4.3, 4.85, F - 0.07, 'VENDO', {fondo: 0xe9e5df, tinta: 0xc3282d});
  aviso('frente', 3.3, 4.75, 3.92, 4.24, F - 0.07, '3176406245', {fondo: 0xf0eee8, tinta: 0x222222});
  aviso('frente', 7.2, 7.95, 4.38, 4.7, F - 0.07, 'VENDO', {fondo: 0xe6dcd2, tinta: 0xc3282d});
  aviso('frente', 7.2, 7.95, 4.08, 4.38, F - 0.07, 'OFICINAS', {fondo: 0xc3392f, tinta: 0xf2eee6});
  aviso('frente', 10.65, 11.4, 4.38, 4.7, F - 0.07, 'VENDO', {fondo: 0xe6dcd2, tinta: 0xc3282d});
  aviso('frente', 10.65, 11.4, 4.08, 4.38, F - 0.07, 'OFICINAS', {fondo: 0xc3392f, tinta: 0xf2eee6});

  // ---------- Ground floor ----------
  caja(2.35, 5.1, 0, 0.12, 0, F, 'concreto', 0x9a9690);
  ventana('frente', 2.6, 3.7, 0.12, 2.4, F, {vidrio: VID, marco: MARCO});
  ventana('frente', 3.7, 5.05, 0.12, 2.4, F, {vidrio: VID, marco: MARCO, nx: 2});
  caja(3.6, 3.65, 0.9, 1.5, F - 0.12, F, 'metal', 0xb5b5b2);
  ventana('frente', 6.25, 9.05, 0.1, 2.4, F, {vidrio: 0x25282a, marco: MARCO, nx: 4});
  ventana('frente', 10.25, 12.1, 0.5, 2.4, F, {vidrio: VID, marco: MARCO, nx: 2});
  caja(10.2, 12.45, 0, 0.45, 0.1, F, 'concreto', CLARO);

  // ---------- Left side: blank wall with one small window ----------
  ventana('izq', 9.2, 9.9, 3.9, 4.5, 0.07, {vidrio: VID, marco: 0xa9a9a6});

  // ---------- Back facade (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y0 = 0.9 + f * 2.8;
    rejilla(0.8, 12.2, y0, y0 + 1.6, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 23.94, {vidrio: VID, marco: MARCO, nx: 2});
      pano('fondo', a0 + 0.07, a1 - 0.07, b0 + 0.07, b1 - 0.07, 24, 'vidrio', VID);
    }, {margenX: 0.35, margenY: 0});
  }

  // ---------- Rooftop details ----------
  caja(8.6, 10.6, 11.3, 12.2, 9.5, 11.5, 'concreto', LADO);
  techo(8.6, 10.6, 9.5, 11.5, 12.21, 'concreto', 0x8b8984);
  caja(3.0, 4.2, HB - 0.3, HB + 0.1, 18, 19.2, 'metal', 0x9b9d9d);
}
