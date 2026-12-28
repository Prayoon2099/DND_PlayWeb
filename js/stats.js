/* ค่าสถานะตัวละคร (ใช้ร่วมกันทุกเกม) */
const STATS={str:'STR',dex:'DEX',con:'CON',int:'INT',wis:'WIS',cha:'CHA'};
const STAT_NAMES={str:'Strength',dex:'Dexterity',con:'Constitution',int:'Intelligence',wis:'Wisdom',cha:'Charisma'};

/* ตัวบวกลบตามกติกา DnD: 10-11 = 0, ทุก ๆ 2 แต้ม = ±1
   ถ้าอยากบวกค่าตรง ๆ แทน ให้เปลี่ยนเป็น  const modifier=score=>score; */
const modifier=score=>Math.floor((score-10)/2);
const signed=n=>(n<0?'−':'+')+Math.abs(n);

const toStat=v=>Math.max(1,Math.min(30,Math.round(+v)||10));
const statsFor=c=>Object.fromEntries(Object.keys(STATS).map(s=>[s,toStat(c&&c.stats&&c.stats[s])]));
