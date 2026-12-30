"use strict";
const T = {
en:{tag:"Every Job, On Time",total:"All Jobs",govt:"Government",priv:"Private",matched:"Matched for you",search:"Search post, department or city…",all:"All",last:"Last date",posted:"Posted",qual:"Qualification",age:"Age",posts:"Posts",fee:"Fee",area:"Area",apply:"Apply on Official Website",adpdf:"Official Advertisement (PDF)",how:"How to apply",docs:"Documents needed",source:"Source",save:"Save",saved:"Saved",applied:"Applied",more:"Show more jobs",daysLeft:"days left",closing:"Closing soon",match:"Matches you",updated:"Jobs last updated",privacy:"We never ask for CNIC, date of birth, domicile/PRC numbers, documents, passwords or bank details. Your profile stays only on your phone.",name:"Your name (optional)",qualL:"Your qualification",ageL:"Your age",prov:"Province / region",dist:"District",skills:"Skills",saveProfile:"Save profile",profileSaved:"Profile saved on this phone. Matched jobs are now marked.",cvName:"Full name",cvCity:"City / District",cvQual:"Education",cvSkills:"Skills",cvExp:"Experience (short)",cvPhone:"Phone (only if you want it on your CV)",cvEmail:"Email (only if you want it on your CV)",cvCopy:"Copy CV text",cvPrint:"Print / Save PDF",notif:"Notifications",notifEnable:"Enable notifications",notifTest:"Test notification",remind:"Remind me before last date (days)",notifNote:"Alerts work while the app is open. Closed-app push will come later with a free server.",sources:"Where jobs come from",sourcesText:"Checked daily from official sources: National Job Portal, FPSC, SPSC, PPSC, KPPSC, BPSC, Sindh Job Portal, STS, NTS, ETEA, government departments, universities, hospitals, banks, NGOs and company career pages. Apply Now always goes to the official page — never a third-party blog.",clear:"Clear my data from this phone",tabs:["Jobs","Profile","Short CV","Settings"],verify:"Confirm on the official advertisement before applying.",regions:["All Pakistan","Federal","Sindh","Punjab","Khyber Pakhtunkhwa","Balochistan","Azad Kashmir","Gilgit-Baltistan"],install:"Install App (Free)",offline:"You are offline — showing saved jobs",notifTitle:"Sujag Rozgar Dost",notifBody:n=>n+" jobs match your profile. You can apply now.",notifClosing:n=>n+" matched jobs are closing soon. Apply before the last date.",empty:"No jobs found for this filter. Try All Jobs or another region.",emptyMatched:"Save your profile first (qualification and district), then matched jobs will appear here.",results:n=>n+" jobs shown"},
sd:{tag:"هر نوڪري، وقت تي",total:"سڀ نوڪريون",govt:"سرڪاري",priv:"خانگي",matched:"توهان لاءِ مناسب",search:"اسامي، کاتو يا شهر ڳوليو…",all:"سڀ",last:"آخري تاريخ",posted:"شايع ٿيل",qual:"تعليم",age:"عمر",posts:"پوسٽون",fee:"فيس",area:"علائقو",apply:"سرڪاري ويب سائيٽ تي درخواست ڏيو",adpdf:"سرڪاري اشتهار (PDF)",how:"درخواست ڪيئن ڏجي",docs:"گهربل دستاويز",source:"ذريعو",save:"محفوظ ڪريو",saved:"محفوظ ٿيل",applied:"درخواست ڏنل",more:"وڌيڪ نوڪريون ڏيکاريو",daysLeft:"ڏينهن باقي",closing:"جلد بند ٿيندي",match:"توهان لاءِ مناسب",updated:"نوڪريون آخري ڀيرو تازيون ٿيون",privacy:"اسان ڪڏهن به CNIC، ڄم جي تاريخ، ڊوميسائل نمبر، دستاويز، پاسورڊ يا بئنڪ جي تفصيل نٿا گهرون. توهان جي پروفائيل رڳو توهان جي فون ۾ رهي ٿي.",name:"توهان جو نالو (اختياري)",qualL:"توهان جي تعليم",ageL:"توهان جي عمر",prov:"صوبو / علائقو",dist:"ضلعو",skills:"مهارتون",saveProfile:"پروفائيل محفوظ ڪريو",profileSaved:"پروفائيل هن فون ۾ محفوظ ٿي وئي.",cvName:"پورو نالو",cvCity:"شهر / ضلعو",cvQual:"تعليم",cvSkills:"مهارتون",cvExp:"تجربو (مختصر)",cvPhone:"فون (صرف جيڪڏهن CV ۾ وجهڻ چاهيو)",cvEmail:"اي ميل (صرف جيڪڏهن CV ۾ وجهڻ چاهيو)",cvCopy:"CV ڪاپي ڪريو",cvPrint:"پرنٽ / PDF محفوظ ڪريو",notif:"نوٽيفڪيشن",notifEnable:"نوٽيفڪيشن آن ڪريو",notifTest:"ٽيسٽ نوٽيفڪيشن",remind:"آخري تاريخ کان اڳ ياد ڏياريو (ڏينهن)",notifNote:"ايپ کليل هجي ته اطلاع ڪم ڪن ٿا. بند ايپ تي اطلاع بعد ۾ مفت سرور وسيلي ايندو.",sources:"نوڪريون ڪٿان اچن ٿيون",sourcesText:"روز سرڪاري ذريعن مان چيڪ ٿين ٿيون: نيشنل جاب پورٽل، FPSC، SPSC، PPSC، KPPSC، BPSC، سنڌ جاب پورٽل، STS، NTS، ETEA، سرڪاري کاتا، يونيورسٽيون، اسپتالون، بئنڪون ۽ ڪمپنيون. اپلاءِ هميشه سرڪاري پيج تي وڃي ٿو.",clear:"منهنجو ڊيٽا هن فون مان صاف ڪريو",tabs:["نوڪريون","منهنجي معلومات","مختصر CV","ترتيب"],verify:"درخواست ڏيڻ کان اڳ سرڪاري اشتهار ۾ تصديق ڪريو.",regions:["سڄو پاڪستان","وفاقي","سنڌ","پنجاب","خيبر پختونخواهه","بلوچستان","آزاد ڪشمير","گلگت بلتستان"],install:"ايپ انسٽال ڪريو (مفت)",offline:"توهان آف لائن آهيو — محفوظ نوڪريون ڏيکاري رهيا آهيون",notifTitle:"سجاڳ روزگار دوست",notifBody:n=>n+" نوڪريون توهان جي پروفائيل سان مناسب آهن. هاڻي درخواست ڏئي سگهو ٿا.",notifClosing:n=>n+" مناسب نوڪريون جلد بند ٿينديون. آخري تاريخ کان اڳ درخواست ڏيو.",empty:"هن فلٽر لاءِ ڪا نوڪري نه ملي. سڀ نوڪريون يا ٻيو علائقو آزمايو.",emptyMatched:"پهرين پنهنجي پروفائيل محفوظ ڪريو (تعليم ۽ ضلعو)، پوءِ مناسب نوڪريون هتي اينديون.",results:n=>n+" نوڪريون ڏيکاريل"},
ur:{tag:"Har Naukri, Waqt Par",total:"Tamam Naukriyan",govt:"Sarkari",priv:"Ghair Sarkari",matched:"Aap ke liye munasib",search:"Asami, mehkarma ya sheher talash karen…",all:"Tamam",last:"Aakhri tareekh",posted:"Shaya hui",qual:"Taleem",age:"Umar",posts:"Asamiyan",fee:"Fees",area:"Ilaqa",apply:"Sarkari Website par Darkhwast den",adpdf:"Sarkari Ishtihar (PDF)",how:"Darkhwast kaise den",docs:"Zaroori kagzat",source:"Zariya",save:"Mehfooz karen",saved:"Mehfooz shuda",applied:"Darkhwast de di",more:"Mazeed naukriyan dikhayen",daysLeft:"din baqi",closing:"Jald band hogi",match:"Aap ke liye munasib",updated:"Naukriyan aakhri martaba taza hui",privacy:"Hum kabhi CNIC, date of birth, domicile/PRC number, documents, password ya bank details nahi mangte. Aap ki profile sirf aap ke phone me rehti hai.",name:"Aap ka naam (ikhtiyari)",qualL:"Aap ki taleem",ageL:"Aap ki umar",prov:"Sooba / ilaqa",dist:"Zila",skills:"Maharaten",saveProfile:"Profile save karen",profileSaved:"Profile is phone me save ho gayi. Matched jobs par nishan lag gaya hai.",cvName:"Poora naam",cvCity:"Sheher / Zila",cvQual:"Taleem",cvSkills:"Maharaten",cvExp:"Tajurba (mukhtasar)",cvPhone:"Phone (sirf agar CV me dalna chahen)",cvEmail:"Email (sirf agar CV me dalna chahen)",cvCopy:"CV text copy karen",cvPrint:"Print / PDF save karen",notif:"Ittilaat",notifEnable:"Ittilaat on karen",notifTest:"Azmaishi ittila",remind:"Aakhri tareekh se pehle yaad dihani (din)",notifNote:"App khuli ho to alerts kaam karte hain. Band app par push baad me free server se ayega.",sources:"Naukriyan kahan se aati hain",sourcesText:"Roz official sources se check hoti hain: National Job Portal, FPSC, SPSC, PPSC, KPPSC, BPSC, Sindh Job Portal, STS, NTS, ETEA, government departments, universities, hospitals, banks, NGOs aur companies ki career pages. Apply Now hamesha official page par jata hai — kisi blog par nahi.",clear:"Mera data is phone se saaf karen",tabs:["Naukriyan","Meri Maloomat","Mukhtasar CV","Tarteeb"],verify:"Darkhwast se pehle sarkari ishtihar me tasdeeq kar len.",regions:["Poora Pakistan","Wafaqi","Sindh","Punjab","Khyber Pakhtunkhwa","Balochistan","Azad Kashmir","Gilgit-Baltistan"],install:"App Install karen (Muft)",offline:"Aap offline hain — mehfooz naukriyan dikha rahe hain",notifTitle:"Sujag Rozgar Dost",notifBody:n=>n+" naukriyan aap ki maloomat se munasib hain. Aap abhi darkhwast de sakte hain.",notifClosing:n=>n+" munasib naukriyan jald band hongi. Aakhri tareekh se pehle darkhwast den.",empty:"Is filter ke liye koi naukri nahi mili. Tamam Naukriyan ya doosra ilaqa azmayen.",emptyMatched:"Pehle apni maloomat mehfooz karen (taleem aur zila), phir munasib naukriyan yahan ayengi.",results:n=>n+" naukriyan dikhayi ja rahi hain"}
};
const REGION_KEYS=["All Pakistan","Federal","Sindh","Punjab","Khyber Pakhtunkhwa","Balochistan","Azad Kashmir","Gilgit-Baltistan"];
const QUAL_ORDER=["Primary","Middle","Matric","Intermediate","Bachelor","Master"];
let lang=localStorage.getItem("srd-lang")||"en";
let jobs=[],updated="",typeFilter="all",regionFilter="All Pakistan",query="",shown=20;
let profile=JSON.parse(localStorage.getItem("srd-profile")||"null");
let marks=JSON.parse(localStorage.getItem("srd-marks")||"{}");
const $=id=>document.getElementById(id);
const t=()=>T[lang];
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function fmtDate(d){if(!d)return"";const dt=new Date(d+"T00:00:00");return dt.toLocaleDateString(lang==="sd"?"ur-PK":"en-GB",{day:"numeric",month:"long",year:"numeric"})}
function daysLeft(d){const now=new Date();now.setHours(0,0,0,0);return Math.round((new Date(d+"T00:00:00")-now)/86400000)}
const SINDH_AREAS=["sindh","badin","hyderabad","karachi","sukkur","larkana","mirpurkhas","nawabshah","khairpur","dadu","thatta","sujawal","tando","sanghar","umerkot","tharparkar","jacobabad","shikarpur","kashmore","ghotki","jamshoro","matiari","qambar","naushahro","korangi","malir","keamari"];
function regionOf(j){
  const s=String(j.areaScope||"Pakistan");
  if(REGION_KEYS.includes(s))return s;
  const low=(s+" "+(j.areaNote||"")).toLowerCase();
  if(SINDH_AREAS.some(x=>low.includes(x)))return "Sindh";
  if(/lahore|faisalabad|multan|rawalpindi|gujranwala|sialkot|bahawalpur|sargodha|punjab/.test(low))return "Punjab";
  if(/peshawar|mardan|swat|abbottabad|kohat|bannu|khyber/.test(low))return "Khyber Pakhtunkhwa";
  if(/quetta|gwadar|turbat|khuzdar|balochistan/.test(low))return "Balochistan";
  if(/islamabad|federal/.test(low))return "Federal";
  if(/muzaffarabad|azad kashmir/.test(low))return "Azad Kashmir";
  if(/gilgit|skardu/.test(low))return "Gilgit-Baltistan";
  return "Pakistan";
}
function isMatch(j){
  if(!profile)return false;
  const qi=QUAL_ORDER.indexOf(profile.qualification),qj=QUAL_ORDER.indexOf(j.minQualification||"Primary");
  const qOk=qi>=0&&(qj<0||qi>=qj);
  const aOk=!profile.age||((!j.ageMin||profile.age>=j.ageMin)&&(!j.ageMax||profile.age<=j.ageMax));
  const distOk=profile.district&&(j.areaNote||"").toLowerCase().includes(profile.district.toLowerCase());
  // Domicile rule: a Badin (Sindh) user matches Sindh + Federal jobs only.
  // Another province's job (e.g. Balochistan) is NOT matched; it only shows
  // when the user taps that province filter or All Jobs.
  const rOk=distOk||!profile.province||profile.province==="All Pakistan"
    ||regionOf(j)===profile.province||regionOf(j)==="Federal";
  return qOk&&aOk&&rOk;
}
function filtered(){
  return jobs.filter(j=>{
    if(daysLeft(j.lastDate)<0)return false;
    if(typeFilter==="govt"&&j.jobType!=="govt")return false;
    if(typeFilter==="private"&&j.jobType!=="private")return false;
    if(typeFilter==="matched"&&!isMatch(j))return false;
    if(regionFilter!=="All Pakistan"&&regionOf(j)!==regionFilter&&regionOf(j)!=="Pakistan")return false;
    if(query){const hay=(j.title+" "+j.department+" "+(j.areaNote||"")+" "+j.areaScope+" "+(j.qualificationNote||"")+" "+(j.minQualification||"")).toLowerCase();
      if(!query.split(/\s+/).every(w=>hay.includes(w)))return false;}
    return true;
  }).sort((a,b)=>(isMatch(b)-isMatch(a))||String(a.lastDate).localeCompare(String(b.lastDate)));
}
function jobCard(j){
  const L=t(),dl=daysLeft(j.lastDate),mark=marks[j.id]||"";
  let btn="";
  if(j.applyUrl)btn='<a class="btn btn-main" target="_blank" rel="noopener" href="'+esc(j.applyUrl)+'">'+esc(L.apply)+"</a>";
  else if(j.adPdfUrl)btn='<a class="btn btn-main" target="_blank" rel="noopener" href="'+esc(j.adPdfUrl)+'">'+esc(L.adpdf)+"</a>";
  return '<article class="card"><div class="badges">'
    +'<span class="badge '+(j.jobType==="private"?"b-priv":"b-govt")+'">'+esc(j.jobType==="private"?L.priv:L.govt)+"</span>"
    +'<span class="badge b-area">'+esc(j.areaScope||"")+"</span>"
    +(isMatch(j)?'<span class="badge b-match">✓ '+esc(L.match)+"</span>":"")
    +(dl>=0&&dl<=3?'<span class="badge b-soon">'+esc(L.closing)+" · "+dl+" "+esc(L.daysLeft)+"</span>":"")
    +'</div><h3>'+esc(j.title)+'</h3><div class="dept">'+esc(j.department)+"</div>"
    +'<div class="meta"><b>'+esc(L.last)+":</b> "+fmtDate(j.lastDate)+(dl>=0?" ("+dl+" "+esc(L.daysLeft)+")":"")
    +"<br><b>"+esc(L.posted)+":</b> "+fmtDate(j.postedAt)
    +"<br><b>"+esc(L.qual)+":</b> "+esc(j.qualificationNote||j.minQualification||"")
    +(j.areaNote?"<br><b>"+esc(L.area)+":</b> "+esc(j.areaNote):"")
    +(j.posts?"<br><b>"+esc(L.posts)+":</b> "+esc(j.posts):"")
    +(j.fee?"<br><b>"+esc(L.fee)+":</b> "+esc(j.fee):"")
    +"</div>"
    +"<details><summary>"+esc(L.how)+"</summary><p>"+esc(j.applyMethod||"")+"</p>"
    +(j.documents?"<p><b>"+esc(L.docs)+":</b> "+esc(j.documents)+"</p>":"")
    +'<p class="small">'+esc(L.source)+": "+esc(j.sourceName||"")+(j.verified?"":" · "+esc(L.verify))+"</p></details>"
    +'<div class="row">'+btn
    +'<button class="btn btn-ghost" data-mark="saved" data-id="'+j.id+'">'+esc(mark==="saved"?"✓ "+L.saved:L.save)+"</button>"
    +'<button class="btn btn-ghost" data-mark="applied" data-id="'+j.id+'">'+esc(mark==="applied"?"✓ "+L.applied:L.applied)+"</button>"
    +"</div></article>";
}
function render(){
  const L=t();
  document.documentElement.lang=lang==="sd"?"sd":lang;
  document.documentElement.dir=lang==="sd"?"rtl":"ltr";if(window.paintButtons)paintButtons();
  document.querySelectorAll(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
  $("tagline").textContent=L.tag;
  $("st-total").textContent=jobs.filter(j=>daysLeft(j.lastDate)>=0).length;$("st-total-l").textContent=L.total;
  $("st-govt").textContent=jobs.filter(j=>j.jobType==="govt").length;$("st-govt-l").textContent=L.govt;
  $("st-priv").textContent=jobs.filter(j=>j.jobType==="private").length;$("st-priv-l").textContent=L.priv;
  $("st-match").textContent=jobs.filter(isMatch).length;$("st-match-l").textContent=L.matched;
  $("updated").textContent=L.updated+": "+fmtDate(updated);
  $("search").placeholder=L.search;
  const live=jobs.filter(j=>daysLeft(j.lastDate)>=0);
  const types=[["matched",L.matched+" ("+live.filter(isMatch).length+")"],["all",L.all+" ("+live.length+")"],
    ["govt",L.govt+" ("+live.filter(j=>j.jobType==="govt").length+")"],["private",L.priv+" ("+live.filter(j=>j.jobType==="private").length+")"]];
  $("type-chips").innerHTML=types.map(x=>'<button data-type="'+x[0]+'" class="'+(typeFilter===x[0]?"on":"")+'">'+esc(x[1])+"</button>").join("");
  $("region-chips").innerHTML=REGION_KEYS.map((r,i)=>'<button data-region="'+esc(r)+'" class="'+(regionFilter===r?"on":"")+'">'+esc(L.regions[i])+"</button>").join("");
  const list=filtered();
  $("jobs").innerHTML=list.slice(0,shown).map(jobCard).join("")||'<div class="card">'+esc(typeFilter==="matched"&&!profile?L.emptyMatched:L.empty)+"</div>";
  $("more").style.display=list.length>shown?"block":"none";
  $("more").textContent=L.more+" ("+(list.length-shown)+")";
  $("privacy-note").textContent=L.privacy;$("privacy-note2").textContent=L.privacy;
  $("l-name").textContent=L.name;$("l-qual").textContent=L.qualL;$("l-age").textContent=L.ageL;
  $("l-prov").textContent=L.prov;$("l-dist").textContent=L.dist;$("l-skills").textContent=L.skills;
  $("p-save").textContent=L.saveProfile;
  $("l-cvname").textContent=L.cvName;$("l-cvcity").textContent=L.cvCity;$("l-cvqual").textContent=L.cvQual;
  $("l-cvskills").textContent=L.cvSkills;$("l-cvexp").textContent=L.cvExp;$("l-cvphone").textContent=L.cvPhone;$("l-cvemail").textContent=L.cvEmail;
  $("cv-copy").textContent=L.cvCopy;$("cv-print").textContent=L.cvPrint;
  $("s-notif").textContent=L.notif;$("notif-enable").textContent=L.notifEnable;$("notif-test").textContent=L.notifTest;
  $("l-remind").textContent=L.remind;$("notif-note").textContent=L.notifNote;
  $("s-sources").textContent=L.sources;$("sources-text").textContent=L.sourcesText;
  $("clear-data").textContent=L.clear;
  document.querySelectorAll("nav.tabs button").forEach((b,i)=>b.textContent=L.tabs[i]);
  $("notif-status").textContent="Notification: "+("Notification" in window?Notification.permission:"—");
  renderCV();
}
function renderCV(){
  const g=id=>esc($(id).value.trim());
  $("cv-preview").innerHTML="<h2>"+(g("c-name")||"Your Name")+"</h2>"
    +"<div>"+[g("c-city"),g("c-phone"),g("c-email")].filter(Boolean).join(" · ")+"</div>"
    +(g("c-qual")?"<p><b>Education:</b> "+g("c-qual")+"</p>":"")
    +(g("c-skills")?"<p><b>Skills:</b> "+g("c-skills")+"</p>":"")
    +(g("c-exp")?"<p><b>Experience:</b> "+g("c-exp")+"</p>":"");
  const cv={};["c-name","c-city","c-qual","c-skills","c-exp","c-phone","c-email"].forEach(id=>cv[id]=$(id).value);
  localStorage.setItem("srd-cv",JSON.stringify(cv));
}
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("srd-lang",lang);render()});
document.querySelectorAll("nav.tabs button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("nav.tabs button").forEach(x=>x.classList.toggle("on",x===b));
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id==="view-"+b.dataset.view));
  window.scrollTo(0,0);
});
$("search").oninput=e=>{query=e.target.value.trim().toLowerCase();shown=20;render()};
$("type-chips").onclick=e=>{const b=e.target.closest("[data-type]");if(b){typeFilter=b.dataset.type;shown=20;render()}};
$("region-chips").onclick=e=>{const b=e.target.closest("[data-region]");if(b){regionFilter=b.dataset.region;shown=20;render()}};
$("more").onclick=()=>{shown+=20;render()};
$("jobs").onclick=e=>{const b=e.target.closest("[data-mark]");if(!b)return;
  marks[b.dataset.id]=marks[b.dataset.id]===b.dataset.mark?"":b.dataset.mark;
  localStorage.setItem("srd-marks",JSON.stringify(marks));render()};
