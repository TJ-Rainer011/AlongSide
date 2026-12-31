/* Alongside — built by build.py. Edit src/, not this file. */
(function(){
  var CSS="/* Alongside \u2014 iPhone-first design. Warm, calm, native. */\n:root{\n  --bg:#F5F2EC; --bg-2:#EDE8DF; --card:#FFFFFF; --card-2:#F3EFE8;\n  --ink:#1B2420; --ink-2:#5D6963; --ink-3:#97A19B;\n  --sep:rgba(27,36,32,.09); --sep-2:rgba(27,36,32,.14);\n  --green:#2E6A50; --green-2:#1F4F3B; --green-3:#3F8566; --green-soft:#E2EDE6;\n  --amber:#E08A4A; --amber-2:#C0632B; --amber-soft:#FBEADB;\n  --gold:#C69443; --gold-soft:#F6EBD6;\n  --red:#C9453B;\n  --shadow:0 1px 1px rgba(27,36,32,.04),0 6px 20px rgba(27,36,32,.06);\n  --shadow-lg:0 20px 50px rgba(27,36,32,.18);\n  --serif:ui-serif,\"New York\",\"Iowan Old Style\",Georgia,serif;\n  --sans:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"Helvetica Neue\",system-ui,sans-serif;\n  --round:ui-rounded,\"SF Pro Rounded\",-apple-system,BlinkMacSystemFont,system-ui,sans-serif;\n  --st:env(safe-area-inset-top,0px); --sb:env(safe-area-inset-bottom,0px);\n  --sl:env(safe-area-inset-left,0px); --sr:env(safe-area-inset-right,0px);\n  --tabh:58px;\n  color-scheme:light;\n}\n:root.dark{\n  --bg:#0D1311; --bg-2:#141B18; --card:#172019; --card-2:#1F2923;\n  --ink:#EDF1EE; --ink-2:#A2AEA7; --ink-3:#6C7871;\n  --sep:rgba(255,255,255,.07); --sep-2:rgba(255,255,255,.12);\n  --green:#69B48F; --green-2:#4E9876; --green-3:#7CC4A0; --green-soft:#1B2C23;\n  --amber:#EC9A5C; --amber-2:#D57B3D; --amber-soft:#33251A;\n  --gold:#DDB066; --gold-soft:#2E2617;\n  --red:#E66A5F;\n  --shadow:0 1px 1px rgba(0,0,0,.3),0 6px 20px rgba(0,0,0,.28);\n  --shadow-lg:0 20px 50px rgba(0,0,0,.6);\n  color-scheme:dark;\n}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{margin:0;padding:0;height:100%;width:100%;overflow:hidden;position:fixed;inset:0;overscroll-behavior:none;background:var(--bg)}\nbody{color:var(--ink);font-family:var(--sans);font-size:16px;line-height:1.45;\n  -webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;\n  -webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}\ninput,textarea{-webkit-user-select:text;user-select:text;font-family:inherit;font-size:17px;color:inherit}\n.note-body,.detail-passage,.msg{-webkit-user-select:text;user-select:text}\nbutton{font-family:inherit;font-size:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;touch-action:manipulation}\nh1,h2,h3,p{margin:0}\n[hidden]{display:none!important}\n.serif{font-family:var(--serif)}\n.tnum{font-variant-numeric:tabular-nums}\n.muted{color:var(--ink-2)}\n.faint{color:var(--ink-3)}\n.small{font-size:14px}\n.xsmall{font-size:12.5px}\n.eyebrow{font-size:12px;letter-spacing:.09em;text-transform:uppercase;color:var(--ink-3);font-weight:600}\n.press{transition:transform .14s ease,opacity .14s ease}\n.press:active{transform:scale(.97);opacity:.85}\n.ico{width:22px;height:22px;flex:none}\n\n/* ================= APP SHELL ================= */\n#app{position:fixed;left:0;right:0;top:0;height:var(--app-h,100%);display:flex;flex-direction:column;overflow:hidden}\n.views{position:relative;flex:1;min-height:0}\n.screen{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior-y:contain;\n  padding:calc(var(--st) + 12px) calc(20px + var(--sr)) calc(var(--tabh) + var(--sb) + 28px) calc(20px + var(--sl));\n  display:flex;flex-direction:column;gap:18px;animation:fadein .28s ease}\n.screen.push{animation:pushin .32s cubic-bezier(.2,.8,.2,1);padding-top:0}\n@keyframes fadein{from{opacity:0}to{opacity:1}}\n@keyframes pushin{from{opacity:.4;transform:translateX(28px)}to{opacity:1;transform:none}}\n.statusveil{position:fixed;left:0;right:0;top:0;height:var(--st);z-index:40;\n  background:color-mix(in srgb,var(--bg) 82%,transparent);-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5)}\nbody.kb .tabbar{display:none}\nbody.kb .screen{padding-bottom:16px}\n\n/* large title header */\n.lt{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;padding-top:8px}\n.lt h1{font-family:var(--serif);font-size:32px;font-weight:600;letter-spacing:-.02em;line-height:1.1}\n.lt .eyebrow{margin-bottom:4px}\n.lt-sub{color:var(--ink-2);font-size:15px;margin-top:-8px;line-height:1.45}\n.round-btn{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--card);\n  box-shadow:var(--shadow);color:var(--green);flex:none}\n.round-btn svg{width:20px;height:20px}\n.round-btn.fill{background:var(--green);color:#fff}\n:root.dark .round-btn.fill{color:#06110B}\n.me-ava{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;flex:none;\n  font-family:var(--round);font-weight:700;font-size:17px;color:#fff;\n  background:linear-gradient(150deg,var(--green-3),var(--green-2));box-shadow:var(--shadow)}\n.me-ava.b{background:linear-gradient(150deg,#E2B062,#B5792C)}\n\n/* push-screen back bar */\n.backbar{position:sticky;top:0;z-index:5;margin:0 calc(-20px - var(--sr)) 0 calc(-20px - var(--sl));\n  padding:calc(var(--st) + 6px) calc(12px + var(--sr)) 8px calc(10px + var(--sl));\n  display:flex;align-items:center;justify-content:space-between;\n  background:color-mix(in srgb,var(--bg) 84%,transparent);-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5)}\n.back{display:flex;align-items:center;gap:2px;color:var(--green);font-size:17px;padding:6px 6px 6px 0;font-weight:500}\n.back svg{width:24px;height:24px}\n\n/* ================= TAB BAR ================= */\n.tabbar{position:absolute;left:0;right:0;bottom:0;z-index:30;padding-bottom:var(--sb);\n  background:color-mix(in srgb,var(--card) 80%,transparent);-webkit-backdrop-filter:blur(22px) saturate(1.6);backdrop-filter:blur(22px) saturate(1.6);\n  border-top:.5px solid var(--sep-2)}\n.tabbar-in{display:grid;grid-template-columns:repeat(5,1fr);height:var(--tabh);align-items:center;\n  padding:0 calc(6px + var(--sr)) 0 calc(6px + var(--sl))}\n.tab{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;height:100%;\n  color:var(--ink-3);font-size:10.5px;font-weight:600;letter-spacing:.01em;transition:color .15s}\n.tab svg{width:25px;height:25px}\n.tab[aria-current=\"true\"]{color:var(--green)}\n.tab.help{position:relative}\n.tab.help .pill{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;margin-top:-26px;\n  background:radial-gradient(circle at 35% 30%,#F4A870,var(--amber) 45%,var(--amber-2));color:#fff;\n  box-shadow:0 8px 20px color-mix(in srgb,var(--amber) 50%,transparent),0 0 0 4px var(--bg)}\n.tab.help .pill svg{width:27px;height:27px}\n.tab.help span.lbl{color:var(--amber-2);font-weight:700}\n:root.dark .tab.help span.lbl{color:var(--amber)}\n@keyframes glowpulse{0%,100%{box-shadow:0 8px 20px color-mix(in srgb,var(--amber) 45%,transparent),0 0 0 4px var(--bg)}50%{box-shadow:0 8px 28px color-mix(in srgb,var(--amber) 75%,transparent),0 0 0 4px var(--bg)}}\n.tab.help .pill{animation:glowpulse 3.2s ease-in-out infinite}\n\n/* ================= CARDS / BUTTONS ================= */\n.card{background:var(--card);border-radius:20px;box-shadow:var(--shadow)}\n.pad{padding:18px}\n.row{display:flex;gap:12px;align-items:center}\n.between{display:flex;align-items:center;justify-content:space-between;gap:12px}\n.grow{flex:1;min-width:0}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:14px;font-weight:600;font-size:16px;\n  padding:14px 18px;line-height:1.1;transition:transform .14s ease,opacity .14s}\n.btn:active{transform:scale(.97);opacity:.88}\n.btn svg{width:18px;height:18px}\n.btn-primary{background:var(--green);color:#fff}\n:root.dark .btn-primary{color:#06110B}\n.btn-ghost{background:var(--card-2);color:var(--ink)}\n.btn-danger{background:var(--red);color:#fff}\n.btn-sm{padding:9px 14px;font-size:14px;border-radius:11px}\n.btn-full{width:100%}\n.link-btn{color:var(--green);font-weight:600;font-size:15px;padding:6px 0}\n\n/* ================= HOME ================= */\n.hero{position:relative;overflow:hidden;border-radius:26px;padding:20px;color:#F4FAF6;\n  background:radial-gradient(120% 90% at 100% 0%,#4E9A76 0%,transparent 55%),linear-gradient(155deg,#2F6E53 0%,#1C4A37 60%,#163C2D 100%);\n  box-shadow:0 14px 34px rgba(28,74,55,.28)}\n:root.dark .hero{box-shadow:0 14px 34px rgba(0,0,0,.5)}\n.hero::after{content:\"\";position:absolute;right:-60px;bottom:-80px;width:220px;height:220px;border-radius:50%;\n  background:radial-gradient(circle,rgba(246,214,160,.22),transparent 65%);pointer-events:none}\n.hero-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}\n.hero-top .lbl{font-size:13px;font-weight:600;opacity:.85}\n.hero-priv{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:600;\n  background:rgba(255,255,255,.13);padding:4px 9px;border-radius:999px}\n.hero-priv svg{width:12px;height:12px}\n.hero-main{display:flex;align-items:center;gap:18px}\n.ring{position:relative;width:124px;height:124px;flex:none}\n.ring svg{width:100%;height:100%;transform:rotate(-90deg)}\n.ring .trk{stroke:rgba(255,255,255,.14)}\n.ring .prg{stroke:url(#ringGrad);stroke-linecap:round;transition:stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)}\n.ring .ctr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}\n.ring .num{font-family:var(--round);font-size:44px;font-weight:700;line-height:1;letter-spacing:-.03em}\n.ring .unit{font-size:13px;font-weight:600;opacity:.8;margin-top:2px}\n.hero-info{flex:1;min-width:0}\n.hero-info .state{font-family:var(--serif);font-size:21px;font-weight:600;line-height:1.15}\n.hero-info .clock{font-family:var(--round);font-variant-numeric:tabular-nums;font-size:17px;font-weight:600;opacity:.92;margin-top:6px;letter-spacing:.03em}\n.hero-info .next{display:inline-block;margin-top:9px;font-size:12px;font-weight:600;background:rgba(246,214,160,.18);color:#F8DDAE;\n  padding:4px 10px;border-radius:999px}\n.hero-actions{display:flex;gap:10px;margin-top:18px;position:relative;z-index:1}\n.hbtn-soft{flex:1;background:rgba(255,255,255,.14);color:#fff;border-radius:13px;padding:11px 10px;font-size:14.5px;font-weight:600;text-align:center}\n.hbtn-soft:active{background:rgba(255,255,255,.22)}\n.hero.empty .ring .num{font-size:30px}\n\n.helpcta{display:flex;align-items:center;gap:14px;width:100%;text-align:left;border-radius:22px;padding:16px 18px;color:#fff;\n  background:radial-gradient(130% 120% at 0% 0%,#F6B07A 0%,transparent 50%),linear-gradient(150deg,var(--amber) 0%,var(--amber-2) 100%);\n  box-shadow:0 12px 28px color-mix(in srgb,var(--amber) 38%,transparent)}\n.helpcta .hc-ico{width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center;flex:none}\n.helpcta .hc-ico svg{width:26px;height:26px}\n.helpcta b{display:block;font-size:18px;font-weight:700;letter-spacing:-.01em}\n.helpcta span{display:block;font-size:13.5px;opacity:.9;margin-top:2px}\n.helpcta .chev{width:20px;height:20px;opacity:.8;margin-left:auto;flex:none}\n\n.verse-card{padding:20px 20px 18px;position:relative}\n.verse-card .q{font-family:var(--serif);font-size:19px;line-height:1.45;font-style:italic;color:var(--ink);margin-top:8px}\n.verse-card .ref{margin-top:12px;font-size:13px;font-weight:600;color:var(--gold)}\n.verse-card .mark{position:absolute;right:16px;top:12px;font-family:var(--serif);font-size:60px;line-height:1;color:var(--gold-soft)}\n\n.mate-card{padding:16px}\n.mate-head{display:flex;align-items:center;gap:12px;margin-bottom:14px}\n.mate-head .nm{font-weight:600;font-size:16px}\n.mate-head .sub{font-size:13px;color:var(--ink-2)}\n.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}\n.tile{display:flex;flex-direction:column;align-items:center;gap:7px;padding:14px 6px;border-radius:16px;background:var(--card-2);\n  font-size:13px;font-weight:600;color:var(--ink)}\n.tile .ti{width:40px;height:40px;border-radius:12px;display:grid;place-items:center}\n.tile .ti svg{width:22px;height:22px}\n.ti.g{background:var(--green-soft);color:var(--green)}\n.ti.a{background:var(--amber-soft);color:var(--amber-2)}\n.ti.y{background:var(--gold-soft);color:var(--gold)}\n:root.dark .ti.a{color:var(--amber)}\n\n.group-title{font-size:13px;font-weight:600;color:var(--ink-3);text-transform:uppercase;letter-spacing:.07em;margin:4px 4px -10px}\n.group{background:var(--card);border-radius:18px;box-shadow:var(--shadow);overflow:hidden}\n.grow-row{display:flex;align-items:center;gap:13px;width:100%;text-align:left;padding:13px 16px;position:relative}\n.grow-row:active{background:var(--card-2)}\n.grow-row+.grow-row::before{content:\"\";position:absolute;top:0;left:62px;right:0;height:.5px;background:var(--sep-2)}\n.grow-row .gi{width:32px;height:32px;border-radius:9px;display:grid;place-items:center;flex:none;color:#fff}\n.grow-row .gi svg{width:18px;height:18px}\n.grow-row .gt{font-size:16px;font-weight:500}\n.grow-row .gs{font-size:13px;color:var(--ink-2);margin-top:1px}\n.grow-row .chev{width:16px;height:16px;color:var(--ink-3);margin-left:auto;flex:none}\n.grow-row .val{margin-left:auto;color:var(--ink-3);font-size:15px}\n.foot-note{font-size:11.5px;color:var(--ink-3);text-align:center;padding:2px 16px;line-height:1.5}\n\n/* ================= LISTS ================= */\n.list{display:flex;flex-direction:column;gap:12px}\n.item{display:block;width:100%;text-align:left;background:var(--card);border-radius:18px;padding:16px 17px;box-shadow:var(--shadow);\n  transition:transform .14s ease}\n.item:active{transform:scale(.98)}\n.item .passage{font-family:var(--serif);font-size:18px;font-weight:600;line-height:1.25}\n.item .meta{display:flex;align-items:center;gap:8px;margin-top:7px;flex-wrap:wrap}\n.item .excerpt{color:var(--ink-2);font-size:14.5px;margin-top:8px;line-height:1.45;\n  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.badge{font-size:11.5px;font-weight:600;padding:3px 9px;border-radius:999px;display:inline-flex;align-items:center;gap:5px}\n.badge svg{width:11px;height:11px}\n.badge.shared{background:var(--green-soft);color:var(--green)}\n.badge.private{background:var(--card-2);color:var(--ink-2)}\n.badge.gold{background:var(--gold-soft);color:var(--gold)}\n.privacy-note{display:flex;align-items:center;gap:9px;font-size:13.5px;color:var(--ink-2);background:var(--card-2);border-radius:14px;padding:11px 14px}\n.empty{text-align:center;color:var(--ink-2);padding:34px 22px;font-size:15px;display:flex;flex-direction:column;align-items:center;gap:6px}\n.empty .ei{width:56px;height:56px;border-radius:50%;background:var(--green-soft);color:var(--green);display:grid;place-items:center;margin-bottom:6px}\n.empty .ei svg{width:26px;height:26px}\n.empty b{color:var(--ink);font-size:17px;font-family:var(--serif)}\n\n/* detail */\n.detail h1{font-family:var(--serif);font-size:28px;font-weight:600;line-height:1.15;margin:6px 0 16px;letter-spacing:-.01em}\n.detail-passage{font-family:var(--serif);font-size:18px;font-style:italic;line-height:1.55;background:var(--card);border-radius:16px;\n  padding:16px 18px;box-shadow:var(--shadow);border-left:3px solid var(--gold)}\n.note-body{white-space:pre-wrap;line-height:1.65;font-size:16.5px}\n.detail h2{font-family:var(--serif);font-size:19px;margin:22px 0 8px}\n.detail .actions{display:flex;gap:10px;margin-top:26px;flex-wrap:wrap}\n\n/* ================= CHAT ================= */\n.screen.chat{padding:0;gap:0;display:flex;flex-direction:column;overflow:hidden}\n.chatbar{padding:calc(var(--st) + 6px) 16px 10px;display:flex;flex-direction:column;align-items:center;gap:3px;\n  background:color-mix(in srgb,var(--bg) 86%,transparent);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);\n  border-bottom:.5px solid var(--sep-2);flex:none;z-index:2}\n.chatbar .me-ava{width:38px;height:38px;font-size:16px}\n.chatbar .nm{font-size:13px;font-weight:600}\n.thread{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior-y:contain;\n  padding:14px calc(14px + var(--sr)) 12px calc(14px + var(--sl));display:flex;flex-direction:column;gap:4px}\n.msg{max-width:78%;padding:9px 14px;border-radius:20px;font-size:16.5px;line-height:1.38;white-space:pre-wrap;word-wrap:break-word;margin-top:4px}\n.msg .t{font-size:11px;margin-top:3px;opacity:.6}\n.msg.them{align-self:flex-start;background:var(--card);box-shadow:0 1px 1px rgba(0,0,0,.04);border-bottom-left-radius:6px}\n.msg.me{align-self:flex-end;background:var(--green);color:#fff;border-bottom-right-radius:6px}\n:root.dark .msg.me{color:#06110B}\n.msg.pray{align-self:center;max-width:90%;text-align:center;background:var(--gold-soft);color:var(--gold);font-weight:600;border-radius:14px;font-size:14px;margin:8px 0}\n.dayline{align-self:center;font-size:12px;color:var(--ink-3);font-weight:600;margin:12px 0 4px}\n.composer{flex:none;display:flex;gap:8px;align-items:flex-end;\n  padding:8px calc(12px + var(--sr)) calc(var(--tabh) + var(--sb) + 8px) calc(12px + var(--sl));\n  background:color-mix(in srgb,var(--bg) 90%,transparent);border-top:.5px solid var(--sep)}\nbody.kb .composer{padding-bottom:8px}\n.composer textarea{flex:1;min-width:0;resize:none;border:.5px solid var(--sep-2);border-radius:20px;padding:9px 15px;background:var(--card);\n  line-height:1.35;max-height:120px;outline:none;font-size:17px}\n.send-btn{width:38px;height:38px;flex:none;border-radius:50%;background:var(--green);color:#fff;display:grid;place-items:center;margin-bottom:1px}\n:root.dark .send-btn{color:#06110B}\n.send-btn svg{width:18px;height:18px}\n.quick{display:flex;gap:8px;overflow-x:auto;padding:0 calc(12px + var(--sr)) 8px calc(12px + var(--sl));flex:none;scrollbar-width:none}\n.quick::-webkit-scrollbar{display:none}\n.qchip{flex:none;background:var(--card);border:.5px solid var(--sep-2);border-radius:999px;padding:7px 13px;font-size:14px;font-weight:500}\n\n/* ================= LOCK ================= */\n.lock{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;\n  padding:calc(var(--st) + 24px) calc(24px + var(--sr)) calc(var(--sb) + 24px) calc(24px + var(--sl));\n  background:radial-gradient(120% 70% at 50% 0%,color-mix(in srgb,var(--green) 16%,var(--bg)) 0%,var(--bg) 60%);overflow:hidden}\n.lock .logo{width:64px;height:64px;margin-bottom:6px}\n.lock h2{font-family:var(--serif);font-size:27px;font-weight:600;text-align:center;letter-spacing:-.01em}\n.lock .hint{color:var(--ink-2);font-size:15px;text-align:center;max-width:290px;min-height:21px}\n.dots{display:flex;gap:18px;margin:26px 0 30px}\n.dots .d{width:13px;height:13px;border-radius:50%;border:1.5px solid var(--ink-3);transition:.15s}\n.dots .d.on{background:var(--ink);border-color:var(--ink)}\n.dots.err{animation:shake .42s}\n@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-9px)}40%,80%{transform:translateX(9px)}}\n.keypad{display:grid;grid-template-columns:repeat(3,78px);gap:16px 26px;justify-content:center}\n.key{width:78px;height:78px;border-radius:50%;background:color-mix(in srgb,var(--ink) 8%,transparent);font-family:var(--sans);font-size:34px;font-weight:300;\n  display:grid;place-items:center;transition:background .12s}\n.key:active{background:color-mix(in srgb,var(--ink) 22%,transparent)}\n.key.fn{font-size:16px;font-weight:500;background:none;color:var(--ink)}\n.key.fn:active{opacity:.5;background:none}\n.key.blank{background:none;pointer-events:none}\n.pickback{margin-top:24px;color:var(--green);font-size:16px;font-weight:600;padding:8px}\n.recoverybox{display:flex;flex-direction:column;gap:12px;width:100%;max-width:290px;margin-top:8px}\n.recoverybox input{border:0;border-radius:14px;padding:15px 16px;background:var(--card);text-align:center;outline:none;box-shadow:var(--shadow)}\n.setup{display:flex;flex-direction:column;gap:12px;width:100%;max-width:340px;margin-top:20px;text-align:left}\n.su-opt{display:flex;flex-direction:column;gap:3px;width:100%;padding:17px 18px;border-radius:18px;background:var(--card);box-shadow:var(--shadow);text-align:left;transition:transform .14s}\n.su-opt:active{transform:scale(.98)}\n.su-opt b{font-family:var(--serif);font-size:18px;font-weight:600}\n.su-opt span{font-size:14px;color:var(--ink-2)}\n.setup label{font-size:13px;font-weight:600;color:var(--ink-2);display:block;margin-bottom:7px;padding-left:4px}\n.setup input{width:100%;border:0;border-radius:14px;padding:15px 16px;background:var(--card);box-shadow:var(--shadow);outline:none}\n.code-chip{font-family:var(--round);font-size:38px;letter-spacing:8px;font-weight:700;color:var(--green);background:var(--card);border-radius:20px;\n  padding:20px;text-align:center;box-shadow:var(--shadow)}\n.su-note{font-size:14px;color:var(--ink-2);line-height:1.5;text-align:center}\n.su-back{color:var(--green);font-size:16px;font-weight:600;padding:8px;align-self:center}\n.profiles{display:flex;gap:26px;justify-content:center;flex-wrap:wrap;margin-top:28px}\n.prof{display:flex;flex-direction:column;align-items:center;gap:10px;width:110px;transition:transform .14s}\n.prof:active{transform:scale(.95)}\n.prof .pa{width:96px;height:96px;border-radius:28px;display:grid;place-items:center;font-family:var(--round);font-size:40px;font-weight:700;color:#fff;\n  background:linear-gradient(150deg,var(--green-3),var(--green-2));box-shadow:0 10px 26px rgba(28,74,55,.25)}\n.prof.b .pa{background:linear-gradient(150deg,#E2B062,#B5792C);box-shadow:0 10px 26px rgba(181,121,44,.28)}\n.prof .pn{font-size:17px;font-weight:600}\n.prof .ps{font-size:12px;color:var(--ink-3);margin-top:-6px;text-align:center}\n#secretSpot{position:absolute;left:0;bottom:0;width:70px;height:70px;opacity:0;z-index:5}\n\n/* ================= HELP ================= */\n.helpov{position:fixed;left:0;right:0;top:0;height:var(--app-h,100%);z-index:90;color:#F5EFE6;overflow:hidden;touch-action:none;\n  display:flex;flex-direction:column;\n  padding:calc(var(--st) + 10px) calc(22px + var(--sr)) calc(var(--sb) + 16px) calc(22px + var(--sl));\n  background:linear-gradient(175deg,#0B1030 0%,#1A1842 38%,#3A2A4E 66%,#7E4A43 90%,#A15E43 100%);\n  animation:helpin .45s ease}\n@keyframes helpin{from{opacity:0;transform:scale(1.03)}to{opacity:1;transform:none}}\n.helpov .stars{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.7}\n.helpov>*:not(.stars){position:relative;z-index:2}\n.help-top{display:flex;justify-content:space-between;align-items:center;flex:none;min-height:44px}\n.help-top .eyebrow{color:rgba(245,239,230,.7)}\n.close-x{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.12);display:grid;place-items:center}\n.close-x svg{width:18px;height:18px}\n.help-mid{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(12px,2.6vh,26px);text-align:center}\n.breath{position:relative;width:clamp(120px,24vh,190px);height:clamp(120px,24vh,190px);display:grid;place-items:center;flex:none}\n.breath .halo{position:absolute;inset:-14%;border-radius:50%;background:radial-gradient(circle,rgba(246,214,160,.38),rgba(246,214,160,0) 66%);animation:breathe 8s ease-in-out infinite}\n.breath .core{width:62%;height:62%;border-radius:50%;background:radial-gradient(circle at 38% 34%,#FCEACB,#EBAA6A 68%,#C97B48);\n  box-shadow:0 0 60px rgba(246,214,160,.45);animation:breathe 8s ease-in-out infinite}\n.breath .word{position:absolute;font-family:var(--serif);font-size:clamp(15px,2.1vh,19px);color:#2B1A12;font-weight:600}\n@keyframes breathe{0%,100%{transform:scale(.74)}50%{transform:scale(1.1)}}\n.help-scripture{font-family:var(--serif);font-size:clamp(17px,2.55vh,22px);line-height:1.42;max-width:32ch;transition:opacity .5s}\n.help-scripture .ref{display:block;font-family:var(--sans);font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:rgba(245,239,230,.6);margin-top:10px;font-weight:600}\n.help-steps{flex:none;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:clamp(8px,1.6vh,16px) 0}\n.hstep{background:rgba(255,255,255,.08);border-radius:14px;padding:10px 11px;font-size:13px;line-height:1.3;display:flex;gap:8px;align-items:flex-start;color:rgba(245,239,230,.92)}\n.hstep i{font-style:normal;font-family:var(--round);font-weight:700;color:#F6D6A0;flex:none}\n.help-bottom{flex:none;display:flex;flex-direction:column;gap:10px}\n.nowplaying{display:flex;align-items:center;gap:9px;justify-content:center;font-size:13px;font-weight:600;color:rgba(245,239,230,.8);min-height:20px}\n.eq{display:inline-flex;gap:2px;align-items:flex-end;height:13px}\n.eq b{width:3px;background:#F6D6A0;border-radius:1px;height:30%}\n.nowplaying.playing .eq b{animation:eq 1s ease-in-out infinite}\n.nowplaying.playing .eq b:nth-child(2){animation-delay:.2s}\n.nowplaying.playing .eq b:nth-child(3){animation-delay:.45s}\n@keyframes eq{0%,100%{height:25%}50%{height:100%}}\n.hbtn{border-radius:16px;background:rgba(255,255,255,.13);color:#F5EFE6;padding:15px;font-weight:600;font-size:16px;\n  display:flex;align-items:center;justify-content:center;gap:9px;transition:transform .14s,background .14s}\n.hbtn:active{transform:scale(.97);background:rgba(255,255,255,.2)}\n.hbtn svg{width:19px;height:19px}\n.hbtn.primary{background:#F5EFE6;color:#2B1A12;font-weight:700}\n.music-hint{position:absolute!important;left:50%;top:calc(var(--st) + 60px);transform:translateX(-50%);background:rgba(255,255,255,.16);\n  padding:8px 14px;border-radius:999px;font-size:13px;font-weight:600;white-space:nowrap;animation:fadein .3s}\n@media (max-height:700px){.hstep{padding:8px 10px;font-size:12px}.help-steps{gap:6px}.hbtn{padding:13px}}\n@media (max-height:620px){.help-steps{display:none}}\n\n/* ================= SHEETS ================= */\n.scrim{position:fixed;left:0;right:0;top:0;height:var(--app-h,100%);z-index:70;background:rgba(0,0,0,.38);display:flex;align-items:flex-end;justify-content:center;animation:fadein .2s}\n.sheet{width:100%;max-height:calc(var(--app-h,100%) - var(--st) - 10px);overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;\n  background:var(--bg);border-radius:14px 14px 0 0;box-shadow:var(--shadow-lg);\n  padding:0 calc(18px + var(--sr)) calc(var(--sb) + 22px) calc(18px + var(--sl));animation:slideup .34s cubic-bezier(.2,.9,.25,1)}\n@keyframes slideup{from{transform:translateY(100%)}to{transform:translateY(0)}}\n.sheet .grab{width:36px;height:5px;border-radius:3px;background:var(--sep-2);margin:7px auto 0}\n.sheet-head{position:sticky;top:0;z-index:3;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;\n  margin:0 calc(-18px - var(--sr)) 4px calc(-18px - var(--sl));padding:10px calc(16px + var(--sr)) 10px calc(16px + var(--sl));background:var(--bg)}\n.sheet-head h2{font-family:var(--sans);font-size:17px;font-weight:600;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sheet-head .sh-l{justify-self:start;color:var(--green);font-size:17px}\n.sheet-head .sh-r{justify-self:end;color:var(--green);font-size:17px;font-weight:600}\n.sheet>h2{font-family:var(--serif);font-size:24px;font-weight:600;margin:16px 0 6px}\n.sheet p.small{margin-top:6px;line-height:1.5}\n.field{display:flex;flex-direction:column;gap:7px;margin-top:16px}\n.field label{font-size:13px;font-weight:600;color:var(--ink-2);padding-left:4px}\n.field input,.field textarea{border:0;border-radius:14px;padding:13px 15px;background:var(--card);outline:none;line-height:1.45;box-shadow:var(--shadow);width:100%}\n.field textarea{resize:none;min-height:96px}\n.toggle-row{display:flex;gap:10px;margin-top:16px}\n.toggle-opt{flex:1;border:2px solid transparent;border-radius:16px;padding:13px;text-align:left;background:var(--card);box-shadow:var(--shadow);transition:.15s}\n.toggle-opt .th{display:flex;align-items:center;gap:8px;font-weight:600;font-size:15px}\n.toggle-opt .th svg{width:16px;height:16px}\n.toggle-opt .td{font-size:12.5px;color:var(--ink-2);margin-top:4px}\n.toggle-opt[aria-pressed=\"true\"]{border-color:var(--green);background:var(--green-soft)}\n.sheet .stack{display:flex;flex-direction:column;gap:10px;margin-top:20px}\n.seg{display:grid;grid-template-columns:repeat(3,1fr);background:var(--card-2);border-radius:10px;padding:2px;gap:2px}\n.seg button{padding:7px 4px;border-radius:8px;font-size:14px;font-weight:500;color:var(--ink-2)}\n.seg button[aria-pressed=\"true\"]{background:var(--card);color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.1);font-weight:600}\n.settings-head{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 0 18px}\n.settings-head .me-ava{width:76px;height:76px;font-size:32px;border-radius:24px}\n.settings-head .nm{font-family:var(--serif);font-size:24px;font-weight:600}\n.sugg-list{margin-top:18px;display:flex;flex-direction:column;gap:8px}\n.sugg-item{background:var(--card);border-radius:14px;padding:12px 14px;font-size:15px;box-shadow:var(--shadow)}\n\n.toast{position:fixed;left:50%;bottom:calc(var(--tabh) + var(--sb) + 18px);transform:translateX(-50%);z-index:200;\n  background:color-mix(in srgb,var(--ink) 92%,transparent);color:var(--bg);padding:11px 18px;border-radius:999px;font-size:14.5px;font-weight:600;\n  box-shadow:var(--shadow-lg);animation:toastin .3s cubic-bezier(.2,.9,.25,1);white-space:nowrap}\n@keyframes toastin{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translate(-50%,0)}}\n\n@media (prefers-reduced-motion:reduce){*{animation-duration:.001s!important;animation-iteration-count:1!important}}\n.screen>*{flex-shrink:0}\n\n/* ===================== NIGHT TILES (option C) ===================== */\n:root,:root.dark{\n  --bg:#0D1220; --bg-2:#121829; --card:#172036; --card-2:#1F2942;\n  --ink:#EEF1F7; --ink-2:#A3ACBF; --ink-3:#7E88A0;\n  --sep:rgba(255,255,255,.07); --sep-2:rgba(255,255,255,.12);\n  --green:#7FC4A4; --green-2:#5FAE8A; --green-3:#8FD3B2; --green-soft:#1A2E2A;\n  --amber:#E8743B; --amber-2:#D2602A; --amber-soft:#3A2419;\n  --gold:#F2C46D; --gold-soft:#2E2818; --red:#F07466;\n  --shadow:none; --shadow-lg:0 20px 50px rgba(0,0,0,.6);\n  --sans:Inter,-apple-system,BlinkMacSystemFont,system-ui,sans-serif;\n  --display:\"Space Grotesk\",Inter,-apple-system,system-ui,sans-serif;\n  --serif:var(--display); --round:var(--display);\n  color-scheme:dark;\n}\n.screen{padding-bottom:calc(var(--sb) + 28px)}\n.screen.home{gap:14px;padding-top:calc(var(--st) + 18px)}\n.btn-primary,.round-btn.fill,.send-btn,.msg.me{color:#0D1220!important}\n.round-btn.fill{background:var(--gold)}\n.btn-primary{background:var(--gold)}\n.send-btn{background:var(--gold)}\n.msg.me{background:var(--gold)}\n.msg.them{background:var(--card);box-shadow:none}\n.back{color:var(--gold)}\n.link-btn,.sheet-head .sh-l,.sheet-head .sh-r{color:var(--gold)}\n.lt h1,.detail h1{font-family:var(--display);font-weight:700;letter-spacing:-.02em}\n.item{background:var(--card);box-shadow:none}\n.item .passage{font-family:var(--display);font-weight:600}\n.detail-passage{font-family:var(--sans);font-style:normal;background:var(--card);border-left-color:var(--gold);box-shadow:none}\n.field input,.field textarea,.setup input,.recoverybox input{background:var(--card);box-shadow:none;border:1px solid var(--sep-2)}\n.toggle-opt{background:var(--card);box-shadow:none}\n.toggle-opt[aria-pressed=\"true\"]{border-color:var(--gold);background:var(--gold-soft)}\n.group{background:var(--card);box-shadow:none}\n.composer{padding-bottom:calc(var(--sb) + 10px);background:var(--bg)}\n.chatbar{flex-direction:row;justify-content:flex-start;gap:10px;padding:calc(var(--st) + 8px) 14px 12px 6px;background:var(--bg)}\n.chatbar .nm{font-size:17px;font-weight:600}\n.chat-back{padding:6px}\n.ava{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;flex:none;font-weight:700;font-size:18px;color:#fff;background:#3F7F66}\n.ava.b{background:#C98A3B}\n.chatbar .ava{width:38px;height:38px;font-size:16px}\n.badge.shared{background:var(--green-soft);color:var(--green)}\n.badge.private{background:var(--card-2);color:var(--ink-2)}\n.empty .ei{background:var(--card-2);color:var(--gold)}\n.empty b{font-family:var(--display)}\n.sheet{background:var(--bg-2)}\n.sheet-head{background:var(--bg-2)}\n.lock{background:radial-gradient(120% 70% at 50% 0%,#1C2644 0%,var(--bg) 60%)}\n.lock h2{font-family:var(--display);font-weight:700}\n.prof .pa{border-radius:50%;background:#3F7F66;box-shadow:none;font-family:var(--display)}\n.prof.b .pa{background:#C98A3B;box-shadow:none}\n.code-chip{background:var(--card);color:var(--gold);box-shadow:none}\n.su-opt{background:var(--card);box-shadow:none}\n.dots .d.on{background:var(--gold);border-color:var(--gold)}\n.toast{background:var(--ink);color:var(--bg)}\n\n.h-head{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;margin-bottom:4px}\n.h-eyebrow{font-size:14px;color:var(--ink-3)}\n.h-title{font-family:var(--display);font-size:30px;font-weight:700;letter-spacing:-.02em;margin-top:2px}\n.h-actions{display:flex;gap:8px;align-items:center}\n.pillbtn{height:40px;padding:0 14px;border-radius:20px;background:#1B2234;color:#C9D0DE;font-size:14px;font-weight:600}\n.gearbtn{width:40px;height:40px;border-radius:50%;background:#1B2234;color:#C9D0DE;display:grid;place-items:center}\n.gearbtn svg{width:20px;height:20px}\n.t-row2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n.tile-days,.tile-help{height:168px;border-radius:24px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;text-align:left}\n.tile-days{background:var(--card);color:var(--ink)}\n.t-lbl{font-size:12px;font-weight:600;color:var(--ink-3);letter-spacing:.05em;display:flex;align-items:center;gap:6px}\n.t-lbl svg{width:12px;height:12px}\n.t-num{display:block;font-family:var(--display);font-size:64px;font-weight:700;line-height:1;color:var(--gold);letter-spacing:-.02em}\n.t-sub{display:block;font-size:13px;color:var(--ink-3);margin-top:6px}\n.t-clock{display:block;font-size:12px;color:var(--ink-3);margin-top:2px;font-variant-numeric:tabular-nums}\n.tile-help{background:var(--amber);color:#fff}\n.tile-help svg{width:30px;height:30px}\n.tile-help span{font-family:var(--display);font-size:24px;font-weight:700;line-height:1.1}\n.tile-mate{display:flex;align-items:center;gap:14px;width:100%;text-align:left;background:var(--card);border-radius:24px;padding:16px}\n.m-nm{display:block;font-size:16px;font-weight:600}\n.m-last{display:block;font-size:14px;color:var(--ink-3);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.m-dot{width:10px;height:10px;border-radius:50%;background:var(--gold);flex:none}\n.t-row3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}\n.tile-sm{height:96px;border-radius:20px;background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-size:14px;font-weight:600}\n.tile-sm svg{width:24px;height:24px}\n.tile-verse{background:var(--card);border-radius:24px;padding:18px}\n.v-q{font-size:17px;line-height:1.5;margin-top:8px}\n.v-ref{font-size:13px;font-weight:600;color:var(--gold);margin-top:8px}\n.tile-slip{height:60px;border-radius:20px;background:#2A3550;color:#fff;font-size:17px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:10px;width:100%}\n.tile-slip svg{width:22px;height:22px}\n.helpov{background:linear-gradient(175deg,#0B1030 0%,#151B3A 45%,#2A2446 75%,#5A3A3C 100%)}\n\n.tile-days,.tile-help{height:184px}\n.t-num small{font-size:16px;font-weight:600;color:var(--ink-3);margin-left:6px;letter-spacing:0}\n.t-clock{display:block;font-family:var(--display);font-size:21px;font-weight:600;color:var(--ink);margin-top:6px;font-variant-numeric:tabular-nums;letter-spacing:.01em}\n.t-sub{margin-top:3px;font-size:12.5px}\n.t-clock{font-size:17px;white-space:nowrap}\n\n.t-row3{grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}\n.tile-sm{height:88px;font-size:12.5px;gap:7px}\n.kinds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;border-radius:16px;transition:box-shadow .2s}\n.kinds.need{box-shadow:0 0 0 2px var(--amber)}\n.kind{display:flex;align-items:center;gap:9px;text-align:left;min-height:56px;padding:10px 12px;border-radius:14px;background:var(--card);border:1.5px solid var(--sep-2);font-size:14px;font-weight:600;line-height:1.25;color:var(--ink)}\n.kind svg{width:20px;height:20px;flex:none;color:var(--ink-3)}\n.kind[aria-pressed=\"true\"]{border-color:var(--gold);background:var(--gold-soft)}\n.kind[aria-pressed=\"true\"] svg{color:var(--gold)}\n\n.h-actions{gap:6px}\n.pillbtn{padding:0 12px}\n.notif-card{background:var(--card);border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:12px}\n.notif-card .nc-top{display:flex;gap:12px;align-items:center}\n.notif-card .nc-ico{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:var(--gold-soft);color:var(--gold);flex:none}\n.notif-card .nc-ico svg{width:22px;height:22px}\n.notif-card.on .nc-ico{background:var(--green-soft);color:var(--green)}\n.notif-card b{font-size:16px}\n.notif-card p{font-size:14px;color:var(--ink-2);line-height:1.45}\n.switch{position:relative;width:51px;height:31px;border-radius:16px;background:#39415A;flex:none;transition:background .2s}\n.switch::after{content:\"\";position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;transition:transform .2s;box-shadow:0 2px 4px rgba(0,0,0,.3)}\n.switch[aria-checked=\"true\"]{background:#5FAE8A}\n.switch[aria-checked=\"true\"]::after{transform:translateX(20px)}\n.al-row{display:flex;align-items:center;gap:12px;padding:13px 16px;position:relative}\n.al-row+.al-row::before{content:\"\";position:absolute;top:0;left:16px;right:0;height:.5px;background:var(--sep-2)}\n.al-row .grow b{display:block;font-size:16px;font-weight:500}\n.al-row .grow span{display:block;font-size:13px;color:var(--ink-3);margin-top:1px}\n.al-time{background:var(--card-2);border:0;border-radius:9px;padding:6px 8px;color:var(--ink);font-size:15px;font-family:inherit}\n.rem{display:flex;align-items:center;gap:12px;background:var(--card);border-radius:18px;padding:14px 16px;width:100%;text-align:left}\n.rem .r-time{font-family:var(--display);font-size:24px;font-weight:700;color:var(--gold);min-width:74px}\n.rem .r-lbl{display:block;font-size:16px;font-weight:600}\n.rem .r-days{display:block;font-size:13px;color:var(--ink-3);margin-top:2px}\n.rem.off .r-time,.rem.off .r-lbl{opacity:.45}\n.daypick{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}\n.daypick button{height:44px;border-radius:12px;background:var(--card);border:1.5px solid var(--sep-2);font-weight:600;font-size:14px;color:var(--ink)}\n.daypick button[aria-pressed=\"true\"]{background:var(--gold-soft);border-color:var(--gold);color:var(--gold)}\n\n.msg .t{display:flex;align-items:center;justify-content:flex-end;gap:4px}\n.msg.them .t{justify-content:flex-start}\n.ticks{display:inline-flex;opacity:.55}\n.ticks svg{width:16px;height:11px}\n.ticks.seen{opacity:1;color:#1C3F8F}\n.seenline{align-self:flex-end;font-size:11.5px;color:var(--ink-3);margin:2px 4px 0;font-weight:600}\n\n.ticks{opacity:.5}\n.ticks svg{width:18px;height:11px}\n.ticks.seen{opacity:1;color:#1765D8}\n", MARKUP="<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n  <defs><linearGradient id=\"ringGrad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F8DDAE\"/><stop offset=\"1\" stop-color=\"#E9A765\"/></linearGradient></defs>\n</svg>\n\n<!-- ============ LOCK ============ -->\n<div class=\"lock\" id=\"lock\">\n  <svg class=\"logo\" viewBox=\"0 0 64 64\" fill=\"none\" aria-hidden=\"true\">\n    <rect width=\"64\" height=\"64\" rx=\"18\" fill=\"var(--green)\"/>\n    <path d=\"M32 14c4 6.5 11.5 8 11.5 17a11.5 11.5 0 11-23 0c0-9 7.5-10.5 11.5-17z\" fill=\"#F6D6A0\"/>\n    <path d=\"M32 30c1.6 2.6 4.6 3.2 4.6 6.8a4.6 4.6 0 11-9.2 0c0-3.6 3-4.2 4.6-6.8z\" fill=\"#E9A765\"/>\n  </svg>\n  <h2 id=\"lockTitle\">Alongside</h2>\n  <p class=\"hint\" id=\"lockHint\"></p>\n  <div class=\"setup\" id=\"setup\" hidden></div>\n  <div class=\"dots\" id=\"dots\" aria-hidden=\"true\"></div>\n  <div class=\"keypad\" id=\"keypad\"></div>\n  <div class=\"recoverybox\" id=\"recoveryBox\" hidden>\n    <input type=\"text\" id=\"recoveryInput\" placeholder=\"Enter word\" autocomplete=\"off\" autocapitalize=\"none\" spellcheck=\"false\">\n    <button class=\"btn btn-primary btn-full\" id=\"recoverySubmit\">Go</button>\n  </div>\n  <button class=\"pickback\" id=\"pickBack\" hidden>Cancel</button>\n  <button id=\"secretSpot\" aria-hidden=\"true\" tabindex=\"-1\"></button>\n</div>\n\n<!-- ============ APP ============ -->\n<div id=\"app\" hidden>\n  <div class=\"statusveil\"></div>\n  <div class=\"views\">\n\n  <!-- HOME -->\n  <section class=\"screen home\" id=\"screen-home\">\n    <div class=\"h-head\">\n      <div><p class=\"h-eyebrow\" id=\"todayDate\"></p><h1 class=\"h-title\" id=\"greetName\">Hey</h1></div>\n      <div class=\"h-actions\">\n        <button class=\"gearbtn press\" id=\"bellBtn\" aria-label=\"Notifications and reminders\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 9a6 6 0 0112 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z\"/><path d=\"M10 20a2 2 0 004 0\"/></svg></button>\n        <button class=\"pillbtn press\" id=\"switchBtn\" aria-label=\"Switch profile\"><span id=\"switchLbl\">TJ</span> \u00b7 switch</button>\n        <button class=\"gearbtn press\" id=\"meBtn\" aria-label=\"Settings\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1\"/></svg></button>\n      </div>\n    </div>\n\n    <div class=\"t-row2\">\n      <button class=\"tile-days press\" id=\"daysTile\">\n        <span class=\"t-lbl\">DAYS FREE <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"9\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 018 0v3\"/></svg></span>\n        <span><span class=\"t-num\"><span id=\"meDays\">0</span><small id=\"meUnit\">days</small></span><span class=\"t-clock\" id=\"meClock\">00h 00m 00s</span><span class=\"t-sub\" id=\"meNext\">Tap to start your counter</span></span>\n      </button>\n      <button class=\"tile-help press\" id=\"homeHelp\">\n        <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 21s-7-4.4-9.3-9A5.3 5.3 0 0112 6.6 5.3 5.3 0 0121.3 12C19 16.6 12 21 12 21z\"/></svg>\n        <span>I need help now</span>\n      </button>\n    </div>\n\n    <button class=\"tile-mate press\" id=\"mateCard\">\n      <span class=\"ava b\" id=\"mateAva\">J</span>\n      <span class=\"grow\"><span class=\"m-nm\" id=\"mateName\">James</span><span class=\"m-last\" id=\"mateLast\">Say hello</span></span>\n      <span class=\"m-dot\" id=\"mateDot\" hidden></span>\n    </button>\n\n    <div class=\"t-row3\">\n      <button class=\"tile-sm press\" id=\"prayChip\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#F2C46D\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3c1.5 3 4 4 4 8v6l-4 4-4-4v-6c0-4 2.5-5 4-8z\"/></svg><span>Pray</span></button>\n      <button class=\"tile-sm press\" data-go=\"studies\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#7FC4A4\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5z\"/><path d=\"M12 6v14\"/></svg><span>Study</span></button>\n      <button class=\"tile-sm press\" data-go=\"notes\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#9DB2F2\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14.5 4.5l5 5L9 20H4v-5z\"/></svg><span>Journal</span></button>\n      <button class=\"tile-sm press\" id=\"tempTile\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#F0907A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z\"/></svg><span>Temptations</span></button>\n    </div>\n\n    <div class=\"tile-verse\">\n      <p class=\"t-lbl\">TODAY'S VERSE</p>\n      <p class=\"v-q\" id=\"verseText\"></p>\n      <p class=\"v-ref\" id=\"verseRef\"></p>\n    </div>\n\n    <button class=\"tile-slip press\" id=\"slipBtn\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#F2C46D\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 12a8 8 0 1014-5.3\"/><path d=\"M18 3v4h-4\"/></svg><span id=\"slipLbl\">I slipped</span></button>\n    <p class=\"foot-note\">Scripture from the Holy Bible, New Living Translation, \u00a9 Tyndale House Foundation.</p>\n  </section>\n\n  <!-- STUDIES -->\n  <section class=\"screen push\" id=\"screen-studies\" hidden>\n    <div class=\"backbar\"><button class=\"back\" data-home><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M15 5l-7 7 7 7\"/></svg>Home</button><button class=\"round-btn fill press\" id=\"addStudy\" aria-label=\"New study\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg></button></div>\n    <div class=\"lt\"><div><p class=\"eyebrow\">Together in the Word</p><h1>Study</h1></div></div>\n    <div class=\"list\" id=\"studyList\"></div>\n  </section>\n\n  <!-- NOTES -->\n  <section class=\"screen push\" id=\"screen-notes\" hidden>\n    <div class=\"backbar\"><button class=\"back\" data-home><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M15 5l-7 7 7 7\"/></svg>Home</button><button class=\"round-btn fill press\" id=\"addNote\" aria-label=\"New entry\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg></button></div>\n    <div class=\"lt\"><div><p class=\"eyebrow\">Private or shared</p><h1>Journal</h1></div></div>\n    <div class=\"list\" id=\"noteList\"></div>\n  </section>\n\n  <!-- MESSAGES -->\n  <section class=\"screen chat\" id=\"screen-messages\" hidden>\n    <div class=\"chatbar\"><button class=\"back chat-back\" data-home><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M15 5l-7 7 7 7\"/></svg></button><span class=\"ava b\" id=\"chatAva\">J</span><span class=\"nm\" id=\"chatName\">James</span></div>\n    <div class=\"thread\" id=\"thread\"></div>\n    <div class=\"composer\">\n      <textarea id=\"msgInput\" rows=\"1\" placeholder=\"Message\"></textarea>\n      <button class=\"send-btn press\" id=\"msgSend\" aria-label=\"Send\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 19V5M5 12l7-7 7 7\"/></svg></button>\n    </div>\n  </section>\n\n  <!-- TEMPTATIONS -->\n  <section class=\"screen push\" id=\"screen-temptations\" hidden>\n    <div class=\"backbar\"><button class=\"back\" id=\"tempBack\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M15 5l-7 7 7 7\"/></svg>Home</button>\n      <button class=\"round-btn fill press\" id=\"addTemp\" aria-label=\"New\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg></button></div>\n    <div class=\"lt\" style=\"padding-top:0\"><div><p class=\"eyebrow\">Honest and private</p><h1>What tempts me</h1></div></div>\n    <div class=\"privacy-note\" id=\"tempPrivacy\"></div>\n    <div class=\"list\" id=\"tempList\"></div>\n  </section>\n\n  <!-- REMINDERS -->\n  <section class=\"screen push\" id=\"screen-reminders\" hidden>\n    <div class=\"backbar\"><button class=\"back\" data-home><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M15 5l-7 7 7 7\"/></svg>Home</button></div>\n    <div class=\"lt\"><div><p class=\"eyebrow\">Stay on track</p><h1>Notifications</h1></div></div>\n    <div id=\"notifStatus\"></div>\n    <p class=\"group-title\">Alerts</p>\n    <div class=\"group\" id=\"alertGroup\"></div>\n    <div class=\"between\" style=\"margin:6px 4px -6px\"><p class=\"group-title\" style=\"margin:0\">My reminders</p></div>\n    <div class=\"list\" id=\"remList\"></div>\n    <button class=\"btn btn-primary btn-full\" id=\"addRem\">Add a reminder</button>\n  </section>\n\n  <!-- DETAIL -->\n  <section class=\"screen push\" id=\"screen-detail\" hidden>\n    <div class=\"backbar\"><button class=\"back\" id=\"detailBack\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M15 5l-7 7 7 7\"/></svg><span id=\"backLabel\">Back</span></button></div>\n    <div class=\"detail\" id=\"detailContent\"></div>\n  </section>\n\n  </div>\n\n</div>\n\n<!-- ============ HELP ============ -->\n<div class=\"helpov\" id=\"help\" hidden>\n  <canvas class=\"stars\" id=\"stars\"></canvas>\n  <div class=\"help-top\">\n    <span class=\"eyebrow\">You're not alone in this</span>\n    <button class=\"close-x\" id=\"helpClose\" aria-label=\"Close\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg></button>\n  </div>\n  <div class=\"help-mid\">\n    <div class=\"breath\"><span class=\"halo\"></span><span class=\"core\"></span><span class=\"word\" id=\"breathWord\">Breathe in</span></div>\n    <p class=\"help-scripture\" id=\"helpScripture\"></p>\n  </div>\n  <div class=\"help-steps\">\n    <div class=\"hstep\"><i>1</i><span>Get up and leave the room</span></div>\n    <div class=\"hstep\"><i>2</i><span>Breathe with the light</span></div>\n    <div class=\"hstep\"><i>3</i><span>Say: \"This isn't who I am anymore\"</span></div>\n    <div class=\"hstep\"><i>4</i><span>Water, press-ups, or step outside</span></div>\n  </div>\n  <div class=\"help-bottom\">\n    <div class=\"nowplaying\" id=\"nowPlaying\"><span class=\"eq\"><b></b><b></b><b></b></span><span id=\"trackTitle\">Worship</span></div>\n    <button class=\"hbtn\" id=\"tellBtn\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3c1.5 3 4 4 4 8v6l-4 4-4-4v-6c0-4 2.5-5 4-8z\"/></svg><span id=\"tellLbl\">Ask my mate to pray</span></button>\n    <button class=\"hbtn primary\" id=\"throughBtn\">I'm through it. Thank You, Lord</button>\n  </div>\n  <div class=\"music-hint\" id=\"musicHint\" hidden>Tap anywhere to start the music</div>\n</div>\n\n<!-- ============ SHEET ============ -->\n<div class=\"scrim\" id=\"scrim\" hidden><div class=\"sheet\" id=\"sheet\"></div></div>\n<audio id=\"worshipAudio\" playsinline webkit-playsinline preload=\"auto\"></audio>\n";
  document.querySelectorAll("style,link[rel=stylesheet]:not(#alongside-fonts)").forEach(function(n){n.remove();});
  if(!document.getElementById("alongside-fonts")){ var lk=document.createElement("link"); lk.id="alongside-fonts"; lk.rel="stylesheet"; lk.href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"; document.head.appendChild(lk); }
  var st=document.createElement("style"); st.id="alongside-css"; st.textContent=CSS; document.head.appendChild(st);
  document.body.innerHTML=MARKUP;
  var vp=document.querySelector('meta[name=viewport]');
  if(vp) vp.setAttribute("content","width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover");
})();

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
var NAMES={a:"TJ",b:"James"};   /* only two people ever use Alongside */
function roleName(role){ return NAMES[role]||""; }
function otherRole(role){ return role==="a"?"b":"a"; }
function knownRoles(){ return (dev&&dev.code)?["a","b"]:[]; }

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
function loadProfiles(){return sb.from("profiles").select("id,name,pair_id,role,last_read").then(function(res){
  if(res&&res.error){ return sb.from("profiles").select("id,name,pair_id,role").then(applyProfiles); }
  applyProfiles(res);
});}
function applyProfiles(res){
  dev=dev||{names:{}}; dev.names=dev.names||{};
  (res.data||[]).forEach(function(p){
    if(p.id===myUid){ if(p.name){state.meName=p.name; dev.names[myRole]=p.name;} if(p.last_read) state.myRead=+new Date(p.last_read); }
    else if(p.pair_id&&p.pair_id===myPairId){ state.themName=p.name||"Your mate"; state.themRead=p.last_read?+new Date(p.last_read):0; var orr=p.role||otherRole(myRole); dev.names[orr]=p.name||dev.names[orr]; }
  });
  saveDev();
}

/* ---------- read receipts ---------- */
var readTimer=null;
function markRead(){
  if(!state||!state.messages||curScreen!=="messages"||document.hidden||!myUid) return;
  var latest=0; state.messages.forEach(function(m){ if(m.from!=="me"&&m.time>latest) latest=m.time; });
  if(!latest||(state.myRead||0)>=latest) return;
  clearTimeout(readTimer);
  readTimer=setTimeout(function(){
    var now=new Date(); state.myRead=+now;
    sb.from("profiles").update({last_read:now.toISOString()}).eq("id",myUid).then(function(){},function(){});
  },400);
}
document.addEventListener("visibilitychange",function(){ if(!document.hidden) markRead(); });

function loadMessages(){return sb.from("messages").select("*").order("created_at").then(function(res){state.messages=(res.data||[]).map(mapMsg);});}
function loadStudies(){return sb.from("studies").select("*").order("created_at",{ascending:false}).then(function(res){state.studies=(res.data||[]).map(mapStudy);});}
function loadNotes(){return sb.from("notes").select("*").order("created_at",{ascending:false}).then(function(res){state.notes=(res.data||[]).map(mapNote);});}
function loadSuggestions(){return sb.from("suggestions").select("*").order("created_at",{ascending:false}).then(function(res){state.suggestions=(res.data||[]).map(mapSug);});}
function loadTemptations(){return sb.from("temptations").select("*").order("created_at",{ascending:false}).then(function(res){state.temptations=(res.data||[]).map(mapTemp);});}
function loadCounter(){
  return sb.from("counters").select("clean_since,updated_at").eq("user_id",myUid).then(function(res){
    var row=(res&&res.data&&res.data[0])||null;
    var cloudTs=(row&&row.clean_since)?+new Date(row.clean_since):null;
    var cloudAt=(row&&row.updated_at)?+new Date(row.updated_at):0;
    var loc=loadCounterLocal();
    if(loc&&loc.ts&&(!loc.synced)&&(loc.at>cloudAt||cloudTs==null)){
      state.meClean=loc.ts; pushCounter(loc.ts);          /* phone has a newer time the account never got: use it and save it */
    } else {
      state.meClean=cloudTs!=null?cloudTs:(loc&&loc.ts)||null;
      if(state.meClean!=null) saveCounterLocal(state.meClean,cloudTs!=null);
    }
  },function(){ var loc=loadCounterLocal(); state.meClean=loc&&loc.ts||null; });
}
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
/* counter: saved to the account AND on this phone, so it never resets */
function counterKey(){ return "alongside.counter."+(dev?dev.code:"x")+"."+curRole; }
function saveCounterLocal(ts,synced){ try{ localStorage.setItem(counterKey(),JSON.stringify({ts:ts,at:Date.now(),synced:!!synced})); }catch(e){} }
function loadCounterLocal(){ try{ return JSON.parse(localStorage.getItem(counterKey())); }catch(e){ return null; } }
function pushCounter(ts){
  return Cloud.setCounter(ts).then(function(r){
    if(r&&r.error) throw r.error;
    saveCounterLocal(ts,true);
  }).then(null,function(){ saveCounterLocal(ts,false); });
}
function setMyCounter(ts){ state.meClean=ts; saveCounterLocal(ts,false); renderHome(); pushCounter(ts); }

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
    .on("postgres_changes",{event:"*",schema:"public",table:"profiles"},function(){loadProfiles().then(function(){ renderHome(); if(curScreen==="messages") renderMessages(); });})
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
  {file:"song4.mp3",title:"God I'm Just Grateful"},
  {file:"song1.mp3",title:"Worship"},
  {file:"song2.mp3",title:"Worship"},
  {file:"song3.mp3",title:"Worship"},
  {file:"song5.mp3",title:"Worship"}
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
  el("lockTitle").textContent="Alongside";
  el("lockHint").textContent="For TJ and James. Enter your shared secret code. You only do this once on each phone.";
  var s=el("setup"); s.hidden=false;
  s.innerHTML=
    '<div><label for="su_code">Secret code</label><input id="su_code" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="20" style="text-transform:uppercase;letter-spacing:3px;text-align:center;font-size:20px"></div>'+
    '<button class="btn btn-primary btn-full" id="su_go">Continue</button>';
  var go=function(){
    var c=el("su_code").value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(c.length<6){ el("lockHint").textContent="The code needs at least 6 letters or numbers."; el("su_code").focus(); return; }
    connectCode(c);
  };
  el("su_go").onclick=go;
  el("su_code").addEventListener("keydown",function(e){if(e.key==="Enter")go();});
}
function connectCode(code){
  setBusy("Connecting…","One moment.");
  sb.auth.signInWithPassword({email:credEmail(code,"a"),password:credPwd(code,"a")}).then(function(res){
    if(res.error||!res.data||!res.data.user){ askCreate(code); return; }
    dev={code:code,names:{a:NAMES.a,b:NAMES.b}}; saveDev();
    return sb.auth.signOut().then(showPicker);
  }).catch(function(){ setupError(new Error("Couldn't reach the server. Check your internet."),"code"); });
}
function askCreate(code){
  lockMode="create"; hideLockPanels();
  el("lockTitle").textContent="New code";
  el("lockHint").textContent="Nothing uses "+code+" yet. Set Alongside up with this code for TJ and James? James then enters the same code on his phone.";
  var s=el("setup"); s.hidden=false;
  s.innerHTML='<button class="btn btn-primary btn-full" id="su_make">Set it up</button><button class="su-back" id="su_back">Back</button>';
  el("su_back").onclick=showSetupChoose;
  el("su_make").onclick=function(){ createBoth(code); };
}
function createBoth(code){
  setBusy("Setting up…","Making TJ's and James's profiles.");
  dev={code:code,names:{a:NAMES.a,b:NAMES.b}};
  setupName=NAMES.a;
  registerRole("a").then(function(){ setupName=NAMES.b; return registerRole("b"); })
    .then(function(){ saveDev(); return sb.auth.signOut(); })
    .then(function(){ myUid=null; myPairId=null; curRole=null; showPicker(); })
    .catch(function(e){ setupError(e,"code"); });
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
    myPairId=res.data&&res.data.pair_id;
    var want=NAMES[curRole||myRole];
    if(want&&res.data&&res.data.name!==want){ try{ sb.from("profiles").update({name:want}).eq("id",myUid).then(function(){},function(){}); }catch(e){} }
    return !!myPairId;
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
function doCreateSpace_unused(){
  setBusy("Creating your space…","One moment.");
  dev={code:newCode(),names:{}};
  registerRole("a")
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
  el("su_retry").onclick=showSetupChoose;
}

/* ---------- who-are-you picker (both profiles, on either phone) ---------- */
function avatar(name){ return (name&&name.trim()?name.trim()[0]:"?").toUpperCase(); }
function showPicker(){
  lockMode="pick"; curRole=null; myUid=null; myPairId=null; changingPin=false; hideLockPanels();
  el("lockTitle").textContent="Who's here?"; el("lockHint").textContent="";
  el("lockHint").textContent="Tap your profile, then enter your passcode.";
  var s=el("setup"); s.hidden=false;
  var same=roleName("a")&&roleName("b")&&roleName("a").trim().toLowerCase()===roleName("b").trim().toLowerCase();
  var html='<div class="profiles">';
  ["a","b"].forEach(function(role){
    var nm=roleName(role); if(!nm)return;
    html+='<button class="prof '+role+'" data-role="'+role+'"><span class="pa">'+esc(avatar(nm))+'</span><span class="pn">'+esc(nm)+'</span>'+
      '</button>';
  });
  html+='</div>';
  s.innerHTML=html;
  document.querySelectorAll(".prof").forEach(function(b){ b.onclick=function(){ var r=b.dataset.role; if(!tryBioUnlock(r)) beginEnterPin(r); }; });
}


/* ---------- Face ID / Touch ID (WebAuthn passkey on this phone) ---------- */
function bioKey(role){ return "alongside.bio."+(dev?dev.code:"x")+"."+role; }
function bioId(role){ try{ return localStorage.getItem(bioKey(role)); }catch(e){ return null; } }
function bioName(){
  var ua=navigator.userAgent||"";
  if(/iPhone|iPad|iPod/.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)){
    return Math.max(screen.width,screen.height)>=812?"Face ID":"Touch ID";
  }
  return "fingerprint";
}
var bioOk=null;
function bioAvailable(){
  if(bioOk!==null) return Promise.resolve(bioOk);
  if(!window.PublicKeyCredential||!PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable){ bioOk=false; return Promise.resolve(false); }
  return PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().then(function(v){ bioOk=!!v; return bioOk; },function(){ bioOk=false; return false; });
}
function rnd(n){ var a=new Uint8Array(n); crypto.getRandomValues(a); return a; }
function b64u(buf){ var s="",b=new Uint8Array(buf); for(var i=0;i<b.length;i++)s+=String.fromCharCode(b[i]); return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""); }
function unb64u(t){ t=t.replace(/-/g,"+").replace(/_/g,"/"); while(t.length%4)t+="="; var s=atob(t),a=new Uint8Array(s.length); for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i); return a; }
function enrollBio(role){
  return navigator.credentials.create({publicKey:{
    challenge:rnd(32),
    rp:{name:"Alongside"},
    user:{id:rnd(16),name:"alongside-"+roleName(role).toLowerCase(),displayName:"Alongside · "+roleName(role)},
    pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],
    authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"discouraged"},
    timeout:60000, attestation:"none"
  }}).then(function(c){ if(!c)throw new Error("none"); try{ localStorage.setItem(bioKey(role),b64u(c.rawId)); }catch(e){} return true; });
}
function removeBio(role){ try{ localStorage.removeItem(bioKey(role)); }catch(e){} }
/* must be called straight from the profile tap */
function tryBioUnlock(role){
  var id=bioId(role); if(!id||!navigator.credentials) return false;
  var p;
  try{ p=navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:"public-key",id:unb64u(id)}],userVerification:"required",timeout:60000}}); }
  catch(e){ return false; }
  setBusy(roleName(role),"Use "+bioName()+" to open");
  p.then(function(a){
    if(!a) throw new Error("none");
    setBusy("Alongside","Opening…");
    return sb.auth.signInWithPassword({email:credEmail(dev.code,role),password:credPwd(dev.code,role)});
  }).then(function(res){
    if(!res||res.error||!res.data||!res.data.user){ beginEnterPin(role); el("lockHint").textContent="Couldn't connect. Check your internet"; return; }
    var u=res.data.user; myUid=u.id; myRole=role; curRole=role;
    var stored=(u.user_metadata&&u.user_metadata.pin)||null;
    return afterAuth().then(function(){ if(!stored){ removeBio(role); beginSetPin(role); } else unlockLoaded(); });
  }).catch(function(){ beginEnterPin(role); el("lockHint").textContent="Enter your passcode instead"; });
  return true;
}
function offerBio(role){
  if(bioId(role)) return;
  try{ if(localStorage.getItem(bioKey(role)+".no")) return; }catch(e){}
  bioAvailable().then(function(ok){
    if(!ok||curRole!==role) return;
    var nm=bioName();
    openSheet('<h2>Open with '+nm+'?</h2><p class="small muted">Skip the passcode on this phone. Your passcode still works if '+nm+' doesn\u2019t.</p>'+
      '<div class="stack"><button class="btn btn-primary btn-full" id="f_bio">Use '+nm+'</button><button class="btn btn-ghost btn-full" id="f_nobio">Not now</button></div>');
    el("f_bio").onclick=function(){ enrollBio(role).then(function(){ closeSheet(); toast(nm+" is on 🙌"); },function(){ toast("That didn\u2019t work. Try again from settings"); }); };
    el("f_nobio").onclick=function(){ try{ localStorage.setItem(bioKey(role)+".no","1"); }catch(e){} closeSheet(); };
  });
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
    if(wasChanging){ el("lock").hidden=true; el("app").hidden=false; toast("Passcode updated"); } else { unlockLoaded(); setTimeout(function(){ offerBio(role); },2200); }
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
    afterAuth().then(function(){ if(!stored){ beginSetPin(role); } else { unlockLoaded(); setTimeout(function(){ offerBio(role); },2200); } });
  }).catch(function(){ failPin(role,"Couldn't connect — check your internet and try again"); });
}
function unlockLoaded(){
  setBusy("Alongside","Getting everything ready…");
  var show=function(){ el("lock").hidden=true; el("app").hidden=false; renderAll(); go("home"); startRealtime(); setTimeout(function(){ checkPush(); loadReminders(); },1500); };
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
var screens=["home","studies","notes","messages","temptations","reminders","detail"];
var curScreen="home";
var BACK_LABELS={studies:"Study",notes:"Journal",temptations:"Temptations",home:"Home",messages:"Chat"};
function go(name){
  if(name==="help"){openHelp();return;}
  curScreen=name;
  screens.forEach(function(s){var n=el("screen-"+s);if(n)n.hidden=(s!==name);});
  var tabName=({temptations:"home",resets:"home",detail:lastList==="temptations"||lastList==="resets"?"home":lastList})[name]||name;
  
  var sc=el("screen-"+name); if(sc&&name!=="messages") sc.scrollTop=0;
  if(name==="detail"){ var bl=el("backLabel"); if(bl) bl.textContent=BACK_LABELS[lastList]||"Back"; }
  if(name==="reminders"){ renderReminders(); loadReminders().then(renderReminders); }
  if(name==="messages"){ renderMessages(); try{ localStorage.setItem("alongside.seen."+curRole,Date.now()); }catch(e){} }
}
document.querySelectorAll("[data-home]").forEach(function(b){ b.onclick=function(){ go("home"); }; });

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
function mateName(){ return NAMES[otherRole(curRole||"a")]; }
function myName(){ return NAMES[curRole||"a"]; }
function renderHome(){
  var h=new Date().getHours();
  var part=h<5?"night":h<12?"morning":h<18?"afternoon":"evening";
  try{ el("todayDate").textContent=new Date().toLocaleDateString("en-GB",{weekday:"long"})+" "+part; }catch(e){}
  el("greetName").textContent="Hey "+myName();
  el("switchLbl").textContent=myName();
  var v=verseOfDay(); el("verseText").textContent="“"+v.t+"”"; el("verseRef").textContent=v.r;
  var mn=mateName();
  ["mateName","chatName"].forEach(function(id){ el(id).textContent=mn; });
  if(!tellSent) el("tellLbl").textContent="Ask "+mn+" to pray";
  ["mateAva","chatAva"].forEach(function(id){ var a=el(id); a.textContent=mn[0]; a.className="ava"+(curRole==="a"?" b":""); });
  var last=null; for(var i=state.messages.length-1;i>=0;i--){ if(state.messages[i].from==="them"||state.messages[i].from==="pray"){ last=state.messages[i]; break; } }
  el("mateLast").textContent=last?(last.from==="pray"?last.text:"“"+last.text+"”"):"Send "+mn+" a message";
  var seen=0; try{ seen=+localStorage.getItem("alongside.seen."+curRole)||0; }catch(e){}
  el("mateDot").hidden=!(last&&last.time>seen);
  if(state.meClean==null){
    el("meDays").textContent="0"; el("meUnit").textContent="days"; el("meNext").textContent="Tap to start your counter";
    el("meClock").textContent="00h 00m 00s"; el("slipLbl").textContent="Start my counter";
    if(clockTimer){clearInterval(clockTimer);clockTimer=null;}
  } else { el("slipLbl").textContent="I slipped"; startClock(); }
}
var clockTimer=null, tellSent=false;
function pad2(n){return (n<10?"0":"")+n;}
function tickClock(){
  if(state.meClean==null)return;
  var ms=Date.now()-state.meClean; if(ms<0)ms=0;
  var days=Math.floor(ms/86400000), rem=ms%86400000;
  var hh=Math.floor(rem/3600000), mm=Math.floor((rem%3600000)/60000), ss=Math.floor((rem%60000)/1000);
  el("meDays").textContent=days; el("meUnit").textContent=days===1?"day":"days";
  el("meClock").textContent=pad2(hh)+"h "+pad2(mm)+"m "+pad2(ss)+"s";
  var d=new Date(state.meClean), since="";
  try{
    var t=d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});
    var today=new Date().toDateString(), yd=new Date(Date.now()-86400000).toDateString();
    since=d.toDateString()===today?"today":d.toDateString()===yd?"yesterday":d.toLocaleDateString("en-GB",{day:"numeric",month:"short"});
    since="Since "+t+", "+since;
  }catch(e){}
  el("meNext").textContent=since;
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
/* ---------------- temptation kinds ---------------- */
var TEMPT_KINDS=[
  {k:"phone",label:"Something on my phone",icon:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'},
  {k:"person",label:"Something someone did",icon:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-3.6 3.8-5.5 7-5.5s6 1.9 7 5.5"/>'},
  {k:"saw",label:"Someone I saw",icon:'<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'},
  {k:"other",label:"Something else",icon:'<circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/>'}
];
function kindOf(k){ for(var i=0;i<TEMPT_KINDS.length;i++) if(TEMPT_KINDS[i].k===k) return TEMPT_KINDS[i]; return null; }
/* stored as "[phone] what specifically" in the what field */
function parseWhat(w){ var m=/^\[(\w+)\]\s*([\s\S]*)$/.exec(w||""); return (m&&kindOf(m[1]))?{kind:m[1],text:m[2]}:{kind:null,text:w||""}; }
function packWhat(kind,text){ return kind?"["+kind+"] "+text:text; }
function kindPickerHtml(sel){
  return '<div class="field"><label>What was it?</label><div class="kinds" id="f_kinds">'+TEMPT_KINDS.map(function(o){
    return '<button type="button" class="kind" data-k="'+o.k+'" aria-pressed="'+(o.k===sel)+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+o.icon+'</svg><span>'+o.label+'</span></button>';
  }).join('')+'</div></div>';
}
function wireKinds(){
  var sel=null; document.querySelectorAll("#f_kinds .kind").forEach(function(b){
    if(b.getAttribute("aria-pressed")==="true") sel=b.dataset.k;
    b.onclick=function(){ document.querySelectorAll("#f_kinds .kind").forEach(function(x){ x.setAttribute("aria-pressed",x===b?"true":"false"); }); el("f_kinds").classList.remove("need"); };
  });
  return function(){ var on=document.querySelector('#f_kinds .kind[aria-pressed="true"]'); return on?on.dataset.k:null; };
}

function renderTemptations(){
  var lock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="width:15px;height:15px;flex:none"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
  el("tempPrivacy").innerHTML=lock+'<span>Only you can see this. '+esc(mateName())+' can\u2019t.</span>';
  var list=el("tempList");list.innerHTML="";
  if(!state.temptations.length){list.innerHTML=emptyState("Nothing here yet","Name what pulls at you. Bringing it into the light is the first blow against it.");return;}
  state.temptations.slice().sort(function(a,b){return b.date-a.date;}).forEach(function(t){
    var b=document.createElement("button");b.className="item";
    var pw=parseWhat(t.what), kd=kindOf(pw.kind);
    b.innerHTML='<div class="passage" style="font-size:15px">'+esc(pw.text)+'</div>'+
      '<div class="meta">'+(kd?'<span class="badge gold">'+esc(kd.label)+'</span>':'<span class="badge private">'+lock+'Private</span>')+'<span class="xsmall faint">'+fmtTime(t.date)+'</span>'+
      '</div>'+
      '<div class="excerpt">'+esc(t.plan||t.prayer||"")+'</div>';
    b.onclick=function(){openTemptation(t.id);};
    list.appendChild(b);
  });
}
function openTemptation(id){
  var t=state.temptations.find(function(x){return x.id===id;});if(!t)return;
  lastList="temptations";
  el("detailContent").innerHTML=
    '<p class="eyebrow">'+(kindOf(parseWhat(t.what).kind)?esc(kindOf(parseWhat(t.what).kind).label)+' · ':'')+fmtTime(t.date)+' · private</p>'+
    '<h1 style="font-size:23px;margin:4px 0 18px">'+esc(parseWhat(t.what).text)+'</h1>'+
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
    '<h2>'+(ed?"Edit":"Add a temptation")+'</h2>'+
    '<p class="small muted">Honest, and just for you. Naming it is the first step to beating it.</p>'+
    kindPickerHtml(parseWhat(t.what).kind)+
    '<div class="field"><label for="f_what">What specifically tempted you?</label><textarea id="f_what">'+esc(parseWhat(t.what).text)+'</textarea></div>'+
    '<div class="field"><label>A prayer against it</label><textarea id="f_prayer">'+esc(t.prayer||"")+'</textarea></div>'+
    '<div class="field"><label>How you\u2019ll remove or guard against it</label><textarea id="f_plan">'+esc(t.plan||"")+'</textarea></div>'+
    '<div class="row" style="margin-top:18px;gap:10px"><button class="btn btn-primary btn-full" id="f_save">'+(ed?"Save":"Add")+'</button><button class="btn btn-ghost" id="f_cancel">Cancel</button></div>'
  );
  el("f_cancel").onclick=closeSheet;
  var getKind=wireKinds();
  el("f_save").onclick=function(){
    var what=el("f_what").value.trim(), kind=getKind();
    if(!kind){ el("f_kinds").classList.add("need"); return; }
    if(!what){el("f_what").focus();return;}
    var o={what:packWhat(kind,what),prayer:el("f_prayer").value.trim(),plan:el("f_plan").value.trim()};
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
function renderResets(){}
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
      var tick="";
      if(m.from==="me"){ var seen=(state.themRead||0)>=m.time; tick='<span class="ticks'+(seen?' seen':'')+'" aria-label="'+(seen?'Seen':'Sent')+'"><svg viewBox="0 0 20 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(seen?'<path d="M1 6.5l3.2 3.2L11 2.5"/><path d="M8.5 9.7L15.5 2.5"/>':'<path d="M3 6.5l3.2 3.2L13 2.5"/>')+'</svg></span>'; }
      d.innerHTML=esc(m.text)+'<div class="t">'+tm+tick+'</div>';}
    t.appendChild(d);
  });
  var lastMine=null; state.messages.forEach(function(m){ if(m.from==="me") lastMine=m; });
  if(lastMine&&(state.themRead||0)>=lastMine.time&&t.lastChild&&t.lastChild.classList&&t.lastChild.classList.contains("me")){
    var sl=document.createElement("div"); sl.className="seenline";
    try{ sl.textContent="Seen "+new Date(state.themRead).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}); }catch(e){ sl.textContent="Seen"; }
    t.appendChild(sl);
  }
  markRead();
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
  var cur=state.meClean||Date.now();
  var loc=function(ts){ var d=new Date(ts); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,16); };
  openSheet('<h2>When did it start?</h2><p class="small muted">Pick the exact day and time your counter should count from.</p>'+
    '<div class="field"><label for="f_date">Date and time</label><input type="datetime-local" id="f_date" value="'+loc(cur)+'" max="'+loc(Date.now())+'"></div>'+
    '<div class="stack"><button class="btn btn-primary btn-full" id="f_now">Start from right now</button></div>'+
    '<div class="row"><button id="f_cancel">Cancel</button><button id="f_save">Save</button></div>');
  el("f_cancel").onclick=closeSheet;
  el("f_now").onclick=function(){ closeSheet(); setMyCounter(Date.now()); };
  el("f_save").onclick=function(){
    var v=el("f_date").value; if(!v)return;
    var ts=new Date(v).getTime(); if(isNaN(ts))return; if(ts>Date.now())ts=Date.now();
    closeSheet(); setMyCounter(ts);
  };
}
function resetSheet(){
  openSheet('<h2>I slipped</h2>'
    +'<p class="small muted">No shame here. Getting back up is the whole point. “The godly may trip seven times, but they get up again.” Proverbs 24:16. Only you can see this.</p>'
    +kindPickerHtml(null)
    +'<div class="field"><label for="f_tempted">What specifically tempted you?</label><textarea id="f_tempted" style="min-height:76px"></textarea></div>'
    +'<div class="field"><label for="f_improve">How will you guard against it next time? (optional)</label><textarea id="f_improve" style="min-height:76px"></textarea></div>'
    +'<div class="stack"><button class="btn btn-primary btn-full" id="f_save">Save and start again</button>'
    +'<button class="link-btn" id="f_date2" style="align-self:center">It happened at a different time</button></div>');
  el("f_date2").onclick=function(){closeSheet();setDateSheet('me');};
  var getKind=wireKinds();
  el("f_save").onclick=function(){
    var t=el("f_tempted").value.trim(),w="",im=el("f_improve").value.trim(), kind=getKind();
    if(!kind){ el("f_kinds").classList.add("need"); el("f_kinds").scrollIntoView({block:"center",behavior:"smooth"}); return; }
    if(!t){ el("f_tempted").focus(); el("f_tempted").style.borderColor="var(--amber)"; return; }
    t=packWhat(kind,t);
    var o={what:t,prayer:w,plan:im};
    state.resets.push({id:uid(),what:t,improve:im,prayer:w,date:Date.now()}); savePriv();
    state.temptations.unshift({id:uid(),what:t,prayer:w,plan:im,date:Date.now()});
    Cloud.addTemptation(o).then(loadTemptations).then(renderTemptations).catch(function(){});
    closeSheet(); setMyCounter(Date.now()); renderTemptations();
    toast("Counter restarted. Keep going 💪");
  };
}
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
  if(curRole==="b") sendMsg("🙏 Reached for help and came through it. Thank you for being in my corner.","me");   /* only James's tap tells TJ */
  closeHelp(); go("home"); toast("Well done. God is faithful 🙏");
};
el("tellBtn").onclick=function(){
  if(tellSent)return; tellSent=true; buzz();
  sendMsg(myName()+" needs prayer right now 🙏","pray");
  el("tellLbl").textContent=mateName()+" has been asked to pray 🙏";
  setTimeout(function(){ tellSent=false; el("tellLbl").textContent="Ask "+mateName()+" to pray"; },6000);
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
  var t=el("trackTitle"); if(t) t.textContent=playing?(TRACKS[trackIndex].title==="Worship"?"Worship playing":TRACKS[trackIndex].title):"Worship";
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
  var dark=true;
  document.documentElement.classList.toggle("dark",dark);
  var m=document.querySelector('meta[name="theme-color"]'); if(m) m.setAttribute("content","#0D1220");
  return pref;
}
applyTheme();
try{ window.matchMedia("(prefers-color-scheme:dark)").addEventListener("change",applyTheme); }catch(e){}

