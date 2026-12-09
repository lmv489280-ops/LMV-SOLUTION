export const Utils = {
  euro(n){
    const num=Number(n);
    if(Number.isNaN(num)) return '';
    return num.toLocaleString('fr-FR',{minimumFractionDigits:num%1?2:0,maximumFractionDigits:2})+' \u20AC';
  },
  prefersReducedMotion(){
    return window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },
  storage:{
    get(k,fallback=null){
      try{
        const raw=localStorage.getItem(`lmv_${k}`);
        if(!raw) return fallback;
        return JSON.parse(raw);
      }catch{ return fallback; }
    },
    set(k,v){
      try{ localStorage.setItem(`lmv_${k}`,JSON.stringify(v)); return true; }catch{ return false; }
    },
    remove(k){ try{ localStorage.removeItem(`lmv_${k}`);}catch{} }
  },
  normalize(str){
    return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[']/g,' ').replace(/[^a-z0-9,.@ ]/g,' ').replace(/\s+/g,' ').trim();
  }
};
