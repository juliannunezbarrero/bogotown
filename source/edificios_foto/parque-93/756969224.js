export const medidas = { ancho: 20, fondo: 35.6, alto: 6.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const HORM = 0x96948f, HORM2 = 0x85837e, OSC = 0x2b2f36, ACERO = 0xd6d8da;
  const maderas = [0xa8957a, 0x9f8c71, 0xb09d82, 0xa39076];

  // ---------- Tall volume clad with timber fins (left) ----------
  const XT = 5.3, HT = 6.45, HM = 6.2, ZT = 14;
  caja(0, XT, 0, HM, 0.45, ZT, 'concreto', HORM2);
  caja(0, XT, 0, 0.3, 0.02, 0.45, 'concreto', 0xa7a59f);
  techo(0.2, XT - 0.2, 0.7, ZT - 0.2, HM + 0.01, 'concreto', 0x77756f);
  caja(0, 0.18, HM, HM + 0.15, 0.5, ZT, 'concreto', HORM);
  caja(XT - 0.18, XT, HM, HM + 0.15, 0.5, ZT, 'concreto', HORM);
  caja(0.18, XT - 0.18, HM, HM + 0.15, ZT - 0.18, ZT, 'concreto', HORM);

  // Oblique fins: right edge is the one that projects the most
  const N = 12, paso = XT / N, zA = 0.2, zB = 0.0, zW = 0.5;
  for (let i = 0; i < N; i++) {
    const a = i * paso + 0.07, b = a + 0.3;
    const d = (i % 2) * 0.07;
    const ys = [0.3, 2.62 + d, 4.6 - d, HT];
    for (let s = 0; s < 3; s++) {
      const y0 = ys[s], y1 = ys[s + 1];
      const col = maderas[(i * 3 + s) % 4];
      cuad([a, y0, zA], [b, y0, zB], [b, y1, zB], [a, y1, zA], 'liso', col);
      cuad([b, y0, zB], [b, y0, zW], [b, y1, zW], [b, y1, zB], 'liso', 0x6f6352);
      cuad([a, y0, zA], [a, y0, zW], [a, y1, zW], [a, y1, zA], 'liso', 0x897a64);
      // joint between boards
      if (s > 0) {
        cuad([a, y0 - 0.012, zA - 0.006], [b, y0 - 0.012, zB - 0.0],
             [b, y0 + 0.012, zB - 0.0], [a, y0 + 0.012, zA - 0.006], 'liso', 0x5b4f40);
      }
    }
    cuad([a, HT, zA], [b, HT, zB], [b, HT, zW], [a, HT, zW], 'liso', 0x9a886e);
    cuad([a, HM - 0.05, zW], [b, HM - 0.05, zW], [b, HT, zW], [a, HT, zW], 'liso', 0x897a64);
    // black fixing brackets in the gaps
    if (i < N - 1) {
      const g = b, h = a + paso;
      caja(g, h, 5.42, 5.52, 0.24, 0.45, 'metal', 0x17181a);
      caja(g, h, 3.08, 3.18, 0.24, 0.45, 'metal', 0x17181a);
      caja(g, h, 0.42, 0.5, 0.24, 0.45, 'metal', 0x17181a);
    }
  }

  // ---------- Low shop volume ----------
  const Z0 = 3.5, ZG = 4.4, ZF = 35.5, HR = 4.7, HP = 5.0, PISO = 0.45, YD = 3.35;
  caja(XT, 20, 0, HR, ZG, ZF, 'concreto', HORM);
  caja(0, XT, 0, HR, ZT, ZF, 'concreto', HORM);
  techo(XT + 0.2, 19.8, ZG + 0.2, ZF - 0.2, HR + 0.01, 'concreto', 0x7b7974);
  techo(0.2, XT + 0.2, ZT + 0.05, ZF - 0.2, HR + 0.01, 'concreto', 0x7b7974);
  // parapets
  caja(19.8, 20, HR, HP, ZG, ZF, 'concreto', HORM);
  caja(0, 0.2, HR, HP, ZT, ZF, 'concreto', HORM);
  caja(0.2, 19.8, HR, HP, ZF - 0.2, ZF, 'concreto', HORM);

  // access steps under the fascia
  caja(XT, 20, 0, 0.15, Z0, ZG, 'concreto', 0xb3b0a9);
  caja(XT, 20, 0.15, 0.3, Z0 + 0.3, ZG, 'concreto', 0xb3b0a9);
  caja(XT, 20, 0.3, PISO, Z0 + 0.6, ZG, 'concreto', 0xb3b0a9);

  // concrete fascia and dark awning box below it
  caja(XT, 20, YD, HP, 3.6, ZG + 0.2, 'concreto', 0x9b9994);
  caja(XT, 20, YD - 0.17, YD + 0.06, Z0, 3.95, 'metal', 0x39424f);
  pano('frente', XT, 20, YD + 0.06, YD + 0.1, 3.59, 'metal', 0x5d6672);
  // formwork joints
  for (const x of [7.75, 16.05, 18.1]) pano('frente', x, x + 0.015, YD + 0.1, HP, 3.592, 'liso', 0x7d7b76);

  // vertical light bars on the fascia
  const barras = [[5.5, 3.95, 4.85], [6.45, 3.5, 4.0], [7.45, 3.95, 4.88], [8.2, 3.5, 4.02],
                  [15.75, 4.3, 4.88], [16.8, 3.55, 4.15], [17.8, 3.95, 4.85], [18.9, 3.6, 4.3]];
  for (const [x, y0, y1] of barras) caja(x, x + 0.07, y0, y1, 3.53, 3.6, 'liso', 0xe4e5e4);

  // main sign
  aviso('frente', 8.75, 15.05, 3.6, 4.82, 3.58, 'Casaideas.', {fondo: 0x9b9994, tinta: 0xe3e5e8});

  // end piers
  caja(19.65, 20, PISO, YD, 3.7, ZG, 'concreto', HORM);
  caja(XT, 5.45, PISO, YD, 3.7, ZG, 'concreto', HORM2);
  // timber panel at the right end
  caja(18.55, 19.65, PISO, YD, ZG - 0.12, ZG, 'liso', 0x6b4a33);
  for (let k = 1; k < 5; k++)
    pano('frente', 18.55 + k * 0.22, 18.57 + k * 0.22, PISO, YD, ZG - 0.125, 'liso', 0x4b3324);

  // shopfront glazing
  const vid = 0x39423f, mar = 0x33373a;
  const cortes = [5.45, 7.15, 8.95, 10.75, 14.05, 15.55, 17.05, 18.55];
  for (let i = 0; i < cortes.length - 1; i++) {
    if (i === 3) continue;
    ventana('frente', cortes[i], cortes[i + 1], PISO, YD - 0.1, ZG, {vidrio: vid, marco: mar, grosor: 0.035, saliente: 0.04});
  }
  // glass entrance doors with fixed transom
  ventana('frente', 10.75, 14.05, 2.8, YD - 0.1, ZG, {vidrio: vid, marco: mar, grosor: 0.04, saliente: 0.05, nx: 2});
  for (let k = 0; k < 3; k++) {
    const a = 10.75 + k * 1.1;
    ventana('frente', a, a + 1.1, PISO, 2.8, ZG, {vidrio: 0x2d3533, marco: mar, grosor: 0.04, saliente: 0.05});
    caja(a + 0.93, a + 0.97, 1.2, 1.9, ZG - 0.1, ZG, 'metal', ACERO);
  }
  caja(XT, 19.65, YD - 0.1, YD, ZG - 0.08, ZG, 'metal', 0x25282b);

  // green display base and window posters
  caja(7.2, 10.7, PISO, 0.78, ZG - 0.07, ZG, 'liso', 0x4d9a7c);
  caja(7.75, 8.85, 1.5, 3.05, ZG - 0.07, ZG, 'liso', 0xa9bd5c);
  aviso('frente', 7.8, 8.8, 2.75, 3.0, ZG - 0.08, 'REUTILIZA', {fondo: 0xa9bd5c, tinta: 0x35502c});
  pano('frente', 8.0, 8.55, 2.05, 2.65, ZG - 0.075, 'liso', 0xe0b795);
  pano('frente', 7.95, 8.7, 1.6, 2.0, ZG - 0.075, 'liso', 0xb9573c);
  caja(9.0, 9.6, 1.75, 2.55, ZG - 0.07, ZG, 'liso', 0xd9dcd8);
  caja(9.75, 10.65, 1.7, 2.45, ZG - 0.07, ZG, 'liso', 0xe9efe6);
  aviso('frente', 9.8, 10.6, 2.08, 2.4, ZG - 0.08, 'IDEAS', {fondo: 0xe9efe6, tinta: 0x2f9148});
  aviso('frente', 9.8, 10.6, 1.76, 2.08, ZG - 0.08, 'VERDES', {fondo: 0xe9efe6, tinta: 0x2f9148});

  // ---------- Roof ----------
  // low dark gabled roof behind the fascia
  const gx0 = 11.2, gx1 = 18.2, gm = 14.7, gz0 = 13, gz1 = 30, ge = 5.1, gc = 6.0;
  caja(gx0 + 0.3, gx1 - 0.3, HR, ge, gz0 + 0.3, gz1 - 0.3, 'liso', 0x4a4540);
  cuad([gx0, ge, gz0], [gx0, ge, gz1], [gm, gc, gz1], [gm, gc, gz0], 'metal', 0x3b3a3b);
  cuad([gx1, ge, gz0], [gx1, ge, gz1], [gm, gc, gz1], [gm, gc, gz0], 'metal', 0x3b3a3b);
  cuad([gx0, ge, gz0], [gx1, ge, gz0], [gm, gc, gz0], [gm, gc, gz0], 'liso', 0x443c36);
  cuad([gx0, ge, gz1], [gx1, ge, gz1], [gm, gc, gz1], [gm, gc, gz1], 'liso', 0x443c36);
  cuad([gx0, ge, gz0], [gx1, ge, gz0], [gx1, ge, gz1], [gx0, ge, gz1], 'liso', 0x443c36);
  // skylights and equipment
  for (let k = 0; k < 4; k++) {
    const z = 15.5 + k * 4.4;
    caja(6.4, 8.6, HR, HR + 0.2, z, z + 1.5, 'metal', 0x8d9092);
    techo(6.5, 8.5, z + 0.1, z + 1.4, HR + 0.21, 'vidrio', 0x7f97a3);
  }
  caja(1.4, 2.7, HR, HR + 0.9, 18, 19.1, 'metal', 0xb4b6b5);
  caja(1.4, 2.7, HR, HR + 0.9, 20, 21.1, 'metal', 0xb4b6b5);

  // ---------- Party walls: blank, with construction joints ----------
  for (let z = 8; z < 35; z += 4.5) {
    pano('der', z, z + 0.03, 0, HP, 20, 'liso', 0x7d7b76);
    if (z > ZT) pano('izq', z, z + 0.03, 0, HP, 0, 'liso', 0x7d7b76);
  }

  // ---------- Back ----------
  rejilla(1, 13, 2.5, 3.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: 0x4b5a60, marco: mar, nx: 2});
  }, {margenX: 0.35, margenY: 0.1});
  caja(14.6, 17.4, 0, 2.9, ZF - 0.05, ZF + 0.05, 'metal', 0x6d7072);
  for (let k = 1; k < 9; k++)
    pano('fondo', 14.6, 17.4, k * 0.32, k * 0.32 + 0.02, ZF + 0.06, 'liso', 0x515456);
  caja(18.1, 19.0, 0, 2.2, ZF - 0.05, ZF + 0.05, 'metal', 0x4b4f52);
}
