const CONFIG={
predictEndpoint:'',
waitlistEndpoint:'',
demoThresholdTCO2e:400
};
const $=id=>document.getElementById(id);

const menu=$('menu'),links=$('links');
menu.addEventListener('click',()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')}));

const tabs=[...document.querySelectorAll('[role=tab]')];
function selectTab(t,focus){
tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$(x.getAttribute('aria-controls')).classList.toggle('on',on)});
if(focus)t.focus();
}
tabs.forEach((t,i)=>{
t.addEventListener('click',()=>selectTab(t));
t.addEventListener('keydown',ev=>{
const k=ev.key;let n=null;
if(k==='ArrowRight')n=tabs[(i+1)%tabs.length];
else if(k==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];
else if(k==='Home')n=tabs[0];
else if(k==='End')n=tabs[tabs.length-1];
if(n){ev.preventDefault();selectTab(n,true)}
});
});

async function predictEmissions(input){
if(CONFIG.predictEndpoint){
const res=await fetch(CONFIG.predictEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(input)});
if(!res.ok)throw new Error('Prediction service returned '+res.status);
const data=await res.json();
if(typeof data.predicted_tco2e!=='number')throw new Error('Unexpected response from prediction service');
return{value:data.predicted_tco2e,source:'backend model API'};
}
const v=(input.production_tonnes*0.35+input.energy_mwh*0.42+input.export_distance_km*0.02)/1000*10;
return{value:v,source:'placeholder formula (demo only, not a trained model)'};
}

const fields=[['d1','e1','Production','production_tonnes'],['d2','e2','Energy','energy_mwh'],['d3','e3','Export distance','export_distance_km']];
$('pf').addEventListener('submit',async ev=>{
ev.preventDefault();
const out=$('result'),btn=$('calc');
const input={};let valid=true;
fields.forEach(([id,eid,label,key])=>{
const el=$(id),raw=el.value.trim(),n=Number(raw);
let msg='';
if(raw==='')msg=label+' is required.';
else if(!Number.isFinite(n))msg='Enter a valid number.';
else if(n<0)msg=label+' cannot be negative.';
else if(n>1e9)msg='Value is too large.';
$(eid).textContent=msg;el.setAttribute('aria-invalid',msg?'true':'false');
if(msg)valid=false;else input[key]=n;
});
if(!valid){out.hidden=true;return}
btn.disabled=true;btn.textContent='Calculating...';
out.hidden=false;out.className='result';out.replaceChildren();
try{
const r=await predictEmissions(input);
const over=r.value>CONFIG.demoThresholdTCO2e;
out.className='result '+(over?'warn':'ok');
const val=document.createElement('div');val.className='val';
val.textContent=r.value.toFixed(1)+' ';
const u=document.createElement('small');u.textContent='tCO₂e (illustrative)';val.appendChild(u);
const st=document.createElement('div');st.className='st';
st.textContent=over?'⚠ Above the demo threshold of '+CONFIG.demoThresholdTCO2e+' tCO₂e. In a real product this would flag possible misalignment with SDGs 9, 12 and 13.':'✓ Below the demo threshold of '+CONFIG.demoThresholdTCO2e+' tCO₂e.';
const src=document.createElement('div');src.className='src';
src.textContent='Source: '+r.source+'. The threshold is arbitrary and for demonstration only, not a scientific limit.';
out.append(val,st,src);
}catch(err){
out.className='result warn';out.textContent='Could not get a prediction: '+err.message;
}finally{btn.disabled=false;btn.textContent='Predict emissions'}
});

const wf=$('wl'),wbtn=$('wbtn'),ws=$('wstatus');
if(!CONFIG.waitlistEndpoint)$('demonote').hidden=false;
function status(cls,msg){ws.hidden=false;ws.className='wstatus '+cls;ws.textContent=msg}
function setErr(id,eid,msg){const el=$(id);$(eid).textContent=msg;el.setAttribute('aria-invalid',msg?'true':'false');return !msg}
let busy=false;
wf.addEventListener('submit',async ev=>{
ev.preventDefault();
if(busy)return;
const name=$('n').value.trim(),email=$('em').value.trim().toLowerCase(),role=$('r').value;
let ok=true;
ok=setErr('n','en',name.length<2?'Please enter your full name (at least 2 characters).':/[0-9<>]/.test(name)?'Name should not contain numbers or symbols.':'')&&ok;
ok=setErr('em','ee',!email?'Email is required.':/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)?'':'Please enter a valid email, e.g. name@example.com.')&&ok;
ok=setErr('r','er',role?'':'Please select your role.')&&ok;
if(!ok){ws.hidden=true;return}
busy=true;wbtn.disabled=true;wbtn.textContent='Submitting...';
try{
if(!CONFIG.waitlistEndpoint){
status('info','Demo mode: your details passed validation but were not saved, because no backend is connected yet.');
}else{
const res=await fetch(CONFIG.waitlistEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,role})});
if(!res.ok)throw new Error('Server returned '+res.status);
status('ok','Thank you, '+name.split(' ')[0]+'! You are on the OmniScope AI waitlist.');
wf.reset();
}
}catch(err){
status('err2','Sorry, we could not add you to the waitlist. Please try again later. ('+err.message+')');
}finally{busy=false;wbtn.disabled=false;wbtn.textContent='Join waitlist'}
});
