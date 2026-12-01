import sharp from 'sharp';
const fs=process.argv.slice(3);const W=320,H=170,c=[];
for(const [i,f] of fs.entries()){c.push({input:await sharp(f).resize(W-20,H-20,{fit:'contain',background:'#777'}).png().toBuffer(),left:(i%2)*W+10,top:Math.floor(i/2)*H+10});}
await sharp({create:{width:W*2,height:H*Math.ceil(fs.length/2),channels:3,background:'#777'}}).composite(c).png().toFile(process.argv[2]);
