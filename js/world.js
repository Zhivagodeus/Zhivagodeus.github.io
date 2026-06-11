
export function createWorld(){
const cities=['Aldoria','Varkesh','Eldrun','Nemor'];
return {
day:1,
cities,
factions:{Imperio:0,Rebeldes:0,Gremio:0},
boss:{name:'Varkor',hp:300},
quests:[]
};
}