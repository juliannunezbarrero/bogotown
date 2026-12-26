// Edificios modelados uno a uno a partir de fotos de la calle. Los genera
// source/edificios_foto/compilar.py: un archivo de caras y una lámina de
// letreros por sector, que se piden junto con la cartografía. Si no llegan,
// el sector conserva el edificio de catastro.
import {reemplazosSur} from './surVirrey.js' // floristerías del Virrey, hechas a mano encima de su modelo de fotos
import {telefono} from './telefono.js'
import {conPlazo} from './turnos.js'
import {T,mats,addMat,scene} from './render.js'
// Predios con modelo a mano encima del de fotos: las floristerías, la Gobernación (salitreA.js) y la Clínica Colombia
// (clinicaColombia.js), porque sus fotos sólo vieron dos caras,
// y la Reina Sofía (clinicasPrivadas.js) y Posgrados (salmonaPosgrados.js); y el Teatro Patria (teatrosCiudad.js).
const aMano=new Set([...reemplazosSur,2214843905,2212722177,2212722181,1247504717,2025506603,2216764936,1325069044])
export const celdasFoto=new Set("-10_-1 -10_-10 -10_-20 -10_-21 -10_-22 -10_-23 -10_-24 -10_-25 -10_-38 -10_-39 -10_-4 -10_-6 -10_-9 -10_0 -10_1 -10_22 -10_23 -11_-1 -11_-10 -11_-12 -11_-13 -11_-14 -11_-23 -11_-24 -11_-25 -11_-26 -11_-27 -11_-28 -11_-4 -11_-5 -11_-6 -11_-7 -11_-8 -11_-9 -11_0 -11_1 -11_3 -11_8 -12_-10 -12_-27 -12_-28 -12_-29 -12_-30 -12_-31 -12_-4 -12_-5 -12_-6 -12_-7 -12_-8 -12_21 -12_22 -12_3 -12_4 -12_5 -12_6 -13_-1 -13_-10 -13_-29 -13_-3 -13_-30 -13_-31 -13_-32 -13_-33 -13_-34 -13_-35 -13_-4 -13_-7 -13_-9 -13_10 -13_20 -13_3 -13_5 -13_6 -13_7 -13_8 -13_9 -14_-3 -14_-32 -14_-34 -14_-35 -14_-36 -14_-8 -14_-9 -14_1 -14_11 -14_12 -14_13 -14_14 -14_15 -14_16 -14_18 -14_20 -14_21 -15_-17 -15_-3 -15_-35 -15_-36 -15_-37 -15_-38 -15_-39 -15_-40 -15_-8 -15_-9 -15_0 -15_1 -15_16 -15_17 -15_18 -15_19 -15_21 -15_22 -15_24 -16_-3 -16_-39 -16_-40 -16_-41 -16_-7 -16_-8 -16_0 -16_1 -16_18 -16_19 -16_23 -16_24 -16_25 -16_26 -16_27 -17_-13 -17_-20 -17_-42 -17_-43 -17_-53 -17_-7 -17_18 -17_19 -17_26 -17_27 -17_28 -17_29 -18_-20 -18_-25 -18_-46 -18_-47 -18_-55 -18_-56 -18_17 -18_18 -18_19 -18_29 -18_5 -19_-48 -19_-49 -19_-50 -19_-52 -19_-53 -19_-56 -19_-57 -19_17 -19_18 -1_-1 -1_-10 -1_-11 -1_-12 -1_-18 -1_-19 -1_-20 -1_-21 -1_-22 -1_-27 -1_-28 -1_-29 -1_-3 -1_-30 -1_-31 -1_-4 -1_-8 -1_-9 -1_0 -1_1 -1_25 -1_26 -1_4 -1_7 -20_-52 -20_-53 -20_-54 -20_-55 -20_-58 -20_-59 -20_16 -20_17 -21_-54 -21_-56 -21_-57 -21_-58 -21_16 -22_15 -22_16 -23_-9 -23_14 -23_15 -23_16 -24_13 -24_14 -24_15 -25_13 -25_14 -25_15 -26_14 -27_12 -27_13 -28_11 -28_12 -28_13 -29_12 -2_-1 -2_-11 -2_-12 -2_-13 -2_-14 -2_-2 -2_-22 -2_-23 -2_-24 -2_-3 -2_-31 -2_-32 -2_-33 -2_-8 -2_-9 -2_1 -2_15 -2_24 -2_25 -2_28 -2_29 -30_11 -30_12 -31_11 -31_12 -32_11 -32_12 -33_11 -33_12 -34_11 -35_10 -35_11 -36_10 -36_11 -37_10 -37_11 -3_-1 -3_-11 -3_-12 -3_-13 -3_-18 -3_-2 -3_-21 -3_-23 -3_-24 -3_-25 -3_-26 -3_-3 -3_-33 -3_-34 -3_-8 -3_-9 -3_0 -3_1 -3_24 -3_27 -3_32 -4_-1 -4_-11 -4_-12 -4_-19 -4_-2 -4_-25 -4_-26 -4_-27 -4_-28 -4_-3 -4_-32 -4_-33 -4_-34 -4_-35 -4_-4 -4_-5 -4_-6 -4_-8 -4_2 -4_24 -5_-11 -5_-13 -5_-14 -5_-2 -5_-28 -5_-29 -5_-30 -5_-33 -5_-35 -5_-36 -5_-4 -5_-5 -5_-6 -5_-7 -5_-8 -5_-9 -5_13 -5_24 -6_-10 -6_-11 -6_-12 -6_-15 -6_-16 -6_-2 -6_-30 -6_-31 -6_-32 -6_-36 -6_-37 -6_-4 -6_-5 -6_-6 -6_-7 -6_-8 -6_-9 -6_14 -6_24 -7_-1 -7_-10 -7_-11 -7_-12 -7_-13 -7_-14 -7_-15 -7_-2 -7_-32 -7_-33 -7_-34 -7_-37 -7_-38 -7_-4 -7_-5 -7_-7 -7_12 -7_17 -7_23 -7_24 -7_26 -8_-1 -8_-10 -8_-13 -8_-14 -8_-15 -8_-16 -8_-17 -8_-18 -8_-2 -8_-3 -8_-34 -8_-35 -8_-36 -8_-37 -8_-38 -8_-39 -8_-40 -8_-6 -8_-7 -8_12 -8_23 -8_24 -8_26 -9_-1 -9_-10 -9_-17 -9_-18 -9_-19 -9_-20 -9_-21 -9_-36 -9_-37 -9_-38 -9_-39 -9_-40 -9_-6 -9_-7 -9_-9 -9_22 0_-1 0_-10 0_-12 0_-13 0_-17 0_-18 0_-19 0_-2 0_-20 0_-25 0_-26 0_-27 0_-28 0_-29 0_-3 0_-4 0_-5 0_-6 0_-7 0_-8 0_-9 0_1 0_13 0_2 0_25 0_26 0_27 0_3 0_4 0_5 0_6 0_7 0_8 0_9 1_-1 1_-13 1_-15 1_-16 1_-17 1_-18 1_-19 1_-2 1_-20 1_-21 1_-22 1_-23 1_-24 1_-25 1_-26 1_-3 1_-4 1_-5 1_-9 1_0 1_1 1_10 1_11 1_13 1_15 1_26 1_27 1_4 1_5 1_6 1_7 1_8 1_9 2_-1 2_-10 2_-11 2_-12 2_-13 2_-14 2_-15 2_-16 2_-17 2_-18 2_-19 2_-2 2_-20 2_-21 2_-22 2_-24 2_-3 2_-4 2_-5 2_-6 2_-7 2_-8 2_-9 2_0 2_1 2_10 2_11 2_14 2_15 2_2 2_26 2_27 2_3 2_4 2_5 2_6 2_7 2_8 2_9 3_-1 3_-10 3_-11 3_-12 3_-13 3_-14 3_-15 3_-16 3_-17 3_-2 3_-3 3_-4 3_-6 3_-7 3_-8 3_-9 3_0 3_1 3_10 3_12 3_15 3_17 3_2 3_27 3_28 3_3 3_33 3_4 3_5 3_6 3_7 3_8 3_9 4_-1 4_-10 4_-11 4_-12 4_-13 4_-14 4_-15 4_-16 4_-2 4_-3 4_-4 4_-7 4_-8 4_-9 4_0 4_1 4_10 4_18 4_19 4_2 4_22 4_27 4_28 4_29 4_3 4_4 4_5 4_6 4_7 4_8 4_9 5_-1 5_-11 5_-12 5_-13 5_-14 5_-2 5_-3 5_-5 5_-6 5_-7 5_-8 5_-9 5_0 5_1 5_12 5_14 5_2 5_20 5_25 5_26 5_3 5_4 5_5 6_1 6_13 6_14 6_16 6_17 6_26 8_30 8_31 8_32 9_31 9_32".split(' '))

