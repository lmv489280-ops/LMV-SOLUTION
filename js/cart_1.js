import { Utils } from './utils.js';
const SCHEMA_VERSION=1;
function validateRecord(r){ return r&&typeof r.id==='string'&&typeof r.value==='string'&&r.value.length<=200; }
export const Cart={
  load(){
    const data=Utils.storage.get('cart',{v:SCHEMA_VERSION,records:[]});
    if(!data||data.v!==SCHEMA_VERSION||!Array.isArray(data.records)) return [];
    return data.records.filter(validateRecord);
  },
  save(records){
    const safe=records.filter(validateRecord).slice(0,20);
    Utils.storage.set('cart',{v:SCHEMA_VERSION,records:safe});
  },
  add(prestation){
    const records=this.load();
    if(records.some(r=>r.value===prestation)) return records;
    const id=crypto.randomUUID?crypto.randomUUID():String(Date.now());
    records.push({id,value:prestation});
    this.save(records); return records;
  },
  remove(id){
    const records=this.load().filter(r=>r.id!==id);
    this.save(records); return records;
  },
  clear(){ Utils.storage.remove('cart'); return []; }
};