/* ---------------- settings / profile ---------------- */
var ICON_CHEV='<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>';
function gi(bg,path){ return '<span class="gi" style="background:'+bg+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg></span>'; }
function settingsSheet(){
  var nm=myName();
  openSheet(
    '<div class="settings-head"><span class="ava'+(curRole==="b"?" b":"")+'" style="width:76px;height:76px;font-size:32px">'+esc(nm[0])+'</span><div class="nm">'+esc(nm)+'</div></div>'+
    '<div class="group">'+
      '<button class="grow-row" id="st_pin">'+gi("#4E5FBF",'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>')+'<span class="gt grow">Change my passcode</span>'+ICON_CHEV+'</button>'+
      '<div class="al-row" id="st_bio_row" hidden><div class="grow"><b id="st_bio_lbl">Open with Face ID</b><span>On this phone only</span></div><button class="switch" role="switch" id="st_bio" aria-checked="'+(!!bioId(curRole))+'" aria-label="On or off"></button></div>'+
      '<button class="grow-row" id="st_clear">'+gi("#B5792C",'<path d="M4 12a8 8 0 1014-5.3"/><path d="M18 3v4h-4"/>')+'<span class="grow"><span class="gt" style="display:block">Clear my passcode</span><span class="gs" style="display:block">Signs out. Next time this profile is opened, a new passcode is chosen.</span></span>'+ICON_CHEV+'</button>'+
      '<button class="grow-row" id="st_lock">'+gi("#5D6963",'<path d="M16 17l5-5-5-5M21 12H9M12 21H5V3h7"/>')+'<span class="gt grow">Switch profile</span>'+ICON_CHEV+'</button>'+
    '</div>'
  );
  el("st_pin").onclick=function(){ closeSheet(); changingPin=true; el("app").hidden=true; el("lock").hidden=false; beginSetPin(curRole); };
  el("st_clear").onclick=handOverSheet;
  bioAvailable().then(function(ok){ var row=el("st_bio_row"); if(!row||!ok) return; row.hidden=false; el("st_bio_lbl").textContent="Open with "+bioName();
    el("st_bio").onclick=function(){ var sw=this, on=sw.getAttribute("aria-checked")!=="true";
      if(on){ enrollBio(curRole).then(function(){ sw.setAttribute("aria-checked","true"); toast(bioName()+" is on 🙌"); },function(){ toast("That didn\u2019t work. Try again"); }); }
      else { removeBio(curRole); sw.setAttribute("aria-checked","false"); toast(bioName()+" is off"); } }; });
  el("st_lock").onclick=function(){ closeSheet(); lockApp(); };
}
function handOverSheet(){
  openSheet('<h2>Clear your passcode?</h2><p class="small muted">The passcode on <b>'+esc(myName())+'</b> will be cleared and you\u2019ll be signed out. Next time this profile is opened, a new passcode is chosen. Use this if someone else set it up.</p>'+
    '<div class="stack"><button class="btn btn-primary btn-full" id="f_go">Clear passcode and sign out</button><button class="btn btn-ghost btn-full" id="f_back">Cancel</button></div>');
  el("f_back").onclick=settingsSheet;
  el("f_go").onclick=function(){
    el("f_go").textContent="Clearing…";
    sb.auth.updateUser({data:{pin:null}}).then(function(){ removeBio(curRole); closeSheet(); lockApp(); }).catch(function(){ toast("Couldn't reach the server. Try again"); });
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
el("switchBtn").onclick=lockApp;
el("mateCard").onclick=function(){ go("messages"); };
el("tempTile").onclick=function(){ go("temptations"); };
el("daysTile").onclick=function(){ if(state.meClean==null) setDateSheet("me"); else go("temptations"); };
el("slipBtn").onclick=function(){ if(state.meClean==null) setDateSheet("me"); else resetSheet(); };
el("addTemp").onclick=function(){temptationSheet(null);};
el("tempBack").onclick=function(){go("home");};
el("msgSend").onclick=function(){var v=el("msgInput").value;el("msgInput").value="";el("msgInput").style.height="auto";sendMsg(v,"me");};
el("msgInput").addEventListener("input",function(){this.style.height="auto";this.style.height=Math.min(120,this.scrollHeight)+"px";});
el("msgInput").addEventListener("focus",function(){ setTimeout(function(){ var t=el("thread"); if(t)t.scrollTop=t.scrollHeight; },350); });
var lastList="home";
el("detailBack").onclick=function(){go(lastList);};
document.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){go(b.dataset.go);};});


