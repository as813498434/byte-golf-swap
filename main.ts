import F from"fs";let p="/input/",[n]=F.readdirSync(p);F.writeFileSync("/output/"+n.replace(/\.in$/,".out"),`${F.readFileSync(p+n)}`.replace(/([^\n])([^\n])/gu,"$2$1"))
