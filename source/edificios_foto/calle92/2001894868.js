export const medidas = { ancho: 19, fondo: 34.5, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0694a, BR2 = 0xa35f43, CON = 0x8f8a80, CONL = 0xa8a398, NEG = 0x23262b;
  const GL = 0x5f7078, GLC = 0x9aa6a6, MAR = 0x4a4a46, PIZ = 0x555b63, VERDE = 0x55703a, CLARO = 0xb9ab9c;
  const pisos = [7.0, 10.2, 13.5, 16.6];
  const alt = [2.6, 2.6, 2.5, 2.3];

  // ---------- Base and main volumes ----------
  caja(4, 18.6, 0, 3.2, 4.2, 33.6, 'ladrillo', BR);
  caja(4, 18.6, 3.2, 6.6, 5.4, 33.6, 'ladrillo', BR);
  caja(12.2, 18.6, 3.2, 6.6, 4.2, 5.4, 'ladrillo', BR);
  caja(4, 4.7, 3.2, 6.6, 3.6, 5.4, 'ladrillo', BR);
  caja(4, 18.6, 6.6, 19.3, 3.6, 18, 'ladrillo', BR);
  caja(4, 18.6, 6.6, 19.3, 18, 33.6, 'ladrillo', CLARO);
  techo(4.1, 18.5, 18, 33.5, 19.32, 'concreto', CON);

  // ---------- Left side yard wall with fence ----------
  caja(0, 4, 0, 7.2, 4.6, 34, 'ladrillo', BR2);
  caja(0, 4, 7.2, 7.35, 4.5, 34, 'concreto', CONL);
  baranda('frente', 0.05, 3.95, 7.35, 4.65, {alto: 1.2, color: NEG, cada: 0.2});
  baranda('izq', 4.7, 33.9, 7.35, 0.1, {alto: 1.2, color: NEG, cada: 0.6});
  aviso('frente', 1.5, 3.5, 5.0, 5.5, 4.57, 'EDIFICIO', {fondo: BR2, tinta: 0x2a2320});

  // ---------- Front planters, stairs, entrance terrace ----------
  caja(0, 2, 0, 1.9, 1.3, 4.6, 'ladrillo', BR);
  caja(2, 4.5, 0, 1.9, 0.4, 4.6, 'ladrillo', BR);
  techo(0.2, 1.95, 1.5, 4.5, 1.93, 'liso', VERDE);
  techo(2.0, 4.3, 0.6, 3.5, 1.93, 'liso', VERDE);
  const ns = 14;
  for (let i = 0; i < ns; i++) {
    const z0 = 0.4 + i * 0.27;
    caja(4.5, 6.9, 0, 0.9 + (i + 1) * 2.3 / ns, z0, z0 + 0.27, 'concreto', 0xb09a80);
  }
  caja(4.5, 6.9, 0, 3.2, 4.18, 5.4, 'concreto', 0xa08c76);
  caja(6.9, 13.5, 0, 1.6, 0.4, 2.5, 'ladrillo', BR);
  caja(6.9, 13.5, 1.6, 1.7, 0.4, 0.65, 'ladrillo', BR2);
  techo(7.0, 13.4, 0.65, 2.5, 1.63, 'liso', VERDE);
  caja(6.9, 12.9, 0, 2.7, 2.5, 4.2, 'ladrillo', BR);
  techo(7.0, 12.8, 2.6, 4.15, 2.73, 'liso', VERDE);
  caja(17.7, 18.95, 0, 1.1, 0.4, 4.2, 'ladrillo', BR);
  techo(17.8, 18.85, 0.6, 4.1, 1.13, 'liso', VERDE);
  baranda('izq', 0.6, 4.0, 1.9, 4.42, {alto: 1.6, color: NEG, cada: 0.25});

  // Entrance: dark recessed hall
  pano('frente', 4.7, 12.2, 3.2, 6.6, 5.38, 'liso', 0x2b2523);
  for (let i = 0; i < 4; i++) {
    const a = 4.95 + i * 0.85;
    caja(a, a + 0.78, 3.2, 5.9, 5.28, 5.4, 'liso', 0x3a2a24);
  }
  ventana('frente', 8.7, 12.0, 3.3, 6.2, 5.38, {vidrio: 0x2f383c, marco: NEG, nx: 3, ny: 1});
  caja(8.35, 8.65, 3.2, 6.6, 4.9, 5.4, 'liso', NEG);

  // First floor long window
  ventana('frente', 12.4, 14.4, 3.75, 6.1, 4.2, {vidrio: GLC, marco: MAR, nx: 2, ny: 1});
  ventana('frente', 14.4, 16.9, 3.75, 6.1, 4.2, {vidrio: GLC, marco: MAR, nx: 2, ny: 1});
  ventana('frente', 16.9, 18.4, 3.75, 6.1, 4.2, {vidrio: GLC, marco: MAR, nx: 2, ny: 1});

  // Garage
  pano('frente', 13.9, 17.5, 0, 2.6, 4.17, 'metal', 0x1d1f22);
  caja(13.7, 13.9, 0, 2.8, 3.95, 4.2, 'liso', NEG);
  caja(17.5, 17.7, 0, 2.8, 3.95, 4.2, 'liso', NEG);
  caja(13.7, 17.7, 2.6, 2.8, 3.95, 4.2, 'liso', NEG);
  for (let i = 1; i < 8; i++) {
    const a = 13.9 + i * 0.45;
    caja(a - 0.03, a + 0.03, 0, 2.6, 4.1, 4.2, 'metal', 0x34373b);
  }
  aviso('frente', 14.9, 15.6, 1.5, 1.85, 4.08, 'GARAJE', {fondo: 0xe6e2d8, tinta: 0x222222});

  // ---------- Projecting central brick mass ----------
  caja(7.4, 9.5, 6.8, 20.8, 2.5, 3.6, 'ladrillo', BR);
  caja(14.1, 16.4, 6.8, 20.5, 2.5, 3.6, 'ladrillo', BR);
  caja(9.5, 14.1, 16.3, 20.3, 2.5, 3.6, 'ladrillo', BR);
  caja(7.4, 9.5, 20.8, 20.88, 2.45, 3.6, 'ladrillo', BR2);
  caja(14.1, 16.4, 20.5, 20.58, 2.45, 3.6, 'ladrillo', BR2);
  caja(9.5, 14.1, 20.3, 20.38, 2.45, 3.6, 'ladrillo', BR2);
  // Concrete beam and oblique soffit
  caja(4, 18.6, 6.4, 6.8, 3.4, 5.4, 'concreto', CON);
  caja(9.5, 14.1, 6.6, 7.0, 2.5, 3.6, 'concreto', CONL);
  inclinado(7.4, 16.4, 6.8, 2.5, 6.4, 3.4, 'concreto', CON);

  // Central glazed column
  caja(9.5, 14.1, 7.0, 16.3, 3.15, 3.6, 'liso', NEG);
  for (let k = 0; k < 3; k++) {
    const y = pisos[k] + 0.15, t = pisos[k] + alt[k];
    ventana('frente', 9.6, 11.8, y, t, 3.15, {vidrio: GL, marco: MAR, nx: 2, ny: 1});
    ventana('frente', 11.8, 14.0, y, t, 3.15, {vidrio: k === 2 ? GL : GLC, marco: MAR, nx: 2, ny: 1});
    caja(9.5, 14.1, t + 0.05, t + 0.15, 3.05, 3.15, 'metal', 0x3a3d42);
  }

  // Top storey: small bay window and plain window
  caja(9.2, 10.95, 17.2, 17.5, 1.85, 2.5, 'concreto', CONL);
  caja(9.25, 10.9, 17.5, 19.1, 1.95, 2.5, 'concreto', CON);
  caja(9.2, 10.95, 19.1, 19.25, 1.85, 2.5, 'concreto', CONL);
  inclinado(9.2, 10.95, 19.25, 1.85, 19.6, 2.5, 'concreto', CONL);
  ventana('frente', 9.32, 10.83, 17.55, 19.05, 1.95, {vidrio: GL, marco: CONL, grosor: 0.09});
  ventana('izq', 2.02, 2.46, 17.55, 19.05, 9.25, {vidrio: GL, marco: CONL, grosor: 0.05});
  ventana('der', 2.02, 2.46, 17.55, 19.05, 10.9, {vidrio: GL, marco: CONL, grosor: 0.05});
  ventana('frente', 11.7, 13.55, 17.4, 18.9, 2.5, {vidrio: 0x3f4c52, marco: NEG, nx: 2, ny: 1});

  // ---------- Lateral glazed bays ----------
  caja(4.65, 7.4, 6.8, 19.0, 3.25, 3.6, 'liso', NEG);
  caja(16.4, 18.6, 6.8, 19.0, 3.25, 3.6, 'liso', NEG);
  caja(18.6, 18.7, 6.8, 19.0, 3.25, 6.0, 'liso', NEG);
  for (let k = 0; k < 4; k++) {
    const y = pisos[k], t = y + alt[k];
    const v = k % 2 ? GL : GLC;
    ventana('frente', 4.72, 7.35, y, t, 3.25, {vidrio: k === 2 ? GLC : GL, marco: MAR, nx: 3, ny: 2});
    ventana('frente', 16.45, 18.6, y, t, 3.25, {vidrio: v, marco: MAR, nx: 2, ny: 2});
    ventana('der', 3.35, 5.9, y, t, 18.7, {vidrio: v, marco: MAR, nx: 2, ny: 2});
    caja(4.65, 7.4, y - 0.12, y - 0.02, 3.13, 3.25, 'metal', 0x3a3d42);
    caja(16.4, 18.7, y - 0.12, y - 0.02, 3.13, 3.25, 'metal', 0x3a3d42);
  }

  // ---------- Terraces on level 6 ----------
  caja(3.7, 7.4, 18.95, 19.4, 2.5, 7, 'concreto', CON);
  caja(16.4, 18.9, 18.95, 19.4, 2.5, 7, 'concreto', CON);
  baranda('frente', 3.75, 7.4, 19.4, 2.6, {alto: 0.95, color: 0x3b3d40, cada: 0.6});
  baranda('izq', 2.6, 6.9, 19.4, 3.78, {alto: 0.95, color: 0x3b3d40, cada: 0.6});
  baranda('frente', 16.4, 18.85, 19.4, 2.6, {alto: 0.95, color: 0x3b3d40, cada: 0.6});
  baranda('der', 2.6, 6.9, 19.4, 18.82, {alto: 0.95, color: 0x3b3d40, cada: 0.6});

  // ---------- Penthouse ----------
  caja(4.1, 7.8, 19.3, 21.9, 4.8, 18, 'concreto', CON);
  caja(14.9, 18.4, 19.3, 21.9, 4.8, 18, 'concreto', CON);
  caja(4.0, 7.8, 21.7, 22.0, 4.5, 18.1, 'concreto', CONL);
  caja(14.9, 18.5, 21.7, 22.0, 4.5, 18.1, 'concreto', CONL);
  caja(4.05, 4.65, 19.3, 21.7, 4.5, 6, 'ladrillo', BR);
  ventana('frente', 4.8, 7.6, 19.45, 21.5, 4.8, {vidrio: 0x5b86a3, marco: MAR, nx: 3, ny: 1});
  ventana('frente', 15.8, 18.2, 19.45, 21.5, 4.8, {vidrio: GL, marco: MAR, nx: 2, ny: 1});
  // Dark clad central body
  caja(7.8, 14.9, 19.3, 22.5, 4.8, 17, 'liso', PIZ);
  caja(7.7, 15.0, 22.5, 22.65, 4.7, 17.1, 'metal', 0x3c4046);
  for (let i = 1; i < 11; i++) {
    const y = 19.6 + i * 0.27;
    caja(7.8, 14.9, y, y + 0.03, 4.77, 4.8, 'metal', 0x444a52);
  }
  ventana('frente', 9.2, 10.7, 19.5, 21.9, 4.75, {vidrio: 0x6793ad, marco: MAR, nx: 2, ny: 1});

  // Arched dormer window
  const cx = 12.2, r = 1.05, ri = 0.92, ye = 21.15, yb = 19.3, zf = 4.0, zb = 4.8, N = 12;
  const MA = 0x7b7d7c;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    cuad([cx + ri * c0, yb, zf], [cx + ri * c1, yb, zf], [cx + ri * c1, ye + ri * s1, zf], [cx + ri * c0, ye + ri * s0, zf], 'vidrio', GL);
    cuad([cx + ri * c0, ye + ri * s0, zf - 0.04], [cx + ri * c1, ye + ri * s1, zf - 0.04], [cx + r * c1, ye + r * s1, zf - 0.04], [cx + r * c0, ye + r * s0, zf - 0.04], 'metal', MA);
    cuad([cx + r * c0, ye + r * s0, zf - 0.04], [cx + r * c1, ye + r * s1, zf - 0.04], [cx + r * c1, ye + r * s1, zb], [cx + r * c0, ye + r * s0, zb], 'metal', PIZ);
  }
  caja(cx - r, cx - ri, yb, ye, zf - 0.04, zb, 'metal', MA);
  caja(cx + ri, cx + r, yb, ye, zf - 0.04, zb, 'metal', MA);
  caja(cx - 0.03, cx + 0.03, yb, ye + ri, zf - 0.04, zf + 0.02, 'metal', MA);
  caja(cx - ri, cx + ri, ye - 0.03, ye + 0.03, zf - 0.04, zf + 0.02, 'metal', MA);

  // Clusters of black flue pipes
  for (let i = 0; i < 4; i++) {
    const h = 23.6 - i * 0.17;
    caja(7.75 + i * 0.29, 7.95 + i * 0.29, 19.3, h, 4.1, 4.3, 'metal', 0x1c1f24);
    caja(13.6 + i * 0.29, 13.8 + i * 0.29, 19.3, 23.1 + i * 0.16, 4.1, 4.3, 'metal', 0x1c1f24);
  }
  caja(7.7, 8.9, 21.6, 21.7, 4.05, 4.8, 'metal', NEG);
  caja(13.5, 14.75, 21.6, 21.7, 4.05, 4.8, 'metal', NEG);

  // ---------- Left side ----------
  for (let k = 0; k < 4; k++) {
    const y = pisos[k] + 0.6, t = pisos[k] + alt[k] - 0.1;
    ventana('izq', 5.2, 6.8, y, t, 4, {vidrio: GL, marco: MAR, nx: 2, ny: 1});
    ventana('izq', 9.5, 12.5, y, t, 4, {vidrio: GL, marco: MAR, nx: 3, ny: 1});
    ventana('izq', 14.2, 16.8, y, t, 4, {vidrio: GL, marco: MAR, nx: 2, ny: 1});
    for (let j = 0; j < 3; j++) {
      const a = 19.3 + j * 4.8;
      ventana('izq', a, a + 3.4, y + 0.2, t, 4, {vidrio: 0x46545b, marco: MAR, nx: 4, ny: 1});
    }
    // ---------- Right side ----------
    for (let j = 0; j < 5; j++) {
      const a = 8.2 + j * 5;
      ventana('der', a, a + 2.4, y, t, 18.6, {vidrio: GL, marco: MAR, nx: 2, ny: 1});
    }
    // Floor bands
    caja(3.94, 4, pisos[k] - 0.3, pisos[k] - 0.1, 18, 33.6, 'concreto', CONL);
  }
  ventana('izq', 7.5, 10.5, 19.8, 21.4, 4.1, {vidrio: GL, marco: MAR, nx: 3, ny: 1});
  ventana('izq', 12.5, 15.5, 19.8, 21.4, 4.1, {vidrio: GL, marco: MAR, nx: 3, ny: 1});
  ventana('der', 7.5, 10.5, 19.8, 21.4, 18.4, {vidrio: GL, marco: MAR, nx: 3, ny: 1});
  ventana('der', 12.5, 15.5, 19.8, 21.4, 18.4, {vidrio: GL, marco: MAR, nx: 3, ny: 1});

  // ---------- Back ----------
  rejilla(4.6, 18.0, 6.8, 19.1, 4, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 33.6, {vidrio: GL, marco: MAR, nx: 3, ny: 1});
  }, {margenX: 0.45, margenY: 0.55});
  rejilla(4.6, 18.0, 3.4, 6.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 33.6, {vidrio: GL, marco: MAR, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0.4});
  ventana('fondo', 5, 7.4, 19.5, 21.5, 18, {vidrio: GL, marco: MAR, nx: 2, ny: 1});
  ventana('fondo', 15.4, 17.9, 19.5, 21.5, 18, {vidrio: GL, marco: MAR, nx: 2, ny: 1});
  ventana('fondo', 9, 13.7, 19.5, 21.7, 17, {vidrio: GL, marco: MAR, nx: 4, ny: 1});

  // ---------- Rear roof parapets and lift housing ----------
  caja(4, 4.2, 19.3, 20.2, 18, 33.6, 'ladrillo', CLARO);
  caja(18.4, 18.6, 19.3, 20.2, 18, 33.6, 'ladrillo', CLARO);
  caja(4.2, 18.4, 19.3, 20.2, 33.4, 33.6, 'ladrillo', CLARO);
  caja(9.5, 13, 19.3, 21.8, 22, 26, 'ladrillo', BR2);
  caja(9.4, 13.1, 21.8, 21.95, 21.9, 26.1, 'concreto', CONL);
}
