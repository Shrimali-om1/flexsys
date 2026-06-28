export interface SpecRow {
  idIn: string;
  idMm: string;
  odIn: string;
  odMm: string;
  maxPsi: string;
  burstPsi: string;
  bendMm: string;
}

export interface Product {
  id: string;
  tag: string;
  name: string;
  specs: { label: string; value: string }[];
  table: SpecRow[];
  footnote?: string;
}

export const products: Product[] = [
  {
    id: "r1",
    tag: "SAE Standard",
    name: "FLEX SAE 100R1",
    specs: [
      { label: "Application", value: "High pressure hydraulic oils, air and water" },
      { label: "Construction Tube", value: "Synthetic oil resistant rubber" },
      { label: "Reinforcement", value: "1 high tensile steel wire braid" },
      { label: "Cover", value: "Synthetic rubber, resistant to abrasion, ozone and weather" },
      { label: "Working Temp.", value: "−40°C to +120°C" },
    ],
    table: [
      { idIn: "1/4", idMm: "6.4", odIn: "0.594", odMm: "15.1", maxPsi: "5000", burstPsi: "20000", bendMm: "4.0" },
      { idIn: "5/16", idMm: "7.9", odIn: "0.657", odMm: "16.7", maxPsi: "4250", burstPsi: "17000", bendMm: "4.8" },
      { idIn: "3/8", idMm: "9.5", odIn: "0.752", odMm: "19.1", maxPsi: "4000", burstPsi: "16000", bendMm: "5.0" },
      { idIn: "1/2", idMm: "12.7", odIn: "0.874", odMm: "22.2", maxPsi: "3500", burstPsi: "14000", bendMm: "7.0" },
      { idIn: "5/8", idMm: "15.9", odIn: "1.000", odMm: "25.4", maxPsi: "2750", burstPsi: "11000", bendMm: "8.0" },
      { idIn: "3/4", idMm: "19.0", odIn: "1.157", odMm: "29.4", maxPsi: "2250", burstPsi: "9000", bendMm: "9.5" },
      { idIn: "1", idMm: "25.4", odIn: "1.500", odMm: "38.1", maxPsi: "2000*", burstPsi: "8000", bendMm: "16.8" },
      { idIn: "1 1/4", idMm: "31.8", odIn: "2.000*", odMm: "50.8", maxPsi: "1625", burstPsi: "6500", bendMm: "16.8" },
      { idIn: "1 1/2", idMm: "38.1", odIn: "2.248*", odMm: "57.1", maxPsi: "1250", burstPsi: "5000", bendMm: "20.0" },
      { idIn: "2", idMm: "50.8", odIn: "2.756*", odMm: "69.9", maxPsi: "1125", burstPsi: "4500", bendMm: "25.0" },
      { idIn: "2 3/8", idMm: "60.3", odIn: "2.984", odMm: "75.8", maxPsi: "1015", burstPsi: "4060", bendMm: "30.0" },
      { idIn: "2 1/2", idMm: "63.5", odIn: "3.248", odMm: "82.5", maxPsi: "1000", burstPsi: "4000", bendMm: "30.0" },
      { idIn: "3", idMm: "76.2", odIn: "3.780*", odMm: "96.0", maxPsi: "650", burstPsi: "2600", bendMm: "36.0" },
      { idIn: "3 1/2", idMm: "90.0", odIn: "4.232*", odMm: "108.5", maxPsi: "365", burstPsi: "1460", bendMm: "42.0" },
      { idIn: "4", idMm: "101.6", odIn: "4.665*", odMm: "118.5", maxPsi: "365", burstPsi: "1460", bendMm: "43.5" },
    ],
    footnote: `* SAE 100 R1 'A' dimensions "Made to Flexsys own standards"`,
  },
  {
    id: "r2",
    tag: "SAE Standard",
    name: "FLEX SAE 100R2",
    specs: [
      { label: "Application", value: "High pressure hydraulic oils, air and water" },
      { label: "Construction Tube", value: "Synthetic oil resistant rubber" },
      { label: "Reinforcement", value: "2 high tensile steel wire braids" },
      { label: "Cover", value: "Synthetic rubber, resistant to abrasion, ozone and weather" },
      { label: "Working Temp.", value: "−40°C to +120°C" },
    ],
    table: [
      { idIn: "1/4", idMm: "6.4", odIn: "0.583", odMm: "14.8", maxPsi: "2750", burstPsi: "11000", bendMm: "—" },
      { idIn: "5/16", idMm: "7.9", odIn: "0.591", odMm: "15.0", maxPsi: "2500", burstPsi: "10000", bendMm: "102" },
      { idIn: "3/8", idMm: "9.5", odIn: "0.685", odMm: "17.4", maxPsi: "2250", burstPsi: "9000", bendMm: "114" },
      { idIn: "1/2", idMm: "12.7", odIn: "0.807", odMm: "20.5", maxPsi: "2000", burstPsi: "8000", bendMm: "—" },
      { idIn: "5/8", idMm: "15.9", odIn: "0.933", odMm: "23.7", maxPsi: "1500", burstPsi: "6000", bendMm: "—" },
      { idIn: "3/4", idMm: "19.0", odIn: "1.091", odMm: "27.7", maxPsi: "1250", burstPsi: "5000", bendMm: "203" },
      { idIn: "1", idMm: "25.4", odIn: "1.402", odMm: "35.6", maxPsi: "1000", burstPsi: "4000", bendMm: "—" },
      { idIn: "1 1/4", idMm: "31.8", odIn: "1.811*", odMm: "46.0", maxPsi: "625", burstPsi: "2500", bendMm: "—" },
      { idIn: "1 1/2", idMm: "38.1", odIn: "2.063*", odMm: "52.4", maxPsi: "500", burstPsi: "2000", bendMm: "—" },
      { idIn: "2", idMm: "50.8", odIn: "2.626*", odMm: "66.7", maxPsi: "375", burstPsi: "1500", bendMm: "—" },
      { idIn: "2 3/8", idMm: "60.3", odIn: "2.953", odMm: "75.0", maxPsi: "362", burstPsi: "1450", bendMm: "—" },
      { idIn: "2 1/2", idMm: "63.5", odIn: "3.130", odMm: "79.5", maxPsi: "362", burstPsi: "1450", bendMm: "—" },
      { idIn: "3", idMm: "76.2", odIn: "3.720*", odMm: "94.5", maxPsi: "290", burstPsi: "1160", bendMm: "—" },
      { idIn: "3 1/2", idMm: "90.0", odIn: "4.154*", odMm: "105.5", maxPsi: "220", burstPsi: "880", bendMm: "—" },
      { idIn: "4", idMm: "101.6", odIn: "4.606*", odMm: "117.0", maxPsi: "145", burstPsi: "580", bendMm: "—" },
    ],
    footnote: `* SAE 100 R1 'A' dimensions "Made to Flexsys own standards"`,
  },
  {
    id: "r3",
    tag: "SAE Standard — Medium Pressure",
    name: "FLEX SAE 100R3",
    specs: [
      { label: "Application", value: "Medium pressure hydraulic oils, air and water" },
      { label: "Construction Tube", value: "Synthetic oil resistant rubber" },
      { label: "Reinforcement", value: "1 high tensile steel wire braid" },
      { label: "Cover", value: "Synthetic rubber abrasion, ozone and weather resistant" },
      { label: "Working Temp.", value: "−40°C to +120°C" },
    ],
    table: [
      { idIn: "1/4", idMm: "6.4", odIn: "0.563", odMm: "14.3", maxPsi: "1250", burstPsi: "5000", bendMm: "76" },
      { idIn: "5/16", idMm: "7.9", odIn: "0.689", odMm: "17.5", maxPsi: "1200", burstPsi: "4800", bendMm: "102" },
      { idIn: "3/8", idMm: "9.5", odIn: "0.748", odMm: "9.0", maxPsi: "1125", burstPsi: "4500", bendMm: "102" },
      { idIn: "1/2", idMm: "12.7", odIn: "0.937", odMm: "23.8", maxPsi: "1000", burstPsi: "4000", bendMm: "127" },
      { idIn: "5/8", idMm: "15.9", odIn: "1.063", odMm: "27.0", maxPsi: "875", burstPsi: "3500", bendMm: "—" },
      { idIn: "3/4", idMm: "19.0", odIn: "3.130", odMm: "31.8", maxPsi: "750", burstPsi: "3000", bendMm: "152" },
      { idIn: "1", idMm: "25.4", odIn: "1.500", odMm: "38.1", maxPsi: "565", burstPsi: "2250", bendMm: "203" },
      { idIn: "1 1/4", idMm: "31.8", odIn: "1.752", odMm: "44.5", maxPsi: "375", burstPsi: "1500", bendMm: "254" },
      { idIn: "1 1/2", idMm: "50.8", odIn: "2.520", odMm: "50.8", maxPsi: "215", burstPsi: "860", bendMm: "410" },
    ],
  },
  {
    id: "r4",
    tag: "SAE Standard — Suction",
    name: "FLEX SAE 100R4 (Suction)",
    specs: [
      { label: "Application", value: "Low pressure hydraulic, fuel oils, gasoline and water" },
      { label: "Construction Tube", value: "Synthetic oil resistant rubber with supporting wire helix" },
      { label: "Reinforcement", value: "2 rayon braid" },
      { label: "Cover", value: "Synthetic rubber abrasion, ozone and weather resistant" },
      { label: "Working Temp.", value: "−40°C to +120°C" },
    ],
    table: [
      { idIn: "3/4", idMm: "19.0", odIn: "1.374", odMm: "34.9", maxPsi: "300", burstPsi: "1200", bendMm: "127" },
      { idIn: "1", idMm: "25.4", odIn: "1.626", odMm: "41.3", maxPsi: "250", burstPsi: "1000", bendMm: "152" },
      { idIn: "1 1/4", idMm: "31.8", odIn: "2.000", odMm: "50.8", maxPsi: "200", burstPsi: "800", bendMm: "203" },
      { idIn: "1 1/2", idMm: "38.1", odIn: "2.252", odMm: "57.2", maxPsi: "150", burstPsi: "600", bendMm: "254" },
      { idIn: "2", idMm: "50.8", odIn: "2.756*", odMm: "57.2", maxPsi: "100", burstPsi: "400", bendMm: "—" },
      { idIn: "2 1/2", idMm: "63.5", odIn: "3.228", odMm: "82.0", maxPsi: "62", burstPsi: "250", bendMm: "396" },
      { idIn: "3", idMm: "76.2", odIn: "3.740", odMm: "95.0", maxPsi: "56", burstPsi: "225", bendMm: "457" },
    ],
  },
  {
    id: "r5",
    tag: "SAE Standard",
    name: "FLEX SAE 100R5 C/R5R",
    specs: [
      { label: "Application", value: "High pressure hydraulic oils, air and water" },
      { label: "Construction Tube", value: "Synthetic oil resistant rubber and one cotton braid" },
      { label: "Reinforcement", value: "1 high tensile steel wire braid" },
      { label: "Cover", value: "Oil and mildew resistant rubber impregnated cotton cover / Incase of R5R cover is of Synthetic rubber" },
      { label: "Working Temp.", value: "−40°C to +120°C" },
    ],
    table: [
      { idIn: "1/4", idMm: "6.4", odIn: "0.528", odMm: "13.4", maxPsi: "2750", burstPsi: "11000", bendMm: "—" },
      { idIn: "5/16", idMm: "7.9", odIn: "0.591", odMm: "15.0", maxPsi: "2500", burstPsi: "10000", bendMm: "86" },
      { idIn: "3/8", idMm: "9.5", odIn: "0.685", odMm: "15.0", maxPsi: "2250", burstPsi: "9000", bendMm: "102" },
      { idIn: "13/38", idMm: "10.3", odIn: "0.768", odMm: "19.5", maxPsi: "2000", burstPsi: "8000", bendMm: "114" },
      { idIn: "1/2", idMm: "12.7", odIn: "0.921", odMm: "23.4", maxPsi: "1750", burstPsi: "7000", bendMm: "140" },
      { idIn: "5/8", idMm: "15.9", odIn: "1.079", odMm: "27.4", maxPsi: "1500", burstPsi: "6000", bendMm: "165" },
      { idIn: "7/8", idMm: "22.2", odIn: "1.336", odMm: "31.4", maxPsi: "800", burstPsi: "3200", bendMm: "187" },
      { idIn: "1 1/8", idMm: "26.7", odIn: "1.500", odMm: "38.1", maxPsi: "625", burstPsi: "2500", bendMm: "229" },
      { idIn: "1 3/8", idMm: "34.9", odIn: "1.752", odMm: "44.5", maxPsi: "500", burstPsi: "2000", bendMm: "267" },
      { idIn: "1 13/16", idMm: "46.0", odIn: "2.248", odMm: "57.1", maxPsi: "350", burstPsi: "1400", bendMm: "337" },
      { idIn: "2 3/8", idMm: "60.3", odIn: "2.874", odMm: "73.0", maxPsi: "350", burstPsi: "1400", bendMm: "530" },
    ],
  },
  {
    id: "r6",
    tag: "SAE Standard — Low Pressure",
    name: "FLEX SAE 100R6",
    specs: [
      { label: "Application", value: "Low pressure hydraulic oils, air and water" },
      { label: "Construction Tube", value: "Synthetic oil resistant rubber" },
      { label: "Reinforcement", value: "1 rayon braid" },
      { label: "Cover", value: "Synthetic abrasion, ozone and weather resistant" },
      { label: "Working Temp.", value: "−40°C to +120°C" },
    ],
    table: [
      { idIn: "1/4", idMm: "6.4", odIn: "0.500", odMm: "12.7", maxPsi: "400", burstPsi: "1600", bendMm: "64" },
      { idIn: "5/16", idMm: "7.9", odIn: "0.563", odMm: "14.3", maxPsi: "400", burstPsi: "1600", bendMm: "76" },
      { idIn: "3/8", idMm: "9.5", odIn: "0.626", odMm: "15.9", maxPsi: "400", burstPsi: "1600", bendMm: "76" },
      { idIn: "1/2", idMm: "12.7", odIn: "0.780", odMm: "19.8", maxPsi: "400", burstPsi: "1600", bendMm: "102" },
      { idIn: "5/8", idMm: "15.9", odIn: "0.945", odMm: "24.0", maxPsi: "250", burstPsi: "1400", bendMm: "127" },
      { idIn: "3/4", idMm: "19.0", odIn: "1.024", odMm: "26.0", maxPsi: "250", burstPsi: "1000", bendMm: "177" },
      { idIn: "1", idMm: "25.4", odIn: "1.270", odMm: "32.5", maxPsi: "190", burstPsi: "760", bendMm: "230" },
    ],
  },
  {
    id: "3wire",
    tag: "Heavy Duty — Made to Flexsys Own Standards",
    name: "FLEX 3 Wire",
    specs: [
      { label: "Application", value: "High pressure heavy duty hydraulic oils, air and water" },
      { label: "Construction Tube", value: "Synthetic oil resistant rubber" },
      { label: "Reinforcement", value: "3 high tensile steel wire braid" },
      { label: "Cover", value: "Synthetic rubber abrasion, ozone and weather resistant" },
      { label: "Working Temp.", value: "−40°C to +120°C" },
    ],
    table: [
      { idIn: "1/4", idMm: "6.4", odIn: "0.590", odMm: "15.0", maxPsi: "150", burstPsi: "2320", bendMm: "102" },
      { idIn: "5/16", idMm: "7.9", odIn: "0.673", odMm: "17.1", maxPsi: "150", burstPsi: "2320", bendMm: "114" },
      { idIn: "3/8", idMm: "9.5", odIn: "0.787", odMm: "20.0", maxPsi: "150", burstPsi: "2320", bendMm: "127" },
      { idIn: "1/2", idMm: "12.7", odIn: "0.972", odMm: "24.7", maxPsi: "150", burstPsi: "2320", bendMm: "178" },
      { idIn: "5/8", idMm: "15.9", odIn: "1.098", odMm: "27.9", maxPsi: "150", burstPsi: "2320", bendMm: "203" },
      { idIn: "3/4", idMm: "19.0", odIn: "1.236", odMm: "31.4", maxPsi: "150", burstPsi: "2320", bendMm: "241" },
      { idIn: "1", idMm: "25.4", odIn: "1.496", odMm: "38.0", maxPsi: "150", burstPsi: "2320", bendMm: "305" },
      { idIn: "1 1/4", idMm: "31.8", odIn: "1.858", odMm: "47.2", maxPsi: "150", burstPsi: "2320", bendMm: "419" },
      { idIn: "1 1/2", idMm: "38.1", odIn: "2.106", odMm: "53.5", maxPsi: "150", burstPsi: "1450", bendMm: "508" },
      { idIn: "2", idMm: "50.8", odIn: "2.630", odMm: "66.8", maxPsi: "150", burstPsi: "1450", bendMm: "635" },
    ],
  },
  {
    id: "ht1",
    tag: "IS 10655-1999 TYPE-2 — Steam",
    name: "FLEX Steam Line HT-1",
    specs: [
      { label: "Application", value: "Steam at high temperature" },
      { label: "Construction Tube", value: "Steam & Heat resistant EPDM rubber, seamless" },
      { label: "Reinforcement", value: "1 high tensile steel wire braid" },
      { label: "Cover", value: "Synthetic rubber abrasion, ozone and weather resistant" },
      { label: "Working Temp.", value: "Up to 220°C at 145 psi" },
    ],
    table: [
      { idIn: "1/4", idMm: "6.4", odIn: "0.669", odMm: "17.0", maxPsi: "232", burstPsi: "2320", bendMm: "102" },
      { idIn: "3/8", idMm: "9.5", odIn: "0.752", odMm: "19.1", maxPsi: "232", burstPsi: "3320", bendMm: "114" },
      { idIn: "1/2", idMm: "12.7", odIn: "0.866", odMm: "22.0", maxPsi: "232", burstPsi: "3320", bendMm: "127" },
      { idIn: "5/8", idMm: "15.9", odIn: "1.051", odMm: "26.7", maxPsi: "232", burstPsi: "3320", bendMm: "178" },
      { idIn: "3/4", idMm: "19.0", odIn: "1.177", odMm: "29.9", maxPsi: "232", burstPsi: "3320", bendMm: "203" },
      { idIn: "1", idMm: "25.4", odIn: "1.315", odMm: "33.4", maxPsi: "232", burstPsi: "3320", bendMm: "305" },
      { idIn: "1 1/4", idMm: "31.8", odIn: "1.575", odMm: "40.0", maxPsi: "232", burstPsi: "3320", bendMm: "419" },
      { idIn: "1 1/2", idMm: "38.1", odIn: "1.968", odMm: "50.0", maxPsi: "232", burstPsi: "3320", bendMm: "508" },
      { idIn: "2", idMm: "50.8", odIn: "2.332", odMm: "56.7", maxPsi: "232", burstPsi: "3320", bendMm: "635" },
    ],
  },
  {
    id: "ht2",
    tag: "IS 10655-1999 TYPE-3 — Steam",
    name: "FLEX Steam Line HT-2",
    specs: [
      { label: "Application", value: "Steam at very high temperature" },
      { label: "Construction Tube", value: "Steam & Heat resistant EPDM rubber seamless" },
      { label: "Reinforcement", value: "2 high tensile steel wire braids" },
      { label: "Cover", value: "Synthetic rubber abrasion, ozone and weather resistant" },
      { label: "Working Temp.", value: "Up to 230°C at 232 psi" },
    ],
    table: [
      { idIn: "1/4", idMm: "6.4", odIn: "0.590", odMm: "15.0", maxPsi: "150", burstPsi: "2320", bendMm: "102" },
      { idIn: "5/16", idMm: "7.9", odIn: "0.673", odMm: "17.1", maxPsi: "150", burstPsi: "2320", bendMm: "114" },
      { idIn: "3/8", idMm: "9.5", odIn: "0.787", odMm: "20.0", maxPsi: "150", burstPsi: "2320", bendMm: "127" },
      { idIn: "1/2", idMm: "12.7", odIn: "0.972", odMm: "24.7", maxPsi: "150", burstPsi: "2320", bendMm: "178" },
      { idIn: "5/8", idMm: "15.9", odIn: "1.098", odMm: "27.9", maxPsi: "150", burstPsi: "2320", bendMm: "203" },
      { idIn: "3/4", idMm: "19.0", odIn: "1.236", odMm: "31.4", maxPsi: "150", burstPsi: "2320", bendMm: "241" },
      { idIn: "1", idMm: "25.4", odIn: "1.496", odMm: "38.0", maxPsi: "150", burstPsi: "2320", bendMm: "305" },
      { idIn: "1 1/4", idMm: "31.8", odIn: "1.858", odMm: "47.2", maxPsi: "150", burstPsi: "2320", bendMm: "419" },
      { idIn: "1 1/2", idMm: "38.1", odIn: "2.106", odMm: "53.5", maxPsi: "150", burstPsi: "1450", bendMm: "508" },
      { idIn: "2", idMm: "50.8", odIn: "2.630", odMm: "66.8", maxPsi: "150", burstPsi: "1450", bendMm: "635" },
    ],
  },
  {
    id: "petroking",
    tag: "Petroleum / Fuel — Special Application",
    name: "FLEX Petroking",
    specs: [
      { label: "Application", value: "Diesel & fuel at petrol pumps" },
      { label: "Construction Tube", value: "Synthetic petrol & diesel fuel resistant rubber" },
      { label: "Reinforcement", value: "2 braids of suitable textile yarn" },
      { label: "Cover", value: "Synthetic rubber oil, weather, ozone, petrol & diesel resistant" },
      { label: "Electrical Continuity", value: "Braided copper wire provided along the whole hose & rubber cover is also treated for electrical continuity" },
    ],
    table: [
      { idIn: "3/4", idMm: "20.0", odIn: "—", odMm: "32.0", maxPsi: "200", burstPsi: "400", bendMm: "800" },
      { idIn: "1", idMm: "25.0", odIn: "—", odMm: "38.0", maxPsi: "200", burstPsi: "400", bendMm: "800" },
      { idIn: "1 1/4", idMm: "31.5", odIn: "—", odMm: "45.0", maxPsi: "200", burstPsi: "400", bendMm: "800" },
    ],
  },
];
