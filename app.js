const starterResources = [
 {id:1,title:"Blox Fruits Beginner Roadmap",category:"guides",game:"Blox Fruits",emoji:"🧭",date:"2026-12-10",desc:"A simple progression roadmap covering early-game priorities, quests and useful milestones.",long:"Start with the basics: complete quests suited to your level, spend stats consistently, learn enemy patterns and upgrade your equipment as you progress. This guide is designed for newer players and focuses on fair-play tips.",url:"https://www.roblox.com/games/2753915549/Blox-Fruits",featured:1},
 {id:2,title:"Fruit Mastery Explained",category:"guides",game:"Blox Fruits",emoji:"🍈",date:"2026-12-08",desc:"Understand mastery, moves and how to build a steady practice routine.",long:"Learn what mastery unlocks, how to read move requirements and how to practice safely in ordinary gameplay. Includes a checklist for tracking your progress.",url:"https://www.roblox.com/games/2753915549/Blox-Fruits",featured:2},
 {id:3,title:"Balanced Sword Build",category:"builds",game:"Blox Fruits",emoji:"⚔️",date:"2026-12-06",desc:"A beginner-friendly build concept focused on balanced stats and reliable play.",long:"A balanced build is easier to learn than a highly specialized setup. Adapt your stat allocation to your current level and the way you enjoy playing. Treat this as a starting point, not a strict rule.",url:"https://www.roblox.com/games/2753915549/Blox-Fruits",featured:3},
 {id:4,title:"Fruit Comparison Checklist",category:"tools",game:"Blox Fruits",emoji:"📊",date:"2026-12-04",desc:"Compare fruits by playstyle, mobility, utility and how much fun you have using them.",long:"Use the checklist to compare a fruit's moves, mobility, range, ease of use and fit for your preferred playstyle. There is no single best choice for every player.",url:"https://www.roblox.com/games/2753915549/Blox-Fruits",featured:4},
 {id:5,title:"PvP Fundamentals",category:"guides",game:"Blox Fruits",emoji:"🎯",date:"2026-12-02",desc:"Practice timing, movement, awareness and learning from each match.",long:"Focus on reading your opponent, managing cooldowns, practicing movement and reviewing what worked after a match. Keep practice friendly and respect other players.",url:"https://www.roblox.com/games/2753915549/Blox-Fruits",featured:5},
 {id:6,title:"Mobile Controls Setup",category:"tools",game:"Roblox",emoji:"📱",date:"2026-11-29",desc:"A practical checklist for comfortable mobile controls and screen layout.",long:"Keep frequently used controls within comfortable reach, avoid covering important screen information and adjust sensitivity gradually. Test changes in a low-pressure session.",url:"https://www.roblox.com",featured:6},
 {id:7,title:"Raid Preparation Guide",category:"guides",game:"Blox Fruits",emoji:"🌋",date:"2026-11-25",desc:"What to review before joining a raid with friends or other players.",long:"Check your equipment, understand the activity's requirements, communicate with your team and make sure you know the objective. Cooperation and preparation matter more than rushing.",url:"https://www.roblox.com/games/2753915549/Blox-Fruits",featured:7},
 {id:8,title:"Team Support Build",category:"builds",game:"Blox Fruits",emoji:"🛡️",date:"2026-11-20",desc:"A team-oriented build idea for players who enjoy helping their group.",long:"Coordinate with teammates and choose abilities that complement the group. A support-oriented approach can make team activities more organized and enjoyable.",url:"https://www.roblox.com/games/2753915549/Blox-Fruits",featured:8}
];
const $ = s => document.querySelector(s);
const grid=$("#resourceGrid"), search=$("#searchInput"), tabs=$("#filterTabs");
let resources = [...starterResources, ...JSON.parse(localStorage.getItem("nexus_custom")||"[]")];
let saved = new Set(JSON.parse(localStorage.getItem("nexus_saved")||"[]"));
let activeFilter="all", currentDetail=null, toastTimer;
const categoryName = c => ({guides:"Guide",builds:"Build",tools:"Tool"}[c]||"Resource");
function persist(){localStorage.setItem("nexus_saved",JSON.stringify([...saved]));localStorage.setItem("nexus_custom",JSON.stringify(resources.filter(r=>r.custom)));}
function showToast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2300);}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function getVisible(){
 let q=search.value.trim().toLowerCase(), list=resources.filter(r=>(activeFilter==="all"||r.category===activeFilter||(activeFilter==="saved"&&saved.has(r.id)))&&(!q||[r.title,r.game,r.desc,categoryName(r.category)].join(" ").toLowerCase().includes(q)));
 const sort=$("#sortSelect").value;
 if(sort==="az")list.sort((a,b)=>a.title.localeCompare(b.title));
 else if(sort==="newest")list.sort((a,b)=>b.date.localeCompare(a.date));
 else list.sort((a,b)=>(a.featured||99)-(b.featured||99));
 return list;
}
function render(){
 const list=getVisible();grid.innerHTML=list.map((r,i)=>`<article class="resource-card">
  <div class="card-cover cover-${r.category}"><span class="cover-index">N / ${String(i+1).padStart(2,"0")}</span><span class="cover-emoji">${escapeHTML(r.emoji||"✦")}</span><button class="save-btn ${saved.has(r.id)?"saved":""}" data-save="${r.id}" aria-label="Save ${escapeHTML(r.title)}">${saved.has(r.id)?"♥":"♡"}</button></div>
  <div class="card-body"><div class="card-meta"><span class="tag ${r.category}">${categoryName(r.category)}</span><span class="meta-dot">•</span><span>${new Date(r.date+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short"})}</span></div><h3>${escapeHTML(r.title)}</h3><p>${escapeHTML(r.desc)}</p><div class="card-footer"><span class="game-label">${escapeHTML(r.game)}</span><button class="open-link" data-open="${r.id}">View details <span>↗</span></button></div></div></article>`).join("");
 $("#emptyState").classList.toggle("hidden",list.length!==0);grid.classList.toggle("hidden",list.length===0);
 $("#resultsLabel").textContent=`Showing ${list.length} of ${resources.length} resources`;
 $("#resourceCount").textContent=String(resources.length).padStart(2,"0");$("#allCount").textContent=resources.length;
 tabs.querySelectorAll(".filter-tab").forEach(b=>b.classList.toggle("active",b.dataset.filter===activeFilter));
}
function openDetail(id){const r=resources.find(x=>x.id===Number(id));if(!r)return;currentDetail=r;$("#detailCover").className=`detail-cover cover-${r.category}`;$("#detailEmoji").textContent=r.emoji||"✦";$("#detailCategory").textContent=categoryName(r.category);$("#detailCategory").className=`tag ${r.category}`;$("#detailDate").textContent=new Date(r.date+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"});$("#detailTitle").textContent=r.title;$("#detailDescription").textContent=r.desc;$("#detailLong").textContent=r.long||r.desc;$("#detailSave").textContent=saved.has(r.id)?"♥ Saved":"♡ Save";$("#detailModal").classList.remove("hidden");}
function closeModals(){$$(".modal-backdrop").forEach(m=>m.classList.add("hidden"))}
function $$(s){return [...document.querySelectorAll(s)]}
tabs.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;render()});
search.addEventListener("input",render);$("#sortSelect").addEventListener("change",render);
grid.addEventListener("click",e=>{const save=e.target.closest("[data-save]"),open=e.target.closest("[data-open]");if(save){const id=Number(save.dataset.save);saved.has(id)?saved.delete(id):saved.add(id);persist();render();if(currentDetail?.id===id)$("#detailSave").textContent=saved.has(id)?"♥ Saved":"♡ Save";}if(open)openDetail(open.dataset.open);});
$("#clearFilters").addEventListener("click",resetFilters);$("#resetSearch").addEventListener("click",resetFilters);
function resetFilters(){activeFilter="all";search.value="";$("#sortSelect").value="featured";render();}
$("#detailSave").addEventListener("click",()=>{if(!currentDetail)return;const id=currentDetail.id;saved.has(id)?saved.delete(id):saved.add(id);persist();render();$("#detailSave").textContent=saved.has(id)?"♥ Saved":"♡ Save";showToast(saved.has(id)?"Added to saved resources":"Removed from saved resources");});
$("#detailAction").addEventListener("click",()=>{if(currentDetail?.url)window.open(currentDetail.url,"_blank","noopener,noreferrer");});
$("#openSubmit").addEventListener("click",()=>$("#submitModal").classList.remove("hidden"));$("#bannerSubmit").addEventListener("click",()=>$("#submitModal").classList.remove("hidden"));
$$("[data-close]").forEach(b=>b.addEventListener("click",closeModals));$$(".modal-backdrop").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModals()}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModals();if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus();}});
$("#submitForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);const title=f.get("title").trim(),url=f.get("url").trim();if(url&&!/^https?:\/\//i.test(url)){showToast("Please enter a valid http(s) link");return;}const item={id:Date.now(),title,category:f.get("category"),game:f.get("game").trim(),emoji:({guides:"📘",builds:"🧩",tools:"🛠️"})[f.get("category")],date:new Date().toISOString().slice(0,10),desc:f.get("description").trim(),long:f.get("description").trim(),url:url||"https://www.roblox.com",featured:99,custom:true};resources.push(item);persist();e.target.reset();closeModals();resetFilters();showToast("Resource added to this browser");});
$("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("nexus_theme",document.body.classList.contains("light")?"light":"dark");});
if(localStorage.getItem("nexus_theme")==="light")document.body.classList.add("light");
$("#mobileMenu").addEventListener("click",()=>$(".desktop-nav").classList.toggle("open"));
$$(".nav-link").forEach(a=>a.addEventListener("click",()=>$(".desktop-nav").classList.remove("open")));
$("#year").textContent=new Date().getFullYear();render();
