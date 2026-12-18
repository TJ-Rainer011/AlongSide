
"use strict";

/* ---------------- storage (per-viewer, best effort) ---------------- */
/* ===================== CONNECTED BACKEND (Supabase) ===================== */
var SB_URL="https://vybakmhtzbvaiplfpwxz.supabase.co";
var SB_KEY="sb_publishable_c4O6x2771e1q_yku4TEuFQ_uHMOhFCv";
var sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
var myUid=null, myPairId=null, myRole=null;

/* ---- deterministic auth: links the two phones by a shared space code ---- */
function credEmail(code,role){return role+"."+String(code).toLowerCase()+"@alongside.app";}
function credPwd(code,role){return "Alongside_"+String(code).toUpperCase()+"_"+role+"_2026";}
function newCode(){var a="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",s="";for(var i=0;i<6;i++)s+=a[Math.floor(Math.random()*a.length)];return s;}

/* ---- both profiles belong to the shared space; each phone just remembers the
       space code + the two names, and every PIN lives with its account in the
       cloud, so either person can open their real account on either phone ---- */
var DKEY="alongside.device.v1";
function loadDev(){
  try{
    var d=JSON.parse(localStorage.getItem(DKEY));
    if(d&&d.code){
      d.names=d.names||{};
      if(d.roles){ /* migrate from the per-device-pass format */
        if(d.roles.a&&d.roles.a.name)d.names.a=d.names.a||d.roles.a.name;
        if(d.roles.b&&d.roles.b.name)d.names.b=d.names.b||d.roles.b.name;
        delete d.roles; localStorage.setItem(DKEY,JSON.stringify(d));
      }
      return d;
    }
  }catch(e){}
  try{
    var old=JSON.parse(localStorage.getItem("alongside.acct.v1"));
    if(old&&old.code){
      var d2={code:old.code,names:{}}; d2.names[old.role||"a"]=old.name||"You";
      try{localStorage.setItem("alongside.priv."+old.code+"."+(old.role||"a"),JSON.stringify({mateNumber:old.mateNumber||"",resets:old.resets||[]}));}catch(e){}
      localStorage.setItem(DKEY,JSON.stringify(d2)); return d2;
    }
  }catch(e){}
  return null;
}
var dev=loadDev();   /* {code, names:{a,b}} */
var curRole=null;    /* which profile is signed in this session */
function saveDev(){ try{ if(dev)localStorage.setItem(DKEY,JSON.stringify(dev)); }catch(e){} }
function roleName(role){ return (dev&&dev.names&&dev.names[role])||""; }
function otherRole(role){ return role==="a"?"b":"a"; }
function knownRoles(){ var out=[]; ["a","b"].forEach(function(r){ if(roleName(r))out.push(r); }); return out; }

/* ---- each person's phone-only bits (reset reflections, mate number) ---- */
function privKey(role){ return "alongside.priv."+(dev?dev.code:"x")+"."+role; }
function loadPriv(role){ try{return JSON.parse(localStorage.getItem(privKey(role)))||{};}catch(e){return {};} }
function savePriv(){ try{ if(curRole&&state)localStorage.setItem(privKey(curRole),JSON.stringify({mateNumber:state.mateNumber,resets:state.resets}));}catch(e){} }

function save(){ saveDev(); savePriv(); }

var SEED={
  passcode:null,
  meName:"James", themName:"TJ",
  meClean:null, themClean:null,
  studies:[
    {id:"s1",passage:"Psalm 51",title:"A clean heart",
     scripture:"Create in me a clean heart, O God. Renew a loyal spirit within me. Do not banish me from your presence, and don't take your Holy Spirit from me.",
     ref:"Psalm 51:10-11 (NLT)",
     notes:"David fell hard — and still ran toward God, not away from Him. That's the move. Shame says hide; grace says come home.",
     date:Date.now()-1000*60*60*24*2, example:true},
    {id:"s2",passage:"1 Corinthians 10",title:"There's always a way out",
     scripture:"The temptations in your life are no different from what others experience. And God is faithful. He will not allow the temptation to be more than you can stand. When you are tempted, he will show you a way out so that you can endure.",
     ref:"1 Corinthians 10:13 (NLT)",
     notes:"Two promises here: it's never too big to bear, and there's always an exit. When it hits, my job is to look for the door He's already made.",
     date:Date.now()-1000*60*60*24*6, example:true}
  ],
  notes:[
    {id:"n1",title:"Where I keep slipping",
     body:"Late nights when I'm tired and alone are the hardest. Writing it down so I stop pretending there's no pattern.\n\nPlan: phone out of the bedroom after 10pm.",
     shared:false,date:Date.now()-1000*60*60*24*1, example:true},
    {id:"n2",title:"Grateful today",
     body:"Feeling lighter after Sunday. Grateful for a mate who knows the real stuff and still shows up. Please pray I'd stay honest and not drift back into hiding.",
     shared:true,date:Date.now()-1000*60*60*8, example:true}
  ],
  messages:[
    {id:"m1",from:"them",text:"James — I built this for you, mate. You trusted me with something hard, and I want to walk it with you, not watch from the sidelines. Here's how it works 👇",time:Date.now()-1000*60*60*3},
    {id:"m2",from:"them",text:"• The counter on your home screen tracks how long you've been standing strong. Set your start date, and if you slip just press reset — no shame, that's the whole point. You'll see mine too, so we're in it together.\n• Bible studies we can work through side by side.\n• Notes are yours — keep one private, just you and God, or mark it shared when you want me to see it and pray.\n• This chat is here for a word whenever you need one.\n• And the big one: the Help button in the middle. The moment you feel it rising, press it. Worship plays, Scripture steadies you, and one tap tells me to pray for you right then.",time:Date.now()-1000*60*60*3+1000},
    {id:"m3",from:"them",text:"You're not alone in this. One day at a time. 🙏",time:Date.now()-1000*60*60*3+2000}
  ],
  temptations:[
    {id:"t1",what:"Scrolling on my phone late at night when I can't sleep",
     prayer:"Father, when I reach for my phone in the dark, remind me I'm already held by You. Still my restless heart and let me reach for You instead of the screen. In Jesus' name, amen.",
     plan:"Charger lives in the kitchen now. Phone goes on it by 10:30pm. If I'm still awake, I read a Psalm instead of picking it up.",
     date:Date.now()-1000*60*60*24*1, example:true}
  ]
};

var state=null;
function blankState(){
  var pv=curRole?loadPriv(curRole):{};
  return {meName:roleName(curRole)||"You",themName:"Your mate",meClean:null,themClean:null,
    passcode:null,mateNumber:pv.mateNumber||"",
    studies:[],notes:[],messages:[],suggestions:[],temptations:[],resets:pv.resets||[]};
}

/* ---- map Supabase rows -> the shapes the UI already expects ---- */
function mapMsg(r){return {id:r.id,from:(r.kind==="pray"?"pray":(r.sender===myUid?"me":"them")),kind:r.kind,text:r.body||"",time:+new Date(r.created_at)};}
function mapStudy(r){return {id:r.id,title:r.title,passage:r.passage,scripture:r.scripture,ref:r.ref,notes:r.notes,date:+new Date(r.created_at),author:r.author};}
function mapNote(r){return {id:r.id,title:r.title,body:r.body,shared:!!r.shared,date:+new Date(r.created_at),mine:r.author===myUid};}
function mapSug(r){return {id:r.id,text:r.body,date:+new Date(r.created_at),author:r.author};}
function mapTemp(r){return {id:r.id,what:r.what,prayer:r.prayer,plan:r.plan,date:+new Date(r.created_at)};}

/* ---- loaders (pull the live truth from the shared space) ---- */
function loadProfiles(){return sb.from("profiles").select("id,name,pair_id,role").then(function(res){
  dev=dev||{names:{}}; dev.names=dev.names||{};
  (res.data||[]).forEach(function(p){
    if(p.id===myUid){ if(p.name){state.meName=p.name; dev.names[myRole]=p.name;} }
    else if(p.pair_id&&p.pair_id===myPairId){ state.themName=p.name||"Your mate"; var orr=p.role||otherRole(myRole); dev.names[orr]=p.name||dev.names[orr]; }
  });
  saveDev();
});}
function loadMessages(){return sb.from("messages").select("*").order("created_at").then(function(res){state.messages=(res.data||[]).map(mapMsg);});}
function loadStudies(){return sb.from("studies").select("*").order("created_at",{ascending:false}).then(function(res){state.studies=(res.data||[]).map(mapStudy);});}
function loadNotes(){return sb.from("notes").select("*").order("created_at",{ascending:false}).then(function(res){state.notes=(res.data||[]).map(mapNote);});}
function loadSuggestions(){return sb.from("suggestions").select("*").order("created_at",{ascending:false}).then(function(res){state.suggestions=(res.data||[]).map(mapSug);});}
function loadTemptations(){return sb.from("temptations").select("*").order("created_at",{ascending:false}).then(function(res){state.temptations=(res.data||[]).map(mapTemp);});}
function loadCounter(){return sb.from("counters").select("clean_since").eq("user_id",myUid).maybeSingle().then(function(res){state.meClean=(res.data&&res.data.clean_since)?+new Date(res.data.clean_since):null;});}
function loadAll(){
  state=blankState();
  return Promise.all([loadProfiles(),loadMessages(),loadStudies(),loadNotes(),loadSuggestions(),loadTemptations(),loadCounter()]).catch(function(){});
}

