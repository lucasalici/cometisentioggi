// Rigenera icone e anteprima social. Uso: npm install puppeteer-core; CHROME=/percorso/di/chrome node strumenti/genera_icone.js
const P=require("puppeteer-core"),fs=require("fs");
const rings=(x,y,r,dots)=>[[1.42,"#F78FC0"],[1.31,"#FFE7C7"],[1.21,"#3FA796"],[1.11,"#E9446A"],[1.03,"#FFE7C7"]].map(([k,c])=>`<circle cx="${x}" cy="${y}" r="${r*k}" fill="${c}"/>`).join("")+(dots?Array.from({length:36},(_,i)=>{const a=i/36*6.2832;return`<circle cx="${x+Math.cos(a)*r*1.26}" cy="${y+Math.sin(a)*r*1.26}" r="${r*.02}" fill="#2D0E22"/>`}).join(""):"");
const hole=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#2D0E22"/>`;
const str=(x,h,gap,w,n)=>Array.from({length:n},(_,i)=>`<path d="M${x+(i-(n-1)/2)*gap} 0V${h}" stroke="#FFF6E6" stroke-width="${w-i*w*.09}"/>`).join("");
// icona: r = raggio del foro; tonda per il browser, piena per telefono
const icon=(r,round)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${round?'<clipPath id="c"><rect width="512" height="512" rx="116"/></clipPath><g clip-path="url(#c)">':"<g>"}<rect width="512" height="512" fill="#FFB52E"/>${[[1.4,"#E9446A"],[1.2,"#FFE7C7"]].map(([k,c])=>`<circle cx="256" cy="256" r="${r*k}" fill="${c}"/>`).join("")}${hole(256,256,r)}${str(256,512,r*.52,r*.13,4)}</g></svg>`;
const body="M600 -330C870 -330 960 -150 900 40C850 180 1010 260 1060 420C1110 640 900 800 600 800C300 800 90 640 140 420C190 260 350 180 300 40C240 -150 330 -330 600 -330Z";
const og=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630"><rect width="1200" height="630" fill="#FF8A3D"/><path d="${body}" fill="#FFB52E" stroke="#E9446A" stroke-width="56"/>${rings(600,315,208,1)}${str(600,630,72,8,6)}${hole(600,315,208)}<g fill="#FFE7C7" font-family="Young Serif" font-size="86" text-anchor="middle"><text x="600" y="256">Come</text><text x="600" y="344">ti senti</text><text x="600" y="432">oggi?</text></g></svg>`;
(async()=>{const b=await P.launch({executablePath:process.env.CHROME||"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox"]});const p=await b.newPage();
const shot=async(svg,w,h,f,t)=>{const T=svg.includes("<text");await p.setViewport({width:w,height:h});await p.setContent(`${T?'<link href="https://fonts.googleapis.com/css2?family=Young+Serif" rel="stylesheet">':""}<style>body{margin:0}svg{display:block;width:${w}px;height:${h}px}</style>${svg}`,{waitUntil:T?"networkidle0":"load"});if(T)await p.evaluate(()=>document.fonts.load('86px "Young Serif"').then(f=>{if(!f.length)throw Error("font")}));await p.screenshot({path:f,omitBackground:!!t})};
fs.writeFileSync(__dirname+"/../sito/icona.svg",icon(158,1));
await shot(og,1200,630,__dirname+"/../sito/anteprima.png");
await shot(icon(158,1),48,48,__dirname+"/../sito/icona-48.png",1);
await shot(icon(150),180,180,__dirname+"/../sito/icona-180.png");
await shot(icon(150),192,192,__dirname+"/../sito/icona-192.png");
await shot(icon(140),512,512,__dirname+"/../sito/icona-512.png");
await b.close()})();
