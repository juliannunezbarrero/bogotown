export const medidas = { ancho: 8.0, fondo: 24.2, alto: 6.72 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdad9d5, OSCURO = 0x2b2a30, AZUL = 0x26324b, ROJO = 0xc22c3b;
  const TEJA = 0x8a5b4c, REJA = 0xb9b8b1, MURO = 0xb5b1a8, NEGRO = 0x24262a;
  const X0 = 0.9, X1 = 7.0, YR = 3.6;

  // ---------- Main volume (long single-storey warehouse) ----------
  caja(0, 8, 0, 5.1, 1.0, 24.1, 'concreto', MURO);
  // side and back parapets
  caja(0, 0.2, 5.1, 6.1, 1.0, 24.1, 'concreto', MURO);
  caja(7.8, 8, 5.1, 6.1, 1.0, 24.1, 'concreto', MURO);
  caja(0.2, 7.8, 5.1, 5.35, 23.9, 24.1, 'concreto', MURO);
  // metal roof falling towards the back
  inclinado(0.2, 7.8, 5.95, 1.0, 5.2, 23.9, 'metal', 0x969a9b);
  const yr = z => 5.95 - 0.75 * (z - 1.0) / 22.9;
  for (let i = 1; i < 10; i++) {
    const x = 0.2 + i * 0.76;
    inclinado(x - 0.04, x + 0.04, yr(1.0) + 0.03, 1.0, yr(23.9) + 0.03, 23.9, 'metal', 0x7f8486);
  }
  for (const z of [5, 11, 17]) {
    for (const x of [1.85, 5.65]) {
      inclinado(x - 0.45, x + 0.45, yr(z) + 0.04, z, yr(z + 2.6) + 0.04, z + 2.6, 'vidrio', 0xb9c6c8);
    }
  }

  // ---------- Front pillars with terracotta caps ----------
  caja(0, 0.35, 0, 6.55, 0, 1.0, 'liso', OSCURO);
  caja(0.35, X0, 0, 6.55, 0, 1.0, 'liso', BLANCO);
  caja(X1, 8, 0, 6.55, 0, 1.0, 'liso', BLANCO);
  caja(0, X0 + 0.07, 6.55, 6.72, -0.08, 1.05, 'ladrillo', TEJA);
  caja(X1 - 0.07, 8, 6.55, 6.72, -0.08, 1.05, 'ladrillo', TEJA);
  // stained plinths
  caja(0.35, X0, 0, 0.22, -0.02, 0, 'liso', 0xb3aea6);
  caja(X1, 8, 0, 0.22, -0.02, 0, 'liso', 0xb3aea6);
  // utility meters on the left pillar
  caja(0.08, 0.32, 1.35, 1.95, -0.12, 0, 'metal', 0x8d9092);
  caja(0.48, 0.76, 1.35, 2.0, -0.12, 0, 'metal', 0xa5a7a6);
  pano('frente', 0.13, 0.27, 1.65, 1.85, -0.13, 'vidrio', 0x30383c);
  pano('frente', 0.54, 0.70, 1.68, 1.88, -0.13, 'vidrio', 0x30383c);
  caja(0.60, 0.64, 2.0, 3.3, -0.04, 0, 'metal', 0x8d9092);

  // ---------- Sign fascia over the recessed shopfront ----------
  caja(X0, X1, YR, 6.42, 0.15, 1.0, 'liso', 0x3a3c42);
  caja(X0, X1, YR, 5.02, 0.08, 0.15, 'liso', ROJO);
  caja(X0, X1, 5.02, 6.42, 0.08, 0.15, 'liso', AZUL);
  caja(X0, X1, 6.42, 6.47, 0.06, 1.0, 'metal', 0x4a4e57);
  for (let i = 1; i < 5; i++) {
    const x = X0 + i * (X1 - X0) / 5;
    pano('frente', x - 0.008, x + 0.008, YR, 5.02, 0.07, 'liso', 0xaa2533);
    pano('frente', x - 0.008, x + 0.008, 5.02, 6.42, 0.07, 'liso', 0x1f293f);
  }
  aviso('frente', 2.0, 5.85, 5.58, 6.24, 0.055, 'Amoblando', {fondo: AZUL, tinta: 0xf1f1ee});
  aviso('frente', 4.45, 5.8, 5.2, 5.52, 0.055, 'MUEBLES', {fondo: AZUL, tinta: 0xe6e7e8});
  aviso('frente', 3.2, 5.2, 4.66, 4.92, 0.055, 'COLCHONES', {fondo: ROJO, tinta: 0xe9cfc6});
  aviso('frente', 2.55, 5.65, 3.92, 4.64, 0.055, 'PULLMAN', {fondo: ROJO, tinta: 0xf4f2ee});
  caja(2.6, 5.35, 3.84, 3.89, 0.05, 0.08, 'liso', 0xf0eeea);
  aviso('frente', 1.05, 2.3, 3.9, 4.35, 0.055, 'SAMAR', {fondo: ROJO, tinta: 0x2a1a20});

  // ---------- Floodlights on arms above the sign ----------
  for (const x of [2.6, 5.7]) {
    caja(x - 0.06, x + 0.06, 6.42, 6.56, 0.1, 0.3, 'metal', 0x55585c);
    caja(x - 0.02, x + 0.02, 6.5, 6.54, -1.05, 0.2, 'metal', 0x6d7073);
    caja(x - 0.16, x + 0.16, 6.42, 6.62, -1.25, -1.03, 'metal', 0x33363a);
    pano('fondo', x - 0.13, x + 0.13, 6.45, 6.59, -1.02, 'vidrio', 0xcfd6d8);
  }

  // ---------- Recessed glazed shopfront ----------
  caja(X0, X1, 0, 0.08, 0.1, 1.0, 'concreto', 0x8b6257);
  pano('frente', X0, X1, 0.08, YR, 0.99, 'liso', NEGRO);
  const vid = {vidrio: 0x36424a, marco: 0x55585a, grosor: 0.06, saliente: 0.05};
  ventana('frente', 0.95, 2.75, 0.35, 2.55, 0.99, {...vid, nx: 2, ny: 1});
  ventana('frente', 2.8, 5.05, 0.1, 2.55, 0.99, {...vid, nx: 2, ny: 1});
  ventana('frente', 5.1, 6.95, 0.35, 2.55, 0.99, {...vid, nx: 2, ny: 1});
  ventana('frente', 0.95, 6.95, 2.62, 3.5, 0.99, {...vid, nx: 6, ny: 1});
  // door pulls
  caja(3.8, 3.84, 0.95, 1.45, 0.88, 0.99, 'metal', 0xc4c6c6);
  caja(4.01, 4.05, 0.95, 1.45, 0.88, 0.99, 'metal', 0xc4c6c6);
  // yellow sign and small notices behind the grille
  aviso('frente', 1.05, 3.3, 2.7, 3.02, 0.92, 'MUEBLES', {fondo: 0x3a3527, tinta: 0xd9a92c});
  pano('frente', 3.05, 3.35, 1.55, 1.95, 0.92, 'liso', 0xd9dbd8);
  pano('frente', 5.4, 5.65, 1.55, 1.9, 0.92, 'liso', 0xd9dbd8);

  // ---------- Security grille ----------
  const zA = 0.2, zB = 0.235;
  caja(X0, X1, 3.5, YR, 0.17, 0.27, 'metal', REJA);
  caja(X0, X1, 0.08, 0.16, 0.18, 0.26, 'metal', REJA);
  const n = 40, paso = (X1 - X0) / n;
  for (let i = 1; i < n; i++) {
    const x = X0 + i * paso;
    if (i % 10 === 0) {
      caja(x - 0.035, x + 0.035, 0.08, 3.5, 0.17, 0.26, 'metal', 0xa9a8a2);
    } else {
      caja(x - 0.013, x + 0.013, 0.16, 3.5, zA, zB, 'metal', REJA);
    }
  }
  caja(X0, X0 + 0.05, 0.08, 3.5, 0.17, 0.26, 'metal', 0xa9a8a2);
  caja(X1 - 0.05, X1, 0.08, 3.5, 0.17, 0.26, 'metal', 0xa9a8a2);
  // short staggered links between bars
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso;
    const base = [0.42, 0.72, 0.57][i % 3];
    for (let k = 0; k < 6; k++) {
      const y = base + k * 0.52;
      if (y < 3.42) caja(a, a + paso, y, y + 0.028, zA, zB, 'metal', REJA);
    }
  }
  // gate lock plates
  for (const i of [10, 20, 30]) {
    const x = X0 + i * paso;
    caja(x - 0.09, x + 0.09, 1.1, 1.35, 0.15, 0.27, 'metal', 0x8f908c);
  }

  // ---------- Back facade (inferred) ----------
  caja(0.8, 3.6, 0, 3.2, 24.1, 24.14, 'metal', 0x7d8285);
  for (let k = 1; k < 8; k++) {
    caja(0.8, 3.6, k * 0.4 - 0.015, k * 0.4 + 0.015, 24.14, 24.16, 'metal', 0x686d70);
  }
  caja(4.6, 5.55, 0, 2.15, 24.1, 24.15, 'metal', 0x5e6468);
  rejilla(0.8, 7.2, 3.7, 4.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.12, a1 - 0.12, y0, y1, 24.1, {vidrio: 0x3f4c54, marco: 0x6f7375, nx: 2, ny: 1});
  });
  caja(7.45, 7.57, 0, 5.2, 24.1, 24.2, 'metal', 0x8a8e90);
}