/* ===================== NOTIFICATIONS + REMINDERS ===================== */
var FN_URL=SB_URL+"/functions/v1/push";
var reminders=[], pushKey=null, pushState="unknown";   /* unknown | unsupported | needs-install | off | denied | on */
var DAY_LETTERS=["S","M","T","W","T","F","S"], DAY_NAMES=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
var ICON_BELL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 0112 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 004 0"/></svg>';
function myTz(){ try{ return Intl.DateTimeFormat().resolvedOptions().timeZone||"Europe/London"; }catch(e){ return "Europe/London"; } }
function isStandalone(){ return window.navigator.standalone===true || (window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches); }
function isIOS(){ return /iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1); }
function b64ToBytes(b){ var p="=".repeat((4-b.length%4)%4), s=atob((b+p).replace(/-/g,"+").replace(/_/g,"/")), a=new Uint8Array(s.length); for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i); return a; }
function fetchPushKey(){
  if(pushKey) return Promise.resolve(pushKey);
  return fetch(FN_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"key"})})
    .then(function(r){ return r.json(); }).then(function(j){ if(!j.publicKey) throw new Error("no key"); pushKey=j.publicKey; return pushKey; });
}
function swReg(){ return navigator.serviceWorker.register("sw.js").then(function(){ return navigator.serviceWorker.ready; }); }
function pushOwnerKey(){ return "alongside.pushowner."+(dev?dev.code:"x"); }
function pushOwner(){ try{ return localStorage.getItem(pushOwnerKey()); }catch(e){ return null; } }
function checkPush(){
  if(!("serviceWorker" in navigator)||!("PushManager" in window)||!("Notification" in window)){
    pushState=(isIOS()&&!isStandalone())?"needs-install":"unsupported"; return Promise.resolve(pushState);
  }
  if(isIOS()&&!isStandalone()){ pushState="needs-install"; return Promise.resolve(pushState); }
  if(Notification.permission==="denied"){ pushState="denied"; return Promise.resolve(pushState); }
  return swReg().then(function(reg){ return reg.pushManager.getSubscription(); }).then(function(sub){
    var mine=pushOwner()===curRole;
    pushState=(sub&&Notification.permission==="granted"&&mine)?"on":"off";
    if(sub&&pushState==="on") saveSub(sub);       /* only the person who turned them on here */
    return pushState;
  }).catch(function(){ pushState="off"; return pushState; });
}
function saveSub(sub){
  var j=sub.toJSON();
  return sb.from("push_subs").upsert({endpoint:j.endpoint,user_id:myUid,p256dh:j.keys.p256dh,auth:j.keys.auth},{onConflict:"endpoint,user_id"}).then(function(r){ if(r&&r.error)throw r.error; });
}
function turnOnPush(){
  var btn=el("pushOn"); if(btn){ btn.disabled=true; btn.textContent="Turning on…"; }
  var perm=Notification.requestPermission();            /* must be first, inside the tap */
  Promise.resolve(perm).then(function(p){
    if(p!=="granted"){ pushState=(p==="denied")?"denied":"off"; throw new Error("perm"); }
    return Promise.all([swReg(),fetchPushKey()]);
  }).then(function(r){
    var reg=r[0], key=r[1];
    return reg.pushManager.getSubscription().then(function(old){
      return old||reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64ToBytes(key)});
    });
  }).then(function(sub){ return saveSub(sub); }).then(function(){
    try{ localStorage.setItem(pushOwnerKey(),curRole); }catch(e){}
    pushState="on"; ensureDefaults(); toast("Notifications are on 🙌"); renderReminders();
  }).catch(function(e){
    if(!(e&&e.message==="perm")) toast("Couldn't turn them on. Try again in a moment");
    renderReminders();
  });
}
function sendTestPush(){
  sb.auth.getSession().then(function(r){
    var tok=r&&r.data&&r.data.session&&r.data.session.access_token;
    return fetch(FN_URL,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+tok},body:JSON.stringify({type:"test"})});
  }).then(function(r){ return r.json(); }).then(function(j){
    toast(j&&j.sent?"Test sent. Lock your phone to see it":"Couldn't send a test yet");
  }).catch(function(){ toast("Couldn't send a test yet"); });
}

