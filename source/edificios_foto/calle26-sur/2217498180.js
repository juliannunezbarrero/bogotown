export const medidas = { ancho: 15.1, fondo: 9.0, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.1, D = 9.0;
  const blanco = 0xe4e3de, blanco2 = 0xd3d2cc, sucio = 0xb9b7af, zocalo = 0x8f8d87;
  const negro = 0x24272a, vid = 0x35434d, lad = 0x8e4f3c, gris = 0x9a9992;

  // ---------- Main volumes ----------
  caja(0, W, 0, 3.3, 2.0, D, 'liso', blanco2);        // recessed ground floor
  caja(0, W, 3.3, 7.2, 1.2, D, 'liso', blanco);       // upper floor
  // set-back upper parapet, stopping short of the right end
  caja(0, 13.6, 7.2, 7.9, 1.9, 2.1, 'liso', blanco);
  caja(0, 0.2, 7.2, 7.9, 2.1, D, 'liso', blanco2);
  caja(13.4, 13.6, 7.2, 7.9, 2.1, D, 'liso', blanco2);
  caja(0.2, 13.4, 7.2, 7.9, D - 0.2, D, 'liso', blanco2);
  techo(0.2, 13.4, 2.1, D - 0.2, 7.23, 'concreto', gris);
  techo(13.6, W, 1.2, D, 7.22, 'concreto', gris);
  // roof hatch, hidden behind the parapet
  caja(9.5, 11, 7.2, 7.75, 6, 7.5, 'concreto', sucio);

  // ---------- White frame around the ribbon window ----------
  caja(0, 13.3, 3.3, 4.2, 0.85, 1.2, 'liso', blanco);
  caja(0, 13.3, 6.05, 7.2, 0.85, 1.2, 'liso', blanco);
  caja(0, 0.6, 4.2, 6.05, 0.85, 1.2, 'liso', blanco);
  caja(13.3, W, 0, 7.2, 0.7, 2.0, 'liso', blanco);    // tall slab on the right
  caja(0, 0.45, 0, 3.3, 0.85, 2.0, 'liso', blanco);
  // horizontal lines and copings
  caja(0, 13.3, 6.62, 6.68, 0.81, 0.85, 'liso', sucio);
  caja(0, 13.3, 7.12, 7.2, 0.77, 0.85, 'liso', sucio);
  caja(0, 13.3, 4.12, 4.2, 0.75, 0.85, 'liso', blanco2);
  caja(0, 13.3, 3.3, 3.42, 0.7, 0.85, 'liso', sucio);

  // ---------- Ribbon window ----------
  const n = 6, x0 = 0.6, paso = 12.7 / n;
  for (let i = 0; i < n; i++) {
    ventana('frente', x0 + i * paso, x0 + (i + 1) * paso, 4.2, 6.05, 1.2,
      {vidrio: vid, marco: 0x3a3d3e, grosor: 0.05, saliente: 0.06, nx: 2, ny: 1});
  }

  // ---------- Ground floor ----------
  pano('frente', 0.45, 13.3, 0.1, 0.55, 1.98, 'liso', zocalo);
  const barras = (a, b, y0, y1) => {
    const k = Math.round((b - a) / 0.28);
    for (let i = 1; i < k; i++) {
      const x = a + (b - a) * i / k;
      caja(x - 0.015, x + 0.015, y0, y1, 1.91, 2.0, 'metal', 0xe8e8e4);
    }
    for (let j = 1; j < 3; j++) {
      const y = y0 + (y1 - y0) * j / 3;
      caja(a, b, y - 0.015, y + 0.015, 1.9, 1.94, 'metal', 0xe8e8e4);
    }
  };
  [[0.9, 3.2], [3.7, 6.0], [6.4, 7.9], [11.2, 12.9]].forEach(([a, b]) => {
    ventana('frente', a, b, 0.95, 2.65, 2.0,
      {vidrio: 0x46525a, marco: 0xeeeeea, nx: 2, ny: 1});
    barras(a, b, 0.95, 2.65);
    caja(a - 0.08, b + 0.08, 0.85, 0.95, 1.85, 2.0, 'liso', blanco);
  });

  // entrance: glazed double door, stepped porch canopy and columns
  ventana('frente', 8.6, 10.6, 0.25, 2.5, 2.0,
    {vidrio: 0x2f3a41, marco: 0xe6e6e2, grosor: 0.09, nx: 2, ny: 1});
  caja(8.3, 10.9, 0, 0.25, 1.3, 2.0, 'concreto', gris);
  caja(8.0, 11.2, 0, 0.13, 1.0, 1.3, 'concreto', gris);
  caja(7.9, 11.3, 2.72, 2.9, 0.45, 2.0, 'liso', blanco);
  caja(8.1, 11.1, 2.9, 3.08, 0.55, 2.0, 'liso', blanco2);
  caja(8.3, 10.9, 3.08, 3.3, 0.65, 2.0, 'liso', blanco);
  caja(8.0, 8.22, 0, 2.72, 0.6, 0.82, 'liso', blanco);
  caja(10.98, 11.2, 0, 2.72, 0.6, 0.82, 'liso', blanco);

  // ---------- Front yard and street fence ----------
  caja(0, W, 0, 0.08, 0, 2.0, 'concreto', gris);
  // low brick wall on the left, with railing over it
  caja(0, 5.2, 0, 1.0, 0.05, 0.25, 'ladrillo', lad);
  caja(0, 5.2, 1.0, 1.07, 0.03, 0.27, 'concreto', sucio);
  baranda('frente', 0.1, 5.1, 1.07, 0.15, {alto: 1.25, color: negro, cada: 0.17});
  // black steel fence and gates
  baranda('frente', 5.3, 14.6, 0.08, 0.15, {alto: 2.3, color: negro, cada: 0.17});
  caja(5.2, 14.65, 0.95, 1.01, 0.12, 0.18, 'metal', negro);
  caja(5.2, 14.65, 1.72, 1.78, 0.12, 0.18, 'metal', negro);
  caja(5.2, 14.65, 0.16, 0.22, 0.12, 0.18, 'metal', negro);
  [5.25, 6.9, 8.55, 10.2, 11.4, 13.0, 14.55].forEach(x => {
    caja(x - 0.06, x + 0.06, 0, 2.45, 0.09, 0.21, 'metal', negro);
  });
  // solid lower plates on the entrance gate
  caja(8.61, 10.14, 0.22, 0.95, 0.13, 0.17, 'metal', 0x2c3033);
  caja(14.62, W, 0, 2.5, 0.02, 0.45, 'ladrillo', lad);
  caja(14.6, W, 2.5, 2.58, 0, 0.47, 'concreto', sucio);
  // side walls enclosing the yard
  caja(0, 0.15, 0, 2.2, 0.27, 0.85, 'liso', blanco2);
  caja(14.95, W, 0, 2.2, 0.45, 0.7, 'liso', blanco2);

  // ---------- Rear facade (inferred) ----------
  rejilla(0.6, 14.5, 4.3, 5.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07,
      {vidrio: vid, marco: 0xd8d8d4, saliente: 0.05, nx: 2, ny: 1});
    pano('fondo', a0, a1, y0, y1, D, 'vidrio', vid);
  }, {margenX: 0.5, margenY: 0});
  pano('fondo', 1.2, 2.2, 0, 2.2, D, 'metal', 0x5b5f61);
  pano('fondo', 0, W, 3.22, 3.36, D, 'liso', sucio);

  // ---------- Blank party walls with weathered floor line ----------
  pano('izq', 2.0, D, 3.24, 3.34, 0, 'liso', sucio);
  pano('der', 2.0, D, 3.24, 3.34, W, 'liso', sucio);
}