/* ---- cloud writes ---- */
var Cloud={
  addMessage:function(text,kind){return sb.from("messages").insert({pair_id:myPairId,sender:myUid,kind:kind||"text",body:text});},
  addStudy:function(o){return sb.from("studies").insert({pair_id:myPairId,author:myUid,title:o.title,passage:o.passage,scripture:o.scripture,ref:o.ref,notes:o.notes});},
  updStudy:function(id,o){return sb.from("studies").update({title:o.title,passage:o.passage,scripture:o.scripture,ref:o.ref,notes:o.notes}).eq("id",id);},
  delStudy:function(id){return sb.from("studies").delete().eq("id",id);},
  addNote:function(o){return sb.from("notes").insert({pair_id:myPairId,author:myUid,title:o.title,body:o.body,shared:!!o.shared});},
  updNote:function(id,o){return sb.from("notes").update({title:o.title,body:o.body,shared:!!o.shared}).eq("id",id);},
  delNote:function(id){return sb.from("notes").delete().eq("id",id);},
  addSuggestion:function(text){return sb.from("suggestions").insert({pair_id:myPairId,author:myUid,body:text});},
  addTemptation:function(o){return sb.from("temptations").insert({pair_id:myPairId,author:myUid,what:o.what,prayer:o.prayer,plan:o.plan});},
  updTemptation:function(id,o){return sb.from("temptations").update({what:o.what,prayer:o.prayer,plan:o.plan}).eq("id",id);},
  delTemptation:function(id){return sb.from("temptations").delete().eq("id",id);},
  setCounter:function(ts){return sb.from("counters").upsert({user_id:myUid,clean_since:ts?new Date(ts).toISOString():null,updated_at:new Date().toISOString()});}
};
function setMyCounter(ts){state.meClean=ts;renderHome();Cloud.setCounter(ts).catch(function(){});}

/* ---- realtime: changes on either phone refresh the other live ---- */
var rtChannel=null;
function startRealtime(){
  try{if(rtChannel)sb.removeChannel(rtChannel);}catch(e){}
  rtChannel=sb.channel("pair-"+myPairId)
    .on("postgres_changes",{event:"*",schema:"public",table:"messages"},function(){loadMessages().then(function(){if(!el("screen-messages").hidden)renderMessages();});})
    .on("postgres_changes",{event:"*",schema:"public",table:"studies"},function(){loadStudies().then(renderStudies);})
    .on("postgres_changes",{event:"*",schema:"public",table:"notes"},function(){loadNotes().then(renderNotes);})
    .on("postgres_changes",{event:"*",schema:"public",table:"suggestions"},function(){loadSuggestions();})
    .on("postgres_changes",{event:"*",schema:"public",table:"counters"},function(){loadCounter().then(renderHome);})
    .on("postgres_changes",{event:"*",schema:"public",table:"profiles"},function(){loadProfiles().then(renderHome);})
    .subscribe();
}

/* ---------------- scripture ---------------- */
var VERSES=[
  {t:"The temptations in your life are no different from what others experience. And God is faithful. He will not allow the temptation to be more than you can stand. When you are tempted, he will show you a way out so that you can endure.",r:"1 Corinthians 10:13",now:true},
  {t:"So humble yourselves before God. Resist the devil, and he will flee from you.",r:"James 4:7",now:true},
  {t:"God is our refuge and strength, always ready to help in times of trouble.",r:"Psalm 46:1",now:true},
  {t:"The Lord is close to the brokenhearted; he rescues those whose spirits are crushed.",r:"Psalm 34:18",now:true},
  {t:"Run from anything that stimulates youthful lusts. Instead, pursue righteous living, faithfulness, love, and peace. Enjoy the companionship of those who call on the Lord with pure hearts.",r:"2 Timothy 2:22",now:true},
  {t:"For I can do everything through Christ, who gives me strength.",r:"Philippians 4:13",now:true},
  {t:"This means that anyone who belongs to Christ has become a new person. The old life is gone; a new life has begun!",r:"2 Corinthians 5:17",now:true},
  {t:"So I say, let the Holy Spirit guide your lives. Then you won't be doing what your sinful nature craves.",r:"Galatians 5:16",now:true},
  {t:"Don't you realize that your body is the temple of the Holy Spirit, who lives in you and was given to you by God? You do not belong to yourself.",r:"1 Corinthians 6:19",now:true},
  {t:"But if we confess our sins to him, he is faithful and just to forgive us our sins and to cleanse us from all wickedness.",r:"1 John 1:9",now:true},
  {t:"This High Priest of ours understands our weaknesses, for he faced all of the same testings we do, yet he did not sin. So let us come boldly to the throne of our gracious God. There we will receive his mercy, and we will find grace to help us when we need it most.",r:"Hebrews 4:15-16",now:true},
  {t:"Create in me a clean heart, O God. Renew a loyal spirit within me.",r:"Psalm 51:10",now:true},
  {t:"So now there is no condemnation for those who belong to Christ Jesus.",r:"Romans 8:1",now:true},
  {t:"Then Jesus said, \"Come to me, all of you who are weary and carry heavy burdens, and I will give you rest.\"",r:"Matthew 11:28",now:true},
  {t:"How can a young person stay pure? By obeying your word.",r:"Psalm 119:9"},
  {t:"Don't copy the behavior and customs of this world, but let God transform you into a new person by changing the way you think. Then you will learn to know God's will for you, which is good and pleasing and perfect.",r:"Romans 12:2"},
  {t:"The faithful love of the Lord never ends! His mercies never cease. Great is his faithfulness; his mercies begin afresh each morning.",r:"Lamentations 3:22-23"},
  {t:"But those who trust in the Lord will find new strength. They will soar high on wings like eagles. They will run and not grow weary. They will walk and not faint.",r:"Isaiah 40:31"},
  {t:"So let's not get tired of doing what is good. At just the right time we will reap a harvest of blessing if we don't give up.",r:"Galatians 6:9"},
  {t:"And I am certain that God, who began the good work within you, will continue his work until it is finally finished on the day when Christ Jesus returns.",r:"Philippians 1:6"},
  {t:"Give all your worries and cares to God, for he cares about you.",r:"1 Peter 5:7"},
  {t:"The godly may trip seven times, but they get up again, but one disaster is enough to overthrow the wicked.",r:"Proverbs 24:16"}
];
var HELP_VERSES=VERSES.filter(function(v){return v.now;});
var TRACKS=[
  {file:"track4.mp3",title:"God I'm Just Grateful"},
  {file:"track1.mp3",title:"Track 2"},
  {file:"track2.mp3",title:"Track 3"},
  {file:"track3.mp3",title:"Track 4"},
  {file:"track5.mp3",title:"Track 5"}
];
function verseOfDay(){var d=Math.floor(Date.now()/86400000);return VERSES[d%VERSES.length];}

