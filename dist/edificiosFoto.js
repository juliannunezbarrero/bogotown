// Edificios modelados uno a uno a partir de fotos de la calle. Los genera
// source/edificios_foto/compilar.py: un archivo de caras y una lámina de
// letreros por sector, que se piden junto con la cartografía. Si no llegan,
// el sector conserva el edificio de catastro.
import {reemplazosSur} from './surVirrey.js' // floristerías del Virrey, hechas a mano encima de su modelo de fotos
import {telefono} from './telefono.js'
import {conPlazo} from './turnos.js'
import {T,mats,addMat} from './render.js'
// Predios con modelo a mano encima del de fotos: las floristerías, la Gobernación (salitreA.js) y la Clínica Colombia
// (clinicaColombia.js), porque sus fotos sólo vieron dos caras,
// y la Reina Sofía (clinicasPrivadas.js) y Posgrados (salmonaPosgrados.js); y el Teatro Patria (teatrosCiudad.js).
const aMano=new Set([...reemplazosSur,2214843905,2212722177,2212722181,1247504717,2025506603,2216764936,1325069044])
export const celdasFoto=new Set("-10_-1 -10_-10 -10_-20 -10_-21 -10_-22 -10_-23 -10_-24 -10_-25 -10_-38 -10_-39 -10_-4 -10_-6 -10_-9 -10_0 -10_1 -10_22 -10_23 -11_-1 -11_-10 -11_-12 -11_-13 -11_-14 -11_-23 -11_-24 -11_-25 -11_-26 -11_-27 -11_-28 -11_-4 -11_-5 -11_-6 -11_-7 -11_-8 -11_-9 -11_0 -11_1 -11_3 -11_8 -12_-10 -12_-27 -12_-28 -12_-29 -12_-30 -12_-31 -12_-4 -12_-5 -12_-6 -12_-7 -12_-8 -12_21 -12_22 -12_3 -12_4 -12_5 -12_6 -13_-1 -13_-10 -13_-29 -13_-3 -13_-30 -13_-31 -13_-32 -13_-33 -13_-34 -13_-35 -13_-4 -13_-7 -13_-9 -13_10 -13_20 -13_3 -13_5 -13_6 -13_7 -13_8 -13_9 -14_-3 -14_-32 -14_-34 -14_-35 -14_-36 -14_-8 -14_-9 -14_1 -14_11 -14_12 -14_13 -14_14 -14_15 -14_16 -14_18 -14_20 -14_21 -15_-17 -15_-3 -15_-35 -15_-36 -15_-37 -15_-38 -15_-39 -15_-40 -15_-8 -15_-9 -15_0 -15_1 -15_16 -15_17 -15_18 -15_19 -15_21 -15_22 -15_24 -16_-3 -16_-39 -16_-40 -16_-41 -16_-7 -16_-8 -16_0 -16_1 -16_18 -16_19 -16_23 -16_24 -16_25 -16_26 -16_27 -17_-13 -17_-20 -17_-42 -17_-43 -17_-53 -17_-7 -17_18 -17_19 -17_26 -17_27 -17_28 -17_29 -18_-20 -18_-25 -18_-46 -18_-47 -18_-55 -18_-56 -18_17 -18_18 -18_19 -18_29 -18_5 -19_-48 -19_-49 -19_-50 -19_-52 -19_-53 -19_-56 -19_-57 -19_17 -19_18 -1_-1 -1_-10 -1_-11 -1_-12 -1_-18 -1_-19 -1_-20 -1_-21 -1_-22 -1_-27 -1_-28 -1_-29 -1_-3 -1_-30 -1_-31 -1_-4 -1_-8 -1_-9 -1_0 -1_1 -1_25 -1_26 -1_4 -1_7 -20_-52 -20_-53 -20_-54 -20_-55 -20_-58 -20_-59 -20_16 -20_17 -21_-54 -21_-56 -21_-57 -21_-58 -21_16 -22_15 -22_16 -23_-9 -23_14 -23_15 -23_16 -24_13 -24_14 -24_15 -25_13 -25_14 -25_15 -26_14 -27_12 -27_13 -28_11 -28_12 -28_13 -29_12 -2_-1 -2_-11 -2_-12 -2_-13 -2_-14 -2_-2 -2_-22 -2_-23 -2_-24 -2_-3 -2_-31 -2_-32 -2_-33 -2_-8 -2_-9 -2_1 -2_15 -2_24 -2_25 -2_28 -2_29 -30_11 -30_12 -31_11 -31_12 -32_11 -32_12 -33_11 -33_12 -34_11 -35_10 -35_11 -36_10 -36_11 -37_10 -37_11 -3_-1 -3_-11 -3_-12 -3_-13 -3_-18 -3_-2 -3_-21 -3_-23 -3_-24 -3_-25 -3_-26 -3_-3 -3_-33 -3_-34 -3_-8 -3_-9 -3_0 -3_1 -3_24 -3_27 -3_32 -4_-1 -4_-11 -4_-12 -4_-19 -4_-2 -4_-25 -4_-26 -4_-27 -4_-28 -4_-3 -4_-32 -4_-33 -4_-34 -4_-35 -4_-4 -4_-5 -4_-6 -4_-8 -4_2 -4_24 -5_-11 -5_-13 -5_-14 -5_-2 -5_-28 -5_-29 -5_-30 -5_-33 -5_-35 -5_-36 -5_-4 -5_-5 -5_-6 -5_-7 -5_-8 -5_-9 -5_13 -5_24 -6_-10 -6_-11 -6_-12 -6_-15 -6_-16 -6_-2 -6_-30 -6_-31 -6_-32 -6_-36 -6_-37 -6_-4 -6_-5 -6_-6 -6_-7 -6_-8 -6_-9 -6_14 -6_24 -7_-1 -7_-10 -7_-11 -7_-12 -7_-13 -7_-14 -7_-15 -7_-2 -7_-32 -7_-33 -7_-34 -7_-37 -7_-38 -7_-4 -7_-5 -7_-7 -7_12 -7_17 -7_23 -7_24 -7_26 -8_-1 -8_-10 -8_-13 -8_-14 -8_-15 -8_-16 -8_-17 -8_-18 -8_-2 -8_-3 -8_-34 -8_-35 -8_-36 -8_-37 -8_-38 -8_-39 -8_-40 -8_-6 -8_-7 -8_12 -8_23 -8_24 -8_26 -9_-1 -9_-10 -9_-17 -9_-18 -9_-19 -9_-20 -9_-21 -9_-36 -9_-37 -9_-38 -9_-39 -9_-40 -9_-6 -9_-7 -9_-9 -9_22 0_-1 0_-10 0_-12 0_-13 0_-17 0_-18 0_-19 0_-2 0_-20 0_-25 0_-26 0_-27 0_-28 0_-29 0_-3 0_-4 0_-5 0_-6 0_-7 0_-8 0_-9 0_1 0_13 0_2 0_25 0_26 0_27 0_3 0_4 0_5 0_6 0_7 0_8 0_9 1_-1 1_-13 1_-15 1_-16 1_-17 1_-18 1_-19 1_-2 1_-20 1_-21 1_-22 1_-23 1_-24 1_-25 1_-26 1_-3 1_-4 1_-5 1_-9 1_0 1_1 1_10 1_11 1_13 1_15 1_26 1_27 1_4 1_5 1_6 1_7 1_8 1_9 2_-1 2_-10 2_-11 2_-12 2_-13 2_-14 2_-15 2_-16 2_-17 2_-18 2_-19 2_-2 2_-20 2_-21 2_-22 2_-24 2_-3 2_-4 2_-5 2_-6 2_-7 2_-8 2_-9 2_0 2_1 2_10 2_11 2_14 2_15 2_2 2_26 2_27 2_3 2_4 2_5 2_6 2_7 2_8 2_9 3_-1 3_-10 3_-11 3_-12 3_-13 3_-14 3_-15 3_-16 3_-17 3_-2 3_-3 3_-4 3_-6 3_-7 3_-8 3_-9 3_0 3_1 3_10 3_12 3_15 3_17 3_2 3_27 3_28 3_3 3_33 3_4 3_5 3_6 3_7 3_8 3_9 4_-1 4_-10 4_-11 4_-12 4_-13 4_-14 4_-15 4_-16 4_-2 4_-3 4_-4 4_-7 4_-8 4_-9 4_0 4_1 4_10 4_18 4_19 4_2 4_22 4_27 4_28 4_29 4_3 4_4 4_5 4_6 4_7 4_8 4_9 5_-1 5_-11 5_-12 5_-13 5_-14 5_-2 5_-3 5_-5 5_-6 5_-7 5_-8 5_-9 5_0 5_1 5_12 5_14 5_2 5_20 5_25 5_26 5_3 5_4 5_5 6_1 6_13 6_14 6_16 6_17 6_26 8_30 8_31 8_32 9_31 9_32".split(' '))

