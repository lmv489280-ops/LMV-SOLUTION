export const Security = {
  escapeHTML(str){
    if(typeof str!=='string') return '';
    const div=document.createElement('div');
    div.textContent=str;
    return div.innerHTML;
  },
  sanitize(input,maxLen=500){
    if(typeof input!=='string') return '';
    let s=input.trim().slice(0,maxLen);
    s=s.replace(/[\x00-\x1F\x7F]/g,'').normalize('NFC');
    return s;
  },
  isValidEmail(email){
    const re=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return re.test(email)&&email.length<=254;
  },
  isValidPhone(phone){
    const digits=phone.replace(/\D/g,'');
    return digits.length>=9&&digits.length<=15;
  },
  isValidCommune(v){
    return typeof v==='string'&&v.trim().length>=2&&v.trim().length<=100;
  },
  safeParse(json,fallback=null){
    try{
      const parsed=JSON.parse(json);
      if(parsed===null||typeof parsed!=='object') return fallback;
      return parsed;
    }catch{ return fallback; }
  },
  buildWhatsAppLink(number,message){
    const clean=number.replace(/\D/g,'');
    const enc=encodeURIComponent(message.slice(0,1500));
    return `https://wa.me/${clean}?text=${enc}`;
  },
  secureExternalLink(a){
    a.setAttribute('rel','noopener noreferrer');
    a.setAttribute('target','_blank');
  }
};
