export const medidas = { ancho: 9.9, fondo: 26.6, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd6, GRIS = 0x3b3d41, NEGRO = 0x1d1e20, ROJO = 0xc8262c;
  const OSCURO = 0x2a2a2c, MURO = 0xb9b2a6;
  const X0 = 0.05, X1 = 9.8, ZR = 5.5, ZB = 26.5;

  // ---------- Massing ----------
  caja(X0, X1, 0, 5.0, ZR, ZB, 'concreto', MURO);
  caja(X0, 0.4, 0, 5.0, 0, ZR, 'liso', BLANCO);
  caja(9.4, X1, 0, 5.0, 0, ZR, 'liso', BLANCO);
  caja(0.4, 9.4, 3.35, 5.0, 0, ZR, 'liso', OSCURO);
  caja(X0, X1, 5.0, 5.95, 0, 0.3, 'liso', GRIS);
  caja(0.4, 9.4, 0, 0.04, 0, ZR, 'concreto', 0x77746e);

  // ---------- Low-pitched metal roof behind the parapet ----------
  const xm = 4.92, h = 5.65;
  cuad([X0,5.0,0.3],[xm-0.15,h,0.3],[xm-0.15,h,ZB],[X0,5.0,ZB], 'metal', 0x8d9092);
  cuad([X1,5.0,0.3],[xm+0.15,h,0.3],[xm+0.15,h,ZB],[X1,5.0,ZB], 'metal', 0x85888a);
  techo(xm-0.15, xm+0.15, 0.3, ZB, h, 'metal', 0x74777a);
  cuad([X0,5.0,ZB],[X1,5.0,ZB],[xm+0.15,h,ZB],[xm-0.15,h,ZB], 'concreto', MURO);
  // roof seams and translucent sheets
  for (let i = 1; i < 14; i++) {
    const z = 0.3 + i * 1.87;
    const c = i % 4 === 2 ? 0xb9c4c6 : 0x6f7375;
    const w = i % 4 === 2 ? 0.8 : 0.07;
    cuad([X0,5.02,z],[xm-0.15,h+0.02,z],[xm-0.15,h+0.02,z+w],[X0,5.02,z+w], 'metal', c);
    cuad([X1,5.02,z],[xm+0.15,h+0.02,z],[xm+0.15,h+0.02,z+w],[X1,5.02,z+w], 'metal', c);
  }

  // ---------- Main sign box ----------
  const S = -0.22;
  caja(X0, X1, 4.0, 5.95, S, 0, 'liso', GRIS);
  caja(X0, X1, 5.93, 6.0, S - 0.02, 0.32, 'metal', 0x55585c);
  aviso('frente', 1.3, 5.2, 5.5, 5.85, S - 0.02, 'Servicio técnico automotriz', {fondo: GRIS, tinta: 0xf0f0f0});
  // white field (Bridgestone)
  cuad([0.15,4.42,S-0.015],[3.7,4.42,S-0.015],[2.6,5.45,S-0.015],[0.15,5.45,S-0.015], 'liso', 0xe9e8e5);
  // slanted red field (Firestone)
  cuad([3.7,4.42,S-0.025],[6.45,4.42,S-0.025],[6.45,5.45,S-0.025],[2.6,5.45,S-0.025], 'liso', ROJO);
  aviso('frente', 0.25, 2.65, 4.62, 5.1, S - 0.04, 'BRIDGESTONE', {fondo: 0xe9e8e5, tinta: 0x111111});
  aviso('frente', 3.68, 6.3, 4.6, 5.25, S - 0.045, 'Firestone', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 7.45, 9.65, 4.62, 5.2, S - 0.03, 'AUTOLLA', {fondo: GRIS, tinta: 0xf4f4f4});
  // round AUTOLLA emblem
  const disco = (cx, cy, r, p, color) => {
    const n = 12;
    for (let i = 0; i < n / 2 - 1; i++) {
      const a = -Math.PI / 2 + (i + 0.02) * Math.PI / (n / 2 - 1);
      const b = -Math.PI / 2 + (i + 0.98) * Math.PI / (n / 2 - 1);
      const ya = cy + r * Math.sin(a), yb = cy + r * Math.sin(b);
      const wa = r * Math.cos(a), wb = r * Math.cos(b);
      cuad([cx-wa,ya,p],[cx+wa,ya,p],[cx+wb,yb,p],[cx-wb,yb,p], 'liso', color);
    }
  };
  disco(7.05, 4.92, 0.31, S - 0.03, 0xf2f2f2);
  disco(7.05, 4.92, 0.22, S - 0.04, GRIS);
  pano('frente', 6.86, 7.24, 4.88, 4.96, S - 0.05, 'liso', 0xf2f2f2);
  pano('frente', 7.01, 7.09, 4.73, 5.11, S - 0.05, 'liso', 0xf2f2f2);

  // black strip with service icons
  pano('frente', X0, X1, 4.0, 4.4, S - 0.015, 'liso', NEGRO);
  for (let i = 0; i < 7; i++) {
    const x = 1.0 + i * 1.33;
    pano('frente', x - 0.08, x + 0.08, 4.2, 4.33, S - 0.03, 'liso', 0xe8e8e8);
    pano('frente', x - 0.2, x + 0.2, 4.08, 4.12, S - 0.03, 'liso', 0xa8a8a8);
  }

  // white lintel, red stripe and house number
  caja(X0, X1, 3.35, 4.0, -0.1, 0, 'liso', BLANCO);
  cuad([X0,3.4,-0.115],[3.5,3.4,-0.115],[3.8,3.7,-0.115],[X0,3.7,-0.115], 'liso', ROJO);
  aviso('frente', 4.2, 5.8, 3.58, 3.95, -0.12, '60 - 49', {fondo: BLANCO, tinta: 0xb3262a});
  caja(0.4, 9.4, 3.2, 3.35, 0, 0.35, 'metal', 0x37393c);

  // pillars
  pano('frente', X0, 0.4, 0, 0.8, -0.015, 'liso', 0x34363c);
  pano('frente', X0, 0.4, 0.8, 1.05, -0.015, 'liso', ROJO);
  pano('frente', 9.4, X1, 0, 0.8, -0.015, 'liso', 0x34363c);
  pano('frente', 9.4, X1, 0.8, 1.05, -0.015, 'liso', ROJO);

  // ---------- Recessed workshop bay ----------
  pano('frente', 0.4, 9.4, 0.04, 3.35, ZR - 0.02, 'liso', OSCURO);
  pano('der', 0, ZR, 0.04, 3.35, 0.42, 'liso', 0x3a3a3c);
  pano('izq', 0, ZR, 0.04, 3.35, 9.38, 'liso', 0x55565a);
  pano('izq', 0, ZR, 0.04, 0.9, 9.36, 'liso', 0x33363d);
  pano('izq', 0, ZR, 0.9, 1.1, 9.35, 'liso', ROJO);
  ventana('frente', 2.0, 4.3, 0.15, 2.7, ZR - 0.03, {vidrio: 0x27313a, marco: 0x4a4c50, nx: 2, ny: 2});
  ventana('frente', 4.5, 6.8, 0.15, 2.7, ZR - 0.03, {vidrio: 0x27313a, marco: 0x4a4c50, nx: 2, ny: 2});
  ventana('frente', 7.0, 9.2, 0.15, 2.7, ZR - 0.03, {vidrio: 0x27313a, marco: 0x4a4c50, nx: 2, ny: 2});
  // tyre racks along the left wall
  caja(0.4, 0.5, 0.04, 2.8, 0.7, 5.2, 'metal', 0x4b4d50);
  for (let j = 0; j < 4; j++) {
    const y = 0.2 + j * 0.68;
    caja(0.4, 1.3, y, y + 0.06, 0.7, 5.2, 'metal', 0x8a2b2d);
    for (let k = 0; k < 9; k++) {
      const z = 0.8 + k * 0.48;
      caja(0.5, 1.2, y + 0.06, y + 0.58, z, z + 0.3, 'liso', k % 2 ? 0x17181a : 0x242528);
    }
  }
  // two-post lift
  caja(6.2, 6.42, 0.04, 3.35, 2.6, 2.9, 'metal', 0xa52a2c);
  caja(8.8, 9.02, 0.04, 3.35, 2.6, 2.9, 'metal', 0xa52a2c);
  // ceiling beams
  for (let i = 0; i < 3; i++) caja(0.4, 9.4, 3.15, 3.35, 1.2 + i * 1.5, 1.35 + i * 1.5, 'metal', 0x5b5d60);

  // ---------- Right side: long mural wall ----------
  const P = X1;
  pano('der', 0, 0.5, 0, 5.0, P + 0.01, 'liso', BLANCO);
  pano('der', 0.5, 17.5, 0, 4.85, P + 0.01, 'ladrillo', 0xb5573b);
  pano('der', 17.5, ZB, 0, 4.85, P + 0.01, 'concreto', 0xa69c8c);
  caja(P - 0.2, 9.88, 4.85, 5.02, 0.3, ZB, 'concreto', 0x8b8379);
  const col = [0xd9922e, 0xc43d2f, 0x7d4a86, 0xe0b53c, 0xa8323a, 0x4f8f94, 0xd66a34, 0xc77f93];
  // interlocking colour patches
  for (let i = 0; i < 17; i++) {
    for (let j = 0; j < 4; j++) {
      const k = (i * 5 + j * 3 + (i * j) % 4) % 8;
      const z = 0.6 + i * 0.98, y = 0.65 + j * 1.02;
      const d = ((i * 3 + j * 5) % 5) * 0.08;
      cuad([P+0.02,y+d,z],[P+0.02,y+0.12,z+0.75],[P+0.02,y+0.92,z+0.9-d],[P+0.02,y+0.72+d*0.5,z+0.12],
        'liso', col[k]);
    }
  }
  // graffiti lettering strokes
  for (let i = 0; i < 9; i++) {
    const z = 1.0 + i * 0.85, s = i % 2 ? 0.5 : -0.35;
    const c = i % 3 === 0 ? 0xe6dfcf : (i % 3 === 1 ? 0x2c2733 : 0xeac34a);
    cuad([P+0.03,1.4,z],[P+0.03,1.4,z+0.2],[P+0.03,3.5,z+0.2+s],[P+0.03,3.5,z+s], 'liso', c);
    cuad([P+0.035,2.2+(i%3)*0.4,z-0.1],[P+0.035,2.0+(i%3)*0.4,z+0.6],[P+0.035,2.2+(i%3)*0.4,z+0.65],[P+0.035,2.4+(i%3)*0.4,z-0.05], 'liso', c);
  }
  // big grey face
  const F = P + 0.04;
  cuad([F,1.3,10.2],[F,1.3,13.2],[F,3.3,14.1],[F,3.3,9.3], 'liso', 0xaeb0b0);
  cuad([F,3.3,9.3],[F,3.3,14.1],[F,4.4,13.2],[F,4.4,10.2], 'liso', 0x96999b);
  for (let i = 0; i < 6; i++) {
    const z = 9.8 + i * 0.65;
    cuad([F+0.01,3.75,z],[F+0.01,3.75,z+0.4],[F+0.01,4.65,z+0.55],[F+0.01,4.6,z+0.2], 'liso', 0x292a2e);
  }
  for (let i = 0; i < 2; i++) {
    const z = 10.1 + i * 1.9;
    pano('der', z, z + 1.25, 2.65, 3.3, F + 0.01, 'liso', 0xe8e6e0);
    pano('der', z + 0.42, z + 0.82, 2.72, 3.2, F + 0.02, 'liso', 0xa33a35);
    pano('der', z - 0.05, z + 1.3, 3.3, 3.48, F + 0.02, 'liso', 0x292a2e);
  }
  cuad([F+0.01,2.0,11.3],[F+0.01,2.0,12.1],[F+0.01,2.9,11.85],[F+0.01,2.9,11.55], 'liso', 0x7c8083);
  pano('der', 10.7, 12.8, 1.55, 1.8, F + 0.01, 'liso', 0x3b2c30);
  // turquoise tag along the base near the corner
  pano('der', 0.6, 4.6, 0.05, 0.85, P + 0.03, 'liso', 0x4d9c95);
  for (let i = 0; i < 7; i++) {
    const z = 0.8 + i * 0.53;
    cuad([P+0.04,0.15,z],[P+0.04,0.15,z+0.13],[P+0.04,0.75,z+0.32],[P+0.04,0.75,z+0.19], 'liso', i % 2 ? 0x24444a : 0xc9e0d8);
  }
  pano('der', 4.6, 17.5, 0, 0.5, P + 0.03, 'liso', 0x75505f);
  // paler graffiti on the rear stretch
  for (let i = 0; i < 8; i++) {
    const z = 17.9 + i * 1.04;
    const c = [0xc9bda5, 0x8c7f8f, 0xb98a62, 0x7f9390][i % 4];
    cuad([P+0.02,0.4,z],[P+0.02,0.6,z+0.8],[P+0.02,2.6+(i%3)*0.4,z+0.9],[P+0.02,2.9,z+0.1], 'liso', c);
    cuad([P+0.03,0.9,z+0.1],[P+0.03,0.9,z+0.22],[P+0.03,2.3,z+0.7],[P+0.03,2.3,z+0.58], 'liso', 0x3c3a40);
  }

  // ---------- Left side: blank party wall ----------
  pano('izq', 0, ZB, 0, 5.0, X0 - 0.01, 'concreto', 0xb3aca0);
  caja(0.02, 0.25, 4.88, 5.02, 0.3, ZB, 'concreto', 0x8b8379);

  // ---------- Back ----------
  ventana('fondo', 1.2, 3.4, 2.8, 3.9, ZB, {vidrio: 0x4b5960, marco: 0x55585a, nx: 3});
  ventana('fondo', 6.4, 8.6, 2.8, 3.9, ZB, {vidrio: 0x4b5960, marco: 0x55585a, nx: 3});
  pano('fondo', 4.3, 5.4, 0, 2.2, ZB + 0.02, 'metal', 0x55595c);
}
