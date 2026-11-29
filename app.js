const demoTracks=[
 {id:"midnight-city",title:"Midnight City",artist:"M83",album:"Hurry Up, We're Dreaming",year:"2011",duration:"4:03",seconds:243,style:"Electronic",origin:"France",description:"French electronic music project known for expansive synth textures and cinematic soundscapes."},
 {id:"wait",title:"The xx",artist:"Intro",album:"xx",year:"2009",duration:"2:07",seconds:127,style:"Indie electronic",origin:"United Kingdom",description:"A restrained sound built around space, rhythm and atmospheric guitar."},
 {id:"intro",title:"A Walk",artist:"Tycho",album:"Dive",year:"2011",duration:"5:16",seconds:316,style:"Ambient",origin:"United States",description:"Instrumental electronic music with warm textures and measured rhythms."},
 {id:"nightcall",title:"Nightcall",artist:"Kavinsky",album:"OutRun",year:"2013",duration:"4:18",seconds:258,style:"Synthwave",origin:"France",description:"A cinematic electronic sound shaped by retro synths and nocturnal atmosphere."},
 {id:"open-eye",title:"Open Eye Signal",artist:"Jon Hopkins",album:"Immunity",year:"2013",duration:"7:48",seconds:468,style:"Electronic",origin:"United Kingdom",description:"Detailed electronic production with evolving rhythms and layered textures."},
 {id:"weightless",title:"Weightless",artist:"Marconi Union",album:"Without You",year:"2009",duration:"8:09",seconds:489,style:"Ambient",origin:"United Kingdom",description:"Slow-moving ambient music focused on texture and gradual change."}
];
const $=s=>document.querySelector(s);
const storageKey="sonora-liked-tracks";
let liked=new Set();try{liked=new Set(JSON.parse(localStorage.getItem(storageKey)||"[]"))}catch{}
let currentTrack=demoTracks[0],playing=false,libraryFilter="all",elapsed=0;
const bars=$("#visualizer");
for(let i=0;i<48;i++){const bar=document.createElement("i");bar.className="bar";bar.style.setProperty("--h",`${5+Math.round(Math.abs(Math.sin(i*.47)*Math.cos(i*.13))*15)}px`);bar.style.setProperty("--speed",`${1.4+(i%7)*.2}s`);bar.style.setProperty("--delay",`${(i%11)*-.09}s`);bars.appendChild(bar)}
function toast(message){let el=$(".toast");if(!el){el=document.createElement("div");el.className="toast";document.body.appendChild(el)}el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600)}
function saveLikes(){localStorage.setItem(storageKey,JSON.stringify([...liked]));renderLibrary()}
function formatTime(seconds){return `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,"0")}`}
function renderTrack(track){
 currentTrack=track;elapsed=0;$("#track-title").textContent=track.title;$("#track-artist").innerHTML="";$("#track-artist").textContent=track.artist+" · "+track.album;
 $("#track-year").textContent=track.year;$("#artist-name").textContent=track.artist;$("#artist-description").textContent=track.description;$("#artist-origin").textContent=track.origin;$("#artist-style").textContent=track.style;
 $("#detail-album").textContent=track.album;$("#detail-year").textContent=track.year;$("#detail-duration").textContent=track.duration;
 $("#mini-title").textContent=track.title;$("#mini-artist").textContent=track.artist;$("#duration").textContent=track.duration;$("#current-time").textContent="0:00";$("#seek-bar").value=0;
 $("#like-button").textContent=liked.has(track.id)?"♥":"♡";$("#like-button").classList.toggle("liked",liked.has(track.id));
 $("#lyrics-content").innerHTML='<p class="lyric-line muted">Lyrics are not connected.</p><p class="lyric-line active">Your music, in focus.</p><p class="lyric-line">Connect a licensed lyrics provider</p><p class="lyric-line">to display synchronized lyrics here.</p>';
}
function trackRow(track){const row=document.createElement("article");row.className="track-row";const info=document.createElement("button");info.className="track-row-main";info.innerHTML=`<span class="track-index">${String(demoTracks.indexOf(track)+1).padStart(2,"0")}</span><span class="track-row-copy"><strong></strong><small></small></span>`;info.querySelector("strong").textContent=track.title;info.querySelector("small").textContent=track.artist+" · "+track.album;info.addEventListener("click",()=>{renderTrack(track);showPage("home");toast("Demo track selected. Spotify playback is not connected.")});const save=document.createElement("button");save.className="row-save";save.textContent=liked.has(track.id)?"♥":"♡";save.setAttribute("aria-label","Like "+track.title);save.addEventListener("click",()=>{liked.has(track.id)?liked.delete(track.id):liked.add(track.id);saveLikes();renderSearch($("#search-input").value)});row.append(info,save);return row}
function renderSearch(query=""){const q=query.trim().toLowerCase();const found=demoTracks.filter(t=>[t.title,t.artist,t.album,t.style].join(" ").toLowerCase().includes(q));$("#search-results-title").textContent=q? `Results for “${query}”`:"A place to start";const list=$("#search-results");list.replaceChildren();if(!found.length){list.innerHTML='<p class="empty-state">No matches in the demo catalogue.</p>';return}found.forEach(t=>list.append(trackRow(t)))}
function renderLibrary(){const list=$("#library-list");if(!list)return;const tracks=libraryFilter==="saved"?demoTracks.filter(t=>liked.has(t.id)):demoTracks.filter(t=>liked.has(t.id));$("#library-count").textContent=`${tracks.length} SAVED TRACKS`;list.replaceChildren();if(!tracks.length){list.innerHTML='<div class="empty-state"><strong>Your library is empty.</strong><span>Use the heart beside a track to save it here.</span></div>';return}tracks.forEach(t=>list.append(trackRow(t)))}
function showPage(page){document.querySelectorAll(".page-view").forEach(v=>v.hidden=v.id!==page+"-page");document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===page));if(page==="library")renderLibrary();if(page==="search")renderSearch($("#search-input").value);window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll(".nav-item").forEach(n=>n.addEventListener("click",()=>showPage(n.dataset.page)));
$("#search-input").addEventListener("input",e=>renderSearch(e.target.value));
$("#clear-search").addEventListener("click",()=>{$("#search-input").value="";renderSearch();$("#search-input").focus()});
document.querySelectorAll(".library-tab").forEach(tab=>tab.addEventListener("click",()=>{document.querySelectorAll(".library-tab").forEach(t=>t.classList.toggle("active",t===tab));libraryFilter=tab.dataset.filter;renderLibrary()}));
$("#like-button").addEventListener("click",()=>{liked.has(currentTrack.id)?liked.delete(currentTrack.id):liked.add(currentTrack.id);saveLikes();$("#like-button").textContent=liked.has(currentTrack.id)?"♥":"♡";$("#like-button").classList.toggle("liked",liked.has(currentTrack.id))});
$("#lyrics-source").addEventListener("click",()=>toast("A licensed lyrics provider is not connected."));
$("#play-button").addEventListener("click",()=>{playing=!playing;$("#play-button").textContent=playing?"Ⅱ":"▶";bars.querySelectorAll(".bar").forEach(b=>b.style.animationPlayState=playing?"running":"paused");toast("Spotify playback is not connected yet.")});
$("#next-button").addEventListener("click",()=>stepTrack(1));$("#previous-button").addEventListener("click",()=>stepTrack(-1));
function stepTrack(direction){const i=demoTracks.indexOf(currentTrack);renderTrack(demoTracks[(i+direction+demoTracks.length)%demoTracks.length]);toast("Demo track selected. Spotify playback is not connected.")}
$("#seek-bar").addEventListener("input",e=>{elapsed=Math.round(currentTrack.seconds*Number(e.target.value)/100);$("#current-time").textContent=formatTime(elapsed)});
$("#clear-library").addEventListener("click",()=>{liked.clear();saveLikes();toast("Your local demo library was cleared.")});
renderTrack(currentTrack);renderSearch();renderLibrary();