$("p-save").onclick=()=>{
  profile={name:$("p-name").value.trim(),qualification:$("p-qual").value,age:parseInt($("p-age").value)||null,
    province:$("p-prov").value,district:$("p-dist").value.trim(),skills:$("p-skills").value.trim()};
  localStorage.setItem("srd-profile",JSON.stringify(profile));
  $("p-saved").textContent=t().profileSaved;render();notifyMatched();
};
["c-name","c-city","c-qual","c-skills","c-exp","c-phone","c-email"].forEach(id=>$(id).oninput=renderCV);
$("cv-copy").onclick=()=>navigator.clipboard&&navigator.clipboard.writeText($("cv-preview").innerText);
$("cv-print").onclick=()=>window.print();
$("notif-enable").onclick=async()=>{if("Notification" in window)await Notification.requestPermission();render();notifyMatched(true)};
$("notif-test").onclick=async()=>{
  if(!("Notification" in window))return;
  if(Notification.permission!=="granted")await Notification.requestPermission();
  render();
  if(Notification.permission==="granted"){notifyMatched(true);
    const r=await navigator.serviceWorker.ready.catch(()=>null);
    if(r)r.showNotification("Sujag Rozgar Dost",{body:t().tag,icon:"logo.png",badge:"icon-192.png",tag:"srd-test"});
  }};
