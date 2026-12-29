import F from"fs";
let[n]=F.readdirSync("/input"),p="/input/"+n;
F.writeFileSync("/output/"+n.replace(/\.in$/,".out"),F.readFileSync(p,"utf8").split("\n").map(z=>[...z].map((c,i,v)=>v[i^1]??c).join``).join`\n`)
