export const medidas = { ancho: 13, fondo: 25, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc93a40, GRIS = 0x8b969b, GRISO = 0x5f696e, MURO = 0xb9bab5;
  const OSC = 0x17191b, CEM = 0x9d9a92, BLANCO = 0xf2f0ea, VID = 0x34444c;
  const X0 = 0.25, B = 1.519, F = 0.3;
  const bx = i => X0 + B * i;
  const G0 = bx(6), G1 = 12.4;

  // ---------- Massing, with a real recess for the garage ----------
  caja(0.06, G0, 0, 7.6, F, 25, 'concreto', MURO);
  caja(G0, 12.94, 2.95, 7.6, F, 25, 'concreto', MURO);
  caja(G0, 12.94, 0, 2.95, 3.5, 25, 'concreto', MURO);
  caja(G1, 12.94, 0, 2.95, F, 3.5, 'concreto', MURO);
  // Garage lining
  pano('frente', G0, G1, 0, 2.95, 3.48, 'liso', OSC);
  pano('der', F, 3.5, 0, 2.95, G0 + 0.015, 'liso', 0x25282a);
  pano('izq', F, 3.5, 0, 2.95, G1 - 0.015, 'liso', 0x25282a);
  caja(G0, G1, 2.9, 2.95, F, 3.5, 'liso', 0x202224);
  caja(G0, G1, 0, 0.04, 0, 3.5, 'concreto', 0x77756f);
  // Rolled-up shutter and its guides
  caja(G0, G1, 2.68, 2.95, 0.32, 0.55, 'metal', 0x3b4144);
  caja(G0, G0 + 0.09, 0, 2.95, 0.1, 0.4, 'metal', GRISO);
  caja(G1 - 0.09, G1, 0, 2.95, 0.1, 0.4, 'metal', GRISO);

  // Party walls: shallow structural ribs
  for (let k = 0; k < 6; k++) {
    const z = 0.6 + k * 4.8;
    caja(0, 0.06, 0, 7.6, z, z + 0.35, 'concreto', 0xa6a7a2);
    caja(12.94, 13, 0, 7.6, z, z + 0.35, 'concreto', 0xa6a7a2);
  }

  // ---------- Roof: parapets and low gabled metal sheeting ----------
  caja(0.06, 0.26, 7.6, 8.2, 0.55, 25, 'concreto', MURO);
  caja(12.74, 12.94, 7.6, 8.2, 0.55, 25, 'concreto', MURO);
  caja(0.26, 12.74, 7.6, 8.45, 24.8, 25, 'concreto', MURO);
  caja(0.06, 12.94, 7.6, 8.7, F, 0.55, 'concreto', 0xa3a9aa);
  cuad([0.26, 7.65, 0.55], [6.5, 8.35, 0.55], [6.5, 8.35, 24.8], [0.26, 7.65, 24.8], 'metal', 0x969c9d);
  cuad([12.74, 7.65, 0.55], [6.5, 8.35, 0.55], [6.5, 8.35, 24.8], [12.74, 7.65, 24.8], 'metal', 0x8e9495);
  caja(6.35, 6.65, 8.3, 8.4, 0.55, 24.8, 'metal', 0x7d8486);
  for (let k = 0; k < 4; k++) {
    const z = 3.5 + k * 5.4;
    cuad([1.5, 7.81, z], [5.6, 8.27, z], [5.6, 8.27, z + 1], [1.5, 7.81, z + 1], 'liso', 0xd3dcda);
    cuad([11.5, 7.81, z], [7.4, 8.27, z], [7.4, 8.27, z + 1], [11.5, 7.81, z + 1], 'liso', 0xd3dcda);
  }

  // ---------- Facade frame ----------
  caja(G1, 13, 0, 8.7, 0, F, 'concreto', GRIS);
  caja(0, X0, 0, 7.0, 0, F, 'concreto', 0xc9cccb);
  for (let i = 1; i < 8; i++) {
    const w = i === 6 ? 0.09 : 0.05;
    caja(bx(i) - w, bx(i) + w, i > 6 ? 3.65 : 0.8, 7.0, 0.06, F, 'metal', GRIS);
  }
  caja(X0, G1, 3.48, 3.7, 0.03, F, 'metal', GRIS);
  caja(X0, G1, 6.24, 6.36, 0.03, F, 'metal', GRIS);
  caja(X0, G1, 6.88, 7.0, 0.03, F, 'metal', GRISO);

  // ---------- Upper storey: eight glazed bays with posters ----------
  const posters = [
    [0x2f6b52, 0x74b45a, 'ESCOLAR', BLANCO],
    [0xe9d92f, 0x3a3a35, 'BE COOL', 0x2b2b2b],
    [0xc9cdc9, 0xe87a35, 'Pegante Gel', 0x333333],
    [0xe9783a, 0xf4d9a0, '¡UN TESORO!', BLANCO],
    [0x27a0a5, 0xe7d34a, 'PRECISIÓN', BLANCO],
    [0x86c5dc, 0xe5c79c, 'CALIDAD', 0x1d5f8c],
    [0x4b3f9c, 0xb9a5d8, 'DIVERSIÓN', 0x7fd0e8],
    [0xf0dc22, 0x43a05a, '¡DIVERSIÓN', 0x2a4fa0]
  ];
  for (let i = 0; i < 8; i++) {
    const a = bx(i) + 0.07, b = bx(i + 1) - 0.07, m = (a + b) / 2;
    ventana('frente', a, b, 3.72, 6.22, F, { vidrio: VID, marco: GRISO, grosor: 0.05 });
    const p = posters[i];
    caja(a + 0.07, b - 0.07, 3.8, 6.14, 0.21, F, 'liso', p[0]);
    // Central illustration, simplified to colour blocks
    if (i === 7) {
      // green dinosaur
      caja(m - 0.38, m + 0.25, 4.55, 4.95, 0.195, 0.22, 'liso', p[1]);
      caja(m - 0.05, m + 0.45, 4.9, 5.22, 0.195, 0.22, 'liso', p[1]);
      caja(m - 0.3, m - 0.14, 4.35, 4.58, 0.195, 0.22, 'liso', 0x2f7f4a);
      caja(m + 0.05, m + 0.2, 4.35, 4.58, 0.195, 0.22, 'liso', 0x2f7f4a);
    } else if (i === 6) {
      // running figure
      caja(m - 0.13, m + 0.13, 5.1, 5.4, 0.195, 0.22, 'liso', 0xd9b08c);
      caja(m - 0.2, m + 0.2, 4.65, 5.1, 0.195, 0.22, 'liso', p[1]);
      caja(m - 0.2, m - 0.05, 4.3, 4.65, 0.195, 0.22, 'liso', 0x7fd0e8);
      caja(m + 0.05, m + 0.2, 4.3, 4.65, 0.195, 0.22, 'liso', 0x7fd0e8);
    } else if (i === 3) {
      for (let k = 0; k < 5; k++)
        caja(m - 0.5 + k * 0.21, m - 0.39 + k * 0.21, 3.95, 4.55 + (k % 2) * 0.2, 0.195, 0.22, 'liso', k % 2 ? 0x5aa8b8 : p[1]);
    } else if (i === 1) {
      caja(m - 0.5, m + 0.05, 3.85, 4.5, 0.195, 0.22, 'liso', p[1]);
      caja(m - 0.1, m + 0.5, 4.6, 5.2, 0.195, 0.22, 'liso', 0xf5f0c0);
    } else {
      caja(m - 0.45, m + 0.15, 4.0, 4.55, 0.195, 0.22, 'liso', p[1]);
      caja(m - 0.05, m + 0.48, 4.3, 4.75, 0.195, 0.22, 'liso', BLANCO);
    }
    if (i > 5) {
      aviso('frente', m - 0.35, m + 0.35, 5.6, 6.02, 0.19, 'FARO', { fondo: p[0], tinta: i === 6 ? 0xf0dc22 : 0x2a4fa0 });
      aviso('frente', a + 0.12, b - 0.12, 3.86, 4.22, 0.19, i === 6 ? 'CON RITMO' : '¡SIN LÍMITES!', { fondo: p[0], tinta: p[3] });
    } else {
      aviso('frente', a + 0.12, b - 0.12, 5.3, 5.68, 0.19, p[2], { fondo: p[0], tinta: p[3] });
    }
    // Clerestory strip below the sign
    ventana('frente', a, b, 6.37, 6.87, F, { vidrio: 0x59676d, marco: GRIS, grosor: 0.05 });
  }

  // ---------- Ground floor: barred shopfront ----------
  caja(X0, G0, 0.8, 0.9, 0.05, F, 'concreto', CEM);
  for (let i = 0; i < 5; i++) {
    const a = bx(i) + 0.07, b = bx(i + 1) - 0.07;
    ventana('frente', a, b, 0.9, 3.46, F, { vidrio: 0x2b3a3d, marco: GRISO, grosor: 0.06, ny: 2 });
    for (let k = 0; k < 5; k++) {
      const y = 0.95 + k * 0.6;
      caja(a - 0.03, b + 0.03, y, y + 0.03, 0.12, 0.15, 'metal', 0xdedfd9);
    }
    for (let k = 0; k < 10; k++) {
      const x = a + 0.06 + k * (b - a - 0.14) / 9;
      caja(x, x + 0.022, 0.88, 3.5, 0.11, 0.135, 'metal', 0xdedfd9);
    }
  }
  // Merchandise colours seen low behind the grille
  caja(bx(0) + 0.15, bx(1) - 0.15, 0.95, 1.7, 0.22, F, 'liso', 0xb5423a);
  caja(bx(3) + 0.15, bx(4) - 0.15, 0.95, 1.4, 0.22, F, 'liso', 0xc98a35);
  // Pedestrian entrance
  const ea = bx(5) + 0.1, eb = G0 - 0.1;
  ventana('frente', ea, eb, 0.82, 2.95, F, { vidrio: 0x1d2629, marco: 0x3b4144, grosor: 0.08, nx: 2 });
  ventana('frente', ea, eb, 2.98, 3.46, F, { vidrio: VID, marco: GRISO, grosor: 0.05 });
  caja((ea + eb) / 2 - 0.12, (ea + eb) / 2 - 0.08, 1.6, 2.1, 0.17, F, 'metal', 0xc8cccc);
  caja((ea + eb) / 2 + 0.08, (ea + eb) / 2 + 0.12, 1.6, 2.1, 0.17, F, 'metal', 0xc8cccc);

  // Raised concrete platform and side steps
  caja(0, 8.3, 0, 0.8, -1.4, F, 'concreto', CEM);
  caja(8.3, 8.65, 0, 0.6, -1.4, F, 'concreto', 0xa7a49b);
  caja(8.65, 9.0, 0, 0.4, -1.4, F, 'concreto', 0xa7a49b);
  caja(9.0, 9.34, 0, 0.2, -1.4, F, 'concreto', 0xa7a49b);
  caja(0, 8.3, 0.72, 0.8, -1.44, -1.4, 'concreto', 0xb5b2a9);

  // ---------- Main red sign ----------
  caja(0.05, 12.42, 7.0, 8.75, -0.2, F, 'liso', ROJO);
  caja(0.05, 12.42, 7.0, 7.05, -0.23, -0.2, 'metal', 0x9e2b31);
  caja(0.05, 12.42, 8.7, 8.75, -0.23, -0.2, 'metal', 0x9e2b31);
  const S = { fondo: ROJO, tinta: 0xffffff }, sp = -0.215;
  aviso('frente', 1.75, 3.85, 7.55, 8.42, sp, 'El Faro', S);
  aviso('frente', 1.85, 4.35, 7.18, 7.45, sp, 'DISTRIBUIDORA', S);
  // Lighthouse logo
  cuad([3.93, 7.53, sp], [4.27, 7.53, sp], [4.18, 8.2, sp], [4.02, 8.2, sp], 'liso', 0xffffff);
  caja(3.97, 4.23, 8.2, 8.24, -0.225, -0.2, 'liso', 0xffffff);
  caja(4.04, 4.16, 8.24, 8.4, -0.225, -0.2, 'liso', 0xffffff);
  cuad([4.0, 8.4, sp], [4.2, 8.4, sp], [4.1, 8.52, sp], [4.1, 8.52, sp], 'liso', 0xffffff);
  caja(4.78, 4.8, 7.25, 8.5, -0.215, -0.2, 'liso', 0xffffff);
  aviso('frente', 5.2, 10.4, 8.1, 8.44, sp, 'PAPELERÍA - JUGUETERÍA - PIÑATERÍA', S);
  aviso('frente', 5.0, 10.6, 7.72, 8.06, sp, 'MISCELÁNEOS - DEPORTES - HOGAR - ASEO', S);
  aviso('frente', 5.4, 10.2, 7.24, 7.64, sp, 'www.distribuidoraelfaro.com', S);

  // Floodlights on arms above the sign
  for (let i = 0; i < 6; i++) {
    const x = 1.1 + i * 2.05;
    caja(x - 0.025, x + 0.025, 8.7, 9.5, 0.0, 0.05, 'metal', 0x6d7375);
    caja(x - 0.02, x + 0.02, 9.45, 9.5, -1.1, 0.02, 'metal', 0x6d7375);
    cuad([x, 9.0, 0.02], [x, 9.04, 0.02], [x, 9.48, -0.6], [x, 9.44, -0.6], 'metal', 0x6d7375);
    caja(x - 0.14, x + 0.14, 9.34, 9.56, -1.3, -1.05, 'metal', 0x4b5053);
    pano('fondo', x - 0.11, x + 0.11, 9.37, 9.53, -1.04, 'liso', 0xe8e6d8);
  }

  // ---------- Parking sign ----------
  caja(G0, G1, 2.92, 3.66, -0.08, F, 'liso', ROJO);
  aviso('frente', G0 + 0.65, G1 - 0.4, 3.27, 3.6, -0.095, 'PARQUEADERO', S);
  aviso('frente', G0 + 0.65, G1 - 0.4, 3.0, 3.24, -0.095, 'EXCLUSIVO PARA CLIENTES', S);
  cuad([G0 + 0.3, 3.05, -0.095], [G0 + 0.5, 3.05, -0.095], [G0 + 0.44, 3.52, -0.095], [G0 + 0.36, 3.52, -0.095], 'liso', 0xffffff);
  for (let k = 0; k < 3; k++)
    caja(G1 - 0.27, G1 - 0.13, 3.02 + k * 0.2, 3.15 + k * 0.2, -0.095, -0.08, 'liso', 0xffffff);

  // Utility meter on the right pier
  caja(12.58, 12.86, 1.65, 2.3, -0.06, 0, 'metal', 0xd5d7d3);
  caja(12.64, 12.8, 1.95, 2.18, -0.075, -0.06, 'liso', 0x4b5254);

  // ---------- Giant pencil on the platform ----------
  const cx = 3.4, cz = -0.78, R = 0.55, N = 12;
  const pt = (k, r, y) => {
    const t = (k - 0.5) * 2 * Math.PI / N;
    return [cx + r * Math.sin(t), y, cz - r * Math.cos(t)];
  };
  const tonos = [0xf08a45, 0xec7a40, 0xe66d3c, 0xe0643a, 0xe0643a, 0xe0643a, 0xe8763e, 0xf0a050, 0xf3b45a, 0xf4b95c, 0xf3ab54, 0xf19a4c];
  for (let k = 0; k < N; k++) {
    const banda = (r0, r1, y0, y1, c) =>
      cuad(pt(k, r0, y0), pt(k + 1, r0, y0), pt(k + 1, r1, y1), pt(k, r1, y1), 'liso', c);
    banda(R, R, 0.8, 1.0, BLANCO);
    banda(R, R, 1.0, 4.15, tonos[k]);
    banda(R, 0.16, 4.15, 4.6, 0xf3ece0);
    banda(0.16, 0.02, 4.6, 4.76, 0x8f8a88);
  }
  const letras = ['K', 'L', 'I', 'P', 'P'];
  for (let k = 0; k < 5; k++)
    aviso('frente', cx - 0.13, cx + 0.13, 2.75 - k * 0.32, 3.05 - k * 0.32, cz - 0.545, letras[k], { fondo: tonos[0], tinta: 0xffffff });

  // ---------- Rear facade (inferred) ----------
  rejilla(0.8, 12.2, 4.4, 6.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 25 - 0.07, { vidrio: VID, marco: GRISO, nx: 3 });
  }, { margenX: 0.35, margenY: 0.1 });
  pano('fondo', 1.2, 2.3, 0, 2.2, 24.995 + 0.005, 'metal', GRISO);
}
