export const medidas = { ancho: 19, fondo: 29, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb0694c, L2 = 0xa55f45, LD = 0x8f503a;
  const V = 0x4f626e, V2 = 0x6d8290, M = 0xd9d8d2, MD = 0x3c3b39;
  const VERDE = 0x4f6656, CON = 0xa39a8c, GRIS = 0x7d7871;

  // ---------- main volumes ----------
  // left wing (behind the trees)
  caja(0, 6.9, 0, 7.9, 1.2, 5, 'ladrillo', L);
  caja(0, 6.9, 0, 9.4, 5, 28.6, 'ladrillo', L);
  // big blank brick volume
  caja(6.9, 12.4, 0, 10, 0, 12, 'ladrillo', L);
  caja(6.9, 12.4, 0, 9.4, 12, 28.6, 'ladrillo', L);
  // recessed window section
  caja(12.4, 15.6, 0, 9.1, 1, 28.6, 'ladrillo', L2);
  // right wing with green roof
  caja(15.6, 19, 0, 7.9, 1.2, 5, 'ladrillo', L);
  caja(15.6, 19, 0, 9.4, 5, 28.6, 'ladrillo', L);

  // ---------- brick fins, piers and chimneys ----------
  caja(6.6, 7.25, 0, 10.7, -0.15, 3.2, 'ladrillo', L2);
  caja(15.5, 16.2, 0, 9.8, 0.3, 5.2, 'ladrillo', L);
  caja(0, 0.35, 0, 9.6, 0.7, 5.2, 'ladrillo', L2);
  caja(18.65, 19, 0, 9.6, 0.7, 5.2, 'ladrillo', L2);
  caja(18.1, 18.75, 0, 10.6, 0.3, 1.7, 'ladrillo', L);
  // stepped buttresses at the right
  caja(17.4, 18.1, 0, 6.9, 0.2, 1.3, 'ladrillo', L);
  caja(16.2, 16.75, 0, 5.6, 0.2, 1.3, 'ladrillo', L2);
  caja(3.25, 3.85, 0, 8.6, 0.5, 2.6, 'ladrillo', L);

  // copings
  caja(7.25, 12.4, 10, 10.1, 0, 0.3, 'concreto', LD);
  caja(12.1, 12.4, 10, 10.1, 0.3, 12, 'concreto', LD);
  caja(12.4, 15.5, 9.1, 9.22, 0.92, 1.3, 'concreto', LD);
  caja(6.55, 7.3, 10.7, 10.78, -0.2, 3.25, 'concreto', LD);
  caja(18.05, 18.8, 10.6, 10.68, 0.25, 1.75, 'concreto', LD);

  // ---------- green pitched roofs ----------
  for (const [a, b] of [[0.35, 3.25], [3.85, 6.6], [16.2, 18.65]]) {
    inclinado(a, b, 7.95, 0.85, 9.5, 5.1, 'metal', VERDE);
    caja(a, b, 7.76, 7.95, 0.85, 1.25, 'metal', 0x3f5145);
    for (let x = a + 0.4; x < b - 0.1; x += 0.6) {
      cuad([x, 7.98, 0.85], [x + 0.06, 7.98, 0.85], [x + 0.06, 9.53, 5.1], [x, 9.53, 5.1], 'metal', 0x62796a);
    }
  }
  inclinado(3.25, 3.85, 7.95, 0.85, 9.5, 5.1, 'metal', VERDE);

  // ---------- flat roofs ----------
  techo(0.1, 6.8, 5.3, 28.5, 9.42, 'concreto', GRIS);
  techo(7.3, 12.1, 0.3, 11.9, 10.02, 'concreto', GRIS);
  techo(7, 12.3, 12.1, 28.5, 9.42, 'concreto', GRIS);
  techo(12.5, 15.5, 1.3, 28.5, 9.12, 'concreto', GRIS);
  techo(15.7, 18.9, 5.3, 28.5, 9.42, 'concreto', GRIS);
  // parapets
  caja(0, 0.2, 9.4, 9.8, 5.2, 28.6, 'ladrillo', L2);
  caja(18.8, 19, 9.4, 9.8, 5.2, 28.6, 'ladrillo', L2);
  caja(0.2, 12.4, 9.4, 9.8, 28.4, 28.6, 'ladrillo', L2);
  caja(12.4, 15.6, 9.1, 9.8, 28.4, 28.6, 'ladrillo', L2);
  caja(15.6, 18.8, 9.4, 9.8, 28.4, 28.6, 'ladrillo', L2);
  // group of three chimneys
  for (let i = 0; i < 3; i++) {
    const x = 8 + i * 1.2;
    caja(x, x + 0.65, 9.4, 10.9, 17, 18.3, 'ladrillo', L);
    caja(x - 0.04, x + 0.69, 10.9, 11, 16.96, 18.34, 'concreto', LD);
  }
  // skylights
  for (const z of [9, 15, 21]) {
    caja(2.2, 4.4, 9.4, 9.75, z, z + 1.8, 'metal', MD);
    techo(2.3, 4.3, z + 0.1, z + 1.7, 9.77, 'vidrio', V2);
    caja(16.4, 17.9, 9.4, 9.75, z, z + 1.8, 'metal', MD);
    techo(16.5, 17.8, z + 0.1, z + 1.7, 9.77, 'vidrio', V2);
  }

  // ---------- main facade: blank wall ----------
  for (const y of [3, 6]) pano('frente', 7.25, 12.4, y, y + 0.05, -0.01, 'ladrillo', LD);

  // ---------- main facade: recessed window section ----------
  // top storey: row of three small windows
  ventana('frente', 12.65, 13.3, 7.35, 8.3, 1, { vidrio: V, marco: M });
  ventana('frente', 13.65, 14.3, 7.35, 8.3, 1, { vidrio: V, marco: M });
  ventana('frente', 14.65, 15.3, 7.35, 8.3, 1, { vidrio: V, marco: M });
  // middle storey: larger windows
  ventana('frente', 12.6, 13.5, 4.3, 6.4, 1, { vidrio: V2, marco: M, ny: 2 });
  ventana('frente', 14.05, 15.3, 4.3, 6.4, 1, { vidrio: V2, marco: M, nx: 2 });
  caja(12.4, 15.5, 6.75, 6.9, 0.9, 1, 'concreto', CON);
  caja(12.4, 15.5, 3.55, 3.75, 0.85, 1, 'concreto', CON);
  // ground storey: entrance
  caja(12.4, 15.5, 2.65, 2.85, 0.1, 1, 'concreto', CON);
  caja(12.7, 13.75, 0, 2.35, 0.94, 1, 'liso', 0x54392a);
  ventana('frente', 14.05, 15.3, 0.8, 2.35, 1, { vidrio: V, marco: M, nx: 2 });

  // ---------- main facade: right wing ----------
  ventana('frente', 16.3, 18.05, 6.95, 7.7, 1.2, { vidrio: V2, marco: M, nx: 3 });
  ventana('frente', 16.3, 17.35, 5.75, 6.85, 1.2, { vidrio: V2, marco: M, nx: 2 });
  ventana('frente', 16.8, 17.35, 3.5, 5.3, 1.2, { vidrio: V2, marco: M });
  ventana('frente', 16.8, 17.35, 0.7, 2.4, 1.2, { vidrio: V, marco: M });
  caja(16.2, 18.1, 5.42, 5.6, 0.25, 1.2, 'concreto', CON);
  caja(16.2, 18.1, 2.8, 3, 0.7, 1.2, 'concreto', CON);

  // ---------- main facade: left wing ----------
  for (const [a, b] of [[0.55, 3.05], [4.05, 6.4]]) {
    ventana('frente', a, b, 6.35, 7.6, 1.2, { vidrio: V2, marco: M, nx: 3 });
    ventana('frente', a, b, 3.35, 5.4, 1.2, { vidrio: V2, marco: M, nx: 3 });
    caja(a - 0.2, b + 0.2, 2.85, 3.05, 0.3, 1.2, 'concreto', CON);
    baranda('frente', a - 0.2, b + 0.2, 3.05, 0.36, { alto: 0.95, color: MD, cada: 0.18 });
    caja(a - 0.2, b + 0.2, 5.85, 6.02, 1.1, 1.2, 'concreto', CON);
  }
  ventana('frente', 0.55, 3.05, 0.6, 2.4, 1.2, { vidrio: V, marco: M, nx: 3 });
  caja(4.05, 6.4, 0, 2.4, 1.12, 1.2, 'metal', 0x6a5a4c);
  for (let k = 1; k < 6; k++) pano('frente', 4.05, 6.4, k * 0.4, k * 0.4 + 0.03, 1.11, 'metal', MD);

  // ---------- side facades ----------
  for (const [cara, p] of [['izq', 0], ['der', 19]]) {
    for (let s = 0; s < 3; s++) {
      const y = s * 3;
      for (const z of [7, 12.5, 18, 23.5]) {
        ventana(cara, z, z + 1.3, y + 1, y + 2.3, p, { vidrio: V, marco: M, nx: 2 });
      }
      if (s > 0) pano(cara, 5.2, 28.6, y, y + 0.08, cara === 'izq' ? -0.01 : 19.01 - 0.01 + 0.005, 'ladrillo', LD);
    }
  }

  // ---------- back facade ----------
  const bays = [[0.8, 3.2], [4, 6.2], [7.6, 9.4], [10.1, 11.9], [12.9, 15.1], [16.2, 18.3]];
  for (let s = 0; s < 3; s++) {
    const y = s * 3;
    for (let i = 0; i < bays.length; i++) {
      const [a, b] = bays[i];
      if (s === 0 && i === 3) {
        caja(10.4, 11.5, 0, 2.3, 28.6, 28.66, 'liso', 0x54392a);
      } else {
        ventana('fondo', a, b, y + 0.9, y + 2.4, 28.6, { vidrio: V2, marco: M, nx: 2 });
      }
    }
    if (s > 0) caja(0, 19, y - 0.05, y + 0.12, 28.6, 28.68, 'concreto', CON);
  }
}
