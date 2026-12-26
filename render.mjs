import fs from "node:fs";
const input=JSON.parse(fs.readFileSync(0,"utf8"));
const weeks=input.data.user.contributionsCollection.contributionCalendar.weeks.slice(-16);
const days=weeks.flatMap(w=>w.contributionDays);
if(weeks.length!==16||days.length<106||days.some(d=>!Number.isInteger(d.contributionCount)||d.contributionCount<0||!/^\d{4}-\d\d-\d\d$/.test(d.date))) throw Error("Invalid calendar");
const sum=days.reduce((n,d)=>n+d.contributionCount,0);
const label=d=>new Date(d.date+"T00:00Z").toLocaleDateString("en-US",{timeZone:"UTC",month:"short",day:"numeric"});
for(const dark of [false,true]){
 const ink="#fff", muted="#c2eaff";
 const parts=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 455" width="920" height="455">'];
 parts.push(`<defs><clipPath id="c"><rect width="920" height="455" rx="16"/></clipPath></defs><g clip-path="url(#c)"><image href="data:image/jpeg;base64,${fs.readFileSync('assets/pingtan.jpg').toString('base64')}" width="920" height="455" preserveAspectRatio="xMidYMid slice"/><rect width="920" height="455" fill="#00142e" opacity=".54"/></g>`);
 function text(x,y,t,size=23,color=muted,anchor="start"){
 parts.push(`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-family="Arial,sans-serif" text-anchor="${anchor}">${t}</text>`)}
 text(24,44,"CONTRIBUTIONS",22,ink);
 text(24,93,sum,46,ink);
 text(894,44,label(days[0])+" – "+label(days.at(-1))+"  /  16 weeks",22,muted,"end");
 for(let i=0;i<16;i++)for(let j=0;j<7;j++){
 const d=weeks[i].contributionDays[j];
 if(!d)continue;
 const n=d.contributionCount,x=284+37*(i-j),y=166+12*(i+j),h=n?Math.min(y-108,Math.round(5+24*Math.log1p(n))):0;
 const a=n>=30?["#ffe1bd","#ffb48e","#c66b5c","#183553"]:dark?["#c5fcff","#51c9e9","#1d6799","#103154"]:["#e1f6ff","#92cef6","#426aa0","#16365d"];
 parts.push(`<g transform="translate(${x} ${y})"><title>${d.date} · ${n}</title>`);
 if(n)parts.push(`<path fill="${a[1]}" d="M-35 0l35 11.5v-${h}l-35 -11.5Z"/><path fill="${a[2]}" d="M35 0L0 11.5v-${h}l35 -11.5Z"/>`);
 parts.push(`<path transform="translate(0 -${h})" fill="${n?a[0]:a[3]}" stroke="${n?ink:"none"}" stroke-opacity=".25" d="M-35 0L0 -11.5 35 0 0 11.5Z"/></g>`);
 }
 text(24,428,days.filter(d=>d.contributionCount).length+" active days");
 parts.push(`<text x="894" y="428" text-anchor="end" font-family="Arial,sans-serif" font-size="18.4" letter-spacing="1.84" font-weight="600" fill="white" stroke="#071425" stroke-opacity=".5" stroke-width="1.84" paint-order="stroke">PINGTAN</text>`);
 parts.push("</svg>");
 fs.writeFileSync(dark?"assets/dark.svg":"assets/light.svg",parts.join("\n"));
}

