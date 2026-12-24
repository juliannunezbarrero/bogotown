export const medidas = { ancho: 18.8, fondo: 24.5, alto: 19.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const G = 4.2, FH = 3.12, H = 16.7, HP = 19.2;
  const BRICK = 0x9a5a40, BRICK2 = 0x8a4f39, DARK = 0x27282c, MET = 0x17171a;
  const BRONZE = 0x8b7c60, SMOKE = 0x4b4a4b, NIGHT = 0x2c2c36, CURT = 0x85796a, SKY = 0x8fb2d6, PURP = 0x35303f;

  // ---------- massing ----------
  caja(0.1, 17.6, 0, G, 1.6, 18.1, 'ladrillo', BRICK2);
  caja(0.1, 3.4, 0, G, 0.45, 1.6, 'liso', 0x2b2a2a);
  caja(5.9, 17.6, 0, G, 0.45, 1.6, 'liso', 0x2b2a2a);
  caja(14.9, 18.2, 0, G, 0.3, 4.6, 'liso', 0x2b2a2a);
  caja(0.1, 17.6, G, H - 0.1, 0.45, 18.1, 'ladrillo', BRICK);
  caja(0.1, 16.6, 0, H - 0.1, 18.1, 24.2, 'ladrillo', BRICK);
  caja(16.0, 17.9, 0, H + 0.1, 18.1, 18.95, 'ladrillo', BRICK);
  // projecting curtain wall volumes
  caja(0.04, 2.55, G, H - 0.05, 0.3, 1.2, 'liso', DARK);
  caja(3.7, 13.85, G, H + 0.1, 0, 1.0, 'liso', DARK);
  caja(15.1, 18.3, G, H + 0.05, 0.05, 4.6, 'liso', DARK);
  caja(17.0, 17.85, G, H + 0.05, 6.0, 14.0, 'liso', DARK);
  caja(17.0, 17.75, G, H, 15.2, 18.1, 'liso', DARK);
  caja(16.0, 16.72, G, H, 19.4, 24.0, 'liso', DARK);

  // ---------- curtain walls ----------
  const post = (cara, a, p) => {
    if (cara === 'frente') caja(a - 0.045, a + 0.045, G, H, p - 0.11, p + 0.02, 'metal', MET);
    else caja(p - 0.02, p + 0.11, G, H, a - 0.045, a + 0.045, 'metal', MET);
  };
  const cell = (cara, a0, a1, f, p, tipo, col) => {
    const y0 = G + f * FH + 0.12, y1 = y0 + 2.36;
    const o = { vidrio: col, marco: MET, grosor: 0.045, saliente: 0.05 };
    if (tipo === 's') {
      const ym = y0 + 0.92;
      ventana(cara, a0, a1, y0, ym, p, o);
      ventana(cara, a0, a1, ym, y1, p, { vidrio: col, marco: MET, grosor: 0.055, saliente: 0.07, nx: 2 });
    } else if (tipo === 't') {
      const ym = y0 + 0.36;
      ventana(cara, a0, a1, y0, ym, p, { vidrio: NIGHT, marco: MET, grosor: 0.05, saliente: 0.08 });
      ventana(cara, a0, a1, ym, y1, p, o);
    } else ventana(cara, a0, a1, y0, y1, p, o);
  };
  const muro = (cara, a0, a1, n, p, tipos, cols) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i <= n; i++) {
      const a = i === 0 ? a0 + 0.045 : i === n ? a1 - 0.045 : a0 + i * w;
      post(cara, a, p);
    }
    for (let f = 0; f < 4; f++)
      for (let i = 0; i < n; i++)
        cell(cara, a0 + i * w + 0.05, a0 + (i + 1) * w - 0.05, f, p, tipos[f][i], cols[f][i]);
  };
  const B = BRONZE, S = SMOKE, N = NIGHT, C = CURT, K = SKY, P = PURP;

  // main facade: 2 + 7 + 2 bays (rows from 2nd floor up)
  muro('frente', 0.04, 2.55, 2, 0.3, ['pp', 'pp', 'pp', 'pp'],
    [[S, S], [0x5a5753, 0x5a5753], [N, N], [0x625d5c, 0x625d5c]]);
  muro('frente', 3.7, 13.85, 7, 0, ['ptptptp', 'psptptp', 'ppppppp', 'pspspsp'],
    [[B, 0x978a70, B, 0x8a7d64, B, 0x978a70, B],
     [0x5d564d, 0x6a6257, K, 0x776d5f, 0x57534e, 0xa09178, 0x5f5a54],
     [0x454b58, N, N, N, N, 0x33323a, N],
     [P, 0x454049, P, 0x4c4a55, 0x6b625f, P, P]]);
  muro('frente', 15.1, 18.3, 2, 0.05, ['pp', 'tp', 'pp', 'sp'],
    [[B, B], [0x9a8c74, 0x59544e], [0x7d8792, 0x4a4d55], [P, 0x7a7068]]);

  // right facade
  const lado = (a0, a1, n, p, k) => {
    const pal = [[0x5f574c, 0x4a4641, 0x6d6457], [0x4d4945, 0x71675a, 0x3d3b3b],
                 [0x3b3a3d, 0x4b4743, 0x34343a], [0x5d564f, 0x3a393e, 0x4a4747]];
    const tipos = [], cols = [];
    for (let f = 0; f < 4; f++) {
      let t = ''; const c = [];
      for (let i = 0; i < n; i++) {
        t += (i + k) % 2 === 0 ? (f === 0 ? 't' : 's') : 'p';
        c.push(pal[f][(i * 2 + f + k) % 3]);
      }
      tipos.push(t); cols.push(c);
    }
    muro('der', a0, a1, n, p, tipos, cols);
  };
  lado(0.05, 4.6, 3, 18.3, 0);
  lado(6.0, 14.0, 6, 17.85, 0);
  lado(15.2, 18.1, 2, 17.75, 1);
  lado(19.4, 24.0, 3, 16.72, 0);

  // back and left side
  rejilla(0.6, 16.0, G, G + 4 * FH, 5, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.9, y1 - 0.5, 24.2, { vidrio: SMOKE, marco: MET, nx: 3 });
  }, { margenX: 0.5, margenY: 0 });
  ventana('fondo', 2, 4.5, 0.05, 2.6, 24.2, { vidrio: 0x3a3a3c, marco: MET, nx: 2 });
  for (let f = 1; f < 4; f++) {
    const y = G + f * FH;
    ventana('izq', 11.0, 12.4, y + 1.0, y + 2.3, 0.1, { vidrio: SMOKE, marco: MET, nx: 2 });
    ventana('izq', 16.5, 17.9, y + 1.0, y + 2.3, 0.1, { vidrio: SMOKE, marco: MET, nx: 2 });
  }

  // ---------- main roof ----------
  techo(0.15, 16.5, 14.1, 24.1, H - 0.08, 'concreto', 0x85827c);
  caja(0.1, 0.3, H - 0.1, H + 0.15, 1.2, 24.2, 'ladrillo', BRICK2);
  caja(0.3, 16.6, H - 0.1, H + 0.15, 24.0, 24.2, 'ladrillo', BRICK2);

  // ---------- set-back penthouse with chamfered corner ----------
  const Y = H - 0.12;
  caja(1.6, 14.2, Y, HP, 1.9, 14.0, 'ladrillo', BRICK);
  caja(14.2, 17.2, Y, HP, 4.9, 14.0, 'ladrillo', BRICK);
  cuad([14.2, Y, 1.9], [17.2, Y, 4.9], [17.2, HP, 4.9], [14.2, HP, 1.9], 'ladrillo', BRICK);
  cuad([14.2, HP, 1.9], [17.2, HP, 4.9], [14.2, HP, 4.9], [14.2, HP, 3.4], 'concreto', 0x85827c);
  techo(1.7, 14.2, 2.0, 13.9, HP + 0.01, 'concreto', 0x85827c);
  techo(14.2, 17.1, 5.0, 13.9, HP + 0.01, 'concreto', 0x85827c);
  // chamfer glazing
  const ch = (t0, t1, y0, y1, d, m, c) => {
    const q = (t, y) => [14.2 + 3 * t + d, y, 1.9 + 3 * t - d];
    cuad(q(t0, y0), q(t1, y0), q(t1, y1), q(t0, y1), m, c);
  };
  ch(0.0, 0.46, Y + 0.3, HP - 0.2, 0.02, 'metal', MET);
  ch(0.03, 0.43, Y + 0.38, HP - 0.28, 0.04, 'vidrio', 0x5d5a58);
  // penthouse front
  ventana('frente', 2.2, 4.3, Y + 0.3, HP - 0.3, 1.9, { vidrio: 0x6d7276, marco: MET, nx: 3 });
  ventana('frente', 5.2, 8.0, Y + 0.3, HP - 0.3, 1.9, { vidrio: NIGHT, marco: MET, nx: 3 });
  ventana('frente', 10.9, 14.15, Y + 0.3, HP - 0.2, 1.9, { vidrio: 0x5d5a58, marco: MET, nx: 3 });
  caja(8.2, 10.6, Y, HP + 0.4, 1.65, 5.0, 'ladrillo', BRICK);
  // pergola
  caja(4.7, 8.2, HP, HP + 0.1, 1.75, 1.9, 'metal', 0x4a4744);
  for (let i = 0; i < 6; i++) {
    const x = 4.8 + i * 0.64;
    caja(x, x + 0.07, HP, HP + 0.12, 0.9, 4.2, 'metal', 0x4a4744);
  }
  baranda('frente', 1.7, 4.6, HP, 2.0, { alto: 0.4, color: 0x3a3a3c, cada: 0.6 });
  baranda('frente', 10.7, 14.1, HP, 2.0, { alto: 0.4, color: 0x3a3a3c, cada: 0.6 });
  // penthouse sides
  for (const z of [5.6, 8.8, 12.1])
    ventana('der', z, z + 1.15, Y + 0.45, HP - 0.35, 17.2, { vidrio: 0x5b5a5c, marco: MET, nx: 2 });
  ventana('izq', 4, 6, Y + 0.7, HP - 0.4, 1.6, { vidrio: SMOKE, marco: MET, nx: 2 });
  ventana('fondo', 3, 7, Y + 0.3, HP - 0.4, 14.0, { vidrio: SMOKE, marco: MET, nx: 4 });
  ventana('fondo', 9, 13, Y + 0.3, HP - 0.4, 14.0, { vidrio: SMOKE, marco: MET, nx: 4 });
  caja(6.0, 9.0, HP, 19.9, 9.0, 12.0, 'ladrillo', BRICK2);

  // ---------- ground floor: Drogueria Alemana ----------
  const SH = 0x59605f;
  caja(0.1, 0.78, 3.15, 4.2, -0.05, 0.45, 'liso', 0x1d1c1e);
  ventana('frente', 0.2, 3.3, 0.12, 3.1, 0.45, { vidrio: SH, marco: 0x8c8f90, nx: 3 });
  ventana('frente', 3.45, 5.85, 0.05, 3.1, 1.6, { vidrio: 0x9aa09c, marco: 0xb9bcbc, nx: 3, ny: 4 });
  ventana('frente', 6.0, 8.05, 0.12, 3.1, 0.45, { vidrio: SH, marco: 0x8c8f90, nx: 2 });
  pano('frente', 6.2, 7.9, 0.2, 1.3, 0.37, 'liso', 0x24508c);
  caja(0.8, 8.6, 3.15, 4.3, -0.4, 0.45, 'liso', 0xb01f2c);
  caja(0.8, 8.6, 4.3, 4.35, -0.43, 0.45, 'metal', 0xc9c4bd);
  caja(0.8, 8.6, 3.1, 3.15, -0.43, 0.45, 'metal', 0xc9c4bd);
  aviso('frente', 1.05, 4.15, 3.4, 4.1, -0.42, 'Droguería', { fondo: 0xb01f2c, tinta: 0xf0dfa8 });
  aviso('frente', 5.2, 8.35, 3.5, 4.15, -0.42, 'Alemana', { fondo: 0xb01f2c, tinta: 0xf0dfa8 });
  aviso('frente', 5.2, 8.35, 3.24, 3.48, -0.42, 'Siempre pensando en su salud!', { fondo: 0xb01f2c, tinta: 0xffffff });
  // crest
  pano('frente', 4.3, 5.05, 3.72, 3.92, -0.43, 'liso', 0x151515);
  pano('frente', 4.3, 5.05, 3.52, 3.72, -0.43, 'liso', 0xd8262e);
  pano('frente', 4.4, 4.95, 3.3, 3.52, -0.43, 'liso', 0xf0c22e);
  for (let i = 0; i < 3; i++) {
    const x = 4.3 + i * 0.25;
    cuad([x, 3.94, -0.43], [x + 0.25, 3.94, -0.43], [x + 0.14, 4.2, -0.43], [x + 0.11, 4.2, -0.43], 'liso', 0xe8b82c);
  }
  // vertical red sign
  caja(8.1, 8.62, 0, 3.12, 0.2, 0.45, 'liso', 0xb8323a);
  const letras = 'Droguería';
  for (let i = 0; i < 9; i++)
    aviso('frente', 8.16, 8.56, 2.72 - i * 0.3, 3.0 - i * 0.3, 0.18, letras[i], { fondo: 0xb8323a, tinta: 0xf3e3c0 });

  // ---------- ground floor: Appliance Center ----------
  const BLK = 0x222226, INK = { fondo: BLK, tinta: 0xf2f2f2 };
  caja(8.65, 17.5, 3.1, 4.25, -0.25, 0.45, 'liso', BLK);
  caja(17.5, 18.5, 3.1, 4.25, -0.25, 4.7, 'liso', BLK);
  caja(17.4, 17.97, 3.1, 4.25, 4.7, 13.8, 'liso', BLK);
  // stylised letter logo built from quads
  const logoA = (cara, a, y, s, p) => {
    const q = (u, v) => cara === 'frente' ? [a + u * s, y + v * s, p] : [p, y + v * s, a + u * s];
    cuad(q(0, 0), q(0.18, 0), q(0.58, 1), q(0.4, 1), 'liso', 0xf4f4f4);
    cuad(q(0.4, 1), q(0.58, 1), q(0.98, 0), q(0.8, 0), 'liso', 0xf4f4f4);
    cuad(q(0.3, 0), q(0.48, 0), q(0.62, 0.36), q(0.48, 0.44), 'liso', 0xf4f4f4);
  };
  const logoM = (cara, a, y, s, p) => {
    const q = (u, v) => cara === 'frente' ? [a + u * s, y + v * s, p] : [p, y + v * s, a + u * s];
    cuad(q(0, 0), q(0.25, 0), q(0.25, 0.9), q(0.05, 0.9), 'liso', 0xf4f4f4);
    cuad(q(0.25, 0.9), q(0.5, 0.9), q(0.85, 0), q(0.6, 0), 'liso', 0xf4f4f4);
    cuad(q(0.85, 0.9), q(1.1, 0.9), q(1.3, 0), q(1.05, 0), 'liso', 0xf4f4f4);
  };
  logoM('frente', 9.1, 3.5, 0.34, -0.28);
  aviso('frente', 9.65, 11.7, 3.45, 3.88, -0.27, 'MONOGRAM', INK);
  aviso('frente', 12.05, 13.5, 3.42, 3.95, -0.27, 'CAFÉ', INK);
  aviso('frente', 13.85, 14.4, 3.4, 3.95, -0.27, 'GE', INK);
  aviso('frente', 14.4, 15.55, 3.42, 3.92, -0.27, 'Profile', INK);
  pano('frente', 15.85, 15.88, 3.2, 4.15, -0.27, 'liso', 0xd8d8d8);
  logoA('frente', 16.1, 3.3, 0.75, -0.28);
  aviso('frente', 16.95, 18.4, 3.68, 4.06, -0.27, 'Appliance', INK);
  aviso('frente', 16.95, 18.0, 3.3, 3.68, -0.27, 'Center', INK);

  ventana('frente', 8.7, 14.8, 0.12, 3.08, 0.45, { vidrio: 0x474a4b, marco: MET, nx: 4 });
  pano('frente', 8.8, 10.8, 0.2, 1.45, 0.36, 'liso', 0xcfcac4);
  pano('frente', 9.0, 9.7, 0.3, 0.85, 0.35, 'liso', 0x6d6964);
  pano('frente', 9.9, 10.5, 0.35, 1.1, 0.35, 'liso', 0xf1efeb);
  aviso('frente', 10.8, 13.4, 0.2, 1.45, 0.35, 'KitchenAid', { fondo: 0xc92d38, tinta: 0xffffff });
  aviso('frente', 13.45, 14.7, 0.2, 0.5, 0.35, '031 6123906', { fondo: 0x2c2c2e, tinta: 0xf0f0f0 });
  // corner kitchen poster
  pano('frente', 14.95, 18.15, 0.1, 3.08, 0.27, 'liso', 0x77716d);
  pano('frente', 15.05, 16.5, 1.3, 2.6, 0.26, 'liso', 0x4a4645);
  pano('frente', 15.15, 16.4, 1.45, 1.9, 0.25, 'metal', 0x9a9692);
  pano('frente', 15.05, 16.5, 0.2, 1.15, 0.26, 'liso', 0x5d5551);
  pano('frente', 16.9, 17.75, 0.3, 1.75, 0.26, 'liso', 0xe4e0da);
  pano('frente', 17.1, 17.5, 1.75, 2.35, 0.26, 'liso', 0xb98468);
  aviso('frente', 15.05, 16.4, 2.7, 3.0, 0.25, 'KitchenAid', { fondo: 0x77716d, tinta: 0xc92d38 });

  // right side signs
  logoA('der', 0.3, 3.3, 0.75, 18.53);
  aviso('der', 1.2, 3.1, 3.68, 4.06, 18.52, 'Appliance', INK);
  aviso('der', 1.2, 2.7, 3.3, 3.68, 18.52, 'Center', INK);
  pano('der', 3.6, 3.63, 3.2, 4.15, 18.52, 'liso', 0xd8d8d8);
  logoM('der', 4.9, 3.5, 0.32, 17.995);
  aviso('der', 5.4, 7.2, 3.45, 3.88, 17.99, 'MONOGRAM', INK);
  aviso('der', 7.5, 8.7, 3.42, 3.95, 17.99, 'CAFÉ', INK);
  aviso('der', 8.95, 10.3, 3.42, 3.92, 17.99, 'GE Profile', INK);
  aviso('der', 10.5, 11.7, 3.45, 3.88, 17.99, 'Whirlpool', INK);
  aviso('der', 11.9, 13.6, 3.45, 3.88, 17.99, 'KitchenAid', INK);
  // right side shop windows
  ventana('der', 0.4, 4.5, 0.15, 3.08, 18.2, { vidrio: 0x55585a, marco: MET, nx: 3 });
  aviso('der', 0.55, 1.5, 0.5, 1.2, 18.28, 'A', { fondo: 0x8d3a8f, tinta: 0xffffff });
  pano('der', 0.45, 4.45, 0.18, 0.42, 18.28, 'liso', 0xb9aebb);
  for (let i = 0; i < 4; i++) {
    const z = 4.95 + i * 2.25;
    caja(17.55, 17.78, 0, 3.1, z - 0.3, z, 'liso', 0xdedcd6);
    ventana('der', z + 0.02, z + 1.93, 0.15, 3.08, 17.6, { vidrio: 0x686c6d, marco: MET, nx: i === 2 ? 2 : 1 });
  }
  aviso('der', 14.2, 17.8, 0.2, 3.0, 17.64, 'KitchenAid', { fondo: 0xc9c2bc, tinta: 0xb02a35 });
  pano('der', 14.4, 17.6, 0.3, 1.1, 17.66, 'liso', 0x8a4b52);
  ventana('der', 19.6, 23.6, 0.1, 3.0, 16.6, { vidrio: 0x4b4d4f, marco: MET, nx: 3 });
}