function loadReminders(){
  return sb.from("reminders").select("*").order("created_at").then(function(r){ if(r&&!r.error) reminders=r.data||[]; },function(){});
}
function remOf(kind){ for(var i=0;i<reminders.length;i++) if(reminders[i].kind===kind) return reminders[i]; return null; }
function upsertRem(o){
  o.user_id=myUid; o.tz=myTz();
  var q=o.id?sb.from("reminders").update(o).eq("id",o.id).select():sb.from("reminders").insert(o).select();
  return q.then(function(r){ if(r&&r.error)throw r.error; return loadReminders(); }).then(renderReminders)
    .then(null,function(){ toast("Couldn't save. Check your connection"); });
}
function delRem(id){ return sb.from("reminders").delete().eq("id",id).then(function(){ return loadReminders(); }).then(renderReminders,function(){}); }
function ensureDefaults(){
  loadReminders().then(function(){
    var jobs=[];
    if(!remOf("checkin")) jobs.push(sb.from("reminders").insert({user_id:myUid,kind:"checkin",label:"Daily check-in",at_time:"21:00",tz:myTz(),enabled:true}).then(function(){},function(){}));
    if(!remOf("milestones")) jobs.push(sb.from("reminders").insert({user_id:myUid,kind:"milestones",label:"Milestones",tz:myTz(),enabled:true}).then(function(){},function(){}));
    return Promise.all(jobs);
  }).then(loadReminders).then(renderReminders);
}
function daysText(d){
  d=d||"0123456";
  if(d.length===7) return "Every day";
  if(d==="12345") return "Weekdays";
  if(d==="06"||d==="60") return "Weekends";
  return d.split("").map(function(c){ return DAY_NAMES[+c]; }).join(", ");
}
function fmtClock(t){ return t||"--:--"; }

