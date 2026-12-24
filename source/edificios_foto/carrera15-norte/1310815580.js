export const medidas = { ancho: 17.8, fondo: 28.9, alto: 16.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdad4, JUNTA = 0xa9a7a1, MURO = 0xc4c0b7, SOFITO = 0xa29d94;
  const MARCO = 0x2b2623, AMARILLO = 0xe0a526, ROCA = 0x6e5d50, TECHO = 0x8b8882;
  const F = 0.1, D = 17.35;          // glazing planes: front and right
  const BF = -0.3, BD = 17.7;        // white band planes: front and right
  const ZF = 22.7;                   // back of the main block

  // ---------- Main massing (with the light well on the left) ----------
  const YR = 12.4;
  caja(0.2, D, 0, YR, F, 9.2, 'concreto', MURO);
  caja(3.8, D, 0, YR, 9.2, 12.7, 'concreto', MURO);
  caja(0.2, D, 0, YR, 12.7, ZF, 'concreto', MURO);
  caja(0.2, 10.9, 0, YR, ZF, 28.8, 'concreto', MURO);

  // ---------- White bands ----------
  const bandas = [[2.9, 4.3], [5.75, 7.05], [8.55, 9.85], [11.3, 12.7]];
  for (const [y0, y1] of bandas) {
    caja(0.2, BD, y0, y1, BF, F, 'liso', BLANCO);
    caja(D, BD, y0, y1, F, ZF, 'liso', BLANCO);
    // undersides
    cuad([0.2, y0, BF], [BD, y0, BF], [BD, y0, F], [0.2, y0, F], 'liso', SOFITO);
    cuad([D, y0, F], [BD, y0, F], [BD, y0, ZF], [D, y0, ZF], 'liso', SOFITO);
    // panel joints
    for (let i = 1; i < 15; i++) {
      const x = 0.2 + i * 17.5 / 15;
      pano('frente', x - 0.012, x + 0.012, y0, y1, BF - 0.008, 'liso', JUNTA);
    }
    for (let i = 1; i < 20; i++) {
      const z = BF + i * (ZF - BF) / 20;
      pano('der', z - 0.012, z + 0.012, y0, y1, BD + 0.008, 'liso', JUNTA);
    }
    // weathered top edge
    pano('frente', 0.2, BD, y1 - 0.05, y1, BF - 0.012, 'liso', 0xb9b6ae);
    pano('der', BF, ZF, y1 - 0.05, y1, BD + 0.012, 'liso', 0xb9b6ae);
  }

  // ---------- Ribbon windows ----------
  const pisos = [[4.3, 5.75], [7.05, 8.55], [9.85, 11.3]];
  const cortes = [
    [0, .053, .133, .155, .21, .267, .294, .352, .427, .45, .502, .528, .587, .623, .676, .747, .792, .827, .89, .934, 1],
    [0, .076, .138, .267, .362, .436, .536, .612, .688, .792, .805, .896, 1],
    [0, .081, .134, .272, .346, .376, .494, .596, .685, .783, .803, .902, 1]
  ];
  const vidrios = [0x3a302c, 0x453a34, 0x2f2a29, 0x51453d, 0x382f2b];
  const claros = [0x62564c, 0x584c43, 0x6a5c50];
  for (let k = 0; k < 3; k++) {
    const [y0, y1] = pisos[k];
    const c = cortes[k];
    for (let i = 0; i < c.length - 1; i++) {
      const a0 = 0.2 + c[i] * (D - 0.2), a1 = 0.2 + c[i + 1] * (D - 0.2);
      const col = (k > 0 && c[i] > 0.48) ? claros[(i + k) % 3] : vidrios[(i * 2 + k) % 5];
      ventana('frente', a0, a1, y0, y1, F, { vidrio: col, marco: MARCO, grosor: 0.04, saliente: 0.05 });
    }
    // right side: wide panes alternating with narrow vents
    const anchos = [1.75, 1.75, 0.7, 1.75, 1.45];
    let z = F, i = 0;
    while (z < ZF - 0.05) {
      let z1 = z + anchos[(i + k) % 5];
      if (z1 > ZF - 0.6) z1 = ZF;
      const col = i < 3 ? claros[(i + k) % 3] : vidrios[(i + k) % 5];
      ventana('der', z, z1, y0, y1, D, { vidrio: col, marco: MARCO, grosor: 0.04, saliente: 0.05 });
      z = z1; i++;
    }
    // back elevations
    rejilla(11.4, 17.0, y0, y1, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZF, { vidrio: 0x3a3532, marco: MARCO, nx: 2 });
    }, { margenX: 0.12, margenY: 0 });
    rejilla(0.8, 10.3, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 28.8, { vidrio: 0x3a3532, marco: MARCO, nx: 2 });
    }, { margenX: 0.15, margenY: 0 });
    ventana('der', 24.2, 27.4, y0, y1, 10.9, { vidrio: 0x3a3532, marco: MARCO, nx: 3 });
    // light well
    ventana('izq', 9.9, 12.0, y0, y1, 3.8, { vidrio: 0x3a3532, marco: MARCO, nx: 2 });
  }

  // ---------- Terrace, parapets and setback attic ----------
  caja(0.2, 0.4, YR, 12.7, F, 9.2, 'liso', BLANCO);
  caja(0.2, 0.4, YR, 12.7, 12.7, 28.8, 'liso', BLANCO);
  caja(0.4, 10.9, YR, 12.7, 28.6, 28.8, 'liso', BLANCO);
  caja(10.7, 10.9, YR, 12.7, ZF, 28.6, 'liso', BLANCO);
  caja(10.9, D, YR, 12.7, ZF - 0.2, ZF, 'liso', BLANCO);

  const AX = 15.7, AZ = 1.5, AB = 21.3, AT = 15.3;
  caja(0.4, AX, YR, AT, AZ, 9.2, 'concreto', 0xcfccc4);
  caja(3.9, AX, YR, AT, 9.2, 12.7, 'concreto', 0xcfccc4);
  caja(0.4, AX, YR, AT, 12.7, AB, 'concreto', 0xcfccc4);
  techo(0.5, AX - 0.1, AZ + 0.1, 9.1, AT + 0.01, 'concreto', TECHO);
  techo(4.0, AX - 0.1, 9.1, 12.8, AT + 0.01, 'concreto', TECHO);
  techo(0.5, AX - 0.1, 12.8, AB - 0.1, AT + 0.01, 'concreto', TECHO);
  // brownish shaded strip behind the slatted railing
  pano('frente', 0.4, AX, YR, 13.6, AZ - 0.015, 'liso', 0x80695a);
  pano('der', AZ, AB, YR, 13.6, AX + 0.015, 'liso', 0x80695a);
  for (let i = 1; i < 13; i++) {
    const x = 0.4 + i * (AX - 0.4) / 13;
    pano('frente', x - 0.012, x + 0.012, 13.6, AT, AZ - 0.012, 'liso', JUNTA);
  }
  for (let i = 1; i < 17; i++) {
    const z = AZ + i * (AB - AZ) / 17;
    pano('der', z - 0.012, z + 0.012, 13.6, AT, AX + 0.012, 'liso', JUNTA);
  }
  // raised roof box on the side street
  caja(12.6, AX + 0.05, AT - 0.6, 16.0, 13.0, 16.0, 'concreto', 0xc9c6be);
  // perimeter railing
  baranda('frente', 0.25, 17.6, 12.7, -0.2, { alto: 0.75, color: 0xd2cdc2, cada: 0.22 });
  baranda('der', -0.2, ZF - 0.1, 12.7, 17.6, { alto: 0.75, color: 0xd2cdc2, cada: 0.22 });

  // ---------- Ground floor: main facade ----------
  caja(0.2, D + 0.05, 0, 0.2, 0.0, F, 'ladrillo', ROCA);
  const G0 = 0.2, G1 = 2.35;
  const local = (a0, a1, nx, vidrio, marco) =>
    ventana('frente', a0, a1, G0, G1, F, { vidrio, marco, grosor: 0.06, nx });
  const pilar = (a0, a1, c) => caja(a0, a1, 0, 2.9, -0.05, F, 'liso', c);

  // electric scooter shop
  caja(0.2, 3.2, G1, 2.9, -0.12, F, 'liso', 0x252628);
  aviso('frente', 0.3, 2.0, 2.4, 2.86, -0.13, 'PATINETAS ELECTRICAS', { fondo: 0x252628, tinta: 0xe8e8e8 });
  aviso('frente', 2.0, 3.15, 2.4, 2.86, -0.13, 'Eaon', { fondo: 0x252628, tinta: 0xffffff });
  local(0.3, 1.9, 2, 0x25292b, 0x1e1e20);
  local(1.9, 3.1, 2, 0x1d2022, 0x1e1e20);
  pilar(3.15, 3.35, 0x3a3a3c);

  // Auros
  caja(3.35, 6.1, G1, 2.9, -0.12, F, 'liso', 0x24386f);
  aviso('frente', 3.4, 6.05, 2.38, 2.88, -0.13, 'AUROS', { fondo: 0x24386f, tinta: 0xffffff });
  local(3.35, 4.9, 1, 0x56656d, 0xd5d5d2);
  aviso('frente', 3.42, 4.83, 0.26, 0.62, F - 0.07, 'www.auros.com.co', { fondo: 0x1f4fa3, tinta: 0xffffff });
  pilar(4.9, 5.3, BLANCO);
  local(5.3, 6.1, 1, 0x1f2f5c, 0x1b2850);
  aviso('frente', 5.36, 6.04, 0.8, 1.2, F - 0.07, 'AUROS', { fondo: 0x1f2f5c, tinta: 0xffffff });
  pilar(6.1, 6.3, BLANCO);

  // vacant unit with louvred fascia
  caja(6.3, 9.8, G1, 2.9, -0.02, F, 'liso', 0xd2cec5);
  for (let i = 0; i < 23; i++) {
    const x = 6.38 + i * 0.15;
    pano('frente', x, x + 0.045, 2.42, 2.86, -0.03, 'liso', 0x9b968c);
  }
  local(6.3, 7.2, 1, 0x596160, 0xd8d6d0);
  local(7.2, 8.45, 1, 0x68706d, 0xd8d6d0);
  local(8.45, 9.85, 1, 0x68706d, 0xd8d6d0);
  aviso('frente', 7.5, 8.35, 1.25, 1.95, F - 0.07, 'ARRIENDO', { fondo: 0xe9e6e2, tinta: 0xc22a2a });
  aviso('frente', 8.52, 9.78, 0.95, 1.8, F - 0.07, '3102348561', { fondo: 0xf4f4f2, tinta: 0x151515 });

  // Pan Santa Monica
  caja(9.8, D + 0.2, G1, 2.9, -0.2, F, 'liso', AMARILLO);
  aviso('frente', 10.6, 15.1, 2.38, 2.88, -0.21, 'Pan Santa Monica', { fondo: AMARILLO, tinta: 0x3a2412 });
  aviso('frente', 15.2, 17.4, 2.42, 2.82, -0.21, 'Restaurante & Panaderia', { fondo: AMARILLO, tinta: 0x5a3a18 });
  local(9.9, 12.0, 1, 0x9a938b, 0xd8d6d0);
  aviso('frente', 10.0, 11.9, 1.6, 2.25, F - 0.07, 'Pan Santa Monica', { fondo: 0x9d958d, tinta: 0xf3eee4 });
  // bread picture on the poster
  pano('frente', 10.0, 11.9, 0.3, 1.6, F - 0.07, 'liso', 0xaaa198);
  for (let i = 0; i < 4; i++) {
    const x = 10.2 + i * 0.4, y = 0.45 + (i % 2) * 0.3;
    cuad([x, y, F - 0.08], [x + 0.4, y + 0.12, F - 0.08], [x + 0.36, y + 0.5, F - 0.08], [x - 0.05, y + 0.36, F - 0.08], 'liso', 0xc8bfb3);
  }
  pilar(12.0, 12.4, BLANCO);
  local(12.4, 13.2, 1, 0x3a3631, 0xcfccc5);
  // vertical "Desayunos" sign, letter by letter
  caja(12.55, 13.05, 0.35, 2.3, -0.04, F, 'liso', 0xd9982f);
  const letras = 'Desayunos';
  for (let i = 0; i < letras.length; i++) {
    const yt = 2.27 - i * 0.21;
    aviso('frente', 12.62, 12.98, yt - 0.2, yt, -0.05, letras[i], { fondo: 0xd9982f, tinta: 0x3a2412 });
  }
  local(13.2, 14.55, 2, 0x231f1c, 0x4a4038);
  local(14.55, 14.95, 1, 0x4d4a45, 0xd8d6d0);
  local(14.95, 17.0, 1, 0x4e5552, 0xd8d6d0);
  aviso('frente', 15.75, 16.9, 1.2, 2.2, F - 0.07, 'ALMUERZO $17.000', { fondo: 0xe4e8e2, tinta: 0x1f5a3a });
  caja(17.0, D + 0.05, 0, G1, -0.05, 0.6, 'liso', BLANCO);

  // ---------- Ground floor: side street ----------
  const lado = (a0, a1, nx, vidrio, marco) =>
    ventana('der', a0, a1, G0, G1, D, { vidrio, marco, grosor: 0.06, nx });
  const pilarD = (a0, a1) => caja(D, D + 0.12, 0, 2.9, a0, a1, 'liso', BLANCO);
  caja(D, D + 0.06, 0, 0.2, 0.6, ZF, 'ladrillo', ROCA);
  caja(D, D + 0.2, G1, 2.9, F, 10.3, 'liso', AMARILLO);
  aviso('der', 0.7, 5.0, 2.38, 2.88, D + 0.21, 'Pan Santa Monica', { fondo: AMARILLO, tinta: 0x3a2412 });
  aviso('der', 5.6, 9.9, 2.38, 2.88, D + 0.21, 'Pan Santa Monica', { fondo: AMARILLO, tinta: 0x3a2412 });
  lado(0.6, 5.0, 3, 0x4b5552, 0xcfccc5);
  pilarD(5.0, 5.5);
  lado(5.5, 10.0, 3, 0x4b5552, 0xcfccc5);
  pilarD(10.3, 10.7);
  caja(D, D + 0.1, 0, G1, 10.0, 10.3, 'liso', BLANCO);
  // grey louvred shutter
  pano('der', 10.7, 13.0, 0.2, 2.9, D + 0.02, 'metal', 0xa9aaa7);
  for (let i = 0; i < 17; i++) {
    pano('der', 10.75, 12.95, 0.3 + i * 0.15, 0.34 + i * 0.15, D + 0.035, 'metal', 0x6f716f);
  }
  pilarD(13.0, 13.3);
  // maroon shop
  caja(D, D + 0.12, G1, 2.9, 13.3, 15.6, 'liso', 0x8a2434);
  lado(13.3, 14.4, 1, 0x6b2832, 0x8a2434);
  lado(14.4, 15.6, 1, 0x3b2c2d, 0x8a2434);
  pilarD(15.6, 16.0);
  // orange shop
  caja(D, D + 0.15, G1, 2.9, 16.0, 20.0, 'liso', 0xe07a25);
  lado(16.0, 17.6, 1, 0x30415f, 0xe07a25);
  lado(17.6, 20.0, 2, 0x343a3c, 0xcfccc5);
  pilarD(20.0, 20.4);
  lado(20.4, 22.2, 2, 0x343a3c, 0xcfccc5);
  pilarD(22.2, ZF);

  // ---------- Ground floor: back ----------
  pano('fondo', 12.6, 13.8, 0, 2.2, ZF + 0.02, 'metal', 0x6d6e6c);
  pano('fondo', 4.6, 5.8, 0, 2.2, 28.82, 'metal', 0x6d6e6c);
  ventana('fondo', 7.0, 9.4, 1.0, 2.3, 28.8, { vidrio: 0x3a3532, marco: MARCO, nx: 2 });
}
