"use strict";
(() => {
  // The phone frame uses the same destinations and app state as the wide layout.
  const phone = matchMedia("(max-width: 767px)");
  const root = document.documentElement;
  const pages = {};
  const icon = (name,size=18) => `<img alt="" width="${size}" height="${size}" src="assets/mobile/${name}.svg">`;
  const badge = name => `<span class="m-badge">${icon(name,20)}</span>`;
  const action = (key,label,art="",style="") => `<button type="button" data-action="${key}" class="m-btn ${style}">${label}${art?icon(art):""}</button>`;
  const link = (key,label) => action(key,label,"","m-link");
  const tile = (content,style="") => `<div class="m-card ${style}">${content}</div>`;
  const pair = body => `<div class="m-pair">${body}</div>`;
  const row = body => `<div class="m-row">${body}</div>`;
  const stat = (n,label) => `<div><strong>${n}</strong><small>${label}</small></div>`;
  const brand = `<span class="m-brand">MA</span>`;
  const available = label => `<span class="m-chip m-open">${label}</span>`;
  const tech = {
    Python:"Python", React:"React", Figma:"Figma", "Node.js":"Node", "Tailwind CSS":"Tailwind", MongoDB:"Mongo",
    JavaScript:"Js", Flask:"Flask", GitHub:"Github", "Deep Learning":"Group1", HTML5:"Html",
    "VS Code":"Vscode", MySQL:"Mysql", CSS3:"Css", Cloud:"Cloud", Express:"Express", "Android Studio":"Android", SQLite:"Sqlite"
  };
  const symbols = {...tech, HTML:"Html",CSS:"Css",Tailwind:"Tailwind","Chart.js":"Bars","Cloud Computing":"Cloud",DevOps:"Infinity",NLP:"Nlp",
    "Computer Vision":"Eye","Model Evaluation":"Gauge","Git & GitHub":"Github","CI/CD":"Cicd",Antigravity:"Anti",Prototyping:"Pointer",Git:"Github",PWA:"Pwa",SQL:"Sql",Recharts:"Bars"};
  const glyph = (t,s) => t==="Deep Learning" ? `<span class="m-network" style="width:${s}px">${icon("Group",s)}${icon("Group1",s)}</span>` : symbols[t]?icon(symbols[t],s):"";
  const chips = list => `<div class="m-wrap">${list.split("|").map(t=>`<span class="m-chip">${glyph(t,16)}${t}</span>`).join("")}</div>`;
  function section(id,label,title,desc,content) {
    pages[id] = `<div class="m-intro"><div class="m-kicker">${label}</div><h2>${title}</h2>${desc?`<p>${desc}</p>`:""}</div>${content}`;
  }
  function build() {
    pages.navigation = `<button data-action="home" class="m-logo">${brand}${stat("Muhammed Ali","AI & Cloud Developer")}</button>
      <button class="m-square" data-action="theme" aria-label="Toggle light theme">${icon("Moon",22)}</button>
      <button class="m-square" data-action="menu" aria-label="Open menu" aria-haspopup="dialog">${icon("Menu",22)}</button>`;
    pages.home = `
      <div class="m-wrap">${available("Open to internships & collaborations")}<button data-action="recruiter" class="m-chip" aria-pressed="false"><span class="m-switch"></span>Recruiter view</button></div>
      <h1>Intelligent products, built <em>for the cloud.</em></h1>
      <p>I build intelligent, cloud-ready applications — from deep learning experiments to polished full-stack products.</p>
      <div class="m-note">${badge("Spark")}<div><b>Now building</b>AI models that learn</div></div>
      <div class="m-actions">${action("projects","View projects","ArrowR","m-primary")}
        ${pair(action("download","Download resume","Download")+action("ask","Ask my AI","Spark"))}</div>
      <div class="m-stats">${stat("4+","Featured projects")}${stat("6","Certifications")}${stat("2024–27","BCA · AI & Cloud")}</div>
      <figure><img src="assets/b06c1.png" alt="Muhammed Ali" fetchpriority="high">
        <span class="m-chip">AI / ML</span><span class="m-chip">${glyph("Cloud",16)}Cloud</span>
        <span class="m-chip">${glyph("React",16)}React</span><span class="m-chip">${glyph("DevOps",16)}DevOps</span>
        <figcaption>${brand}${stat("Muhammed Ali","BCA · AI & Cloud · 2024–27")}</figcaption>
      </figure>
      <div class="m-note">${badge("ArrowUr")}<div><b>Now learning</b>Cloud & DevOps<small>Pipelines · Containers · CI/CD</small></div></div>
      <button class="m-chip m-now" data-action="lately"><span id="m-time"></span><span>Building TravelCRM v2</span></button>`;
    const logos=Object.keys(tech);
    pages.technologies = [0,6,12].map(n=>`<div class="m-strip"><div>${[0,1].map(copy=>`<div ${copy?'aria-hidden="true"':""}>${logos.slice(n,n+6).map(name=>`<span role="img" aria-label="${name}">${glyph(name,22)}</span>`).join("")}</div>`).join("")}</div></div>`).join("");
    section("recruiter","Alternate view — Recruiter mode","30 seconds, everything you <em>need</em>","Flip the switch in the hero and the site collapses to what hiring teams look for first.",
      tile(`${row(brand+stat("Muhammed Ali","AI & Cloud Computing Developer"))}
        ${available("Open to internships")}
        <div><b>Education</b>BCA · AI & Cloud · 2024–27</div>
        <div><b>Focus</b>Deep learning · Cloud · Full-stack</div>
        <div><b>Based in</b>Kerala, India</div>
        <b>Top projects</b>
        ${[["travelcrm","TC","Web app · Dashboard","React · Tailwind CSS"],["fake-news","FN","AI / ML","Python · Deep Learning"],["ai-notes","AN","AI · Productivity","Python · Cloud"]].map(([id,mark,category,skills])=>`<button data-action="${id}" class="m-note"><span class="m-badge">${mark}</span><span><b>${category}</b>${titles[id]}<small>${skills}</small></span></button>`).join("")}
        <b>Key skills</b>${chips("Python|React|Node.js|Flask|MongoDB|Deep Learning|Figma|Cloud|GitHub")}
        ${action("download","Download resume","Download","m-primary")}${action("availability","Book a 20-min call","Cal")}${action("email","Email me","Mail1")}`)+link("home",icon("Back")+"Back to full portfolio"));
    section("about","01 — About me","Turning ideas into <em>intelligent</em> products","I’m a BCA student specialising in AI & Cloud Computing. I enjoy taking an idea from a Figma frame to a working product — designing the interface, building it with modern web tools, and adding intelligence with machine learning.",
      action("skills","More about me")+tile(`<b>Now</b><h3>Exploring deep learning and cloud computing.</h3>${chips("Deep Learning|Cloud Computing|Python")}`)+pair(tile(stat("2024–27","BCA · AI & Cloud Computing"))+tile(stat("4+","Featured projects"))+tile(stat("AI + Cloud","Core technical interests"),"m-wide")));
    section("numbers","02 — By the numbers","Measured in <em>shipped</em> work","Availability, quality and the work behind the portfolio. Performance and time split are sample data.",
      tile(`${available("Available for internships")}<h3>Open to internships & <em>collaborations</em></h3><p>Final-year BCA student specialising in AI & Cloud Computing — keen to join teams building intelligent, cloud-ready products.</p>
        <div class="m-stats">${[["Replies in","Under 24 hours"],["Work mode","Remote · Hybrid"],["Graduating","2027"]].map(([k,v])=>`<div><b>${k}</b>${v}</div>`).join("")}</div>
        ${action("availability","Book an intro call","ArrowUr","m-primary")}${action("download","Download résumé","Download")}`,"m-warm")+
      tile(`${row("Lighthouse<small>Performance</small>")}<div class="m-ring">${stat("98","out of 100")}</div>${metrics("Accessibility|Best practices|SEO","100|96|100")}`)+
      tile(`Where my time goes<small>Last 6 months</small>${bars([40,35,25])}${metrics("AI / ML|Web|Cloud","40%|35%|25%")}<div class="m-note"><div><b>Now learning</b>Transformers · CI/CD pipelines</div></div>`)+
      pair([["Layers","20+","Technologies used","Python · React · Flask · Cloud · Git"],["Award","3","Focus areas","AI / ML · Web · Cloud"],["Book","20","Research papers reviewed","Fake-news detection study"],["Grad","2027","BCA graduation","AI & Cloud Computing"]].map(([art,n,title,desc])=>tile(`${row(badge(art)+`<strong>${n}</strong>`)}${title}<small>${desc}</small>`)).join("")));
    const skills=[
      ["Layout","Frontend","Responsive interfaces designed in Figma and built with modern tooling.","HTML|CSS|JavaScript|React|Tailwind CSS|Chart.js"],
      ["Brain","AI / ML","Deep learning experiments in text and image classification.","Deep Learning|NLP|Computer Vision|Model Evaluation"],
      ["Server","Backend","APIs and server-side logic for web apps and PWAs.","Python|Flask|Node.js|Express"],
      ["Db","Database","Relational and document databases for application data.","SQLite|MongoDB|MySQL"],
      ["Cloud1","Cloud / DevOps","Cloud fundamentals, version control and delivery workflows.","Cloud Computing|DevOps|Git & GitHub|CI/CD"],
      ["Tool","Tools","Design, development and testing tools in my daily workflow.","Figma|VS Code|Android Studio|Antigravity"]
    ];
    section("skills","03 — Skills","Tools I <em>work</em> with","",skills.map(([art,name,desc,tags],i)=>tile(`${row(badge(art)+`<div><b>0${i+1}</b><h3>${name}</h3></div>`)}<p>${desc}</p>${chips(tags)}`)).join(""));
    const types="Language|Language|Markup|Styling|Library|Runtime|Framework|Framework|Styling|Database|Database|Database|Version control|Design|Editor|IDE|AI / ML|Infrastructure".split("|");
    const stackOrder="Python|JavaScript|HTML5|CSS3|React|Node.js|Flask|Express|Tailwind CSS|MongoDB|MySQL|SQLite|GitHub|Figma|VS Code|Android Studio|Deep Learning|Cloud".split("|");
    section("stack","04 — Tech stack","The stack behind <em>my work</em>","",`<div class="m-wrap">${filters.map((b,i)=>choice("stack",b.dataset.name.slice(9),i?techGroups.filter(g=>g===b.dataset.name.slice(9)).length:18,i===0)).join("")}</div>`+
      pair(stackOrder.map((t,i)=>`<div class="m-card" data-group="${techGroups[i]}">${glyph(t,26)}<strong>${t}</strong><b>${types[i]}</b></div>`).join("")));
    section("process","05 — How I work","From idea to <em>shipped</em> product","A repeatable workflow that keeps design, code and intelligence in one loop.",
      [["Design","Research, wireframes and polished interfaces in Figma, with a design system from day one.","Figma|Prototyping|Design systems"],
       ["Build","Component-driven front ends in React and Tailwind, backed by Flask or Node.js APIs.","React|Tailwind|Flask|Node.js"],
       ["Add intelligence","Train and evaluate deep learning models for text and image problems, then wrap them in usable products.","Deep Learning|NLP|Python"],
       ["Deploy","Cloud-ready delivery with Git workflows, CI/CD and DevOps practices.","Cloud|DevOps|CI/CD|Git"]].map(([name,desc,tags],i)=>tile(`${row(`<span class="m-badge">0${i+1}</span><h3>${name}</h3>`)}<p>${desc}</p>${chips(tags)}`)).join(""));
    section("experience","06 — Experience","Journey <em>so far</em>","",
      [["2026 – Present","Product & AI projects","Designed the TravelCRM dashboard in Figma and rebuilt it in React, Tailwind and Recharts. Working on deep learning projects including Fake News Detection and handwritten digit recognition.","React|Figma|Deep Learning"],
       ["2025 – 2026","Full-stack mini projects","Built web apps and PWAs with Flask, Node.js and PHP backends, including a habit tracker, weather app and car rental system.","Flask|Node.js|MongoDB|PWA"],
       ["2024 – 2025","Foundations","Started BCA in AI & Cloud Computing — programming, databases and web fundamentals.","Python|SQL|HTML & CSS"]].map(([year,name,desc,tags],i)=>tile(`<b>${year}${i?"":" <span>Now</span>"}</b><h3>${name}</h3><p>${desc}</p>${chips(tags)}`)).join(""));
    section("education","07 — Education & credentials","Learning that <em>backs it up</em>","Formal study plus certificates that keep my skills current.",
      tile(`<b>2024 — 2027</b><h3>BCA — AI & Cloud Computing</h3><p>Yenepoya Institute of Arts, Science, Commerce & Management</p>${chips("Year 1|Year 2|Year 3 · Now")}${chips("Deep Learning|Cloud Computing|DevOps|Software Engineering|Databases|Web Development|Android")}`,"m-warm")+
      `<b>Certifications</b><div class="m-list">${["Cloud Computing","Deep Learning","Web Development","DevOps Basics","Databases","Programming"].map(t=>tile(row(badge("Award")+stat(t,"Issuer · Year")))).join("")}</div>`);
  }

  function choice(group,value,count="",selected=false,disabled=false){
    const art=group==="meeting"?icon(value==="Google Meet"?"Video":"Phone",16):"";
    return `<button type="button" class="m-chip" data-choice="${group}" data-value="${value}" aria-pressed="${selected}" ${disabled?"disabled":""}>${art}${value}${count?`<span>${count}</span>`:""}</button>`;
  }
  function metrics(names,values){
    const data=values.split("|");
    return names.split("|").map((name,i)=>`<div class="m-metric"><span>${name}</span>${data[i]}</div>`).join("");
  }
  function bars(values){
    return `<div class="m-bars">${values.map(n=>`<span style="flex:${n}"></span>`).join("")}</div>`;
  }
  function work(){
    const projectsInfo=[
      ["travelcrm","TC","React · Tailwind · Recharts","Web app · Dashboard","A travel-agency CRM dashboard to manage bookings, clients and revenue in one place — designed in Figma and rebuilt in React with Tailwind and Recharts.","React|Tailwind CSS|Recharts|Figma"],
      ["travelbite","TB","Figma · Frontend","Web app · UI design","A travel and food discovery concept for finding great places to eat and explore.","Figma|Frontend"],
      ["fake-news","FN","Python · Deep Learning · NLP","AI · Deep Learning","A deep learning approach to classify news as real or fake.","Python|Deep Learning|NLP"],
      ["ai-notes","AN","Python · NLP · Cloud","AI · Productivity","An AI-assisted note-taking app that summarises and organises your notes.","Python|NLP|Cloud"]
    ];
    section("resume","08 — Résumé","One page. <em>Everything</em> you need.","A recruiter-friendly summary of my education, projects and skills — ready to download or share.",
      tile(`${row('<img class="m-brand" alt="" src="assets/resume-photo.jpg">'+stat("Muhammed Ali","MERN Stack Developer"))}
        <div>${link("github-profile","GitHub")} · ${link("linkedin","LinkedIn")} · ${link("email","Email")} · ${link("phone","Call")}</div><hr>
        <b>Summary</b><p>BCA student building full-stack applications with React, Node.js, Express and MongoDB. Open to internships and entry-level roles.</p>
        <b>Education</b>${row("<strong>BCA — AI & Cloud Computing</strong>2024–27")}<b>Projects</b>
        ${row("<strong>TrendCart Hub</strong>React · Firebase · Bootstrap")}
        ${row("<strong>Facial Recognition Attendance System</strong>Python · OpenCV · SQLite")}
        <b>Skills</b>${chips("HTML|CSS|JavaScript|React|Python|Node.js|MongoDB|Express.js|Git")}`,"m-paper")+
      tile(`${row(badge("File")+stat("Muhammed_Ali_Resume.pdf","PDF · 1 page"))}${action("download","Download PDF","Download","m-primary")}${action("web","View as web page","ArrowUr")}`)+
      row(badge("File")+stat("ATS-friendly layout","Clean single-column structure that scans in seconds."))+
      row(badge("Link")+stat("GitHub and LinkedIn","Open either profile directly from the PDF."))+
      row(badge("Refresh")+stat("Always current","Updated whenever I ship something new."))+
      action("share","Share portfolio","ArrowUr"));
    const [, , , ,description,tags]=projectsInfo[0];
    section("projects","09 — Featured project","Selected <em>work</em>","",
      action("all","All projects","ArrowR","m-chip")+
      `<div class="m-wrap">${["All","AI / ML","Web"].map((t,i)=>choice("projects",t,i?2:4,!i)).join("")}</div>
      ${action("sort","Sort · Newest ⌄","","m-chip")}
      <article class="m-card m-warm" data-kind="Web"><span class="m-chip m-open">Featured case study</span>
        <h3>${link("travelcrm","TravelCRM")}</h3><p>${description}</p>
        <button class="m-dashboard" data-action="travelcrm" aria-label="View TravelCRM case study">
          ${row(stat("1,284","Bookings +12%")+stat("$86.4k","Revenue +24%")+stat("342","Clients +8%"))}
          <span>${[31,53,38,74,55,87,44,70,94].map(h=>`<i style="height:${h}%"></i>`).join("")}</span>
        </button>${chips(tags)}
        ${pair(action("demo","Live demo","ArrowUr","m-primary")+action("repo","GitHub"))}${link("travelcrm","Case study →")}</article>
      <div class="m-list">${projectsInfo.slice(1).map(([id,abbr,,type,desc,skills],i)=>`<button data-kind="${i?"AI / ML":"Web"}" data-action="${id}" class="m-card m-project"><em>${abbr}</em><b>${type}</b><strong>${titles[id]}</strong><span>${desc}</span>${chips(skills)}</button>`).join("")}</div>`);
    section("responsive","10 — Responsive","Designed for <em>every</em> screen","One design system, three breakpoints — fluid layouts that stay sharp from desktop to phone.",
      [["DeviceBrowser","Desktop · 1920 px"],["Screen","Tablet · 768 px"],["Screen1","Mobile · 390 px"]].map(([art,label])=>`<figure><img src="assets/mobile/${art}.svg" alt=""><figcaption class="m-chip">${label}</figcaption></figure>`).join("")+chips("Fluid 12-column grid|Touch-friendly targets|Dark & light themes|Reduced-motion support"));
    section("github","11 — Open source & activity","Always <em>shipping</em>","Sample data — connect your GitHub to show live activity.",
      action("github-profile","View GitHub profile","ArrowUr")+
      tile(`Contribution activity<small>Last 12 months · sample data</small>
        <div class="m-heat" aria-hidden="true">${Array.from({length:182},(_,i)=>`<i style="opacity:${.08+.92*Math.pow(Math.abs(Math.sin(i*73)*Math.cos(i*11)),2)}"></i>`).join("")}</div>
        <small>Weekly commits · last 12 weeks</small><div class="m-week">${[35,54,44,65,50,79,60,89,72,80,100,88].map(n=>`<i style="height:${n}%"></i>`).join("")}</div>
        <div class="m-stats">${stat("1284","Contributions")}${stat("12 days","Current streak")}${stat("37","Pull requests")}</div>`)+
      tile(`Top languages${bars([42,26,17,9,6])}${metrics("Python|JavaScript|HTML / CSS|Jupyter|Other","42%|26%|17%|9%|6%")}`)+
      tile("Recent commits"+[["feat: revenue chart + date filters","travelcrm · 2h ago"],["fix: tokenizer edge cases","fake-news · yesterday"],["docs: README + demo gif","ai-notes · 3 days ago"]].map(([name,desc])=>row(badge("Commit")+stat(name,desc))).join("")));
    section("services","12 — Work with me","Ways we can <em>work together</em>","Whether it’s a team role, a shared build or a one-off design.",
      [["Briefcase","For teams","Internship","A reliable pair of hands for AI/ML, cloud or full-stack work — ready to learn fast and ship.","Python & ML experiments|React + Tailwind front ends|Cloud, Git & CI/CD basics","Available 2026–27","Start a conversation"],
       ["Users","Most requested","Project collaboration","Idea to shipped product — I design in Figma, build in React and add intelligence with Python.","Design system + prototype|Full-stack build with APIs|Weekly demos, clean handoff","Typical start within a week","Book an intro call"],
       ["Layout","For startups","UI & dashboard design","Polished dashboards, CRMs and landing pages — responsive and developer-ready.","Dashboards & CRM screens|Reusable component libraries|Responsive web builds","Fixed-scope quotes","Request a quote"]].map(([art,label,title,desc,list,note,cta],i)=>tile(`${row(badge(art)+`<b class="m-chip">${label}</b>`)}<h3>${title}</h3><p>${desc}</p>${list.split("|").map(t=>row(icon("Check",20)+t)).join("")}<small>${note}</small>${action(i===1?"availability":"contact",cta,"ArrowUr",i===1?"m-primary":"")}`,i===1?"m-warm":"")).join(""));
    section("ask","13 — Ask my portfolio","Ask my <em>portfolio</em>","Ask about my projects, skills and résumé and get answers in seconds.",
      tile(`${row(badge("Spark")+stat("Ali’s Assistant","Online · answers from my work")+"<b>Beta</b>")}
        <div id="m-messages" role="log" aria-label="Portfolio answers">
          <span class="m-chip m-primary">Summarise his best project</span>
          <div class="m-card">TravelCRM is his flagship — a travel-agency CRM he designed in Figma and rebuilt in React, Tailwind and Recharts to manage bookings, clients and revenue in one dashboard.
          <b>Sources</b><div class="m-wrap">${action("travelcrm","↗ TravelCRM","","m-chip")}${action("skills","↗ Skills · Frontend","","m-chip")}</div></div>
        </div><b>Try asking</b>
        <div class="m-wrap">${prompts.slice(1).map(b=>action("prompt",$("p",b).textContent.trim(),"","m-chip")).join("")}</div>
        <form id="m-chat" class="m-note"><input aria-label="Ask about the portfolio" placeholder="Ask about projects, skills…" required>
          <button type="button" data-action="voice" aria-label="Voice input">${icon("Mic",20)}</button><button aria-label="Send question">${icon("Send")}</button></form>
        <small>Answers are based on this portfolio only.</small>`,"m-panel")+
      [["Grounded in my real work","Answers come only from this portfolio"],["Always cites its sources","Each reply links back to a project or section"],["Private by design","No chats are stored or used for training"]].map(([t,d])=>row(icon("Check",22)+stat(t,d))).join(""));
    section("testimonials","14 — Kind words","Kind <em>words</em>","Sample quotes for layout only — replace with real feedback from mentors and teammates.",
      [["FM","Faculty mentor","BCA · AI & Cloud Computing","He turns a Figma frame into a working product faster than anyone in the batch — and he explains the why behind every decision."],
       ["PT","Project teammate","Hackathon · TravelCRM","Reliable, quick to learn and a pleasure to work with. His React dashboard was the cleanest in our review."],
       ["CO","Collaborator","Open-source & college projects","Great communicator — he documents his work, ships on time and asks the right questions early."]].map(([mark,t,d,q])=>tile(`<div class="m-stars">★★★★★</div><blockquote>“${q}”</blockquote>${row(`<span class="m-brand">${mark}</span>`+stat(t,d))}`)).join(""));
    section("writing","15 — Writing","Notes from the <em>build</em>","",action("blog","View all posts","ArrowUr")+`<p>Sample article titles for layout — replace with your real write-ups.</p>`+
      [["AI · Deep learning","What 20 research papers taught me about spotting fake news",8],["Web · Design","From Figma frame to React: rebuilding TravelCRM",6],["Cloud · DevOps","Shipping a Flask API without burning student credits",5]].map(([type,t,n],i)=>`<button data-action="blog" class="m-card m-article"><span>${icon("Book",24)}</span><b>${type}</b><strong>${t}</strong>${!i?"A plain-English tour of the models, datasets and pitfalls behind my deep-learning report.":""}<small>Muhammed Ali · ${n} min read</small></button>`).join(""));
    section("lately","16 — Lately","Building, learning, <em>shipping</em>","What I’m focused on right now.",
      [["Hammer","Building","TravelCRM — Figma to React redesign","Rebuilding the agency dashboard with React, Tailwind and Recharts."],["Book","Learning","Cloud & DevOps workflows","Git workflows, CI/CD and cloud fundamentals from my BCA track."],["Compass","Exploring","Deep learning for fake-news detection","Reviewing 20 research papers on text classification."]].map(([art,t,name,desc])=>tile(`${row(badge(art)+`<b>${t}</b>`)}<h3>${name}</h3><p>${desc}</p>`)).join(""));
  }

  const navItems = {home:"Home",about:"About",skills:"Skills",projects:"Projects",experience:"Experience",education:"Education",resume:"Résumé",ask:"Ask my portfolio",availability:"Book a call",contact:"Contact"};
  const profiles={"github-profile":"GitHub",linkedin:"LinkedIn",...(cfg.instagram?{instagram:"Instagram"}:{})};
  const socialItems={...profiles,email:"Email",phone:"Call",whatsapp:"WhatsApp"};
  const linksFor = items=>Object.entries(items).map(([key,label])=>link(key,label)).join("");
  function connect(){
    section("availability","17 — Availability","Let’s find <em>a time</em>","Book a 20-min intro call — internships, collaborations, or just to talk product. Free, friendly, no pressure.",
      tile(`<h3 id="m-month"></h3><small>Pick a day that works — weekdays are open</small>
        <div id="m-days"></div><small id="m-date"></small><b>Available times</b>
        <div class="m-wrap">${[...originalSlots,"7:30 PM"].map(t=>choice("slot",t,"",t===time,t==="7:30 PM")).join("")}</div>
        ${pair(["Google Meet","Phone call"].map(t=>choice("meeting",t,"",t===meeting)).join(""))}
        <div class="m-note">When <strong id="m-when"></strong></div>${action("confirm","Confirm","","m-primary")}`));
    section("faq","18 — FAQ","Questions, <em>answered</em>","Quick answers before we talk.",
      faqs.map((f,i)=>`<details name="questions" class="m-card" ${!i?"open":""}><summary><b>0${i+1}</b>${$$("p",layer("Question",f))[1].textContent.trim()}</summary><p>${$("p",layer("Answer",f)).textContent.trim()}</p></details>`).join("")+
      tile(`<h3>Still curious?</h3><p>Send a message and let’s talk about your project or internship.</p>${action("contact","Contact me","ArrowUr","m-primary")}`,"m-warm"));
    section("contact","19 — Contact","Let’s work <em>together</em>","Have a project, internship or idea in mind? Send a message and I’ll get back to you.",
      action("focus","Send a message","Send","m-primary")+action("email","Email me","Mail1")+action("phone","+91 77367 73466","Phone")+action("whatsapp","Chat on WhatsApp","Chat","m-open")+
      `<form id="m-contact" class="m-card m-panel"><h3>Send a quick message</h3><p>Fill the form and I’ll get back to you.</p>
        <label>Name<span class="m-note">${icon("User")}<input name="Name" placeholder="Your name" required autocomplete="name"></span></label>
        <label>Email<span class="m-note">${icon("Mail1")}<input name="Email" type="email" placeholder="you@email.com" required autocomplete="email"></span></label>
        <small>I’m interested in</small><div class="m-wrap">${chipsForContact()}</div>
        <label>Message<textarea class="m-note" name="Message" placeholder="Tell me about your project or idea…" required></textarea></label>
        <button class="m-btn m-primary">Send message ${icon("Send")}</button>
        <small>${icon("Lock",14)} Your details stay private.</small></form>
        <b>Find me on</b><div class="m-wrap">${Object.entries(socialItems).map(([k,t])=>action(k,t+" ↗","","m-chip")).join("")}</div>`);
    pages.sitemap=`<form id="m-news" class="m-card m-warm"><b>Stay in the loop</b><h3>New projects & notes, <em>occasionally.</em></h3><p>A short email when I ship something new or learn something worth sharing. No spam, ever.</p>
      <label class="m-note">${icon("Mail1")}<input type="email" aria-label="Newsletter email" placeholder="you@email.com" required autocomplete="email"></label>
      <button class="m-btn m-primary">Subscribe ${icon("Send")}</button><small>✓ One email a month at most · unsubscribe anytime</small></form>
      ${row(brand+"<h3>Muhammed Ali</h3>")}<p>AI & Cloud Computing developer building intelligent, cloud-ready products — from deep learning experiments to polished full-stack apps.</p>
      ${available("Open to internships & collaborations")}
      ${pair(`<div><b>Navigate</b>${linksFor({...Object.fromEntries(Object.entries(navItems).slice(0,6)),certifications:"Certifications",contact:"Contact"})}</div>
        <div><b>Work</b>${linksFor({...titles,resume:"Résumé"})}</div><div><b>Connect</b>${linksFor(socialItems)}</div>`)}
      <hr>${row("<small>Designed in Figma · Built with HTML, CSS & JavaScript</small>"+action("home",icon("ArrowUp",14)+"Back to top","","m-chip"))}`;
    pages.wordmark="Muhammed Ali";
    pages.footer=`<hr><small>© ${today.getFullYear()} Muhammed Ali · AI & Cloud Computing Developer</small>
      ${row(link("home","Back to top ↑"))}<div class="m-wrap">${linksFor(profiles)}</div>`;
  }
  function chipsForContact(){
    return named("Chip /",layer("Interest Chips",contacts)).map(b=>{
      const name=b.dataset.name.slice(7);
      return choice("interest",name,"",name===interest);
    }).join("");
  }
  function navigation(){
    const items = Object.entries(navItems);
    const menu = rows=>rows.map(([k,v])=>action(k,v,"ArrowR","m-link")).join("");
    document.body.insertAdjacentHTML("beforeend",`
      <nav class="m-ui m-tabs" aria-label="Quick navigation">
        ${[["home","Home","Home"],["projects","Work","Folder"],["ask","Ask AI","Spark"],["availability","Book","Calendar"],["contact","Contact","Mail"]].map(([key,label,art])=>`<button data-action="${key}">${icon(art,22)}${label}</button>`).join("")}
      </nav>
      <dialog class="m-ui" id="m-menu" aria-label="Site menu">
        <div>${row(brand+"<strong>Muhammed Ali</strong>"+action("close","","X","m-square"))}
        <b>Explore</b>${menu(items.slice(0,7))}
        <b>Connect</b>${menu(items.slice(7))}
        ${pair(action("contact","Hire me","ArrowUr","m-primary")+action("whatsapp","Chat","Chat"))}</div>
      </dialog>`);
    $('#m-menu [data-action="close"]').setAttribute("aria-label","Close menu");
    const buttons=$$(".m-tabs button");
    function track(){
      if(!phone.matches)return;
      let current=buttons[0];
      for(const b of buttons) {
        const section=$("#"+b.dataset.action);
        if(section.offsetHeight && section.getBoundingClientRect().top < innerHeight*.4) current=b;
      }
      buttons.forEach(b=>b===current?b.setAttribute("aria-current","location"):b.removeAttribute("aria-current"));
    }
    addEventListener("scroll",track,{passive:true});
    addEventListener("resize",track);
    track();
  }
  function refreshBooking(){
    // Keep a date picked on the full calendar in view after a resize.
    const end=new Date(today.getFullYear(),today.getMonth(),today.getDate()+5);
    const start=chosenDate>end?chosenDate:today;
    const dates=Array.from({length:6},(_,i)=>new Date(start.getFullYear(),start.getMonth(),start.getDate()+i));
    $("#m-month").textContent=chosenDate.toLocaleDateString("en-GB",{month:"long",year:"numeric"});
    $("#m-days").innerHTML=dates.map(d=>`<button type="button" data-choice="date" data-value="${+d}" aria-label="${d.toDateString()}" aria-pressed="${+d===+chosenDate}" ${[0,6].includes(d.getDay())?"disabled":""}><b>${d.toLocaleDateString("en-GB",{weekday:"short"})}</b>${d.getDate()}</button>`).join("");
    $("#m-date").textContent=node("62:538").textContent+" · 20-min intro call · IST (UTC+5:30)";
    $("#m-when").textContent=node("67:438").textContent+" · "+time;
    $('[data-action="confirm"]').textContent="Confirm "+$("#m-when").textContent+" ↗";
    for(const el of $$('.m-ui [data-choice="slot"],.m-ui [data-choice="meeting"]'))el.setAttribute("aria-pressed",el.dataset.value===(el.dataset.choice==="slot"?time:meeting));
  }
  function choose(el){
    const {choice:group,value}=el.dataset;
    $$(`.m-ui [data-choice="${group}"]`).forEach(b=>b.setAttribute("aria-pressed",b===el));
    if(group==="stack")$$(".m-ui [data-group]").forEach(card=>card.hidden=value!=="All"&&card.dataset.group!==value);
    if(group==="projects")$$(".m-ui [data-kind]").forEach(card=>card.hidden=value!=="All"&&card.dataset.kind!==value);
    if(group==="date"){
      chosenDate=new Date(+value);
      monthStart=new Date(chosenDate.getFullYear(),chosenDate.getMonth(),1);
      updateBooking();drawMonth();
      $(`#m-days [data-value="${value}"]`).focus({preventScroll:true});
    }
    if(group==="slot")slots[originalSlots.indexOf(value)].click();
    if(group==="meeting")segments.find(b=>b.textContent.trim()===value).click();
    if(group==="interest")layer("Chip / "+value,contacts).click();
  }
  function wire(){
    const menu=$("#m-menu"),input=$("#m-chat input"),form=$("#m-contact");
    const cards=$$("#projects .m-project");
    const actions={
      menu:()=>menu.showModal(),close:()=>menu.close(),
      theme:()=>{prefs.theme=root.dataset.theme==="light"?"dark":"light";applyPrefs();},
      recruiter:switchRecruiter,download:downloadResume,web:()=>location.assign("resume.html"),
      share:async()=>{
        if(location.protocol==="file:")return message("Sharing is available on the hosted site.");
        try{
          if(navigator.share) await navigator.share({title:document.title,url:location.href});
          else {await navigator.clipboard.writeText(location.href);message("Portfolio link copied.");}
        }catch(e){if(e.name!=="AbortError")message("Copy the link from your browser’s address bar.");}
      },
      all:()=>{$('.m-ui [data-choice="projects"]').click();go("projects");},
      sort:b=>{
        const sorted=b.getAttribute("aria-pressed")!=="true";
        b.setAttribute("aria-pressed",sorted);b.textContent=sorted?"Sort · A–Z ⌄":"Sort · Newest ⌄";
        const order=sorted?[...cards].sort((a,b)=>titles[a.dataset.action].localeCompare(titles[b.dataset.action])):cards;
        cards[0].parentElement.append(...order);
      },
      demo:()=>external(cfg.projects.travelcrm.demo,"Live demo"),
      repo:()=>external(cfg.projects.travelcrm.github,"GitHub project"),
      blog:()=>external(cfg.blog,"The blog"),
      prompt:b=>ask(b.textContent,$("#m-messages"),input),
      voice:()=>dictate(input),confirm:confirmBooking,focus:()=>form.elements.Name.focus()
    };
    document.addEventListener("click",e=>{
      const b=e.target.closest(".m-ui button");
      if(!b)return;
      if(b.dataset.choice)return choose(b);
      const key=b.dataset.action;
      if(!key)return;
      if(menu.open&&key!=="close")menu.close();
      if(actions[key])actions[key](b);
      else if(titles[key])project(key);
      else if(socialItems[key])social(key==="github-profile"?"github":key);
      else go(key);
    });
    $("#m-chat").onsubmit=e=>{e.preventDefault();ask(input.value,$("#m-messages"),input);};
    form.onsubmit=e=>{e.preventDefault();sendEnquiry(form.elements);};
    $("#m-news").onsubmit=e=>{e.preventDefault();external(cfg.newsletter,"The newsletter signup");};
    if(cfg.email)$('#contact .m-ui [data-action="email"]').textContent=cfg.email;
    const sync=()=>{
      $('.m-ui [data-action="theme"]').setAttribute("aria-pressed",root.dataset.theme==="light");
      $('.m-ui [data-action="recruiter"]').setAttribute("aria-pressed",root.dataset.recruiter==="true");
    };
    new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:["data-theme","data-recruiter"]});
    sync();
    const clock=()=>$("#m-time").textContent=node("62:580").textContent;
    new MutationObserver(clock).observe(node("62:580"),{childList:true});
    clock();
    new MutationObserver(refreshBooking).observe(node("67:440"),{childList:true});
    refreshBooking();
    const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
      if(!isIntersecting)return;
      target.classList.add("m-in");
      reveal.unobserve(target);
    }));
    $$("main .m-ui > .m-card, main .m-ui > .m-intro").forEach(el=>reveal.observe(el));
  }
  function layout(){
    if(phone.matches&&!pages.home){
      build();work();connect();
      for(const [id,html] of Object.entries(pages)) {
        $("#"+id).insertAdjacentHTML("beforeend",`<div class="m-ui m-section">${html}</div>`);
      }
      navigation();wire();
      root.classList.add("phone-ready");
    }
    if(!pages.home)return;
    if(!phone.matches)$("#m-menu").close();
    (phone.matches?$("#resume"):$("#technologies")).after(projects);
  }
  phone.addEventListener("change",layout);
  layout();
})();
