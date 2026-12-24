export const medidas = { ancho: 13, fondo: 19.1, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaec, GRISCLARO = 0xc6c6c2, CONC = 0x9b9b97, NEGRO = 0x1b1c1f;
  const VID = 0x1d2126, MARCO = 0x2b2d30, AZOTEA = 0x8d8c87, METAL = 0xb9bcba;

  // ---------- Main body (stepped at the back, irregular lot) ----------
  const F = 1.0;
  caja(0, 8.5, 0, 8.4, F, 19.1, 'concreto', CONC);
  caja(8.5, 13, 0, 8.4, F, 16.4, 'concreto', 0xb4b4b0);
  techo(0.2, 8.5, F + 0.2, 18.9, 8.42, 'concreto', AZOTEA);
  techo(8.5, 12.8, F + 0.2, 16.2, 8.42, 'concreto', AZOTEA);

  // Parapets
  caja(0, 0.2, 8.4, 8.7, F, 19.1, 'concreto', CONC);
  caja(12.8, 13, 8.4, 8.7, F, 16.4, 'concreto', GRISCLARO);
  caja(0.2, 8.5, 8.4, 8.7, 18.9, 19.1, 'concreto', CONC);
  caja(8.5, 12.8, 8.4, 8.7, 16.2, 16.4, 'concreto', CONC);
  caja(8.3, 8.5, 8.4, 8.7, 16.4, 18.9, 'concreto', CONC);
  caja(0.2, 2.7, 8.4, 8.7, F, F + 0.2, 'concreto', GRISCLARO);
  caja(10.5, 12.8, 8.4, 8.7, F, F + 0.2, 'concreto', GRISCLARO);

  // ---------- Recessed side strips with the large dark windows ----------
  const tiras = [[0, 2.7, 0.3, 2.55], [10.5, 13, 10.65, 12.7]];
  for (const [x0, x1, w0, w1] of tiras) {
    pano('frente', x0, x1, 0, 8.4, F - 0.02, 'concreto', GRISCLARO);
    caja(x0, x1, 8.42, 8.76, F - 0.1, F + 0.05, 'concreto', 0xb9b9b5);
    caja(x0, x1, 5.42, 5.7, F - 0.08, F + 0.02, 'concreto', 0xd2d2cf);
    ventana('frente', w0, w1, 5.8, 8.15, F - 0.02, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04});
    ventana('frente', w0, w1, 2.98, 5.32, F - 0.02, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04});
  }
  ventana('frente', 0.3, 2.55, 0.5, 2.7, F - 0.02, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04});
  // Glazed entrance on the right
  ventana('frente', 10.65, 12.7, 0.05, 2.7, F - 0.02, {vidrio: VID, marco: NEGRO, grosor: 0.07, nx: 2});
  caja(11.58, 11.63, 0.95, 1.35, F - 0.13, F, 'metal', METAL);

  // ---------- Ground floor, central section ----------
  caja(2.7, 10.5, 0, 3.0, 0.6, F + 0.1, 'liso', 0xdfe0e1);
  ventana('frente', 3.1, 6.2, 0.75, 2.75, 0.6, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2});
  ventana('frente', 6.9, 10.05, 0.75, 2.75, 0.6, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2});

  // ---------- Projecting white central volume, two storeys ----------
  const V0 = 3.85, V1 = 5.4, R = 0.3;
  caja(2.7, 10.5, 3.0, 8.8, R, F + 0.2, 'liso', BLANCO);
  caja(2.7, 10.5, 3.0, V0, 0, R, 'liso', BLANCO);
  caja(2.7, 10.5, V1, 8.8, 0, R, 'liso', BLANCO);
  caja(2.7, 3.1, V0, V1, 0, R, 'liso', BLANCO);
  caja(6.2, 6.9, V0, V1, 0, R, 'liso', BLANCO);
  caja(10.05, 10.5, V0, V1, 0, R, 'liso', BLANCO);
  ventana('frente', 3.1, 6.2, V0, V1, R, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04});
  ventana('frente', 6.9, 10.05, V0, V1, R, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04});

  // Round portholes, two groups of three
  const disco = (cx, cy, r, z, mat, col) => {
    const n = 16, P = (k) => {
      const a = (k % n) * Math.PI * 2 / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
    };
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], P(k), P(k + 1), P(k + 2), mat, col);
  };
  const ojos = [[3.62, 8.15], [4.22, 8.15], [3.7, 7.58], [9.38, 8.15], [8.84, 7.58], [9.48, 7.58]];
  for (const [x, y] of ojos) {
    disco(x, y, 0.21, -0.015, 'metal', 0x9aa3a8);
    disco(x, y, 0.165, -0.03, 'vidrio', 0x34505f);
  }

  // ---------- Terrace canopy: sloping translucent roof on a steel frame ----------
  const zA = 0.35, zB = 4.6, yA = 10.0, yB = 9.55;
  const yy = (z) => yA + (yB - yA) * (z - zA) / (zB - zA);
  cuad([2.5, yA, zA], [10.6, yA, zA], [10.6, yB, zB], [2.5, yB, zB], 'liso', 0xaeb4b0);
  caja(2.5, 10.6, yA - 0.08, yA + 0.06, zA - 0.06, zA + 0.03, 'metal', 0xd0d2d0);
  caja(2.5, 10.6, yB - 0.1, yB + 0.03, zB - 0.04, zB + 0.05, 'metal', METAL);
  for (let i = 0; i <= 8; i++) {
    const x = 2.55 + i * 0.99;
    cuad([x, yA, zA], [x, yB, zB], [x, yB - 0.12, zB], [x, yA - 0.12, zA], 'metal', 0x8b8f8e);
  }
  for (let j = 1; j < 4; j++) {
    const z = zA + j * (zB - zA) / 4;
    caja(2.5, 10.6, yy(z) - 0.09, yy(z) - 0.02, z - 0.03, z + 0.03, 'metal', 0x8b8f8e);
  }
  for (let i = 0; i < 5; i++) {
    const x = 2.8 + i * 1.86;
    caja(x - 0.04, x + 0.04, 8.78, yy(0.6) - 0.01, 0.56, 0.64, 'metal', METAL);
    caja(x - 0.04, x + 0.04, 8.4, yB, zB - 0.08, zB, 'metal', METAL);
  }
  // Roof access volume under the canopy
  caja(6.4, 9.6, 8.4, 9.5, 4.5, 7.6, 'liso', 0xd2d3d2);
  techo(6.4, 9.6, 4.65, 7.6, 9.52, 'concreto', AZOTEA);
  // Small antenna on the right
  caja(12.3, 12.34, 8.4, 9.3, 1.6, 1.64, 'metal', 0x777a7c);
  caja(12.08, 12.56, 9.1, 9.13, 1.6, 1.64, 'metal', 0x777a7c);

  // ---------- Party walls ----------
  caja(0, 0.04, 0, 8.7, F - 0.03, F + 0.35, 'concreto', GRISCLARO);
  pano('der', F, 16.4, 0, 8.7, 13, 'liso', 0xd9dad9);

  // ---------- Back ----------
  for (let s = 0; s < 3; s++) {
    const y = 0.95 + s * 2.8;
    rejilla(0.6, 8.0, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 19.04, {vidrio: 0x2a3036, marco: 0x55585a, saliente: 0.04, nx: 2});
      pano('fondo', a0, a1, y0, y1, 19.1, 'vidrio', 0x2a3036);
    }, {margenX: 0.4, margenY: 0});
    ventana('fondo', 9.5, 12, y, y + 1.4, 16.4, {vidrio: 0x2a3036, marco: 0x55585a, nx: 2});
  }

  // ---------- Front enclosure: intercom pillar and black slatted gate ----------
  const G0 = -1.35, G1 = -1.25;
  caja(0, 0.1, 0, 2.2, G1, F, 'liso', 0x45484b);
  caja(12.9, 13, 0, 2.4, G1, F, 'liso', 0xd5d6d6);
  caja(0, 0.95, 0, 1.85, -1.4, -1.0, 'liso', 0x494c50);
  caja(0.34, 0.62, 1.0, 1.55, -1.45, -1.4, 'metal', 0xb5b8b8);
  pano('frente', 0.4, 0.56, 1.3, 1.46, -1.46, 'vidrio', 0x22272b);
  pano('frente', 0.3, 0.55, 1.64, 1.76, -1.41, 'liso', 0x477a68);
  disco(0.74, 1.68, 0.1, -1.415, 'liso', 0xe4e4e0);
  // Spiked bars over the pillar
  for (let i = 0; i < 8; i++) {
    const x = 0.05 + i * 0.12;
    caja(x - 0.015, x + 0.015, 1.84, 2.55, -1.22, -1.19, 'metal', NEGRO);
  }
  caja(0, 0.95, 2.28, 2.33, -1.23, -1.18, 'metal', NEGRO);
  // Posts and slats
  for (let i = 0; i <= 6; i++) {
    const x = 0.95 + i * 1.99;
    caja(x, x + 0.1, 0, 2.5, G0 - 0.03, G1 + 0.03, 'metal', NEGRO);
  }
  for (let k = 0; k < 12; k++) {
    const y = 0.12 + k * 0.2;
    caja(0.95, 13, y, y + (k === 11 ? 0.14 : 0.085), G0, G1, 'metal', NEGRO);
  }
}
