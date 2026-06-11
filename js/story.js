
const ev=[
'Una facción solicita ayuda.',
'Descubres una ruina ancestral.',
'Un noble desaparece.',
'Aparece un portal extraño.'
];
export const story=()=>ev[Math.floor(Math.random()*ev.length)];
