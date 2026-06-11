
export function battle(p){
const e=20+p.level*10;
if(Math.random()>0.4){p.xp+=15;p.gold+=20;return 'Victoria';}
p.hp-=10+Math.floor(Math.random()*10);
return 'Derrota parcial';
}