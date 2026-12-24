export const medidas = { ancho: 20.1, fondo: 43.5, alto: 20.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa66d50, B2 = 0x98614a, BD = 0x85533f;
  const NEG = 0x1d1f21, GL = 0x55636d, CLARO = 0xb9c0c0, GRIS = 0x9b9a93, TECHO = 0x7d7a74;
  const S = [5.6, 8.45, 11.3, 14.15];   // window sills, storeys 2 to 5
  const H = 1.55, R = 16.9, P = 17.3, C = 0.2;
  // brick bands between the window strips
  const bandas = [[4.3, 5.6], [7.15, 8.45], [10.0, 11.3], [12.85, 14.15], [15.7, P]];

  // ---------- main volumes ----------
  caja(0, 20.0, 4.3, R, C, 20, 'ladrillo', B);
  caja(0, 7.4, 0, 4.3, 1.2, 20, 'ladrillo', B2);
  caja(7.4, 10.2, 0, 4.3, 2.6, 20, 'ladrillo', BD);
  caja(10.2, 20.0, 0, 4.3, 1.2, 20, 'ladrillo', B2);
  caja(4, 15.5, 0, R, 20, 40, 'ladrillo', B);
  techo(0.2, 19.9, 0.3, 19.9, R + 0.03, 'concreto', TECHO);
  techo(4.2, 15.3, 19.9, 39.8, R + 0.03, 'concreto', TECHO);

  // ---------- left block: wide strip ----------
  caja(0, 0.3, 0, P, 0, 1.3, 'ladrillo', B);
  caja(4.1, 4.7, 4.3, P, 0, 0.3, 'ladrillo', B);
  caja(10.9, 11.2, 4.3, P, 0, 0.3, 'ladrillo', B);
  for (const [a, b] of bandas) {
    caja(4.7, 10.9, a, b, 0, 0.3, 'ladrillo', B);
    // projecting bay with a chamfered right end
    caja(0.3, 3.3, a, b, -0.7, 0.3, 'ladrillo', B);
    cuad([3.3, a, -0.7], [4.1, a, 0], [4.1, b, 0], [3.3, b, -0.7], 'ladrillo', B2);
    cuad([3.3, b, -0.7], [3.7, b, -0.35], [4.1, b, 0], [3.3, b, 0], 'ladrillo', B2);
    cuad([3.3, a, -0.7], [3.7, a, -0.35], [4.1, a, 0], [3.3, a, 0], 'ladrillo', BD);
    // right block bands
    caja(14.2, 20.1, a, b, 0, 0.95, 'ladrillo', B);
  }
  S.forEach((y, i) => {
    const t = y + H;
    // bay glazing
    caja(0.36, 3.25, y, t, -0.6, 0.25, 'vidrio', GL);
    ventana('frente', 0.38, 3.24, y, t, -0.6, { vidrio: i === 1 ? GL : CLARO, marco: NEG, nx: 2 });
    ventana('izq', -0.58, 0.1, y, t, 0.36, { vidrio: GL, marco: NEG });
    cuad([3.25, y, -0.6], [4.1, y, 0.1], [4.1, t, 0.1], [3.25, t, -0.6], 'vidrio', 0x30383e);
    caja(3.2, 3.28, y, t, -0.64, -0.54, 'metal', NEG);
    // wide window: two units with a dark post
    ventana('frente', 4.7, 7.7, y, t, C, { vidrio: i === 2 ? CLARO : GL, marco: NEG, nx: 2 });
    caja(7.7, 7.9, y, t, 0.1, 0.25, 'metal', NEG);
    ventana('frente', 7.9, 10.9, y, t, C, { vidrio: i === 0 || i === 2 ? CLARO : GL, marco: NEG, nx: 2 });
    baranda('frente', 4.7, 10.9, y, 0.06, { alto: 0.32, color: NEG, cada: 0.6 });
    // right block: small pane, dark panel, large pane, corner return
    ventana('frente', 14.2, 15.8, y, t, C, { vidrio: i === 3 ? GL : CLARO, marco: NEG });
    caja(15.8, 16.6, y, t, 0.12, 0.25, 'metal', 0x24272a);
    ventana('frente', 16.6, 19.98, y, t, C, { vidrio: i === 1 ? 0x8d989c : CLARO, marco: NEG, nx: 2 });
    ventana('der', 0.22, 0.9, y, t, 20.0, { vidrio: 0x30383e, marco: NEG });
  });

  // ---------- stair tower with sloping top ----------
  const tx0 = 11.2, tx1 = 14.2, tz0 = -0.6, tz1 = 4.5, h0 = 20.2, h1 = 18.9;
  caja(tx0, tx1, 0, h1, tz0, tz1, 'ladrillo', B);
  const xm = (tx0 + tx1) / 2, hm = (h0 + h1) / 2;
  for (const z of [tz0, tz1])
    cuad([tx0, h1, z], [tx1, h1, z], [xm, hm, z], [tx0, h0, z], 'ladrillo', B);
  cuad([tx0, h1, tz0], [tx0, h1, tz1], [tx0, h0, tz1], [tx0, h0, tz0], 'ladrillo', B2);
  cuad([tx0, h0, tz0], [tx1, h1, tz0], [tx1, h1, tz1], [tx0, h0, tz1], 'ladrillo', BD);
  for (const y of S)
    ventana('frente', 12.35, 13.1, y + 0.3, y + 1.3, tz0, { vidrio: 0x30383e, marco: BD, grosor: 0.09 });

  // ---------- right side fin ----------
  caja(19.2, 20.1, 0, 18.5, 0.9, 5.5, 'ladrillo', B2);

  // ---------- ground floor ----------
  // planters and low walls
  caja(0.3, 5.3, 0, 1.3, -0.9, 1.3, 'concreto', GRIS);
  techo(0.45, 5.15, -0.75, 1.15, 1.32, 'liso', 0x4d6236);
  caja(14.2, 19.6, 0, 1.3, -0.6, 1.3, 'ladrillo', B2);
  techo(14.35, 19.45, -0.45, 1.15, 1.32, 'liso', 0x4d6236);
  // entrance steps and landing
  for (let i = 0; i < 7; i++)
    caja(5.6, 10.9, 0, 0.186 * (i + 1), -1.4 + i * 0.3, 1.3, 'ladrillo', i % 2 ? B2 : 0xad7a60);
  caja(7.4, 10.2, 0, 1.302, 1.2, 2.7, 'ladrillo', B2);
  caja(5.3, 5.6, 0, 1.6, -1.4, 1.3, 'concreto', 0xb5b1a6);
  caja(10.9, 11.2, 0, 1.6, -1.4, 1.3, 'concreto', 0xb5b1a6);
  baranda('izq', -1.35, 1.2, 1.6, 5.45, { alto: 0.7, color: NEG, cada: 0.4 });
  // recessed doorway
  ventana('frente', 7.6, 10.0, 1.32, 3.9, 2.6, { vidrio: 0x2b3135, marco: NEG, nx: 3 });
  caja(7.4, 10.2, 3.95, 4.3, 1.1, 2.7, 'concreto', 0x8c8478);
  // ground floor windows
  ventana('frente', 0.7, 3.9, 2.1, 3.9, 1.2, { vidrio: GL, marco: NEG, nx: 3 });
  ventana('frente', 4.6, 7.1, 2.1, 3.9, 1.2, { vidrio: GL, marco: NEG, nx: 3 });
  ventana('frente', 14.5, 16.2, 2.1, 3.9, 1.2, { vidrio: 0x30383e, marco: NEG, nx: 2 });
  ventana('frente', 16.4, 19.0, 2.1, 3.9, 1.2, { vidrio: CLARO, marco: NEG, nx: 2 });

  // ---------- parapets, railings, roof ----------
  caja(0, 0.2, R - 0.1, P, 0.3, 20, 'ladrillo', B2);
  caja(19.8, 20.0, R - 0.1, P, 0.9, 20, 'ladrillo', B2);
  caja(0, 4.2, R - 0.1, P, 19.8, 20, 'ladrillo', B2);
  caja(15.3, 20.0, R - 0.1, P, 19.8, 20, 'ladrillo', B2);
  caja(4, 4.2, R - 0.1, P, 20, 40, 'ladrillo', B2);
  caja(15.3, 15.5, R - 0.1, P, 20, 40, 'ladrillo', B2);
  caja(4, 15.5, R - 0.1, P, 39.8, 40, 'ladrillo', B2);
  baranda('frente', 0.1, 11.2, P, 0.15, { alto: 0.5, color: 0x5b5d5e, cada: 0.6 });
  baranda('frente', 14.2, 20.0, P, 0.15, { alto: 0.5, color: 0x5b5d5e, cada: 0.6 });
  baranda('izq', 0.2, 19.9, P, 0.1, { alto: 0.5, color: 0x5b5d5e, cada: 1 });
  baranda('der', 5.5, 19.9, P, 19.9, { alto: 0.5, color: 0x5b5d5e, cada: 1 });
  // chimneys
  caja(4.5, 5.4, R, 18.9, 1.6, 2.6, 'ladrillo', B);
  caja(4.42, 5.48, 18.8, 18.95, 1.52, 2.68, 'concreto', 0x8c7a6c);
  caja(16.4, 17.2, R, 18.6, 9, 9.9, 'ladrillo', B);
  // lift and stair housing, water tank room
  caja(9.5, 14.2, R, 18.8, 8, 13, 'ladrillo', B2);
  techo(9.5, 14.2, 8, 13, 18.83, 'concreto', TECHO);
  caja(8, 11.5, R, 18.4, 29, 33, 'ladrillo', B2);
  // rooflights
  caja(5.5, 7.5, R, 17.2, 12, 14, 'vidrio', 0x8fa3ad);

  // ---------- back and side facades ----------
  const niveles = [1.7, 5.6, 8.45, 11.3, 14.15];
  for (const y of niveles) {
    const t = y + 1.45;
    // rear facade
    for (const a of [4.8, 8.4, 12.0])
      ventana('fondo', a, a + 2.7, y, t, 40, { vidrio: GL, marco: NEG, nx: 2 });
    // rear faces of the front volume
    ventana('fondo', 0.8, 3.2, y, t, 20, { vidrio: GL, marco: NEG, nx: 2 });
    ventana('fondo', 16.3, 19.2, y, t, 20, { vidrio: GL, marco: NEG, nx: 2 });
    // rear wing sides
    for (let k = 0; k < 4; k++) {
      const z = 22 + k * 4.5;
      ventana('izq', z, z + 2.2, y, t, 4, { vidrio: GL, marco: NEG, nx: 2 });
      ventana('der', z, z + 2.2, y, t, 15.5, { vidrio: GL, marco: NEG, nx: 2 });
    }
  }
  // concrete slab lines on the rear wing
  for (const y of [4.3, 7.6, 10.45, 13.3])
    caja(3.96, 15.54, y, y + 0.18, 20, 40.04, 'concreto', 0x9c8878);
}