function renderReminders(){
  var st=el("notifStatus"); if(!st) return;
  var card;
  if(pushState==="on"){
    card='<div class="notif-card on"><div class="nc-top"><span class="nc-ico">'+ICON_BELL+'</span><div class="grow"><b>Notifications are on</b><p>This phone will get your alerts and reminders.</p></div></div><button class="btn btn-ghost btn-full" id="pushTest">Send me a test</button></div>';
  } else if(pushState==="needs-install"){
    card='<div class="notif-card"><div class="nc-top"><span class="nc-ico">'+ICON_BELL+'</span><div class="grow"><b>Open Alongside from your Home Screen</b><p>iPhone only allows notifications for apps on the Home Screen. In Safari tap Share, then Add to Home Screen, then open it from there.</p></div></div></div>';
  } else if(pushState==="denied"){
    card='<div class="notif-card"><div class="nc-top"><span class="nc-ico">'+ICON_BELL+'</span><div class="grow"><b>Notifications are blocked</b><p>Turn them on in Settings › Notifications › Alongside, then come back here.</p></div></div></div>';
  } else if(pushState==="unsupported"){
    card='<div class="notif-card"><div class="nc-top"><span class="nc-ico">'+ICON_BELL+'</span><div class="grow"><b>Not available on this phone</b><p>Notifications need iOS 16.4 or later. Check Settings › General › Software Update.</p></div></div></div>';
  } else {
    var other=pushOwner()&&pushOwner()!==curRole?roleName(pushOwner()):null;
    card='<div class="notif-card"><div class="nc-top"><span class="nc-ico">'+ICON_BELL+'</span><div class="grow"><b>Turn on notifications</b><p>'+(other?'This phone gets '+esc(other)+'\u2019s notifications. Only turn them on here if this is '+esc(myName())+'\u2019s phone.':'Get messages, prayer requests and your reminders, even when the app is closed.')+'</p></div></div><button class="btn btn-primary btn-full" id="pushOn">Turn on notifications</button></div>';
  }
  st.innerHTML=card;
  if(el("pushOn")) el("pushOn").onclick=turnOnPush;
  if(el("pushTest")) el("pushTest").onclick=sendTestPush;

  var ci=remOf("checkin"), ms=remOf("milestones"), mn=mateName();
  var sw=function(id,on){ return '<button class="switch" role="switch" id="'+id+'" aria-checked="'+(!!on)+'" aria-label="On or off"></button>'; };
  el("alertGroup").innerHTML=
    '<div class="al-row"><div class="grow"><b>Messages and prayer</b><span>When '+esc(mn)+' messages you or asks you to pray</span></div><span class="xsmall faint">Always on</span></div>'+
    '<div class="al-row"><div class="grow"><b>Daily check-in</b><span>A nudge to check in, with today\u2019s verse</span></div>'+
      '<input type="time" class="al-time" id="ciTime" value="'+esc(ci&&ci.at_time||"21:00")+'" aria-label="Check-in time">'+sw("ciSw",ci?ci.enabled:false)+'</div>'+
    '<div class="al-row"><div class="grow"><b>Milestones</b><span>When you reach 7 days, 14 days and so on</span></div>'+sw("msSw",ms?ms.enabled:false)+'</div>';
  el("ciSw").onclick=function(){ var on=this.getAttribute("aria-checked")!=="true"; this.setAttribute("aria-checked",on);
    upsertRem(ci?{id:ci.id,enabled:on,at_time:el("ciTime").value||"21:00"}:{kind:"checkin",label:"Daily check-in",at_time:el("ciTime").value||"21:00",enabled:on}); };
  el("ciTime").onchange=function(){ var v=this.value; if(!v)return; upsertRem(ci?{id:ci.id,at_time:v,last_sent_on:null}:{kind:"checkin",label:"Daily check-in",at_time:v,enabled:true}); };
  el("msSw").onclick=function(){ var on=this.getAttribute("aria-checked")!=="true"; this.setAttribute("aria-checked",on);
    upsertRem(ms?{id:ms.id,enabled:on}:{kind:"milestones",label:"Milestones",enabled:on}); };

  var list=el("remList"); list.innerHTML="";
  var mine=reminders.filter(function(r){ return r.kind==="custom"; }).sort(function(a,b){ return (a.at_time||"").localeCompare(b.at_time||""); });
  if(!mine.length){ list.innerHTML='<p class="small muted" style="padding:2px 4px">None yet. Add your own, like reading your Bible at 3pm.</p>'; }
  mine.forEach(function(r){
    var row=document.createElement("div"); row.className="rem"+(r.enabled?"":" off");
    row.innerHTML='<span class="r-time">'+esc(fmtClock(r.at_time))+'</span><button class="grow" style="text-align:left" data-edit><span class="r-lbl">'+esc(r.label||"Reminder")+'</span><span class="r-days">'+esc(daysText(r.days))+'</span></button>'+sw("rs_"+r.id,r.enabled);
    row.querySelector("[data-edit]").onclick=function(){ reminderSheet(r); };
    row.querySelector(".switch").onclick=function(){ var on=this.getAttribute("aria-checked")!=="true"; this.setAttribute("aria-checked",on); upsertRem({id:r.id,enabled:on}); };
    list.appendChild(row);
  });
}

