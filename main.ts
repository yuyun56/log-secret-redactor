import {readFileSync,readdirSync,writeFileSync,mkdirSync} from 'fs';
let buf,fromFile='';
try{buf=readFileSync(0);}catch{buf=Buffer.alloc(0);}
if(!buf.length){try{const f=readdirSync('/input').filter(x=>x.endsWith('.in')).sort()[0];if(f){fromFile=f;buf=readFileSync('/input/'+f);}}catch{}}
let s=buf.toString('latin1');
s=s.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g,'[KEY]');
if(s.includes('@'))s=s.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,'[EMAIL]');
s=s.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g,'[CARD]');
if(fromFile){try{mkdirSync('/output',{recursive:true});writeFileSync('/output/'+fromFile.slice(0,-3)+'.out',s,'latin1');}catch{}}
process.stdout.write(Buffer.from(s,'latin1'));