/* ---------------- helpers ---------------- */
function $(s){return document.querySelector(s);}
function el(id){return document.getElementById(id);}
function esc(s){return(s||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function daysSince(ts){return Math.max(0,Math.floor((Date.now()-ts)/86400000));}
function hoursSince(ts){return Math.max(0,Math.floor((Date.now()-ts)/3600000));}
function fmtTime(ts){var d=new Date(ts),now=new Date();
  var sameDay=d.toDateString()===now.toDateString();
  var opt=sameDay?{hour:"numeric",minute:"2-digit"}:{month:"short",day:"numeric"};
  try{return d.toLocaleString([],opt);}catch(e){return "";}}
function uid(){return "x"+Math.random().toString(36).slice(2,9);}

/* ---------------- passcode ---------------- */
var PIN_LEN=6, MASTER_WORD="monkey";
var entered="", lockMode="pick", firstEntry="";
function buildKeypad(){
  var kp=el("keypad");kp.innerHTML="";
  var keys=["1","2","3","4","5","6","7","8","9","skip","0","del"];
  keys.forEach(function(k){
    var b=document.createElement("button");
    if(k==="del"){b.className="key fn";b.textContent="Delete";b.onclick=delDigit;}
    else if(k==="skip"){b.className="key blank";}
    else{b.className="key";b.textContent=k;b.onclick=function(){pushDigit(k);};}
    kp.appendChild(b);
  });
}
function renderDots(){
  var d=el("dots");d.innerHTML="";
  for(var i=0;i<PIN_LEN;i++){var s=document.createElement("span");
    s.className="d"+(i<entered.length?" on":"");d.appendChild(s);}
}
function inPinMode(){return lockMode==="enter"||lockMode==="set"||lockMode==="confirm";}
function pushDigit(n){ if(!inPinMode())return; if(entered.length>=PIN_LEN)return; entered+=n; renderDots(); if(entered.length===PIN_LEN)setTimeout(submitCode,180);}
function delDigit(){entered=entered.slice(0,-1);renderDots();}
function shakeDots(){var d=el("dots");d.classList.add("err");setTimeout(function(){d.classList.remove("err");},450);}
function fail(msg){shakeDots();entered="";renderDots();el("lockHint").textContent=msg;}

/* --- screen toggles within the lock --- */
var setupName="", setupMode="";
function hideLockPanels(){
  el("setup").hidden=true; el("dots").hidden=true; el("keypad").hidden=true;
  el("recoveryBox").hidden=true; el("pickBack").hidden=true; el("secretSpot").hidden=true;
}
function showKeypadScreen(){
  hideLockPanels();
  el("dots").hidden=false; el("keypad").hidden=false; el("secretSpot").hidden=false;
  renderDots();
}
function setBusy(title,hint){ hideLockPanels(); el("lockTitle").textContent=title; el("lockHint").textContent=hint||""; }

/* ---------- setup screens ---------- */
function showSetupChoose(){
  lockMode="choose"; hideLockPanels();
  el("lockTitle").textContent="Welcome to Alongside";
  el("lockHint").textContent="You two walk this together. Set up your shared space.";
  var s=el("setup"); s.hidden=false;
  s.innerHTML=
    '<button class="su-opt" id="su_create"><b>Create our space</b><span>Brand new — start it and share a code</span></button>'+
    '<button class="su-opt" id="su_join"><b>Join a space</b><span>Your mate made one? Enter their code</span></button>'+
    '<button class="su-opt" id="su_reconnect"><b>Reconnect</b><span>Used it before, or new phone? Enter your code</span></button>';
  el("su_create").onclick=function(){setupMode="create";showSetupName();};
  el("su_join").onclick=function(){setupMode="join";showSetupName();};
  el("su_reconnect").onclick=function(){showSetupReconnect();};
}
function showSetupReconnect(){
  lockMode="reconnect"; hideLockPanels();
  el("lockTitle").textContent="Reconnect to your space";
  el("lockHint").textContent="Enter your space code — both profiles come straight back.";
  var s=el("setup"); s.hidden=false;
  s.innerHTML=
    '<div><label>Space code</label><input id="su_rcode" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="e.g. 7K4PQ2" maxlength="6" style="text-transform:uppercase;letter-spacing:4px;font-family:var(--ff-display)"></div>'+
    '<button class="btn btn-primary btn-full" id="su_rgo">Reconnect</button>'+
    '<button class="su-back" id="su_back">‹ Back</button>';
  el("su_back").onclick=showSetupChoose;
  var go=function(){
    var c=el("su_rcode").value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(c.length<4){el("su_rcode").focus();return;}
    doReconnect(c);
  };
  el("su_rgo").onclick=go;
  el("su_rcode").addEventListener("keydown",function(e){if(e.key==="Enter")go();});
  setTimeout(function(){try{el("su_rcode").focus();}catch(e){}},80);
}
function doReconnect(code){
  setBusy("Reconnecting…","One moment.");
  dev={code:code,names:{}};
  var signedRole=null;
  sb.auth.signInWithPassword({email:credEmail(code,"a"),password:credPwd(code,"a")}).then(function(res){
    if(!res.error&&res.data&&res.data.user){ signedRole="a"; return res; }
    return sb.auth.signInWithPassword({email:credEmail(code,"b"),password:credPwd(code,"b")}).then(function(r2){ if(!r2.error&&r2.data&&r2.data.user)signedRole="b"; return r2; });
  }).then(function(res){
    if(res.error||!res.data||!res.data.user)throw new Error("Couldn't find that space — double-check the code.");
    myUid=res.data.user.id; myRole=signedRole;
    return sb.from("profiles").select("id,name,pair_id,role");
  }).then(function(r){
    var rows=r.data||[]; if(!rows.length)throw new Error("Couldn't find that space — double-check the code.");
    var mine=rows.filter(function(x){return x.id===myUid;})[0]; myPairId=mine&&mine.pair_id;
    dev.names={};
    rows.forEach(function(p){
      if(myPairId&&p.pair_id!==myPairId)return;
      var role=p.role||(p.id===myUid?signedRole:otherRole(signedRole));
      dev.names[role]=p.name||dev.names[role];
    });
    if(!dev.names.a&&!dev.names.b)throw new Error("Couldn't read your profiles — try again.");
    saveDev();
    return sb.auth.signOut().catch(function(){});
  }).then(function(){ showPicker(); })
    .catch(function(e){ setupError(e,"reconnect"); });
}
function showSetupName(){
  lockMode="name"; hideLockPanels();
  el("lockTitle").textContent="What's your first name?";
  el("lockHint").textContent="Your mate will see this.";
  var s=el("setup"); s.hidden=false;
  s.innerHTML=
    '<div><label>Your name</label><input id="su_name" autocomplete="given-name" placeholder="e.g. James" value="'+esc(setupName)+'"></div>'+
    '<button class="btn btn-primary btn-full" id="su_next">Continue</button>'+
    '<button class="su-back" id="su_back">‹ Back</button>';
  el("su_back").onclick=showSetupChoose;
  var go1=function(){
    var v=el("su_name").value.trim(); if(!v){el("su_name").focus();return;}
    setupName=v;
    if(setupMode==="create")doCreateSpace();
    else showSetupJoinCode();
  };
  el("su_next").onclick=go1;
  el("su_back").onclick=showSetupChoose;
  el("su_name").addEventListener("keydown",function(e){if(e.key==="Enter")go1();});
  setTimeout(function(){try{el("su_name").focus();}catch(e){}},80);
}
function showSetupJoinCode(){
  lockMode="joincode"; hideLockPanels();
  el("lockTitle").textContent="Enter the space code";
  el("lockHint").textContent="The 6 characters your mate shared with you.";
  var s=el("setup"); s.hidden=false;
  s.innerHTML=
    '<div><label>Space code</label><input id="su_code" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="e.g. 7K4PQ2" maxlength="6" style="text-transform:uppercase;letter-spacing:4px;font-family:var(--ff-display)"></div>'+
    '<button class="btn btn-primary btn-full" id="su_join2">Join</button>'+
    '<button class="su-back" id="su_back">‹ Back</button>';
  el("su_back").onclick=showSetupName;
  var go2=function(){
    var c=el("su_code").value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(c.length<4){el("su_code").focus();return;}
    doJoinSpace(c);
  };
  el("su_join2").onclick=go2;
  el("su_code").addEventListener("keydown",function(e){if(e.key==="Enter")go2();});
  setTimeout(function(){try{el("su_code").focus();}catch(e){}},80);
}
function showShareCode(code){
  lockMode="sharecode"; hideLockPanels();
  el("lockTitle").textContent="Your space is ready";
  el("lockHint").textContent="Share this code with your mate — their phone uses it to join.";
  var s=el("setup"); s.hidden=false;
  s.innerHTML=
    '<div class="code-chip">'+esc(code)+'</div>'+
    '<p class="su-note">On their phone: open Alongside, tap <b>Join a space</b>, enter this code. You can carry on now — set your passcode next.</p>'+
    '<button class="btn btn-primary btn-full" id="su_setpin">Set my passcode</button>';
  el("su_setpin").onclick=function(){beginSetPin(curRole||"a");};
}

/* ---------- auth ---------- */
function ensureSignedUp(code,role,name){
  var email=credEmail(code,role), pwd=credPwd(code,role);
  return sb.auth.signUp({email:email,password:pwd,options:{data:{name:name}}}).then(function(res){
    if(res.error){ return sb.auth.signInWithPassword({email:email,password:pwd}); }
    return res;
  });
}
function afterAuth(){
  return sb.from("profiles").select("pair_id,name").eq("id",myUid).maybeSingle().then(function(res){
    myPairId=res.data&&res.data.pair_id; return !!myPairId;
  }).catch(function(){return false;});
}
/* sign in as a role and bypass the PIN gate (used by the Monkey master word) */
function signInRole(role){
  if(!dev||!dev.code)return Promise.resolve(false);
  return sb.auth.signInWithPassword({email:credEmail(dev.code,role),password:credPwd(dev.code,role)})
    .then(function(res){ if(res.error||!res.data||!res.data.user)return false; myUid=res.data.user.id; myRole=role; curRole=role; return afterAuth(); })
    .catch(function(){return false;});
}
function registerRole(role){
  dev.names=dev.names||{}; dev.names[role]=setupName; curRole=role; myRole=role;
  return ensureSignedUp(dev.code,role,setupName).then(function(res){
    if(res.error)throw res.error;
    myUid=(res.data.user||(res.data.session&&res.data.session.user)).id; myRole=role;
    return sb.rpc("enter_space",{space_code:dev.code,my_role:role});
  }).then(function(r){ if(r&&r.error)throw r.error; return sb.from("profiles").update({name:setupName}).eq("id",myUid); })
    .then(function(){ return afterAuth(); });
}
function doCreateSpace(){
  setBusy("Creating your space…","One moment.");
  dev={code:newCode(),names:{}};
  registerRole("a").then(function(){ return seedSpace(); })
    .then(function(){ saveDev(); showShareCode(dev.code); })
    .catch(function(e){ setupError(e,"create"); });
}
function doJoinSpace(code){
  setBusy("Joining the space…","One moment.");
  dev=dev||{names:{}}; dev.code=code; dev.names=dev.names||{};
  registerRole("b").then(function(ok){ if(!ok)throw new Error("Couldn't find that space — double-check the code."); saveDev(); beginSetPin("b"); })
    .catch(function(e){ setupError(e,"join"); });
}
function seedSpace(){
  return sb.from("messages").insert(SEED.messages.map(function(m){return {pair_id:myPairId,sender:myUid,kind:"text",body:m.text};}))
    .then(function(){return sb.from("studies").insert(SEED.studies.map(function(s){return {pair_id:myPairId,author:myUid,title:s.title,passage:s.passage,scripture:s.scripture,ref:s.ref,notes:s.notes};}));})
    .catch(function(){});
}
function setupError(e,which){
  var msg=(e&&e.message)?e.message:"Something went wrong";
  el("lockTitle").textContent="Hmm — let's try again";
  el("lockHint").textContent="";
  var s=el("setup"); s.hidden=false;
  s.innerHTML='<p class="su-note">'+esc(msg)+'</p><button class="btn btn-primary btn-full" id="su_retry">Try again</button>';
  el("su_retry").onclick=function(){ if(which==="join")showSetupJoinCode(); else if(which==="reconnect")showSetupReconnect(); else showSetupChoose(); };
}

/* ---------- who-are-you picker (both profiles, on either phone) ---------- */
function avatar(name){ return (name&&name.trim()?name.trim()[0]:"?").toUpperCase(); }
function showPicker(){
  lockMode="pick"; curRole=null; myUid=null; myPairId=null; changingPin=false; hideLockPanels();
  el("lockTitle").textContent="Who's here?";
  el("lockHint").textContent="Tap your profile, then enter your passcode.";
  var s=el("setup"); s.hidden=false;
  var same=roleName("a")&&roleName("b")&&roleName("a").trim().toLowerCase()===roleName("b").trim().toLowerCase();
  var html='<div class="profiles">';
  ["a","b"].forEach(function(role){
    var nm=roleName(role); if(!nm)return;
    html+='<button class="prof '+role+'" data-role="'+role+'"><span class="pa">'+esc(avatar(nm))+'</span><span class="pn">'+esc(nm)+'</span>'+
      (same?'<span class="ps">'+(role==="a"?"Created the space":"Joined with the code")+'</span>':'')+'</button>';
  });
  html+='</div>';
  s.innerHTML=html;
  document.querySelectorAll(".prof").forEach(function(b){ b.onclick=function(){ beginEnterPin(b.dataset.role); }; });
}

/* ---------- passcode ---------- */
function beginSetPin(role){
  curRole=role; lockMode="set"; entered=""; firstEntry="";
  el("lockTitle").textContent="Set "+(roleName(role)?roleName(role)+"’s":"a")+" passcode";
  el("lockHint").textContent="Pick "+PIN_LEN+" digits. You'll use these on any phone.";
  showKeypadScreen(); el("pickBack").hidden=!changingPin; el("pickBack").textContent="Cancel";
}
function beginEnterPin(role){
  curRole=role; lockMode="enter"; entered=""; firstEntry="";
  el("lockTitle").textContent=(roleName(role)?roleName(role):"Welcome")+"’s passcode";
  el("lockHint").textContent="Enter your passcode";
  showKeypadScreen(); el("pickBack").hidden=false; el("pickBack").textContent="Not you? Go back";
}
function failPin(role,msg){
  curRole=role; lockMode="enter"; entered=""; firstEntry="";
  el("lockTitle").textContent=(roleName(role)?roleName(role):"Welcome")+"’s passcode";
  el("lockHint").textContent=msg;
  showKeypadScreen(); shakeDots();
}
function submitCode(){
  if(lockMode==="enter"){
    verifyAndUnlock(curRole, entered);
  } else if(lockMode==="set"){
    firstEntry=entered;entered="";renderDots();lockMode="confirm";
    el("lockTitle").textContent="Confirm it";el("lockHint").textContent="Enter the same "+PIN_LEN+" digits again";
  } else if(lockMode==="confirm"){
    if(entered===firstEntry){ storePin(curRole, firstEntry); }
    else {
      entered="";firstEntry="";renderDots();lockMode="set";shakeDots();
      el("lockTitle").textContent="Set a passcode";el("lockHint").textContent="Those didn't match. Pick "+PIN_LEN+" digits.";
    }
  }
}
/* the PIN lives with the account in the cloud, so it works on any phone */
function storePin(role,pin){
  setBusy("Saving…","");
  var wasChanging=changingPin; changingPin=false;
  sb.auth.updateUser({data:{pin:pin}}).then(function(){ saveDev();
    if(wasChanging){ el("lock").hidden=true; el("app").hidden=false; toast("Passcode updated"); } else unlockLoaded();
  }).catch(function(){ if(wasChanging){ el("lock").hidden=true; el("app").hidden=false; toast("Couldn't save. Try again"); } else unlockLoaded(); });
}
var changingPin=false;
el("pickBack").onclick=function(){
  if(changingPin){ changingPin=false; el("lock").hidden=true; el("app").hidden=false; return; }
  showPicker();
};
function verifyAndUnlock(role,pin){
  setBusy("Checking…","");
  sb.auth.signInWithPassword({email:credEmail(dev.code,role),password:credPwd(dev.code,role)}).then(function(res){
    if(res.error||!res.data||!res.data.user){ failPin(role,"Couldn't connect — check your internet and try again"); return; }
    var u=res.data.user; var stored=(u.user_metadata&&u.user_metadata.pin)||null;
    myUid=u.id; myRole=role; curRole=role;
    if(stored && pin!==stored){ failPin(role,"That's not it — try again"); return; }
    afterAuth().then(function(){ if(!stored){ beginSetPin(role); } else { unlockLoaded(); } });
  }).catch(function(){ failPin(role,"Couldn't connect — check your internet and try again"); });
}
function unlockLoaded(){
  setBusy("Alongside","Getting everything ready…");
  var show=function(){ el("lock").hidden=true; el("app").hidden=false; renderAll(); go("home"); startRealtime(); };
  loadAll().then(show).catch(show);
}
function onSecret(){
  if(!dev||!dev.code)return;
  if(lockMode==="master"){ showPicker(); return; }
  lockMode="master"; hideLockPanels(); el("secretSpot").hidden=false;
  el("recoveryBox").hidden=false;
  el("lockTitle").textContent=""; el("lockHint").textContent="Enter word";
  el("recoveryInput").value=""; el("recoverySubmit").textContent="Go";
  setTimeout(function(){try{el("recoveryInput").focus();}catch(e){}},60);
}
function onRecoverySubmit(){
  var val=el("recoveryInput").value.trim().toLowerCase();
  if(lockMode==="master"){
    if(val===MASTER_WORD){ var role=curRole||knownRoles()[0]||"a"; setBusy("Alongside","Getting everything…"); signInRole(role).then(function(ok){ if(ok)unlockLoaded(); else el("lockHint").textContent="Couldn't connect — try again."; }); }
    else{el("recoveryInput").value="";el("lockHint").textContent="Enter word";}
  }
}
function initLock(){
  buildKeypad();
  setBusy("Alongside","Loading…");
  if(dev&&dev.code&&knownRoles().length){ showPicker(); return; }
  showSetupChoose();
}
function lockApp(){ closeHelp(); el("app").hidden=true; el("lock").hidden=false; if(clockTimer){clearInterval(clockTimer);clockTimer=null;} myUid=null;myPairId=null;curRole=null; if(dev&&dev.code&&knownRoles().length)showPicker(); else initLock(); }

document.addEventListener("keydown",function(e){
  if(!el("lock")||el("lock").hidden)return;
  if(el("keypad").hidden)return;
  if(/^[0-9]$/.test(e.key))pushDigit(e.key);
  else if(e.key==="Backspace")delDigit();
});

/* ---------------- navigation ---------------- */
var screens=["home","studies","notes","messages","temptations","resets","detail"];
var curScreen="home";
var BACK_LABELS={studies:"Study",notes:"Journal",temptations:"Temptations",resets:"Learned",home:"Home",messages:"Chat"};
function go(name){
  if(name==="help"){openHelp();return;}
  curScreen=name;
  screens.forEach(function(s){var n=el("screen-"+s);if(n)n.hidden=(s!==name);});
  var tabName=({temptations:"home",resets:"home",detail:lastList==="temptations"||lastList==="resets"?"home":lastList})[name]||name;
  document.querySelectorAll(".tab").forEach(function(t){ t.setAttribute("aria-current", t.dataset.tab===tabName?"true":"false"); });
  var sc=el("screen-"+name); if(sc&&name!=="messages") sc.scrollTop=0;
  if(name==="detail"){ var bl=el("backLabel"); if(bl) bl.textContent=BACK_LABELS[lastList]||"Back"; }
  if(name==="messages"){ renderMessages(); }
}
document.querySelectorAll(".tab").forEach(function(t){
  t.addEventListener("click",function(){ if(t.dataset.tab===curScreen){ var sc=el("screen-"+curScreen); if(sc) sc.scrollTo({top:0,behavior:"smooth"}); return; } go(t.dataset.tab);});
});

/* ---------------- iPhone shell: real height, keyboard, toasts ---------------- */
function fitViewport(){
  var h=window.visualViewport?window.visualViewport.height:window.innerHeight;
  document.documentElement.style.setProperty("--app-h",Math.round(h)+"px");
  if(window.scrollY) window.scrollTo(0,0);
}
fitViewport();
if(window.visualViewport){ visualViewport.addEventListener("resize",fitViewport); visualViewport.addEventListener("scroll",fitViewport); }
window.addEventListener("resize",fitViewport);
document.addEventListener("focusin",function(e){ if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName)&&!el("app").hidden) document.body.classList.add("kb"); });
document.addEventListener("focusout",function(){ setTimeout(function(){ var a=document.activeElement; if(!a||!/^(INPUT|TEXTAREA)$/.test(a.tagName)) document.body.classList.remove("kb"); fitViewport(); },60); });
var toastTimer=null;
function toast(msg){
  var t=el("toastEl"); if(!t){ t=document.createElement("div"); t.id="toastEl"; t.className="toast"; document.body.appendChild(t); }
  t.textContent=msg; t.hidden=false; t.style.animation="none"; void t.offsetWidth; t.style.animation="";
  clearTimeout(toastTimer); toastTimer=setTimeout(function(){ t.hidden=true; },2400);
}
function buzz(){ try{ if(navigator.vibrate) navigator.vibrate(12); }catch(e){} }

