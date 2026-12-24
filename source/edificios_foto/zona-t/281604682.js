export const medidas = { ancho: 19.4, fondo: 10.4, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x74402f, ROJO2 = 0x683628, JUNTA = 0x35201b;
  const PIEDRA = 0xb9a88a, PIEDRA2 = 0xa39275, CLARO = 0xd9d8d2, BLANCO = 0xe6e5e0;
  const VID = 0x4a5a62, OSC = 0x2c3033, GRIS = 0x8d8f8e, VERDE = 0x4b6236, VERDE2 = 0x5d7440;

  // ---------- Left volume: two-storey cube clad in red-brown boards ----------
  const CF = 2.56, CI = 0.12, CH = 7.0;
  caja(CI, 6.5, 0, CH, CF, 10.22, 'liso', JUNTA);
  techo(CI, 6.4, CF, 10.22, CH + 0.01, 'concreto', 0x85827b);

  const filas = 16, hf = CH / filas;
  function tablasFrente(x0, x1, y0, y1, n){
    for (let r = 0; r < filas; r++){
      const a = r * hf + 0.02, b = (r + 1) * hf - 0.03;
      if (a < y0 - 0.05 || b > y1 + 0.05) continue;
      const w = (x1 - x0) / n;
      for (let c = 0; c < n; c++)
        caja(x0 + c * w + 0.015, x0 + (c + 1) * w - 0.015, a, b, CF - 0.11, CF + 0.02, 'liso', (r + c) % 2 ? ROJO : ROJO2);
    }
  }
  function tablasIzq(z0, z1, y0, y1, n){
    for (let r = 0; r < filas; r++){
      const a = r * hf + 0.02, b = (r + 1) * hf - 0.03;
      if (a < y0 - 0.05 || b > y1 + 0.05) continue;
      const w = (z1 - z0) / n;
      for (let c = 0; c < n; c++)
        caja(0.02, CI + 0.02, a, b, z0 + c * w + 0.015, z0 + (c + 1) * w - 0.015, 'liso', (r + c) % 2 ? ROJO : ROJO2);
    }
  }
  // Front cladding around the white shopfront
  tablasFrente(0.02, 0.6, 0, CH, 1);
  tablasFrente(4.6, 6.39, 0, CH, 2);
  tablasFrente(0.6, 4.6, 14 * hf, CH, 3);
  caja(0.6, 4.6, 0, 14 * hf, CF - 0.05, CF + 0.02, 'liso', BLANCO);
  ventana('frente', 0.75, 4.45, 3.7, 5.95, CF - 0.05, {vidrio: VID, marco: BLANCO, grosor: 0.12, nx: 3, ny: 1});
  aviso('frente', 0.8, 4.4, 2.95, 3.45, CF - 0.07, 'MACKLIN', {fondo: BLANCO, tinta: 0x4a2a24});
  ventana('frente', 0.75, 1.75, 0.15, 2.8, CF - 0.05, {vidrio: OSC, marco: BLANCO, grosor: 0.1});
  ventana('frente', 1.85, 3.35, 0.05, 2.8, CF - 0.05, {vidrio: OSC, marco: BLANCO, grosor: 0.1, nx: 2});
  ventana('frente', 3.45, 4.45, 0.15, 2.8, CF - 0.05, {vidrio: OSC, marco: BLANCO, grosor: 0.1});
  caja(2.53, 2.57, 0.9, 1.6, CF - 0.14, CF - 0.05, 'metal', 0xb9bbba);

  // Left side: boards, with a glazed opening beside the street corner
  tablasIzq(2.46, 3.1, 0, CH, 1);
  tablasIzq(3.1, 5.1, 0, 8 * hf, 2);
  tablasIzq(3.1, 5.1, 14 * hf, CH, 2);
  tablasIzq(5.1, 10.2, 0, CH, 4);
  ventana('izq', 3.15, 5.05, 8 * hf + 0.05, 14 * hf - 0.05, CI, {vidrio: VID, marco: BLANCO, grosor: 0.1, nx: 2});

  // Roof terrace coping, planters and railing
  caja(0.04, 6.39, CH, 7.22, 2.44, 2.8, 'liso', ROJO2);
  caja(0.04, 0.4, CH, 7.22, 2.8, 10.2, 'liso', ROJO2);
  caja(0.4, 6.39, CH, 7.22, 9.9, 10.2, 'liso', ROJO2);
  caja(0.5, 6.3, CH, 7.45, 2.85, 3.45, 'concreto', 0x6b5a4c);
  for (let i = 0; i < 14; i++){
    const x = 0.5 + i * 0.41, h = 0.35 + ((i * 7) % 5) * 0.09;
    caja(x, x + 0.4, 7.4, 7.45 + h, 2.8 + (i % 3) * 0.05, 3.45, 'liso', i % 2 ? VERDE : VERDE2);
  }
  baranda('izq', 2.85, 10.1, 7.22, 0.22, {alto: 0.85, color: 0x3a3a3a, cada: 0.3});

  // ---------- Stone house on the right ----------
  const SF = 0.2, SH = 8.8, SD = 19.34;
  caja(6.42, SD, 0, SH, SF, 10.3, 'concreto', PIEDRA);
  techo(6.42, SD, SF, 10.3, SH + 0.01, 'concreto', 0x8b877e);
  // Plinth and coping
  caja(6.42, SD, 0, 0.5, SF - 0.08, SF + 0.05, 'concreto', PIEDRA2);
  caja(6.42, SD, SH, 9.5, SF, SF + 0.25, 'concreto', PIEDRA);
  caja(6.42, SD, 9.5, 9.62, SF - 0.08, SF + 0.33, 'concreto', 0xc9bda4);
  caja(6.42, 6.67, SH, 9.5, SF + 0.25, 4.9, 'concreto', PIEDRA);
  caja(SD - 0.25, SD, SH, 9.5, SF + 0.25, 10.3, 'concreto', PIEDRA);
  // Fine stone joints
  for (let k = 1; k < 17; k++){
    const y = 0.5 + k * 0.5;
    pano('frente', 6.44, SD - 0.02, y, y + 0.025, SF - 0.012, 'liso', PIEDRA2);
    if (y < 8.7) pano('izq', 0.22, 2.45, y, y + 0.025, 6.408, 'liso', PIEDRA2);
  }

  function rombo(cx, cy, r, z){
    const q = (s, zz, m, c) => cuad([cx - s, cy, zz], [cx, cy - s, zz], [cx + s, cy, zz], [cx, cy + s, zz], m, c);
    q(r + 0.14, z - 0.02, 'liso', 0x584a3c);
    q(r, z - 0.035, 'vidrio', OSC);
  }
  // Two facade modules: projecting window bay, diamond window, plain stone
  const mods = [7.5, 13.7];
  for (let m = 0; m < mods.length; m++){
    const x = mods[m];
    caja(x, x + 2.5, 3.1, 9.2, SF - 0.4, SF + 0.05, 'concreto', 0xc0b093);
    caja(x - 0.06, x + 2.56, 9.2, 9.34, SF - 0.46, SF + 0.05, 'concreto', 0xc9bda4);
    caja(x - 0.06, x + 2.56, 2.96, 3.1, SF - 0.46, SF + 0.05, 'concreto', PIEDRA2);
    for (let f = 0; f < 2; f++){
      const y = f ? 6.65 : 3.75;
      ventana('frente', x + 0.45, x + 2.05, y, y + 1.65, SF - 0.4, {vidrio: OSC, marco: 0x5a4c3e, grosor: 0.08, nx: 2});
      caja(x + 0.35, x + 2.15, y - 0.12, y, SF - 0.5, SF - 0.38, 'concreto', 0xcfc4ae);
    }
    rombo(x + 3.65, 7.5, 0.68, SF);
    ventana('frente', x + 3.05, x + 4.25, 3.75, 5.4, SF, {vidrio: OSC, marco: 0x5a4c3e, grosor: 0.08, nx: 2});
    caja(x + 2.95, x + 4.35, 3.63, 3.75, SF - 0.12, SF + 0.02, 'concreto', 0xcfc4ae);
  }
  // Ground floor
  ventana('frente', 7.8, 9.7, 0.65, 2.6, SF, {vidrio: OSC, marco: 0x4a4038, nx: 3});
  ventana('frente', 10.5, 12.3, 0.06, 2.6, SF - 0.08, {vidrio: OSC, marco: 0x4a3024, grosor: 0.12, nx: 2});
  caja(10.2, 12.6, 2.75, 2.9, SF - 0.8, SF + 0.05, 'liso', 0x51463c);
  ventana('frente', 14.0, 15.9, 0.65, 2.6, SF, {vidrio: OSC, marco: 0x4a4038, nx: 3});
  ventana('frente', 16.7, 18.4, 0.65, 2.6, SF, {vidrio: OSC, marco: 0x4a4038, nx: 2});

  // ---------- Set-back top storey with terrace ----------
  caja(7.9, 19.1, SH, 11.3, 2.7, 10.15, 'liso', 0xaaa394);
  caja(7.8, 19.3, 11.3, 11.58, 1.9, 10.28, 'liso', CLARO);
  techo(7.85, 19.25, 1.95, 10.23, 11.59, 'concreto', 0xa5a5a0);
  rejilla(8.3, 18.9, 9.0, 11.15, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.7, {vidrio: OSC, marco: 0x5c5a55, nx: 2});
  }, {margenX: 0.12, margenY: 0});
  for (let i = 0; i < 4; i++){
    const x = 8.2 + i * 3.55;
    caja(x, x + 0.14, SH, 11.3, 2.0, 2.14, 'metal', 0x6a675f);
  }
  baranda('frente', 6.6, 19.2, 9.62, SF + 0.12, {alto: 0.45, color: 0x44423e, cada: 0.35});
  // Terrace planting
  for (let i = 0; i < 9; i++){
    const x = 7.0 + i * 1.32, h = 0.95 + ((i * 3) % 4) * 0.12;
    caja(x, x + 0.85, SH, SH + h, SF + 0.25, SF + 0.8, 'liso', i % 2 ? VERDE : VERDE2);
  }

  // ---------- Arched, glazed attic behind the cube ----------
  const AX = 5.55, AF = 4.95, AB = 10.12, AY = 10.6, R = 2.2, RI = 1.95;
  caja(AX - R, AX + R, CH - 0.1, AY, AF, AB, 'liso', 0xc5c4bd);
  ventana('frente', AX - 1.9, AX + 1.9, 7.35, 10.35, AF, {vidrio: VID, marco: BLANCO, grosor: 0.13, nx: 4, ny: 3});
  ventana('izq', 5.7, 7.3, 8.0, 10.0, AX - R, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('izq', 7.8, 9.4, 8.0, 10.0, AX - R, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(AX - R, AX + R, AY - 0.12, AY + 0.06, AF - 0.1, AF + 0.1, 'liso', BLANCO);
  const N = 16, zf = AF - 0.1;
  for (let i = 0; i < N; i++){
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    const P = (r, c, s, z) => [AX + r * c, AY + r * Math.max(0, s), z];
    // Vault, white rim, glazed front, closed back
    cuad(P(R, c0, s0, zf), P(R, c1, s1, zf), P(R, c1, s1, AB), P(R, c0, s0, AB), 'metal', 0xc9ccca);
    cuad(P(RI, c0, s0, zf), P(R, c0, s0, zf), P(R, c1, s1, zf), P(RI, c1, s1, zf), 'liso', BLANCO);
    cuad([AX + RI * c0, AY, AF - 0.04], P(RI, c0, s0, AF - 0.04), P(RI, c1, s1, AF - 0.04), [AX + RI * c1, AY, AF - 0.04], 'vidrio', VID);
    cuad([AX + R * c0, AY, AB], P(R, c0, s0, AB), P(R, c1, s1, AB), [AX + R * c1, AY, AB], 'liso', 0xc5c4bd);
  }
  for (let i = 1; i < 6; i++){
    const t = Math.PI * i / 6, c = Math.cos(t), s = Math.sin(t), e = 0.035, z = AF - 0.07;
    cuad([AX - e * s, AY + e * c + 0.04, z], [AX + e * s, AY - e * c + 0.04, z],
      [AX + 2 * c + e * s, AY + 2 * s - e * c, z], [AX + 2 * c - e * s, AY + 2 * s + e * c, z], 'liso', BLANCO);
  }

  // ---------- Roof equipment ----------
  caja(15.6, 18.2, 11.55, 12.6, 6.8, 9.6, 'liso', 0xb8b6ae);
  caja(15.5, 18.3, 12.6, 12.7, 6.7, 9.7, 'liso', CLARO);
  caja(10.2, 11.5, 11.55, 12.3, 6.5, 7.5, 'metal', GRIS);
  caja(12.1, 13.4, 11.55, 12.3, 6.5, 7.5, 'metal', GRIS);

  // ---------- Rear facade; the right side remains a blank party wall ----------
  for (let f = 0; f < 3; f++){
    const y = 0.9 + f * 2.9;
    rejilla(8.2, 18.8, y, y + 1.5, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 10.3, {vidrio: OSC, marco: 0x5a4c3e, nx: 2, saliente: 0.05});
    }, {margenX: 0.35, margenY: 0});
  }
  ventana('fondo', 1.0, 2.8, 4.2, 5.9, 10.22, {vidrio: OSC, marco: BLANCO, nx: 2, saliente: 0.05});
  ventana('fondo', 3.6, 5.4, 4.2, 5.9, 10.22, {vidrio: OSC, marco: BLANCO, nx: 2, saliente: 0.05});
  ventana('fondo', 2.4, 3.5, 0.05, 2.4, 10.22, {vidrio: OSC, marco: 0x4a4038, saliente: 0.05});
}
