const tracks=[
{id:"midnight-city",title:"Midnight City",artist:"M83",album:"Hurry Up, We're Dreaming",year:"2011",duration:"4:03",seconds:243,genre:"Electronic",cover:"M83",art:"art-silver"},
{id:"nightcall",title:"Nightcall",artist:"Kavinsky",album:"OutRun",year:"2013",duration:"4:18",seconds:258,genre:"Synthwave",cover:"NIGHT",art:"art-violet"},
{id:"intro",title:"A Walk",artist:"Tycho",album:"Dive",year:"2011",duration:"5:16",seconds:316,genre:"Ambient",cover:"TYCHO",art:"art-blue"},
{id:"open-eye",title:"Open Eye Signal",artist:"Jon Hopkins",album:"Immunity",year:"2013",duration:"7:48",seconds:468,genre:"Electronic",cover:"JH",art:"art-silver"},
{id:"weightless",title:"Weightless",artist:"Marconi Union",album:"Without You",year:"2009",duration:"8:09",seconds:489,genre:"Ambient",cover:"SLOW",art:"art-amber"},
{id:"wait",title:"Intro",artist:"The xx",album:"xx",year:"2009",duration:"2:07",seconds:127,genre:"Indie electronic",cover:"THE XX",art:"art-blue"}
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const likedKey="sonora-liked-v2",prefsKey="sonora-prefs-v2";
let liked=new Set(readStore(likedKey,[])),prefs=readStore(prefsKey,{accent:"silver",glass:true,visualizer:true});
let current=tracks[0],playing=false,elapsed=0,activeFilter="all",queue=tracks.slice(1),shuffle=false,repeat=false,history=["home"],historyIndex=0;
function readStore(k,fallback){try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}}
function saveStore(){localStorage.setItem(likedKey,JSON.stringify([...liked]));localStorage.setItem(prefsKey,JSON.stringify(prefs))}
function time(s){return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2400)}
function showPage(page,remember=true){const el=$("#"+page+"-page");if(!el)return;$$(".page-view").forEach(p=>{p.hidden=p!==el;p.classList.toggle("active-page",p===el)});$$(".nav-item[data-page]").forEach(n=>n.classList.toggle("active",n.dataset.page===page));if(remember&&history[historyIndex]!==page){history=history.slice(0,historyIndex+1);history.push(page);historyIndex=history.length-1}if(page==="library")renderLibrary();if(page==="queue")renderQueue();if(page==="search")renderSearch($("#search-input").value);$("#global-search").blur()}
function setTrack(track,notify=false){current=track;elapsed=0;$("#dock-title").textContent=track.title;$("#dock-artist").textContent=track.artist+" · "+track.album;$("#dock-cover").textContent=track.cover;$("#dock-cover").className="dock-cover "+track.art;$("#rail-title").textContent=track.title;$("#rail-artist").textContent=track.artist;$("#rail-art").className="rail-art "+track.art;$("#rail-art span").textContent=track.cover;$("#queue-current-title").textContent=track.title;$("#queue-current-artist").textContent=track.artist+" · "+track.album;$("#duration").textContent=track.duration;$("#current-time").textContent="0:00";$("#seek-bar").value=0;$("#like-button").textContent=liked.has(track.id)?"♥":"♡";$("#like-button").classList.toggle("liked",liked.has(track.id));$("#lyrics-content").innerHTML='<p class="lyric-line muted">Lyrics are not connected yet.</p><p class="lyric-line active">Your listening space.</p><p class="lyric-line">A clean view of the music.</p><p class="lyric-line muted">A licensed lyrics source is required.</p>';if(notify)toast("Demo-Track ausgewählt. Spotify ist noch nicht verbunden.");renderQueue()}
function togglePlay(){playing=!playing;$("#play-button").textContent=playing?"Ⅱ":"▶";$$(".playing-bars").forEach(el=>el.style.opacity=playing?"1":".45");if(playing)toast("Demo-Modus: Spotify-Wiedergabe ist noch nicht verbunden.");}
function nextTrack(dir=1){let idx=tracks.indexOf(current);let next;if(shuffle){const choices=tracks.filter(t=>t!==current);next=choices[Math.floor(Math.random()*choices.length)]}else next=tracks[(idx+dir+tracks.length)%tracks.length];setTrack(next,true)}
function toggleLike(){if(liked.has(current.id))liked.delete(current.id);else liked.add(current.id);saveStore();$("#like-button").textContent=liked.has(current.id)?"♥":"♡";$("#like-button").classList.toggle("liked",liked.has(current.id));renderLibrary();renderSearch($("#search-input").value)}
function row(track,index){const el=document.createElement("div");el.className="track-row";const n=document.createElement("span");n.className="track-number";n.textContent=String(index+1).padStart(2,"0");const main=document.createElement("button");main.className="track-main";main.innerHTML='<span class="track-thumb '+track.art+'"></span><span class="track-copy"><strong></strong><small></small></span>';main.querySelector(".track-thumb").textContent=track.cover;main.querySelector("strong").textContent=track.title;main.querySelector("small").textContent=track.artist+" · "+track.album;main.addEventListener("click",()=>{setTrack(track,true);showPage("home")});const genre=document.createElement("span");genre.className="track-genre";genre.textContent=track.genre;const duration=document.createElement("span");duration.className="track-duration";duration.textContent=track.duration;const actions=document.createElement("span");actions.className="row-actions";const like=document.createElement("button");like.className="row-like"+(liked.has(track.id)?" liked":"");like.textContent=liked.has(track.id)?"♥":"♡";like.setAttribute("aria-label","Track merken");like.addEventListener("click",()=>{liked.has(track.id)?liked.delete(track.id):liked.add(track.id);saveStore();renderLibrary();renderSearch($("#search-input").value)});actions.append(like);el.append(n,main,genre,duration,actions);return el}
function renderList(container,list){container.replaceChildren();if(!list.length){const empty=document.createElement("div");empty.className="no-results";empty.textContent="Hier ist noch nichts. Speichere Tracks mit dem Herzsymbol.";container.append(empty);return}list.forEach((t,i)=>container.append(row(t,i)))}
function renderHome(){renderList($("#home-track-list"),tracks.slice(0,4))}
function renderSearch(query=""){const q=query.trim().toLowerCase();const found=tracks.filter(t=>(activeFilter==="all"||t.genre===activeFilter)&&[t.title,t.artist,t.album,t.genre].join(" ").toLowerCase().includes(q));$("#search-results-title").textContent=q?'Ergebnisse für „'+query+'“':"Ein guter Anfang";$("#search-count").textContent=found.length+" TRACKS";renderList($("#search-results"),found)}
function renderLibrary(){const list=tracks.filter(t=>liked.has(t.id));$("#library-count").textContent=String(list.length).padStart(2,"0")+" TRACKS";$("#library-summary").textContent=list.length?list.length+" gespeicherte Tracks auf diesem Gerät.":"Deine gespeicherten Tracks erscheinen hier.";renderList($("#library-list"),list)}
function renderQueue(){renderList($("#queue-list"),queue);$("#queue-current-title").textContent=current.title;$("#queue-current-artist").textContent=current.artist+" · "+current.album}
function setAccent(accent){prefs.accent=accent;document.body.classList.remove("accent-violet","accent-blue","accent-amber");if(accent!=="silver")document.body.classList.add("accent-"+accent);$$(".swatch").forEach(b=>b.classList.toggle("selected",b.dataset.accent===accent));saveStore()}
function applyPrefs(){setAccent(prefs.accent);$("#glass-toggle").checked=prefs.glass;$("#visualizer-toggle").checked=prefs.visualizer;document.body.classList.toggle("glass-off",!prefs.glass);document.body.classList.toggle("visualizer-off",!prefs.visualizer)}
function connectSpotify(){toast("Spotify-OAuth ist noch nicht eingerichtet. Der Demo-Modus bleibt aktiv.")}
function queueTrack(track){if(!queue.some(t=>t.id===track.id)&&track.id!==current.id)queue.push(track);renderQueue();toast(track.title+" zur Queue hinzugefügt.")}
$$(".nav-item[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
$$("[data-goto]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.goto)));
$$(".quick-card").forEach(b=>b.addEventListener("click",()=>{const t=tracks.find(t=>t.id===b.dataset.track);if(t){setTrack(t,true);showPage("home")}}));
$$(".brand").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();showPage("home")}));
$("#hero-play").addEventListener("click",()=>showPage("search"));
$("#play-button").addEventListener("click",togglePlay);
$("#next-button").addEventListener("click",()=>nextTrack(1));
$("#previous-button").addEventListener("click",()=>nextTrack(-1));
$("#like-button").addEventListener("click",toggleLike);
$("#queue-button").addEventListener("click",()=>showPage("queue"));
$("#lyrics-button").addEventListener("click",()=>{const shell=$(".desktop-shell");if(innerWidth>1250)shell.classList.toggle("rail-open");else toast("Lyrics und Trackdetails findest du in der rechten Player-Leiste auf breiten Fenstern.")});
$("#close-rail").addEventListener("click",()=>$(".desktop-shell").classList.remove("rail-open"));
$("#expand-button").addEventListener("click",()=>{$(".desktop-shell").classList.toggle("rail-open");showPage("home")});
$("#connect-button").addEventListener("click",connectSpotify);$("#settings-connect").addEventListener("click",connectSpotify);
$("#shuffle-button").addEventListener("click",()=>{shuffle=!shuffle;$("#shuffle-button").style.color=shuffle?"var(--accent)":"";toast(shuffle?"Shuffle aktiviert.":"Shuffle deaktiviert.")});
$("#repeat-button").addEventListener("click",()=>{repeat=!repeat;$("#repeat-button").style.color=repeat?"var(--accent)":"";toast(repeat?"Wiederholen aktiviert.":"Wiederholen deaktiviert.")});
$("#seek-bar").addEventListener("input",e=>{$("#current-time").textContent=time(Math.round(current.seconds*Number(e.target.value)/100))});
$("#search-input").addEventListener("input",e=>renderSearch(e.target.value));
$("#global-search").addEventListener("focus",()=>showPage("search"));
$("#global-search").addEventListener("input",e=>{$("#search-input").value=e.target.value;renderSearch(e.target.value)});
$$(".filter-chip").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;$$(".filter-chip").forEach(x=>x.classList.toggle("active",x===b));renderSearch($("#search-input").value)}));
$("#clear-queue").addEventListener("click",()=>{queue=[];renderQueue();toast("Queue geleert.")});
$("#new-playlist").addEventListener("click",()=>toast("Playlist-Erstellung folgt mit der Spotify-Anbindung."));
$("#clear-data").addEventListener("click",()=>{liked.clear();prefs={accent:"silver",glass:true,visualizer:true};saveStore();applyPrefs();renderLibrary();toast("Lokale Demo-Daten zurückgesetzt.")});
$$(".swatch").forEach(b=>b.addEventListener("click",()=>setAccent(b.dataset.accent)));
$("#glass-toggle").addEventListener("change",e=>{prefs.glass=e.target.checked;document.body.classList.toggle("glass-off",!prefs.glass);saveStore()});
$("#visualizer-toggle").addEventListener("change",e=>{prefs.visualizer=e.target.checked;document.body.classList.toggle("visualizer-off",!prefs.visualizer);saveStore()});
$("#back-button").addEventListener("click",()=>{if(historyIndex>0){historyIndex--;showPage(history[historyIndex],false)}});
$("#forward-button").addEventListener("click",()=>{if(historyIndex<history.length-1){historyIndex++;showPage(history[historyIndex],false)}});
document.addEventListener("keydown",e=>{if(e.ctrlKey&&e.key.toLowerCase()==="k"){e.preventDefault();showPage("search");$("#global-search").focus()}else if(e.code==="Space"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();togglePlay()}else if(e.altKey&&e.key==="ArrowRight")nextTrack(1);else if(e.altKey&&e.key==="ArrowLeft")nextTrack(-1)});
$("#date-stamp").textContent=new Intl.DateTimeFormat("de-DE",{weekday:"long",day:"2-digit",month:"long"}).format(new Date()).toUpperCase();
applyPrefs();setTrack(current);renderHome();renderLibrary();renderSearch();renderQueue();