/* ---------------- render: home ---------------- */
var MILESTONES=[1,3,7,14,21,30,40,60,90,120,180,270,365,500,730,1000];
function nextMilestone(d){ for(var i=0;i<MILESTONES.length;i++){ if(MILESTONES[i]>d) return {prev:i?MILESTONES[i-1]:0,next:MILESTONES[i]}; } var y=Math.floor(d/365)+1; return {prev:(y-1)*365,next:y*365}; }
function mateName(){ return (state.themName&&state.themName!=="Your mate")?state.themName:(roleName(otherRole(curRole||"a"))||"Your mate"); }
function renderHome(){
  var h=new Date().getHours();
  var greet=h<5?"Still up":h<12?"Good morning":h<18?"Good afternoon":"Good evening";
  var nm=(state.meName&&state.meName!=="You")?state.meName:"friend";
  el("greetName").textContent=greet+", "+nm;
  try{ el("todayDate").textContent=new Date().toLocaleDateString([],{weekday:"long",day:"numeric",month:"long"}); }catch(e){}
  var me=el("meBtn"); me.textContent=avatar(nm); me.className="me-ava press"+(curRole==="b"?" b":"");
  var v=verseOfDay();
  el("verseText").textContent=v.t;
  el("verseRef").textContent=v.r+" · NLT";
  var mn=mateName();
  el("mateName").textContent=mn; var ma=el("mateAva"); ma.textContent=avatar(mn); ma.className="me-ava"+(curRole==="b"?"":" b");
  el("chatName").textContent=mn; var ca=el("chatAva"); ca.textContent=avatar(mn); ca.className="me-ava"+(curRole==="b"?"":" b");
  el("prayChip").lastChild.textContent="Pray for "+(mn==="Your mate"?"them":mn);
  el("meLabel").textContent="Your journey";
  var hero=el("hero");
  if(state.meClean==null){
    hero.classList.add("empty");
    el("meDays").textContent="0"; el("meUnit").textContent="days";
    el("meClock").hidden=true; el("meNext").hidden=true;
    el("meSub").textContent="Start your counter";
    el("meReset").textContent="Set start date";
    el("ringPrg").style.strokeDashoffset="339.3";
    if(clockTimer){clearInterval(clockTimer);clockTimer=null;}
  } else {
    hero.classList.remove("empty");
    el("meReset").textContent="Reset";
    startClock();
  }
}
var clockTimer=null;
function pad2(n){return (n<10?"0":"")+n;}
function tickClock(){
  if(state.meClean==null)return;
  var ms=Date.now()-state.meClean; if(ms<0)ms=0;
  var days=Math.floor(ms/86400000), rem=ms%86400000;
  var hh=Math.floor(rem/3600000), mm=Math.floor((rem%3600000)/60000), ss=Math.floor((rem%60000)/1000);
  el("meDays").textContent=days;
  el("meUnit").textContent=days===1?"day":"days";
  var clk=el("meClock"); clk.hidden=false;
  clk.textContent=hh+"h "+pad2(mm)+"m "+pad2(ss)+"s";
  var m=nextMilestone(days), frac=Math.min(1,((ms/86400000)-m.prev)/(m.next-m.prev));
  el("ringPrg").style.strokeDashoffset=(339.3*(1-Math.max(.02,frac))).toFixed(1);
  var nx=el("meNext"); nx.hidden=false; var left=m.next-days;
  nx.textContent=left===1?"Next: "+m.next+" days, tomorrow":"Next: "+m.next+" days, "+left+" to go";
  el("meSub").textContent=days===0?"A fresh start":days<7?"Standing strong":days<30?"Building momentum":"Walking in freedom";
}
function startClock(){
  if(clockTimer){clearInterval(clockTimer);clockTimer=null;}
  if(state.meClean==null)return;
  tickClock(); clockTimer=setInterval(tickClock,1000);
}

