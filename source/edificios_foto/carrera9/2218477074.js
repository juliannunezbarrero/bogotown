export const medidas = { ancho: 26.8, fondo: 10.1, alto: 14.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb98a70, BRICK2 = 0xa87358, BROWN = 0x5e463d, TILE = 0xb5694a;
  const WHITE = 0xe4e1da, GREY = 0x8d8a87, DARK = 0x2b2b2d, CONC = 0xaaa59c;
  const CURT = 0xc6cccd, GLASS = 0x56636b, FRAME = 0xd9d8d3;

  // ---------- Main volumes ----------
  caja(0, 23.8, 0, 12.4, 1.7, 9.9, 'ladrillo', BRICK);
  caja(23.8, 26.8, 0, 12.4, 1.7, 6.9, 'ladrillo', BRICK);
  // second and third floors project over the ground floor
  caja(0, 26.8, 3.2, 9.4, 1.2, 1.75, 'ladrillo', BRICK);
  // fourth floor set back, in dark brown
  pano('frente', 0, 26.8, 9.4, 12.4, 1.68, 'liso', BROWN);
  // central brick tower
  caja(14, 20, 3.2, 13.6, 0.95, 5, 'ladrillo', BRICK);
  caja(13.9, 20.1, 13.6, 14.4, 0.85, 5.1, 'concreto', GREY);
  caja(13.85, 20.15, 14.4, 14.5, 0.8, 5.15, 'concreto', CONC);

  // ---------- Slab lines and pilasters ----------
  for (const [a, b] of [[0, 14], [20, 26.8]]) {
    caja(a, b, 3.2, 3.4, 1.1, 1.25, 'concreto', CONC);
    caja(a, b, 6.3, 6.45, 1.13, 1.25, 'ladrillo', BRICK2);
    caja(a, b, 9.35, 9.5, 1.08, 1.75, 'concreto', CONC);
  }
  for (const x of [6.3, 13.4, 20.4]) {
    caja(x - 0.2, x + 0.2, 0, 9.4, 1.03, 1.75, 'liso', BROWN);
  }

  // ---------- Pitched clay tile roof ----------
  inclinado(0, 26.8, 12.3, 0.95, 13.7, 4, 'ladrillo', TILE);
  cuad([0, 13.7, 4], [23.8, 13.7, 4], [23.8, 12.4, 9.95], [0, 12.4, 9.95], 'ladrillo', TILE);
  cuad([23.8, 13.7, 4], [26.8, 13.7, 4], [26.8, 12.4, 6.95], [23.8, 12.4, 6.95], 'ladrillo', TILE);
  for (const x of [0.01, 26.79]) {
    const zb = x < 1 ? 9.9 : 6.9;
    cuad([x, 12.4, 1.2], [x, 13.7, 4], [x, 12.4, zb], [x, 12.4, 4], 'ladrillo', BRICK);
  }
  cuad([23.8, 13.7, 4], [23.8, 12.4, 9.9], [23.8, 12.4, 6.9], [23.8, 13.05, 5.45], 'ladrillo', BRICK);
  // eaves
  caja(0, 14, 12.18, 12.32, 0.95, 1.75, 'liso', BROWN);
  caja(20, 26.8, 12.18, 12.32, 0.95, 1.75, 'liso', BROWN);

  // ---------- Front windows ----------
  const bays = [[0.8, 3.2], [3.8, 5.7], [7.0, 9.5], [10.2, 12.7], [21.1, 23.4], [24.1, 26.3]];
  for (const [a, b] of bays) {
    ventana('frente', a, b, 4.2, 5.9, 1.2, { vidrio: CURT, marco: FRAME, nx: 3 });
    ventana('frente', a, b, 7.2, 8.75, 1.2, { vidrio: CURT, marco: FRAME, nx: 3 });
    ventana('frente', a, b, 10.2, 11.75, 1.68, { vidrio: GLASS, marco: FRAME, nx: 3 });
    caja(a - 0.08, b + 0.08, 4.06, 4.18, 1.08, 1.22, 'concreto', CONC);
    caja(a - 0.08, b + 0.08, 7.06, 7.18, 1.08, 1.22, 'concreto', CONC);
  }
  for (const [a, b] of [[14.5, 16.8], [17.6, 19.6]]) {
    ventana('frente', a, b, 4.2, 5.9, 0.95, { vidrio: CURT, marco: FRAME, nx: 3 });
    ventana('frente', a, b, 7.2, 8.75, 0.95, { vidrio: CURT, marco: FRAME, nx: 3 });
    ventana('frente', a, b, 10.2, 11.75, 0.95, { vidrio: GLASS, marco: FRAME, nx: 2 });
    for (const y of [4.06, 7.06, 10.06]) {
      caja(a - 0.08, b + 0.08, y, y + 0.12, 0.83, 0.97, 'concreto', CONC);
    }
  }
  pano('frente', 16.88, 17.52, 9.5, 12.5, 0.93, 'liso', BROWN);

  // ---------- Ground floor: garages, windows, entrance ----------
  for (const [a, b] of [[7.0, 9.6], [10.1, 12.8], [21.0, 23.5], [23.9, 26.3]]) {
    pano('frente', a, b, 0.05, 2.5, 1.67, 'metal', 0x65564d);
    for (let i = 1; i < 6; i++) {
      const x = a + (b - a) * i / 6;
      caja(x - 0.02, x + 0.02, 0.05, 2.5, 1.62, 1.7, 'metal', 0x46403c);
    }
    caja(a - 0.1, b + 0.1, 2.5, 2.65, 1.58, 1.72, 'concreto', CONC);
  }
  ventana('frente', 0.9, 3.0, 1.0, 2.5, 1.7, { vidrio: GLASS, marco: FRAME, nx: 3 });
  ventana('frente', 3.8, 5.7, 1.0, 2.5, 1.7, { vidrio: GLASS, marco: FRAME, nx: 2 });
  // white entrance portal
  pano('frente', 14, 20, 0, 3.2, 1.68, 'liso', WHITE);
  ventana('frente', 14.4, 16.3, 0.4, 2.6, 1.68, { vidrio: GLASS, marco: FRAME, nx: 3 });
  ventana('frente', 17.2, 18.6, 0.05, 2.6, 1.68, { vidrio: 0x39444a, marco: DARK, nx: 2 });
  caja(16.8, 17.1, 0, 3, 0.7, 1.72, 'liso', WHITE);
  caja(18.7, 19.0, 0, 3, 0.7, 1.72, 'liso', WHITE);
  // arched head of the portal
  {
    const cx = 17.9, r = 0.8, y0 = 2.0, z = 0.72, n = 10;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const xa = cx - r * Math.cos(t0), xb = cx - r * Math.cos(t1);
      cuad([xa, y0 + r * Math.sin(t0), z], [xb, y0 + r * Math.sin(t1), z],
           [xb, 3.02, z], [xa, 3.02, z], 'liso', WHITE);
    }
  }
  caja(15.4, 19.9, 3.0, 3.25, 0.35, 1.72, 'liso', WHITE);
  ventana('frente', 19.1, 19.85, 1.0, 2.5, 1.68, { vidrio: GLASS, marco: FRAME });

  // tiled canopies above the ground floor
  for (const [a, b] of [[0, 15.4], [19.9, 26.8]]) {
    cuad([a, 2.85, 0.4], [b, 2.85, 0.4], [b, 3.35, 1.22], [a, 3.35, 1.22], 'ladrillo', TILE);
    caja(a, b, 2.76, 2.86, 0.4, 0.5, 'liso', BROWN);
  }
  for (const x of [0.15, 6.3, 13.4, 20.4, 26.65]) {
    caja(x - 0.08, x + 0.08, 2.7, 2.85, 0.42, 1.75, 'liso', BROWN);
  }

  // ---------- Front fence, tied to the building by side walls ----------
  caja(0, 0.2, 0, 2.3, 0.12, 1.75, 'ladrillo', BRICK2);
  caja(26.6, 26.8, 0, 2.3, 0.12, 1.75, 'ladrillo', BRICK2);
  caja(0, 26.8, 0, 0.3, 0.12, 0.36, 'ladrillo', BRICK2);
  baranda('frente', 0.2, 26.6, 0.3, 0.25, { alto: 2.0, color: DARK, cada: 0.18 });
  caja(0.2, 26.6, 1.25, 1.3, 0.22, 0.28, 'metal', DARK);
  for (const x of [3.4, 6.3, 9.85, 13.4, 16.8, 19.0, 20.4, 23.7]) {
    caja(x - 0.05, x + 0.05, 0, 2.4, 0.19, 0.31, 'metal', DARK);
  }

  // ---------- Back facade ----------
  for (let f = 0; f < 4; f++) {
    const y = 1.1 + f * 3.05;
    rejilla(0.4, 23.4, y, y + 1.4, 7, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 9.9, { vidrio: GLASS, marco: FRAME, nx: 2 });
    }, { margenX: 0.65, margenY: 0 });
    ventana('fondo', 24.5, 26.1, y, y + 1.4, 6.9, { vidrio: GLASS, marco: FRAME, nx: 2 });
  }
  for (const y of [3.2, 6.3, 9.35]) {
    caja(0, 23.8, y, y + 0.15, 9.85, 9.96, 'concreto', CONC);
  }

  // ---------- Sides: party walls with slab lines and small windows ----------
  for (const y of [3.2, 6.3, 9.35]) {
    pano('izq', 1.7, 9.9, y, y + 0.15, -0.01 + 0.005, 'concreto', CONC);
    pano('der', 1.7, 6.9, y, y + 0.15, 26.805, 'concreto', CONC);
  }

  // ---------- Rooftop: chimney and water tank housing ----------
  caja(7.6, 8.4, 12.4, 14.3, 4.6, 5.3, 'ladrillo', BRICK2);
  caja(7.5, 8.5, 14.3, 14.42, 4.5, 5.4, 'concreto', CONC);
}
