export const medidas = { ancho: 15.9, fondo: 11.8, alto: 11.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb9a67f, BEIGE2 = 0xad9a75, LADO = 0xb8ad95, JUNTA = 0x8d7d5f;
  const CAFE = 0x46302a, NEGRO = 0x202226, NEGRO2 = 0x2b2d32, PERSIANA = 0x17181b;
  const VID = 0x6f7f84, VOSC = 0x3a4448, MARCO = 0x3b302b, BLANCO = 0xd9d8d0;

  // box with a visible underside, for projecting parts
  const vol = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  const XL = 0.05, XR = 15.85, ZB = 11.65;
  const B0 = 4.2, B1 = 13.0;      // central projecting bay
  const ZI = 0.85, ZD = 1.2;      // wall planes of left/centre and right wing
  const ZV = 0.38, ZF = 0.12;     // bay window plane and bay band plane
  const YB = 3.1;                 // top of the ground floor

  // ---------- Main volumes ----------
  caja(XL, B1, 0, YB, ZI, ZB, 'liso', NEGRO);
  caja(B1, XR, 0, YB, ZD, ZB, 'liso', NEGRO);
  caja(XL, B1, YB, 10.8, ZI, ZB, 'concreto', BEIGE);
  caja(B1, XR, YB, 10.8, ZD, ZB, 'concreto', BEIGE);
  vol(B0, B1, YB, 10.8, ZV, ZI + 0.05, 'concreto', BEIGE);

  // Side and back walls at ground level are masonry, not black cladding
  pano('der', ZD + 0.25, ZB, 0, YB, XR + 0.01, 'concreto', LADO);
  pano('der', ZD + 0.02, ZB, YB, 10.8, XR + 0.01, 'concreto', LADO);
  pano('izq', ZI + 0.25, ZB, 0, YB, XL - 0.01, 'ladrillo', 0x9a5f45);
  pano('fondo', XL, XR, 0, YB, ZB + 0.01, 'concreto', LADO);

  // Slab lines on the side walls
  for (const y of [3.1, 5.85, 8.5]) {
    pano('der', ZD + 0.02, ZB, y, y + 0.09, XR + 0.02, 'liso', 0x9c917a);
    pano('izq', ZI + 0.02, ZB, y, y + 0.09, XL - 0.02, 'liso', JUNTA);
  }

  // ---------- Bay: horizontal bands ----------
  vol(B0 - 0.04, B1 + 0.04, YB, 4.2, ZF, ZI, 'concreto', BEIGE);
  vol(B0 - 0.04, B1 + 0.04, 5.9, 6.95, ZF, ZI, 'concreto', BEIGE);
  vol(B0 - 0.04, B1 + 0.04, 10.42, 11.12, ZF, ZI, 'concreto', BEIGE);
  // brown sills and lintels
  vol(B0 - 0.04, B1 + 0.04, 4.2, 4.27, ZF, ZI, 'liso', CAFE);
  vol(B0 - 0.04, B1 + 0.04, 6.95, 7.02, ZF, ZI, 'liso', CAFE);
  vol(B0 - 0.06, B1 + 0.06, 8.5, 8.85, 0.02, ZI, 'liso', CAFE);
  vol(B0 - 0.08, B1 + 0.08, 11.12, 11.35, 0.02, ZI + 0.2, 'liso', CAFE);

  // ---------- Bay: windows on three floors ----------
  const pisos = [[4.27, 5.88], [7.02, 8.48], [8.85, 10.4]];
  pisos.forEach(([y0, y1], k) => {
    // left group: narrow light, large pane, barred casement
    ventana('frente', 4.35, 5.15, y0, y1, ZV, {vidrio: VID, marco: MARCO});
    ventana('frente', 5.15, 7.65, y0, y1, ZV, {vidrio: VID, marco: MARCO});
    ventana('frente', 7.65, 8.45, y0, y1, ZV, {vidrio: VOSC, marco: MARCO, ny: 2});
    // right group: casement, large pane, narrow light
    ventana('frente', 8.75, 9.45, y0, y1, ZV, {vidrio: VID, marco: MARCO});
    ventana('frente', 9.45, 11.95, y0, y1, ZV, {vidrio: VID, marco: MARCO});
    ventana('frente', 11.95, 12.85, y0, y1, ZV, {vidrio: VID, marco: MARCO});
    // light grille over the lower part of the casement
    const zg = ZV - 0.075;
    const reja = (a0, a1, b0, b1, nx, ny) => {
      for (let i = 0; i <= nx; i++) {
        const x = a0 + (a1 - a0) * i / nx;
        pano('frente', x - 0.012, x + 0.012, b0, b1, zg, 'metal', BLANCO);
      }
      for (let j = 0; j <= ny; j++) {
        const y = b0 + (b1 - b0) * j / ny;
        pano('frente', a0, a1, y - 0.012, y + 0.012, zg, 'metal', BLANCO);
      }
    };
    if (k < 2) reja(7.74, 8.36, y0 + 0.08, y0 + 0.8, 4, 4);
    else {
      reja(5.2, 8.4, y0 + 0.06, y1 - 0.06, 20, 7);
      reja(9.5, 12.8, y0 + 0.06, y1 - 0.06, 20, 7);
    }
  });
  // blank white panel hung on the band, and small lamp box
  pano('frente', 5.5, 6.65, 6.12, 6.78, ZF - 0.02, 'liso', 0xdedbd0);
  caja(9.3, 9.5, 3.2, 3.5, ZF - 0.1, ZF + 0.02, 'metal', 0x6b665c);

  // ---------- Left wing ----------
  const alas = [[4.35, 5.7], [7.0, 8.3], [9.0, 10.3]];
  alas.forEach(([y0, y1]) => {
    ventana('frente', 2.3, 4.08, y0, y1, ZI, {vidrio: VOSC, marco: MARCO, nx: 3});
    vol(2.22, 4.12, y0 - 0.08, y0, ZI - 0.1, ZI + 0.02, 'concreto', BEIGE2);
  });
  // ---------- Right wing ----------
  alas.forEach(([y0, y1], k) => {
    ventana('frente', 13.12, 14.5, y0, y1, ZD, {vidrio: VOSC, marco: MARCO, nx: k === 0 ? 3 : 2});
    vol(13.06, 14.58, y0 - 0.08, y0, ZD - 0.1, ZD + 0.02, 'concreto', BEIGE2);
  });
  baranda('frente', 13.14, 14.48, 7.0, ZD - 0.08, {alto: 0.6, color: 0x1c1c1c, cada: 0.15});

  // Concrete panel joints on the wings
  for (const y of [4.25, 5.85, 6.9, 8.5, 10.4]) {
    pano('frente', XL, 2.2, y, y + 0.03, ZI - 0.01, 'liso', JUNTA);
    pano('frente', 14.6, XR, y, y + 0.03, ZD - 0.01, 'liso', JUNTA);
  }
  // Cable run above the ground floor
  caja(XL, B0, 3.2, 3.27, ZI - 0.05, ZI + 0.02, 'liso', 0x24221f);
  caja(B1, XR, 3.32, 3.37, ZD - 0.05, ZD + 0.02, 'liso', 0x24221f);

  // ---------- Parapets and roof ----------
  caja(XL, B0, 10.8, 11.0, ZI, ZI + 0.2, 'concreto', BEIGE);
  caja(XL, B0, 11.0, 11.18, ZI - 0.04, ZI + 0.24, 'liso', CAFE);
  caja(B1, XR, 10.8, 11.0, ZD, ZD + 0.2, 'concreto', BEIGE);
  caja(B1, XR + 0.03, 11.0, 11.18, ZD - 0.04, ZD + 0.24, 'liso', CAFE);
  caja(XR - 0.2, XR, 10.8, 11.0, ZD + 0.2, ZB, 'concreto', LADO);
  caja(XR - 0.22, XR + 0.03, 11.0, 11.1, ZD + 0.24, ZB, 'liso', CAFE);
  caja(XL, XL + 0.2, 10.8, 11.1, ZI + 0.2, ZB, 'concreto', BEIGE2);
  caja(XL + 0.2, XR - 0.2, 10.8, 11.1, ZB - 0.2, ZB, 'concreto', LADO);
  techo(XL + 0.2, XR - 0.2, ZD + 0.24, ZB - 0.2, 10.82, 'concreto', 0x77736b);
  caja(9.6, 10.6, 10.8, 11.05, 6, 7, 'metal', 0x8b8d8c);

  // ---------- Ground floor ----------
  const zg = ZI;
  // black cladding pilasters
  for (const [a, b] of [[XL, 0.75], [3.75, 4.75], [8.35, 9.0], [12.35, 13.0]])
    caja(a, b, 0, YB, zg - 0.1, zg + 0.02, 'liso', NEGRO2);
  caja(XL, B1, 2.55, YB, zg - 0.07, zg + 0.02, 'liso', NEGRO2);
  // left shopfront
  caja(0.75, 3.75, 0, 0.3, zg - 0.06, zg + 0.02, 'liso', NEGRO2);
  ventana('frente', 0.8, 3.7, 0.3, 2.5, zg, {vidrio: 0x56636a, marco: 0x15161a, nx: 2});
  // central roller shutter
  pano('frente', 4.75, 8.35, 0, 2.55, zg - 0.01, 'metal', PERSIANA);
  for (let i = 1; i < 17; i++)
    pano('frente', 4.75, 8.35, i * 0.15, i * 0.15 + 0.025, zg - 0.02, 'metal', 0x303238);
  // right shopfront with letting sign
  caja(9.0, 12.35, 0, 0.3, zg - 0.06, zg + 0.02, 'liso', NEGRO2);
  ventana('frente', 9.05, 12.3, 0.3, 2.5, zg, {vidrio: 0x56636a, marco: 0x15161a, nx: 2});
  aviso('frente', 10.8, 12.0, 1.45, 2.2, zg - 0.08, 'SE ARRIENDA 150M', {fondo: 0xe8e6e0, tinta: 0x2a2a35});
  // entrance doors in the right wing
  caja(B1, XR, 2.6, YB, ZD - 0.07, ZD + 0.02, 'liso', NEGRO2);
  caja(15.45, XR, 0, 2.6, ZD - 0.07, ZD + 0.02, 'liso', NEGRO2);
  pano('frente', 13.05, 15.45, 0, 2.6, ZD - 0.01, 'metal', PERSIANA);
  for (let i = 0; i <= 8; i++) {
    const x = 13.1 + i * 0.285;
    pano('frente', x, x + 0.03, 0.05, 2.55, ZD - 0.02, 'metal', 0x34363c);
  }
  caja(14.22, 14.28, 0.95, 1.25, ZD - 0.07, ZD, 'metal', 0x8a8a88);

  // ---------- Back facade (inferred) ----------
  for (const [y0, y1] of alas) {
    rejilla(0.8, 15.1, y0, y1, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0 + 0.5, a1 - 0.5, b0, b1, ZB, {vidrio: VOSC, marco: MARCO, nx: 2});
    });
  }
  ventana('fondo', 2.0, 4.2, 1.1, 2.4, ZB + 0.02, {vidrio: VOSC, marco: MARCO, nx: 2});
  ventana('fondo', 11.6, 13.8, 1.1, 2.4, ZB + 0.02, {vidrio: VOSC, marco: MARCO, nx: 2});
  pano('fondo', 7.4, 8.4, 0, 2.2, ZB + 0.03, 'metal', 0x3a3734);
}
