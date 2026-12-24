export const medidas = { ancho: 12.1, fondo: 21.7, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e6, BLANCO2 = 0xdcdcd8, AZUL = 0x2f56a0, VERDE = 0x4f9a4a;
  const GRIS = 0x8b9095, OSCURO = 0x50565b, VIDRIO = 0x3a444b, TEJA = 0xa3a49f;

  // ---------- Main volumes ----------
  caja(0.1, 12.0, 0, 2.95, 5.0, 21.6, 'liso', BLANCO);        // recessed ground floor
  caja(0.1, 12.0, 2.9, 5.2, 4.2, 21.6, 'liso', BLANCO);       // overhanging upper floor
  caja(0, 12.1, 5.2, 6.2, 3.7, 4.4, 'liso', BLANCO);          // sign fascia
  caja(0, 12.1, 6.2, 6.32, 3.64, 4.45, 'liso', AZUL);         // blue coping
  // side and rear parapets
  caja(0.1, 0.3, 5.2, 6.0, 4.4, 21.6, 'liso', BLANCO2);
  caja(11.8, 12.0, 5.2, 6.0, 4.4, 21.6, 'liso', BLANCO2);
  caja(0.3, 11.8, 5.2, 5.75, 21.4, 21.6, 'liso', BLANCO2);

  // ---------- Roof ----------
  techo(0.3, 11.8, 4.4, 10, 5.22, 'concreto', 0x8d8c86);
  pano('frente', 0.3, 11.8, 5.2, 5.92, 10, 'liso', BLANCO2);
  const n = 46, w = 11.5 / n;
  for (let i = 0; i < n; i++) {
    inclinado(0.3 + i * w, 0.3 + (i + 1) * w, 5.92, 10, 5.3, 21.4, 'metal', i % 2 ? TEJA : 0x8b8c88);
  }
  // black water tanks
  const tanque = (cx, cz, r) => {
    caja(cx - r, cx + r, 5.2, 5.5, cz - r, cz + r, 'concreto', 0x8a8780);
    const anillo = (rr, y) => {
      const pts = [];
      for (let k = 0; k < 8; k++) {
        const a = Math.PI / 8 + k * Math.PI / 4;
        pts.push([cx + rr * Math.cos(a), y, cz + rr * Math.sin(a)]);
      }
      return pts;
    };
    const A = anillo(r * 0.88, 5.5), B = anillo(r, 6.6), C = anillo(r * 0.55, 6.82);
    for (let k = 0; k < 8; k++) {
      const m = (k + 1) % 8;
      cuad(A[k], A[m], B[m], B[k], 'liso', 0x292b2c);
      cuad(B[k], B[m], C[m], C[k], 'liso', 0x343637);
    }
    cuad(C[0], C[1], C[2], C[3], 'liso', 0x3a3c3d);
    cuad(C[0], C[3], C[4], C[7], 'liso', 0x3a3c3d);
    cuad(C[4], C[5], C[6], C[7], 'liso', 0x3a3c3d);
  };
  tanque(5.6, 6.6, 0.6);
  tanque(7.6, 6.6, 0.6);

  // ---------- Upper floor windows with blue surrounds ----------
  const ventanal = (a0, a1, nx) => {
    const y0 = 3.8, y1 = 5.03, z = 4.2, g = 0.11;
    caja(a0 - g, a1 + g, y0 - g, y0, z - 0.12, z, 'liso', AZUL);
    caja(a0 - g, a1 + g, y1, y1 + g, z - 0.12, z, 'liso', AZUL);
    caja(a0 - g, a0, y0, y1, z - 0.12, z, 'liso', AZUL);
    caja(a1, a1 + g, y0, y1, z - 0.12, z, 'liso', AZUL);
    ventana('frente', a0, a1, y0, y1, z, {vidrio: VIDRIO, marco: 0xd5d8d8, grosor: 0.05, saliente: 0.05, nx: nx, ny: 1});
  };
  ventanal(0.65, 3.5, 2);
  ventanal(3.85, 7.3, 3);
  ventanal(8.3, 11.6, 3);

  // corporate stripes and slab edge
  caja(0.1, 12.0, 3.33, 3.45, 4.17, 4.2, 'liso', VERDE);
  caja(0.1, 12.0, 3.12, 3.21, 4.17, 4.2, 'liso', AZUL);
  caja(0.1, 12.0, 2.86, 2.96, 4.12, 5.0, 'liso', BLANCO2);

  // ---------- Sign ----------
  aviso('frente', 2.55, 6.55, 5.27, 6.13, 3.67, 'Health &', {fondo: BLANCO, tinta: VERDE});
  aviso('frente', 6.6, 10.5, 5.27, 6.13, 3.67, 'Life IPS', {fondo: BLANCO, tinta: 0x2f6fb8});
  caja(2.55, 10.5, 5.27, 6.13, 3.68, 3.7, 'liso', BLANCO);
  // logo: stylised figure with leaves
  const zl = 3.67;
  cuad([2.0, 5.27, zl], [2.32, 5.55, zl], [2.27, 5.95, zl], [2.03, 5.62, zl], 'liso', 0x5b9fd0);
  cuad([1.96, 5.27, zl], [1.64, 5.55, zl], [1.69, 5.95, zl], [1.93, 5.62, zl], 'liso', 0x9cbfd2);
  cuad([1.98, 5.76, zl], [2.1, 5.9, zl], [1.98, 6.04, zl], [1.86, 5.9, zl], 'liso', 0x5b9fd0);
  caja(1.64, 2.32, 5.27, 6.04, 3.685, 3.7, 'liso', BLANCO);

  // ---------- Recessed ground floor ----------
  // white roller shutter
  caja(3.5, 6.3, 2.15, 2.75, 4.95, 5.0, 'metal', 0xd2d4d3);
  for (let i = 0; i < 5; i++) {
    caja(3.5, 6.3, 2.2 + i * 0.11, 2.225 + i * 0.11, 4.93, 4.95, 'metal', 0xa9adae);
  }
  // grey metal and glass entrance
  caja(6.7, 9.2, 0, 2.7, 4.93, 5.0, 'metal', OSCURO);
  for (let i = 0; i < 2; i++) {
    caja(6.8 + i * 0.62, 7.36 + i * 0.62, 0.1, 2.58, 4.89, 4.93, 'metal', 0x737a7f);
    caja(7.26 + i * 0.62, 7.3 + i * 0.62, 0.95, 1.35, 4.84, 4.89, 'metal', 0xc3c6c7);
  }
  ventana('frente', 8.1, 9.1, 0.1, 2.58, 4.93, {vidrio: 0x20282c, marco: OSCURO, nx: 2, ny: 1});
  ventana('frente', 9.8, 11.4, 1.75, 2.5, 5.0, {vidrio: VIDRIO, marco: 0xb5b9ba, nx: 3, ny: 1});
  pano('frente', 6.2, 6.45, 1.5, 1.85, 4.98, 'liso', 0xd7bf45);

  // ---------- Front annex, projecting towards the street ----------
  caja(0.1, 3.0, 0, 2.5, 0.15, 5.0, 'liso', BLANCO);
  caja(0.02, 3.12, 2.5, 2.58, 0.05, 4.2, 'metal', 0xb9b9b3);
  for (let i = 0; i < 17; i++) {
    const z = 0.1 + i * 0.24;
    caja(0.01, 3.14, 2.58, 2.63, z, z + 0.11, 'metal', 0xcfcfc9);
  }
  // four louvred doors on the left side
  for (let i = 0; i < 4; i++) {
    const z0 = 0.4 + i * 1.12, z1 = z0 + 0.96;
    caja(0.05, 0.1, 0.06, 2.35, z0, z1, 'metal', 0xb7bcbe);
    for (let j = 0; j < 17; j++) {
      const y = 0.2 + j * 0.122;
      pano('izq', z0 + 0.07, z0 + 0.45, y, y + 0.055, 0.04, 'metal', 0x858c90);
      pano('izq', z0 + 0.51, z1 - 0.07, y, y + 0.055, 0.04, 'metal', 0x858c90);
    }
  }
  // framed doors on the right side
  for (let i = 0; i < 3; i++) {
    const z0 = 0.65 + i * 1.4, z1 = z0 + 0.95;
    caja(3.0, 3.06, 0, 2.3, z0, z0 + 0.09, 'metal', GRIS);
    caja(3.0, 3.06, 0, 2.3, z1 - 0.09, z1, 'metal', GRIS);
    caja(3.0, 3.06, 2.21, 2.3, z0, z1, 'metal', GRIS);
    caja(3.0, 3.05, 1.1, 1.18, z0, z1, 'metal', GRIS);
    caja(3.0, 3.03, 0.05, 2.21, z0 + 0.09, z1 - 0.09, 'liso', 0xd9dbda);
  }
  // meter / intercom box on the front
  caja(2.05, 2.35, 1.2, 1.75, 0.08, 0.15, 'metal', 0xc9cccc);
  caja(2.1, 2.3, 1.45, 1.67, 0.06, 0.08, 'metal', 0x777d80);
  // security spikes
  baranda('frente', 0.15, 3.0, 2.6, 0.2, {alto: 0.42, color: 0xb9bcba, cada: 0.16});
  baranda('der', 0.2, 4.1, 2.6, 3.0, {alto: 0.42, color: 0xb9bcba, cada: 0.16});

  // ---------- Forecourt and low boundary wall ----------
  caja(3.0, 12.0, 0, 0.04, 0.1, 5.0, 'concreto', 0x64676a);
  caja(8.7, 9.0, 0, 1.3, 0.1, 2.8, 'liso', BLANCO);
  caja(9.0, 12.0, 0, 1.12, 0.12, 0.34, 'concreto', 0x8a8780);
  caja(9.0, 12.0, 1.12, 1.2, 0.08, 0.38, 'concreto', 0xa19e96);
  for (let j = 0; j < 4; j++) {
    pano('frente', 9.0, 12.0, 0.22 + j * 0.23, 0.24 + j * 0.23, 0.11, 'liso', 0x65635e);
    for (let i = 0; i < 7; i++) {
      const x = 9.2 + i * 0.4 + (j % 2) * 0.18;
      pano('frente', x, x + 0.02, 0.24 + j * 0.23, 0.45 + j * 0.23, 0.11, 'liso', 0x65635e);
    }
  }

  // ---------- Facade services ----------
  caja(0.3, 0.36, 2.6, 5.2, 4.12, 4.2, 'metal', 0x777b7d);
  caja(7.75, 7.8, 2.95, 5.2, 4.14, 4.2, 'metal', 0xa5a8a8);
  caja(11.55, 11.7, 4.98, 5.2, 3.9, 4.2, 'metal', 0xc8caca);

  // ---------- Rear facade (inferred) ----------
  rejilla(0.8, 11.3, 3.6, 5.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.6, {vidrio: VIDRIO, marco: 0xc5c9c9, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0.1});
  ventana('fondo', 1.2, 3.4, 1.1, 2.3, 21.6, {vidrio: VIDRIO, marco: 0xc5c9c9, nx: 2, ny: 1});
  ventana('fondo', 8.7, 10.9, 1.1, 2.3, 21.6, {vidrio: VIDRIO, marco: 0xc5c9c9, nx: 2, ny: 1});
  caja(5.4, 6.5, 0, 2.2, 21.6, 21.66, 'metal', GRIS);
}
