const $=s=>document.querySelector(s);
const menu=$('#menu');
function toggle(open){$('#nav').classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const brief=()=>['# Project', $('#goal').value.trim(),'## Acceptance criteria',$('#checks').value.trim()].join('\n\n');
const target=()=>$('#destination').value==='host'?'https://mind-mappr.com':'http://127.0.0.1:3005';
const notice=$('#notice'),send=$('#send');
let tab=null,timer;
function reset(){
  clearTimeout(timer);tab=null;send.hidden=true;notice.textContent='';
  $('#hint').textContent=$('#destination').value==='host'?'Hosted service awaiting restoration. Use a local server or save your brief if sign-in is unavailable.':'Requires the updated Mindmappr app running on this computer. Your draft stays here until you send it.';
}
$('#destination').onchange=reset;reset();
function valid(){
  for(const el of [$('#goal'),$('#checks')]){
    el.setCustomValidity(el.value.trim()?'':'Enter a description.');
    el.oninput=()=>el.setCustomValidity('');
  }
  return $('#project').reportValidity();
}
$('#project').onsubmit=e=>{
  e.preventDefault();if(!valid())return;
  reset();tab=window.open(target()+'/mindmappr/factory.html','_blank');
  if(!tab){notice.textContent='The new tab was blocked. Allow pop-ups or save your brief.';return}
  notice.textContent='Sign in in the new tab, then return here. Your brief has not been sent.';
  timer=setTimeout(()=>{notice.textContent='Waiting for sign-in. If the server is unavailable, save your brief and reconnect later.'},15000);
};
window.addEventListener('message',e=>{
  if(!tab||e.source!==tab||e.origin!==target()||e.data?.type!=='mindmappr-ready')return;
  clearTimeout(timer);send.hidden=false;notice.textContent='Factory tab ready. Review your brief before sending it to '+target()+'.';
});
send.onclick=()=>{
  if(!valid()||send.hidden)return;
  if(!tab||tab.closed){reset();notice.textContent='Reconnect to Mindmappr first.';return}
  tab.postMessage({type:'mindmappr-brief',brief:brief()},target());
  tab.focus();reset();notice.textContent='Check the brief in the Mindmappr tab and approve there. If it is missing, use Save brief and import the file.';
};
$('#save').onclick=()=>{
  const a=document.createElement('a');a.download='mindmappr-brief.md';
  a.href=URL.createObjectURL(new Blob([brief()],{type:'text/markdown'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),15000);
};