$("clear-data").onclick=()=>{["srd-profile","srd-marks","srd-cv"].forEach(k=>localStorage.removeItem(k));
  Object.keys(localStorage).filter(k=>k.startsWith("srd-notified-")).forEach(k=>localStorage.removeItem(k));
  profile=null;marks={};
  ["p-name","p-age","p-dist","p-skills","c-name","c-city","c-qual","c-skills","c-exp","c-phone","c-email"].forEach(id=>{if($(id))$(id).value=""});
  render();notifyMatched()};
if(profile){$("p-name").value=profile.name||"";$("p-qual").value=profile.qualification||"Matric";
  $("p-age").value=profile.age||"";$("p-prov").value=profile.province||"All Pakistan";
  $("p-dist").value=profile.district||"";$("p-skills").value=profile.skills||"";}
try{const cv=JSON.parse(localStorage.getItem("srd-cv")||"{}");
  Object.keys(cv).forEach(id=>{if($(id))$(id).value=cv[id]});}catch(e){}
fetch("jobs.json").then(r=>r.json()).then(d=>{jobs=d.jobs||[];updated=d.updated||"";render();notifyMatched()}).catch(()=>render());
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").then(async r=>{
  try{
    const st=await navigator.permissions.query({name:"periodic-background-sync"});
    if(st.state==="granted"&&r.periodicSync)
      await r.periodicSync.register("srd-daily",{minInterval:24*60*60*1000});
  }catch(e){}
}).catch(()=>{});
render();

