export const medidas = { ancho: 6.7, fondo: 30.3, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb27a5c, LAD2 = 0xa66f53, REM = 0x96644c, CON = 0xa3a59c;
  const VID = 0x8d9ba0, PER = 0xd5d7d2, NEG = 0x25282a, CUB = 0x8a8780, BLIND = 0xcfd2ce;

  // ---------- FRONT VOLUME (brick, with recessed concrete and glass bay) ----------
  const H = 7.2, HP = 7.6;
  caja(0.02, 6.6, 0, H, 0.35, 3.95, 'ladrillo', LAD);
  caja(0.02, 3.9, 0, HP, 0, 0.35, 'ladrillo', LAD);
  caja(5.3, 6.6, 0, HP, 0, 0.35, 'ladrillo', LAD);
  caja(3.9, 5.3, 6.55, HP, 0.04, 0.35, 'ladrillo', LAD2);
  // concrete panel below the upper window
  caja(3.9, 5.3, 2.35, 4.6, 0.18, 0.35, 'concreto', CON);
  caja(3.9, 5.3, 4.6, 4.7, 0.08, 0.35, 'concreto', 0xb4b5ad);
  // tall upper window and its dark railing
  ventana('frente', 3.93, 5.27, 4.7, 6.53, 0.33, {vidrio: VID, marco: PER, nx: 2, ny: 1});
  baranda('frente', 3.92, 5.28, 4.7, 0.12, {alto: 0.75, color: NEG, cada: 0.13});
  // ground floor, behind the garden wall
  ventana('frente', 3.93, 5.27, 0.08, 2.33, 0.33, {vidrio: VID, marco: PER, nx: 2, ny: 1});
  ventana('frente', 0.8, 3.1, 0.1, 2.2, 0, {vidrio: VID, marco: PER, nx: 3, ny: 1});
  caja(0.7, 3.2, 2.2, 2.4, -0.05, 0.05, 'concreto', CON);
  // window with pale blinds on the right pier
  ventana('frente', 5.58, 6.32, 2.95, 4.3, 0, {vidrio: BLIND, marco: PER, nx: 1, ny: 6, grosor: 0.05});
  caja(5.5, 6.4, 4.3, 4.5, -0.04, 0.05, 'concreto', CON);
  caja(5.5, 6.4, 2.85, 2.95, -0.05, 0.05, 'concreto', CON);

  // front volume parapet
  caja(0.02, 0.22, H, HP, 0.35, 3.95, 'ladrillo', LAD);
  caja(6.4, 6.6, H, HP, 0.35, 3.95, 'ladrillo', LAD);
  caja(0.22, 6.4, H, HP, 3.75, 3.95, 'ladrillo', LAD);
  techo(0.22, 6.4, 0.35, 3.75, H + 0.02, 'concreto', CUB);
  // brick coping
  caja(0.02, 6.6, HP, HP + 0.08, -0.03, 0.35, 'ladrillo', REM);
  caja(0.02, 0.24, HP, HP + 0.08, 0.35, 3.95, 'ladrillo', REM);
  caja(6.38, 6.6, HP, HP + 0.08, 0.35, 3.95, 'ladrillo', REM);
  caja(0.24, 6.38, HP, HP + 0.08, 3.73, 3.95, 'ladrillo', REM);

  // ---------- LONG BODY, with two side patios ----------
  const M = 6.7, MP = 7.0;
  caja(0.02, 5.25, 0, M, 3.95, 27.7, 'ladrillo', LAD);
  caja(5.25, 6.53, 0, M, 8.95, 15.6, 'ladrillo', LAD);
  caja(5.25, 6.53, 0, M, 20.75, 27.7, 'ladrillo', LAD);
  techo(0.2, 5.1, 3.95, 27.5, M + 0.02, 'concreto', CUB);
  techo(5.1, 6.35, 9.1, 15.45, M + 0.02, 'concreto', CUB);
  techo(5.1, 6.35, 20.9, 27.5, M + 0.02, 'concreto', CUB);

  // body parapets
  caja(0.02, 0.2, M, MP, 3.95, 27.7, 'ladrillo', REM);
  caja(5.07, 5.25, M, MP, 3.95, 8.95, 'ladrillo', REM);
  caja(5.07, 5.25, M, MP, 15.6, 20.75, 'ladrillo', REM);
  const alas = [[8.95, 15.6], [20.75, 27.7]];
  for (const [a, b] of alas) {
    caja(6.35, 6.53, M, MP, a, b, 'ladrillo', REM);
    caja(5.07, 6.35, M, MP, a, a + 0.18, 'ladrillo', REM);
    caja(5.07, 6.35, M, MP, b - 0.18, b, 'ladrillo', REM);
  }

  // patio windows
  const patios = [[4.5, 8.4], [16.1, 20.2]];
  for (const [a, b] of patios) {
    const m = (a + b) / 2;
    ventana('der', a, b, 0.1, 2.3, 5.25, {vidrio: VID, marco: PER, nx: 4, ny: 1});
    ventana('der', a, m - 0.25, 3.5, 5.1, 5.25, {vidrio: BLIND, marco: PER, nx: 2, ny: 1});
    ventana('der', m + 0.25, b, 3.5, 5.1, 5.25, {vidrio: BLIND, marco: PER, nx: 2, ny: 1});
    caja(5.2, 5.3, 5.1, 5.3, a - 0.1, b + 0.1, 'concreto', CON);
  }
  // windows looking into the patios from the wings
  ventana('fondo', 5.5, 6.3, 3.5, 5.0, 3.95, {vidrio: VID, marco: PER});
  ventana('frente', 5.5, 6.3, 3.5, 5.0, 8.95, {vidrio: VID, marco: PER});
  ventana('fondo', 5.5, 6.3, 3.5, 5.0, 15.6, {vidrio: VID, marco: PER});
  ventana('frente', 5.5, 6.3, 3.5, 5.0, 20.75, {vidrio: VID, marco: PER});

  // ---------- REAR VOLUME ----------
  caja(0.02, 5.25, 0, H, 27.7, 30.0, 'ladrillo', LAD);
  techo(0.2, 5.07, 27.9, 29.8, H + 0.02, 'concreto', CUB);
  caja(0.02, 5.25, H, HP, 29.8, 30.0, 'ladrillo', REM);
  caja(0.02, 5.25, H, HP, 27.7, 27.9, 'ladrillo', REM);
  caja(0.02, 0.2, H, HP, 27.9, 29.8, 'ladrillo', REM);
  caja(5.07, 5.25, H, HP, 27.9, 29.8, 'ladrillo', REM);
  // rear facade: garage, entrance door and upper windows
  caja(0.45, 3.15, 0, 2.3, 29.95, 30.05, 'metal', 0x595b59);
  for (let i = 1; i < 6; i++) {
    caja(0.45, 3.15, i * 0.38, i * 0.38 + 0.03, 30.03, 30.07, 'metal', 0x3d403f);
  }
  caja(3.65, 4.65, 0, 2.3, 29.95, 30.05, 'liso', 0x5b4030);
  caja(0.35, 4.75, 2.3, 2.55, 29.95, 30.08, 'concreto', CON);
  ventana('fondo', 0.6, 2.4, 3.6, 5.3, 30.0, {vidrio: VID, marco: PER, nx: 2, ny: 1});
  ventana('fondo', 3.1, 4.7, 3.6, 5.3, 30.0, {vidrio: VID, marco: PER, nx: 2, ny: 1});
  ventana('der', 28.3, 29.4, 3.6, 5.1, 5.25, {vidrio: VID, marco: PER});

  // ---------- ROOF: brick chimneys and skylight ----------
  caja(0.3, 1.1, M, 8.55, 9.6, 10.4, 'ladrillo', LAD2);
  caja(0.24, 1.16, 8.55, 8.7, 9.54, 10.46, 'concreto', CON);
  caja(4.1, 4.8, M, 8.3, 22.0, 22.7, 'ladrillo', LAD2);
  caja(4.04, 4.86, 8.3, 8.42, 21.94, 22.76, 'concreto', CON);
  caja(1.6, 3.6, M, 7.0, 12.0, 14.4, 'concreto', CON);
  techo(1.7, 3.5, 12.1, 14.3, 7.02, 'vidrio', VID);
}
