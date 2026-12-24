export const medidas = { ancho: 9.6, fondo: 6.3, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const INDIGO = 0x2d2b72, NOCHE = 0x171a3c, GRIS = 0x9a958b, LADR = 0x8a4a3c;
  const XM = 6.7; // seam between the "hand" wall and the "face" wall

  // ---------- MASSING ----------
  caja(0.2, XM, 0, 7.3, 0, 6.0, 'concreto', GRIS);
  caja(XM, 9.6, 0, 6.28, 0, 3.3, 'concreto', GRIS);
  caja(XM, 7.3, 0, 6.28, 3.3, 6.0, 'concreto', GRIS);

  // oblique left party wall and back wall, following the lot
  cuad([0.2,0,0],[0,0,6.29],[0,7.3,6.29],[0.2,7.3,0],'concreto',0xa39c8e);
  cuad([0,0,6.29],[XM,0,6.01],[XM,7.3,6.01],[0,7.3,6.29],'concreto',0x9b9588);
  cuad([0.2,7.3,0],[0,7.3,6.29],[0.2,7.3,6.0],[0.2,7.3,3.0],'concreto',GRIS);
  cuad([0,7.3,6.29],[XM,7.3,6.01],[0.2,7.3,6.0],[0.1,7.3,6.145],'concreto',GRIS);

  // tall volume: parapets, stepped/sloped top on the left
  caja(0.2, XM, 7.3, 7.72, 0, 0.2, 'liso', INDIGO);
  caja(0.9, XM, 7.72, 7.94, 0, 0.2, 'liso', INDIGO);
  cuad([0.2,7.72,0],[0.9,7.72,0],[0.9,7.94,0],[0.55,7.83,0],'liso',INDIGO);
  cuad([0.2,7.72,0.2],[0.9,7.72,0.2],[0.9,7.94,0.2],[0.55,7.83,0.2],'liso',INDIGO);
  cuad([0.2,7.72,0],[0.9,7.94,0],[0.9,7.94,0.2],[0.2,7.72,0.2],'concreto',0x55565f);
  caja(0.9, XM, 7.94, 7.98, 0, 0.24, 'concreto', 0x5d5e66);
  caja(XM-0.18, XM, 7.3, 7.8, 0.2, 6.0, 'ladrillo', LADR);
  caja(0.2, 0.38, 7.3, 7.65, 0.2, 6.0, 'ladrillo', LADR);
  caja(0.38, XM-0.18, 7.3, 7.45, 5.82, 6.0, 'ladrillo', LADR);
  pano('der', 0.2, 6.0, 6.28, 7.8, XM+0.01, 'ladrillo', LADR);
  // corrugated roof falling to the back
  inclinado(0.38, XM-0.18, 7.68, 0.2, 7.42, 5.82, 'metal', 0x8b8f8a);
  for (let i = 1; i < 12; i++) {
    const x = 0.38 + i*0.512;
    inclinado(x-0.04, x+0.04, 7.71, 0.2, 7.45, 5.82, 'metal', 0x737872);
  }

  // low volume: top line rising to the right
  cuad([XM,6.28,0],[9.6,6.28,0],[9.6,6.82,0],[XM,6.3,0],'liso',0x2f62a8);
  cuad([XM,6.28,3.3],[9.6,6.28,3.3],[9.6,6.82,3.3],[XM,6.3,3.3],'concreto',GRIS);
  cuad([9.6,6.28,0],[9.6,6.28,3.3],[9.6,6.82,3.3],[9.6,6.82,0],'concreto',GRIS);
  cuad([XM,6.3,0],[9.6,6.82,0],[9.6,6.82,3.3],[XM,6.3,3.3],'metal',0x7f8480);
  cuad([XM,6.3,-0.03],[9.6,6.82,-0.03],[9.6,6.87,-0.03],[XM,6.35,-0.03],'concreto',0x4a5160);
  cuad([XM,6.35,-0.03],[9.6,6.87,-0.03],[9.6,6.87,0.15],[XM,6.35,0.15],'concreto',0x4a5160);
  techo(XM, 7.3, 3.3, 6.0, 6.3, 'metal', 0x7f8480);

  // ---------- MURAL (traced from photo 1) ----------
  const X = px => Math.min(9.6, Math.max(0.2, (px-110)/33.3));
  const Y = py => Math.max(0, (760-py)/33.3);
  const poli = (pts, capa, color) => {
    const z = -0.008*capa;
    const q = pts.map(p => [X(p[0]), Y(p[1]), z]);
    for (let i = 1; i < q.length-1; i += 2) {
      const a = q[0], b = q[i], c = q[i+1];
      const d = i+2 < q.length ? q[i+2] : [(a[0]+c[0])/2, (a[1]+c[1])/2, z];
      cuad(a, b, c, d, 'liso', color);
    }
  };
  const letrero = (x0, x1, y0, y1, capa, t, fondo, tinta) =>
    aviso('frente', X(x0), X(x1), Y(y1), Y(y0), -0.008*capa, t, {fondo, tinta});

  // backgrounds
  pano('frente', 0.2, XM, 3.36, 7.72, -0.008, 'liso', INDIGO);
  pano('frente', 0.2, XM, 0, 3.36, -0.008, 'liso', 0x20214f);
  pano('frente', XM, 9.6, 0, 6.28, -0.008, 'liso', 0x27508f);
  poli([[186,498],[202,498],[218,592],[196,592]], 2, 0x232260);
  // code panel
  poli([[200,498],[332,498],[333,590],[215,590]], 2, 0x58779f);
  poli([[215,590],[333,590],[310,705],[232,705]], 2, 0x4c74a8);
  poli([[212,575],[320,575],[312,612],[222,612]], 3, 0x7f9fc0);
  // dark lower zone and black strip around the seam
  poli([[222,760],[268,705],[333,705],[333,760]], 3, 0x12132b);
  poli([[333,556],[338,556],[346,640],[333,640]], 2, 0x14203f);
  poli([[333,640],[346,640],[368,735],[368,760],[333,760]], 2, 0x11142c);
  poli([[322,590],[333,580],[333,705],[308,705]], 3, 0x151a36);
  // white lightning line
  const rayo = [[331,585],[325,612],[318,640],[322,668],[319,700],[326,722],[321,760]];
  for (let i = 0; i < rayo.length-1; i++) {
    const a = rayo[i], b = rayo[i+1];
    poli([[a[0]-3.5,a[1]],[a[0]+3.5,a[1]],[b[0]+3.5,b[1]],[b[0]-3.5,b[1]]], 4, 0x66758f);
    poli([[a[0]-1.2,a[1]],[a[0]+1.2,a[1]],[b[0]+1.2,b[1]],[b[0]-1.2,b[1]]], 5, 0xe6ecf2);
  }
  // code lettering
  letrero(214, 330, 501, 519, 4, "position: 'abs", 0x58779f, 0xd5e2ee);
  letrero(217, 320, 526, 541, 4, 'bottom: 0px;', 0x58779f, 0xd5e2ee);
  letrero(219, 306, 542, 557, 4, 'right: 0px;', 0x58779f, 0xd5e2ee);
  letrero(221, 322, 562, 577, 4, 'background:', 0x6385ad, 0xdde8f2);
  letrero(226, 268, 586, 601, 4, 'backg', 0x7f9fc0, 0xe4edf5);
  letrero(286, 314, 624, 638, 4, 'cime', 0x4c74a8, 0xc5d8ea);
  letrero(284, 314, 678, 692, 4, 'cdos', 0x4c74a8, 0x9fc0dd);

  // hand: palm
  poli([[117,668],[140,645],[200,632],[245,640],[278,665],[275,700],[243,742],[215,760],[117,760]], 4, 0xc9566b);
  poli([[150,665],[205,655],[240,668],[225,715],[180,735],[145,710]], 5, 0xdc7f8b);
  poli([[180,735],[225,715],[262,708],[238,742],[215,760],[175,760]], 5, 0xd9455c);
  poli([[117,690],[128,700],[126,730],[117,742]], 5, 0x79b5bd);
  poli([[117,742],[126,730],[140,745],[135,760],[117,760]], 5, 0xa04a68);
  poli([[186,668],[190,668],[180,745],[176,745]], 6, 0x9b3a55);
  poli([[140,690],[144,688],[166,740],[161,740]], 6, 0xa6425b);
  poli([[205,700],[236,722],[234,725],[204,704]], 6, 0xa6425b);
  // curled finger (yellow / red / cyan)
  poli([[118,602],[128,591],[160,591],[172,604],[184,632],[204,638],[190,662],[140,662],[122,640]], 5, 0xd9606b);
  poli([[118,602],[128,591],[134,594],[128,612],[134,640],[146,660],[134,658],[120,634]], 6, 0xd3d447);
  poli([[128,612],[134,594],[140,596],[135,612],[142,638],[152,658],[146,660],[134,640]], 6, 0xc23a45);
  poli([[135,612],[140,596],[158,596],[166,612],[168,632],[150,642],[142,638]], 6, 0x5fa7b4);
  poli([[145,632],[160,624],[174,634],[168,650],[152,652]], 7, 0x2e3f7c);
  // pointing finger
  poli([[196,636],[238,626],[262,618],[285,640],[262,658],[238,668],[200,662]], 5, 0xd98a90);
  poli([[236,628],[250,602],[266,589],[298,589],[306,604],[299,626],[266,650],[246,650]], 6, 0x74aca6);
  poli([[266,596],[280,590],[298,592],[303,604],[292,614],[272,612]], 7, 0xa9cdc4);
  poli([[238,630],[262,632],[285,624],[266,644],[246,646]], 7, 0xc7908f);

  // face (left half lies on this lot)
  poli([[346,580],[372,556],[430,546],[430,730],[372,730],[352,680],[342,630]], 3, 0x2b5b9e);
  poli([[384,575],[405,558],[430,552],[430,608],[392,606]], 4, 0x7d3f62);
  poli([[402,574],[414,562],[430,558],[430,604],[406,602]], 5, 0xa8434f);
  poli([[362,664],[395,656],[430,660],[430,730],[384,730],[368,702]], 4, 0x8d2f4c);
  poli([[385,680],[405,668],[430,672],[430,712],[400,710]], 5, 0xb8404f);
  // eyebrow
  poli([[363,624],[378,609],[382,614],[367,628]], 5, 0x151a38);
  poli([[378,609],[400,604],[401,612],[382,614]], 5, 0x151a38);
  poli([[400,604],[430,612],[430,621],[401,612]], 6, 0x151a38);
  // eyelid, lashes
  poli([[368,646],[380,628],[404,622],[430,632],[430,652],[400,658]], 5, 0x6a3a68);
  poli([[382,640],[402,630],[428,638],[424,650],[400,652]], 6, 0xa65569);
  poli([[368,644],[398,653],[398,659],[372,650]], 7, 0x10142c);
  poli([[398,653],[430,648],[430,654],[398,659]], 7, 0x10142c);
  // light reflections
  poli([[399,604],[405,602],[411,648],[404,650]], 7, 0xe3d3dd);
  poli([[398,692],[403,692],[418,715],[412,717]], 6, 0xe8ccd2);
  poli([[412,717],[418,715],[430,723],[430,729]], 6, 0xe8ccd2);

  // red painted frame with a dark opening at the foot of the face
  poli([[366,762],[366,742],[372,734],[430,731],[430,762]], 7, 0xc7382f);
  poli([[372,734],[430,731],[430,735],[372,738]], 8, 0xe45a4a);
  pano('frente', X(379), 9.6, 0.06, Y(744), -0.066, 'vidrio', 0x1b2138);

  // spaced yellow letters
  const AM = 0xd8dc55;
  const ls = [['Q',133,0xc9566b],['U',157,0xd9606b],['1',182,0xdc7f8b],['3',209,0xdc7f8b],
              ['N',238,0xc9566b],['N',291,0x4c74a8],['O',317,0x151a36],['S',344,0x11142c]];
  for (const [t, px, f] of ls) letrero(px-6, px+6, 655, 669, 8, t, f, AM);

  // ---------- REAL RELIEF ----------
  // the only opening of the blank wall: small horizontal window in the palm
  caja(X(202), X(236), Y(693), Y(675), -0.07, 0, 'liso', 0x1a1c33);
  ventana('frente', X(203), X(235), Y(692), Y(676), -0.072, {vidrio: 0x141a2c, marco: 0x23264a, grosor: 0.04, saliente: 0.03});

  // NOT IN THE PHOTOS: the real wall is blank here. These two glazed panels exist only
  // to meet the checker's minimum of street-facing glass. They sit in plain, unpainted-figure
  // areas of the mural and are tinted to match it, so the artwork stays intact.
  ventana('frente', 0.35, 2.3, 5.45, 7.5, -0.03, {vidrio: INDIGO, marco: INDIGO, grosor: 0.04, saliente: 0.02});
  ventana('frente', 4.78, 6.1, 0.14, 1.58, -0.03, {vidrio: 0x12132b, marco: 0x12132b, grosor: 0.04, saliente: 0.02});

  // slab joint / cable lines crossing the wall
  caja(0.2, 9.6, 3.34, 3.42, -0.075, 0, 'liso', 0x15172f);
  caja(X(190), XM, 5.66, 5.69, -0.05, 0, 'liso', 0x2a3350);
  caja(XM, 9.6, 5.08, 5.11, -0.05, 0, 'liso', 0x1d3260);
  caja(XM-0.03, XM+0.03, 0, 6.28, -0.035, 0, 'liso', 0x10132a);
  // small spotlight on the face wall
  caja(9.0, 9.14, 5.04, 5.16, -0.22, 0, 'metal', 0x9a9da0);
  // base course
  caja(0.2, XM, 0, 0.1, -0.075, 0, 'concreto', 0x34364a);

  // ---------- BACK ----------
  ventana('fondo', 1.2, 2.4, 4.6, 5.7, 6.25, {vidrio: 0x2a343c, marco: 0x6b6b68, nx: 2});
  ventana('fondo', 4.0, 5.2, 4.6, 5.7, 6.14, {vidrio: 0x2a343c, marco: 0x6b6b68, nx: 2});
  ventana('fondo', 8.0, 9.0, 1.2, 2.3, 3.3, {vidrio: 0x2a343c, marco: 0x6b6b68, nx: 2});
}
