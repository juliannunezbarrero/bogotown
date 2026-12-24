export const medidas = { ancho: 10.4, fondo: 22.2, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.4, D = 22.2;
  const PIEDRA = 0x766d6a, JUNTA = 0x5d5553, ZOCALO = 0x34343a;
  const FASCIA = 0x59535a, REMATE = 0x47434a, NEGRO = 0x242428;
  const PERFIL = 0xb9bcc0, VIDRIO = 0x5b6c78, OSCURO = 0x27303a;
  const XB = 3.4;   // end of the masonry wall, start of the glazing
  const XC = 9.3;   // right end of the entrance recess
  const ZG = 0.2;   // glazing plane
  const ZR = 2.6;   // back of the entrance recess
  const YR = 9.0;   // roof slab
  const YT = 9.6;   // parapet

  // ---------- Massing ----------
  caja(0, XB, 0, YR, 0, D, 'ladrillo', PIEDRA);
  caja(XB, W, 5.4, YR, ZG, D, 'liso', 0x4c4a50);
  caja(XB, W, 0, 5.4, ZR, D, 'liso', 0x3b3a3f);
  caja(XC, W, 0, 5.4, ZG, ZR, 'liso', 0x3b3a3f);

  // Parapets
  caja(0, XB, YR, YT, 0, 0.25, 'ladrillo', PIEDRA);
  caja(0, 0.25, YR, YT, 0.25, D, 'ladrillo', PIEDRA);
  caja(W - 0.25, W, YR, YT, 0.25, D, 'ladrillo', PIEDRA);
  caja(0.25, W - 0.25, YR, YT, D - 0.25, D, 'ladrillo', PIEDRA);
  // Thin metal coping
  caja(0, XB, YT, 9.7, -0.05, 0.3, 'metal', REMATE);
  caja(0, 0.3, YT, 9.7, 0.3, D, 'metal', REMATE);
  caja(W - 0.3, W, YT, 9.7, 0.3, D, 'metal', REMATE);
  caja(0.3, W - 0.3, YT, 9.7, D - 0.3, D, 'metal', REMATE);

  // ---------- Masonry wall: courses and plinth ----------
  for (let y = 1.35; y < 9.4; y += 0.45) {
    pano('frente', 0, XB, y, y + 0.03, -0.012, 'liso', JUNTA);
    pano('izq', 0, D, y, y + 0.03, -0.0, 'liso', JUNTA);
  }
  caja(0, XB, 0, 0.9, -0.06, 0, 'concreto', ZOCALO);

  // ---------- Sign fascia over the glazing ----------
  caja(XB, W, 7.9, YT, -0.12, 0.25, 'liso', FASCIA);
  caja(XB, W, YT, 9.7, -0.15, 0.3, 'metal', REMATE);
  caja(XB, W, 7.82, 7.9, -0.14, 0.25, 'metal', REMATE);
  aviso('frente', 3.75, 8.35, 8.4, 9.05, -0.135, 'SERVICIO EXPRESS', {fondo: FASCIA, tinta: 0xe4e4e6});

  // ---------- Upper curtain wall: two glazed bands ----------
  const ejes = [XB + 0.12, 6.0, 8.65, W];
  for (let i = 0; i < 3; i++) {
    ventana('frente', ejes[i], ejes[i + 1], 6.75, 7.82, ZG, {vidrio: VIDRIO, marco: PERFIL, grosor: 0.06, saliente: 0.06});
    ventana('frente', ejes[i], ejes[i + 1], 5.6, 6.65, ZG, {vidrio: VIDRIO, marco: PERFIL, grosor: 0.06, saliente: 0.06, nx: 2});
  }
  caja(XB, W, 6.65, 6.75, 0.04, ZG, 'metal', PERFIL);
  caja(XB, XB + 0.12, 0, 7.82, 0.02, ZG, 'metal', PERFIL);

  // ---------- Long dark canopy, running over the masonry ----------
  caja(1.9, W, 5.3, 5.58, -1.3, 0, 'metal', NEGRO);
  caja(XB, W, 5.3, 5.4, 0, ZG, 'metal', NEGRO);
  techo(1.95, W - 0.05, -1.25, -0.05, 5.59, 'metal', 0x3a3a3f);
  for (const x of [4.6, 6.4, 8.2]) {
    caja(x - 0.12, x + 0.12, 5.25, 5.3, -0.75, -0.5, 'liso', 0xe9e6da);
  }

  // ---------- Recessed vehicle entrance ----------
  // Dark glazed back of the recess
  rejilla(XB + 0.15, XC - 0.05, 0.1, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, 0.1, 3.0, ZR, {vidrio: OSCURO, marco: 0x55585d, grosor: 0.06, ny: 2});
    ventana('frente', a0, a1, 3.1, 5.2, ZR, {vidrio: OSCURO, marco: 0x55585d, grosor: 0.06});
  });
  // Entrance posts and transom
  caja(XC - 0.14, XC, 0, 5.3, 0.04, 0.2, 'metal', PERFIL);
  caja(XB + 0.12, XC - 0.14, 4.1, 4.2, 0.08, 0.18, 'metal', 0x4a4b50);
  for (const x of [5.4, 7.35]) {
    caja(x - 0.03, x + 0.03, 4.2, 5.3, 0.1, 0.16, 'metal', 0x4a4b50);
  }
  // Hatched threshold strip inside the recess
  caja(XB, XC, 0, 0.04, ZG, ZR, 'concreto', 0x77736e);
  for (let i = 0; i < 9; i++) {
    const x = 3.65 + i * 0.58;
    cuad([x, 0.05, 0.3], [x + 0.25, 0.05, 0.3], [x + 0.65, 0.05, 1.1], [x + 0.4, 0.05, 1.1], 'liso', 0xc9a632);
  }

  // ---------- Glazed bay to the right of the entrance ----------
  caja(XC, W, 0, 0.45, 0.08, ZG, 'concreto', ZOCALO);
  ventana('frente', XC, W, 0.45, 2.6, ZG, {vidrio: OSCURO, marco: PERFIL, grosor: 0.06});
  ventana('frente', XC, W, 2.68, 5.25, ZG, {vidrio: VIDRIO, marco: PERFIL, grosor: 0.06, ny: 2});
  pano('frente', 9.6, 9.95, 2.9, 3.4, 0.1, 'liso', 0xe8e8e8);

  // ---------- Back facade (inferred) ----------
  rejilla(0.6, W - 0.6, 6.2, 7.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: OSCURO, marco: 0x6b6e73, saliente: 0.05, nx: 2});
    caja(a0, a1, y0 - 0.1, y0, D - 0.08, D, 'concreto', 0x68656a);
  });
  pano('fondo', 3.8, 7.2, 0, 3.6, D, 'metal', 0x65686d);
  pano('fondo', 1.2, 2.2, 0, 2.2, D, 'metal', 0x44474c);

  // ---------- Flat roof and equipment ----------
  techo(0.25, W - 0.25, 0.25, D - 0.25, YR + 0.02, 'concreto', 0x85837f);
  for (const z of [5, 10, 15]) {
    caja(3.4, 7.2, YR, 9.25, z, z + 1.6, 'metal', 0x8b8e92);
    techo(3.5, 7.1, z + 0.1, z + 1.5, 9.27, 'vidrio', 0x8fa3ae);
  }
  caja(1.2, 2.5, YR, 9.6, 17.6, 19, 'metal', 0xa3a5a6);
  caja(8, 9.2, YR, 9.55, 18, 19.2, 'metal', 0xa3a5a6);
}
