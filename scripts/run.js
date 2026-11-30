"use strict";
const I=require("../src/imperium.js");
const args=process.argv.slice(2);
if(args[0]==="--benchmark")console.log(JSON.stringify(I.benchmark(),null,2));
else {const s=I.simulate({scenario:args[0]||"stable",seed:args[1]===undefined?1701:Number(args[1]),steps:args[2]===undefined?400:Number(args[2])});console.log(JSON.stringify({config:s.config,metrics:s.policies.map(p=>({id:p.id,...p.metrics}))},null,2));}
