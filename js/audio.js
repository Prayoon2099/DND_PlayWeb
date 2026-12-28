/* เสียงทั้งหมด (สังเคราะห์จากโค้ด ไม่ใช้ไฟล์) ใช้ร่วมกันทุกเกม */
let ac=null,master=null,noiseBuf=null,ambStop=null,ambName='none',vol=.7;
function enableSound(){
 if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();master=ac.createGain();master.gain.value=vol;master.connect(ac.destination);
  noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
 ac.resume();ambName=null;setAmb(S.amb);
 $('soundBtn').textContent=$('pSound').textContent='เสียงเปิดแล้ว';
}
function tone(f,dur,{type='sine',gain=.2,to,at=0,out}={}){const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(out||master);o.start(t);o.stop(t+dur+.05)}
function noise(dur,{f=1000,to,q=1,type='bandpass',gain=.3,at=0,out}={}){const t=ac.currentTime+at,s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;s.loop=true;fl.type=type;fl.Q.value=q;fl.frequency.setValueAtTime(f,t);if(to)fl.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl).connect(g).connect(out||master);s.start(t);s.stop(t+dur+.05)}
function playSfx(k){if(!ac)return;
 if(k==='sword'){noise(.25,{f:5000,to:900,q:3,gain:.5});tone(1800,.35,{type:'triangle',gain:.12,to:1500,at:.08})}
 if(k==='hit'){tone(140,.25,{gain:.6,to:40});noise(.12,{f:700,gain:.4})}
 if(k==='door'){tone(90,1.1,{type:'sawtooth',gain:.12,to:150});tone(60,.3,{gain:.6,to:35,at:1.1})}
 if(k==='roar'){tone(150,1.4,{type:'sawtooth',gain:.25,to:60});noise(1.4,{f:400,to:150,gain:.6})}
 if(k==='magic'){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.7,{gain:.13,at:i*.09}))}
 if(k==='thunder'){noise(.15,{type:'highpass',f:2000,gain:.5});noise(2.6,{type:'lowpass',f:500,to:60,gain:1,at:.08})}
 if(k==='coin'){tone(1568,.12,{type:'square',gain:.08});tone(2093,.45,{type:'square',gain:.08,at:.09})}
 if(k==='bell'){[1,2.76,5.4].forEach((m,i)=>tone(330*m,2.5-i*.6,{gain:.2/(i+1)}))}
 if(k==='boom'){noise(1.2,{type:'lowpass',f:1200,to:50,gain:1});tone(80,.9,{gain:.7,to:25})}
}
function setAmb(k){
 if(!ac||k===ambName)return; ambName=k; if(ambStop){ambStop();ambStop=null} if(!k||k==='none')return;
 const out=ac.createGain();out.connect(master);const srcs=[],timers=[];
 const bed=(type,f,g,q=.7)=>{const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),gg=ac.createGain();s.buffer=noiseBuf;s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;gg.gain.value=g;s.connect(fl).connect(gg).connect(out);s.start();srcs.push(s);return gg};
 const every=(ms,fn)=>timers.push(setInterval(fn,ms));
 const lfo=(g,rate,depth)=>{const o=ac.createOscillator(),a=ac.createGain();o.frequency.value=rate;a.gain.value=depth;o.connect(a).connect(g.gain);o.start();srcs.push(o)};
 if(k==='rain'){bed('highpass',1500,.12);bed('lowpass',400,.15)}
 if(k==='sea'){lfo(bed('lowpass',600,.25),.12,.2)}
 if(k==='forest'){lfo(bed('lowpass',500,.08),.1,.05);every(1400,()=>{if(Math.random()<.6){const f=2200+Math.random()*1800;tone(f,.1,{gain:.05,to:f*1.3,out});tone(f*1.1,.12,{gain:.04,to:f*.8,at:.13,out})}})}
 if(k==='fire'){bed('lowpass',250,.3);every(120,()=>{if(Math.random()<.5)noise(.03,{f:1500+Math.random()*3000,gain:.15,out})})}
 if(k==='dungeon'){[55,82.6].forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.12;o.connect(g).connect(out);o.start();srcs.push(o)});every(2300,()=>tone(900+Math.random()*500,.18,{gain:.09,to:400,out}))}
 if(k==='tavern'){bed('lowpass',300,.07);const m=[294,370,440,370,494,440,370,330];let i=0;every(320,()=>{tone(m[i%8],.3,{type:'triangle',gain:.1,out});if(i%4===0)tone(147,.6,{type:'triangle',gain:.1,out});i++})}
 if(k==='battle'){let i=0;every(230,()=>{const p=i++%8;if([0,3,4,6].includes(p)){tone(p?95:120,.22,{gain:.5,to:40,out});noise(.08,{f:300,gain:.2,out})}})}
 ambStop=()=>{timers.forEach(clearInterval);srcs.forEach(s=>s.stop());out.disconnect()};
}