// Install prompt (PWA strength: one-tap install on Android/Chrome)
let deferredInstall=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;
  const b=document.getElementById("install-btn");
  b.textContent=T[lang].install;
  b.style.display="block";});
document.getElementById("install-btn").onclick=async()=>{
  if(!deferredInstall)return;deferredInstall.prompt();
  await deferredInstall.userChoice;deferredInstall=null;
  document.getElementById("install-btn").style.display="none";};
// Offline notice
window.addEventListener("offline",()=>{document.getElementById("updated").textContent=T[lang].offline;});

function paintButtons(){const ib=document.getElementById("install-btn");if(ib)ib.textContent=T[lang].install;}paintButtons();

// Professional matched-jobs notification
function notifyMatched(force){
  const L=t();const matched=jobs.filter(isMatch);
  const closing=matched.filter(j=>{const d=daysLeft(j.lastDate);return d!==null&&d>=0&&d<=3}).length;
  const banner=document.getElementById("match-banner");
  if(banner){banner.style.display=matched.length?"block":"none";
    banner.textContent=matched.length?("🔔 "+L.notifBody(matched.length)+(closing?" "+L.notifClosing(closing):"")):"";}
  if(!matched.length||!("Notification" in window)||Notification.permission!=="granted")return;
  const today=new Date().toISOString().slice(0,10);
  const key="srd-notified-"+today+"-"+matched.length;
  if(!force&&localStorage.getItem(key))return;localStorage.setItem(key,"1");
  const body=L.notifBody(matched.length)+(closing?" "+L.notifClosing(closing):"");
  if(navigator.serviceWorker&&navigator.serviceWorker.ready){
    navigator.serviceWorker.ready.then(r=>r.showNotification(L.notifTitle,{body,icon:"logo.png",badge:"icon-192.png",tag:"srd-matched"})).catch(()=>{try{new Notification(L.notifTitle,{body,icon:"logo.png"})}catch(e){}});
  }else{try{new Notification(L.notifTitle,{body,icon:"logo.png"})}catch(e){}}
}
