export const medidas = { ancho: 37.3, fondo: 62.1, alto: 30.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e8, PIEDRA = 0x85828a, JUNTA = 0x6b6870, OSCURO = 0x34343d, JUNTA2 = 0x44444e;
  const VID = 0x6f7f8c, MARCO = 0xb9bdc2, AZUL = 0x1f3566, GRAVA = 0x9a9a98;
  const H = 28.5, HB = 8.5, HR = 27.3;
  const fuera = (cara, p, d) => (cara === 'izq' || cara === 'frente') ? p - d : p + d;
  const sill = j => 9.4 + 3.05 * j;

  // ---------- main volumes ----------
  caja(5.5, 36.6, 0, HR, 3.2, 19.2, 'liso', BLANCO);
  caja(6.2, 36, 0, HR, 19.2, 51, 'liso', BLANCO);
  caja(3.8, 16, 0, HR, 43, 57, 'liso', BLANCO);

  // stone skins, front block: side slabs and top band frame the recessed white facade
  caja(4.9, 5.5, HB, H, 1.7, 12.5, 'concreto', PIEDRA);
  caja(36.6, 37.2, HB, H, 1.7, 12.5, 'concreto', PIEDRA);
  caja(5.5, 36.6, 27.1, H, 1.7, 3.6, 'concreto', PIEDRA);
  // dark vertical blocks
  caja(4.9, 6.4, 0, H, 12.5, 19.2, 'concreto', OSCURO);
  caja(35.8, 37.2, 0, H, 12.5, 19.2, 'concreto', OSCURO);
  caja(3.2, 6.6, 0, H, 36.1, 43.2, 'concreto', OSCURO);
  caja(35.8, 37.2, 0, H, 36.1, 43.2, 'concreto', OSCURO);
  // rear stone block ("Junior")
  caja(3.2, 3.8, HB, H, 43.2, 57.6, 'concreto', PIEDRA);
  caja(3.8, 16, HB, H, 57, 57.6, 'concreto', PIEDRA);
  caja(15.6, 16.2, HB, H, 51, 57.6, 'concreto', PIEDRA);
  caja(3.4, 16, 0, HB, 43.2, 57.4, 'concreto', OSCURO);
  caja(36, 37.2, HB, H, 43.2, 51.3, 'concreto', PIEDRA);
  caja(35.8, 37, 0, HB, 43.2, 51.2, 'concreto', OSCURO);

  // ---------- dark base ----------
  caja(5.1, 37, 3.8, HB, 1.9, 12.6, 'concreto', OSCURO);
  caja(5.1, 37, 0, 3.8, 3, 12.6, 'concreto', OSCURO);
  caja(5.1, 5.9, 0, 3.8, 1.9, 3.1, 'concreto', OSCURO);
  caja(36.2, 37, 0, 3.8, 1.9, 3.1, 'concreto', OSCURO);
  caja(4.9, 6.3, 0, 5.9, 19.2, 36.1, 'concreto', OSCURO);
  caja(35.9, 37.2, 0, 5.9, 19.2, 36.1, 'concreto', OSCURO);
  caja(16, 36, 0, 5.9, 50.9, 51.3, 'concreto', OSCURO);

  // ---------- cladding joints ----------
  function juntas(cara, a0, a1, y0, y1, p, color, paso, ancho, vert) {
    const q = fuera(cara, p, 0.02);
    const n = Math.round((y1 - y0) / paso), h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + i * h;
      if (i > 0) pano(cara, a0, a1, y - 0.02, y + 0.02, q, 'liso', color);
      if (vert) for (let a = a0 + (i % 2 ? ancho : ancho / 2); a < a1 - 0.2; a += ancho)
        pano(cara, a - 0.015, a + 0.015, y, y + h, q, 'liso', color);
    }
  }
  juntas('izq', 1.7, 12.5, HB, H, 4.9, JUNTA, 0.8, 1.8, true);
  juntas('der', 1.7, 12.5, HB, H, 37.2, JUNTA, 0.8, 1.8, true);
  juntas('izq', 43.2, 57.6, HB, H, 3.2, JUNTA, 1, 2.4, true);
  juntas('der', 43.2, 51.3, HB, H, 37.2, JUNTA, 1, 2.4, true);
  juntas('fondo', 3.2, 16.2, HB, H, 57.6, JUNTA, 1, 2.4, false);
  juntas('frente', 4.9, 37.2, 27.1, H, 1.7, JUNTA, 0.7, 1.8, true);
  juntas('izq', 12.5, 19.2, 0, H, 4.9, JUNTA2, 1.5, 2.2, false);
  juntas('der', 12.5, 19.2, 0, H, 37.2, JUNTA2, 1.5, 2.2, false);
  juntas('izq', 36.1, 43.2, 0, H, 3.2, JUNTA2, 1.5, 2.2, false);
  juntas('der', 36.1, 43.2, 0, H, 37.2, JUNTA2, 1.5, 2.2, false);
  juntas('frente', 3.2, 6.2, 6, H, 36.1, JUNTA2, 1.5, 2.2, false);
  juntas('frente', 5.1, 37, 3.8, HB, 1.9, JUNTA2, 0.6, 2, false);
  juntas('izq', 1.9, 12.5, 0, HB, 5.1, JUNTA2, 0.7, 2, false);
  juntas('der', 1.9, 12.5, 0, HB, 37, JUNTA2, 0.7, 2, false);

  // ---------- windows ----------
  const V = { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 1, ny: 2 };
  function vent(cara, c, j, p, w) {
    ventana(cara, c - w / 2, c + w / 2, sill(j), sill(j) + 1.9, p, V);
  }
  const BX0 = 19.8, BX1 = 30, BY0 = 14.6, BY1 = 24.3;

  // front: seven bays by six storeys, interrupted by the projecting box
  const colF = [9.4, 13.4, 17.4, 21.4, 25.3, 29.2, 33.4];
  for (let j = 0; j < 6; j++) for (const c of colF) {
    if (j >= 2 && j <= 4 && c > BX0 - 0.8 && c < BX1 + 0.8) continue;
    vent('frente', c, j, 3.2, 1.3);
  }

  // projecting box: dark frame, white inner face, two pairs of windows per storey
  caja(BX0, BX1, BY0, BY1, 1.75, 3.3, 'concreto', OSCURO);
  caja(BX0, BX0 + 0.35, BY0, BY1, 1.3, 1.8, 'concreto', OSCURO);
  caja(BX1 - 0.35, BX1, BY0, BY1, 1.3, 1.8, 'concreto', OSCURO);
  caja(BX0 + 0.35, BX1 - 0.35, BY0, BY0 + 0.35, 1.3, 1.8, 'concreto', OSCURO);
  caja(BX0 + 0.35, BX1 - 0.35, BY1 - 0.35, BY1, 1.3, 1.8, 'concreto', OSCURO);
  pano('frente', BX0 + 0.35, BX1 - 0.35, BY0 + 0.35, BY1 - 0.35, 1.72, 'liso', BLANCO);
  for (let j = 2; j <= 4; j++) for (const c of [21.6, 23.2, 26.6, 28.2]) vent('frente', c, j, 1.72, 1.35);

  // recessed white stretches of both sides
  for (let j = 0; j < 6; j++) {
    for (const c of [20.3, 23.9, 29, 34]) vent('izq', c, j, 6.2, 1.4);
    for (const c of [21.4, 25.5, 29.7, 33.9]) vent('der', c, j, 36, 1.4);
    for (const c of [18.5, 22, 25.5, 29, 32.5]) vent('fondo', c, j, 51, 1.4);
  }
  ventana('izq', 19.5, 25, 6.4, 7.2, 6.2, { vidrio: 0x24406e, marco: 0x2b3140, nx: 4, ny: 1 });

  // corridor strips: glass alternating with white panels
  function tira(cara, a0, a1, p) {
    pano(cara, a0, a1, 8.9, 27, fuera(cara, p, 0.04), 'liso', 0xd9dbdd);
    for (let j = 0; j < 6; j++)
      ventana(cara, a0 + 0.03, a1 - 0.03, sill(j) - 0.1, sill(j) + 2, fuera(cara, p, 0.04),
        { vidrio: 0x82909a, marco: 0xa4a8ad, nx: 1, ny: 2 });
  }
  tira('izq', 10.2, 11.9, 4.9);
  tira('der', 10.2, 11.9, 37.2);
  tira('izq', 47.4, 49.2, 3.2);
  tira('fondo', 8.8, 10.6, 57.6);

  // ---------- ground floor ----------
  const T = { vidrio: 0x4f6b64, marco: 0x2b2d33, grosor: 0.09, saliente: 0.06, nx: 3, ny: 1 };
  rejilla(14.2, 29, 0.3, 3.6, 4, 1, (a0, a1, y0, y1) => ventana('frente', a0, a1, y0, y1, 3, T), { margenX: 0.12, margenY: 0 });
  ventana('frente', 7.6, 9.6, 0.1, 3.4, 3, { vidrio: 0x54656e, marco: 0x8d9298, nx: 2, ny: 1 });
  ventana('frente', 10, 13.4, 0.1, 3.4, 3, { vidrio: 0x54656e, marco: 0x8d9298, nx: 4, ny: 1 });
  ventana('frente', 30.6, 35.2, 0.9, 3.4, 3, T);
  caja(7.2, 13.8, 3.55, 3.85, 1.7, 3.1, 'metal', 0x6d7178);
  aviso('frente', 7.6, 13.4, 4.3, 5.4, 1.84, 'cityexpress plus', { fondo: OSCURO, tinta: 0xf2f2f2 });
  // service doors on the right side
  caja(36.9, 37.08, 0, 2.9, 7, 9.6, 'metal', 0xc9cdcd);
  pano('der', 8.27, 8.33, 0, 2.9, 37.1, 'liso', 0x6f7476);
  // service doors at the rear
  caja(22, 25, 0, 3, 51.2, 51.36, 'metal', 0x8b8f93);
  caja(28, 29.2, 0, 2.4, 51.2, 51.36, 'metal', 0x8b8f93);

  // vertical brand panel below the stone corner
  caja(4.85, 5.2, 0, HB, 8.6, 10.7, 'liso', 0xd8dcdc);
  aviso('izq', 8.6, 10.7, 6.5, 8.45, 4.82, 'plus', { fondo: AZUL, tinta: 0xffffff });
  aviso('izq', 8.6, 10.7, 4.6, 6.5, 4.82, 'express', { fondo: 0x2f6b4a, tinta: 0xffffff });
  aviso('izq', 8.6, 10.7, 2.9, 4.6, 4.82, 'junior', { fondo: 0x6f9447, tinta: 0xf4e04a });

  // ---------- high signs ----------
  aviso('izq', 7, 9.6, 26.3, 27.3, 4.83, 'hotel', { fondo: PIEDRA, tinta: 0xf4f4f4 });
  aviso('izq', 3.3, 9.6, 25.1, 26.3, 4.83, 'cityexpress', { fondo: PIEDRA, tinta: AZUL });
  aviso('izq', 3.3, 6.2, 24, 25.1, 4.83, 'Plus', { fondo: PIEDRA, tinta: AZUL });
  aviso('izq', 53.9, 56.6, 26.3, 27.3, 3.13, 'hotel', { fondo: PIEDRA, tinta: 0xf4f4f4 });
  aviso('izq', 50.2, 56.6, 25.1, 26.3, 3.13, 'cityexpress', { fondo: PIEDRA, tinta: 0xf0dc4a });
  aviso('izq', 50.2, 53.4, 24, 25.1, 3.13, 'Junior', { fondo: PIEDRA, tinta: 0xf0dc4a });
  aviso('frente', 5.6, 13.2, 27.2, 28.4, 1.63, 'cityexpress Plus', { fondo: PIEDRA, tinta: AZUL });

  // ---------- roof ----------
  techo(5.5, 36.6, 3.6, 19.2, HR + 0.03, 'concreto', GRAVA);
  techo(6.2, 36, 19.2, 51, HR + 0.03, 'concreto', GRAVA);
  techo(3.8, 15.6, 51, 57, HR + 0.03, 'concreto', GRAVA);
  // low white parapets over the recessed stretches and the back
  caja(6.2, 6.5, HR - 0.1, 27.8, 19.2, 36.1, 'liso', BLANCO);
  caja(35.7, 36, HR - 0.1, 27.8, 19.2, 36.1, 'liso', BLANCO);
  caja(16.2, 36, HR - 0.1, 27.8, 50.7, 51, 'liso', BLANCO);
  // stair and lift housings, set well back
  caja(17, 24, HR, 30.2, 22, 28, 'liso', 0xc9cacb);
  techo(16.9, 24.1, 21.9, 28.1, 30.22, 'concreto', GRAVA);
  caja(20, 21, HR, 29.4, 21.94, 22.1, 'metal', 0x7d8186);
  caja(9, 13, HR, 29.8, 45, 50, 'liso', 0xc9cacb);
  // air-conditioning units
  for (let i = 0; i < 4; i++) {
    caja(26.5 + i * 2.1, 28 + i * 2.1, HR, 28.6, 31, 32.6, 'metal', 0xa9adb0);
    caja(26.5 + i * 2.1, 28 + i * 2.1, HR, 28.6, 34, 35.6, 'metal', 0xa9adb0);
  }
  // lightning rods
  for (const [x, z] of [[5.2, 2], [36.9, 2], [5.2, 18.8], [3.5, 36.6], [3.5, 57.2]])
    caja(x - 0.03, x + 0.03, H - 0.1, 30.4, z - 0.03, z + 0.03, 'metal', 0x777b80);
}
