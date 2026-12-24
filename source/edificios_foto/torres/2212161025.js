export const medidas = { ancho: 49.6, fondo: 22.4, alto: 63.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // torre larga de 22 pisos: concreto gris, pilastras de ladrillo y balcones anchos
  const VID = 0x5f6c74, GRI = 0x85837a, BAL = 0x8d8b82, LAD = 0xa0583a, OSC = 0x33363a;
  const W = 49.6, D = 22.4, N = 22, H = 2.7, Y0 = 0.6, YT = Y0 + N * H, YR = YT + 1.3;
  const X0 = 2.4, X1 = W - 2.4, Z0 = 1.2, Z1 = D - 1.2;
  // cuerpo y testeros escalonados
  caja(X0, X1, 0, YR, Z0, Z1, 'concreto', GRI);
  [[1.4, X0, 0.2, 1.4], [X1, W - 1.4, W - 1.4, W - 0.2]].forEach(a => {
    caja(a[0], a[1], 0, YR, 4.2, D - 4.2, 'concreto', GRI);
    caja(a[2], a[3], 0, YR, 6.7, D - 6.7, 'concreto', GRI);
  });
  const franjas = (k, a0, a1, p, s, m, c) => {
    pano(k, a0, a1, Y0, YT, p + s * 0.08, 'vidrio', VID);
    for (let f = 0; f <= N; f++) pano(k, a0, a1, f ? Y0 + f * H - 0.35 : 0, f < N ? Y0 + f * H + 0.95 : YR, p + s * 0.14, m, c);
  };
  const pil = (k, a0, a1, p, s, c) => pano(k, a0, a1, 0, YR, p + s * 0.2, c === LAD ? 'ladrillo' : 'concreto', c);
  [['frente', Z0, -1], ['fondo', Z1, 1]].forEach(q => {
    const k = q[0], p = q[1], s = q[2];
    franjas(k, X0, X1, p, s, 'concreto', GRI);
    // dos mitades iguales: ventanas entre pilastras y dos pilas de balcones en cada una
    [X0, W / 2].forEach(x => {
      [[0, 0.9, LAD], [3.4, 4.2, GRI], [6.4, 7.3, LAD], [12.1, 13, LAD], [15, 15.8, GRI], [21.5, 22.4, LAD]].forEach(a => pil(k, x + a[0], x + a[1], p, s, a[2]));
      [[7.3, 12.1], [15.8, 21.5]].forEach(a => {
        pano(k, x + (a[0] + a[1]) / 2 - 0.3, x + (a[0] + a[1]) / 2 + 0.3, 0, YR, p + s * 0.24, 'ladrillo', LAD);
        for (let f = 1; f < N; f++) caja(x + a[0], x + a[1], Y0 + f * H - 0.25, Y0 + f * H + 0.75, s < 0 ? 0.1 : Z1, s < 0 ? Z0 : D - 0.1, 'concreto', BAL);
      });
    });
  });
  // testeros: tres pilastras de ladrillo entre columnas de ventanas y cajas grises en los bordes
  [['izq', -1, 0.2, 1.4, X0], ['der', 1, W - 0.2, W - 1.4, X1]].forEach(q => {
    const k = q[0], s = q[1];
    franjas(k, 7.9, D - 7.9, q[2], s, 'concreto', GRI);
    pil(k, 6.7, 7.9, q[2], s, LAD); pil(k, D - 7.9, D - 6.7, q[2], s, LAD);
    pil(k, D / 2 - 0.4, D / 2 + 0.4, q[2], s, GRI);
    franjas(k, 4.7, 6.2, q[3], s, 'concreto', GRI); franjas(k, D - 6.2, D - 4.7, q[3], s, 'concreto', GRI);
    pil(k, Z0, 2.2, q[4], s, LAD); pil(k, D - 2.2, Z1, q[4], s, LAD);
    [7, 12, 17].forEach(f => [[Z0, 4.2], [D - 4.2, Z1]].forEach(z => caja(Math.min(q[4], q[4] + s * 0.8), Math.max(q[4], q[4] + s * 0.8), Y0 + f * H, Y0 + (f + 1.4) * H, z[0], z[1], 'concreto', GRI)));
    pano(k, 6.7, D - 6.7, YT - 0.4, YR, q[2] + s * 0.26, 'ladrillo', LAD);
  });
  // remates y acceso
  [W * 0.27, W * 0.73].forEach(x => caja(x - 3, x + 3, YR, 63.8, D / 2 - 2.5, D / 2 + 2.5, 'ladrillo', LAD));
  ventana('frente', W / 2 - 2, W / 2 + 2, 0.1, 2.7, Z0 - 0.3, {vidrio: OSC, marco: BAL, nx: 4, ny: 1});
}
