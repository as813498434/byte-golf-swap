import F from"fs"
let p="/input/",[n]=F.readdirSync(p)
let s=`${F.readFileSync(p+n)}`.replace(/([^\n])([^\n])/gu,"$2$1")
F.writeFileSync("/output/"+n.replace(/\.in$/,".out"),s)
