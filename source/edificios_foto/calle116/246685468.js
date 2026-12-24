export const medidas = { ancho: 25.7, fondo: 35.1, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xcfcfcd, GRIS = 0x7d807c, GRIS2 = 0x6f726f, OSC = 0x2c2926, LADR = 0x9a5540;
  const VID = 0x3b464e, CORT = 0x98a2a5, SOF = 0xa49d8c;
  const Y1 = 3.7, H = 2.65, SP = 1.2, YT = Y1 + 4 * H, YP = YT + 1.1, YW = YT + 0.85;
  const BASE = 0.9;

  // ---------- main volumes (L-shaped plan) ----------
  caja(1.9, 25.3, 0, YT, 1.5, 16.5, 'concreto', BLANCO);
  caja(1.9, 15, 0, YT, 16.5, 34.8, 'concreto', BLANCO);
  techo(1.9, 25.3, 1.5, 16.5, YT + 0.02, 'concreto', 0x8b8a85);
  techo(1.9, 15, 16.5, 34.8, YT + 0.02, 'concreto', 0x8b8a85);
  // parapets
  caja(1.9, 25.3, YT, YW, 1.5, 1.75, 'concreto', BLANCO);
  caja(1.9, 2.15, YT, YW, 1.75, 34.8, 'concreto', BLANCO);
  caja(25.05, 25.3, YT, YW, 1.75, 16.5, 'concreto', BLANCO);
  caja(15, 25.05, YT, YW, 16.25, 16.5, 'concreto', BLANCO);
  caja(14.75, 15, YT, YW, 16.5, 34.8, 'concreto', BLANCO);
  caja(2.15, 14.75, YT, YW, 34.55, 34.8, 'concreto', BLANCO);

  // ---------- raised brick base with planting ----------
  caja(0, 20.3, 0, BASE, -1.2, 1.5, 'ladrillo', LADR);
  caja(0, 1.9, 0, BASE, 1.5, 34.8, 'ladrillo', LADR);
  caja(24.4, 25.7, 0, BASE, -1.2, 1.5, 'ladrillo', LADR);
  techo(0.25, 20.05, -0.95, 1.5, BASE + 0.02, 'liso', 0x5d7a35);
  techo(0.25, 1.9, 1.5, 34.5, BASE + 0.02, 'liso', 0x5d7a35);

  // ---------- projecting bays (street faces: outward = smaller p) ----------
  function bloque(cara, a0, a1, y0, y1, p0, p1, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p0, p1, mat, col);
    else caja(p0, p1, y0, y1, a0, a1, mat, col);
  }
  function cuerpo(cara, a0, a1, p, muro, cortes, semilla, yBase){
    const L = a1 - a0;
    for (let i = 0; i < 4; i++){
      const y = Y1 + i * H;
      bloque(cara, a0, a1, y, y + SP, p, muro + 0.05, 'concreto', GRIS);
      bloque(cara, a0, a1, y + SP, y + SP + 0.05, p - 0.04, muro + 0.05, 'metal', OSC);
      // glazed box: the glass turns the corners
      bloque(cara, a0 + 0.08, a1 - 0.08, y + SP + 0.05, y + H, p + 0.12, muro + 0.05, 'vidrio', VID);
      for (let k = 0; k < cortes.length - 1; k++){
        const claro = (i * 2 + k + semilla) % 5 < 2;
        ventana(cara, a0 + 0.08 + (L - 0.16) * cortes[k], a0 + 0.08 + (L - 0.16) * cortes[k + 1],
          y + SP + 0.05, y + H, p + 0.12, {vidrio: claro ? CORT : VID, marco: OSC, grosor: 0.05, saliente: 0.05});
      }
    }
    // blind grey parapet
    bloque(cara, a0, a1, YT, YP, p, muro + 0.25, 'concreto', GRIS);
    bloque(cara, a0, a1, YP, YP + 0.05, p - 0.03, muro + 0.25, 'metal', 0x4a4b49);
    // set-back ground floor with security grille
    const q = p + 0.35;
    bloque(cara, a0 + 0.05, a1 - 0.05, yBase, Y1, q, muro + 0.05, 'concreto', GRIS2);
    const b0 = a0 + 0.15, b1 = a1 - 0.15, v0 = 2.0, v1 = 3.5;
    ventana(cara, b0, b1, v0, v1, q, {vidrio: semilla % 2 ? 0x71807e : 0x4d5a5a, marco: OSC, grosor: 0.06, nx: L > 3 ? 3 : 2});
    const n = Math.max(5, Math.round((b1 - b0) / 0.36));
    for (let k = 0; k <= n; k++){
      const c = b0 + (b1 - b0 - 0.03) * k / n;
      bloque(cara, c, c + 0.03, v0 - 0.05, v1 + 0.05, q - 0.13, q, 'metal', OSC);
    }
    for (let k = 0; k < 3; k++){
      const yy = v0 + 0.05 + k * 0.68;
      bloque(cara, b0, b1, yy, yy + 0.03, q - 0.13, q, 'metal', OSC);
    }
  }

  // Main street facade
  cuerpo('frente', 3.1, 4.7, 0.95, 1.5, [0, 0.62, 1], 1, 0.5);
  cuerpo('frente', 8.5, 10.9, 0.8, 1.5, [0, 0.26, 1], 3, 0.5);
  cuerpo('frente', 11.6, 14.9, 0.8, 1.5, [0, 0.18, 0.8, 1], 2, 0.5);
  cuerpo('frente', 15.9, 19.0, 0.8, 1.5, [0, 0.22, 1], 4, 0.5);
  cuerpo('frente', 20.5, 24.2, 0.8, 1.5, [0, 0.2, 1], 5, 0);
  // stepped white fin
  caja(14.9, 15.35, 0.5, YW + 0.1, 1.05, 1.6, 'concreto', BLANCO);
  caja(10.9, 11.2, 0.5, YW + 0.1, 1.2, 1.6, 'concreto', BLANCO);

  // Large blind white box, overhanging the ground floor
  caja(4.7, 8.5, 3.9, YP + 0.1, 0.2, 1.75, 'concreto', 0xd3d3d2);
  caja(4.7, 8.5, 0.5, 3.9, 0.8, 1.55, 'concreto', BLANCO);
  inclinado(4.7, 8.5, 3.5, 0.8, 3.9, 0.2, 'concreto', SOF);
  cuad([4.7, 3.5, 0.8], [8.5, 3.5, 0.8], [8.5, 3.9, 0.2], [4.7, 3.9, 0.2], 'concreto', SOF);
  for (const x of [4.7, 8.5])
    cuad([x, 3.5, 0.8], [x, 3.9, 0.2], [x, 3.9, 0.8], [x, 3.7, 0.8], 'concreto', SOF);

  // Side street facade (left)
  cuerpo('izq', 1.9, 6.9, 0.7, 1.9, [0, 0.2, 0.75, 1], 1, 0.5);
  cuerpo('izq', 8.6, 12.4, 1.2, 1.9, [0, 0.3, 1], 2, 0.5);
  cuerpo('izq', 14.2, 17.0, 1.2, 1.9, [0, 0.5, 1], 3, 0.5);
  cuerpo('izq', 17.7, 20.7, 1.2, 1.9, [0, 0.5, 1], 5, 0.5);
  cuerpo('izq', 22.4, 26.0, 1.2, 1.9, [0, 0.3, 1], 4, 0.5);
  cuerpo('izq', 27.8, 31.5, 1.2, 1.9, [0, 0.7, 1], 6, 0.5);

  // corner bay: windows on its short return facing the main street
  for (let i = 0; i < 4; i++){
    const y = Y1 + i * H;
    ventana('frente', 0.85, 1.85, y + SP + 0.05, y + H, 1.98, {vidrio: CORT, marco: OSC, grosor: 0.05, saliente: 0.05});
  }

  // Small service windows in the white strips
  for (let i = 0; i < 5; i++){
    const y = i === 0 ? 2.45 : Y1 + (i - 1) * H + 1.55;
    const o = {vidrio: 0x2b3338, marco: OSC, grosor: 0.06, nx: 2};
    ventana('frente', 19.3, 20.1, y, y + 0.85, 1.5, o);
    ventana('izq', 7.35, 8.15, y, y + 0.85, 1.9, o);
    ventana('izq', 12.9, 13.7, y, y + 0.85, 1.9, o);
    ventana('izq', 21.15, 21.95, y, y + 0.85, 1.9, o);
    ventana('izq', 26.5, 27.3, y, y + 0.85, 1.9, o);
  }

  // Semi-basement garage door
  pano('frente', 20.8, 23.9, 0, 1.7, 1.13, 'metal', 0x34332f);
  for (let k = 0; k < 5; k++)
    caja(20.8, 23.9, 0.25 + k * 0.32, 0.29 + k * 0.32, 1.09, 1.16, 'metal', 0x4b4943);

  // Sale and rental signs in the windows
  aviso('frente', 9.4, 10.35, Y1 + SP + 0.08, Y1 + SP + 0.68, 0.85, 'VENDE', {fondo: 0xe9e6e2, tinta: 0xc0453c});
  aviso('frente', 9.35, 10.2, Y1 + H + SP + 0.55, Y1 + H + SP + 1.05, 0.85, 'ARRIENDA', {fondo: 0x7fb6dc, tinta: 0xffffff});
  aviso('frente', 12.55, 13.85, Y1 + SP + 0.3, Y1 + SP + 1.35, 0.85, 'ESTE PREDIO PARA LA VENTA', {fondo: 0xe6d23c, tinta: 0xb03024});

  // ---------- courtyard, right and back faces ----------
  function plana(cara, p, vanos, desde){
    for (const [a0, a1] of vanos){
      for (let i = desde; i < 5; i++){
        const y = i === 0 ? 0.8 : Y1 + (i - 1) * H;
        pano(cara, a0, a1, y, y + SP, p + 0.02, 'concreto', GRIS);
        ventana(cara, a0, a1, y + SP, y + H - 0.05, p, {vidrio: (i + a0 * 10 | 0) % 3 ? VID : CORT, marco: OSC, nx: 2});
      }
      pano(cara, a0, a1, YT, YW, p + 0.02, 'concreto', GRIS);
    }
  }
  plana('der', 25.3, [[3.6, 6.6]], 1);
  plana('der', 25.3, [[9.2, 12.4]], 0);
  plana('fondo', 16.5, [[16.4, 19.4], [21, 24]], 0);
  plana('der', 15, [[18.5, 21.5], [23.8, 26.8], [29.2, 32.2]], 0);
  plana('fondo', 34.8, [[3.2, 6.2], [10.2, 13.2]], 0);
  for (let i = 0; i < 5; i++){
    const y = i === 0 ? 2.45 : Y1 + (i - 1) * H + 1.55;
    ventana('fondo', 7.8, 8.6, y, y + 0.85, 34.8, {vidrio: 0x2b3338, marco: OSC});
    ventana('der', 7.5, 8.3, y, y + 0.85, 25.3, {vidrio: 0x2b3338, marco: OSC});
  }

  // Pedestrian entrance on the right side
  caja(25.3, 25.7, 0, 0.45, 3.4, 6.8, 'ladrillo', LADR);
  caja(25.3, 25.5, 0.45, BASE, 3.6, 6.6, 'ladrillo', LADR);
  ventana('der', 3.9, 6.3, BASE, 3.2, 25.3, {vidrio: 0x30383b, marco: OSC, nx: 3});
  caja(25.3, 25.7, 3.3, 3.55, 3.4, 6.8, 'concreto', GRIS);

  // ---------- roof ----------
  // stair and lift core, chimney
  caja(9, 13.5, YT, 16.9, 9.5, 14, 'concreto', GRIS);
  caja(8.9, 13.6, 16.9, 17.05, 9.4, 14.1, 'concreto', 0x9b9b97);
  ventana('frente', 10, 11, YT + 0.1, 16.4, 9.5, {vidrio: 0x30383b, marco: OSC});
  caja(3.4, 4.3, YT, 16.7, 5.2, 6.1, 'concreto', GRIS);
  caja(3.3, 4.4, 16.7, 16.85, 5.1, 6.2, 'concreto', GRIS2);

  // terrace pergolas in dark metal
  function pergola(x0, x1, z0, z1, y, nx, nz){
    for (const x of [x0, (x0 + x1) / 2, x1 - 0.08])
      for (const z of [z0, z1 - 0.08])
        caja(x, x + 0.08, YT, y, z, z + 0.08, 'metal', 0x353637);
    for (let i = 0; i <= nx; i++){
      const x = x0 + (x1 - x0 - 0.08) * i / nx;
      caja(x, x + 0.08, y, y + 0.1, z0, z1, 'metal', 0x353637);
    }
    for (let j = 0; j <= nz; j++){
      const z = z0 + (z1 - z0 - 0.08) * j / nz;
      caja(x0, x1, y, y + 0.1, z, z + 0.08, 'metal', 0x353637);
    }
  }
  pergola(7.2, 10.8, 2.1, 5.6, 17.2, 4, 2);
  pergola(10.9, 14.7, 2.1, 5.6, 16.8, 4, 2);
  pergola(2.4, 5.4, 14.5, 20.5, 16.8, 2, 6);

  // terrace railings and planting behind the parapets
  baranda('frente', 15.9, 24.2, YP + 0.05, 1.6, {alto: 0.5, color: 0x353637, cada: 0.9});
  caja(15.6, 17.4, YT, YP + 0.3, 1.8, 2.3, 'liso', 0x5c7038);
  caja(2.2, 2.7, YT, YP + 0.25, 23, 25.5, 'liso', 0x5c7038);
}
