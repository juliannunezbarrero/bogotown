export const medidas = { ancho: 10.0, fondo: 32.4, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcda, LATERAL = 0xc9c8c3, GRIS = 0x68777d, GRISOSC = 0x4b585e;
  const PIEDRA = 0xb3a48d, AZUL = 0x1f3587, VIDRIO = 0x39454b, NEGRO = 0x24272a;
  const PUERTA = 0x747d82, CUBIERTA = 0x8d8b86;

  // ---------- Main volumes ----------
  caja(0, 9.9, 0, 6.6, 1.1, 15.3, 'liso', BLANCO);
  caja(0, 6.3, 0, 6.2, 15.3, 32.1, 'liso', LATERAL);
  techo(0.2, 9.7, 1.3, 15.1, 6.62, 'concreto', CUBIERTA);
  techo(0.2, 6.1, 15.3, 31.9, 6.22, 'concreto', CUBIERTA);

  // Tall blank front parapet and lower perimeter parapets
  caja(0, 9.9, 5.3, 7.5, 0.7, 1.3, 'liso', BLANCO);
  caja(0, 0.2, 6.6, 7.2, 1.3, 15.3, 'liso', LATERAL);
  caja(9.7, 9.9, 6.6, 7.2, 1.3, 15.3, 'liso', LATERAL);
  caja(0.2, 9.7, 6.6, 7.0, 15.1, 15.3, 'liso', LATERAL);
  caja(0, 0.2, 6.2, 6.6, 15.3, 32.1, 'liso', LATERAL);
  caja(6.1, 6.3, 6.2, 6.6, 15.3, 32.1, 'liso', LATERAL);
  caja(0.2, 6.1, 6.2, 6.6, 31.9, 32.1, 'liso', LATERAL);
  caja(0, 9.9, 7.5, 7.55, 0.66, 1.34, 'concreto', 0xb9b8b3);
  // Security wire along the parapet
  baranda('frente', 0.05, 9.85, 7.55, 0.95, {alto: 0.28, color: 0x85898a, cada: 0.35});

  // ---------- Blue-grey metal cornices ----------
  caja(0, 9.9, 5.6, 5.85, 0.42, 0.7, 'metal', GRIS);
  caja(0, 9.9, 5.85, 5.9, 0.36, 0.7, 'metal', GRISOSC);
  caja(3.9, 9.9, 5.3, 5.55, 0.12, 0.72, 'metal', GRIS);
  caja(3.9, 9.9, 5.55, 5.6, 0.12, 0.72, 'metal', 0x89979b);

  // ---------- Left bay, upper floor ----------
  caja(0, 4.0, 2.95, 5.3, 0.7, 1.1, 'liso', BLANCO);
  caja(0, 4.0, 5.3, 5.6, 0.6, 0.7, 'metal', GRIS);
  ventana('frente', 0.5, 2.75, 4.05, 5.2, 0.7, {vidrio: VIDRIO, marco: 0x7c878b, nx: 3, ny: 1, grosor: 0.07});
  caja(0.4, 2.85, 3.97, 4.05, 0.6, 0.7, 'concreto', 0xaaa9a3);
  caja(0.3, 3.0, 3.08, 3.92, 0.58, 0.7, 'metal', AZUL);
  aviso('frente', 0.33, 2.97, 3.4, 3.89, 0.56, 'NOTARIA 24', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 0.33, 2.97, 3.11, 3.4, 0.56, 'PBX (601) 749 86 11', {fondo: AZUL, tinta: 0xffffff});

  // ---------- Left bay, ground floor ----------
  caja(0, 4.1, 2.62, 2.95, 0.4, 1.1, 'metal', GRISOSC);
  aviso('frente', 0.35, 1.75, 2.67, 2.9, 0.38, 'ENTRADA', {fondo: GRISOSC, tinta: 0xf0f0ee});
  caja(0, 0.35, 0, 2.62, 0.7, 1.1, 'liso', BLANCO);
  caja(0.35, 0.47, 0, 2.62, 0.65, 1.1, 'metal', GRIS);
  caja(1.53, 1.65, 0, 2.62, 0.65, 1.1, 'metal', GRIS);
  ventana('frente', 0.47, 1.53, 0.05, 2.6, 1.1, {vidrio: 0x20282c, marco: GRISOSC, nx: 2, ny: 1, grosor: 0.06});
  caja(1.65, 3.65, 0, 2.62, 0.7, 1.1, 'liso', 0xe2e2df);
  caja(1.65, 3.65, 0, 0.12, 0.67, 0.7, 'concreto', 0x99958c);
  aviso('frente', 1.85, 2.35, 1.55, 2.05, 0.68, 'NOTARIA 24', {fondo: 0x3b4f88, tinta: 0xffffff});
  caja(3.65, 4.1, 0, 2.62, 0.4, 1.1, 'metal', GRIS);

  // ---------- Right bay, ground floor ----------
  caja(4.1, 4.85, 0, 2.7, 0.42, 1.1, 'concreto', PIEDRA);
  caja(6.0, 6.5, 0, 2.7, 0.42, 1.1, 'concreto', PIEDRA);
  // Stone joints
  for (let i = 1; i < 4; i++) {
    pano('frente', 4.1, 4.85, i * 0.68, i * 0.68 + 0.02, 0.41, 'liso', 0x8d806c);
    pano('frente', 6.0, 6.5, i * 0.68, i * 0.68 + 0.02, 0.41, 'liso', 0x8d806c);
  }
  // Recessed grey door
  caja(4.85, 6.0, 0, 0.1, 0.55, 1.1, 'concreto', 0x9a958b);
  caja(4.85, 4.95, 0.1, 2.7, 0.92, 1.1, 'metal', GRISOSC);
  caja(5.9, 6.0, 0.1, 2.7, 0.92, 1.1, 'metal', GRISOSC);
  caja(4.95, 5.9, 2.5, 2.7, 0.92, 1.1, 'metal', GRISOSC);
  caja(4.95, 5.9, 0.1, 2.5, 1.0, 1.1, 'metal', PUERTA);
  caja(5.05, 5.1, 1.0, 1.35, 0.94, 1.0, 'metal', 0xb9bdbe);
  pano('frente', 5.28, 5.56, 2.08, 2.28, 0.985, 'liso', 0xa98f70);

  // White wall with deep-framed window
  caja(6.5, 9.9, 0, 2.7, 0.42, 1.1, 'liso', BLANCO);
  caja(6.5, 9.9, 0, 0.15, 0.39, 0.42, 'concreto', 0x99958c);
  caja(6.9, 9.6, 2.4, 2.54, 0.2, 0.42, 'metal', GRIS);
  caja(6.9, 9.6, 0.76, 0.9, 0.2, 0.42, 'metal', GRIS);
  caja(6.9, 7.04, 0.9, 2.4, 0.2, 0.42, 'metal', GRIS);
  caja(9.46, 9.6, 0.9, 2.4, 0.2, 0.42, 'metal', GRIS);
  ventana('frente', 7.04, 9.46, 0.9, 2.4, 0.42, {vidrio: 0x2c3437, marco: GRISOSC, nx: 2, ny: 1, grosor: 0.08});
  // Fine grille over the glass
  for (let i = 1; i < 12; i++) {
    const x = 7.04 + i * 2.42 / 12;
    caja(x - 0.008, x + 0.008, 0.9, 2.4, 0.33, 0.35, 'metal', 0x4a4f50);
  }
  for (let j = 1; j < 4; j++) {
    const y = 0.9 + j * 0.375;
    caja(7.04, 9.46, y - 0.008, y + 0.008, 0.33, 0.35, 'metal', 0x4a4f50);
  }

  // ---------- Lintel, projecting main sign and ledge ----------
  caja(4.0, 9.9, 2.7, 3.72, 0.42, 1.1, 'concreto', PIEDRA);
  caja(3.8, 9.65, 2.74, 3.7, 0.08, 0.42, 'metal', 0x9aa1a6);
  aviso('frente', 3.83, 8.35, 3.02, 3.67, 0.06, 'NOTARIA 24', {fondo: AZUL, tinta: 0xffffff});
  pano('frente', 3.83, 6.55, 2.77, 3.02, 0.06, 'liso', AZUL);
  aviso('frente', 6.55, 8.35, 2.77, 3.02, 0.06, 'PBX (601) 749 86 11', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 8.35, 9.62, 3.47, 3.67, 0.06, 'Vigilada por la', {fondo: 0xf1f1f1, tinta: 0x2b2e45});
  aviso('frente', 8.35, 9.62, 3.3, 3.47, 0.06, 'Superintendencia de', {fondo: 0xf1f1f1, tinta: 0x2b2e45});
  aviso('frente', 8.35, 9.62, 3.13, 3.3, 0.06, 'Notariado y Registro', {fondo: 0xf1f1f1, tinta: 0x2b2e45});
  aviso('frente', 8.35, 9.62, 2.82, 3.13, 0.06, 'SNR', {fondo: 0xf1f1f1, tinta: 0xc4262e});
  pano('frente', 8.35, 9.62, 2.77, 2.82, 0.06, 'liso', 0xb3262d);
  caja(3.9, 9.9, 3.72, 3.86, 0.05, 1.1, 'concreto', 0xa79a84);

  // ---------- Right bay, recessed upper floor ----------
  caja(6.35, 6.5, 3.86, 5.3, 0.85, 1.1, 'liso', BLANCO);
  caja(9.8, 9.9, 3.86, 5.3, 0.7, 1.1, 'liso', BLANCO);
  caja(6.5, 9.8, 3.86, 4.02, 0.9, 1.1, 'concreto', PIEDRA);
  ventana('frente', 6.5, 7.3, 4.02, 5.25, 1.1, {vidrio: 0x56656a, marco: GRIS, nx: 1, ny: 1, grosor: 0.08});
  ventana('frente', 7.3, 9.0, 4.02, 5.25, 1.1, {vidrio: 0x2f383b, marco: GRIS, nx: 1, ny: 1, grosor: 0.08});
  ventana('frente', 9.0, 9.8, 4.02, 5.25, 1.1, {vidrio: 0x2f383b, marco: GRIS, nx: 1, ny: 1, grosor: 0.08});
  for (let i = 0; i < 16; i++) {
    const x = 7.42 + i * 0.15;
    caja(x - 0.009, x + 0.009, 4.02, 5.3, 0.98, 1.0, 'metal', NEGRO);
  }
  for (let j = 0; j < 3; j++) {
    const y = 4.3 + j * 0.33;
    caja(7.3, 9.8, y - 0.01, y + 0.01, 0.97, 1.0, 'metal', NEGRO);
  }
  // Black lamp arm fixed to the recessed wall
  caja(5.55, 5.61, 4.98, 5.04, 0.2, 1.1, 'metal', NEGRO);
  caja(5.0, 5.61, 4.98, 5.03, 0.2, 0.26, 'metal', NEGRO);
  caja(5.45, 5.71, 4.92, 5.08, 0.12, 0.34, 'metal', NEGRO);

  // ---------- Rear facades (inferred) ----------
  for (let f = 0; f < 2; f++) {
    const y = 1.0 + f * 2.9;
    rejilla(0.6, 5.7, y, y + 1.3, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 32.1, {vidrio: VIDRIO, marco: 0x7c878b, nx: 2, ny: 1});
    }, {margenX: 0.2, margenY: 0});
    ventana('fondo', 7.0, 9.2, y, y + 1.3, 15.3, {vidrio: VIDRIO, marco: 0x7c878b, nx: 3, ny: 1});
    for (let k = 0; k < 4; k++) {
      const z = 17.2 + k * 3.7;
      ventana('der', z, z + 1.7, y, y + 1.3, 6.3, {vidrio: VIDRIO, marco: 0x7c878b, nx: 2, ny: 1});
    }
  }

  // ---------- Rooftop elements ----------
  caja(1.2, 3.6, 6.6, 7.3, 10.5, 13.0, 'liso', LATERAL);
  techo(1.2, 3.6, 10.5, 13.0, 7.32, 'concreto', CUBIERTA);
  caja(2.2, 4.2, 6.2, 6.5, 20.0, 23.0, 'metal', 0x8f979a);
  techo(2.3, 4.1, 20.1, 22.9, 6.52, 'vidrio', 0x74868d);
}
