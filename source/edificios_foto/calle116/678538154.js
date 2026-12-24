export const medidas = { ancho: 25.1, fondo: 38.1, alto: 21.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0x9e5b42, L2 = 0x8c4d38, L3 = 0xa9674c, OSC = 0x2a2321, MAR = 0x453831;
  const VO = 0x36424a, VC = 0xc3c9c9, VM = 0x7d898e, GRIS = 0x8b8780;
  const tonos = [VC, VO, VM, VC, VO, VC, VM];
  const tono = (i, j) => tonos[(i * 3 + j * 5 + i * j) % 7];
  const S = 4.7, R = 17.1, P = 17.7;
  const pisos = [6.2, 9.05, 11.9, 14.75]; // window sills, storeys 2 to 5
  const H = 1.55;

  // ---------- Main massing ----------
  caja(0, 2.5, S, R, 1.5, 17, 'ladrillo', L);
  caja(2.5, 10.5, S, R, 0, 17, 'ladrillo', L);
  caja(10.5, 13.2, S, R, 0.5, 17, 'ladrillo', L);
  caja(13.2, 23.7, S, R, 0, 17, 'ladrillo', L);
  caja(23.7, 25.1, S, R, 1.2, 17, 'ladrillo', L);
  // ground floor, recessed on the left and centre
  caja(0, 14.5, 0, S, 2, 17, 'ladrillo', L2);
  caja(14.5, 23.7, 0, S, 0, 17, 'ladrillo', L);
  caja(23.7, 25.1, 0, S, 1.2, 17, 'ladrillo', L);
  // soffits of the overhang
  const sof = (a, b, z) => cuad([a, S, z], [b, S, z], [b, S, 2], [a, S, 2], 'concreto', 0x6d625a);
  sof(0, 2.5, 1.5); sof(2.5, 10.5, 0); sof(10.5, 13.2, 0.5); sof(13.2, 14.5, 0);
  // rear wing
  caja(4, 21, 0, 16.6, 17, 37.9, 'ladrillo', L);

  // ---------- Parapets and roofs ----------
  const pf = (a, b, z) => caja(a, b, R, P, z, z + 0.25, 'ladrillo', L);
  pf(0, 2.5, 1.5); pf(2.5, 10.5, 0); pf(10.5, 13.2, 0.5); pf(13.2, 23.7, 0); pf(23.7, 25.1, 1.2);
  caja(0, 0.25, R, P, 1.75, 17, 'ladrillo', L);
  caja(24.85, 25.1, R, P, 1.45, 17, 'ladrillo', L);
  caja(2.5, 2.75, R, P, 0.25, 1.75, 'ladrillo', L);
  caja(23.45, 23.7, R, P, 0.25, 1.45, 'ladrillo', L);
  caja(0.25, 24.85, R, P, 16.75, 17, 'ladrillo', L);
  techo(0.25, 24.85, 1.75, 16.75, R + 0.03, 'concreto', GRIS);
  caja(4, 4.25, 16.6, 17.1, 17, 37.9, 'ladrillo', L);
  caja(20.75, 21, 16.6, 17.1, 17, 37.9, 'ladrillo', L);
  caja(4.25, 20.75, 16.6, 17.1, 37.65, 37.9, 'ladrillo', L);
  techo(4.25, 20.75, 17, 37.65, 16.63, 'concreto', GRIS);
  baranda('frente', 0.1, 4.2, P, 0.15 + 1.5, { alto: 0.6, color: 0x55504c, cada: 0.5 });
  baranda('frente', 18.8, 23.4, P, 0.12, { alto: 0.6, color: 0x55504c, cada: 0.5 });

  // ---------- Set-back penthouse ----------
  caja(4.3, 7.8, R, 19.5, 1.2, 13, 'ladrillo', L);
  caja(7.8, 14.4, R, 19.8, 1.8, 13, 'ladrillo', L);
  caja(14.4, 18.8, R, 19.4, 1.5, 13, 'ladrillo', L);
  techo(4.5, 7.8, 1.5, 12.8, 19.53, 'concreto', GRIS);
  techo(8, 14.2, 2.1, 12.8, 19.83, 'concreto', GRIS);
  techo(14.6, 18.6, 1.8, 12.8, 19.43, 'concreto', GRIS);
  ventana('frente', 8.4, 10, 17.5, 19.1, 1.8, { vidrio: VO, marco: MAR, nx: 2 });
  ventana('frente', 10.4, 13.1, 17.5, 19.1, 1.8, { vidrio: VM, marco: MAR, nx: 4 });
  ventana('frente', 14.9, 18.5, 17.5, 18.9, 1.5, { vidrio: VM, marco: MAR, nx: 5 });
  rejilla(5, 18, 17.6, 19, 5, 1, (a, b, c, d, i) => {
    ventana('fondo', a, b, c, d, 13, { vidrio: tono(i, 1), marco: MAR, nx: 2 });
  }, { margenX: 0.5, margenY: 0 });
  baranda('frente', 10.5, 13.2, P, 0.62, { alto: 0.5, color: 0x55504c, cada: 0.4 });
  // lift / stair core
  caja(10, 14, 19.8, 20.8, 7, 11, 'ladrillo', L2);

  // ---------- Tall brick piers / chimneys ----------
  const pilar = (a, b, y0, alto) => {
    caja(a, b, y0, alto - 0.15, -0.3, 2.0, 'ladrillo', L3);
    caja(a, b, alto - 0.15, alto, -0.3, 2.0, 'ladrillo', L2);
    pano('frente', a + 0.4, b - 0.4, alto - 0.75, alto - 0.4, -0.32, 'liso', OSC);
  };
  pilar(6.6, 7.8, 0, 21.5);
  pilar(13.3, 14.5, 0, 21.6);

  // ---------- Left recess and single windows ----------
  pisos.forEach((y, j) => {
    ventana('frente', 0.1, 1.18, y, y + H, 1.5, { vidrio: VO, marco: MAR });
    ventana('frente', 1.22, 2.42, y, y + H, 1.5, { vidrio: VC, marco: MAR, nx: 2 });
    ventana('frente', 4.05, 5.55, y, y + H, 0, { vidrio: j === 0 ? VO : VC, marco: MAR, nx: 2 });
    ventana('frente', 19.1, 20.6, y, y + H, 0, { vidrio: j % 2 ? VM : VO, marco: MAR, nx: 2 });
    ventana('frente', 23.85, 25, y, y + H, 1.2, { vidrio: VO, marco: MAR, nx: 2 });
  });

  // ---------- Projecting glazed bays ----------
  const mirador = (a, b, z, nx, k) => {
    caja(a, b, S, 16.75, z, 0, 'ladrillo', L);
    cuad([a, S, z], [b, S, z], [b, S, 0], [a, S, 0], 'concreto', 0x6d625a);
    pisos.forEach((y, j) => {
      const t = tono(k, j), y0 = y - 0.15, y1 = y + H + 0.1;
      ventana('frente', a + 0.04, b - 0.04, y0, y1, z, { vidrio: t, marco: MAR, nx });
      pano('frente', a + 0.08, b - 0.08, y0 + 0.42, y0 + 0.48, z - 0.065, 'metal', MAR);
      ventana('der', z + 0.04, -0.04, y0, y1, b, { vidrio: t, marco: MAR, saliente: 0.03 });
      ventana('izq', z + 0.04, -0.04, y0, y1, a, { vidrio: t, marco: MAR, saliente: 0.03 });
    });
  };
  mirador(7.95, 10.45, -0.7, 3, 1);
  mirador(14.7, 17.2, -0.7, 3, 3);
  mirador(22.05, 23.65, -0.5, 2, 4);

  // ---------- Central recessed strip with dark steel mast ----------
  pisos.forEach((y, j) => {
    ventana('frente', 10.6, 11.86, y, y + H - 0.2, 0.5, { vidrio: j === 1 ? VC : VM, marco: MAR, nx: 2 });
    ventana('frente', 12.18, 13.25, y, y + H - 0.2, 0.5, { vidrio: j === 2 ? VC : VO, marco: MAR, nx: 2 });
    pano('frente', 11.2, 11.45, y - 0.8, y - 0.55, 0.48, 'liso', OSC);
    pano('frente', 12.55, 12.8, y - 0.8, y - 0.55, 0.48, 'liso', OSC);
    caja(10.6, 13.25, y + H - 0.12, y + H - 0.04, 0.2, 0.5, 'metal', OSC);
  });
  caja(11.92, 12.12, S, 17.3, -0.2, 0.5, 'metal', OSC);

  // ---------- Ground floor, left: garage and planter ----------
  caja(2.5, 2.9, 0, S, 0, 2, 'ladrillo', L);
  caja(0, 2.5, 0, 2.1, 0.3, 2, 'ladrillo', L);
  baranda('frente', 0.05, 2.45, 2.1, 0.45, { alto: 0.8, color: OSC, cada: 0.2 });
  ventana('frente', 0.2, 2.4, 2.7, 4.4, 2, { vidrio: VO, marco: MAR, nx: 4 });
  pano('frente', 3, 6.5, 0, 2.7, 1.97, 'metal', 0x2f2824);
  for (let i = 0; i <= 14; i++) {
    const x = 3.05 + i * 0.24;
    caja(x, x + 0.05, 0, 2.7, 1.9, 1.98, 'metal', 0x5b4a3e);
  }
  caja(2.9, 6.6, 2.7, 2.95, 1.7, 2, 'concreto', 0x7b7068);
  ventana('frente', 3.2, 6.3, 3.1, 4.4, 2, { vidrio: VO, marco: MAR, nx: 4 });

  // ---------- Entrance steps and lobby ----------
  const n = 8, hy = 1.6 / n;
  for (let i = 0; i < n; i++) {
    caja(7.85, 10.4, i * hy, (i + 1) * hy, -1.4 + i * 0.29, 2, 'ladrillo', i % 2 ? 0xa56a52 : 0x96583f);
  }
  caja(10.4, 13.3, 0, 1.6, -0.3, 2, 'ladrillo', L);
  caja(10.4, 10.65, 0, 1.2, -1.4, -0.3, 'ladrillo', L);
  baranda('frente', 10.5, 13.3, 1.6, -0.18, { alto: 0.95, color: OSC, cada: 0.2 });
  ventana('frente', 8.1, 10.2, 1.65, 4.3, 2, { vidrio: VO, marco: OSC, nx: 3, ny: 2 });
  ventana('frente', 10.6, 13.2, 1.65, 4.3, 2, { vidrio: VO, marco: OSC, nx: 4, ny: 2 });
  caja(9.12, 9.17, 2.4, 3.2, 1.86, 2, 'metal', 0xb0a898);

  // ---------- Ground floor, right: raised garden edge and flats ----------
  caja(14.5, 25.1, 0, 0.7, -1.3, 0, 'ladrillo', L2);
  caja(23.7, 25.1, 0, 0.7, 0, 1.2, 'ladrillo', L2);
  techo(14.7, 24.9, -1.1, -0.02, 0.72, 'liso', 0x4f6b35);
  baranda('frente', 14.55, 25.05, 0.7, -1.2, { alto: 1.1, color: 0x1f1d1c, cada: 0.2 });
  ventana('frente', 14.8, 17.1, 2.7, 4.35, 0, { vidrio: VC, marco: MAR, nx: 4 });
  ventana('frente', 19.1, 20.6, 2.7, 4.35, 0, { vidrio: VO, marco: MAR, nx: 2 });
  ventana('frente', 22.1, 23.6, 2.7, 4.35, 0, { vidrio: VC, marco: MAR, nx: 3 });
  ventana('frente', 23.85, 25, 2.7, 4.35, 1.2, { vidrio: VO, marco: MAR, nx: 2 });

  // ---------- Rear wing and back (inferred, same rhythm) ----------
  const niveles = [2.8].concat(pisos);
  niveles.forEach((y, j) => {
    for (let i = 0; i < 5; i++) {
      const z = 18.6 + i * 3.9;
      const w = i % 2 ? 1.5 : 2.3;
      ventana('izq', z, z + w, y, y + 1.4, 4, { vidrio: tono(i, j), marco: MAR, nx: 2 });
      ventana('der', z, z + w, y, y + 1.4, 21, { vidrio: tono(i + 2, j), marco: MAR, nx: 2 });
    }
    for (let i = 0; i < 4; i++) {
      const x = 5 + i * 4.1;
      ventana('fondo', x, x + 2.5, y, y + 1.4, 37.9, { vidrio: tono(i + 1, j), marco: MAR, nx: 3 });
    }
    ventana('fondo', 1.1, 2.9, y, y + 1.4, 17, { vidrio: tono(1, j), marco: MAR, nx: 2 });
    ventana('fondo', 22.1, 23.9, y, y + 1.4, 17, { vidrio: tono(2, j), marco: MAR, nx: 2 });
  });
  pano('fondo', 11.7, 13.1, 0, 2.2, 37.93, 'metal', 0x4a3f38);
}