/* ---------------- render: studies ---------------- */
function renderStudies(){
  var list=el("studyList");list.innerHTML="";
  if(!state.studies.length){list.innerHTML=emptyState("No studies yet","Start one you can work through together.");return;}
  state.studies.slice().sort(function(a,b){return b.date-a.date;}).forEach(function(s){
    var b=document.createElement("button");b.className="item";
    b.innerHTML='<div class="passage">'+esc(s.title)+'</div>'+
      '<div class="meta"><span class="badge gold">'+esc(s.passage)+'</span>'+
      (s.example?'<span class="badge private">example</span>':'')+
      '<span class="xsmall faint">'+fmtTime(s.date)+'</span></div>'+
      '<div class="excerpt">'+esc(s.notes||s.scripture)+'</div>';
    b.onclick=function(){openStudy(s.id);};
    list.appendChild(b);
  });
}
function openStudy(id){
  var s=state.studies.find(function(x){return x.id===id;});if(!s)return;
  lastList="studies";
  el("detailContent").innerHTML=
    '<p class="eyebrow">'+esc(s.passage)+'</p>'+
    '<h1>'+esc(s.title)+'</h1>'+
    (s.scripture?'<div class="detail-passage">“'+esc(s.scripture)+'”<div class="eyebrow" style="margin-top:10px;font-style:normal">'+esc(s.ref||"")+'</div></div>':'')+
    '<h2>Our thoughts</h2>'+
    '<p class="note-body">'+esc(s.notes||"")+'</p>'+
    '<div class="actions">'+
      '<button class="btn btn-ghost btn-sm" id="dEdit">Edit</button>'+
      '<button class="btn btn-ghost btn-sm" id="dDel" style="color:var(--red)">Delete</button>'+
    '</div>';
  go("detail");
  el("dEdit").onclick=function(){studySheet(s);};
  el("dDel").onclick=function(){confirmDelete("study",s.id);};
}

/* ---------------- render: notes ---------------- */
function renderNotes(){
  var list=el("noteList");list.innerHTML="";
  if(!state.notes.length){list.innerHTML=emptyState("No notes yet","Write the honest stuff. Share what you want prayer for.");return;}
  state.notes.slice().sort(function(a,b){return b.date-a.date;}).forEach(function(n){
    var b=document.createElement("button");b.className="item";
    var badge = n.shared
      ? '<span class="badge shared"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 8a3 3 0 10-2.8-4M6 12a3 3 0 100 .1M18 16a3 3 0 10-2.8 4M8.6 13.5l6.8 4M15.2 6.5l-6.8 4"/></svg>Shared</span>'
      : '<span class="badge private"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>Private</span>';
    b.innerHTML='<div class="passage" style="font-size:15px">'+esc(n.title||"Untitled")+'</div>'+
      '<div class="meta">'+badge+'<span class="xsmall faint">'+fmtTime(n.date)+'</span></div>'+
      '<div class="excerpt">'+esc(n.body)+'</div>';
    b.onclick=function(){openNote(n.id);};
    list.appendChild(b);
  });
}
function openNote(id){
  var n=state.notes.find(function(x){return x.id===id;});if(!n)return;
  lastList="notes";
  var badge=n.shared?'<span class="badge shared">Shared with '+esc(state.themName)+'</span>':'<span class="badge private">Private — just you</span>';
  if(!n.mine)badge='<span class="badge shared">'+esc(state.themName)+' shared this with you</span>';
  el("detailContent").innerHTML=
    '<div class="meta" style="display:flex;gap:8px;align-items:center;margin-bottom:6px">'+badge+'<span class="xsmall faint">'+fmtTime(n.date)+'</span></div>'+
    '<h1 style="font-size:25px;margin:2px 0 16px">'+esc(n.title||"Untitled")+'</h1>'+
    '<p class="note-body">'+esc(n.body)+'</p>'+
    (n.mine?('<div class="actions">'+
      '<button class="btn btn-ghost btn-sm" id="dEdit">Edit</button>'+
      '<button class="btn btn-ghost btn-sm" id="dShare">'+(n.shared?'Make private':'Share with mate')+'</button>'+
      '<button class="btn btn-ghost btn-sm" id="dDel" style="color:var(--red)">Delete</button>'+
    '</div>'):'');
  go("detail");
  if(n.mine){
    el("dEdit").onclick=function(){noteSheet(n);};
    el("dShare").onclick=function(){ Cloud.updNote(n.id,{title:n.title,body:n.body,shared:!n.shared}).then(loadNotes).then(function(){renderNotes();openNote(id);}).catch(function(){}); };
    el("dDel").onclick=function(){confirmDelete("note",n.id);};
  }
}

/* ---------------- render: temptations (private) ---------------- */
function renderTemptations(){
  var lock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="width:15px;height:15px;flex:none"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
  el("tempPrivacy").innerHTML=lock+'<span>Private to you — '+esc(state.themName)+' can\u2019t see this.</span>';
  var list=el("tempList");list.innerHTML="";
  if(!state.temptations.length){list.innerHTML=emptyState("Nothing here yet","Name what pulls at you. Bringing it into the light is the first blow against it.");return;}
  state.temptations.slice().sort(function(a,b){return b.date-a.date;}).forEach(function(t){
    var b=document.createElement("button");b.className="item";
    b.innerHTML='<div class="passage" style="font-size:15px">'+esc(t.what)+'</div>'+
      '<div class="meta"><span class="badge private">'+lock+'Private</span>'+
      (t.example?'<span class="badge private">example</span>':'')+'</div>'+
      '<div class="excerpt">'+esc(t.plan||t.prayer||"")+'</div>';
    b.onclick=function(){openTemptation(t.id);};
    list.appendChild(b);
  });
}
function openTemptation(id){
  var t=state.temptations.find(function(x){return x.id===id;});if(!t)return;
  lastList="temptations";
  el("detailContent").innerHTML=
    '<p class="eyebrow">Private to you</p>'+
    '<h1 style="font-size:23px;margin:4px 0 18px">'+esc(t.what)+'</h1>'+
    (t.prayer?'<p class="eyebrow">A prayer against it</p><div class="detail-passage" style="margin-top:6px">'+esc(t.prayer)+'</div>':'')+
    (t.plan?'<p class="eyebrow" style="margin-top:20px">How I\u2019ll guard against it</p><p class="note-body" style="margin-top:6px">'+esc(t.plan)+'</p>':'')+
    '<div class="actions">'+
      '<button class="btn btn-ghost btn-sm" id="dEdit">Edit</button>'+
      '<button class="btn btn-ghost btn-sm" id="dDel" style="color:var(--red)">Delete</button>'+
    '</div>';
  go("detail");
  el("dEdit").onclick=function(){temptationSheet(t);};
  el("dDel").onclick=function(){confirmDeleteTemp(t.id);};
}
function temptationSheet(t){
  var ed=!!t; t=t||{};
  openSheet(
    '<h2>'+(ed?"Edit":"Name a temptation")+'</h2>'+
    '<p class="small muted">Honest, and just for you. Naming it is the first step to beating it.</p>'+
    '<div class="field"><label>What tempts you?</label><textarea id="f_what" placeholder="Be specific — when, where, what pulls at you">'+esc(t.what||"")+'</textarea></div>'+
    '<div class="field"><label>A prayer against it</label><textarea id="f_prayer" placeholder="Hand it to God in your own words">'+esc(t.prayer||"")+'</textarea></div>'+
    '<div class="field"><label>How you\u2019ll remove or guard against it</label><textarea id="f_plan" placeholder="A practical step that starves it — a boundary, a habit, who to call">'+esc(t.plan||"")+'</textarea></div>'+
    '<div class="row" style="margin-top:18px;gap:10px"><button class="btn btn-primary btn-full" id="f_save">'+(ed?"Save":"Add")+'</button><button class="btn btn-ghost" id="f_cancel">Cancel</button></div>'
  );
  el("f_cancel").onclick=closeSheet;
  el("f_save").onclick=function(){
    var what=el("f_what").value.trim();if(!what){el("f_what").focus();return;}
    var o={what:what,prayer:el("f_prayer").value.trim(),plan:el("f_plan").value.trim()};
    closeSheet();
    var p=ed?Cloud.updTemptation(t.id,o):Cloud.addTemptation(o);
    p.then(loadTemptations).then(function(){renderTemptations();if(ed)openTemptation(t.id);else go("temptations");}).catch(function(){});
    if(!ed)go("temptations");
  };
}
function confirmDeleteTemp(id){
  openSheet('<h2>Delete this?</h2><p class="small muted">This cannot be undone.</p>'+
    '<div class="stack"><button class="btn btn-danger btn-full" id="f_del">Delete</button><button class="btn btn-ghost btn-full" id="f_cancel">Keep it</button></div>');
  el("f_cancel").onclick=closeSheet;
  el("f_del").onclick=function(){closeSheet();Cloud.delTemptation(id).then(loadTemptations).then(function(){renderTemptations();go("temptations");}).catch(function(){});};
}

