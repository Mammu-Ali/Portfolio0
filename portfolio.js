"use strict";
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const layer = (name, root = document) => $(`[data-name="${CSS.escape(name)}"]`, root);
const layers = (name, root = document) => $$(`[data-name="${CSS.escape(name)}"]`, root);
const named = (prefix, root = document) => $$(`[data-name^="${CSS.escape(prefix)}"]`, root);
const node = id => $(`[data-node-id="${CSS.escape(id)}"]`);
const cfg = window.portfolioLinks;
const overlay = $("#overlay");
const panel = $("#dialog-body");
const names = {hero:"home",impact:"numbers","tech stack":"stack",activity:"github",words:"testimonials",book:"availability","ask ai":"ask","ask my portfolio":"ask","book a call":"availability",certifications:"education","education & credentials":"education",résumé:"resume"};
const titles = { travelcrm:"TravelCRM",travelbite:"TravelBite","fake-news":"Fake News Detection","ai-notes":"AI Notes" };
let activeProject = "travelcrm";
let noticeTimer;
function message(text) {
  const output = overlay.open ? $("#panel-status") : $("#notice");
  if (!output) return;
  output.textContent = text;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { output.textContent = ""; }, 4200);
}
function bind(el, action, label) {
  if (!el) return;
  if (!el.matches("button,a[href],input,select,textarea")) {
    el.setAttribute("role","button"); el.tabIndex = 0;
    el.addEventListener("keydown", e => {
      if (e.target === el && ["Enter"," "].includes(e.key)) { e.preventDefault(); el.click(); }
    });
  }
  if (label) el.setAttribute("aria-label", label);
  el.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); action(el); });
}
function go(label) {
  const key = label.toLowerCase().trim();
  const target = document.getElementById(names[key] || key);
  if (!target) return;
  if(document.documentElement.dataset.recruiter==="true" && target.id!=="recruiter") setRecruiter(false);
  if (overlay.open) overlay.close();
  portfolioMotion.setActive(target.id);
  target.scrollIntoView({behavior:portfolioMotion.reduced() ? "instant" : "smooth",block:"start"});
  history.replaceState(null,"","#"+target.id);
}
function external(url, label) {
  if (!url) return message(label+" will be added soon.");
  try { const u=new URL(url); if (["https:","http:","mailto:"].includes(u.protocol)) window.open(u.href,"_blank","noopener,noreferrer"); }
  catch { message("This link is unavailable."); }
}
function social(key) {
  if(key === "phone") return location.assign("tel:"+cfg.phone);
  if(key === "email") return location.assign("mailto:"+cfg.email);
  if(key === "whatsapp") return external(cfg.whatsapp && "https://wa.me/"+cfg.whatsapp.replace(/\D/g,""),"The WhatsApp number");
  external(cfg[key],key === "github" ? "The GitHub profile" : "The "+key+" profile");
}
function downloadResume() { const a=document.createElement("a"); a.href="Muhammed_Ali_Resume.pdf"; a.download="Muhammed_Ali_Resume.pdf"; a.click(); }
function template(id) { return $("#tpl-"+id).content.firstElementChild.cloneNode(true); }
function openPanel(id) {
  let content = template(id);
  if (["command",...Object.keys(titles)].includes(id)) content=content.firstElementChild;
  panel.replaceChildren(content);
  overlay.dataset.panel=id;
  overlay.setAttribute("aria-label",titles[id] || ({command:"Search portfolio",more:"More sections",settings:"Customize portfolio"}[id]));
  const status=document.createElement("p"); status.id="panel-status"; status.setAttribute("role","status"); panel.append(status);
  if(!overlay.open) overlay.showModal();
  const close=layer("Close",content)||layer("Esc Chip",content)||layer("Key / Esc",content);
  if(close) bind(close,()=>overlay.close(),"Close dialog");
  else { const b=document.createElement("button"); b.className="dialog-close"; b.textContent="×"; b.setAttribute("aria-label","Close dialog"); b.onclick=()=>overlay.close(); panel.prepend(b); }
  return content;
}
overlay.addEventListener("click",e=>{ if(e.target===overlay){const r=overlay.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)overlay.close();} });
function project(id) {
  activeProject=id;
  const el=openPanel(id);
  named("Btn /",el).forEach(b=>bind(b,()=>external(cfg.projects[id][b.dataset.name.includes("GitHub")?"github":"demo"],b.textContent.trim()+" link")));
}
function findProject(text) { return Object.keys(titles).find(key=>text.toLowerCase().includes(titles[key].toLowerCase())); }
function replaceField(el, label, type="text") {
  const input=document.createElement(type==="textarea"?"textarea":"input");
  if(input.tagName==="INPUT") input.type=type;
  input.setAttribute("aria-label",label); input.className="portfolio-field"; input.placeholder=el.textContent.trim();
  el.replaceWith(input); return input;
}
function command() {
  const el=openPanel("command");
  const input=replaceField($("p",layer("Search Input",el)),"Search sections and projects","search");
  const list=layer("Palette Body",el);
  Object.entries(titles).forEach(([id,title])=>{
    const entry=layer("Item / Projects",el).cloneNode(true); entry.dataset.name="Item / "+title;
    const label=$$("p",entry).find(p=>p.textContent.trim()==="Projects"); if(label)label.textContent=title;
    list.append(entry);
  });
  const items=named("Item /",el);
  for(const item of items) bind(item,()=>{
    const label=item.dataset.name.slice(7); const id=findProject(label);
    if(id) return project(id);
    if (/download/i.test(label)) return downloadResume();
    if (/github|email|whatsapp/i.test(label)) return social(/github/i.test(label)?"github":/email/i.test(label)?"email":"whatsapp");
    go(label);
  });
  input.oninput=()=>items.forEach(i=>i.hidden=!i.dataset.name.toLowerCase().includes(input.value.toLowerCase()));
  el.addEventListener("keydown",e=>{
    const visible=items.filter(item=>!item.hidden);
    if(e.key==="Enter" && e.target===input) {e.preventDefault();visible[0]?.click();return;}
    if(!visible.length || !["ArrowDown","ArrowUp"].includes(e.key))return;
    e.preventDefault();
    const current=visible.indexOf(document.activeElement);
    const next=e.key==="ArrowDown"?current+1:(current<0?visible.length:current)-1;
    visible[(next+visible.length)%visible.length].focus();
  });
  input.focus();
}
function more() { const el=openPanel("more"); named("Item /",el).forEach(b=>bind(b,()=>go(b.dataset.name.slice(7)))); }
const defaults={theme:"dark",reduce:false,compact:false,rail:true,accent:3};
let prefs={...defaults};
try { Object.assign(prefs,JSON.parse(localStorage.getItem("ali-preferences"))); } catch {}
const colors=["#9ebdff","#c4a3ff","#5cd5bd","#ffba8a","#f3a4c8","#80d8f1"];
function applyPrefs() {
  const r=document.documentElement;
  r.dataset.theme=prefs.theme==="auto"?(matchMedia("(prefers-color-scheme:light)").matches?"light":"dark"):prefs.theme;
  for(const button of themeButtons) button.setAttribute("aria-pressed",button.dataset.theme===r.dataset.theme);
  r.dataset.compact=prefs.compact; r.dataset.reduce=prefs.reduce; r.style.setProperty("--accent",colors[prefs.accent]);
  if($("#section-rail")) $("#section-rail").hidden=!prefs.rail;
  try { localStorage.setItem("ali-preferences",JSON.stringify(prefs)); } catch {}
}
function preferencePanel() {
  const el=openPanel("settings");
  function update(){applyPrefs(); named("Option /",el).forEach(b=>b.setAttribute("aria-pressed",b.dataset.name.slice(9).toLowerCase()===prefs.theme));
    named("Swatch ",el).forEach((b,i)=>b.setAttribute("aria-pressed",i===prefs.accent));
    named("Toggle Row /",el).forEach((b,i)=>b.setAttribute("aria-pressed",prefs[["reduce","compact","rail"][i]]));}
  for(const b of named("Option /",el))bind(b,()=>{prefs.theme=b.dataset.name.slice(9).toLowerCase();update();});
  named("Swatch ",el).forEach((b,i)=>bind(b,()=>{prefs.accent=i;update();},"Choose accent "+(i+1)));
  named("Toggle Row /",el).forEach((b,i)=>bind(b,()=>{const key=["reduce","compact","rail"][i];prefs[key]=!prefs[key];update();}));
  bind($("p",layer("Footer",el)),()=>{prefs={...defaults};update();});update();
}
function mountWidget(id, name) {
  const el=document.createElement("aside");el.id=name; el.append(template(id)); document.body.append(el);return el;
}
const floating=mountWidget("actions","floating-actions"), rail=mountWidget("rail","section-rail");
const progress=document.createElement("div");progress.id="reading-progress";document.body.append(progress);
function onScroll() {
  const amount=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);
  progress.style.transform="scaleX("+Math.min(1,amount)+")";
}
addEventListener("scroll",onScroll,{passive:true});
for(const b of named("Rail /",rail)){const name=b.dataset.name.slice(7);bind(b,()=>go(name),name);b.title=name;}
const sectionObserver=new IntersectionObserver(entries=>{for(const entry of entries.filter(e=>e.isIntersecting)){
  for(const b of named("Rail /",rail)){const key=b.dataset.name.slice(7).toLowerCase();b.classList.toggle("current",(names[key]||key)===entry.target.id);}
}},{rootMargin:"-14% 0px -65% 0px"});
$$("main > section").forEach(el=>sectionObserver.observe(el));
bind(layer("Customize FAB",floating),preferencePanel,"Customize portfolio");bind(layer("Back To Top",floating),()=>go("home"),"Back to top");
bind(layer("Ask AI FAB",floating),()=>go("ask"),"Ask my portfolio");bind(layer("Hire Me FAB",floating),()=>go("contact"),"Contact");
bind(layer("WhatsApp FAB",floating),()=>social("whatsapp"),"WhatsApp");
const nav=$("#navigation");
for(const b of layer("Links",nav).children) {
  if(b.dataset.name?.startsWith("Link/")) bind(b,()=>b.dataset.name==="Link/More"?more():go(b.dataset.name.slice(5)));
}
bind(layer("Logo",nav),()=>go("home"));bind(layer("Nav CTA",nav),()=>go("contact"));
bind(layer("Search / Command",nav),command,"Search portfolio");
const themeButtons = [...layer("Theme Toggle",nav).children];
for(const button of themeButtons) {
  button.dataset.theme=button.dataset.name.startsWith("Light")?"light":"dark";
  bind(button,()=>{prefs.theme=button.dataset.theme;applyPrefs();},"Use "+button.dataset.theme+" theme");
}
matchMedia("(prefers-color-scheme:light)").addEventListener("change",applyPrefs);
for(const name of ["Nav Resume","Btn / Download Resume","Btn / Download résumé","Btn / Download PDF"])layers(name).forEach(b=>bind(b,downloadResume));
bind(layer("Btn / View Projects"),()=>go("projects"));bind(layer("Scroll Cue"),()=>go("about"));
function setRecruiter(enabled){
  document.documentElement.dataset.recruiter=String(enabled);
  layer("Recruiter View Toggle").setAttribute("aria-pressed",enabled);
}
function switchRecruiter(){
  const enabled=document.documentElement.dataset.recruiter!=="true";
  setRecruiter(enabled);go(enabled?"recruiter":"home");
}
bind(layer("Recruiter View Toggle"),switchRecruiter);bind(layer("Link / Back To Full"),()=>go("home"));
bind(layer("Live Status"),()=>go("lately"));bind(layer("Btn / More About Me"),()=>go("experience"));
for(const name of ["Btn / Book an intro call","Btn / Book Call"]) layers(name).forEach(b=>bind(b,()=>go("availability")));
bind(layer("Btn / Email"),()=>social("email"));bind(layer("Btn / Contact Me"),()=>go("contact"));
$$("button",$("#recruiter")).forEach(b=>{const id=findProject(b.textContent);if(id)bind(b,()=>project(id));});
$$("p",$("#resume")).filter(p=>p.textContent.trim()==="View as web page").forEach(p=>bind(p.parentElement,()=>location.assign("resume.html")));
layers("CTA",$("#services")).forEach(b=>bind(b,()=>go(b.textContent.includes("call")?"availability":"contact")));
function selectChoice(items,active) { for(const item of items){ item.classList.add("choice"); item.setAttribute("aria-pressed",item===active); } }
const filters=named("Filter /",$("#stack")),techCards=[...layer("Stack Grid").children];
const techGroups=["Languages","Languages","Frontend","Frontend","Frontend","Backend","Backend","Backend","Frontend","Database","Database","Database","Tools","Tools","Tools","Tools","AI & Cloud","AI & Cloud"];
filters.forEach(b=>bind(b,()=>{const label=b.dataset.name.slice(9);selectChoice(filters,b);techCards.forEach((c,i)=>c.hidden=label!=="All"&&label!==techGroups[i]);}));
const projects=$("#projects"),featured=layer("Featured Card",projects),row=layer("Project Row",projects);
const projectCards=[...row.children];
bind(featured,()=>project("travelcrm"),"TravelCRM case study");
projectCards.forEach(b=>bind(b,()=>project(findProject(b.textContent))));
for(const b of named("Btn /",featured))bind(b,()=>b.dataset.name.includes("Details")?project("travelcrm"):external(cfg.projects.travelcrm[b.dataset.name.includes("GitHub")?"github":"demo"],b.textContent.trim()+" link"));
const tabs=named("Tab /",projects);
function filterProjects(b){const cat=b.dataset.name.slice(6);selectChoice(tabs,b);featured.hidden=cat==="AI / ML";projectCards.forEach((c,i)=>{c.hidden=cat!=="All"&&(cat==="Web"?i!==0:i===0);});}
tabs.forEach(b=>bind(b,()=>filterProjects(b)));bind(layer("Link / All projects"),()=>{filterProjects(tabs[0]);go("projects");});
const sort=layer("Sort Dropdown");let alpha=false;bind(sort,()=>{alpha=!alpha;$$("p",sort)[1].textContent=alpha?"A–Z":"Newest";(alpha?[...projectCards].sort((a,b)=>titles[findProject(a.textContent)].localeCompare(titles[findProject(b.textContent)])):projectCards).forEach(c=>row.append(c));});
const faqAnswers=["","My main stack includes React, Tailwind CSS, Python, Flask, and Node.js. I also work with SQL, MongoDB, and machine learning tools.","Yes. I design interfaces in Figma and build them as working applications. TravelCRM is one example.","Use the contact section to send a message about your project or an internship."];
const faqs=named("FAQ /",$("#faq"));
faqs.forEach((f,i)=>{const q=layer("Question",f);let a=layer("Answer",f);if(!a){a=layer("Answer",faqs[0]).cloneNode(true);$("p",a).textContent=faqAnswers[i];f.append(a);a.hidden=true;}q.setAttribute("aria-expanded",!a.hidden);bind(q,()=>{const opening=a.hidden;faqs.forEach(row=>{layer("Answer",row).hidden=true;layer("Question",row).setAttribute("aria-expanded","false");});a.hidden=!opening;q.setAttribute("aria-expanded",opening);});});
const chat=$("#ask"), messages=layer("Messages",chat),bar=layer("Input Bar",chat),chatInput=replaceField($("p",bar),"Ask about the portfolio");
const answers=[
  [/flask|backend/i,"Flask is part of my Python backend stack, alongside Node.js and Express.","skills","Backend skills"],
  [/ai|machine|news|nlp|notes/i,"My AI work includes Fake News Detection, which classifies news with deep learning and NLP, and AI Notes, which summarises and organises notes.","projects","AI and ML projects"],
  [/cloud|devops|pipeline/i,"I’m studying AI and Cloud Computing and exploring pipelines, containers, and CI/CD.","stack","Technology stack"],
  [/intern|available|collab|hire/i,"I’m open to internships and collaborations in AI, cloud, and full-stack development.","contact","Contact"],
  [/educat|study|degree/i,"I’m pursuing a BCA in AI & Cloud Computing, 2024–27.","education","Education"],
  [/project|best|travel|flagship|crm/i,"TravelCRM is my flagship project. I designed the travel-agency dashboard in Figma and built it with React, Tailwind CSS, and Recharts to track bookings, clients, and revenue.","projects","TravelCRM"],
  [/skill|react|python|stack|tool/i,"My stack includes React, Tailwind CSS, JavaScript, Python, Flask, Node.js, MongoDB, and SQL.","skills","Skills"]
];
function ask(question,container=messages,input=chatInput){if(!question.trim())return; const match=answers.find(a=>a[0].test(question))||[null,"I can answer questions about the projects, skills, education, and availability shown in this portfolio.","about","About me"];
  const reply=document.createElement("div");reply.className="reply";const q=document.createElement("strong");q.textContent=question;const p=document.createElement("p");p.textContent=match[1];const a=document.createElement("a");a.href="#"+match[2];a.textContent="↗ "+match[3];reply.append(q,p,a);portfolioMotion.showReply(container,reply);input.value="";}
