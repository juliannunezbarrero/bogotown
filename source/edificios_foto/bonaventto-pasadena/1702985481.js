export const medidas = { ancho: 10.2, fondo: 24, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, F = 3.0, B = 23.8;
  const blanco = 0xeeeff0, sombra = 0xdcdfe1, zocalo = 0xa7a8a6;
  const negro = 0x34363a, lama = 0xc9c7bd, gris = 0x8d9296;
  const film = 0xb8c3cd, oscuro = 0x53616c, marco = 0xd5d8da;

  // Main two-storey volume
  caja(0, W, 0, 6.0, F, B, 'liso', blanco);

  // Parapets and projecting front band
  caja(0, W, 5.45, 6.62, F - 0.14, F + 0.2, 'liso', blanco);
  caja(0, W, 6.62, 6.7, F - 0.18, F + 0.24, 'liso', sombra);
  caja(0, 0.18, 6.0, 6.55, F + 0.2, B, 'liso', sombra);
  caja(W - 0.18, W, 6.0, 6.55, F + 0.2, B, 'liso', sombra);
  caja(0.18, W - 0.18, 6.0, 6.55, B - 0.18, B, 'liso', sombra);

  // Low-slope sheet roof behind the parapet
  techo(0.18, W - 0.18, F + 0.2, B - 0.18, 6.02, 'concreto', 0x8f9190);
  inclinado(0.18, W - 0.18, 6.45, F + 0.2, 6.06, B - 0.18, 'metal', 0xa3a8aa);
  for (let i = 1; i < 12; i++) {
    const x = 0.18 + i * (W - 0.36) / 12;
    cuad([x, 6.44, F + 0.2], [x, 6.05, B - 0.18], [x, 6.11, B - 0.18], [x, 6.5, F + 0.2], 'metal', 0x8c9294);
  }

  // Upper floor windows
  const y0 = 3.55, y1 = 5.35, yv = 4.98;
  function ventanal(a0, a1, n, vents) {
    ventana('frente', a0, a1, y0, yv, F, {vidrio: film, marco: marco, grosor: 0.05, saliente: 0.05, nx: n, ny: 1});
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x0 = a0 + i * w, x1 = x0 + w;
      const abierta = vents.indexOf(i) >= 0;
      ventana('frente', x0, x1, yv, y1, F, {vidrio: abierta ? oscuro : film, marco: marco, grosor: 0.04, saliente: 0.05});
      if (abierta) {
        cuad([x0 + 0.04, y1 - 0.03, F - 0.03], [x1 - 0.04, y1 - 0.03, F - 0.03],
             [x1 - 0.04, yv + 0.08, F - 0.32], [x0 + 0.04, yv + 0.08, F - 0.32], 'vidrio', 0x72808a);
        caja(x0 + 0.02, x1 - 0.02, yv + 0.05, yv + 0.09, F - 0.34, F - 0.02, 'metal', gris);
      }
    }
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, F - 0.1, F, 'liso', sombra);
  }
  ventanal(0.4, 4.1, 4, [0, 3]);
  ventanal(6.85, 9.8, 3, [0]);
  ventana('frente', 4.75, 5.85, 4.98, 5.3, F, {vidrio: oscuro, marco: gris, grosor: 0.05, saliente: 0.06});
  cuad([4.8, 5.27, F - 0.03], [5.8, 5.27, F - 0.03], [5.8, 5.06, F - 0.22], [4.8, 5.06, F - 0.22], 'vidrio', 0x72808a);

  // Ground floor, recessed behind the enclosure
  caja(0, W, 0, 0.3, F - 0.04, F, 'liso', zocalo);
  ventana('frente', 0.5, 2.7, 0.9, 2.4, F, {vidrio: oscuro, marco: marco, nx: 3, ny: 1});
  ventana('frente', 3.5, 5.3, 0.02, 2.4, F - 0.04, {vidrio: 0x40505a, marco: gris, nx: 2, ny: 1});
  ventana('frente', 6.2, 9.6, 0.9, 2.4, F, {vidrio: oscuro, marco: marco, nx: 4, ny: 1});

  // Front yard: paving, side walls and light canopy
  caja(0, W, 0, 0.05, 0, F, 'concreto', 0xa39b91);
  caja(0, 0.15, 0, 2.72, 0.1, F, 'liso', blanco);
  caja(W - 0.15, W, 0, 2.72, 0.1, F, 'liso', blanco);
  caja(0, W, 2.72, 2.82, -0.25, F, 'metal', 0x9da3a5);
  caja(0, W, 2.68, 2.86, -0.3, -0.25, 'metal', 0x5b6063);
  for (let i = 0; i <= 24; i++) {
    const x = 0.03 + i * (W - 0.12) / 24;
    caja(x, x + 0.06, 2.82, 2.86, -0.25, F, 'metal', 0x858c8f);
  }

  // Slatted metal enclosure
  caja(0, W, 2.55, 2.72, 0, 0.12, 'metal', negro);
  caja(0, W, 0.05, 0.17, 0, 0.1, 'metal', negro);
  const postes = [0, 2.75, 5.0, 7.55, W - 0.12];
  for (const x of postes) caja(x, x + 0.12, 0, 2.72, -0.03, 0.13, 'metal', negro);
  for (let t = 0; t < postes.length - 1; t++) {
    const a = postes[t] + 0.12, b = postes[t + 1];
    const n = Math.round((b - a) / 0.2), paso = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const c = a + (i + 0.5) * paso;
      caja(c - 0.055, c + 0.055, 0.17, 2.55, 0.02, 0.07, 'metal', lama);
    }
    caja(a, b, 1.32, 1.39, 0.07, 0.11, 'metal', negro);
  }
  // Masonry pier beside the gate
  caja(4.85, 5.3, 0, 0.75, -0.12, 0.2, 'concreto', 0xb9ad98);

  // Banner on the gate
  caja(0.2, 2.1, 0.35, 2.5, -0.03, 0.03, 'liso', 0xe9e5df);
  aviso('frente', 0.2, 2.1, 2.1, 2.5, -0.045, 'EXAMEN MÉDICO', {fondo: 0xe8d44a, tinta: 0xa3202c});
  aviso('frente', 0.2, 2.1, 1.75, 2.1, -0.045, 'PARA SU LICENCIA', {fondo: 0xf0ece6, tinta: 0xb32635});
  aviso('frente', 0.2, 2.1, 1.4, 1.75, -0.045, 'DE CONDUCCIÓN', {fondo: 0xf0ece6, tinta: 0xb32635});
  pano('frente', 0.2, 2.1, 0.35, 1.4, -0.04, 'liso', 0x7c2738);
  pano('frente', 0.35, 0.9, 0.5, 1.05, -0.05, 'liso', 0xf2f2f2);
  aviso('frente', 1.1, 2.0, 0.45, 0.75, -0.05, '¡AQUÍ!', {fondo: 0xe8d44a, tinta: 0x2b2b2b});

  // Back facade (inferred); the sides are blank party walls
  rejilla(0.5, W - 0.5, 3.6, 5.2, 3, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, B, {vidrio: oscuro, marco: marco, nx: 3, ny: 1});
  }, {margenX: 0.4, margenY: 0.05});
  ventana('fondo', 1.0, 3.6, 1.0, 2.4, B, {vidrio: oscuro, marco: marco, nx: 3, ny: 1});
  ventana('fondo', 6.6, 9.2, 1.0, 2.4, B, {vidrio: oscuro, marco: marco, nx: 3, ny: 1});
  caja(4.6, 5.6, 0, 2.2, B, B + 0.06, 'metal', gris);
}