/* ---------------- render: reflections / resets (private) ---------------- */
function renderResets(){
  var lock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="width:15px;height:15px;flex:none"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
  el("resetsPrivacy").innerHTML=lock+'<span>Private to you — '+esc(state.themName)+' can\u2019t see this.</span>';
  var list=el("resetsList");list.innerHTML="";
  if(!state.resets.length){list.innerHTML=emptyState("Nothing here yet","When you start again, what you write is saved here — your pattern, and how you're growing.");return;}
  state.resets.slice().sort(function(a,b){return b.date-a.date;}).forEach(function(t){
    var b=document.createElement("button");b.className="item";
    b.innerHTML='<div class="passage" style="font-size:15px">'+esc(t.what||"A fresh start")+'</div>'+
      '<div class="meta"><span class="xsmall faint">'+fmtTime(t.date)+'</span></div>'+
      (t.improve?'<div class="excerpt">'+esc(t.improve)+'</div>':'');
    b.onclick=function(){openReset(t.id);};
    list.appendChild(b);
  });
}
function openReset(id){
  var t=state.resets.find(function(x){return x.id===id;});if(!t)return;
  lastList="resets";
  el("detailContent").innerHTML=
    '<p class="eyebrow">'+fmtTime(t.date)+' · private to you</p>'+
    (t.what?'<h1 style="font-size:22px;margin:4px 0 18px">'+esc(t.what)+'</h1>':'<h1 style="font-size:22px;margin:4px 0 18px">A fresh start</h1>')+
    (t.improve?'<p class="eyebrow">How I\u2019ll guard against it</p><p class="note-body" style="margin-top:6px">'+esc(t.improve)+'</p>':'')+
    (t.prayer?'<p class="eyebrow" style="margin-top:20px">My prayer</p><div class="detail-passage" style="margin-top:6px">'+esc(t.prayer)+'</div>':'')+
    '<div class="actions"><button class="btn btn-ghost btn-sm" id="dDel" style="color:var(--red)">Delete</button></div>';
  go("detail");
  el("dDel").onclick=function(){
    state.resets=state.resets.filter(function(x){return x.id!==id;});save();go("resets");renderResets();
  };
}

/* ---------------- render: messages ---------------- */
function renderMessages(){
  var t=el("thread"); if(!t)return; t.innerHTML=""; var lastDay="";
  state.messages.forEach(function(m){
    var dk=new Date(m.time).toDateString();
    if(dk!==lastDay){ lastDay=dk; var dl=document.createElement("div"); dl.className="dayline";
      var today=new Date().toDateString(), yd=new Date(Date.now()-86400000).toDateString();
      try{ dl.textContent=dk===today?"Today":dk===yd?"Yesterday":new Date(m.time).toLocaleDateString([],{weekday:"short",day:"numeric",month:"short"}); }catch(e){}
      t.appendChild(dl); }
    var d=document.createElement("div");
    if(m.from==="pray"){d.className="msg pray";d.textContent=m.text;}
    else{d.className="msg "+(m.from==="me"?"me":"them");
      var tm=""; try{tm=new Date(m.time).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});}catch(e){}
      d.innerHTML=esc(m.text)+'<div class="t">'+tm+'</div>';}
    t.appendChild(d);
  });
  if(!state.messages.length){ t.innerHTML='<div class="empty" style="margin:auto"><span class="ei">'+ICON_CHAT+'</span><b>Say hello</b>A kind word goes a long way.</div>'; }
  requestAnimationFrame(function(){ t.scrollTop=t.scrollHeight; });
}
var ICON_CHAT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8 8 0 01-11.5 7.2L4 20l1.3-5A8 8 0 1121 11.5z"/></svg>';
function sendMsg(text,from){
  text=(text||"").trim();if(!text&&from!=="pray")return;
  var kind=(from==="pray")?"pray":"text";
  if(state&&state.messages){ state.messages.push({id:uid(),from:kind==="pray"?"pray":"me",kind:kind,text:text,time:Date.now()}); if(curScreen==="messages")renderMessages(); }
  Cloud.addMessage(text,kind).then(loadMessages).then(function(){ if(curScreen==="messages")renderMessages(); }).catch(function(){ toast("Couldn't send. Check your connection"); });
}

/* ---------------- empty state ---------------- */
function emptyState(title,sub){
  return '<div class="empty card"><span class="ei"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span><b>'+title+'</b><span>'+sub+'</span></div>';
}

/* ---------------- sheets (add/edit) ---------------- */
function openSheet(html){
  var sh=el("sheet");
  sh.innerHTML='<div class="grab"></div>'+html;
  var save=sh.querySelector("#f_save"), cancel=sh.querySelector("#f_cancel"), h2=sh.querySelector(":scope > h2");
  if(save&&cancel&&h2){
    var head=document.createElement("div"); head.className="sheet-head";
    var row=save.parentNode;
    cancel.className="sh-l"; save.className="sh-r";
    var t=document.createElement("h2"); t.textContent=h2.textContent;
    head.appendChild(cancel); head.appendChild(t); head.appendChild(save);
    h2.remove(); sh.insertBefore(head,sh.children[1]);
    if(row&&row!==sh&&!row.children.length) row.remove();
  }
  el("scrim").hidden=false; sh.scrollTop=0;
}
function closeSheet(){ var a=document.activeElement; if(a&&a.blur)a.blur(); el("scrim").hidden=true; }
el("scrim").addEventListener("click",function(e){if(e.target===el("scrim"))closeSheet();});
(function(){ /* swipe the sheet down to dismiss */
  var sh=el("sheet"), y0=null, dy=0;
  sh.addEventListener("touchstart",function(e){ if(sh.scrollTop>0||/^(INPUT|TEXTAREA)$/.test(e.target.tagName)){y0=null;return;} y0=e.touches[0].clientY; dy=0; },{passive:true});
  sh.addEventListener("touchmove",function(e){ if(y0==null)return; dy=e.touches[0].clientY-y0; if(dy>0){ sh.style.transform="translateY("+dy+"px)"; sh.style.transition="none"; } },{passive:true});
  sh.addEventListener("touchend",function(){ if(y0==null)return; sh.style.transition="transform .22s ease"; if(dy>110){ sh.style.transform="translateY(100%)"; setTimeout(function(){closeSheet();sh.style.transform="";sh.style.transition="";},200);} else sh.style.transform=""; y0=null; });
})();

function studySheet(s){
  var ed=!!s; s=s||{};
  openSheet(
    '<h2>'+(ed?"Edit study":"New study")+'</h2>'+
    '<p class="small muted">Paste a passage and what it is stirring in you — straight from your Bible app is fine.</p>'+
    '<div class="field"><label>Title</label><input id="f_title" value="'+esc(s.title||"")+'" placeholder="e.g. A clean heart"></div>'+
    '<div class="field"><label>Passage</label><input id="f_passage" value="'+esc(s.passage||"")+'" placeholder="e.g. Psalm 51"></div>'+
    '<div class="field"><label>Scripture text (optional)</label><textarea id="f_scripture" placeholder="Paste the verse here">'+esc(s.scripture||"")+'</textarea></div>'+
    '<div class="field"><label>Reference</label><input id="f_ref" value="'+esc(s.ref||"")+'" placeholder="e.g. Psalm 51:10 (NLT)"></div>'+
    '<div class="field"><label>Your thoughts</label><textarea id="f_notes" placeholder="What is God saying to you here?">'+esc(s.notes||"")+'</textarea></div>'+
    '<div class="row" style="margin-top:18px;gap:10px"><button class="btn btn-primary btn-full" id="f_save">'+(ed?"Save":"Add study")+'</button><button class="btn btn-ghost" id="f_cancel">Cancel</button></div>'
  );
  el("f_cancel").onclick=closeSheet;
  el("f_save").onclick=function(){
    var title=el("f_title").value.trim();if(!title){el("f_title").focus();return;}
    var o={title:title,passage:el("f_passage").value.trim(),scripture:el("f_scripture").value.trim(),
      ref:el("f_ref").value.trim(),notes:el("f_notes").value.trim()};
    closeSheet();
    var p=ed?Cloud.updStudy(s.id,o):Cloud.addStudy(o);
    p.then(loadStudies).then(function(){renderStudies();go(ed?"detail":"studies");if(ed)openStudy(s.id);}).catch(function(){});
    if(!ed)go("studies");
  };
}

function noteSheet(n){
  var ed=!!n; n=n||{shared:false};
  var sh=n.shared;
  openSheet(
    '<h2>'+(ed?"Edit note":"New note")+'</h2>'+
    '<div class="field"><label>Title</label><input id="f_title" value="'+esc(n.title||"")+'" placeholder="Give it a name"></div>'+
    '<div class="field"><label>What is on your heart</label><textarea id="f_body" style="min-height:140px" placeholder="Be honest. This is a safe place.">'+esc(n.body||"")+'</textarea></div>'+
    '<div class="toggle-row">'+
      '<button class="toggle-opt" id="opt_private" aria-pressed="'+(!sh)+'"><div class="th"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>Private</div><div class="td">Only you can see this</div></button>'+
      '<button class="toggle-opt" id="opt_shared" aria-pressed="'+sh+'"><div class="th"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 8a3 3 0 10-2.8-4M6 12a3 3 0 100 .1M18 16a3 3 0 10-2.8 4M8.6 13.5l6.8 4M15.2 6.5l-6.8 4"/></svg>Shared</div><div class="td">Your mate can see & pray</div></button>'+
    '</div>'+
    '<div class="row" style="margin-top:18px;gap:10px"><button class="btn btn-primary btn-full" id="f_save">'+(ed?"Save":"Add note")+'</button><button class="btn btn-ghost" id="f_cancel">Cancel</button></div>'
  );
  var chosen=sh;
  function paint(){el("opt_private").setAttribute("aria-pressed",(!chosen).toString());
    el("opt_shared").setAttribute("aria-pressed",chosen.toString());}
  el("opt_private").onclick=function(){chosen=false;paint();};
  el("opt_shared").onclick=function(){chosen=true;paint();};
  el("f_cancel").onclick=closeSheet;
  el("f_save").onclick=function(){
    var title=el("f_title").value.trim(),body=el("f_body").value.trim();
    if(!title&&!body){el("f_title").focus();return;}
    var o={title:title,body:body,shared:chosen};
    closeSheet();
    var p=ed?Cloud.updNote(n.id,o):Cloud.addNote(o);
    p.then(loadNotes).then(function(){renderNotes();if(ed)openNote(n.id);else go("notes");}).catch(function(){});
    if(!ed)go("notes");
  };
}

function confirmDelete(kind,id){
  openSheet('<h2>Delete this '+kind+'?</h2><p class="small muted">This cannot be undone.</p>'+
    '<div class="stack"><button class="btn btn-danger btn-full" id="f_del">Delete</button><button class="btn btn-ghost btn-full" id="f_cancel">Keep it</button></div>');
  el("f_cancel").onclick=closeSheet;
  el("f_del").onclick=function(){
    closeSheet();
    if(kind==="study"){ Cloud.delStudy(id).then(loadStudies).then(function(){renderStudies();go("studies");}).catch(function(){}); }
    else { Cloud.delNote(id).then(loadNotes).then(function(){renderNotes();go("notes");}).catch(function(){}); }
  };
}