function reminderSheet(r){
  var ed=!!r; r=r||{label:"",at_time:"15:00",days:"0123456"};
  var days=(r.days||"0123456");
  openSheet('<h2>'+(ed?"Edit reminder":"New reminder")+'</h2>'+
    '<div class="field"><label for="f_rlabel">Remind me to…</label><input id="f_rlabel" value="'+esc(r.label||"")+'" maxlength="80"></div>'+
    '<div class="field"><label for="f_rtime">Time</label><input type="time" id="f_rtime" value="'+esc(r.at_time||"15:00")+'"></div>'+
    '<div class="field"><label>Days</label><div class="daypick" id="f_rdays">'+[1,2,3,4,5,6,0].map(function(d){
      return '<button type="button" data-d="'+d+'" aria-pressed="'+(days.indexOf(String(d))>=0)+'" aria-label="'+DAY_NAMES[d]+'">'+DAY_LETTERS[d]+'</button>'; }).join('')+'</div></div>'+
    (ed?'<div class="stack"><button class="btn btn-ghost btn-full" id="f_rdel" style="color:var(--red)">Delete reminder</button></div>':'')+
    '<div class="row"><button id="f_cancel">Cancel</button><button id="f_save">'+(ed?"Save":"Add")+'</button></div>');
  document.querySelectorAll("#f_rdays button").forEach(function(b){ b.onclick=function(){ b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true"); }; });
  el("f_cancel").onclick=closeSheet;
  if(ed) el("f_rdel").onclick=function(){ closeSheet(); delRem(r.id); };
  el("f_save").onclick=function(){
    var label=el("f_rlabel").value.trim(), t=el("f_rtime").value;
    var d=[].slice.call(document.querySelectorAll('#f_rdays button[aria-pressed="true"]')).map(function(b){ return b.dataset.d; }).sort().join("");
    if(!label){ el("f_rlabel").focus(); return; }
    if(!t){ el("f_rtime").focus(); return; }
    if(!d){ toast("Pick at least one day"); return; }
    closeSheet();
    upsertRem(ed?{id:r.id,label:label,at_time:t,days:d,last_sent_on:null}:{kind:"custom",label:label,at_time:t,days:d,enabled:true});
    if(pushState!=="on") toast("Saved. Turn on notifications to get it");
  };
  if(!ed) setTimeout(function(){ try{ el("f_rlabel").focus(); }catch(e){} },350);
}
el("bellBtn").onclick=function(){ go("reminders"); checkPush().then(renderReminders); };
el("addRem").onclick=function(){ reminderSheet(null); };

/* ---------------- render all ---------------- */
function renderAll(){renderHome();renderStudies();renderNotes();renderMessages();renderTemptations();}

el("secretSpot").onclick=onSecret;
el("recoverySubmit").onclick=onRecoverySubmit;
el("recoveryInput").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();onRecoverySubmit();}});

initLock();
