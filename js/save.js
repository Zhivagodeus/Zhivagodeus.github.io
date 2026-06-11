
export const save=s=>localStorage.setItem('ci_v2',JSON.stringify(s));
export const load=()=>JSON.parse(localStorage.getItem('ci_v2'));