/* ---------------- reset / rename streaks ---------------- */
function setDateSheet(which){
  var cur=which==='me'?state.meClean:state.themClean;
  var d=cur?new Date(cur):new Date();
  var val=d.toISOString().slice(0,10), today=new Date().toISOString().slice(0,10);
  openSheet('<h2>Set start date</h2><p class="small muted">When did this clean stretch begin? Pick the day your counter should count from. You can change it any time.</p>'+
    '<div class="field"><label>Start date</label><input type="date" id="f_date" value="'+val+'" max="'+today+'"></div>'+
    '<div class="row" style="margin-top:18px;gap:10px"><button class="btn btn-primary btn-full" id="f_save">Save</button><button class="btn btn-ghost" id="f_cancel">Cancel</button></div>');
  el("f_cancel").onclick=closeSheet;
  el("f_save").onclick=function(){
    var v=el("f_date").value; if(!v)return;
    var ts=new Date(v+"T00:00:00").getTime();
    closeSheet();setMyCounter(ts);
  };
}
function resetSheet(){
  openSheet('<h2>Starting again</h2>'
    +'<p class="small muted">No shame here — getting back up is the whole point. “The godly may trip seven times, but they get up again.” (Proverbs 24:16, NLT) This note is just for you — it helps you spot the pattern and pray into it.</p>'
    +'<div class="field"><label>What led to it?</label><textarea id="f_what" placeholder="The moment, the trigger, how you were feeling"></textarea></div>'
    +'<div class="field"><label>How can I guard against it next time?</label><textarea id="f_improve" placeholder="One practical step"></textarea></div>'
    +'<div class="field"><label>A prayer to pray</label><textarea id="f_prayer" placeholder="Hand it to God in your own words"></textarea></div>'
    +'<div class="stack"><button class="btn btn-primary btn-full" id="f_save">Save and start again</button>'
    +'<button class="btn btn-ghost btn-full" id="f_skip">Just reset, no note</button>'
    +'<button class="link-btn" id="f_date2" style="align-self:center">Set a specific date instead</button></div>');
  el("f_date2").onclick=function(){closeSheet();setDateSheet('me');};
  el("f_skip").onclick=function(){closeSheet();setMyCounter(Date.now());};
  el("f_save").onclick=function(){
    var w=el("f_what").value.trim(),im=el("f_improve").value.trim(),pr=el("f_prayer").value.trim();
    if(w||im||pr){state.resets.push({id:uid(),what:w,improve:im,prayer:pr,date:Date.now()});savePriv();}
    closeSheet();setMyCounter(Date.now());renderResets();
  };
}
el("meReset").onclick=function(){
  if(state.meClean==null)setDateSheet('me'); else resetSheet();
};
el("prayChip").onclick=function(){
  sendMsg("🙏 I'm praying for you right now.","me"); buzz();
  toast("🙏 "+mateName()+" will see you're praying");
};

/* ---------------- help / panic flow ---------------- */
var helpVerseTimer=null, helpVerseIdx=0;
function openHelp(){
  startMusic();                       /* first, while we're still inside the tap — iOS needs this */
  el("help").hidden=false;
  helpVerseIdx=Math.floor(Math.random()*HELP_VERSES.length);
  showHelpVerse();
  clearInterval(helpVerseTimer); helpVerseTimer=setInterval(nextHelpVerse,10000);
  startStars(); startBreath(); buzz();
}
function closeHelp(){
  el("help").hidden=true;
  clearInterval(helpVerseTimer);
  stopMusic(); stopStars(); stopBreath();
}
var breathTimer=null;
function startBreath(){
  stopBreath();
  el("breathWord").textContent="Breathe in";
  var inhale=true;
  breathTimer=setInterval(function(){ inhale=!inhale; var w=el("breathWord"); if(w)w.textContent=inhale?"Breathe in":"Breathe out"; },4000);
}
function stopBreath(){ if(breathTimer){clearInterval(breathTimer);breathTimer=null;} }
function showHelpVerse(){
  var v=HELP_VERSES[helpVerseIdx%HELP_VERSES.length];
  var n=el("helpScripture");
  n.style.opacity="0";
  setTimeout(function(){n.innerHTML="“"+esc(v.t)+"”<span class='ref'>"+esc(v.r)+" · NLT</span>";n.style.opacity="1";},300);
}
function nextHelpVerse(){helpVerseIdx++;showHelpVerse();}
el("helpClose").onclick=closeHelp;
el("homeHelp").onclick=openHelp;
el("throughBtn").onclick=function(){
  sendMsg("🙏 Reached for help and came through it. Thank you for being in my corner.","me");
  closeHelp(); go("home"); toast("Well done. God is faithful 🙏");
};
var tellSent=false;
el("tellBtn").onclick=function(){
  if(tellSent)return; tellSent=true; buzz();
  sendMsg((state.meName||"Your mate")+" needs prayer right now 🙏","pray");
  el("tellLbl").textContent=mateName()+" has been asked to pray 🙏";
  setTimeout(function(){ tellSent=false; el("tellLbl").textContent="Ask my mate to pray"; },6000);
};
/* the overlay never scrolls or drags around */
el("help").addEventListener("touchmove",function(e){ e.preventDefault(); },{passive:false});

/* ---------------- worship music ----------------
   Uses the phone's standard media player (not muted by the silent switch on iPhone),
   started inside the Help tap. Tracks are pre-downloaded into memory so nothing streams
   mid-song. When one finishes, a different random track starts. No controls.
   If iOS ever blocks it, a tap anywhere on the Help screen starts it. */
var musicPlaying=false, trackIndex=0, trackBlobs={}, musicRetry=null;
function audioEl(){ return el("worshipAudio"); }
function trackSrc(i){ var f=TRACKS[i].file; return trackBlobs[f]||f; }
function preloadTracks(){
  TRACKS.forEach(function(t){
    if(trackBlobs[t.file])return;
    fetch(t.file,{cache:"force-cache"}).then(function(r){ return r.ok?r.blob():null; })
      .then(function(b){ if(b&&b.size>1000) trackBlobs[t.file]=URL.createObjectURL(b); }).catch(function(){});
  });
}
function pickTrack(){ if(TRACKS.length<2)return 0; var n; do{ n=Math.floor(Math.random()*TRACKS.length); }while(n===trackIndex); return n; }
function showMusicHint(on){ var h=el("musicHint"); if(h) h.hidden=!on; }
function setNowPlaying(playing){
  var np=el("nowPlaying"); if(np) np.classList.toggle("playing",!!playing);
  var t=el("trackTitle"); if(t) t.textContent=(playing&&!/^Track \d/.test(TRACKS[trackIndex].title))?TRACKS[trackIndex].title:(playing?"Worship playing":"Worship");
}
function playTrack(){
  var a=audioEl(); if(!a)return;
  a.src=trackSrc(trackIndex);
  var p; try{ p=a.play(); }catch(e){ showMusicHint(true); return; }
  if(p&&p.catch) p.catch(function(){ if(musicPlaying) showMusicHint(true); });
  try{ if("mediaSession" in navigator && window.MediaMetadata) navigator.mediaSession.metadata=new MediaMetadata({title:TRACKS[trackIndex].title,artist:"Alongside",artwork:[{src:"icon-512.png",sizes:"512x512",type:"image/png"}]}); }catch(e){}
}
function startMusic(){
  try{ if(navigator.audioSession) navigator.audioSession.type="playback"; }catch(e){}
  musicPlaying=true; showMusicHint(false);
  trackIndex=Math.floor(Math.random()*TRACKS.length);
  playTrack();
  clearTimeout(musicRetry);
  musicRetry=setTimeout(function(){ var a=audioEl(); if(musicPlaying&&a&&a.paused) showMusicHint(true); },1800);
}
function stopMusic(){
  musicPlaying=false; clearTimeout(musicRetry); showMusicHint(false); setNowPlaying(false);
  var a=audioEl(); if(a){ try{ a.pause(); }catch(e){} }
}
(function(){
  var a=audioEl(); if(!a)return;
  a.addEventListener("playing",function(){ showMusicHint(false); setNowPlaying(true); });
  a.addEventListener("ended",function(){ if(!musicPlaying)return; trackIndex=pickTrack(); playTrack(); });
  a.addEventListener("error",function(){ if(!musicPlaying)return; var f=TRACKS[trackIndex].file; if(trackBlobs[f]){ delete trackBlobs[f]; } else { trackIndex=pickTrack(); } setTimeout(playTrack,200); });
  a.addEventListener("pause",function(){
    if(!musicPlaying||a.ended)return;
    setNowPlaying(false);
    setTimeout(function(){ if(musicPlaying&&a.paused&&!a.ended&&!document.hidden){ var p=a.play(); if(p&&p.catch)p.catch(function(){ showMusicHint(true); }); } },400);
  });
})();
/* safety net: any tap on the Help screen (re)starts the music if iOS paused or blocked it */
el("help").addEventListener("click",function(){
  var a=audioEl(); if(!musicPlaying||!a||!a.paused)return;
  if(!a.src) playTrack(); else { var p=a.play(); if(p&&p.catch)p.catch(function(){ playTrack(); }); }
  showMusicHint(false);
},true);
document.addEventListener("visibilitychange",function(){
  var a=audioEl(); if(document.hidden||!musicPlaying||!a||!a.paused)return;
  var p=a.play(); if(p&&p.catch)p.catch(function(){ showMusicHint(true); });
});
setTimeout(preloadTracks,2500);

