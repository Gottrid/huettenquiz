const b=require('/tmp/t/node_modules/@babel/core'),fs=require('fs');
const r=b.transformSync(fs.readFileSync(process.argv[2]||0,'utf8'),{sourceType:'script',compact:true,comments:false,generatorOpts:{jsescOption:{minimal:true},retainLines:false},presets:[['/tmp/t/node_modules/@babel/preset-env',{targets:{safari:'12',chrome:'60'},forceAllTransforms:false,include:['transform-block-scoping','transform-arrow-functions','transform-parameters','transform-destructuring','transform-block-scoped-functions','transform-template-literals']}]]});
process.stdout.write(r.code);
