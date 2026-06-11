
import {createWorld} from './world.js';
import {createPlayer} from './player.js';
import {battle} from './combat.js';
import {story} from './story.js';
import {save,load} from './save.js';

const state=load()||{world:createWorld(),player:createPlayer(),log:['Comienza la aventura.']};

const top=document.getElementById('top');
const map=document.getElementById('map');
const storyBox=document.getElementById('story');
const actions=document.getElementById('actions');

function render(){
top.innerHTML=`Nivel ${state.player.level} | HP ${state.player.hp} | Oro ${state.player.gold} | Día ${state.world.day}`;
map.innerHTML='<b>Ciudades:</b> '+state.world.cities.join(', ');
storyBox.textContent=state.log.join('\n\n');
actions.innerHTML='';

addBtn('Explorar',()=>{
 state.log.push(story());
 state.world.day++;
 save(state); render();
});

addBtn('Combatir',()=>{
 state.log.push(battle(state.player));
 if(state.player.xp>=30){state.player.level++;state.player.xp=0;state.log.push('Subes de nivel');}
 save(state); render();
});

addBtn('Entrenar',()=>{
 state.player.skills.strength++;
 state.log.push('Tu fuerza aumenta.');
 save(state); render();
});

addBtn('Tomar misión',()=>{
 const q='Misión '+(state.world.quests.length+1);
 state.world.quests.push(q);
 state.log.push('Nueva misión: '+q);
 save(state); render();
});

addBtn('Inventario',()=>{
 state.log.push('Inventario: '+state.player.inventory.join(', '));
 render();
});
}

function addBtn(t,fn){const b=document.createElement('button');b.textContent=t;b.onclick=fn;actions.appendChild(b);}
render();