// Un mismo sello para el modelo y su lámina evita mezclar coordenadas y avisos.
const versionesFoto={"-10_-1":"f6332165e2","-10_-10":"e938e57e02","-10_-20":"2d6abf9218","-10_-21":"e13f59e06b","-10_-22":"1c866f0d02","-10_-23":"d92264549f","-10_-24":"1a73deb341","-10_-25":"22f0634d14","-10_-38":"ee699881b1","-10_-39":"03677755ee","-10_-4":"9a60b701f8","-10_-6":"889fed8d6c","-10_-9":"6ad98e5881","-10_0":"b724562bb0","-10_1":"ccdccc9d9c","-10_22":"2851270fd5","-10_23":"0d8015c142","-11_-1":"9a9818fbb9","-11_-10":"290b7045be","-11_-12":"8f4d4989d3","-11_-13":"ff02e05be4","-11_-14":"41aa7ca1e7","-11_-23":"259bc285fe","-11_-24":"e864c45e9e","-11_-25":"afb1b953ee","-11_-26":"70068fe1d0","-11_-27":"89f9e14c27","-11_-28":"3701d2e04f","-11_-4":"90c74dc903","-11_-5":"9a29650d62","-11_-6":"552a10c887","-11_-7":"214fc219ef","-11_-8":"5864e7d5cf","-11_-9":"6426d1f78d","-11_0":"98e223ea71","-11_1":"1b45d756f6","-11_3":"10a6ad3a3c","-11_8":"78905ff1f9","-12_-10":"3d56e30fe9","-12_-27":"96d3e68f7d","-12_-28":"fce7131187","-12_-29":"d5e1acc931","-12_-30":"109ca7bcca","-12_-31":"30efd4053e","-12_-4":"30e85017d7","-12_-5":"e9ef97900e","-12_-6":"f25d5a3215","-12_-7":"cd7a1557fd","-12_-8":"0844822dbb","-12_21":"fb593bc7fa","-12_22":"4a6ed45db3","-12_3":"4664912dd8","-12_4":"6244218e16","-12_5":"0fdbf831d8","-12_6":"3311b75672","-13_-1":"7c4c27762f","-13_-10":"b0ade1be26","-13_-29":"9b82fbe2bf","-13_-3":"caacc8efce","-13_-30":"7fef2222c0","-13_-31":"df61688be8","-13_-32":"19ad55aaa8","-13_-33":"a7200049ac","-13_-34":"4c6fa4c01a","-13_-35":"b549510f74","-13_-4":"16e8d6fada","-13_-7":"21f0d50586","-13_-9":"326caee90a","-13_10":"4f2e0a4683","-13_20":"4d6d21cd80","-13_3":"1ef30875a8","-13_5":"6258b73a5a","-13_6":"839fae6907","-13_7":"112dd952f6","-13_8":"c5bd146eaf","-13_9":"285185dc5f","-14_-3":"ce9a4caba6","-14_-32":"6593c3bbce","-14_-34":"ba414b4ecb","-14_-35":"5d63df0460","-14_-36":"7073b5f0a2","-14_-8":"f611b4e8f9","-14_-9":"eb9a4ab193","-14_1":"781ee890d9","-14_11":"53a70b11a6","-14_12":"4127671343","-14_13":"85c087d096","-14_14":"5fe00ef3af","-14_15":"362ad7705d","-14_16":"8f4cf00ca6","-14_18":"3d12b24db6","-14_20":"37d49c80e6","-14_21":"09c9eade0c","-15_-17":"13ed42549f","-15_-3":"37d748ed13","-15_-35":"c587f80c67","-15_-36":"d86346fac3","-15_-37":"77cb6745c8","-15_-38":"d12491e20c","-15_-39":"bffa97554d","-15_-40":"425fc81d33","-15_-8":"91fce5e772","-15_-9":"24a6f9d7d5","-15_0":"42324a89c1","-15_1":"a95f5893c1","-15_16":"a29c958a8c","-15_17":"22df6aa37b","-15_18":"4811eb443d","-15_19":"75a9b64b9f","-15_21":"eb011748bb","-15_22":"b84627a1b4","-15_24":"ab86f2655b","-16_-3":"8bb0ca9a01","-16_-39":"991005d4fa","-16_-40":"b3eb2296e3","-16_-41":"22f5173d50","-16_-7":"3eb2be6092","-16_-8":"9b28da80ae","-16_0":"3c1dc9040f","-16_1":"86ceed8319","-16_18":"954ef05ae6","-16_19":"2d3829adf6","-16_23":"8d0a452d14","-16_24":"5b4f410e66","-16_25":"90c147ee4e","-16_26":"46662fd4b0","-16_27":"786d0e47c1","-17_-13":"321f12c437","-17_-20":"992746165c","-17_-42":"d2dc3c890c","-17_-43":"7ae2139069","-17_-53":"316fea03cb","-17_-7":"74a3f93e86","-17_18":"f9ea37da3d","-17_19":"d7d98293fd","-17_26":"35e3b4f70f","-17_27":"b31191c506","-17_28":"97d83e331e","-17_29":"2fbc89d645","-18_-20":"fd0f9f6300","-18_-25":"8430f679a5","-18_-46":"4f84b4c951","-18_-47":"082c93f812","-18_-55":"a94d3d9eff","-18_-56":"11d320eea6","-18_17":"71499e051e","-18_18":"6ca5be1340","-18_19":"020e16d676","-18_29":"13f0478556","-18_5":"8d458c4f50","-19_-48":"f41e576a98","-19_-49":"3b8dcd4b38","-19_-50":"390380f4c2","-19_-52":"5a42950c38","-19_-53":"65f0482719","-19_-56":"6d64d9cbec","-19_-57":"16ae74fab2","-19_17":"52c5a8967b","-19_18":"b70e99a7df","-1_-1":"6533bad718","-1_-10":"1ddb87b27f","-1_-11":"a476b58167","-1_-12":"2d1e97acf0","-1_-18":"74d5a6c043","-1_-19":"2f7e157d2a","-1_-20":"2f0dff0341","-1_-21":"6a48c51183","-1_-22":"64b4db1af3","-1_-27":"d83f836f72","-1_-28":"fa58740936","-1_-29":"bd22613105","-1_-3":"705e825524","-1_-30":"1250d80bdf","-1_-31":"206ec42a92","-1_-4":"c3cc45c70f","-1_-8":"d3c842384f","-1_-9":"f656d975c8","-1_0":"44a9e5a0e3","-1_1":"fb56546613","-1_25":"f59e5419ee","-1_26":"fefce8df2f","-1_4":"80439117ed","-1_7":"687f05a312","-20_-52":"f5045a4414","-20_-53":"42f42d8db0","-20_-54":"99ae665384","-20_-55":"5864841686","-20_-58":"a724c29d6f","-20_-59":"04a20bc8d1","-20_16":"35f5d5b396","-20_17":"88e0c8cba9","-21_-54":"f46a6394c0","-21_-56":"279ade73ca","-21_-57":"3bbf54b302","-21_-58":"8a5ebafc52","-21_16":"fc4cb7fdeb","-22_15":"a667b47c56","-22_16":"3ff0d8e9bb","-23_-9":"92fd896db9","-23_14":"1bd88773f3","-23_15":"beeffbf4b5","-23_16":"0cd253ddd3","-24_13":"7fa33363b5","-24_14":"3620d30b8b","-24_15":"7e45dc9cb1","-25_13":"df7a008603","-25_14":"6055a4a9c7","-25_15":"a415b5dc3b","-26_14":"5b12ee84ee","-27_12":"6e3cd098df","-27_13":"df8b645def","-28_11":"cd5ebb47f4","-28_12":"75418297bb","-28_13":"1320f71dc6","-29_12":"d8c107ab80","-2_-1":"e9eb0c9949","-2_-11":"4bc882a4be","-2_-12":"7f554165cf","-2_-13":"4a70ee3e37","-2_-14":"f3bad773d4","-2_-2":"84e3a1cb4b","-2_-22":"10b8d98123","-2_-23":"74339a4ffa","-2_-24":"28a79d23e1","-2_-3":"f9a4d863af","-2_-31":"a9b49ff1d5","-2_-32":"b8ed855a64","-2_-33":"33e7aee566","-2_-8":"87dcd49dfd","-2_-9":"858cfae2ff","-2_1":"6e3a349b7c","-2_15":"72032aab92","-2_24":"cfa5f5b95f","-2_25":"2b94e60b76","-2_28":"a04f63ff2d","-2_29":"5d62fb648c","-30_11":"5f84ac91db","-30_12":"66efca3b7b","-31_11":"96ef762506","-31_12":"6a5adccd10","-32_11":"76aa565342","-32_12":"86a5b0e89f","-33_11":"526f07f5df","-33_12":"d5a5b1b8f1","-34_11":"32a0432631","-35_10":"1d76224455","-35_11":"2bfae1d128","-36_10":"4ddd785732","-36_11":"dd9cfdeb00","-37_10":"0eccad6364","-37_11":"c4359ed796","-3_-1":"2a02484d09","-3_-11":"8181165a46","-3_-12":"e76f1ff337","-3_-13":"1d5ae999d1","-3_-18":"4f2a2376c5","-3_-2":"127de36f0a","-3_-21":"15a0da6d7d","-3_-23":"94b96ac91a","-3_-24":"e604a7cc63","-3_-25":"6a02c1f054","-3_-26":"16b44c461a","-3_-3":"fb242ae5f7","-3_-33":"c7802c0a46","-3_-34":"bfccba749b","-3_-8":"24ce4c8358","-3_-9":"dec22300cf","-3_0":"dc41bbad35","-3_1":"c3edc5c822","-3_24":"604a4100b2","-3_27":"0f0093d133","-3_32":"0d38679e0a","-4_-1":"978130fda6","-4_-11":"54d2de2eb1","-4_-12":"aea349c385","-4_-19":"45c38e39a0","-4_-2":"b0a6f822d7","-4_-25":"8322a808c0","-4_-26":"445806dca6","-4_-27":"52d58f25fa","-4_-28":"25c88859d5","-4_-3":"d0724713e4","-4_-32":"84300ca0d5","-4_-33":"8ff4df8e03","-4_-34":"f2ed5f9ad9","-4_-35":"703029bd88","-4_-4":"7eed553d07","-4_-5":"9bb63646a2","-4_-6":"beca7d6d3a","-4_-8":"02b1957cdf","-4_2":"db2d4bc07b","-4_24":"d6f83cc024","-5_-11":"867bc00a8f","-5_-13":"7284358e71","-5_-14":"8cea13930a","-5_-2":"3b7adcb2f5","-5_-28":"ddc8f584b3","-5_-29":"297ef9aa7e","-5_-30":"54b2461a6b","-5_-33":"ca1670add2","-5_-35":"81c4cb7750","-5_-36":"de2ce7d9cc","-5_-4":"05de42e59d","-5_-5":"9ede709251","-5_-6":"1d92617cc4","-5_-7":"0434bf7ba2","-5_-8":"4176d6016c","-5_-9":"df45f9a8c1","-5_13":"a0bf235db0","-5_24":"71c82c5a77","-6_-10":"e23c264406","-6_-11":"e9c8165319","-6_-12":"0729c366f0","-6_-15":"e4fcba8af0","-6_-16":"e73cbfb9d9","-6_-2":"bf78851642","-6_-30":"f4d3a1057e","-6_-31":"851253132f","-6_-32":"82f2304886","-6_-36":"731aa52a14","-6_-37":"266dd8a79a","-6_-4":"d8181b5778","-6_-5":"d8a889a781","-6_-6":"ee76d073ae","-6_-7":"babd65f0ad","-6_-8":"335583977b","-6_-9":"2c832796a5","-6_14":"f3643bf4d6","-6_24":"bd3b5d0894","-7_-1":"7667d2dfe1","-7_-10":"4b49c39eda","-7_-11":"efd8357077","-7_-12":"1f212276d3","-7_-13":"f466bbdd23","-7_-14":"7f40b73813","-7_-15":"80e1c770e4","-7_-2":"b52bd1087a","-7_-32":"0d5a258a63","-7_-33":"76fe1e0b75","-7_-34":"08d1dbd46a","-7_-37":"2feeb1497b","-7_-38":"1f22cb879f","-7_-4":"a682a0bcfd","-7_-5":"c354a0cf27","-7_-7":"208a228379","-7_12":"2bfe143469","-7_17":"80a6d87738","-7_23":"cd704aeee4","-7_24":"daa0a7724e","-7_26":"6ec5a975ba","-8_-1":"18e11b37b2","-8_-10":"901e1932d2","-8_-13":"d5349c9ef6","-8_-14":"b350771bc6","-8_-15":"3da5039161","-8_-16":"fe45681d82","-8_-17":"98f20acb88","-8_-18":"19038cf273","-8_-2":"e093f370c3","-8_-3":"3fd6cd5c64","-8_-34":"bec31d4017","-8_-35":"6b5c80127d","-8_-36":"40f33aaeb4","-8_-37":"bd028baf25","-8_-38":"3e294d5280","-8_-39":"66de7bdaa5","-8_-40":"479e577412","-8_-6":"a4dfe79fa3","-8_-7":"1810ed5c0e","-8_12":"b24c030b12","-8_23":"4ea67bc2dc","-8_24":"9a4a1b4956","-8_26":"4aa8231d6e","-9_-1":"eb63a88e5c","-9_-10":"ae4a124f55","-9_-17":"1e5726ce8e","-9_-18":"bb431063e8","-9_-19":"22df2766b3","-9_-20":"067e6d4048","-9_-21":"0db02a2b43","-9_-36":"7d78d887db","-9_-37":"9468aa5e7f","-9_-38":"9aaff0e9cb","-9_-39":"a0fa9b5ef5","-9_-40":"34e0c1d3d9","-9_-6":"db0f6d542f","-9_-7":"a113f26a5b","-9_-9":"e03b7b1b3c","-9_22":"3f6b234598","0_-1":"14e8e45157","0_-10":"170fd9d710","0_-12":"64bbbc3d29","0_-13":"0849b02127","0_-17":"87d2ed55d0","0_-18":"9e1005c650","0_-19":"72984ac257","0_-2":"8c79b084cb","0_-20":"9c3e9b2fa3","0_-25":"18f63c77df","0_-26":"6d3fbd2653","0_-27":"0ff79b3b95","0_-28":"a425b1b6fa","0_-29":"47f3c470ba","0_-3":"57fc27246b","0_-4":"d6a0b2d7bc","0_-5":"2f3c7a084f","0_-6":"3cc89720db","0_-7":"6aeb847905","0_-8":"a85e5d6560","0_-9":"a705329c0b","0_1":"b0a3dcca65","0_13":"4ef132012c","0_2":"ccf0f74d77","0_25":"11f63699ff","0_26":"8c2397bfe9","0_27":"0298e29654","0_3":"603b6cd3f0","0_4":"f03453ce75","0_5":"5c62a4ff55","0_6":"0fd3d9006a","0_7":"b0c09d2242","0_8":"fdb2056b0b","0_9":"ff31ffd862","1_-1":"5c62a49843","1_-13":"5b013b8287","1_-15":"1d2abd24af","1_-16":"db2739dbdd","1_-17":"a4b1f1a0a8","1_-18":"4e18e6b72e","1_-19":"9f1b63ba5c","1_-2":"c918d3bbb4","1_-20":"5676692fa6","1_-21":"4eab505927","1_-22":"d2d79d4563","1_-23":"87daadd4e5","1_-24":"6f90755d9b","1_-25":"18ec7606b0","1_-26":"db1731ed13","1_-3":"a5884c957c","1_-4":"f3ba586ce8","1_-5":"8cbd55cb97","1_-9":"8e29d5e799","1_0":"6cb29c5f98","1_1":"0a29ba682a","1_10":"3bf7d44947","1_11":"2a21312d64","1_13":"d96ee94fac","1_15":"4549d84c09","1_26":"90ea09d57c","1_27":"5d0de992b0","1_4":"e82a987a6a","1_5":"06adcce576","1_6":"853761690a","1_7":"ddfd57b682","1_8":"473da41e88","1_9":"9b53ef2334","2_-1":"fefd97027d","2_-10":"d05d5369eb","2_-11":"f9bb4c9ec8","2_-12":"6b1578253c","2_-13":"a521b5ad33","2_-14":"2b6703b12c","2_-15":"b485a77e7c","2_-16":"8823c1e07e","2_-17":"797ec09bb4","2_-18":"9269228667","2_-19":"cc2ba7063b","2_-2":"9e579b81d0","2_-20":"057ab9c3ee","2_-21":"b11357cde9","2_-22":"21d6f961e9","2_-24":"74fc10a3c2","2_-3":"4cee7d43e6","2_-4":"1b18147d64","2_-5":"02547c6962","2_-6":"44c024b098","2_-7":"9a7a82da32","2_-8":"c53d1f5ce2","2_-9":"c5c3052d8b","2_0":"4de62239d7","2_1":"d1ec37e13a","2_10":"05931514b2","2_11":"4e4e1c3009","2_14":"d87ee5e378","2_15":"6f2b08515e","2_2":"95f125a280","2_26":"93849a5b46","2_27":"0df972b6ca","2_3":"06194a1a92","2_4":"9e0dc2fc0d","2_5":"801c09a8b4","2_6":"92a26e570c","2_7":"8340a9f1d5","2_8":"ed52183bc8","2_9":"494621c122","3_-1":"a5e41a643f","3_-10":"d2be601138","3_-11":"932d86ec09","3_-12":"25c95810df","3_-13":"f7765056e3","3_-14":"606ae96468","3_-15":"4afe33c871","3_-16":"f444d9dc59","3_-17":"311a1f3d57","3_-2":"6727c00cf4","3_-3":"7f2fd0b3c5","3_-4":"41a54fdd75","3_-6":"b2ed31ab38","3_-7":"50c876c703","3_-8":"1210d625c9","3_-9":"4d53a210b4","3_0":"fdc07fec85","3_1":"2dca69b4fc","3_10":"f6f030154a","3_12":"c3cb435c55","3_15":"7a6919b711","3_17":"39097eb887","3_2":"12f3da3225","3_27":"7a29f2754c","3_28":"d63effa753","3_3":"259caf6250","3_33":"7aad095219","3_4":"27c74d6304","3_5":"da086b1014","3_6":"c5314f26d0","3_7":"1907a83663","3_8":"2ff2f3081b","3_9":"859059cff0","4_-1":"f3b5bc3e6d","4_-10":"62f8c2ee03","4_-11":"e713abd86c","4_-12":"d138b321ec","4_-13":"b131ef58ca","4_-14":"8bf37ad642","4_-15":"98404e5065","4_-16":"8a0997a8d2","4_-2":"5fb10daeb6","4_-3":"5a7d1400d5","4_-4":"7810b53f9d","4_-7":"c44e8ad60b","4_-8":"80c0180203","4_-9":"59c9b20d82","4_0":"a6c70124d9","4_1":"ad2d9d39bb","4_10":"06386d22eb","4_18":"4ed1f13bcf","4_19":"c81703e6ad","4_2":"51e90eebfc","4_22":"8ca5a9b095","4_27":"be3263f555","4_28":"631454fc66","4_29":"37b5338f24","4_3":"3807abcf30","4_4":"6342376aa7","4_5":"ae9784acb8","4_6":"83cc46d20a","4_7":"0abdd0a309","4_8":"dbe2528554","4_9":"6dbfa3d0e0","5_-1":"ab1dd840a7","5_-11":"a17e745da3","5_-12":"3455d70b28","5_-13":"88e5eea100","5_-14":"8605465848","5_-2":"b8d51dec2f","5_-3":"cc7190db3a","5_-5":"45dd459e9f","5_-6":"7a805d6b3d","5_-7":"6cdb0f272a","5_-8":"9769d937dc","5_-9":"d98e7e8d7d","5_0":"fde455b62d","5_1":"0e7d9de463","5_12":"68485b1ef7","5_14":"7e0dcff9da","5_2":"fda0b91f83","5_20":"ce92d55ee4","5_25":"1e125418db","5_26":"229251ff7b","5_3":"59010335b4","5_4":"52a6602b27","5_5":"6c435e48a0","6_1":"2aa07ecc63","6_13":"759eb82af3","6_14":"01dbbb48e5","6_16":"453ec89cea","6_17":"a253a17980","6_26":"939a26bc33","8_30":"1cec41d7cb","8_31":"6f78dd3d04","8_32":"038e33e26e","9_31":"767e86f310","9_32":"df4c8cce40"}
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
 // El tipo y el material de cada cara, y las medidas de los predios chicos, caben en un byte.
 const enteras=[]
 for(const c of columnas){
  let menor=0,mayor=0
  for(let i=0;i<c.length;i++){
   const v=c[i]
   if(!Number.isInteger(v))return e
   if(v<menor)menor=v;else if(v>mayor)mayor=v
  }
  enteras.push(new (menor>=-128&&mayor<128?Int8Array:menor>=-32768&&mayor<32768?Int16Array:Int32Array)(c))
 }
 e.columnas=enteras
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
  const lamina=imagen=>{const t=new T.Texture(imagen);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.flipY=false;return t}
  let t=lamina(),enCamino=null
  m=addMat(clave,null,{map:t,alphaTest:.45})
  const estado=m.userData
  estado.usuariosFoto=estado.cercanosFoto=0
  let generacion=0,archivo,reducida,fallas=0
  function soltar(){
   t.onUpdate=null
   t.image?.close?.()
  }
  // Una lámina completa son hasta 15 MB y subirla de una vez detenía el cuadro 70 ms: sube aparte, por franjas, y releva a la que
  // se está viendo cuando ya está entera.
  function relevar(imagen,chica){
   const nueva=lamina(imagen)
   if(!scene.userData.subirImagen?.(nueva,bien=>{
    enCamino=null
    t.onUpdate?.();t.dispose()
    t=m.map=nueva;reducida=chica
    if(bien)soltar();else t.onUpdate=soltar
   }))return false
   enCamino={nueva,chica}
   return true
  }
  function detener(){
   if(!enCamino)return
   enCamino.nueva.dispose();enCamino.nueva.image.close();enCamino=null
  }
  estado.detenerFoto=detener
  async function pintar(){
   const turno=++generacion
   try{
    const atlas=typeof createImageBitmap==='function'?await (archivo??=descargarAtlas(id)):null
    if(turno!==generacion||mats[clave]!==m)return
    const deCerca=estado.cercanosFoto&&!desdeArriba,tamano=deCerca?atlas?.cercano:atlas?.reducido,chica=telefono?!deCerca:!!tamano
    if(enCamino?.chica===chica)return
    detener()
    if(t.image&&reducida===chica)return
    const imagen=atlas?await decodificar(atlas.blob,tamano):await abrirImagen(archivoFoto(id,'webp'))
    if(mats[clave]!==m||turno!==generacion){imagen.close?.();return}
    fallas=0
    if(relevar(imagen,chica))return
    // Three necesita almacenamiento nuevo al cambiar las dimensiones.
    if(t.image){t.onUpdate?.();t.dispose()}
    reducida=chica
    t.image=imagen;t.needsUpdate=true
    t.onUpdate=soltar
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
 // El material sobrevive al cambio de nivel. Si capturamos g aquí, el cierre
 // de pintar también conserva la primera cuadra con todas sus mallas.
 g.userData.liberarLetrerosFoto=function(){
  delete this.liberarLetrerosFoto
  if(cerca)estado.cercanosFoto--
  if(--estado.usuariosFoto){
   if(cerca&&!estado.cercanosFoto)estado.actualizarFoto()
   return
  }
  delete mats[clave]
  estado.detenerFoto()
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
