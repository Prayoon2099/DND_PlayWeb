/* เครื่องมือวาดพื้นฐานบน canvas ขนาด 1600x900 */
const cv=$('cv'),g=cv.getContext('2d');
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const C=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const P=(pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill()};
const E=(x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
const L=(a,b,c,d,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
function sky(a,b){const gr=g.createLinearGradient(0,0,0,900);gr.addColorStop(0,a);gr.addColorStop(1,b);R(0,0,1600,900,gr)}
function glow(x,y,r,c){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');R(x-r,y-r,r*2,r*2,gr)}
function flame(x,y,s,t){glow(x,y-20*s,160*s,'rgba(255,150,40,.35)');[['#e2541e',1],['#f59a22',.7],['#ffe27a',.4]].forEach(([c,k],i)=>{const w=Math.sin(t*9+i*2+x)*7*s;P([[x-22*s*k,y],[x+w,y-75*s*k-Math.sin(t*13+i)*8*s],[x+22*s*k,y]],c);E(x,y,22*s*k,9*s*k,c)})}
function wrap(text,max){const seg=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('th',{granularity:'word'}).segment(text)].map(s=>s.segment):[...text];const out=[''];for(const w of seg){if(out[out.length-1]&&g.measureText(out[out.length-1]+w).width>max)out.push('');out[out.length-1]+=w}return out}
function bubble(x,y,text){g.font='28px "IBM Plex Sans Thai",sans-serif';const l=wrap(text,340),w=Math.max(...l.map(s=>g.measureText(s).width))+36,h=l.length*38+20;x=Math.max(w/2+8,Math.min(1592-w/2,x));y=Math.max(h+8,y);R(x-w/2,y-h,w,h,'#fbf7ea');P([[x-10,y],[x+10,y],[x,y+16]],'#fbf7ea');g.fillStyle='#221c14';g.textAlign='center';l.forEach((s,i)=>g.fillText(s,x,y-h+38+i*38))}
