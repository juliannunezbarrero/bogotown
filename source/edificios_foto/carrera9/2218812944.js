export const medidas = { ancho: 17.0, fondo: 37.1, alto: 34.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xad6a4c, LO = 0x94563d, LC = 0xb97558, TAPA = 0x7d4a38, MARCO = 0x3a3331;
  const GRIS = 0x8b8680, N = 12, H = 2.62, Y0 = 0.2, R = 31.7, P = 32.4;
  const VID = [0xcdd3d6, 0x4b5a66, 0xb4bfc6, 0xdadcda, 0x5d6d79];
  const col = (i, k) => VID[(i * 7 + k * 3 + ((i * k) % 4)) % 5];
  const fy = i => Y0 + i * H;

  // ---------- main volumes ----------
  caja(0.6, 16.2, 0, R, 1.3, 6.5, 'ladrillo', L);
  caja(0.6, 15.5, 0, R, 6.5, 9.2, 'ladrillo', L);
  caja(0.6, 16.2, 0, R, 9.2, 19, 'ladrillo', L);
  caja(0.6, 14, 0, R, 19, 26, 'ladrillo', L);
  caja(0.6, 16.3, 0, R, 26, 36.3, 'ladrillo', L);

  // roof slabs
  const roof = (x0, x1, z0, z1) => techo(x0, x1, z0, z1, R + 0.03, 'concreto', GRIS);
  roof(0.6, 16.2, 1.3, 6.5);
  roof(0.6, 15.5, 6.5, 9.2);
  roof(0.6, 16.2, 9.2, 19);
  roof(0.6, 14, 19, 26);
  roof(0.6, 16.3, 26, 36.3);

  // parapets with darker coping
  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, R, P, z0, z1, 'ladrillo', L);
    caja(x0 - 0.04, x1 + 0.04, P, P + 0.1, z0 - 0.04, z1 + 0.04, 'ladrillo', TAPA);
  };
  muro(0.6, 16.2, 1.3, 1.55);
  muro(0.6, 0.85, 1.55, 36.05);
  muro(0.6, 16.3, 36.05, 36.3);
  muro(15.95, 16.2, 1.55, 6.5);
  muro(15.5, 15.95, 6.25, 6.5);
  muro(15.25, 15.5, 6.5, 9.2);
  muro(15.5, 15.95, 9.2, 9.45);
  muro(15.95, 16.2, 9.2, 19);
  muro(14, 15.95, 18.75, 19);
  muro(13.75, 14, 18.75, 26.25);
  muro(14, 16.05, 26, 26.25);
  muro(16.05, 16.3, 26, 36.05);

  // projecting full-height brick shafts
  const cuerpo = (x0, x1, z0, z1, top, c) => {
    caja(x0, x1, 0, top, z0, z1, 'ladrillo', c);
    caja(x0 - 0.03, x1 + 0.03, top, top + 0.1, z0 - 0.03, z1 + 0.03, 'ladrillo', TAPA);
  };

  // ---------- main facade: stepped plan ----------
  cuerpo(1.6, 4.2, 1.05, 1.5, P + 0.05, L);
  cuerpo(4.2, 6.7, 0.75, 1.5, P + 0.12, L);
  cuerpo(6.7, 8.9, 0.42, 1.5, P + 0.2, L);
  cuerpo(8.9, 11.3, 0.1, 1.5, P + 0.28, LC);
  cuerpo(11.3, 12.2, 0.9, 1.5, P + 0.12, L);
  cuerpo(12.2, 14.5, 0.4, 1.5, P + 0.2, LC);
  // vertical joints
  pano('frente', 15.45, 15.6, 0, P, 1.27, 'ladrillo', TAPA);
  pano('frente', 6.95, 7.05, 0, P, 0.39, 'ladrillo', TAPA);

  // ---------- right side ----------
  cuerpo(16.0, 16.85, 9.4, 13.4, P + 0.1, LC);
  cuerpo(15.2, 16.9, 13.4, 15.3, 34.4, L);
  cuerpo(16.1, 16.85, 28.8, 32, P + 0.1, LC);
  cuerpo(15.2, 16.9, 33.2, 34.8, 34.4, L);
  // ---------- left side ----------
  cuerpo(0.1, 0.8, 9.4, 13.4, P + 0.1, LC);
  cuerpo(0.1, 1.8, 13.4, 15.3, 34.4, L);
  cuerpo(0.1, 0.8, 28.8, 32, P + 0.1, LC);
  // ---------- back ----------
  cuerpo(3, 5.6, 36.1, 36.95, P + 0.1, LC);
  cuerpo(11.2, 13.8, 36.1, 36.95, P + 0.1, LC);

  // window columns: [face, a0, a1, plane, sill, head, nx]
  const cols = [
    ['frente', 2.05, 3.55, 1.05, 0.95, 2.25, 2],
    ['frente', 4.55, 6.35, 0.75, 0.95, 2.25, 2],
    ['frente', 9.02, 11.18, 0.1, 0.9, 2.3, 2],
    ['frente', 12.32, 14.38, 0.4, 0.9, 2.3, 2],
    ['der', 3.5, 5.2, 16.2, 0.95, 2.25, 2],
    ['der', 7.0, 8.5, 15.5, 0.6, 2.3, 2],
    ['der', 9.55, 13.2, 16.85, 0.9, 2.3, 3],
    ['der', 16.4, 17.7, 16.2, 0.95, 2.25, 1],
    ['der', 29.0, 31.8, 16.85, 0.9, 2.3, 2],
    ['izq', 3.5, 5.2, 0.6, 0.95, 2.25, 2],
    ['izq', 9.55, 13.2, 0.1, 0.9, 2.3, 3],
    ['izq', 16.4, 17.7, 0.6, 0.95, 2.25, 1],
    ['izq', 21.5, 23.3, 0.6, 0.95, 2.25, 2],
    ['izq', 29.0, 31.8, 0.1, 0.9, 2.3, 2],
    ['fondo', 3.15, 5.45, 36.95, 0.9, 2.3, 2],
    ['fondo', 7.6, 9.2, 36.3, 0.95, 2.25, 2],
    ['fondo', 11.35, 13.65, 36.95, 0.9, 2.3, 2]
  ];

  for (let i = 0; i < N; i++) {
    const y = fy(i);
    for (let k = 0; k < cols.length; k++) {
      const c = cols[k];
      ventana(c[0], c[1], c[2], y + c[4], y + c[5], c[3],
        { vidrio: col(i, k), marco: MARCO, grosor: 0.06, saliente: 0.05, nx: c[6], ny: 1 });
      // soldier course over the window, on the street-visible faces
      if (c[0] === 'frente') {
        pano('frente', c[1], c[2], y + c[5] + 0.02, y + c[5] + 0.22, c[3] - 0.02, 'ladrillo', LO);
      } else if (c[0] === 'der') {
        pano('der', c[1], c[2], y + c[5] + 0.02, y + c[5] + 0.22, c[3] + 0.02, 'ladrillo', LO);
      }
    }
    // glazed returns of the bay windows
    const a = y + 0.9, b = y + 2.3;
    pano('der', 0.18, 0.85, a, b, 11.33, 'vidrio', col(i, 2));
    pano('der', 0.48, 1.2, a, b, 14.53, 'vidrio', col(i, 3));
    pano('izq', 0.48, 0.85, a, b, 12.17, 'vidrio', col(i, 3));
    pano('frente', 16.28, 16.78, a, b, 9.37, 'vidrio', col(i, 6));
    pano('frente', 16.36, 16.78, a, b, 28.77, 'vidrio', col(i, 8));
    pano('frente', 0.17, 0.54, a, b, 9.37, 'vidrio', col(i, 10));

    // recessed service court on the right side
    if (i > 0) {
      caja(14, 15.1, y - 0.12, y + 0.05, 19, 21.8, 'concreto', 0x9a8f86);
      caja(14.98, 15.1, y + 0.05, y + 0.95, 19, 21.8, 'ladrillo', L);
      caja(14, 14.98, y + 0.05, y + 0.95, 21.68, 21.8, 'ladrillo', L);
      ventana('der', 23.3, 24.7, y + 0.95, y + 2.2, 14,
        { vidrio: 0x46525c, marco: MARCO, grosor: 0.06, nx: 2, ny: 1 });
    }
    pano('der', 19.4, 21.4, y + 0.1, y + 2.25, 14.03, 'vidrio', 0x39444d);
  }

  // ---------- side entrance ----------
  ventana('der', 22.9, 25.1, 0.05, 2.35, 14,
    { vidrio: 0x3c474f, marco: 0x2c2826, grosor: 0.09, nx: 3, ny: 1 });
  caja(14, 16.4, 2.5, 2.75, 22.3, 25.7, 'concreto', 0x8a6a5a);
  caja(16.1, 16.35, 0, 2.5, 22.4, 22.65, 'ladrillo', L);
  caja(16.1, 16.35, 0, 2.5, 25.35, 25.6, 'ladrillo', L);
  caja(14, 16.4, 0, 0.12, 22.3, 25.7, 'concreto', 0x9d978e);

  // ---------- rooftop ----------
  caja(5.2, 10.4, R, 34.1, 11, 17.5, 'ladrillo', L);
  caja(5.1, 10.5, 34.1, 34.25, 10.9, 17.6, 'concreto', 0x8a7d74);
  pano('der', 13, 14, R + 0.05, 33.7, 10.43, 'metal', 0x55504c);
  caja(6, 9.4, R, 33.7, 28, 32, 'ladrillo', L);
  caja(5.9, 9.5, 33.7, 33.85, 27.9, 32.1, 'concreto', 0x8a7d74);
}
