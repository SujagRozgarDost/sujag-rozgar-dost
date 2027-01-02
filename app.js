"use strict";
// Free closed-app push (Cloudflare Worker). Fill after Worker deploy.
const PUSH_CONFIG={workerUrl:"",vapidPublicKey:"BNVZ6kefl8hUxVvvYIaKNYViMTSmT4CdyAK2r1Ilkv4d_XFzxp4CXZYpjCuHR0BYLk6DgcHTFc99vrG3m_HxGIU"};
const FIREBASE_CONFIG={apiKey:"AIzaSyAIb9Ir9jquhyCCBhQZilU4hohzAGVR53M",authDomain:"sujag-rozgar-dost.firebaseapp.com",projectId:"sujag-rozgar-dost",storageBucket:"sujag-rozgar-dost.firebasestorage.app",messagingSenderId:"874822682084",appId:"1:874822682084:web:c2561b21a3e9897809f3f1"};
const T = {
en:{tag:"Every Job, On Time",total:"All Jobs",govt:"Government",priv:"Private",matched:"Matched for you",search:"Search post, department or city…",all:"All",last:"Last date",posted:"Posted",qual:"Qualification",age:"Age",posts:"Posts",fee:"Fee",area:"Area",apply:"Apply on Official Website",adpdf:"Official Advertisement (PDF)",how:"How to apply",docs:"Documents needed",source:"Source",save:"Save",saved:"Saved",applied:"Applied",more:"Show more jobs",daysLeft:"days left",closing:"Closing soon",match:"Matches you",updated:"Jobs last updated",privacy:"We never ask for CNIC, date of birth, domicile/PRC numbers, documents, passwords or bank details. Your profile stays only on your phone.",name:"Your name (optional)",qualL:"Your qualification",ageL:"Your age",prov:"Province / region",dist:"District",skills:"Skills",saveProfile:"Save profile",profileSaved:"Profile saved on this phone. Matched jobs are now marked.",cvName:"Full name",cvCity:"City / District",cvQual:"Education",cvSkills:"Skills",cvExp:"Experience (short)",cvPhone:"Phone (only if you want it on your CV)",cvEmail:"Email (only if you want it on your CV)",cvCopy:"Copy CV text",cvPrint:"Print / Save PDF",notif:"Notifications",notifEnable:"Enable notifications",notifTest:"Test notification",remind:"Remind me before last date (days)",notifNote:"Alerts work while the app is open. Closed-app push will come later with a free server.",sources:"Where jobs come from",sourcesText:"Checked daily from official sources: National Job Portal, FPSC, SPSC, PPSC, KPPSC, BPSC, Sindh Job Portal, STS, NTS, ETEA, government departments, universities, hospitals, banks, NGOs and company career pages. Apply Now always goes to the official page — never a third-party blog.",clear:"Clear my data from this phone",tabs:["Jobs","Profile","Short CV","Test Preparation","Settings"],prepTitle:"Test Preparation — Official Past Papers",prepNote:"Only official papers and sample papers from the commission or testing service itself. Some commissions do not publish MCQ past papers; for those, use the official syllabus and sample paper.",officialPaper:"Official paper / page",verify:"Confirm on the official advertisement before applying.",regions:["All Pakistan","Federal","Sindh","Punjab","Khyber Pakhtunkhwa","Balochistan","Azad Kashmir","Gilgit-Baltistan"],install:"Install App (Free)",offline:"You are offline — showing saved jobs",notifTitle:"Sujag Rozgar Dost",notifBody:n=>n+" jobs match your profile. You can apply now.",notifClosing:n=>n+" matched jobs are closing soon. Apply before the last date.",empty:"No jobs found for this filter. Try All Jobs or another region.",emptyMatched:"Save your profile first (qualification and district), then matched jobs will appear here.",results:n=>n+" jobs shown",share:"Share",today:"Posted Today"},
sd:{tag:"هر نوڪري، وقت تي",total:"سڀ نوڪريون",govt:"سرڪاري",priv:"خانگي",matched:"توهان لاءِ مناسب",search:"اسامي، کاتو يا شهر ڳوليو…",all:"سڀ",last:"آخري تاريخ",posted:"شايع ٿيل",qual:"تعليم",age:"عمر",posts:"پوسٽون",fee:"فيس",area:"علائقو",apply:"سرڪاري ويب سائيٽ تي درخواست ڏيو",adpdf:"سرڪاري اشتهار (PDF)",how:"درخواست ڪيئن ڏجي",docs:"گهربل دستاويز",source:"ذريعو",save:"محفوظ ڪريو",saved:"محفوظ ٿيل",applied:"درخواست ڏنل",more:"وڌيڪ نوڪريون ڏيکاريو",daysLeft:"ڏينهن باقي",closing:"جلد بند ٿيندي",match:"توهان لاءِ مناسب",updated:"نوڪريون آخري ڀيرو تازيون ٿيون",privacy:"اسان ڪڏهن به CNIC، ڄم جي تاريخ، ڊوميسائل نمبر، دستاويز، پاسورڊ يا بئنڪ جي تفصيل نٿا گهرون. توهان جي پروفائيل رڳو توهان جي فون ۾ رهي ٿي.",name:"توهان جو نالو (اختياري)",qualL:"توهان جي تعليم",ageL:"توهان جي عمر",prov:"صوبو / علائقو",dist:"ضلعو",skills:"مهارتون",saveProfile:"پروفائيل محفوظ ڪريو",profileSaved:"پروفائيل هن فون ۾ محفوظ ٿي وئي.",cvName:"پورو نالو",cvCity:"شهر / ضلعو",cvQual:"تعليم",cvSkills:"مهارتون",cvExp:"تجربو (مختصر)",cvPhone:"فون (صرف جيڪڏهن CV ۾ وجهڻ چاهيو)",cvEmail:"اي ميل (صرف جيڪڏهن CV ۾ وجهڻ چاهيو)",cvCopy:"CV ڪاپي ڪريو",cvPrint:"پرنٽ / PDF محفوظ ڪريو",notif:"نوٽيفڪيشن",notifEnable:"نوٽيفڪيشن آن ڪريو",notifTest:"ٽيسٽ نوٽيفڪيشن",remind:"آخري تاريخ کان اڳ ياد ڏياريو (ڏينهن)",notifNote:"ايپ کليل هجي ته اطلاع ڪم ڪن ٿا. بند ايپ تي اطلاع بعد ۾ مفت سرور وسيلي ايندو.",sources:"نوڪريون ڪٿان اچن ٿيون",sourcesText:"روز سرڪاري ذريعن مان چيڪ ٿين ٿيون: نيشنل جاب پورٽل، FPSC، SPSC، PPSC، KPPSC، BPSC، سنڌ جاب پورٽل، STS، NTS، ETEA، سرڪاري کاتا، يونيورسٽيون، اسپتالون، بئنڪون ۽ ڪمپنيون. اپلاءِ هميشه سرڪاري پيج تي وڃي ٿو.",clear:"منهنجو ڊيٽا هن فون مان صاف ڪريو",tabs:["نوڪريون","منهنجي معلومات","مختصر CV","ٽيسٽ جي تياري","ترتيب"],prepTitle:"ٽيسٽ جي تياري — سرڪاري پراڻا پيپر",prepNote:"رڳو ڪميشن يا ٽيسٽنگ سروس جا سرڪاري پيپر ۽ نموني جا پيپر. ڪجهه ڪميشن MCQ پراڻا پيپر شايع نٿا ڪن؛ انهن لاءِ سرڪاري نصاب ۽ نموني جو پيپر استعمال ڪريو.",officialPaper:"سرڪاري پيپر / صفحو",verify:"درخواست ڏيڻ کان اڳ سرڪاري اشتهار ۾ تصديق ڪريو.",regions:["سڄو پاڪستان","وفاقي","سنڌ","پنجاب","خيبر پختونخواهه","بلوچستان","آزاد ڪشمير","گلگت بلتستان"],install:"ايپ انسٽال ڪريو (مفت)",offline:"توهان آف لائن آهيو — محفوظ نوڪريون ڏيکاري رهيا آهيون",notifTitle:"سجاڳ روزگار دوست",notifBody:n=>n+" نوڪريون توهان جي پروفائيل سان مناسب آهن. هاڻي درخواست ڏئي سگهو ٿا.",notifClosing:n=>n+" مناسب نوڪريون جلد بند ٿينديون. آخري تاريخ کان اڳ درخواست ڏيو.",empty:"هن فلٽر لاءِ ڪا نوڪري نه ملي. سڀ نوڪريون يا ٻيو علائقو آزمايو.",emptyMatched:"پهرين پنهنجي پروفائيل محفوظ ڪريو (تعليم ۽ ضلعو)، پوءِ مناسب نوڪريون هتي اينديون.",results:n=>n+" نوڪريون ڏيکاريل",share:"شيئر ڪريو",today:"اڄ شايع ٿيل"},
ur:{tag:"Har Naukri, Waqt Par",total:"Tamam Naukriyan",govt:"Sarkari",priv:"Ghair Sarkari",matched:"Aap ke liye munasib",search:"Asami, mehkarma ya sheher talash karen…",all:"Tamam",last:"Aakhri tareekh",posted:"Shaya hui",qual:"Taleem",age:"Umar",posts:"Asamiyan",fee:"Fees",area:"Ilaqa",apply:"Sarkari Website par Darkhwast den",adpdf:"Sarkari Ishtihar (PDF)",how:"Darkhwast kaise den",docs:"Zaroori kagzat",source:"Zariya",save:"Mehfooz karen",saved:"Mehfooz shuda",applied:"Darkhwast de di",more:"Mazeed naukriyan dikhayen",daysLeft:"din baqi",closing:"Jald band hogi",match:"Aap ke liye munasib",updated:"Naukriyan aakhri martaba taza hui",privacy:"Hum kabhi CNIC, date of birth, domicile/PRC number, documents, password ya bank details nahi mangte. Aap ki profile sirf aap ke phone me rehti hai.",name:"Aap ka naam (ikhtiyari)",qualL:"Aap ki taleem",ageL:"Aap ki umar",prov:"Sooba / ilaqa",dist:"Zila",skills:"Maharaten",saveProfile:"Profile save karen",profileSaved:"Profile is phone me save ho gayi. Matched jobs par nishan lag gaya hai.",cvName:"Poora naam",cvCity:"Sheher / Zila",cvQual:"Taleem",cvSkills:"Maharaten",cvExp:"Tajurba (mukhtasar)",cvPhone:"Phone (sirf agar CV me dalna chahen)",cvEmail:"Email (sirf agar CV me dalna chahen)",cvCopy:"CV text copy karen",cvPrint:"Print / PDF save karen",notif:"Ittilaat",notifEnable:"Ittilaat on karen",notifTest:"Azmaishi ittila",remind:"Aakhri tareekh se pehle yaad dihani (din)",notifNote:"App khuli ho to alerts kaam karte hain. Band app par push baad me free server se ayega.",sources:"Naukriyan kahan se aati hain",sourcesText:"Roz official sources se check hoti hain: National Job Portal, FPSC, SPSC, PPSC, KPPSC, BPSC, Sindh Job Portal, STS, NTS, ETEA, government departments, universities, hospitals, banks, NGOs aur companies ki career pages. Apply Now hamesha official page par jata hai — kisi blog par nahi.",clear:"Mera data is phone se saaf karen",tabs:["Naukriyan","Meri Maloomat","Mukhtasar CV","Test Tayyari","Tarteeb"],prepTitle:"Test Tayyari — Official Past Papers",prepNote:"Sirf commission ya testing service ke official papers aur sample papers. Kuch commissions MCQ past papers publish nahi karte; un ke liye official syllabus aur sample paper use karen.",officialPaper:"Official paper / page",verify:"Darkhwast se pehle sarkari ishtihar me tasdeeq kar len.",regions:["Poora Pakistan","Wafaqi","Sindh","Punjab","Khyber Pakhtunkhwa","Balochistan","Azad Kashmir","Gilgit-Baltistan"],install:"App Install karen (Muft)",offline:"Aap offline hain — mehfooz naukriyan dikha rahe hain",notifTitle:"Sujag Rozgar Dost",notifBody:n=>n+" naukriyan aap ki maloomat se munasib hain. Aap abhi darkhwast de sakte hain.",notifClosing:n=>n+" munasib naukriyan jald band hongi. Aakhri tareekh se pehle darkhwast den.",empty:"Is filter ke liye koi naukri nahi mili. Tamam Naukriyan ya doosra ilaqa azmayen.",emptyMatched:"Pehle apni maloomat mehfooz karen (taleem aur zila), phir munasib naukriyan yahan ayengi.",results:n=>n+" naukriyan dikhayi ja rahi hain",share:"Share karen",today:"Aaj ki naukriyan"}
};
const REGION_KEYS=["All Pakistan","Federal","Sindh","Punjab","Khyber Pakhtunkhwa","Balochistan","Azad Kashmir","Gilgit-Baltistan"];
const QUAL_ORDER=["Primary","Middle","Matric","Intermediate","Bachelor","Master"];
const QUAL_LEVEL={"DAE Diploma":"Intermediate","LHV / Midwifery Diploma":"Intermediate","Bachelor (BA/BSc)":"Bachelor","BSN Nursing":"Bachelor","B.Ed":"Bachelor","B.Com":"Bachelor","BBA":"Bachelor","BS Computer Science / IT":"Bachelor","BE Engineering":"Bachelor","MBBS":"Bachelor","Pharm-D":"Bachelor","DPT":"Bachelor","LLB":"Bachelor","Master (MA/MSc)":"Master","MBA":"Master","M.Ed":"Master","MS / MPhil":"Master","PhD":"Master"};
const QUAL_FIELD={"BSN Nursing":"Nursing (BSN)","B.Ed":"Education (B.Ed)","M.Ed":"Education (B.Ed)","B.Com":"Commerce (B.Com)","BBA":"Business (BBA/MBA)","MBA":"Business (BBA/MBA)","BS Computer Science / IT":"Computer / IT","BE Engineering":"Engineering","MBBS":"MBBS / Doctor","Pharm-D":"Pharmacy (Pharm-D)","DPT":"Physiotherapy (DPT)","LLB":"Law (LLB)","DAE Diploma":"Technical Diploma (DAE)","LHV / Midwifery Diploma":"LHV / Midwifery"};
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
const CITY_PROVINCE=[["shaheed benazirabad", "Sindh"], ["tando muhammad khan", "Sindh"], ["kot ghulam muhammad", "Sindh"], ["tribal area dg khan", "Punjab"], ["qambar shahdadkot", "Sindh"], ["dera murad jamali", "Balochistan"], ["fatehpur thakiala", "Azad Kashmir"], ["naushahro feroze", "Sindh"], ["kot radha kishan", "Punjab"], ["qila didar singh", "Punjab"], ["dera ismail khan", "Khyber Pakhtunkhwa"], ["north waziristan", "Khyber Pakhtunkhwa"], ["south waziristan", "Khyber Pakhtunkhwa"], ["karachi central", "Sindh"], ["dera ghazi khan", "Punjab"], ["mandi bahauddin", "Punjab"], ["pind dadan khan", "Punjab"], ["noshehra virkan", "Punjab"], ["qilla saifullah", "Balochistan"], ["tando allahyar", "Sindh"], ["mirpur bathoro", "Sindh"], ["rahim yar khan", "Punjab"], ["wah cantonment", "Punjab"], ["toba tek singh", "Punjab"], ["qilla abdullah", "Balochistan"], ["forward kahuta", "Azad Kashmir"], ["karachi south", "Sindh"], ["nankana sahib", "Punjab"], ["ahmadpur east", "Punjab"], ["sarai alamgir", "Punjab"], ["kallar syedan", "Punjab"], ["upper chitral", "Khyber Pakhtunkhwa"], ["lower chitral", "Khyber Pakhtunkhwa"], ["usta muhammad", "Balochistan"], ["garhi dupatta", "Azad Kashmir"], ["shigar valley", "Gilgit-Baltistan"], ["karachi east", "Sindh"], ["karachi west", "Sindh"], ["muzaffargarh", "Punjab"], ["bahawalnagar", "Punjab"], ["renala khurd", "Punjab"], ["tandlianwala", "Punjab"], ["noorpur thal", "Punjab"], ["lakki marwat", "Khyber Pakhtunkhwa"], ["muzaffarabad", "Azad Kashmir"], ["hattian bala", "Azad Kashmir"], ["khurshidabad", "Azad Kashmir"], ["keti bandar", "Sindh"], ["sheikhupura", "Punjab"], ["hasan abdal", "Punjab"], ["sangla hill", "Punjab"], ["kolai palas", "Khyber Pakhtunkhwa"], ["khwazakhela", "Khyber Pakhtunkhwa"], ["mirpurkhas", "Sindh"], ["tharparkar", "Sindh"], ["shahdadkot", "Sindh"], ["tando adam", "Sindh"], ["shahdadpur", "Sindh"], ["faisalabad", "Punjab"], ["rawalpindi", "Punjab"], ["gujranwala", "Punjab"], ["bahawalpur", "Punjab"], ["haroonabad", "Punjab"], ["liaquatpur", "Punjab"], ["ferozewala", "Punjab"], ["shakargarh", "Punjab"], ["gujar khan", "Punjab"], ["fateh jang", "Punjab"], ["pindi gheb", "Punjab"], ["sillanwali", "Punjab"], ["abbottabad", "Khyber Pakhtunkhwa"], ["takht bhai", "Khyber Pakhtunkhwa"], ["parachinar", "Khyber Pakhtunkhwa"], ["landikotal", "Khyber Pakhtunkhwa"], ["dera bugti", "Balochistan"], ["jhal magsi", "Balochistan"], ["jaffarabad", "Balochistan"], ["hyderabad", "Sindh"], ["nawabshah", "Sindh"], ["jacobabad", "Sindh"], ["shikarpur", "Sindh"], ["pano aqil", "Sindh"], ["hafizabad", "Punjab"], ["pakpattan", "Punjab"], ["wazirabad", "Punjab"], ["chishtian", "Punjab"], ["sadiqabad", "Punjab"], ["shujaabad", "Punjab"], ["kabirwala", "Punjab"], ["jaranwala", "Punjab"], ["quaidabad", "Punjab"], ["kot momin", "Punjab"], ["charsadda", "Khyber Pakhtunkhwa"], ["battagram", "Khyber Pakhtunkhwa"], ["upper dir", "Khyber Pakhtunkhwa"], ["lower dir", "Khyber Pakhtunkhwa"], ["timergara", "Khyber Pakhtunkhwa"], ["lal qilla", "Khyber Pakhtunkhwa"], ["miranshah", "Khyber Pakhtunkhwa"], ["sararogha", "Khyber Pakhtunkhwa"], ["nok kundi", "Balochistan"], ["dalbandin", "Balochistan"], ["nasirabad", "Balochistan"], ["sohbatpur", "Balochistan"], ["islamabad", "Federal"], ["rawalakot", "Azad Kashmir"], ["chakswari", "Azad Kashmir"], ["islamgarh", "Azad Kashmir"], ["hari ghel", "Azad Kashmir"], ["karimabad", "Gilgit-Baltistan"], ["khairpur", "Sindh"], ["kashmore", "Sindh"], ["kandhkot", "Sindh"], ["jamshoro", "Sindh"], ["ratodero", "Sindh"], ["golarchi", "Sindh"], ["sargodha", "Punjab"], ["mianwali", "Punjab"], ["khanewal", "Punjab"], ["rajanpur", "Punjab"], ["sambrial", "Punjab"], ["arifwala", "Punjab"], ["burewala", "Punjab"], ["hasilpur", "Punjab"], ["samundri", "Punjab"], ["zafarwal", "Punjab"], ["talagang", "Punjab"], ["isa khel", "Punjab"], ["malakwal", "Punjab"], ["kot addu", "Punjab"], ["peshawar", "Khyber Pakhtunkhwa"], ["nowshera", "Khyber Pakhtunkhwa"], ["mansehra", "Khyber Pakhtunkhwa"], ["kohistan", "Khyber Pakhtunkhwa"], ["malakand", "Khyber Pakhtunkhwa"], ["chakdara", "Khyber Pakhtunkhwa"], ["batkhela", "Khyber Pakhtunkhwa"], ["havelian", "Khyber Pakhtunkhwa"], ["ghalanai", "Khyber Pakhtunkhwa"], ["paharpur", "Khyber Pakhtunkhwa"], ["sonmiani", "Balochistan"], ["musakhel", "Balochistan"], ["sudhnuti", "Azad Kashmir"], ["palandri", "Azad Kashmir"], ["athmuqam", "Azad Kashmir"], ["abbaspur", "Azad Kashmir"], ["ishkoman", "Gilgit-Baltistan"], ["kharmang", "Gilgit-Baltistan"], ["karachi", "Sindh"], ["korangi", "Sindh"], ["keamari", "Sindh"], ["larkana", "Sindh"], ["sujawal", "Sindh"], ["sanghar", "Sindh"], ["umerkot", "Sindh"], ["matiari", "Sindh"], ["sialkot", "Punjab"], ["sahiwal", "Punjab"], ["dg khan", "Punjab"], ["chakwal", "Punjab"], ["narowal", "Punjab"], ["bhakkar", "Punjab"], ["khushab", "Punjab"], ["chiniot", "Punjab"], ["lodhran", "Punjab"], ["khanpur", "Punjab"], ["pattoki", "Punjab"], ["chunian", "Punjab"], ["muridke", "Punjab"], ["kamalia", "Punjab"], ["kharian", "Punjab"], ["shahpur", "Punjab"], ["bhalwal", "Punjab"], ["shahkot", "Punjab"], ["mingora", "Khyber Pakhtunkhwa"], ["di khan", "Khyber Pakhtunkhwa"], ["haripur", "Khyber Pakhtunkhwa"], ["shangla", "Khyber Pakhtunkhwa"], ["chitral", "Khyber Pakhtunkhwa"], ["mohmand", "Khyber Pakhtunkhwa"], ["orakzai", "Khyber Pakhtunkhwa"], ["torghar", "Khyber Pakhtunkhwa"], ["barikot", "Khyber Pakhtunkhwa"], ["katlang", "Khyber Pakhtunkhwa"], ["khanpur", "Khyber Pakhtunkhwa"], ["balakot", "Khyber Pakhtunkhwa"], ["totalai", "Khyber Pakhtunkhwa"], ["adenzai", "Khyber Pakhtunkhwa"], ["jandola", "Khyber Pakhtunkhwa"], ["kulachi", "Khyber Pakhtunkhwa"], ["daraban", "Khyber Pakhtunkhwa"], ["khuzdar", "Balochistan"], ["loralai", "Balochistan"], ["lasbela", "Balochistan"], ["panjgur", "Balochistan"], ["mastung", "Balochistan"], ["barkhan", "Balochistan"], ["sherani", "Balochistan"], ["karezat", "Balochistan"], ["sanjawi", "Balochistan"], ["gandava", "Balochistan"], ["mastung", "Balochistan"], ["panjgur", "Balochistan"], ["zamuran", "Balochistan"], ["mashkai", "Balochistan"], ["bhimber", "Azad Kashmir"], ["charhoi", "Azad Kashmir"], ["thorhar", "Azad Kashmir"], ["dhirkot", "Azad Kashmir"], ["barnala", "Azad Kashmir"], ["samahni", "Azad Kashmir"], ["ghanche", "Gilgit-Baltistan"], ["aliabad", "Gilgit-Baltistan"], ["sadpara", "Gilgit-Baltistan"], ["sukkur", "Sindh"], ["thatta", "Sindh"], ["ghotki", "Sindh"], ["qambar", "Sindh"], ["sehwan", "Sindh"], ["gambat", "Sindh"], ["samaro", "Sindh"], ["khipro", "Sindh"], ["talhar", "Sindh"], ["lahore", "Punjab"], ["multan", "Punjab"], ["gujrat", "Punjab"], ["attock", "Punjab"], ["jhelum", "Punjab"], ["vehari", "Punjab"], ["layyah", "Punjab"], ["murree", "Punjab"], ["taxila", "Punjab"], ["kamoke", "Punjab"], ["mailsi", "Punjab"], ["pasrur", "Punjab"], ["sohawa", "Punjab"], ["kahuta", "Punjab"], ["piplan", "Punjab"], ["phalia", "Punjab"], ["alipur", "Punjab"], ["taunsa", "Punjab"], ["rojhan", "Punjab"], ["jampur", "Punjab"], ["mardan", "Khyber Pakhtunkhwa"], ["khyber", "Khyber Pakhtunkhwa"], ["bajaur", "Khyber Pakhtunkhwa"], ["kurram", "Khyber Pakhtunkhwa"], ["dargai", "Khyber Pakhtunkhwa"], ["rustam", "Khyber Pakhtunkhwa"], ["kaghan", "Khyber Pakhtunkhwa"], ["besham", "Khyber Pakhtunkhwa"], ["alpuri", "Khyber Pakhtunkhwa"], ["daggar", "Khyber Pakhtunkhwa"], ["mastuj", "Khyber Pakhtunkhwa"], ["jamrud", "Khyber Pakhtunkhwa"], ["razmak", "Khyber Pakhtunkhwa"], ["quetta", "Balochistan"], ["gwadar", "Balochistan"], ["turbat", "Balochistan"], ["chaman", "Balochistan"], ["nushki", "Balochistan"], ["chagai", "Balochistan"], ["taftan", "Balochistan"], ["kharan", "Balochistan"], ["washuk", "Balochistan"], ["awaran", "Balochistan"], ["ormara", "Balochistan"], ["jiwani", "Balochistan"], ["pishin", "Balochistan"], ["harnai", "Balochistan"], ["ziarat", "Balochistan"], ["kachhi", "Balochistan"], ["dhadar", "Balochistan"], ["besima", "Balochistan"], ["paroom", "Balochistan"], ["buleda", "Balochistan"], ["hoshab", "Balochistan"], ["awaran", "Balochistan"], ["mirpur", "Azad Kashmir"], ["haveli", "Azad Kashmir"], ["neelum", "Azad Kashmir"], ["chikar", "Azad Kashmir"], ["dadyal", "Azad Kashmir"], ["sehnsa", "Azad Kashmir"], ["nakyal", "Azad Kashmir"], ["hajira", "Azad Kashmir"], ["gilgit", "Gilgit-Baltistan"], ["skardu", "Gilgit-Baltistan"], ["ghizer", "Gilgit-Baltistan"], ["punial", "Gilgit-Baltistan"], ["astore", "Gilgit-Baltistan"], ["diamer", "Gilgit-Baltistan"], ["chilas", "Gilgit-Baltistan"], ["tangir", "Gilgit-Baltistan"], ["shigar", "Gilgit-Baltistan"], ["khaplu", "Gilgit-Baltistan"], ["roundu", "Gilgit-Baltistan"], ["gulmit", "Gilgit-Baltistan"], ["jaglot", "Gilgit-Baltistan"], ["danyor", "Gilgit-Baltistan"], ["juglot", "Gilgit-Baltistan"], ["shigar", "Gilgit-Baltistan"], ["badin", "Sindh"], ["malir", "Sindh"], ["mithi", "Sindh"], ["kotri", "Sindh"], ["rohri", "Sindh"], ["dokri", "Sindh"], ["mehar", "Sindh"], ["digri", "Sindh"], ["kunri", "Sindh"], ["matli", "Sindh"], ["gharo", "Sindh"], ["jhang", "Punjab"], ["kasur", "Punjab"], ["okara", "Punjab"], ["daska", "Punjab"], ["gojra", "Punjab"], ["jatoi", "Punjab"], ["kohat", "Khyber Pakhtunkhwa"], ["bannu", "Khyber Pakhtunkhwa"], ["swabi", "Khyber Pakhtunkhwa"], ["buner", "Khyber Pakhtunkhwa"], ["karak", "Khyber Pakhtunkhwa"], ["hangu", "Khyber Pakhtunkhwa"], ["allai", "Khyber Pakhtunkhwa"], ["kabal", "Khyber Pakhtunkhwa"], ["matta", "Khyber Pakhtunkhwa"], ["thana", "Khyber Pakhtunkhwa"], ["shewa", "Khyber Pakhtunkhwa"], ["lahor", "Khyber Pakhtunkhwa"], ["ghazi", "Khyber Pakhtunkhwa"], ["naran", "Khyber Pakhtunkhwa"], ["drosh", "Khyber Pakhtunkhwa"], ["booni", "Khyber Pakhtunkhwa"], ["sadda", "Khyber Pakhtunkhwa"], ["paroa", "Khyber Pakhtunkhwa"], ["uthal", "Balochistan"], ["kalat", "Balochistan"], ["dasht", "Balochistan"], ["pasni", "Balochistan"], ["kohlu", "Balochistan"], ["bolan", "Balochistan"], ["lehri", "Balochistan"], ["surab", "Balochistan"], ["gichk", "Balochistan"], ["kotli", "Azad Kashmir"], ["hunza", "Gilgit-Baltistan"], ["nagar", "Gilgit-Baltistan"], ["gupis", "Gilgit-Baltistan"], ["yasin", "Gilgit-Baltistan"], ["darel", "Gilgit-Baltistan"], ["dadu", "Sindh"], ["hala", "Sindh"], ["moro", "Sindh"], ["johi", "Sindh"], ["jati", "Sindh"], ["jand", "Punjab"], ["swat", "Khyber Pakhtunkhwa"], ["tank", "Khyber Pakhtunkhwa"], ["topi", "Khyber Pakhtunkhwa"], ["oghi", "Khyber Pakhtunkhwa"], ["wari", "Khyber Pakhtunkhwa"], ["bara", "Khyber Pakhtunkhwa"], ["khar", "Khyber Pakhtunkhwa"], ["wana", "Khyber Pakhtunkhwa"], ["sibi", "Balochistan"], ["zhob", "Balochistan"], ["bela", "Balochistan"], ["kech", "Balochistan"], ["duki", "Balochistan"], ["mach", "Balochistan"], ["wadh", "Balochistan"], ["naal", "Balochistan"], ["tump", "Balochistan"], ["mand", "Balochistan"], ["jhao", "Balochistan"], ["bagh", "Azad Kashmir"], ["sost", "Gilgit-Baltistan"], ["dir", "Khyber Pakhtunkhwa"], ["hub", "Balochistan"], ["sui", "Balochistan"]];
function regionOf(j){
  const s=String(j.areaScope||"Pakistan");
  const hay=((j.areaNote||"")+" "+(j.title||"")).toLowerCase();
  for(const [city,prov] of CITY_PROVINCE){
    if(new RegExp("\\b"+city.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b").test(hay))return prov;
  }
  if(REGION_KEYS.includes(s))return s;
  return "Pakistan";
}
const FIELD_KW={"Nursing (BSN)":["bsn","bscn","nursing","nurse"],"MBBS / Doctor":["mbbs","doctor","medical officer"],"Pharmacy (Pharm-D)":["pharm"],"Physiotherapy (DPT)":["dpt","physiotherap"],"Engineering":["engineering","engineer","b.e","be "],"Computer / IT":["computer","software","information technology"," it "],"Business (BBA/MBA)":["bba","mba","business"],"Commerce (B.Com)":["b.com","commerce"],"Education (B.Ed)":["b.ed","education","teacher"],"Law (LLB)":["llb","law"],"Technical Diploma (DAE)":["diploma","dae","technician"],"LHV / Midwifery":["lhv","midwif"],"Agriculture":["agriculture"],"Accounting (CA/ACCA)":["acca","accounting","finance"]};
function fieldMatch(j){if(!profile)return false;const f=QUAL_FIELD[profile.qualification]||profile.field;if(!f||f==="General")return false;const kw=FIELD_KW[f]||[];const t=((j.title||"")+" "+(j.qualificationNote||"")).toLowerCase();return kw.some(k=>t.includes(k));}
function jobField(j){
  const t=((j.title||"")+" "+(j.qualificationNote||"")).toLowerCase();
  if(/mbbs|fcps|medical officer/.test(t))return "MBBS / Doctor";
  if(/pharm-d|pharmacist/.test(t))return "Pharmacy (Pharm-D)";
  if(/bsn|bscn|nursing|head nurse|staff nurse/.test(t))return "Nursing (BSN)";
  if(/\bdpt\b|physiotherap/.test(t))return "Physiotherapy (DPT)";
  if(/\bllb\b/.test(t))return "Law (LLB)";
  if(/b\.ed|m\.ed/.test(t))return "Education (B.Ed)";
  if(/midwif|\blhv\b/.test(t))return "LHV / Midwifery";
  return null;
}
function isMatch(j){
  if(!profile)return false;
  // Field rule: a job that needs a specific degree (MBBS, BSN, Pharm-D...)
  // matches ONLY a user with that same degree. A Bachelor in another
  // field never matches an MBBS job.
  const jf=jobField(j), uf=QUAL_FIELD[profile.qualification]||profile.field;
  if(jf&&uf!==jf){
    const deg=(profile.degree||"").toLowerCase();
    const kw=FIELD_KW[jf]||[];
    if(!deg||!kw.some(k=>deg.includes(k.trim())))return false;
  }
  const qi=QUAL_ORDER.indexOf(QUAL_LEVEL[profile.qualification]||profile.qualification),qj=QUAL_ORDER.indexOf(j.minQualification||"Primary");
  const qOk=qi>=0&&(qj<0||qi>=qj);
  const aOk=!profile.age||((!j.ageMin||profile.age>=j.ageMin)&&(!j.ageMax||profile.age<=j.ageMax));
  const distOk=profile.district&&(j.areaNote||"").toLowerCase().includes(profile.district.toLowerCase());
  // Domicile rule: a Badin (Sindh) user matches Sindh + Federal jobs only.
  // Another province's job (e.g. Balochistan) is NOT matched; it only shows
  // when the user taps that province filter or All Jobs.
  // District rule: a "X Based" job (e.g. Tharparkar Based) matches only
  // users whose district is X. Other jobs match by province + Federal.
  const based=/([A-Za-z ]+?) Based\b/.exec(j.title||"");
  if(based&&profile.district&&based[1].trim().toLowerCase()!==profile.district.toLowerCase())return false;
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
    if(typeFilter==="today"&&j.postedAt!==updated)return false;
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
    +'<span class="badge b-area">'+esc(regionOf(j))+"</span>"
    +(isMatch(j)?'<span class="badge b-match">✓ '+esc(L.match)+"</span>":"")
    +(dl>=0&&dl<=3?'<span class="badge b-soon">'+esc(L.closing)+" · "+dl+" "+esc(L.daysLeft)+"</span>":"")
    +'</div><h3>'+esc(j.title)+'</h3><div class="dept">'+esc(j.department)+"</div>"
    +'<div class="meta"><b>'+esc(L.last)+":</b> "+fmtDate(j.lastDate)+(dl>=0?" ("+dl+" "+esc(L.daysLeft)+")":"")
    +"<br><b>"+esc(L.posted)+":</b> "+fmtDate(j.postedAt)
    +"<br><b>"+esc(L.qual)+":</b> "+esc(enFix(j.qualificationNote)||j.minQualification||"")
    +(j.areaNote?"<br><b>"+esc(L.area)+":</b> "+esc(enFix(j.areaNote)):"")
    +(j.posts?"<br><b>"+esc(L.posts)+":</b> "+esc(enFix(j.posts)):"")
    +(j.fee?"<br><b>"+esc(L.fee)+":</b> "+esc(j.fee):"")
    +"</div>"
    +"<details><summary>"+esc(L.how)+"</summary><p>"+esc(j.applyMethod||"")+"</p>"
    +(j.documents?"<p><b>"+esc(L.docs)+":</b> "+esc(j.documents)+"</p>":"")
    +'<p class="small">'+esc(L.source)+": "+esc(j.sourceName||"")+(j.verified?"":" · "+esc(L.verify))+"</p></details>"
    +'<div class="row">'+btn
    +'<button class="btn btn-ghost" data-mark="saved" data-id="'+j.id+'">'+esc(mark==="saved"?"✓ "+L.saved:L.save)+"</button>"
    +'<button class="btn btn-ghost" data-mark="applied" data-id="'+j.id+'">'+esc(mark==="applied"?"✓ "+L.applied:L.applied)+"</button>"
    +'<button class="btn btn-ghost" data-share="'+j.id+'">↗ '+esc(L.share||"Share")+"</button>"
    +"</div></article>";
}
function render(){try{renderPrep()}catch(e){}
  const L=t();
  document.documentElement.lang=lang==="sd"?"sd":lang;
  document.documentElement.dir=lang==="sd"?"rtl":"ltr";if(window.paintButtons)paintButtons();
  document.querySelectorAll(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
  $("tagline").textContent=L.tag;
  $("st-total").textContent=jobs.filter(j=>daysLeft(j.lastDate)>=0).length;$("st-total-l").textContent=L.total;
  $("st-govt").textContent=jobs.filter(j=>j.jobType==="govt"&&daysLeft(j.lastDate)>=0).length;$("st-govt-l").textContent=L.govt;
  $("st-priv").textContent=jobs.filter(j=>j.jobType==="private"&&daysLeft(j.lastDate)>=0).length;$("st-priv-l").textContent=L.priv;
  $("st-match").textContent=jobs.filter(j=>isMatch(j)&&daysLeft(j.lastDate)>=0).length;$("st-match-l").textContent=L.matched;
  $("updated").textContent=L.updated+": "+fmtDate(updated);
  $("search").placeholder=L.search;
  const live=jobs.filter(j=>daysLeft(j.lastDate)>=0);
  const types=[["matched",L.matched+" ("+live.filter(isMatch).length+")"],["all",L.all+" ("+live.length+")"],
    ["govt",L.govt+" ("+live.filter(j=>j.jobType==="govt").length+")"],["private",L.priv+" ("+live.filter(j=>j.jobType==="private").length+")"],["today",(L.today||"Posted Today")+" ("+live.filter(j=>j.postedAt===updated).length+")"]];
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
  $("s-notif").textContent=L.notif;$("notif-enable").textContent=L.notifEnable;
  $("l-remind").textContent=L.remind;$("notif-note").textContent=L.notifNote;
  $("s-sources").textContent=L.sources;$("sources-text").textContent=L.sourcesText;
  $("clear-data").textContent=L.clear;
  const TAB_ICONS=[
'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h6"/></svg>',
'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 0 2 2h14"/></svg>',
'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/></svg>'];
document.querySelectorAll("nav.tabs button").forEach((b,i)=>{b.innerHTML=TAB_ICONS[i]+"<span>"+L.tabs[i]+"</span>";b.title=L.tabs[i];b.setAttribute("aria-label",L.tabs[i]);});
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
$("jobs").onclick=e=>{
  const sh=e.target.closest("[data-share]");
  if(sh){const j=jobs.find(x=>String(x.id)===sh.dataset.share);
    if(j){const text=j.title+" — "+j.department+"\nLast date: "+fmtDate(j.lastDate)
      +"\nApply: "+(j.applyUrl||j.adPdfUrl||"")
      +"\nSujag Rozgar Dost — Every Job, On Time\nDownload Android App (APK): https://drive.google.com/file/d/1jWEAZK7T-vGDy_vg_OAcIT8urx2s6n-U/view?usp=drivesdk";
      if(navigator.share)navigator.share({title:j.title,text}).catch(()=>{});
      else window.open("https://wa.me/?text="+encodeURIComponent(text),"_blank");}
    return;}
  const b=e.target.closest("[data-mark]");if(!b)return;
  marks[b.dataset.id]=marks[b.dataset.id]===b.dataset.mark?"":b.dataset.mark;
  localStorage.setItem("srd-marks",JSON.stringify(marks));render()};
$("p-save").onclick=()=>{
  profile={name:$("p-name").value.trim(),qualification:$("p-qual").value,field:$("p-field")?$("p-field").value:"General",degree:$("p-degree")?$("p-degree").value.trim():"",age:parseInt($("p-age").value)||null,
    province:$("p-prov").value,district:$("p-dist").value.trim(),skills:$("p-skills").value.trim()};
  localStorage.setItem("srd-profile",JSON.stringify(profile));
  $("p-saved").textContent=t().profileSaved;render();notifyMatched();
};
["c-name","c-city","c-qual","c-skills","c-exp","c-phone","c-email"].forEach(id=>$(id).oninput=renderCV);
$("cv-copy").onclick=()=>navigator.clipboard&&navigator.clipboard.writeText($("cv-preview").innerText);
$("cv-print").onclick=()=>window.print();
$("notif-enable").onclick=async()=>{if("Notification" in window)await Notification.requestPermission();render();notifyMatched(true);subscribePush();if(window.OneSignalDeferred)OneSignalDeferred.push(async function(OS){try{await OS.Notifications.requestPermission();$("notif-status").textContent="Notification: "+Notification.permission+" · Push: "+(OS.User.PushSubscription.optedIn?"registered ✓":"not subscribed")}catch(e){$("notif-status").textContent="Push failed: "+e.message}});Promise.resolve(false).then(ok=>{$("notif-status").textContent="Notification: "+Notification.permission+" · Push: "+(ok?"registered ✓":"failed: "+(window.__pushErr||"unknown"))})};
$("clear-data").onclick=()=>{["srd-profile","srd-marks","srd-cv"].forEach(k=>localStorage.removeItem(k));
  Object.keys(localStorage).filter(k=>k.startsWith("srd-notified-")).forEach(k=>localStorage.removeItem(k));
  profile=null;marks={};
  ["p-name","p-age","p-dist","p-skills","c-name","c-city","c-qual","c-skills","c-exp","c-phone","c-email"].forEach(id=>{if($(id))$(id).value=""});
  render();notifyMatched()};
if(profile){$("p-name").value=profile.name||"";$("p-qual").value=profile.qualification||"Matric";if($("p-field"))$("p-field").value=profile.field||"General";if($("p-degree"))$("p-degree").value=profile.degree||"";
  $("p-age").value=profile.age||"";$("p-prov").value=profile.province||"All Pakistan";
  $("p-dist").value=profile.district||"";$("p-skills").value=profile.skills||"";}
try{const cv=JSON.parse(localStorage.getItem("srd-cv")||"{}");
  Object.keys(cv).forEach(id=>{if($(id))$(id).value=cv[id]});}catch(e){}
const EN_FIX=[["har post ki tadad ad me nahi di gayi","number of posts per title not given in the advertisement"],["tajurba","experience"],["waghera","etc."],["har post ki shart portal par hai","each post requirement is on the portal"],["Lahore aur Islamabad","Lahore and Islamabad"],["Sukkur ke liye","for Sukkur"],["Staff Nurse/Doctors ki posts bhi hain","Staff Nurse/Doctor posts are also available"],["1–2 saal","1-2 years"],["Har post ki qualification alag hai","Each post has its own qualification"],["Har post ki shart alag hai","Each post has its own requirement"],["fresh graduates bhi apply kar sakte hain","fresh graduates may also apply"],["ya mutaliqa","or related"],["lazmi","required"],["ke tamam districts","all districts"],["umar","age"],["saal","years"]];
function enFix(s){if(lang!=="en"||typeof s!=="string")return s;EN_FIX.forEach(([x,y])=>s=s.split(x).join(y));return s;}
fetch("jobs.json",{cache:"no-store"}).then(r=>r.json()).then(d=>{jobs=d.jobs||[];updated=d.updated||"";render();notifyMatched()}).catch(()=>render());
if("serviceWorker" in navigator)navigator.serviceWorker.register("OneSignalSDKWorker.js").then(async r=>{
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
  const L=t();const matched=jobs.filter(j=>isMatch(j)&&daysLeft(j.lastDate)>=0);
  const closing=matched.filter(j=>{const d=daysLeft(j.lastDate);return d!==null&&d>=0&&d<=3}).length;
  const banner=document.getElementById("match-banner");
  if(banner){banner.style.display=matched.length?"block":"none";
    banner.textContent=matched.length?("🔔 "+L.notifBody(matched.length)+(closing?" "+L.notifClosing(closing):"")):"";}
  }

// Subscribe this phone for daily closed-app push (no personal data sent)
async function subscribePush(){
  if(!PUSH_CONFIG.workerUrl||!PUSH_CONFIG.vapidPublicKey)return false;
  if(!("serviceWorker" in navigator)||!("PushManager" in window))return false;
  if(Notification.permission!=="granted")return false;
  try{
    const reg=await navigator.serviceWorker.ready;
    let sub=await reg.pushManager.getSubscription();
    if(!sub){
      const key=Uint8Array.from(atob(PUSH_CONFIG.vapidPublicKey.replace(/-/g,"+").replace(/_/g,"/")),
        c=>c.charCodeAt(0));
      sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
    }
    await fetch(PUSH_CONFIG.workerUrl+"/subscribe",{method:"POST",
      headers:{"Content-Type":"application/json"},body:JSON.stringify(sub)});
    return true;
  }catch(e){return false;}
}

// Test Preparation: official past/sample papers only (verified official URLs)
const PREP_LINKS=[
 {name:"STS Sukkur IBA — Sample Papers (PST / JEST / ECT)",url:"https://www.iba-suk.edu.pk/sts/sample-papers"},
 {name:"STS — JEST Sample Test Paper (PDF)",url:"https://iba-suk.edu.pk/Content/pdf/sts/samples/Sample_Paper-JEST%20Related_RSU.pdf"},
 {name:"SPSC Sindh — CCE Past Paper 2021 (PDF)",url:"https://spsc.gov.pk/Past_Papers/CCE/CCE_2021.pdf"},
 {name:"SPSC Sindh — CCE Past Paper 2019 (PDF)",url:"https://spsc.gov.pk/Past_Papers/CCE/CCE_2019.pdf"},
 {name:"KPPSC — Competitive Examination Past Papers",url:"https://www.kppsc.gov.pk/past_papers"},
 {name:"FPSC — Official Website (CSS Previous Papers, Syllabus, Answer Keys)",url:"https://www.fpsc.gov.pk/"},
 {name:"PPSC Punjab — Official Website (PMS Past Papers, Syllabus)",url:"https://www.ppsc.gop.pk/"}
];
function renderPrep(){
  const L=t();const title=$("prep-title");if(!title)return;
  title.textContent=L.prepTitle||"Test Preparation";
  $("prep-note").textContent=L.prepNote||"";
  $("prep-list").innerHTML=PREP_LINKS.map(p=>
    '<div class="job"><div class="job-title">'+esc(p.name)+'</div>'
    +'<div class="actions"><a class="btn btn-main" target="_blank" rel="noopener" href="'
    +esc(p.url)+'">'+esc(L.officialPaper||"Official paper")+'</a></div></div>').join("");
}

// Firebase free push: get this phone's token, store only the token (no personal data)
async function subscribeFirebasePush(){
  if(Notification.permission!=="granted")return false;
  try{
    const load=s=>new Promise((res,rej)=>{const el=document.createElement("script");
      el.src=s;el.onload=res;el.onerror=rej;document.head.appendChild(el);});
    if(!window.firebase){
      await load("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
      await load("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");
    }
    if(!firebase.apps.length)firebase.initializeApp(FIREBASE_CONFIG);
    const reg=await navigator.serviceWorker.register("firebase-messaging-sw.js");
    const token=await firebase.messaging().getToken({
      vapidKey:PUSH_CONFIG.vapidPublicKey,serviceWorkerRegistration:reg});
    if(!token)return false;
    localStorage.setItem("srd-fcm-token",token);
    // Store token in Firestore via REST (create-only rules, no personal data)
    const id=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(token))
      .then(b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join(""));
    await fetch("https://firestore.googleapis.com/v1/projects/sujag-rozgar-dost/databases/(default)/documents/tokens/"+id,{
      method:"PATCH",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({fields:{token:{stringValue:token},
        updatedAt:{timestampValue:new Date().toISOString()}}})});
    return true;
  }catch(e){window.__pushErr=(e&&e.code||"")+" "+((e&&e.message)||e);return false;}
}

if($("share-app"))$("share-app").onclick=async()=>{const t="SUJAG ROZGAR DOST — Every Job, On Time. Government + Private jobs, official sources only, no CNIC. https://drive.google.com/file/d/1jWEAZK7T-vGDy_vg_OAcIT8urx2s6n-U/view?usp=drivesdk";if(navigator.share){try{await navigator.share({title:"Sujag Rozgar Dost",text:t,url:"https://drive.google.com/file/d/1jWEAZK7T-vGDy_vg_OAcIT8urx2s6n-U/view?usp=drivesdk"})}catch(e){}}else{window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank")}};
fetch("results.json").then(r=>r.json()).then(d=>{
 const el=$("results-list"); if(el) el.innerHTML=(d.results||[]).slice(0,20).map(r=>'<p><a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.source)+'</a> — '+esc(r.text)+'</p>').join("")||"<p>No result updates yet. We check official pages daily.</p>";
}).catch(()=>{});

if($("notif-off"))$("notif-off").onclick=()=>{localStorage.setItem("srd-notif-off","1");$("notif-status").textContent="Notifications disabled";};
