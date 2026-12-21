const $=id=>document.getElementById(id),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),unique=i=>[...new Set(courses.map(c=>c[i]))].sort()
const icon='<svg width="19" height="21" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 3Q4 2 6 2H14Q16 2 16 3V20L10 16L4 20Z"/></svg>'
document.querySelector('.bookmark').innerHTML=icon
let saved=new Set(),only=false,cert='all',provider='',format='',limit=16,results=[]
try{saved=new Set(JSON.parse(localStorage.freebright||'[]'))}catch{}
const labels=['No certificate','Free certificate','Optional paid exam','Free statement'],keys=['none','free','paid','statement']
const options=(items,val)=>items.map(x=>'<option '+(x===val?'selected':'')+'>'+esc(x)+'</option>').join('')
$('subject').insertAdjacentHTML('beforeend',options(unique(2)))
const base=courses.length
for(const [section,sub,t,url,details,exam,subject] of resources)courses.push([t,exam||details,sub,url,0,section,subject||'',details])
function phase(c){
 const x=c[8]
 if(!/^20/.test(x))return x
 return Date.now()>Date.parse((x.includes('T')?x:x+'T23:59:59')+'+05:30')?'Closed':'Dated call'
}
for(const c of schemes){
 c[9]=phase(c)
 c[10]=c[1].includes('₹')?'Stipend listed':c[1]==='Unpaid'?'Unpaid':'Check terms'
}
courses.push(...schemes,...bilibili,...podcasts,...practice,...papers)
const searchText=courses.map(c=>[c[0],c[1],c[2],c[5],c[6],c[7],c[8],c[9],c[10],c[2]==='Computer Science'?'coding programming computer science':'',c[1]==='NPTEL'?'India SWAYAM':'',c[1]==='MIT OpenCourseWare'?'Massachusetts Institute of Technology':'',c[2]==='Mathematics'?'math maths':'',c[2]==='Law'?'legal':''].join(' ').toLowerCase())
function render(reset=true){
 if(reset)limit=16
 const words=$('query').value.toLowerCase().trim().split(/\s+/),subject=$('subject').value
 results=courses.map((_,i)=>i).filter(i=>{let c=courses[i];if(only)return saved.has(c[3])&&words.every(w=>searchText[i].includes(w))
 if(page!=='courses')return c[5]===page&&selectors.every(([id,col])=>!$(id).value||c[col]===$(id).value)&&words.every(w=>searchText[i].includes(w))
 return i<base&&(!subject||c[2]===subject)&&(!provider||provider===c[1])&&(!format||format===c[5])&&(cert==='all'||cert===keys[c[4]])&&words.every(w=>searchText[i].includes(w))})
 let sort=$('sort').selectedIndex
 if(sort){let col=sort===1?(page==='exams'?2:0):(page==='courses'||page==='exams'?1:2);results.sort((i,j)=>courses[i][col].localeCompare(courses[j][col]))}
 $('count').textContent=results.length.toLocaleString('en-US')+(only?' saved':'')+' '+(page==='documentaries'&&results.length!==1?'documentaries':(only?'item':sections[page][3])+(results.length===1?'':'s'))
 $('number').textContent=saved.size||''
 $('badge').textContent=[provider,format,['paid','statement'].includes(cert)].filter(Boolean).length||''
 $('reset').hidden=!(provider||format||subject||words[0]||cert!=='all'||selectors.some(([id])=>$(id).value))
 $('more').textContent='Show more';$('more').hidden=limit>=results.length
 $('saved').classList.toggle('active',only);$('explore').classList.toggle('active',!only)
 document.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('on',cert===b.dataset.tab);b.setAttribute('aria-pressed',cert===b.dataset.tab)})
 $('cards').innerHTML=results.slice(0,limit).map(card).join('')||'<div class="empty">'+(only&&!saved.size?'Your saved list is empty. Use any bookmark to save a resource here.':'No matches. Try a shorter search or clear the filters.')+'</div>'
}
function card(i){
 if(modern.includes(courses[i][5]))return modernCard(i);if(i>=base)return libraryCard(i);const [t,p,s,u,c,f,e]=courses[i]
 return `<article>${drawing(s)}<button class="save" data-id="${i}" aria-label="Save ${esc(t)}" aria-pressed="${saved.has(u)}">${icon}</button><div class="copy"><div class="meta">${esc(p==='YouTube'?e+' · YouTube':p)} · ${esc(s)}</div><h3><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></h3>${e&&p!=='YouTube'?'<div class="details">'+esc(e)+'</div>':''}<div class="tags"><span class="${c===1?'green':''}">${labels[c]}</span><span>${f}</span></div></div></article>`
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-id]')
 if(!b)return
 let u=courses[b.dataset.id][3]
 saved.has(u)?saved.delete(u):saved.add(u)
 try{localStorage.freebright=JSON.stringify([...saved])}catch{}
 if(only)render(false)
 else{$('number').textContent=saved.size||''; b.setAttribute('aria-pressed',saved.has(u))}
 if($('modal').open)b.textContent=saved.has(u)?'Remove from saved':'Save item'
})
$('query').oninput=()=>render()
$('subject').onchange=$('sort').onchange=()=>render()
$('more').onclick=()=>{limit+=24;render(false)}
const go=()=>$('catalog').scrollIntoView({behavior:'smooth'})
$('search').onsubmit=e=>{e.preventDefault();render();go()}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{cert=b.dataset.tab;render()})
function clear(){if(selectors.length)buildFilters();provider=format=$('query').value=$('subject').value='';cert='all';$('sort').selectedIndex=0;render()}
$('reset').onclick=clear
$('explore').onclick=()=>{location.hash='courses';navigate();go()}
$('saved').onclick=()=>{location.hash='saved';navigate()}
function modal(content){$('body').innerHTML=content;$('modal').showModal()}
$('close').onclick=()=>$('modal').close()
$('modal').onclick=e=>{if(e.target===$('modal')){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}}
$('filters').onclick=()=>{
 modal(`<h2>Filter courses</h2><label>Certificate<select id="credential">${options(['Any certificate status',...labels],labels[keys.indexOf(cert)])}</select></label><label>Provider<select id="provider"><option value="">All providers</option>${options([...new Set(courses.slice(0,base).map(c=>c[1]))].sort(),provider)}</select></label><label>Format<select id="format"><option value="">All formats</option>${options([...new Set(courses.slice(0,base).map(c=>c[5]))].sort(),format)}</select></label><button class="primary" id="apply">Apply filters</button><button id="clear">Reset filters</button>`)
 $('apply').onclick=()=>{cert=keys[$('credential').selectedIndex-1]||'all';provider=$('provider').value;format=$('format').value;render();$('modal').close()}
 $('clear').onclick=()=>{provider=format='';cert='all';render();$('modal').close()}
}
$('random').onclick=()=>{
 if(!results.length)return modal('<h2>No matches yet</h2><p>Clear your filters or explore another section first.</p>');let pool=results,i=pool[Math.floor(Math.random()*pool.length)]
 let [t,p,s,u,c,f,e]=courses[i]
 if(modern.includes(f))return modal('<h2>'+esc(t)+'</h2><p>'+esc([p,s,e,courses[i][7]].filter(Boolean).join(' · '))+'</p><a class="primary" target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">Open source</a><button data-id="'+i+'">'+(saved.has(u)?'Remove from saved':'Save item')+'</button>')
 if(i>=base)return modal(`<h2>${esc(t)}</h2><p>${esc((f==='exams'?[p,e,s,courses[i][7]]:[s,p]).join(' · '))}</p><a class="primary" href="${esc(u)}" target="_blank" rel="noopener noreferrer">Open resource</a><button data-id="${i}">${saved.has(u)?'Remove from saved':'Save resource'}</button>`)
 modal(`<h2>${esc(t)}</h2><p>${esc([p,e].filter(Boolean).join(' · '))}</p><p>${esc(s)} · ${f} · ${labels[c]}</p><a class="primary" href="${esc(u)}" target="_blank" rel="noopener noreferrer">Open source</a><button data-id="${i}">${saved.has(u)?'Remove from saved':'Save item'}</button>`)
}
$('about').onclick=$('info').onclick=()=>modal(`<h2>About Freebright</h2><p>Browse ${base.toLocaleString('en-US')} free learning resources across ${new Set(courses.slice(0,base).map(c=>c[2])).size} subjects. Use the sections above to explore government internships, exam playlists and papers, open-source practice, Bilibili, podcasts, films and research data. Each card opens the original source. Bookmarks stay in this browser.</p><p><b>Free certificate</b> means a provider offers a free completion credential after you meet its requirements. Verified upgrades or academic credit may cost extra.</p><p><b>No certificate</b> covers open materials, lectures and playlists with no certificate included. MIT and archived NPTEL resources vary in depth. Some courses list external readings or software that cost extra.</p><p><b>Optional paid exam</b> marks January 2027 NPTEL runs with free learning and a separate certification exam. Check enrollment deadlines. A <b>free statement</b> is OpenLearn’s participation record.</p><p>This December 2026 collection is a snapshot. Availability, registration and terms can change. Check the provider before enrolling.</p><p>Playlist credits include the <a href="https://github.com/EbookFoundation/free-programming-books/blob/main/courses/free-courses-en.md" target="_blank" rel="noopener">Free Programming Books contributors</a>. Adapted playlist data is licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>`)
const modern=['internships','papers','bilibili','practice','podcasts']
function modernCard(i){
 const [t,p,s,u,c,f,e,d,z,status]=courses[i]
 const job=f==='internships',exam=f==='papers',play=f==='practice',video=f==='bilibili'
 let date=job&&/^20/.test(z)?new Date(z.slice(0,10)+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Kolkata'}):''
 let head=exam?p+' · '+e:job?s+' · '+e:s
 let tags=job?[p]:exam?[s,u.includes('.pdf')?'PDF':'Website']:video?[p,e]:play?[]:[e]
 let timing=job?'<p class="timing '+(status==='Dated call'?'urgent':'')+'">'+esc(date?(status==='Closed'?'Closed ':'Apply by ')+date:status)+'</p>':''
 let source=play?'<a class="codeLink" href="'+esc(z)+'" target="_blank" rel="noopener noreferrer">Source code</a>':''
 let image=video?drawing(art[s]?s:({Programming:'Computer Science',Statistics:'Mathematics',Finance:'Economics',Physics:'Science',Chemistry:'Science',Biology:'Science','AI & data':'Computer Science'})[s]||'Humanities'): ''
 return `<article class="resource modern ${f}">${image}<button class="save" data-id="${i}" aria-label="Save ${esc(t)}" aria-pressed="${saved.has(u)}">${icon}</button><div class="copy"><div class="meta">${esc(head)}</div><h3><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></h3><div class="details">${esc(d)}</div>${timing}<div class="tags">${tags.map(x=>'<span>'+esc(x)+'</span>').join('')}${source}</div></div></article>`
}
const sections={
 courses:['Courses','','','course'],
 exams:['Competitive exams','Exam','prep.','playlist','Choose an exam, then narrow down by subject and topic. Playlists include earlier exam cycles and shared fundamentals.'],
 papers:['Previous papers','Previous year','questions.','listing','Choose an exam and year or select Archive for multi-year collections. Memory-based papers are reconstructions. ISI labels its sets as samples. Some archives require a free account.'],
 internships:['Government internships','Government internships','in India.','programme','Central and state programmes. Dated calls use Indian time. Check the official notice for eligibility, stipends and current openings. Reviewed 21 December 2026.'],
 practice:['Practice','Try a','challenge.','resource','Choose a quick exercise below or visit a coding, maths, puzzle or riddle project. Each includes a source link.'],
 bilibili:['Bilibili','Learn on','Bilibili.','listing','Browse courses and multi-part video playlists. Search English or Chinese titles. Formats and languages are inferred from listings. Playback was not verified. Availability and sign-in requirements may vary.'],
 podcasts:['Podcasts','Listen and','explore.','podcast','Educational podcasts in English and Hindi. Follow a show to its free episodes. Some publishers also offer subscriber extras.'],
 documentaries:['Documentaries','Watch and','wonder.','documentary','Explore the world through documentaries and educational episodes on YouTube. Availability varies by region.'],
 films:['Art films','Cinema beyond','the mainstream.','film','Discover features and shorts on YouTube. Subtitles and regional availability vary. Some films contain mature themes.'],
 audiobooks:['Audiobooks','Listen and','learn.','website','Find free audiobooks and read-along stories. Some sites also list paid editions.'],
 torrents:['Academic torrents','Research you','can download.','collection','Open the record to check file size, licence and seed availability. Downloads may need a BitTorrent client, which shares your IP with peers.'],
 websites:['Educational websites','Tools for','every field.','website','Browse free tools, textbooks and reference collections by field. Some providers offer paid extras.'],
 saved:['Saved','Your saved','resources.','item','Bookmarks from all sections are stored in this browser.']
}
const homeHeading=document.querySelector('h1').innerHTML,homeText=document.querySelector('#hero p').textContent
let keepExam=''
$('catalog').prepend($('practiceBar'))
let page='courses',selectors=[]
const styles={exams:['Mathematics','YouTube playlist'],documentaries:['Science','YouTube'],films:['Art & Design','YouTube'],audiobooks:['Humanities','Audio library'],torrents:['Computer Science','Academic Torrents'],websites:['Engineering','Website']}
function libraryCard(i){
 let [t,p,s,u,c,f,e,d]=courses[i],exam=f==='exams'
 let artKey=art[s]?s:styles[f][0]
 let title=exam?s:t
 return `<article class="resource ${f}">${drawing(artKey)}<button class="save" data-id="${i}" aria-label="Save ${esc(title)}" aria-pressed="${saved.has(u)}">${icon}</button><div class="copy"><div class="meta">${esc(exam?p+' · '+e:s)}</div><h3><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a></h3><div class="details">${esc(exam?d:p)}</div>${exam?'<div class="playlistName">'+esc(t)+'</div>':''}<div class="tags"><span>${esc(styles[f][1])}</span></div></div></article>`
}
function buildFilters(changed=-1){
 const node=$('libraryFilters')
 const values=selectors.map(([id],i)=>i<=changed?$(id)?.value||'':'')
 node.innerHTML=''
 let group=courses.slice(base).filter(x=>x[5]===page)
 selectors.forEach(([id,col,name],i)=>{
 const opts=[...new Set(group.map(x=>x[col]))].sort();if(id==='paperYear')opts.reverse()
 node.insertAdjacentHTML('beforeend',`<label>${name}<select id="${id}"><option value="">${({Status:'Any status',Pay:'Any pay',Region:'All regions',Source:'All sources'})[name]||'All '+name.toLowerCase()+'s'}</option>${options(opts,values[i])}</select></label>`)
 if($(id).value)group=group.filter(x=>x[col]===$(id).value)
 $(id).onchange=()=>{buildFilters(i);$(id).focus();render()}
 })
}
function navigate(){
 const hash=location.hash.slice(1)
 page=Object.hasOwn(sections,hash)?hash:'courses'
 const home=page==='courses',exam=page==='exams',item=sections[page]
 only=page==='saved'
 $('shelf').innerHTML=Object.entries(sections).filter(([k])=>k!=='saved'&&k!=='papers').map(([k,v])=>`<a href="#${k}" ${(k===page||(page==='papers'&&k==='exams'))?'aria-current="page"':''}>${v[0]}</a>`).join('')
 document.title='Freebright · '+item[0]
 $('hero').classList.toggle('compact',!home)
 document.querySelector('h1').innerHTML=home?homeHeading:item[1]+' <em>'+item[2]+'</em>'
 document.querySelector('#hero p').textContent=home?homeText:item[4]
 document.querySelector('.line').hidden=!home
 $('query').placeholder=home?'Search courses, subjects, or providers':exam?'Search exams, topics, or teachers':'Search '+item[0].toLowerCase()
 $('query').setAttribute('aria-label',$('query').placeholder)
 $('sort').options[2].textContent=home?'Provider':exam?'Exam':'Category'
 selectors=home||only?[]:exam?[['examChoice',1,'Exam'],['subjectChoice',6,'Subject'],['topicChoice',2,'Topic']]:[['category',2,page==='websites'?'Field':'Collection']]
 if(page==='internships')selectors=[['workField',2,'Field'],['workRegion',6,'Region'],['workStatus',9,'Status'],['pay',10,'Pay']]
 if(page==='bilibili')selectors=[['field',2,'Subject'],['kind',1,'Format'],['lang',6,'Language']]
 if(page==='podcasts')selectors=[['field',2,'Subject'],['lang',6,'Language']]
 if(page==='papers')selectors=[['examChoice',1,'Exam'],['paperYear',6,'Year'],['paperType',2,'Source']]
 if(page==='practice')selectors=[['prKind',2,'Topic']]
 const bar=$('practiceBar')
 bar.hidden=!(exam||page==='papers'||page==='practice')
 bar.innerHTML=page==='practice'?['Coding','Mathematics','Puzzles','Riddles'].map(k=>'<button>'+k+'</button>').join(''):'<a href="#exams" class="'+(exam?'chosen':'')+'">YouTube playlists</a><a href="#papers" class="'+(page==='papers'?'chosen':'')+'">Previous year papers</a>'
 bar.querySelectorAll('button').forEach(b=>b.onclick=()=>challenge(b.textContent))
 bar.querySelectorAll('a').forEach(a=>a.onclick=()=>{keepExam=$('examChoice')?.value||''})
 $('libraryFilters').hidden=!selectors.length
 clear()
 if(keepExam&&$('examChoice')){$('examChoice').value=keepExam;buildFilters(0);render()}
 keepExam=''
 window.scrollTo(0,0)
}
window.onhashchange=navigate
navigate()