const prompts=named("Prompt ",chat);
prompts.forEach(b=>bind(b,()=>{
  selectChoice(prompts,b);
  ask($("p",b).textContent.trim());
  if(matchMedia("(max-width:1000px)").matches) layer("Chat Window",chat).scrollIntoView({block:"center",behavior:portfolioMotion.reduced()?"instant":"smooth"});
}));
bind(node("61:424"),()=>project("travelcrm"));
bind(node("61:426"),()=>go("skills"));
bind(layer("Send",bar),()=>ask(chatInput.value),"Send question");
chatInput.onkeydown=e=>{if(e.key==="Enter")ask(chatInput.value);};
function dictate(input){const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Recognition)return message("Voice input is unavailable in this browser."); const speech=new Recognition();speech.onresult=e=>{input.value=e.results[0][0].transcript;input.focus();};speech.onerror=()=>message("Voice input is unavailable.");speech.start();}
bind(layer("Chip",bar),()=>dictate(chatInput),"Dictate a question");
const contacts=$("#contact"),fields={};
for(const [label,type] of [["Name","text"],["Email","email"],["Message","textarea"]]){const el=layer("Input",layer("Field / "+label,contacts));fields[label]=replaceField($("p",el),label,type);fields[label].required=true;}
let interest="Internship";
const chips=named("Chip /",layer("Interest Chips",contacts));
chips.forEach(b=>bind(b,()=>{interest=b.dataset.name.slice(7);selectChoice(chips,b);}));
bind(layer("Btn / Send Message",contacts),()=>fields.Name.focus());
bind(layer("Btn / Send Message (form)",contacts),()=>sendEnquiry(fields));
function sendEnquiry(fields){
  for(const input of [fields.Name,fields.Email,fields.Message])if(!input.reportValidity())return;
  if(!cfg.email)return message("The contact email will be added soon. Your message has not been sent.");
  location.href="mailto:"+encodeURIComponent(cfg.email)+"?subject="+encodeURIComponent(interest+" enquiry from "+fields.Name.value)+"&body="+encodeURIComponent(fields.Message.value+"\n\n"+fields.Name.value+" · "+fields.Email.value);
}
if(cfg.email)$("p",layer("Email Pill",contacts)).textContent=cfg.email;
bind(layer("Email Pill",contacts),()=>social("email"));bind(layer("Btn / WhatsApp",contacts),()=>social("whatsapp"));
function bindProfile(b) {
  const label=b.dataset.name.split(" / ")[1],key=label.toLowerCase();
  if(!cfg[key]) {b.hidden=true;return;}
  bind(b,()=>social(key),label);
}
named("Social /",contacts).forEach(bindProfile);
const subs=layer("Form",$("#sitemap")),subInput=replaceField($("p",layer("Email Input",subs)),"Email for newsletter","email");subInput.required=true;
function subscribe(){if(subInput.reportValidity())external(cfg.newsletter,"The newsletter signup");}
bind(layer("Subscribe",subs),subscribe);subInput.onkeydown=e=>{if(e.key==="Enter")subscribe();};
layers("Link",$("#sitemap")).forEach(b=>bind(b,()=>{const label=b.textContent.trim(),id=findProject(label); if(id)return project(id);if(/^(GitHub|LinkedIn|WhatsApp|Email)$/i.test(label))return social(label.toLowerCase());go(label);}));
named("Footer /",$("#footer")).forEach(bindProfile);
bind(layer("Back To Top Link"),()=>go("home"));$$("p",$("#sitemap")).filter(p=>p.textContent.trim()==="Back to top").forEach(p=>bind(p.parentElement,()=>go("home")));
$$("p",$("#github")).filter(p=>p.textContent.trim().startsWith("View GitHub")).forEach(p=>bind(p.parentElement,()=>social("github")));
bind(layer("State=Default",$("#writing")),()=>external(cfg.blog,"The blog"));
named("Post /",$("#writing")).forEach(b=>bind(b,()=>external(cfg.blog,"The article")));
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();command();}if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="j"){e.preventDefault();go("ask");($("#m-chat input")?.offsetWidth ? $("#m-chat input") : chatInput).focus();}if(e.target.matches("input,textarea,select")||overlay.open)return;if(e.key==="r"&&!e.ctrlKey&&!e.metaKey)switchRecruiter();});
function resize(){
  const w=document.documentElement.clientWidth,style=document.documentElement.style;
  style.setProperty("--canvas-zoom",Math.min(1,(w-44)/1280));
  style.setProperty("--photo-zoom",Math.min(1,(w-42)/525));
  style.setProperty("--paper-zoom",Math.min(1,(w-44)/520));
  style.setProperty("--preview-zoom",Math.min(1,(w-92)/560));
  style.setProperty("--device-zoom",Math.min(1,(w-50)/640));
}
resize();addEventListener("resize",resize);applyPrefs();onScroll();
function displayLocalTime(){
  const time=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"2-digit"}).format(new Date());
  node("62:580").textContent="Kerala, IN · "+time+" IST";
}
displayLocalTime();setInterval(displayLocalTime,60000);
// Keep the calendar local until a scheduling destination is configured.
const booking=$("#availability");
const todayParts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
const todayValue=Object.fromEntries(todayParts.map(x=>[x.type,x.value]));
const today=new Date(+todayValue.year,+todayValue.month-1,+todayValue.day);
let chosenDate=new Date(today);chosenDate.setDate(chosenDate.getDate()+1);
while([0,6].includes(chosenDate.getDay()))chosenDate.setDate(chosenDate.getDate()+1);
let monthStart=new Date(chosenDate.getFullYear(),chosenDate.getMonth(),1);
let time="2:00 PM",meeting="Google Meet";
const slots=$$('button[data-name="Slot"]:not(:disabled)',booking);
const originalSlots=slots.map(el=>$("p",el)?.textContent.trim()||el.textContent.trim());
const dateGrid=layer("Dates",booking);dateGrid.classList.add("days");
function updateBooking(){node("62:538").textContent=chosenDate.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});node("67:438").textContent=chosenDate.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});node("67:440").textContent=time;node("62:570").textContent=meeting;}
function drawMonth(){
  node("62:416").textContent=monthStart.toLocaleDateString("en-GB",{month:"long",year:"numeric"});dateGrid.replaceChildren();
  const year=monthStart.getFullYear(),month=monthStart.getMonth(),count=new Date(year,month+1,0).getDate();
  for(let i=0;i<monthStart.getDay();i++)dateGrid.append(document.createElement("span"));
  for(let d=1;d<=count;d++){const date=new Date(year,month,d),b=document.createElement("button");b.textContent=d;b.setAttribute("aria-label",date.toDateString());b.disabled=date<today||[0,6].includes(date.getDay());b.setAttribute("aria-pressed",date.getTime()===chosenDate.getTime());b.onclick=()=>{chosenDate=date;updateBooking();drawMonth();};dateGrid.append(b);}
  const buttons=layers("Button",layer("Month Nav",booking));
  buttons[0].disabled=monthStart<=new Date(today.getFullYear(),today.getMonth(),1);
}
layers("Button",layer("Month Nav",booking)).forEach((b,i)=>bind(b,()=>{monthStart=new Date(monthStart.getFullYear(),monthStart.getMonth()+(i?1:-1),1);drawMonth();},i?"Next month":"Previous month"));
slots.forEach((b,i)=>bind(b,()=>{time=originalSlots[i];selectChoice(slots,b);updateBooking();}));
selectChoice(slots,slots[originalSlots.indexOf(time)]);
const segments=layers("Segment",booking);segments.forEach(b=>bind(b,()=>{meeting=b.textContent.trim();selectChoice(segments,b);updateBooking();}));
selectChoice(segments,segments.find(b=>b.textContent.trim()===meeting));
bind(layer("Confirm Button",booking),confirmBooking);
function confirmBooking(){if(cfg.booking) return external(cfg.booking,"Booking");if(!cfg.email)return message("Booking will open when contact details are added. This time has not been reserved.");location.href="mailto:"+encodeURIComponent(cfg.email)+"?subject=Intro%20call%20request&body="+encodeURIComponent("Requested: "+chosenDate.toDateString()+" · "+time+" IST · "+meeting);}
node("62:574").textContent=cfg.booking?"Continue to scheduling to confirm your time.":"Select a preferred time for your request.";
bind(layer("WhatsApp Alt",booking),()=>social("whatsapp"));drawMonth();updateBooking();
const quotes=$("#testimonials"),quoteCards=[layer("Featured Quote",quotes),...layers("Quote Card",quotes)];
const quoteData=quoteCards.map(card=>({text:card.children[1].textContent.trim(),author:layer("Author",card).cloneNode(true)}));
let quoteIndex=0;
function showQuote(index){quoteIndex=(index+3)%3;quoteCards.forEach((c,i)=>{const data=quoteData[(quoteIndex+i)%3];c.children[1].textContent=data.text;layer("Author",c).replaceWith(data.author.cloneNode(true));});node("62:402").textContent=(quoteIndex+1)+" of 3 · Use ← → keys";[...layer("Pagination",quotes).children].forEach((c,i)=>{c.style.width=i===quoteIndex?"28px":"8px";c.style.background=i===quoteIndex?"#8c9cff":"#ffffff40";c.setAttribute("aria-pressed",i===quoteIndex);});}
layers("Button",layer("Arrows",quotes)).forEach((b,i)=>bind(b,()=>showQuote(quoteIndex+(i?1:-1)),i?"Next testimonial":"Previous testimonial"));
[...layer("Pagination",quotes).children].forEach((b,i)=>bind(b,()=>showQuote(i),"Show testimonial "+(i+1)));
quotes.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();showQuote(quoteIndex+(e.key==="ArrowLeft"?-1:1));}});