// Un mismo sello para el modelo y su lámina evita mezclar coordenadas y avisos.
const versionesFoto={"-10_-1":"b168754902","-10_-10":"9ef6cae816","-10_-20":"0c52039c18","-10_-21":"f97f6a9759","-10_-22":"009357f4e7","-10_-23":"5a3e4b047a","-10_-24":"9b5b000baf","-10_-25":"d325e24b02","-10_-38":"88180fa168","-10_-39":"a2c1e75f34","-10_-4":"ff554ece5f","-10_-6":"1a57aa962b","-10_-9":"36073096f0","-10_0":"270e3405f7","-10_1":"16380d83d7","-10_22":"ab041aeacf","-10_23":"a7bb4cfa1a","-11_-1":"90d615f1a1","-11_-10":"abde420929","-11_-12":"9a90b4ea51","-11_-13":"44a5744eaf","-11_-14":"72c5ba71af","-11_-23":"446b31b754","-11_-24":"bb8eaadac7","-11_-25":"66cbfb730c","-11_-26":"de5331e7bc","-11_-27":"9dace5467e","-11_-28":"e58cd683ec","-11_-4":"7d17a5992b","-11_-5":"0d3e9e2992","-11_-6":"99435ce5ba","-11_-7":"014413103a","-11_-8":"24ae9b3284","-11_-9":"78f95574e5","-11_0":"829730e7e6","-11_1":"c7f4632087","-11_3":"cb40011d1a","-11_8":"ef1db29347","-12_-10":"e64025c88e","-12_-27":"d7635ff1d5","-12_-28":"f6a127b6a4","-12_-29":"949ee49dd5","-12_-30":"6209014a87","-12_-31":"07f1281e16","-12_-4":"22a083dc50","-12_-5":"1ee188d636","-12_-6":"0f3b5c5d28","-12_-7":"b17661fc90","-12_-8":"9c875c596a","-12_21":"7b62b8f9f2","-12_22":"f0119565ec","-12_3":"cf57089a44","-12_4":"b815e03480","-12_5":"af508ad7da","-12_6":"f86a62f368","-13_-1":"bb70c8134c","-13_-10":"e118a9ae60","-13_-29":"e45bc50905","-13_-3":"5e306dc04d","-13_-30":"9eda71665e","-13_-31":"7684205808","-13_-32":"da007667f3","-13_-33":"feeed58650","-13_-34":"f9393adc24","-13_-35":"e68e24b89b","-13_-4":"d31f3046e2","-13_-7":"6e28c0c402","-13_-9":"f58e52bf2e","-13_10":"78f3075ad0","-13_20":"d40c853736","-13_3":"9cfac9ace4","-13_5":"dd62f4ca87","-13_6":"8ca0287b5f","-13_7":"b3954380ca","-13_8":"fa5e02fd99","-13_9":"099a697649","-14_-3":"d22b3570c8","-14_-32":"248acc8729","-14_-34":"892b840b67","-14_-35":"64b97ed7f6","-14_-36":"2eead029b9","-14_-8":"7cb3483fb8","-14_-9":"a6b1fc649a","-14_1":"75db607877","-14_11":"8149f8809f","-14_12":"aec91e5977","-14_13":"fca858e56a","-14_14":"b622def1bd","-14_15":"27eff21cec","-14_16":"eb0aec1f0d","-14_18":"befbdce537","-14_20":"6fff06532d","-14_21":"bee6c7cdb9","-15_-17":"1c82cc4b2f","-15_-3":"b039be9e9a","-15_-35":"54736c697a","-15_-36":"76f57520a4","-15_-37":"7eebf50fc5","-15_-38":"9cf7a26d83","-15_-39":"7f33423cc9","-15_-40":"ec8efb5517","-15_-8":"db92b4392c","-15_-9":"ff31ee21b4","-15_0":"400e5945eb","-15_1":"e4e14fd56f","-15_16":"9e313c61b0","-15_17":"938cf92da0","-15_18":"e175211c0c","-15_19":"bfcfbb9490","-15_21":"9a4522ecdf","-15_22":"f7bbe5332d","-15_24":"554ef4e0ab","-16_-3":"76206ea856","-16_-39":"d2f52407e4","-16_-40":"cc9efbe99c","-16_-41":"76c8965530","-16_-7":"3528c99cc2","-16_-8":"7f6c64e621","-16_0":"eefb70d1b7","-16_1":"138010aaec","-16_18":"94237df0e3","-16_19":"431e324eb3","-16_23":"5e29b194ab","-16_24":"2f24d1146e","-16_25":"fb0e9a739e","-16_26":"e87e9c1448","-16_27":"dc9958cad4","-17_-13":"aa267bd273","-17_-20":"16779858f8","-17_-42":"411e023d58","-17_-43":"76177b6c08","-17_-53":"caabefa8a7","-17_-7":"90cd78f6f3","-17_18":"e6da0e15da","-17_19":"43d3c76a8a","-17_26":"d0faaab747","-17_27":"f800bb064e","-17_28":"42c97e1309","-17_29":"92ff829e94","-18_-20":"e07f5e985c","-18_-25":"a1fc09bf48","-18_-46":"436d5d33cc","-18_-47":"1cee67ceac","-18_-55":"20ac51221e","-18_-56":"81e8f088c2","-18_17":"7f817adc04","-18_18":"823c55b526","-18_19":"f9481c5612","-18_29":"292595449c","-18_5":"a029967de4","-19_-48":"4f47d941e9","-19_-49":"b01a256710","-19_-50":"2f1306fd45","-19_-52":"e18f470120","-19_-53":"6704eb60a4","-19_-56":"c31a4c5cc0","-19_-57":"c7c99086eb","-19_17":"ded68481ab","-19_18":"0345460258","-1_-1":"3bd6d935cf","-1_-10":"134a0c6e3e","-1_-11":"28385eb193","-1_-12":"a5dec8d68c","-1_-18":"ec14a6c382","-1_-19":"787894c1be","-1_-20":"32df27d46e","-1_-21":"20e99e1775","-1_-22":"96adc798c0","-1_-27":"0fa74c2f0e","-1_-28":"27526f21e5","-1_-29":"9abaf6f46c","-1_-3":"25800912bd","-1_-30":"faa1fba831","-1_-31":"9468cf507b","-1_-4":"8094c5c35c","-1_-8":"c5ee7693d8","-1_-9":"a5f03dc5fa","-1_0":"e0d9656c90","-1_1":"d87a65c24a","-1_25":"a7dd40487f","-1_26":"d1506cdecb","-1_4":"65f622aecc","-1_7":"585ca5f278","-20_-52":"ac012588d8","-20_-53":"a4dc51e922","-20_-54":"2b15a9e275","-20_-55":"69101a54fd","-20_-58":"aeeffc197d","-20_-59":"9f223f321d","-20_16":"607f264e7b","-20_17":"426ef41dbd","-21_-54":"7f9c365727","-21_-56":"de5e86ff14","-21_-57":"1860c2405f","-21_-58":"17eb2fd15c","-21_16":"ef1fd08f0b","-22_15":"bab2bada9e","-22_16":"e80513af44","-23_-9":"b3f8bb6997","-23_14":"51e393a582","-23_15":"0b1af6b9b0","-23_16":"642034e620","-24_13":"798096bc28","-24_14":"5b15bf4ea7","-24_15":"67e72a3db5","-25_13":"7f06238f08","-25_14":"347802d23f","-25_15":"ab5c5848e2","-26_14":"d49150fc5a","-27_12":"e312dfaf74","-27_13":"7d3dc60e3a","-28_11":"d08dec4994","-28_12":"275926b7fe","-28_13":"54439ba4ee","-29_12":"9b7e537413","-2_-1":"50f9cc439f","-2_-11":"9d2f4aa31e","-2_-12":"c1dd8ff7c6","-2_-13":"0356d3e0ae","-2_-14":"7e67cda026","-2_-2":"5845c102f1","-2_-22":"7578056a5c","-2_-23":"e443f7280f","-2_-24":"1b1aaa9a87","-2_-3":"6802aa0cb7","-2_-31":"5b2171db4e","-2_-32":"18840e82d9","-2_-33":"a6188f4692","-2_-8":"919888c575","-2_-9":"5f21ee3e03","-2_1":"cfb35d7347","-2_15":"e963a83d39","-2_24":"076e10e83c","-2_25":"067c118dce","-2_28":"97e7ba3206","-2_29":"8d649279d9","-30_11":"cf424c1ff1","-30_12":"45cb246b6f","-31_11":"8573451522","-31_12":"657c42e3df","-32_11":"4a0b9a048d","-32_12":"148f9a8395","-33_11":"d736e5a3a8","-33_12":"a81f7a9bae","-34_11":"46c1fde5b4","-35_10":"ef416c0869","-35_11":"0c5c5a68d9","-36_10":"de12c5c669","-36_11":"fbe8378990","-37_10":"c2f51cee4f","-37_11":"89180ed4a1","-3_-1":"988e3bc2c9","-3_-11":"ce4de5eac6","-3_-12":"457e87c0d6","-3_-13":"2c958343d7","-3_-18":"4a71ea7212","-3_-2":"85eb589dd5","-3_-21":"767019f59c","-3_-23":"4943bd7072","-3_-24":"8a2273c25e","-3_-25":"7a656f62c9","-3_-26":"0b40fc6266","-3_-3":"ff1222d7c6","-3_-33":"08637f07bd","-3_-34":"85d0a649ed","-3_-8":"925d4a5f6c","-3_-9":"eaf014cc71","-3_0":"7594ddf32b","-3_1":"b2c6900ca8","-3_24":"7327761100","-3_27":"ad78f6222c","-3_32":"794a477abe","-4_-1":"e7c5d8f771","-4_-11":"179aa084d2","-4_-12":"55df672a82","-4_-19":"f4f31bf4ee","-4_-2":"ecd6846e25","-4_-25":"388d0ac8f6","-4_-26":"cc7fddb2a1","-4_-27":"7182e6d91c","-4_-28":"c3550e9f47","-4_-3":"b00c040dac","-4_-32":"d3f8411e02","-4_-33":"e3446de6e4","-4_-34":"21ec6bbf3f","-4_-35":"3e69eda1d1","-4_-4":"04338ff531","-4_-5":"7920000cb8","-4_-6":"047c895c0c","-4_-8":"938ba2444f","-4_2":"fb501a48be","-4_24":"c13176901f","-5_-11":"1728e4cd46","-5_-13":"961979dab1","-5_-14":"f485ab919c","-5_-2":"1ec7eada81","-5_-28":"0968770a6c","-5_-29":"8ce75c59a6","-5_-30":"63c14217be","-5_-33":"ccc1cac78a","-5_-35":"6ce3f80b28","-5_-36":"05e4cc00f3","-5_-4":"da2b3e8697","-5_-5":"404ce0aeb4","-5_-6":"902d8170e5","-5_-7":"a7e835ae8d","-5_-8":"c2fcedb500","-5_-9":"addddc344a","-5_13":"a671277f23","-5_24":"a513df739f","-6_-10":"75be88e26e","-6_-11":"d2a1e37f00","-6_-12":"c15ae1fb3a","-6_-15":"e9afbce36b","-6_-16":"0ca5b35695","-6_-2":"37d6a8f967","-6_-30":"df5129113c","-6_-31":"5bfcc2a050","-6_-32":"a30f8d6a9c","-6_-36":"2a94255cd5","-6_-37":"0241fe2b0c","-6_-4":"0bcff77afa","-6_-5":"8490f849d5","-6_-6":"6caf031483","-6_-7":"77293b6726","-6_-8":"550a205928","-6_-9":"17de0ca7a3","-6_14":"08252f2dc9","-6_24":"910de0e905","-7_-1":"749d101eaa","-7_-10":"4280f64e26","-7_-11":"67d9755674","-7_-12":"18b6fd264b","-7_-13":"3d4f010755","-7_-14":"c287d679f8","-7_-15":"d96911f974","-7_-2":"f38d4d018b","-7_-32":"26ba19df4f","-7_-33":"582ceec5fd","-7_-34":"f565379604","-7_-37":"c6a5fda22b","-7_-38":"4aa8cd9705","-7_-4":"877d392f71","-7_-5":"d31ab75282","-7_-7":"59e65233d4","-7_12":"011b01d30b","-7_17":"3611e7ab44","-7_23":"7e230193b9","-7_24":"be5a71659d","-7_26":"c2d5704ff5","-8_-1":"68f6471aac","-8_-10":"12725c6657","-8_-13":"afb75ba870","-8_-14":"239657c036","-8_-15":"86166a405c","-8_-16":"7b912e06af","-8_-17":"c5ce7c872a","-8_-18":"e07b0ea677","-8_-2":"1597fb90f9","-8_-3":"f8f9f9ca07","-8_-34":"d5ca06a5d9","-8_-35":"2f93f38d53","-8_-36":"303cd90212","-8_-37":"da52f958af","-8_-38":"9d9cf89633","-8_-39":"a65b14bb0b","-8_-40":"bb9b70fdc8","-8_-6":"be2d373beb","-8_-7":"22f9e7f79e","-8_12":"88e0c2a1bd","-8_23":"c8135524c8","-8_24":"03916c4cc8","-8_26":"696ed12ee3","-9_-1":"57124c4f82","-9_-10":"f0c2942712","-9_-17":"e75e62b542","-9_-18":"0a87e267e7","-9_-19":"ea1c4a2dcc","-9_-20":"8f8ee7dd1f","-9_-21":"2269ea6c2d","-9_-36":"6c230103a8","-9_-37":"9709be3feb","-9_-38":"c1b3ce3a32","-9_-39":"d6cb37e370","-9_-40":"a8b548a185","-9_-6":"178a0cd352","-9_-7":"b82247e525","-9_-9":"d1139cdab3","-9_22":"6ef13d5bbb","0_-1":"36fbb2b4e3","0_-10":"8a1977d393","0_-12":"60ac5f270e","0_-13":"336b9a1618","0_-17":"5df64b2b28","0_-18":"5ae07fb565","0_-19":"b2dbd36a73","0_-2":"abe8479812","0_-20":"704b45f8ea","0_-25":"f07cd1ad67","0_-26":"a0a04bfb12","0_-27":"3b7b13c58c","0_-28":"b559422e6c","0_-29":"d5a858a424","0_-3":"4c474b8733","0_-4":"82f1d42580","0_-5":"09994ef727","0_-6":"41d0cfb84a","0_-7":"9f8e1a0955","0_-8":"9241740884","0_-9":"89f2c4d1bc","0_1":"d5a0a82cee","0_13":"2b14f4cf57","0_2":"b02a82ef7c","0_25":"19cc0d2442","0_26":"32bf0d6e4e","0_27":"43228cec4e","0_3":"a548faa679","0_4":"123fd96098","0_5":"d157f9ffe2","0_6":"ff7951292c","0_7":"6c352678cf","0_8":"0d6b0d2213","0_9":"6fe3b77665","1_-1":"99663da661","1_-13":"eec7ced897","1_-15":"8960478c6d","1_-16":"efc23fa98e","1_-17":"1546bc25a2","1_-18":"5cf5634a53","1_-19":"2b1c607412","1_-2":"24b4053c89","1_-20":"48129932bc","1_-21":"323ebcf635","1_-22":"d4502ad6a0","1_-23":"3d07453afa","1_-24":"040fd04857","1_-25":"fd8b4a0338","1_-26":"ed3018209c","1_-3":"dd626cb395","1_-4":"58faaab812","1_-5":"5fd4d45a13","1_-9":"4e393e616c","1_0":"dd492692c8","1_1":"a80e6a8376","1_10":"620fb49b3a","1_11":"d3c6527e95","1_13":"156542a878","1_15":"9cb93e2acf","1_26":"772bab6237","1_27":"2ce62387e0","1_4":"9b8cf42e47","1_5":"d124d5b608","1_6":"09abcc46eb","1_7":"ffac7cd054","1_8":"a1c3dbc2e9","1_9":"fe5780fc0b","2_-1":"1f9bc556b6","2_-10":"711250d30d","2_-11":"1c81284583","2_-12":"fd7b918add","2_-13":"aac143a656","2_-14":"6f81fe08a2","2_-15":"cbb13f41b6","2_-16":"f4da76a9dd","2_-17":"b5f9e18f5e","2_-18":"7c62cd41ae","2_-19":"ed924beb59","2_-2":"9394d01649","2_-20":"83b9019cc1","2_-21":"1ed6fba5da","2_-22":"3f21364089","2_-24":"eef3497988","2_-3":"7ee04563cf","2_-4":"a1d7d98112","2_-5":"3095925277","2_-6":"2a646e682a","2_-7":"bc5c44fd76","2_-8":"5955daaed8","2_-9":"afb2f8e414","2_0":"d0a5fad968","2_1":"2ab71f9962","2_10":"40734d223e","2_11":"f65073f7e5","2_14":"f2180d74b0","2_15":"931898f16c","2_2":"ef8b0dc798","2_26":"cd8c68f2ee","2_27":"c72af4c8a2","2_3":"94076c5989","2_4":"de13cd9bf4","2_5":"1a24fcd25f","2_6":"1477b63a10","2_7":"de72986af7","2_8":"5a987686a1","2_9":"f5b15d39fe","3_-1":"8d34d723bc","3_-10":"6a63a39c45","3_-11":"0de70c74cc","3_-12":"036c332202","3_-13":"dd3a002c44","3_-14":"e5c618dcb1","3_-15":"1ee3db62bc","3_-16":"0c605d0edc","3_-17":"b879560acf","3_-2":"8b41b56d06","3_-3":"8c94ecd37b","3_-4":"d9385f4787","3_-6":"4e07869848","3_-7":"2b1c6787fd","3_-8":"28cc6d695b","3_-9":"f4a0f1c098","3_0":"9be17f8456","3_1":"33d3487af1","3_10":"968f8d8570","3_12":"b6dbb3b836","3_15":"e1ad7b7872","3_17":"ea3c202e90","3_2":"71e2316c1e","3_27":"6b3fe1c277","3_28":"d03ada417e","3_3":"d722a697ad","3_33":"c1c1817f70","3_4":"49e8f56133","3_5":"1e1c7460ac","3_6":"84dde1e29a","3_7":"55498b5e44","3_8":"48ffb8b38d","3_9":"502d3f2d93","4_-1":"b6c634fe1c","4_-10":"c89fd52308","4_-11":"0bbe82ca9c","4_-12":"17711df7f4","4_-13":"04befa485f","4_-14":"5a9bf045ce","4_-15":"7464c9bf6f","4_-16":"387169f21a","4_-2":"75b3ea2fd5","4_-3":"8ef84e25cb","4_-4":"b7c8f838f8","4_-7":"d14826fc35","4_-8":"edaaaa0d54","4_-9":"dfd253f6d6","4_0":"42ab2ec73e","4_1":"fde0883825","4_10":"571a6acc19","4_18":"6f804fe02d","4_19":"dbbe0c0e60","4_2":"a1f75ba50d","4_22":"a6204ab55a","4_27":"ab8496a643","4_28":"0f3e06e67e","4_29":"e8e3110499","4_3":"02b05f409d","4_4":"6bff7f696a","4_5":"c55ca60676","4_6":"7c76fdef7f","4_7":"1305288a89","4_8":"0eafaa4acb","4_9":"54d2dfeece","5_-1":"6f0bc216ce","5_-11":"21d89a5f67","5_-12":"076ad72232","5_-13":"8ec6672691","5_-14":"ea5bc5dc1e","5_-2":"94b6a00b16","5_-3":"84590e19d1","5_-5":"e4ff1824ee","5_-6":"b4ee34b423","5_-7":"d48feecc07","5_-8":"f61e1d923e","5_-9":"ff503bb231","5_0":"8bf81337d5","5_1":"6fd59c57a3","5_12":"02388c3b05","5_14":"6ea3420fad","5_2":"d62a8f1289","5_20":"fe4eff2b58","5_25":"f730b60007","5_26":"23ccfc7eb0","5_3":"4299f12297","5_4":"1076dca74d","5_5":"77a5313695","6_1":"d4beccf38d","6_13":"c3321a1f24","6_14":"4d5b01312c","6_16":"bea27b0200","6_17":"05014f0429","6_26":"c95ad4da83","8_30":"5558c64ed0","8_31":"66721bcc27","8_32":"fdf5671590","9_31":"58931d0c40","9_32":"3408a5fc72"}
const archivoFoto=(id,tipo)=>'edificios/'+id+'.'+tipo+'?v='+versionesFoto[id]
const cargados=new Map(),pedidos=new Map()
const materiales=['concretoFoto','ladrilloFoto','solid','glass','steel']
// En la Zona Rosa hay sectores de más de 6 MB sin comprimir. El compilador escribe
// primero los predios (sólo matrices numéricas) y luego los avisos y el atlas.
// Dar oportunidad de dibujar entre grupos, sin publicar sectores incompletos.
const ceder=()=>globalThis.scheduler?.yield?.()??new Promise(r=>setTimeout(r,0))
// Cada predio guarda sus caras en columnas de enteros. Como filas de JavaScript una sola cuadra pasaba de 10 MB, y se
// quedan en memoria mientras se juega: en la Autopista eran 180 MB. Mismo orden que las columnas del archivo: 8 datos de toda cara, 7 más de las
// oblicuas (tipo 6 y 7) y 3 de las que traen normal (tipo 7).
export function compactar(e){
 let columnas=e.columnas
 if(!columnas){
  if(!Array.isArray(e.caras))return e
  columnas=Array.from({length:18},()=>[])
  for(const q of e.caras){
   for(let j=0;j<8;j++)columnas[j].push(q[j])
   if(q[0]>=6)for(let j=8;j<15;j++)columnas[j].push(q[j])
   if(q[0]===7)for(let j=15;j<18;j++)columnas[j].push(q[j])
  }
 }
 if(!columnas.every(c=>c.every(Number.isInteger)))return e
 e.columnas=columnas.map(c=>c.every(v=>v>=-32768&&v<=32767)?Int16Array.from(c):Int32Array.from(c))
 delete e.caras
 return e
}
export async function leerCatalogo(texto,turno=ceder){
 // Si cambia el formato, un cliente de la versión anterior ignora el sector
 // nuevo y conserva el catastro. El lector actual acepta ambos formatos.
 const inicio='{"edificios":{',compacto='{"fachadas":{',paso=96*1024
 if(texto.startsWith(compacto))texto=inicio+texto.slice(compacto.length)
 if(texto.length<2*paso||!texto.startsWith(inicio)){
  const datos=JSON.parse(texto)
  for(const id in datos.edificios)compactar(datos.edificios[id])
  return datos
 }
 const fin=texto.lastIndexOf('},"avisos":')
 if(fin<0)return JSON.parse(texto)
 const datos=JSON.parse(inicio+texto.slice(fin))
 let desde=inicio.length
 while(desde<fin){
  // Cortar antes del límite. Si un solo predio ya lo supera, leerlo solo.
  let hasta=fin
  if(fin-desde>paso){
   const previo=texto.lastIndexOf('},"',desde+paso-1)
   const i=previo>=desde?previo:texto.indexOf('},"',desde+paso)
   if(i>=desde&&i<fin)hasta=i+1
  }
  const grupo=JSON.parse('{'+texto.slice(desde,hasta)+'}')
  // Un predio grande tarda un par de milisegundos: no juntar varios en el mismo cuadro.
  let empezo=performance.now()
  for(const id of Object.keys(grupo)){
   if(performance.now()-empezo>2){await turno();empezo=performance.now()}
   datos.edificios[id]=compactar(grupo[id])
  }
  desde=hasta+1
  if(desde<fin)await turno()
 }
 return datos
}
// 5 s, 15 s, 45 s y de ahí en adelante cada minuto.
export const espera=n=>Math.min(60000,5000*3**n)
async function traer(id){
 const r=await fetch(archivoFoto(id,'bin'),{priority:'low',...conPlazo(10000)})
 if(!r.ok)throw Error('Edificios '+id+' '+r.status)
 const flujo=r.body.pipeThrough(new DecompressionStream('gzip'))
 const datos=await leerCatalogo(await new Response(flujo).text())
 if(!datos.edificios||!Array.isArray(datos.avisos))throw Error('Catálogo inválido '+id)
 cargados.set(id,datos)
 return true
}
// Mantener un máximo de dos respuestas de modelos en descompresión o
// descarga. Los cuatro cupos de cartografía siguen siendo independientes.
const cola=[]
let enCurso=0
function siguiente(){
 if(enCurso>=2||!cola.length)return
 // En celular, de cerca a lejos según dónde va el jugador ahora. Sin esa distancia, por orden de llegada.
 let k=0,menor=Infinity
 for(let i=0;i<cola.length;i++){const d=cola[i].lejos?.()??0;if(d<menor){menor=d;k=i}}
 const [{id,listo}]=cola.splice(k,1)
 enCurso++
 traer(id).catch(e=>{
  console.warn('Se conserva el catastro de '+id,e);return false
 }).then(ok=>{
  pedidos.delete(id);enCurso--;listo(ok);siguiente()
 })
}
// Una cuadra que ya no está cerca ni guardada (ciudad.js, sólo en celular).
export const olvidarFotos=id=>cargados.delete(id)
export function prepararFotos(id,lejos){
 if(!celdasFoto.has(id))return false
 if(cargados.has(id))return true
 let p=pedidos.get(id)
 if(!p){
  p=new Promise(listo=>cola.push({id,listo,lejos:typeof lejos==='function'?lejos:null}))
  pedidos.set(id,p)
  siguiente()
 }
 return p
}
// Copiar un sector sin perder los símbolos con que cada calle guarda sus predios.
const copiar=d=>Object.assign(d.slice(),d)
// Separa los predios con modelo propio de los que dibuja el resto del juego.
// Las dos hileras de casas de Multicentro (multicentro.js): desde la 127 quedaban como un solo galpón.
// Tres casas de Bosque del Marqués (bosqueMarques.js): tras los árboles, el modelo tomó la portería por una de ellas.
// Cuatro casas de Sierras del Moral (sierrasMoral.js): el modelo salía encima del propio.
// En Bosques de la Cañada (bosquesCanada.js): el Rincón salía sin escalones; el club, con once pisos; y el primer bloque, distinto a los otros trece.
export const rehechos=new Set([1152021398,174798177,2219132418,2219132422,2219132423,2219120132,2219120144,2219124232,2219124238,2219124259,2219124230,2219128332])
export function separarFotos(id,d){
 const datos=cargados.get(id)
 if(!datos)return null
 const propio=p=>datos.edificios[p[0]]&&!aMano.has(p[0])&&!rehechos.has(p[0]),predios=d[1].filter(propio)
 if(!predios.length)return null
 const sinAvisos=copiar(d)
 sinAvisos[6]=(d[6]||[]).filter(([x,z])=>!datos.avisos.some(([a,b])=>Math.abs(a-x)<.06&&Math.abs(b-z)<.06))
 return {id,datos,predios,sinAvisos,
  quitar(d){const s=copiar(d);s[1]=d[1].filter(p=>!propio(p));return s},
  // Todas las huellas, para los andenes y jardines.
  suelo(d){const s=copiar(d);s[1]=[...d[1],...predios];return s},
  // Un lote de dibujo que ignora la fachada anterior de estos predios (con
  // sus aleros y toldos) y conserva lo que la calle pone en el espacio público.
  fueraDe(b){
   const cajas=predios.map(p=>{
    let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
    for(const [x,z] of p[3]){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}
    return {r:p[3],x0:x0-ALERO,x1:x1+ALERO,z0:z0-ALERO,z1:z1+ALERO}
   })
   const filtro=Object.create(b)
   function oculto(x,z){
    for(const c of cajas)if(x>c.x0&&x<c.x1&&z>c.z0&&z<c.z1&&junto(c.r,x,z))return true
    return false
   }
   // Batch.box registra el apoyo antes de emitir las caras. Evitar apoyos
   // invisibles en los balcones y muros que acabamos de reemplazar.
   if(b.apoyoSalto)filtro.apoyoSalto=(m,x,y,z,w,h,d,a)=>{
    if(!oculto(x,z))b.apoyoSalto(m,x,y,z,w,h,d,a)
   }
   filtro.face=function(m,pts,color,uv,normales){
    let x=0,y=-Infinity,z=0
    for(const p of pts){x+=p[0];y=Math.max(y,p[1]);z+=p[2]}
    x/=pts.length;z/=pts.length
    if(y>.45&&oculto(x,z))return
    return b.face(m,pts,color,uv,normales)
   }
   return filtro
  }}
}
const ALERO=1.4
function junto(r,x,z){
 let dentro=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [ax,az]=r[j],[bx,bz]=r[i],dx=bx-ax,dz=bz-az
  const t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)))
  const u=x-ax-t*dx,v=z-az-t*dz
  if(u*u+v*v<ALERO*ALERO)return true
  if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)dentro=!dentro
 }
 return dentro
}
// Decodificar fuera del hilo principal: con un <img>, el navegador volvía a
// decodificar la lámina entera al subirla y detenía el cuadro hasta 35 ms.
async function descargarAtlas(id){
 const r=await fetch(archivoFoto(id,'webp'),{priority:'low',...conPlazo(20000)})
 if(!r.ok)throw Error('Letreros '+id+' '+r.status)
 const blob=await r.blob()
 // El WebP con transparencia guarda el tamaño en el encabezado VP8X.
 // Pedir el mip reducido al decodificador, sin lienzos ni lecturas de píxeles.
 const h=new Uint8Array(await blob.slice(0,30).arrayBuffer())
 let reducido,cercano
 if(h.length===30&&String.fromCharCode(...h.subarray(12,16))==='VP8X'){
  const ancho=1+h[24]+256*h[25]+65536*h[26],alto=1+h[27]+256*h[28]+65536*h[29]
  const hasta=lado=>{const k=lado/Math.max(ancho,alto);return k<1?{resizeWidth:Math.max(1,Math.round(ancho*k)),resizeHeight:Math.max(1,Math.round(alto*k)),resizeQuality:'high'}:undefined}
  reducido=hasta(512)
  // En celular ni de cerca pasan de 1024: enteros son 20 MB por cuadra y hay cuatro a la vez.
  if(telefono)cercano=hasta(1024)
 }
 return {blob,reducido,cercano}
}
async function decodificar(blob,tamano){
 try{return await createImageBitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none',...tamano})}
 catch{
  const local=URL.createObjectURL(blob)
  try{return await abrirImagen(local)}finally{URL.revokeObjectURL(local)}
 }
}
async function abrirImagen(url){
 const imagen=new Image()
 imagen.decoding='async';imagen.src=url
 await imagen.decode()
 return imagen
}
// Al recuperar el contexto hay que volver a pedir las láminas ya soltadas.
globalThis.document?.getElementById?.('game')?.addEventListener('webglcontextrestored',()=>{
 for(const k in mats)mats[k]?.userData?.repintarFoto?.()
})
// Volando alto no se lee ningún aviso: basta la lámina reducida. Subir una completa de 2048 px detenía el
// cuadro unos 40 ms y ocupa 20 MB con sus mipmaps. Al bajar se piden las de las cuadras cercanas.
let desdeArriba=false
export function verDesdeArriba(si){
 if(si===desdeArriba)return
 desdeArriba=si
 for(const k in mats)if(k.startsWith('letreros_')&&mats[k].userData.cercanosFoto)mats[k].userData.actualizarFoto()
}
// El nivel medio y el cercano comparten una descarga y un material por sector.
// Mantener el dibujo anterior hasta tener lista la nueva resolución.
function letreros({id},g,avisar,cerca){
 const clave='letreros_'+id
 if(g.userData.liberarLetrerosFoto)return clave
 let m=mats[clave]
 if(!m){
  const t=new T.Texture()
  t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.flipY=false
  m=addMat(clave,null,{map:t,alphaTest:.45})
  const estado=m.userData
  estado.usuariosFoto=estado.cercanosFoto=0
  let generacion=0,archivo,reducida,fallas=0
  function soltar(){
   t.onUpdate=null
   t.image?.close?.()
  }
  async function pintar(){
   const turno=++generacion
   try{
    const atlas=typeof createImageBitmap==='function'?await (archivo??=descargarAtlas(id)):null
    if(turno!==generacion||mats[clave]!==m)return
    const deCerca=estado.cercanosFoto&&!desdeArriba,tamano=deCerca?atlas?.cercano:atlas?.reducido,chica=telefono?!deCerca:!!tamano
    if(t.image&&reducida===chica)return
    const imagen=atlas?await decodificar(atlas.blob,tamano):await abrirImagen(archivoFoto(id,'webp'))
    if(mats[clave]!==m||turno!==generacion){imagen.close?.();return}
    // Three necesita almacenamiento nuevo al cambiar las dimensiones.
    if(t.image){t.onUpdate?.();t.dispose()}
    reducida=chica
    t.image=imagen;t.needsUpdate=true
    t.onUpdate=soltar
    fallas=0
    avisar?.(t)
   }catch(e){
    if(mats[clave]===m&&turno===generacion){
     archivo=null;console.warn('Sin letreros en '+id,e)
     // En celular la señal va y viene: volver a intentar mientras la cuadra siga ahí.
     if(telefono)setTimeout(()=>{if(mats[clave]===m&&turno===generacion)pintar()},espera(fallas++))
    }
   }
  }
  estado.actualizarFoto=pintar
  estado.repintarFoto=()=>{
   t.onUpdate?.()
   t.image=null;t.version=0
   pintar()
  }
 }
 const estado=m.userData
 estado.usuariosFoto++
 if(cerca)estado.cercanosFoto++
 if(estado.usuariosFoto===1||cerca&&estado.cercanosFoto===1)estado.actualizarFoto()
 g.userData.liberarLetrerosFoto=()=>{
  delete g.userData.liberarLetrerosFoto
  if(cerca)estado.cercanosFoto--
  if(--estado.usuariosFoto){
   if(cerca&&!estado.cercanosFoto)estado.actualizarFoto()
   return
  }
  delete mats[clave]
  m.map.onUpdate?.();m.map.image=null
  m.map.dispose();m.dispose()
 }
 return clave
}
// Tres de cada cuatro modelos traen dos caras de distinto color en el mismo plano (un
// panel sobre su viga, un enchape sobre el muro). Ninguna precisión de profundidad
// las ordena: cada cuadro gana una distinta. La más pequeña, que es el detalle,
// queda un centímetro por delante de la que pisa. Se calcula una vez por predio.
export function* separarCaras(predio){
 if(predio.capas)return predio.capas
 const {caras,columnas}=predio,total=columnas?columnas[0].length:caras.length
 const v=columnas?(i,j)=>columnas[j][i]:(i,j)=>caras[i][j]
 const capas=new Uint8Array(total),planos=new Map()
 for(let i=0;i<total;i++){
  if(i&&i%96===0)yield
  const k=v(i,0)
  if(k>=6)continue
  const m=v(i,1),c=v(i,2),a0=v(i,3),a1=v(i,4),b0=v(i,5),b1=v(i,6),s=k&1?1:-1
  const q=[Math.min(a0,a1),Math.max(a0,a1),Math.min(b0,b1),Math.max(b0,b1),m,c]
  const pisa=p=>(p[4]!==m||p[5]!==c)&&Math.min(p[1],q[1])-Math.max(p[0],q[0])>2&&Math.min(p[3],q[3])-Math.max(p[2],q[2])>2
  let capa=0,clave,plano
  // Avanzar hasta un plano libre: el siguiente también puede estar ocupado.
  while((plano=planos.get(clave=k+6*(v(i,7)+s*capa)))?.some(pisa)&&capa<9)capa++
  capas[i]=capa
  plano?plano.push(q):planos.set(clave,[q])
 }
 return predio.capas=capas
}
// n: 0 lejos, 1 media distancia, 2 cerca. Las caras vienen de mayor a menor.
export function* dibujarFoto(b,sector,id,n,avisar,loteBase=b){
 const {o,d,f,cortes,caras,columnas,logos}=sector.datos.edificios[id]
 const capas=yield* separarCaras(sector.datos.edificios[id])
 // Lejos, el vidrio pegado al muro parpadea: separarlo según la distancia.
 const aire=n===2?0:n===1?4:14
 // Batch copia los vértices al emitir la cara. Reutilizar las esquinas
 // dentro de un predio evita crear cuatro vectores por cada panel.
 const puntos=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]]
 const reverso=[puntos[0],puntos[3],puntos[2],puntos[1]]
 function punto(i,x,y,z){
  const p=puntos[i]
  p[0]=o[0]+(d[0]*x+f[0]*z)*.01
  p[1]=.16+y*.01
  p[2]=o[1]+(d[1]*x+f[1]*z)*.01
 }
 // Orientar hacia la normal del edificio; sin normal, dibujar los dos lados.
 function poner(m,nx,ny,nz,c,uv){
  let p=puntos
  const [A,B,C]=p,ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2]
  const X=d[0]*nx+f[0]*nz,Z=d[1]*nx+f[1]*nz
  if((uy*vz-uz*vy)*X+(uz*vx-ux*vz)*ny+(ux*vy-uy*vx)*Z<0){
   p=reverso
   if(uv)uv=[uv[0],uv[1],uv[6],uv[7],uv[4],uv[5],uv[2],uv[3]]
  }
  b.face(m,p,c,uv)
 }
 // El paquete de Sites ordena por columnas para gzip. Leer sólo el nivel
 // visible sin crear una matriz por cara al recibir el sector.
 const total=n===2?(columnas?columnas[0].length:caras.length):cortes[n]
 const fila=columnas?new Array(18):null
 let oblicua=0,normal=0
 // La sonda usa el nivel lejano del predio. Registrar los tramos finos por
 // material mientras están contiguos conserva intactos el dibujo principal y las sombras.
 let comienzos
 for(let i=0;i<total;i++){
  if(i===cortes[0]&&loteBase.split===false&&loteBase.chunks)
   comienzos=materiales.map(m=>loteBase.chunks[m]?.i.length??0)
  // Los predios más grandes tienen varios miles de caras. Ceder al
  // planificador incluso dentro de un solo edificio.
  if(i&&i%96===0)yield
  const q=fila||caras[i]
  if(columnas){
   for(let j=0;j<8;j++)q[j]=columnas[j][i]
   if(q[0]>=6){
    for(let j=8;j<15;j++)q[j]=columnas[j][oblicua]
    oblicua++
    if(q[0]===7){
     for(let j=15;j<18;j++)q[j]=columnas[j][normal]
     normal++
    }
   }
  }
  const k=q[0],m=materiales[q[1]],c=q[2]
  let w,h
  if(k<6){
   const s=k&1?1:-1,a0=q[3],a1=q[4],b0=q[5],b1=q[6],e=q[7]+s*(capas[i]+(m==='glass'?aire:0))
   w=a1-a0;h=b1-b0
   if(k<2){
    punto(0,e,a0,b0);punto(1,e,a1,b0);punto(2,e,a1,b1);punto(3,e,a0,b1)
   }else if(k<4){
    punto(0,a0,e,b0);punto(1,a1,e,b0);punto(2,a1,e,b1);punto(3,a0,e,b1)
   }else{
    punto(0,a0,b0,e);punto(1,a1,b0,e);punto(2,a1,b1,e);punto(3,a0,b1,e)
   }
   const uv=m==='concretoFoto'||m==='ladrilloFoto'?(w*=.01/3,h*=.01/3,k<2?[0,0,0,w,h,w,h,0]:[0,0,w,0,w,h,0,h]):undefined
   poner(m,k<2?s:0,k>1&&k<4?s:0,k>3?s:0,c,uv)
  }else{
   for(let v=0,j=3;v<4;v++,j+=3)punto(v,q[j],q[j+1],q[j+2])
   if(k===7)poner(m,q[15],q[16],q[17],c)
   else{b.face(m,puntos,c);b.face(m,reverso,c)}
  }
 }
 if(comienzos)for(let j=0;j<materiales.length;j++){
  const lote=loteBase.chunks[materiales[j]],inicio=comienzos[j]
  if(!lote||inicio===lote.i.length)continue
  const rangos=lote.detallesFoto??=[]
  if(rangos.at(-1)===inicio)rangos[rangos.length-1]=lote.i.length
  else rangos.push(inicio,lote.i.length)
 }
 if(!n||!logos.length||!sector.datos.atlas||typeof Image==='undefined')return
 const m=letreros(sector,b.g,avisar,n===2)
 for(const q of logos){
  if(q[0]===8){
   const [,x0,z0,x1,z1,y0,y1,u0,u1]=q,v0=1-q[9],v1=1-q[10]
   punto(0,x0,y0,z0);punto(1,x0,y1,z0);punto(2,x1,y1,z1);punto(3,x1,y0,z1)
   poner(m,z1-z0,0,x0-x1,0xffffff,[u0,v0,u0,v1,u1,v1,u1,v0])
   continue
  }
  const [k,a0,a1,y0,y1,e,u0,u1]=q,v0=1-q[8],v1=1-q[9]
  const s=k&1?1:-1,uv=[u0,v0,u0,v1,u1,v1,u1,v0]
  // Mantener la separación con el vidrio, desplazado 4 cm en el nivel medio.
  const plano=e+s*aire
  if(k<2){
   punto(0,plano,y0,a0);punto(1,plano,y1,a0);punto(2,plano,y1,a1);punto(3,plano,y0,a1)
  }else{
   punto(0,a0,y0,plano);punto(1,a0,y1,plano);punto(2,a1,y1,plano);punto(3,a1,y0,plano)
  }
  poner(m,k<2?s:0,0,k>3?s:0,0xffffff,uv)
 }
}
