/* Rotork electric actuator model database - evidence-backed preliminary selection data.
   IMPORTANT: familyEnvelope=true records must not produce an exact-model release.
   Exact product selection still requires approved Rotork sizing/configuration tools. */
window.ROTORK_ACTUATOR_DB = {
  schemaVersion: "0.1.0",
  generated: "2026-12-02",
  units: { torque: "Nm", thrust: "N", time: "s", speed: "rpm", stroke: "mm" },
  sources: {
    IQ3: { title: "IQ3 Pro Range brochure EN", ref: "turn24search48" },
    IQPRO: { title: "IQ Pro range brochure EN", ref: "turn24search148" },
    RCEL_SMALL: { title: "RCEL 006-009", ref: "turn24search169" },
    RCEL_LARGE: { title: "RCEL 015-250", ref: "turn24search175" },
    CMA: { title: "PUB094-002-00_0820 Rotork CMA flyer", ref: "turn24search112" },
    HANBAY_M: { title: "Hanbay M-Series-Brochure-2022 EN", ref: "turn24search198" },
    HANBAY_R: { title: "Hanbay R-Series-Brochure-2022 EN", ref: "turn24search200" },
    SCHISCHEK: { title: "Schischek product brochure (Technical short Information Metric) EN", ref: "turn24search243" },
    NOAH_NA: { title: "Noah NA Battlecard", ref: "turn24search213" },
    NOAH_NL: { title: "Noah NL Battlecard", ref: "turn24search278" },
    NOAH_SR: { title: "Noah SR Battlecard", ref: "turn24search95" }
  },
  models: [
    // IQT performance summary. Operating-time ranges are 90-degree travel.
    {id:"IQT125",brand:"Rotork",family:"IQT",model:"IQT125",motion:"quarter-turn",duties:["on-off","inching"],torqueMinNm:50,torqueMaxNm:125,timeMinSec:5,timeMaxSec:20,startsPerHour:60,power:["3ph-ac","1ph-ac"],mounting:["F05","F07"],source:"IQPRO",evidence:"verified"},
    {id:"IQT250",brand:"Rotork",family:"IQT",model:"IQT250",motion:"quarter-turn",duties:["on-off","inching"],torqueMinNm:100,torqueMaxNm:250,timeMinSec:8,timeMaxSec:30,startsPerHour:60,power:["3ph-ac","1ph-ac"],mounting:["F07","F10"],source:"IQPRO",evidence:"verified"},
    {id:"IQT500",brand:"Rotork",family:"IQT",model:"IQT500",motion:"quarter-turn",duties:["on-off","inching"],torqueMinNm:200,torqueMaxNm:500,timeMinSec:15,timeMaxSec:60,startsPerHour:60,power:["3ph-ac","1ph-ac"],mounting:["F10","F12"],source:"IQPRO",evidence:"verified"},
    {id:"IQT1000",brand:"Rotork",family:"IQT",model:"IQT1000",motion:"quarter-turn",duties:["on-off","inching"],torqueMinNm:400,torqueMaxNm:1000,timeMinSec:30,timeMaxSec:120,startsPerHour:60,power:["3ph-ac","1ph-ac"],mounting:["F12","F14"],source:"IQPRO",evidence:"verified"},
    {id:"IQT2000",brand:"Rotork",family:"IQT",model:"IQT2000",motion:"quarter-turn",duties:["on-off","inching"],torqueMinNm:800,torqueMaxNm:2000,timeMinSec:60,timeMaxSec:120,startsPerHour:60,power:["3ph-ac","1ph-ac"],mounting:["F14"],source:"IQPRO",evidence:"verified"},

    // RCEL exact model torque and fixed operating time from current editing procedures.
    {id:"RCEL006",brand:"Rotork",family:"RCEL",model:"RCEL-006",motion:"quarter-turn",duties:["on-off","modulating-option"],torqueMaxNm:58,timeNominalSec:16,mounting:["F07"],power:["24vdc","120vac","220vac","380vac"],enclosures:["IP67","CSA EXP option"],source:"RCEL_SMALL",evidence:"verified"},
    {id:"RCEL009",brand:"Rotork",family:"RCEL",model:"RCEL-009",motion:"quarter-turn",duties:["on-off","modulating-option"],torqueMaxNm:88,timeNominalSec:16,mounting:["F07"],power:["24vdc","120vac","220vac","380vac"],enclosures:["IP67","CSA EXP option"],source:"RCEL_SMALL",evidence:"verified"},
    ...[
      ["015",147,20,["F07","F10"]],["019",186,20,["F07","F10"]],["028",274,24,["F10","F12"]],
      ["038",373,24,["F10","F12"]],["050",490,24,["F10","F12"]],["060",588,29,["F12","F14"]],
      ["080",785,29,["F12","F14"]],["100",981,29,["F12","F14"]],["150",1471,86,["F16"]],
      ["200",1962,86,["F16"]],["250",2452,86,["F16"]]
    ].map(([n,t,s,m])=>({id:`RCEL${n}`,brand:"Rotork",family:"RCEL",model:`RCEL-${n}`,motion:"quarter-turn",duties:["on-off","modulating-option"],torqueMaxNm:t,timeNominalSec:s,mounting:m,power:["24vdc","24vac","120vac","220vac","380vac","440vac"],enclosures:["IP67","CSA EXP option"],source:"RCEL_LARGE",evidence:"verified"})),

    // CMA/CMQ exact model records.
    {id:"CMQ250-HS",brand:"Rotork",family:"CMQ",model:"CMQ-250 High Speed",motion:"quarter-turn",duties:["modulating","continuous"],torqueMinNm:16.9,torqueMaxNm:28.2,seatingTorqueMaxNm:42.4,timeNominalSec:5,timeTolerancePct:10,selfLocking:false,dutyClass:"S9 / Class D",source:"CMA",evidence:"verified"},
    {id:"CMQ250-SL",brand:"Rotork",family:"CMQ",model:"CMQ-250 Self Locking",motion:"quarter-turn",duties:["modulating","continuous"],torqueMinNm:16.9,torqueMaxNm:28.2,seatingTorqueMaxNm:42.4,timeNominalSec:10,timeTolerancePct:10,selfLocking:true,dutyClass:"S9 / Class D",source:"CMA",evidence:"verified"},
    {id:"CMQ500-HS",brand:"Rotork",family:"CMQ",model:"CMQ-500 High Speed",motion:"quarter-turn",duties:["modulating","continuous"],torqueMinNm:33.9,torqueMaxNm:56.5,seatingTorqueMaxNm:84.7,timeNominalSec:7.5,timeTolerancePct:10,selfLocking:false,dutyClass:"S9 / Class D",source:"CMA",evidence:"verified"},
    {id:"CMQ500-SL",brand:"Rotork",family:"CMQ",model:"CMQ-500 Self Locking",motion:"quarter-turn",duties:["modulating","continuous"],torqueMinNm:33.9,torqueMaxNm:56.5,seatingTorqueMaxNm:84.7,timeNominalSec:15,timeTolerancePct:10,selfLocking:true,dutyClass:"S9 / Class D",source:"CMA",evidence:"verified"},
    {id:"CMQ1000-HS",brand:"Rotork",family:"CMQ",model:"CMQ-1000 High Speed",motion:"quarter-turn",duties:["modulating","continuous"],torqueMinNm:67.8,torqueMaxNm:113,seatingTorqueMaxNm:124.3,timeNominalSec:11,timeTolerancePct:10,selfLocking:false,dutyClass:"S9 / Class D",source:"CMA",evidence:"verified"},
    {id:"CMQ1000-SL",brand:"Rotork",family:"CMQ",model:"CMQ-1000 Self Locking",motion:"quarter-turn",duties:["modulating","continuous"],torqueMinNm:67.8,torqueMaxNm:113,seatingTorqueMaxNm:124.3,timeNominalSec:22,timeTolerancePct:10,selfLocking:true,dutyClass:"S9 / Class D",source:"CMA",evidence:"verified"},

    // CML exact thrust, speed and stroke records.
    ...[
      ["100",267,445,667,6.35,38.1],["250",667,1112,1668,3.18,38.1],["750",2002,3336,5004,3.18,50.8],
      ["1500",4003,6672,10009,5.72,114.3],["3000",8007,13345,20017,5.72,114.3]
    ].map(([n,min,max,seat,speed,stroke])=>({id:`CML${n}`,brand:"Rotork",family:"CML",model:`CML-${n}`,motion:"linear",duties:["modulating","continuous"],thrustMinN:min,thrustMaxN:max,seatingThrustMaxN:seat,speedMaxMmSec:speed,strokeMaxMm:stroke,dutyClass:"S9 / Class D",source:"CMA",evidence:"verified"})),

    // CMR exact torque, speed and turns ranges.
    ...[
      ["50",2.3,5.6,11],["89",4,10.1,24],["100",4.5,11.3,10],["125",5.6,14.1,18],["200",9,22.6,5],["250",11.3,28.2,10]
    ].map(([n,min,max,rpm])=>({id:`CMR${n}`,brand:"Rotork",family:"CMR",model:`CMR-${n}`,motion:"multi-turn",duties:["modulating","continuous"],torqueMinNm:min,torqueMaxNm:max,speedMaxRpm:rpm,turnsMin:0.25,turnsMax:320,dutyClass:"S9 / Class D",source:"CMA",evidence:"verified"})),

    // Hanbay M and R exact brochure model envelopes. Torque converted from lbf-in to Nm.
    ...[["MCJ",4,16,1,7],["MCL",12,48,1,7],["MCM",35,145,4,23],["MCH",120,497,18,90],["MCF",230,915,38,186]].map(([m,a,b,s1,s2])=>({id:m,brand:"Hanbay",family:"M-Series",model:m,motion:"multi-turn",duties:["positioning","modulating"],torqueMinNm:+(a*0.112984829).toFixed(3),torqueMaxNm:+(b*0.112984829).toFixed(3),secondsPerTurnMin:s1,secondsPerTurnMax:s2,power:["12-24vdc","110vac","220vac"],enclosures:["IP66","NEMA 4X"],source:"HANBAY_M",evidence:"verified",notes:m==="MCJ"?"Highest torque settings require 25% duty-cycle derating":null})),
    ...[["MDM",212,247,1,3],["MDH",430,532,3,9],["MDF",710,1050,5,15]].map(([m,a,b,s1,s2])=>({id:m,brand:"Hanbay",family:"M-Series",model:m,motion:"quarter-turn",duties:["on-off"],torqueMinNm:+(a*0.112984829).toFixed(3),torqueMaxNm:+(b*0.112984829).toFixed(3),timeMinSec:s1,timeMaxSec:s2,power:["12-24vdc","110vac","220vac"],enclosures:["IP66","NEMA 4X"],source:"HANBAY_M",evidence:"verified"})),
    ...[["RCJ",4,16,1,7],["RCL",12,48,1,7],["RCM",35,145,4,23],["RCH",120,497,18,90],["RCF",230,915,38,186]].map(([m,a,b,s1,s2])=>({id:m,brand:"Hanbay",family:"R-Series",model:m,motion:"multi-turn",duties:["positioning","modulating"],torqueMinNm:+(a*0.112984829).toFixed(3),torqueMaxNm:+(b*0.112984829).toFixed(3),secondsPerTurnMin:s1,secondsPerTurnMax:s2,power:["12-24vdc","110vac","220vac"],hazardous:["Class I Div 1 B,C,D","Class II E,F,G","CSA","IECEx"],enclosures:["IP68"],source:"HANBAY_R",evidence:"verified"})),
    ...[["RDM",212,247,1,3],["RDH",430,532,3,9],["RDF",710,1050,5,15]].map(([m,a,b,s1,s2])=>({id:m,brand:"Hanbay",family:"R-Series",model:m,motion:"quarter-turn",duties:["on-off"],torqueMinNm:+(a*0.112984829).toFixed(3),torqueMaxNm:+(b*0.112984829).toFixed(3),timeMinSec:s1,timeMaxSec:s2,power:["12-24vdc","110vac","220vac"],hazardous:["Class I Div 1 B,C,D","Class II E,F,G","CSA","IECEx"],enclosures:["IP68"],source:"HANBAY_R",evidence:"verified"})),

    // Family envelopes retained only where current retrieved evidence is not model-specific.
    {id:"IQ-DIRECT-ENVELOPE",brand:"Rotork",family:"IQ",model:"IQ direct family envelope",motion:"multi-turn",duties:["on-off","inching"],torqueMinNm:14,torqueMaxNm:3000,thrustMinN:44000,thrustMaxN:445000,startsPerHour:60,power:["3ph-ac"],source:"IQ3",evidence:"verified-family-envelope",familyEnvelope:true},
    {id:"IQM-DIRECT-ENVELOPE",brand:"Rotork",family:"IQM",model:"IQM direct family envelope",motion:"multi-turn",duties:["modulating"],torqueMinNm:11,torqueMaxNm:544,thrustMinN:44000,thrustMaxN:150000,startsPerHour:1200,power:["3ph-ac"],source:"IQ3",evidence:"verified-family-envelope",familyEnvelope:true},
    {id:"IQTM-DIRECT-ENVELOPE",brand:"Rotork",family:"IQTM",model:"IQTM direct family envelope",motion:"quarter-turn",duties:["modulating"],torqueMinNm:50,torqueMaxNm:3000,startsPerHour:1800,power:["3ph-ac","1ph-ac"],source:"IQ3",evidence:"verified-family-envelope",familyEnvelope:true},
    {id:"NOAH-NA-ENVELOPE",brand:"NOAH",family:"NA",model:"NA family envelope",motion:"quarter-turn",duties:["on-off","modulating"],torqueMaxNm:1000,startsPerHour:1200,power:["110vac","220vac","380vac","440vac","24vdc"],failSafeMethod:"supercapacitor option",source:"NOAH_NA",evidence:"battlecard-family-envelope",familyEnvelope:true},
    {id:"NOAH-SR-ENVELOPE",brand:"NOAH",family:"SR",model:"SR family envelope",motion:"quarter-turn",duties:["fail-safe","esd"],torqueMaxNm:500,duty:"S4 30%",power:["110vac","220vac","380vac","440vac","24vdc"],failSafeMethod:"mechanical spring return",source:"NOAH_SR",evidence:"battlecard-family-envelope",familyEnvelope:true},
    {id:"NOAH-NL-ENVELOPE",brand:"NOAH",family:"NL",model:"NL family envelope",motion:"linear",duties:["positioning","modulating"],thrustMinN:4000,thrustMaxN:35000,duty:"S4 50%",power:["110vac","220vac","380vac","440vac","24vdc"],source:"NOAH_NL",evidence:"battlecard-family-envelope",familyEnvelope:true},
    {id:"SCHISCHEK-MAX-ENVELOPE",brand:"Schischek",family:"ExMax/RedMax/InMax",model:"Max family envelope",motion:"quarter-turn",duties:["on-off","3-position","modulating","spring-return"],torqueMinNm:5,torqueMaxNm:150,timeMinSec:3,timeMaxSec:150,hazardous:["ExMax Zone 1,2,21,22","RedMax Zone 2,22","InMax safe area"],source:"SCHISCHEK",evidence:"verified-family-envelope",familyEnvelope:true},
    {id:"SCHISCHEK-RUN-ENVELOPE",brand:"Schischek",family:"ExRun/RedRun/InRun",model:"Run family envelope",motion:"linear",duties:["on-off","3-position","modulating"],thrustMinN:500,thrustMaxN:10000,strokeMinMm:5,strokeMaxMm:60,secondsPerMmMin:2,secondsPerMmMax:15,source:"SCHISCHEK",evidence:"verified-family-envelope",familyEnvelope:true}
  ]
};
