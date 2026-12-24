export const medidas = { ancho: 4.1, fondo: 8.2, alto: 4.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TILE = 0xa9aeae, JOINT = 0x747a7b, JOINT2 = 0x868c8d;
  const RED = 0xc3241f, DARKRED = 0x8e1a18, CURB = 0xb9b7ae, FRAME = 0xd5d7d5, GLASS = 0x33444c;
  const X0 = 0.12, X1 = 3.98, Z1 = 8.06, H = 3.5, B = 0.18;
  const DX0 = 2.72, DX1 = 3.78, DZ = 0.3, DH = 2.65;

  // Kerb / plinth
  caja(0, DX0, 0, B, -0.3, 8.2, 'concreto', CURB);
  caja(DX0, 4.1, 0, B, DZ, 8.2, 'concreto', CURB);
  caja(DX0, 4.1, 0, 0.1, -0.3, DZ, 'concreto', 0xa8a69e);

  // Single-storey tiled volume with a recessed entrance on the right
  caja(X0, DX0, B, H, 0, Z1, 'liso', TILE);
  caja(DX0, X1, B, H, DZ, Z1, 'liso', TILE);
  caja(DX1, X1, 0.1, H, 0, DZ, 'liso', TILE);
  caja(DX0, DX1, DH, H, 0, DZ, 'liso', TILE);

  // Tile joints: narrow vertical tiles, stacked in straight courses
  function azulejo(cara, a0, a1, y0, y1, p) {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const n = Math.max(1, Math.round((a1 - a0) / 0.16));
    const step = (a1 - a0) / n;
    for (let i = 1; i < n; i++) {
      const a = a0 + i * step;
      pano(cara, a - 0.011, a + 0.011, y0, y1, p + s * 0.008, 'liso', JOINT);
    }
    const m = Math.max(1, Math.round((y1 - y0) / 0.21));
    const h = (y1 - y0) / m;
    for (let j = 1; j < m; j++) {
      const y = y0 + j * h;
      pano(cara, a0, a1, y - 0.008, y + 0.008, p + s * 0.012, 'liso', JOINT2);
    }
  }
  azulejo('frente', X0, DX0, B, H, 0);
  azulejo('frente', DX0, DX1, DH, H, 0);
  azulejo('frente', DX1, X1, B, H, 0);
  azulejo('izq', 0, Z1, B, H, X0);
  azulejo('der', 0, Z1, B, H, X1);
  azulejo('fondo', X0, X1, B, H, Z1);

  // Glazed entrance and transom
  ventana('frente', DX0 + 0.03, DX1 - 0.03, B, 2.12, DZ,
    {vidrio: GLASS, marco: FRAME, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1});
  ventana('frente', DX0 + 0.03, DX1 - 0.03, 2.14, DH - 0.02, DZ,
    {vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  caja(3.31, 3.34, 0.95, 1.4, DZ - 0.1, DZ, 'metal', 0x8d9292);

  // Inferred side and rear openings
  ventana('der', 5.3, 6.9, 2.1, 2.8, X1,
    {vidrio: GLASS, marco: FRAME, saliente: 0.05, nx: 3, ny: 1});
  caja(0.75, 1.75, B, 2.35, Z1, Z1 + 0.05, 'metal', 0x7c8284);
  caja(1.58, 1.64, 1.15, 1.3, Z1 + 0.05, Z1 + 0.1, 'metal', 0x303435);
  ventana('fondo', 2.4, 3.4, 2.1, 2.8, Z1,
    {vidrio: GLASS, marco: FRAME, saliente: 0.05, nx: 2, ny: 1});

  // Roof slab
  caja(0.08, 4.02, H - 0.02, 3.72, -0.27, 8.12, 'concreto', 0x8c8c87);

  // Continuous red fascia, doubling as the parapet
  const F0 = 3.46, F1 = 4.34;
  caja(0, 4.1, F0, F1, -0.35, -0.23, 'liso', RED);
  caja(0, 4.1, F0, F1, 8.08, 8.2, 'liso', RED);
  caja(0, 0.12, F0, F1, -0.23, 8.08, 'liso', RED);
  caja(3.98, 4.1, F0, F1, -0.23, 8.08, 'liso', RED);

  // Metal coping
  caja(0, 4.1, F1, 4.4, -0.35, -0.21, 'metal', DARKRED);
  caja(0, 4.1, F1, 4.4, 8.06, 8.2, 'metal', DARKRED);
  caja(0, 0.14, F1, 4.4, -0.21, 8.06, 'metal', DARKRED);
  caja(3.96, 4.1, F1, 4.4, -0.21, 8.06, 'metal', DARKRED);

  // Fascia panel seams and lower shadow line
  for (let i = 1; i < 3; i++) {
    const x = 4.1 * i / 3;
    pano('frente', x - 0.01, x + 0.01, F0, F1, -0.358, 'liso', DARKRED);
    pano('fondo', x - 0.01, x + 0.01, F0, F1, 8.208 - 0.01 + 0.002, 'liso', DARKRED);
  }
  pano('frente', 0, 4.1, F0, F0 + 0.05, -0.36, 'liso', DARKRED);

  // Pale unlettered panel at the right end of the fascia
  caja(3.05, 3.85, 3.7, 4.12, -0.39, -0.35, 'liso', 0xe4e2dc);

  // Low rooftop equipment
  caja(1.3, 2.3, 3.72, 4.25, 5.4, 6.2, 'metal', 0xb4b8b7);
  for (let k = 0; k < 4; k++) {
    pano('frente', 1.38, 2.22, 3.82 + k * 0.1, 3.86 + k * 0.1, 5.39, 'metal', 0x565c5e);
  }
  caja(2.9, 3.05, 3.72, 4.2, 6.6, 6.75, 'metal', 0x8d9292);
}