/* starfield for help screen */
var starRAF=null;
function startStars(){
  var c=el("stars"),ctx=c.getContext("2d"),dpr=Math.min(2,window.devicePixelRatio||1);
  c.width=c.clientWidth*dpr; c.height=c.clientHeight*dpr;
  var stars=[];for(var i=0;i<80;i++)stars.push({x:Math.random(),y:Math.random()*0.75,r:Math.random()*1.3+.3,p:Math.random()*6.28});
  var reduce=window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  function draw(t){
    ctx.clearRect(0,0,c.width,c.height);
    stars.forEach(function(s){
      var tw=reduce?.7:(0.5+0.5*Math.sin(t/1100+s.p));
      ctx.globalAlpha=tw*(1-s.y*0.7); ctx.fillStyle="#FBE6C0";
      ctx.beginPath();ctx.arc(s.x*c.width,s.y*c.height,s.r*dpr,0,6.28);ctx.fill();
    });
    ctx.globalAlpha=1;
    if(!reduce)starRAF=requestAnimationFrame(draw);
  }
  stopStars();
  if(reduce)draw(0);else starRAF=requestAnimationFrame(draw);
}
function stopStars(){if(starRAF)cancelAnimationFrame(starRAF);starRAF=null;}

/* ---------------- appearance ---------------- */
var THEME_KEY="alongside.theme";
function applyTheme(){
  var pref="auto"; try{ pref=localStorage.getItem(THEME_KEY)||"auto"; }catch(e){}
  var dark=pref==="dark"||(pref==="auto"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme:dark)").matches);
  document.documentElement.classList.toggle("dark",dark);
  var m=document.querySelector('meta[name="theme-color"]'); if(m) m.setAttribute("content",dark?"#0D1311":"#F5F2EC");
  return pref;
}
applyTheme();
try{ window.matchMedia("(prefers-color-scheme:dark)").addEventListener("change",applyTheme); }catch(e){}

/* ---------------- settings / profile ---------------- */
var ICON_CHEV='<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>';
function gi(bg,path){ return '<span class="gi" style="background:'+bg+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg></span>'; }
function settingsSheet(){
  var nm=state.meName||"You", pref=applyTheme();
  openSheet(
    '<div class="settings-head"><span class="me-ava'+(curRole==="b"?" b":"")+'">'+esc(avatar(nm))+'</span><div class="nm">'+esc(nm)+'</div>'+
      '<div class="xsmall faint">Space code <b style="letter-spacing:2px;color:var(--ink-2)">'+esc(dev&&dev.code||"")+'</b></div></div>'+
    '<p class="group-title" style="margin:0 4px 8px">Your profile</p>'+
    '<div class="group">'+
      '<button class="grow-row" id="st_name">'+gi("linear-gradient(150deg,#5FA684,#2E6A50)",'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>')+'<span class="gt grow">Change my name</span><span class="val">'+esc(nm)+'</span>'+ICON_CHEV+'</button>'+
      '<button class="grow-row" id="st_pin">'+gi("linear-gradient(150deg,#7C8CE0,#4E5FBF)",'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>')+'<span class="gt grow">Change my passcode</span>'+ICON_CHEV+'</button>'+
      '<button class="grow-row" id="st_clear">'+gi("linear-gradient(150deg,#E2B062,#B5792C)",'<path d="M4 12a8 8 0 1014-5.3"/><path d="M18 3v4h-4"/>')+'<span class="grow"><span class="gt" style="display:block">Hand this profile over</span><span class="gs" style="display:block">Clears the passcode so the owner picks their own next time</span></span>'+ICON_CHEV+'</button>'+
    '</div>'+
    '<p class="group-title" style="margin:22px 4px 8px">Appearance</p>'+
    '<div class="seg" id="st_theme"><button data-v="auto" aria-pressed="'+(pref==="auto")+'">Automatic</button><button data-v="light" aria-pressed="'+(pref==="light")+'">Light</button><button data-v="dark" aria-pressed="'+(pref==="dark")+'">Dark</button></div>'+
    '<p class="group-title" style="margin:22px 4px 8px">More</p>'+
    '<div class="group">'+
      '<button class="grow-row" id="st_share">'+gi("linear-gradient(150deg,#4FB0C6,#2B7F96)",'<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v7h14v-7"/>')+'<span class="gt grow">Share the space code</span>'+ICON_CHEV+'</button>'+
      '<button class="grow-row" id="st_sugg">'+gi("linear-gradient(150deg,#E28A5C,#C0632B)",'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.3 1 2.5h6c0-1.2.3-1.8 1-2.5A6 6 0 0012 3z"/>')+'<span class="gt grow">Suggest an idea</span>'+ICON_CHEV+'</button>'+
      '<button class="grow-row" id="st_lock">'+gi("linear-gradient(150deg,#8A958F,#5D6963)",'<path d="M16 17l5-5-5-5M21 12H9M12 21H5V3h7"/>')+'<span class="gt grow">Switch profile</span>'+ICON_CHEV+'</button>'+
    '</div>'
  );
  el("st_name").onclick=nameSheet;
  el("st_pin").onclick=function(){ closeSheet(); changingPin=true; el("app").hidden=true; el("lock").hidden=false; beginSetPin(curRole); };
  el("st_clear").onclick=handOverSheet;
  el("st_share").onclick=function(){ var c=dev&&dev.code||""; var txt="Join me on Alongside. Open the app, tap Join a space and enter: "+c+"\nhttps://tj-rainer011.github.io/AlongSide/";
    if(navigator.share){ navigator.share({text:txt}).catch(function(){}); } else { try{ navigator.clipboard.writeText(c); toast("Code copied"); }catch(e){ toast("Code: "+c); } } };
  el("st_sugg").onclick=suggestionSheet;
  el("st_lock").onclick=function(){ closeSheet(); lockApp(); };
  document.querySelectorAll("#st_theme button").forEach(function(b){ b.onclick=function(){
    try{ localStorage.setItem(THEME_KEY,b.dataset.v); }catch(e){}
    applyTheme(); document.querySelectorAll("#st_theme button").forEach(function(x){ x.setAttribute("aria-pressed",x===b?"true":"false"); });
  }; });
}
function nameSheet(){
  openSheet('<h2>Your name</h2><p class="small muted">This is what shows on the profile picker and to your mate.</p>'+
    '<div class="field"><label>First name</label><input id="f_name" autocomplete="given-name" value="'+esc(state.meName||"")+'"></div>'+
    '<div class="row"><button id="f_cancel">Cancel</button><button id="f_save">Save</button></div>');
  el("f_cancel").onclick=settingsSheet;
  el("f_save").onclick=function(){
    var v=el("f_name").value.trim(); if(!v){el("f_name").focus();return;}
    state.meName=v; dev.names[curRole]=v; saveDev();
    sb.from("profiles").update({name:v}).eq("id",myUid).then(function(){ return sb.auth.updateUser({data:{name:v}}); }).catch(function(){});
    renderHome(); closeSheet(); toast("Name updated to "+v);
  };
  setTimeout(function(){ try{ var i=el("f_name"); i.focus(); i.select(); }catch(e){} },350);
}
function handOverSheet(){
  openSheet('<h2>Hand this profile over?</h2><p class="small muted">The passcode on <b>'+esc(state.meName||"this profile")+'</b> will be cleared and you\u2019ll be signed out. Next time anyone opens it, they\u2019ll choose a new passcode. Use this if you set it up for someone else.</p>'+
    '<div class="stack"><button class="btn btn-primary btn-full" id="f_go">Clear passcode and sign out</button><button class="btn btn-ghost btn-full" id="f_back">Cancel</button></div>');
  el("f_back").onclick=settingsSheet;
  el("f_go").onclick=function(){
    el("f_go").textContent="Clearing…";
    sb.auth.updateUser({data:{pin:null}}).then(function(){ closeSheet(); lockApp(); }).catch(function(){ toast("Couldn't reach the server. Try again"); });
  };
}

/* ---------------- wire up buttons ---------------- */
el("addStudy").onclick=function(){studySheet(null);};
el("addNote").onclick=function(){noteSheet(null);};
function suggestionSheet(){
  var items=state.suggestions.slice().sort(function(a,b){return b.date-a.date;});
  var listHtml=items.length? items.map(function(s){
    return '<div class="sugg-item">'+esc(s.text)+'<div class="xsmall faint" style="margin-top:4px">'+fmtTime(s.date)+'</div></div>';
  }).join('') : '<p class="small muted" style="margin-top:16px">No ideas yet — add the first one.</p>';
  openSheet('<h2>Suggest an idea</h2><p class="small muted">Something that would make Alongside better? Jot it down — you\u2019ll both see the list.</p>'+
    '<div class="field"><textarea id="f_sugg" style="min-height:80px" placeholder="Your idea…"></textarea></div>'+
    '<div class="row"><button id="f_cancel">Close</button><button id="f_save">Add</button></div>'+
    '<div class="sugg-list">'+listHtml+'</div>');
  el("f_cancel").onclick=closeSheet;
  el("f_save").onclick=function(){
    var v=el("f_sugg").value.trim();if(!v)return;
    Cloud.addSuggestion(v).then(loadSuggestions).then(suggestionSheet).catch(function(){});
    el("f_sugg").value="";
  };
  setTimeout(function(){try{el("f_sugg").focus();}catch(e){}},60);
}
el("meBtn").onclick=settingsSheet;
el("resetsRow").onclick=function(){renderResets();go("resets");};
document.querySelectorAll(".qchip").forEach(function(b){ b.onclick=function(){ sendMsg(b.dataset.q,"me"); buzz(); }; });
el("addTemp").onclick=function(){temptationSheet(null);};
el("tempCard").onclick=function(){go("temptations");};
el("tempBack").onclick=function(){go("home");};
el("msgSend").onclick=function(){var v=el("msgInput").value;el("msgInput").value="";el("msgInput").style.height="auto";sendMsg(v,"me");};
el("msgInput").addEventListener("input",function(){this.style.height="auto";this.style.height=Math.min(120,this.scrollHeight)+"px";});
el("msgInput").addEventListener("focus",function(){ setTimeout(function(){ var t=el("thread"); if(t)t.scrollTop=t.scrollHeight; },350); });
var lastList="home";
el("detailBack").onclick=function(){go(lastList);};
document.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){go(b.dataset.go);};});

/* ---------------- render all ---------------- */
function renderAll(){renderHome();renderStudies();renderNotes();renderMessages();renderTemptations();renderResets();}

el("secretSpot").onclick=onSecret;
el("recoverySubmit").onclick=onRecoverySubmit;
el("recoveryInput").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();onRecoverySubmit();}});
el("resetsLink").onclick=function(){renderResets();go("resets");};
el("resetsBack").onclick=function(){go("home");};
initLock();
