import { CONFIG } from './config.js';
import { Security } from './security.js';
import { Utils } from './utils.js';
const SERVICE_KB={
  nettoyage:{label:'Nettoyage exterieur',kw:['nettoy','mousse','karcher','facade','terrasse'],text:'Nettoyage exterieur, a partir de 70 \u20AC : allees, cours, terrasses, facades.'},
  broyage:{label:'Evacuation avec broyage',kw:['broy','evacuation','dechet'],text:'Evacuation avec broyage, a partir de 90 \u20AC : broyage sur place et valorisation.'},
  elagage:{label:'Elagage & abattage',kw:['elag','abattage','arbre','souche'],text:'Elagage et abattage sur devis : securise, evacuation incluse.'},
  terrassement:{label:'Terrassement',kw:['terrass','nivel','tranchee'],text:'Terrassement sur devis : selon terrain et acces.'},
  tonte:{label:'Tonte de pelouse',kw:['tonte','tondre','pelouse','gazon'],text:'Tonte a partir de 30 \u20AC : tonte soignee, de-broussaillage.'},
  haies:{label:'Taille de haies',kw:['haie','thuya','laurier','cypres'],text:'Taille de haies a partir de 8,75 \u20AC / ml.'}
};
const INTENTS=[
  {id:'hello',kw:['bonjour','bonsoir','salut'],w:2},
  {id:'devis',kw:['devis','estimation','rdv','rendez vous'],w:3},
  {id:'prix',kw:['prix','tarif','combien','budget'],w:3},
  {id:'zone',kw:['zone','ile de france','paris','val d oise'],w:2},
  {id:'contact',kw:['contact','telephone','tel','email','whatsapp'],w:3}
];
function findServices(n){ return Object.entries(SERVICE_KB).filter(([,v])=>v.kw.some(k=>n.includes(k))).map(([id])=>id); }
function estimateHedge(n){
  const m=n.match(/(\d+(?:[.,]\d+)?)\s*(?:m\b|metres?|ml\b)/);
  if(m&&/haie|thuya|laurier|cypres|tailler/.test(n)){
    const len=parseFloat(m[1].replace(',','.'));
    return `Pour environ ${len} m de haie, comptez a partir de ${Utils.euro(len*8.75)} (8,75 \u20AC / ml). Devis gratuit.`;
  } return null;
}
export function createChatbot(){
  let flow=null;
  function startFlow(){
    return {flow:{step:'presta',data:{}},text:'Avec plaisir ! Je prepare votre devis en 5 questions. Quelle prestation souhaitez-vous ?',quick:['Taille de haies','Elagage & abattage','Tonte de pelouse','Nettoyage exterieur','Terrassement','Evacuation avec broyage','Annuler']};
  }
  function respond(rawInput){
    const input=Security.sanitize(rawInput,300);
    const n=Utils.normalize(input);
    if(!n) return {text:'Pouvez-vous reformuler ?',quick:['Vos tarifs','Demander un devis']};
    if(flow){
      if(/^(annuler|stop|quitter)/.test(n)){ flow=null; return {text:'C est note, j annule. Je reste disponible.',quick:['Vos tarifs','Demander un devis']}; }
      const d={...flow.data};
      if(flow.step==='presta'){
        const ids=findServices(n);
        if(!ids.length&&!/creation|autre|jardin/.test(n)) return {text:'Je n ai pas reconnu la prestation. Choisissez ci-dessous.',quick:['Taille de haies','Elagage & abattage','Tonte de pelouse','Nettoyage exterieur','Terrassement','Evacuation avec broyage','Annuler']};
        d.prestations=ids.length?ids.map(i=>SERVICE_KB[i].label):['Creation de jardin'];
        flow={step:'ville',data:d};
        return {text:`Tres bien : ${d.prestations.join(', ')}. Dans quelle commune ?`,quick:['Annuler']};
      }
      if(flow.step==='ville'){ if(n.length<2) return {text:'Indiquez la commune ?'}; d.ville=input; flow={step:'taille',data:d}; return {text:'Taille approximative ? (m2, metres de haie, arbres)',quick:['Je ne sais pas','Annuler']}; }
      if(flow.step==='taille'){ d.taille=input; flow={step:'nom',data:d}; return {text:'Merci. Votre nom ?',quick:['Annuler']}; }
      if(flow.step==='nom'){ d.nom=input; flow={step:'tel',data:d}; return {text:`Enchante ${d.nom.split(' ')[0]}. Votre telephone ?`,quick:['Annuler']}; }
      if(flow.step==='tel'){
        if(!Security.isValidPhone(input)) return {text:'Numero incomplet. Ex: 06 12 34 56 78'};
        d.tel=input;
        const msg=[`*Demande de devis - via site*`,'',`*Prestations:* ${d.prestations.join(', ')}`,`*Commune:* ${d.ville}`,`*Chantier:* ${d.taille}`,`*Nom:* ${d.nom}`,`*Tel:* ${d.tel}`].join('\n');
        flow=null;
        return {text:'Parfait ! WhatsApp s ouvre avec le recapitulatif.',actions:[{label:'Envoyer sur WhatsApp',href:Security.buildWhatsAppLink(CONFIG.WHATSAPP_NUMBER,msg),primary:true}],quick:['Autre question']};
      }
    }
    const est=estimateHedge(n);
    if(est) return {text:est,actions:[{label:'Ouvrir le devis',go:'devis'}],quick:['Demander un devis']};
    const svc=findServices(n);
    if(svc.length){ return {text:svc.map(i=>SERVICE_KB[i].text).join('\n\n'),actions:[{label:'Devis '+SERVICE_KB[svc[0]].label,go:'devis'}],quick:['Demander un devis','Vos tarifs']}; }
    let best=null,bestScore=0;
    for(const it of INTENTS){ const sc=it.kw.reduce((a,k)=>a+(n.includes(k)?it.w:0),0); if(sc>bestScore){ best=it; bestScore=sc; } }
    switch(best?.id){
      case 'hello': return {text:'Bonjour ! Assistant LMV : services, tarifs, zone, ou devis ?',quick:['Vos tarifs','Demander un devis','Zone','Contact']};
      case 'devis':{ const s=startFlow(); flow=s.flow; return s; }
      case 'prix': return {text:'Tarifs :\n- Nettoyage : des 70 \u20AC\n- Broyage : des 90 \u20AC\n- Tonte : des 30 \u20AC\n- Haies : des 8,75 \u20AC/ml\n- Elagage/terrassement : sur devis',actions:[{label:'Ouvrir le devis',go:'devis'}]};
      case 'zone': return {text:`Nous intervenons dans toute ${CONFIG.ZONE}.`,actions:[{label:'Devis',go:'devis'}]};
      case 'contact': return {text:`Joignable au ${CONFIG.PHONE_DISPLAY} ou ${CONFIG.EMAIL}`,actions:[{label:'WhatsApp',href:Security.buildWhatsAppLink(CONFIG.WHATSAPP_NUMBER,CONFIG.WHATSAPP_MESSAGE)},{label:'Appeler',href:`tel:+${CONFIG.WHATSAPP_NUMBER}`}]};
      default: return {text:'Je n ai pas bien compris. Reformulez ou choisissez ci-dessous.',quick:['Vos tarifs','Demander un devis','Zone']};
    }
  }
  return {respond,startFlow:()=>{flow=null; return startFlow();}};
}
