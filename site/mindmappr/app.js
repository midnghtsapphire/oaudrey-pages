const $=s=>document.querySelector(s)
const roles=['Planner','Coder','Tester','Reviewer']
const paths=['M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4','M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18','M8 3h8M10 3v6L3 20q0 1 2 1h14q2 0 2-1L14 9V3M7 14h10','M20 11a9 9 0 1 1-9-9 9 9 0 0 1 9 9M17 17l5 5M7 11l3 3 5-6']
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'
const work=[
['Map the request','The planner breaks a feature into tasks and defines what success looks like before coding begins.'],
['Implement the change','The coder turns the plan into a focused change that a teammate can inspect.'],
['Check the behavior','The tester checks the expected result and looks for edge cases that might break it.'],
['Prepare for human review','The reviewer summarizes the changes, flags open questions, and prepares a pull request for your decision.']]
const tasks=[
['Add dark mode','Build a theme switch that remembers your preference across visits.',
'Add a light / dark toggle.\nSave the chosen theme.\nRestore it on the next visit.',
'function setTheme(theme) {\n  document.body.dataset.theme = theme;\n  localStorage.setItem("theme", theme);\n}\nsetTheme(localStorage.getItem("theme") || "light");',
'✓ First visit uses light mode\n✓ Toggle sets dark mode\n✓ Reload keeps dark mode',
'Sample PR · Remember color theme\n3 checks passed\nReview contrast in both themes before merging.'],
['Fix a cart bug','Prevent a shopping cart from showing a negative item count.',
'Reproduce a double decrement at 1.\nClamp the item count at zero.',
'function removeOne(count) {\n  return Math.max(0, count - 1);\n}',
'✓ 2 items → 1 item\n✓ 1 item → 0 items\n✓ 0 items → 0 items',
'Sample PR · Guard cart quantity\n3 checks passed\nConfirm whether empty rows should disappear.'],
['Expand test coverage','Check a search filter against mixed case, extra spaces, and empty queries.',
'Define expected search behavior.\nAdd regression tests for three inputs.',
'const items = ["Blue", "Red"];\nconst search = q => items.filter(item =>\n  item.toLowerCase().includes(\n    q.trim().toLowerCase()\n  )\n);',
'✓ "BLUE" matches Blue\n✓ " red " matches Red\n✓ "" returns both items',
'Sample PR · Search regression tests\n3 checks passed\nConfirm how accented characters should match.']]
function selectAgent(i){
 document.querySelectorAll('.flow button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 $('#role').textContent=work[i][0];$('#description').textContent=work[i][1];$('#sample').textContent='// Dark mode example\n'+tasks[0][i+2]
}
roles.forEach((name,i)=>{let b=document.createElement('button');b.innerHTML=icon(i)+name;b.onclick=()=>selectAgent(i);$('.flow').append(b)})
selectAgent(0)
tasks.forEach(([name,desc],i)=>{let b=document.createElement('button');b.innerHTML=icon(i)+'<strong>'+name+'</strong><p>'+desc+'</p><span>Try demo</span>';b.onclick=()=>demo(i);$('.cases').append(b)})
const panel=$('#panel'),content=$('#content')
function show(label,title,body){
 content.innerHTML='<div class="label">'+label+'</div><h2 id="title" tabindex="-1">'+title+'</h2>'+body
 if(!panel.open)panel.showModal()
 $('#title').focus();panel.scrollTop=0
}
function demo(i=0,step=0){
 show('Interactive demo · Simulation',tasks[i][0],'<label>Sample task<select>'+tasks.map(([t],j)=>'<option '+(i===j?'selected':'')+'>'+t+'</option>').join('')+'</select></label><progress max="4" value="'+(step+1)+'"></progress><h3>'+roles[step]+' · '+(step+1)+' of 4</h3><p>'+work[step][1]+'</p><pre></pre><div class="actions"><button class="secondary" id="back">'+(step?'Back':'Close')+'</button><button id="next">'+(step===3?'Create a brief':'Next · '+roles[step+1])+'</button></div>')
 $('select').onchange=e=>demo(e.target.selectedIndex)
 $('dialog pre').textContent=tasks[i][step+2]
 $('#back').onclick=()=>step?demo(i,step-1):panel.close()
 $('#next').onclick=()=>step===3?brief(i):demo(i,step+1)
}
let draft=['Feature','',''],url
function brief(i){
 if(i!==undefined)draft=[['Feature','Bug fix','Test coverage'][i],tasks[i][1],tasks[i][4].replaceAll('✓ ','')]
 show('Project setup','Create a brief','<p>Create a project brief for your coding agents. No code runs here.</p><form><label>Task type<select><option>Feature</option><option>Bug fix</option><option>Test coverage</option></select></label><label>What should the agents build?<textarea required maxlength="1200" placeholder="Add a dark mode switch to my dashboard"></textarea></label><label>How will you know it works?<textarea required maxlength="1200" placeholder="The chosen theme survives a reload"></textarea></label><button>Create brief</button></form>')
 const fields=[...document.querySelectorAll('form select,textarea')]
 fields.forEach((f,j)=>{f.value=draft[j];f.oninput=()=>{draft[j]=f.value;f.setCustomValidity(f.value.trim()?'':'Please enter a description.')}})
 $('form').onsubmit=e=>{
 e.preventDefault()
 const text=['# Mindmappr-bot · '+draft[0],'## Goal',draft[1],'## Acceptance criteria',draft[2],'## Agent assignments','- Planner — '+({'Feature':'Identify affected components and dependencies.','Bug fix':'Reproduce the failure and isolate its cause.','Test coverage':'Map existing coverage and identify missing cases.'})[draft[0]]+'\n- Coder — Prepare the smallest change that meets the goal.\n- Tester — Verify each acceptance criterion and record failures.\n- Reviewer — Summarize the diff, test evidence, and remaining risks.','## Release decision','Wait for human approval before merging.'].join('\n\n')
 show('Project setup','Your project brief','<pre></pre><div class="actions"><button class="secondary">Edit</button><a class="download" download="mindmappr-brief.md">Download brief</a></div>')
 $('dialog pre').textContent=text
 if(url)URL.revokeObjectURL(url)
 url=URL.createObjectURL(new Blob([text],{type:'text/markdown'}));$('.download').href=url
 $('dialog .secondary').onclick=()=>brief()
 }
}
$('.demo').onclick=()=>demo()
document.querySelectorAll('.start').forEach(b=>b.onclick=()=>brief())
$('.close').onclick=()=>panel.close()
const menu=$('#menu')
function toggle(open){$('#nav').classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
