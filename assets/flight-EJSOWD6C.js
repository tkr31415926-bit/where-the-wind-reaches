(()=>{var et=["assets/0-efe9e466d313.mp3","assets/1-7e6763381651.mp3","assets/2-a08c00f9db96.mp3","assets/3-71ef13d9eed6.mp3","assets/4-314f219d4c41.mp3"];var pt=globalThis.matchMedia?.("(pointer: coarse)").matches||globalThis.navigator?.maxTouchPoints>0&&!globalThis.matchMedia?.("(pointer: fine)").matches,Dn=n=>document.getElementById(n),Zi=(n,e,t)=>Math.max(e,Math.min(t,n)),ta=n=>Math.atan2(Math.sin(n),Math.cos(n)),na=n=>n*n*n*(10+n*(6*n-15)),qr=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+n+"</svg>",uf=qr('<path fill="currentColor" d="M6 4h4v16H6zm8 0h4v16h-4z"/>'),Qm=qr('<path fill="currentColor" d="M7 3.8 20 12 7 20.2z"/>'),e0=qr('<path stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M3 7h18M3 17h18"/><g fill="currentColor"><circle cx="9" cy="7" r="3"/><circle cx="16" cy="17" r="3"/></g>'),ff=qr('<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" d="m5 15 7-7 7 7"/>'),t0=`
html,body{overscroll-behavior:none}
body{height:100vh;height:100dvh;-webkit-tap-highlight-color:transparent}
canvas{height:100%;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
#hud,#lift,#stick,#guide,#abortRender{position:fixed;color:#fff;user-select:none;-webkit-user-select:none}
#hud,#lift{display:flex;gap:10px;right:max(18px,env(safe-area-inset-right));opacity:0;pointer-events:none;transition:opacity .65s}
#hud{top:max(18px,env(safe-area-inset-top))}
#lift{flex-direction:column;bottom:max(36px,calc(9dvh + env(safe-area-inset-bottom)))}
#hud button,#lift button,#stick,#guide,#abortRender{border:1px solid #ffffff55;background:rgba(19,49,65,.32);box-shadow:0 3px 18px #1635541a;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
#hud button,#lift button{display:grid;place-items:center;width:44px;height:44px;padding:0;border-radius:50%;color:white;touch-action:none}
#hud button:active,#lift button:active{background:#18415c99;transform:scale(.96)}
#hud svg,#lift svg{width:20px;height:20px;pointer-events:none}
#down svg{transform:rotate(180deg)}
#hud.visible,#hud:focus-within,#lift.visible{opacity:1;pointer-events:auto;transition-duration:.2s}
#stick{width:98px;height:98px;margin:-49px;border-radius:50%;pointer-events:none;opacity:0;background:rgba(255,255,255,.09);transition:opacity .42s}
#stick.active{opacity:1;transition-duration:.12s}
#stick>i{position:absolute;left:50%;top:50%;width:36px;height:36px;border-radius:50%;margin:-18px;background:#ffffff80;box-shadow:0 1px 12px #1c37492b}
#guide{pointer-events:none;bottom:max(8dvh,calc(20px + env(safe-area-inset-bottom)));left:50%;transform:translate(-50%,6px);border-radius:24px;line-height:1.75;letter-spacing:.05em;padding:9px 20px;text-shadow:0 1px 5px #0f37579e;max-width:90vw;width:max-content;text-align:center;opacity:0;font-size:13px;transition:opacity .65s,transform .65s}
#guide.visible{opacity:1;transform:translate(-50%,0)}
#menu{z-index:2;right:max(12px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));max-height:calc(100dvh - max(12px,env(safe-area-inset-top)) - max(12px,env(safe-area-inset-bottom)));max-width:calc(100vw - 24px - env(safe-area-inset-left) - env(safe-area-inset-right));overscroll-behavior:contain}
#status{width:max-content;pointer-events:none}
#abortRender{top:max(14px,env(safe-area-inset-top));right:max(14px,env(safe-area-inset-right));border-radius:22px;padding:10px 18px}
#screen{width:100%;margin-top:10px}
#hud[hidden],#lift[hidden],#guide[hidden],#stick[hidden],#abortRender[hidden]{display:none}
@media(pointer:coarse),(max-width:500px),(max-height:480px){
#menu{padding:16px;font-size:13px;background:rgba(14,35,51,.87)}
#menu button,#menu select,#menu input{min-height:40px;padding:6px 7px}
#menu input[type=number]{font-size:16px}
#menu h1{font-size:23px;margin-bottom:9px}
#menu #close{width:40px;padding:0}
#menu .row{gap:3px;flex-wrap:wrap}
#guide{font-size:12px;padding:8px 16px}
}`;function df({camera:n,film:e,paused:t,toggleMenu:i,locked:s,cancel:r,zoom:o,ground:a,limit:c=460,ceiling:l=180,reading:h=()=>!1,guideOnOpen:u=!0}){let f=Dn("view"),d=Dn("menu");document.head.appendChild(document.createElement("style")).textContent=t0,f.insertAdjacentHTML("afterend",'<div id="hud"><button id="settings" aria-label="\u65C5\u884C\u8BBE\u7F6E">'+e0+'</button><button id="pause" aria-label="\u6682\u505C\u63A2\u7D22">'+uf+'</button></div><div id="stick"><i></i></div><div id="lift" hidden><button id="up" aria-label="\u4E0A\u5347">'+ff+'</button><button id="down" aria-label="\u4E0B\u964D">'+ff+'</button></div><div id="guide" role="status"></div><button id="abortRender" hidden>\u53D6\u6D88\u5BFC\u51FA</button>');let g=Dn("hud"),v=Dn("lift"),m=Dn("stick"),p=Dn("guide"),x="\u53F3\u4FA7\u6ED1\u52A8\u73AF\u89C6\u3000\u53CC\u6307\u7F29\u653E<br>\u6682\u505C\u540E\u5DE6\u4FA7\u79FB\u52A8\u3000\u53F3\u4E0B\u89D2\u5347\u964D",_="\u62D6\u52A8\u73AF\u89C6\u3000\u6EDA\u8F6E\u53D8\u7126\u3000\u7A7A\u683C\u6682\u505C<br>\u6682\u505C\u540E\u7528 WASD \u79FB\u52A8\uFF0CQ / E \u5347\u964D",y=d.querySelector("p");pt&&y&&(y.innerHTML=x+"<br>\u8F7B\u89E6\u753B\u9762\u663E\u793A\u64AD\u653E\u548C\u8BBE\u7F6E\u6309\u94AE");let S=document.createElement("button");S.id="screen",S.textContent="\u5207\u6362\u5168\u5C4F",S.hidden=!document.fullscreenEnabled,y?y.before(S):S.hidden||(S.removeAttribute("id"),S.setAttribute("aria-label","\u5207\u6362\u5168\u5C4F"),S.innerHTML=qr('<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'),g.prepend(S)),S.onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen(),y?i():S.blur()};let M=new Map,A=new Map,C=0,w,b,P=0,D=null,F=0,V=0,G=null,H=-1/0,te=0,K=0,se=0,he=0,Ee=0,q=null,re=!1,oe=n.position.clone().setScalar(0),B=oe.clone();function k(L){for(let X of[g,v])X.classList.toggle("visible",L&&d.hidden&&!s())}function N(){s()||(k(!0),clearTimeout(w),w=setTimeout(()=>{!M.size&&!A.size&&k(!1)},3100))}function J(){clearTimeout(b),p.classList.remove("visible")}function ee(){if(re)return;re=!0;let L="wind.gestures.v1."+(pt?"touch":"mouse");try{if(localStorage.getItem(L))return;localStorage.setItem(L,"1")}catch{}p.innerHTML=pt?x:_,p.classList.add("visible"),b=setTimeout(J,5500)}function W(){Dn("pause").innerHTML=e()?uf:Qm,Dn("pause").setAttribute("aria-label",e()?"\u6682\u505C\u63A2\u7D22":"\u7EE7\u7EED\u65C5\u884C"),v.hidden=e()||!pt&&!navigator.maxTouchPoints}Dn("pause").onclick=L=>{L.currentTarget.blur(),J(),t(),N()},Dn("settings").onclick=L=>{L.currentTarget.blur(),J(),i()},Dn("abortRender").onclick=r;for(let L of["up","down"]){let X=Dn(L);X.onpointerdown=ie=>{X.setPointerCapture(ie.pointerId),A.set(ie.pointerId,L==="up"?1:-1),N()},X.onlostpointercapture=ie=>{A.delete(ie.pointerId),X.blur(),N()}}function j(){M.clear(),A.clear(),D=null,P=F=V=0,oe.setScalar(0),m.classList.remove("active")}function me(){H=-1/0,Ce=ae=null,Ge=We=0,j(),G=q=null,te=K=se=he=0}function I(L,X=!1){X?me():!L&&e()?(j(),G={from:n.position.clone(),yaw:-n.rotation.y,pitch:n.rotation.x,fov:n.fov,t:0,duration:0},te=K=se=he=0,q=null):L&&!e()&&(G=q=null,se=te,he=K,oe.setScalar(0)),W()}function fe(){q&&(se=te,he=K,q=null),C=performance.now()}let de=()=>{let[L,X]=[...M.values()];return Math.max(1,Math.hypot(L.x-X.x,L.z-X.z))};f.onpointerdown=L=>{if(s()||L.button!==0)return;if(L.preventDefault(),document.activeElement.blur(),J(),!d.hidden){i();return}f.setPointerCapture(L.pointerId);let X=L.pointerType!=="mouse",ie={x:L.clientX,z:L.clientY,ox:L.clientX,oz:L.clientY,touch:X};M.set(L.pointerId,ie),X&&!e()&&ie.x<innerWidth*.5&&D===null&&(D=L.pointerId),X&&M.size===2&&!(D!==null&&m.classList.contains("active"))&&(P=de(),D=null),fe(),N()},f.onpointermove=L=>{if(s())return;let X=M.get(L.pointerId);if(!X)return;let ie=L.clientX-X.x,$=L.clientY-X.z;if(X.x=L.clientX,X.z=L.clientY,P&&M.size===2){let _e=de();o(-n.fov*Math.log(_e/P)),P=_e}else if(D===L.pointerId){let _e=X.x-X.ox,le=X.z-X.oz,be=Math.hypot(_e,le),Re=Zi((be-4)/44,0,1);F=Re*_e/Math.max(1,be),V=Re*le/Math.max(1,be),m.style.left=X.ox+"px",m.style.top=X.oz+"px",m.firstChild.style.transform="translate("+F*32+"px,"+V*32+"px)",be>4&&m.classList.add("active")}else if(!X.touch||X.ox>=innerWidth*.5){let _e=n.fov*Math.PI/180/Math.min(f.clientHeight,f.clientWidth)*(X.touch?1.57:1.24);(ie||$)&&(H=performance.now()),se-=ie*_e,he=Zi(he+$*_e,-1.46-Ee,1.46-Ee)}C=performance.now()};function ge(L){M.delete(L.pointerId)&&(D===L.pointerId&&(D=null,F=V=0,m.classList.remove("active")),M.size<2&&(P=0),C=performance.now(),N())}f.onlostpointercapture=ge,f.onpointerup=f.onpointercancel=ge,f.ondblclick=L=>{!s()&&!L.sourceCapabilities?.firesTouchEvents&&i()},f.onwheel=L=>{s()||(L.preventDefault(),o(L.deltaY*(L.deltaMode?1:.017)),C=performance.now(),J(),N())},window.addEventListener("pointermove",L=>{L.pointerType==="mouse"&&N()}),window.addEventListener("keydown",()=>{J(),N()}),window.addEventListener("blur",j),window.addEventListener("resize",j);function ue(L,X){u&&ee();let ie=performance.now(),$=1-Math.exp(-L*13);if(ae&&h()&&!G){ae.elapsed=Math.min(1,ae.elapsed+L/1.9),H!==ae.turn&&(ae.manual=!0);let be=na(ae.elapsed);We=ae.startSlow+(1-ae.startSlow)*be,Ge=ae.startFocus+(ae.zoom-ae.startFocus)*be}else if(ae||We||Ge){ae=null;let be=Math.exp(-L*3);Ge*=be,We*=be,Ge<1e-4&&(Ge=0),We<1e-4&&(We=0)}if(G&&G.duration&&(G.t=Math.min(1,G.t+L/G.duration),G.t===1&&(G=null)),e()&&!M.size&&ie-C>=2e3&&!h()&&!q&&Math.abs(te)+Math.abs(K)>1e-5&&(q={y:ta(te),p:K,t:0}),q){q.t=Math.min(1,q.t+L/2.15);let be=1-na(q.t);se=te=q.y*be,he=K=q.p*be,be||(q=null)}else te+=(se-te)*$,K+=(he-K)*$;if(e())return;let _e=(be,Re)=>Number(X.has(be))-Number(X.has(Re));B.set(_e("KeyD","KeyA")+F,0,_e("KeyS","KeyW")+V).applyQuaternion(n.quaternion),B.y+=_e("KeyE","KeyQ");for(let be of A.values())B.y+=be;B.clampLength(0,1).multiplyScalar(X.has("ShiftLeft")?29:6+9*Math.pow(Math.hypot(F,V),3)),oe.lerp(B,1-Math.exp(-L*9));let le=n.position;le.addScaledVector(oe,L),le.x=Zi(le.x,-c,c),le.z=Zi(le.z,-c,c),le.y=Zi(le.y,a(le.x,le.z),l)}let Ce=null,xe=0,ae=null,Ge=0,We=0;function R(L,X,ie=!1){if(!ie&&!s()){let $=e()&&!G&&h();if($){let _e=n.position,le=$.x-_e.x,be=$.z-_e.z,Re=Math.atan2(le,-be)-L,pe=Math.atan2($.y-_e.y,Math.hypot(le,be))-X;if(Ce!==null){let Se=ta(Re-Ce),Ve=pe-xe;te+=Se,se+=Se,K+=Ve,he+=Ve}if(!ae&&!M.size&&performance.now()-H>240&&(ae={turn:H,elapsed:0,weight:0,manual:!1,startFocus:Ge,startSlow:We,distance:_e.distanceTo($),field:n.fov,dx:ta(Re-se),dy:pe-he}),ae&&ae.aspect!==n.aspect){ae.aspect=n.aspect;let Se=360/Math.PI*Math.atan(Math.max(20.5,16.8/n.aspect)/ae.distance);ae.zoom=Zi(1-Se/ae.field,0,.72)}if(ae&&!ae.manual){let Se=na(ae.elapsed),Ve=Se-ae.weight;se+=Ve*ae.dx,he+=Ve*ae.dy,ae.weight=Se}Ce=Re,xe=pe}else Ce=null}if(Ge&&!ie&&!s()&&(n.fov*=1-Ge),Ee=X,!ie&&G){let $=G,_e=n.position;$.duration||($.duration=Zi(1.35+_e.distanceTo($.from)*.036,1.35,4.5));let le=na($.t);_e.lerp($.from,1-le),_e.y=Math.max(_e.y,a(_e.x,_e.z)),L=$.yaw+le*ta(L-$.yaw),X=$.pitch+(X-$.pitch)*le,n.fov=$.fov+(n.fov-$.fov)*le}n.rotation.set(Zi(X+(ie?0:K),-1.46,1.46),-L-(ie?0:te),0,"YXZ")}function T(L,X){L&&(j(),J(),k(!1)),Dn("abortRender").hidden=!(L&&X)}return{modeChanged:I,reset:me,step:ue,orient:R,busy:T,clear:j,wake:N,menuChanged(){j(),J(),k(d.hidden),d.hidden&&N()},get readingPace(){return 1-.8*We},get returnSeconds(){return G?(1-G.t)*G.duration:null},get turning(){return!G&&!q&&performance.now()-H<1100},get returning(){return!!G}}}var pf=[[[0,2.5375,0,2.5375],[2.5375,4.975,2.5375,4.975],[4.975,7.39,4.975,7.39],[7.39,10,7.39,10],[10,12.5375,10,12.5375],[12.5375,14.975,12.5375,14.975],[14.975,17.39,14.975,17.39],[17.39,20,17.39,20],[20,22.5,20,22.5],[22.5,24.89,22.5,24.89],[24.89,27.29,24.89,27.29],[27.29,30,27.29,30],[30,32.5375,30,32.5375],[32.5375,34.975,32.5375,34.975],[34.975,37.39,34.975,37.39],[37.39,40,37.39,40],[40,42.5,40,42.5],[42.5,44.89,42.5,44.89],[44.89,47.29,44.89,47.29],[47.29,50,47.29,50],[50,52.04,50,52.5],[52.04,54,52.5,55]],[[54,56.5,0,2.4],[56.5,59,7.104,9.6],[59,61.4,9.6,12],[61.4,63.76,12,14.364],[63.76,66.1,14.364,16.704],[66.1,68.6,16.704,19.2],[68.6,71,28.8,31.2],[71,73.36,31.2,33.564],[73.36,75.7,33.564,35.904],[75.7,78,35.904,38.4],[78,80.28,40.8,43.164],[80.28,82.63,43.164,45.504],[82.63,85.17,45.504,48],[85.17,87.55,48,50.4],[87.55,89.72,50.4,52.764],[89.72,92,64.704,67.2],[92,108,67.2,86.4]],[[92,94.0198028,0,2.5247536],[94.0198028,95.9757384,2.5247536,4.969673],[95.9757384,97.9097196,4.969673,7.3871495],[97.9097196,99.9834105,7.3871495,9.9792631],[99.9834105,102.0032133,9.9792631,12.5040167],[102.0032133,103.9591489,12.5040167,14.9489361],[103.9591489,105.8931301,14.9489361,17.3664126],[105.8931301,108,17.3664126,20],[108,110.337821,20,22.5273741],[110.337821,112.6017188,22.5273741,24.9748312],[112.6017188,114.8402055,24.9748312,27.3948168],[114.8402055,117.2403992,27.3948168,29.9896208],[117.2403992,119.5782202,29.9896208,32.5169948],[119.5782202,121.842118,32.5169948,34.9644519],[121.842118,124.0806048,34.9644519,37.3844376],[124.0806048,126.4807985,37.3844376,39.9792416],[126.4807985,128.8186195,39.9792416,42.5066156],[128.8186195,131.0825173,42.5066156,44.9540727],[131.0825173,133.321004,44.9540727,47.3740584],[133.321004,135.7211977,47.3740584,49.9688624],[135.7211977,138.0590187,49.9688624,52.4962364],[138.0590187,140.3229165,52.4962364,54.9436935],[140.3229165,142.5614032,54.9436935,57.3636791],[142.5614032,145,57.3636791,60],[145,147.3985159,60,62.5247536],[147.3985159,149.7211894,62.5247536,64.969673],[149.7211894,152.017792,64.969673,67.3871495],[152.017792,154.4802999,67.3871495,69.9792631],[154.4802999,156.8788158,69.9792631,72.5040167],[156.8788158,159.2014893,72.5040167,74.9489361],[159.2014893,161.498092,74.9489361,77.3664126],[161.498092,164,77.3664126,80],[164,166.6952168,80,82.5247536],[166.6952168,169.3052093,82.5247536,84.969673],[169.3052093,171.885906,84.969673,87.3871495],[171.885906,174.6530308,87.3871495,89.9792631],[174.6530308,177.3482476,89.9792631,92.5040167],[177.3482476,180,92.5040167,94.9489361],[180,182.8951184,94.9489361,97.3664126],[182.8951184,185.9993786,97.3664126,100],[185.9993786,189.0229697,100,102.5158148],[189.0229697,191.9509533,102.5158148,104.9520782],[191.9509533,194.8460717,104.9520782,107.3609958],[194.8460717,198,107.3609958,109.9439321],[198,200.1460405,109.9439321,112.5],[200.1460405,202.2242221,112.5,114.9483827],[202.2242221,204.2790771,114.9483827,117.3692835],[204.2790771,206.4823736,117.3692835,119.9650688],[206.4823736,208.6284142,119.9650688,122.4933986],[208.6284142,210.7065957,122.4933986,124.9417813],[210.7065957,212.7614507,124.9417813,127.3626821],[212.7614507,215,127.3626821,130],[215,217.267576,130,132.5265],[217.267576,219.4634499,132.5265,134.9731106],[219.4634499,221.6346763,134.9731106,137.3922593],[221.6346763,224,137.3922593,139.9861658],[224,226.5195288,149.9723317,152.4988316],[226.5195288,228.9593888,152.4988316,154.9454422],[228.9593888,231.3718625,154.9454422,157.3645909],[231.3718625,234,157.3645909,160]],[[234,236.525,0,2.8857143],[236.525,238.935,2.8857143,5.64],[238.935,241.3275,5.64,8.3742857],[241.3275,244,8.3742857,11.4285714],[244,246.2725,11.4285714,14.3142857],[246.2725,248.4415,14.3142857,17.0685714],[248.4415,250.59475,17.0685714,19.8028571],[250.59475,253,19.8028571,22.8571429],[253,255.2725,22.8571429,25.7428571],[255.2725,257.4415,25.7428571,28.4971429],[257.4415,259.59475,28.4971429,31.2314286],[259.59475,262,31.2314286,34.2857143],[262,264.525,34.2857143,37.1714286],[264.525,266.935,37.1714286,39.9257143],[266.935,269.3275,39.9257143,42.66],[269.3275,272,42.66,45.7142857],[272,274.525,45.7142857,48.6],[274.525,276.935,48.6,51.3542857],[276.935,279.3275,51.3542857,54.0885714],[279.3275,282,54.0885714,57.1428571],[282,284.525,57.1428571,60.0285714],[284.525,286.935,60.0285714,62.7828571],[286.935,289.3275,62.7828571,65.5171429],[289.3275,292,65.5171429,68.5714286],[292,294.2725,68.5714286,71.4571429],[294.2725,296.4415,71.4571429,74.2114286],[296.4415,298.59475,74.2114286,76.9457143],[298.59475,301,76.9457143,80],[301,303.2725,80,82.8857143],[303.2725,305.4415,82.8857143,85.64],[305.4415,307.59475,85.64,88.3742857],[307.59475,310,88.3742857,91.4285714],[310,312.02,91.4285714,94.3142857],[312.02,313.948,94.3142857,97.0685714],[313.948,315.862,97.0685714,99.8028571],[315.862,318,99.8028571,102.8571429],[318,320.7775,102.8571429,105.7428571],[320.7775,323.4285,105.7428571,108.4971429],[323.4285,326.06025,108.4971429,111.2314286],[326.06025,329,111.2314286,114.2857143],[329,331.7775,114.2857143,117.1714286],[331.7775,334.4285,117.1714286,119.9257143],[334.4285,337.06025,119.9257143,122.66],[337.06025,340,122.66,125.7142857],[340,343.03,148.5714286,151.4571429],[343.03,345.922,151.4571429,154.2114286],[345.922,348.793,154.2114286,156.9457143],[348.793,352,156.9457143,160]]];var Xr=[352,120,96,160,160],Yr=n=>n<54?1:n<108?2:n<234?3:4,Wc=(n,e)=>(n%e+e)%e;function mf(n){let e=pf[Yr(n)-1],[t,i,s,r]=e.find(([o,a])=>o<=n&&n<a)??e.at(-1);return s+(r-s)*(n-t)/(i-t)}function gf({solo:n,volume:e}){let t=window.AudioContext||window.webkitAudioContext,i=n?244:0,s=352-i,r=new Map,o=new Set,a=new Set,c,l,h,u,f,d=!1,g=!1,v=!1,m=Yr(i),p=0,x=!1,_="",y=0,S=!1,M="",A=document.getElementById("audioHint"),C=!1,w=!1;function b(){A.classList.remove("visible"),A.textContent=""}function P(){!l||C||d||document.hidden||(C=!0,G(),setTimeout(()=>{w||l.state!=="suspended"||d||g||document.hidden||!F()||(w=!0,A.textContent=matchMedia("(pointer: coarse)").matches?"\u266B\u3000\u8F7B\u89E6\u753B\u9762\u5F00\u542F\u97F3\u4E50":"\u266B\u3000\u8F7B\u70B9\u753B\u9762\u6216\u6309\u952E\u5F00\u542F\u97F3\u4E50",A.classList.add("visible"),setTimeout(()=>A.classList.remove("visible"),5200))},800))}let D=()=>l?.state==="running"&&!d&&!document.hidden&&!g,F=()=>Math.pow(+e.value/100,1.5);function V(){l&&h.gain.setTargetAtTime(g||d?0:F(),l.currentTime,.008)}function G(){d||document.hidden||!l||l.state!=="running"&&l.resume().catch(()=>{})}function H(W){d=W,l&&(W||document.hidden?(b(),l.state==="running"&&l.suspend().catch(()=>{})):G())}async function te(W){let j=await fetch(et[W]);if(!j.ok)throw Error("\u97F3\u4E50\u52A0\u8F7D\u5931\u8D25 "+j.status);if(W||!j.body)return j.arrayBuffer();let me=j.body.getReader(),I=[],fe=0,de=0;for(;;){let{value:ge,done:ue}=await me.read();if(ue)break;I.push(ge),fe+=ge.length,fe>=48e4&&fe<62e5&&performance.now()>=de&&(de=1/0,new Blob(I).arrayBuffer().then(Ce=>se(0,Ce,!0)).then(Ce=>{v||(c=Ce),de=performance.now()+Math.max(5e3,(Ce.buffer.duration-(k()??0)-10)*1e3)}).catch(()=>{}))}return new Blob(I).arrayBuffer()}async function K(W){for(let fe=0;fe<2;fe++)try{return await se(W,await te(W))}catch(de){if(fe)throw de;await new Promise(ge=>setTimeout(ge,1100))}let j=document.getElementById("track"+W).textContent,me=atob(j),I=new Uint8Array(me.length);for(let fe=0;fe<me.length;fe++)I[fe]=me.charCodeAt(fe);return se(W,I.buffer)}async function se(W,j,me=!1){let I=await u.decodeAudioData(j),fe=I.sampleRate,de=I.getChannelData(0),ge=0;for(let Ce=0;Ce<.2*fe;Ce++)Math.abs(de[Ce])>Math.abs(de[ge])&&(ge=Ce);let ue=ge+Math.round(.4*fe);if(me&&Math.abs(de[ge])>=.04&&I.length>ue+20*fe)return{buffer:I,base:ue/fe,partial:!0};if(Math.abs(de[ge])<.04||I.length<ue+(Xr[W]+.012)*fe)throw Error("\u97F3\u9891\u5B9A\u4F4D\u5931\u8D25 "+W);for(let Ce=0;Ce<2;Ce++){let xe=I.getChannelData(Ce),ae=Math.round(.012*fe);for(let Ge=0;Ge<ae;Ge++){let We=.5+.5*Math.cos(Ge*Math.PI/ae);xe[ue+Ge]+=We*(xe[ue+Xr[W]*fe+Ge]-xe[ue+Ge])}}return{buffer:I,base:ue/fe}}function he(W){if(!r.has(W)&&!a.has(W)){let j={};j.promise=K(W).then(me=>j.data=me).catch(me=>{a.add(W),_=me.message,console.warn("\u97F3\u4E50",W,me)}),r.set(W,j)}return r.get(W)}function Ee(W){p=W;for(let[j,me]of r)j&&me.data&&j!==m&&j!==W&&r.delete(j);x||r.has(W)||a.has(W)||(x=!0,he(W).promise.finally(()=>{x=!1;for(let j of r.keys())j&&j!==m&&j!==p&&r.delete(j);p!==W&&Ee(p)}))}function q(W,j,me){let{node:I,fader:fe}=W,de=fe.gain,ge=de.value;de.cancelScheduledValues(j),de.setValueAtTime(ge,j),de.linearRampToValueAtTime(0,j+me),I.stop(j+me+.005)}function re(){if(l){for(let W of o)q(W,l.currentTime,.012);f=null}}function oe(W){g!==W&&(g=W,W?re():G(),V())}function B(W,j,me,I=0){let fe=r.get(W)?.data??(W===0&&c&&j>=0&&j<c.buffer.duration-c.base-1?c:null);if(!fe||!D())return!1;let{base:de,buffer:ge}=fe,ue=l.currentTime,Ce=W?0:i,xe=Xr[W]-Ce;j=Ce+Wc(j-Ce,xe);let ae=l.createBufferSource(),Ge=l.createGain();if(ae.buffer=ge,ae.loop=!fe.partial,ae.loopStart=de+Ce,ae.loopEnd=de+Xr[W],I>.12){let R=l.createBiquadFilter();R.type="lowpass",R.Q.value=-3,R.frequency.setValueAtTime(510,ue),R.frequency.exponentialRampToValueAtTime(Math.min(21e3,l.sampleRate*.47),ue+I),ae.connect(R).connect(Ge)}else ae.connect(Ge);Ge.connect(h),f?q(f,ue,me):me=Math.min(me,.16),Ge.gain.setValueAtTime(0,ue),Ge.gain.linearRampToValueAtTime(1,ue+me);let We={node:ae,fader:Ge,k:W,pos:j,at:ue,low:Ce,duration:xe,partial:fe.partial};return f=We,o.add(We),ae.onended=()=>{ae.disconnect(),Ge.disconnect(),o.delete(We),f===We&&(f=null)},ae.start(ue,de+j),!0}function k(){return f?f.low+Wc(f.pos+l.currentTime-f.at-f.low,f.duration):null}function N(){M="",S=!1,f&&(q(f,l.currentTime,.04),f=null)}function J(W,j,me,I,fe){let de=W+(me?j*I:0);if(!l||d||g)return de;C||P();let ge=Yr(W),ue=me&&I>.9999;m=ge;let Ce=!n&&ue&&[54,108,234,352].find(R=>W<R&&R-W<4);if((v||!ue)&&Ee(Ce&&r.has(ge)?Yr(Ce%352):ge),!D())return de;let xe=ue?"film":fe!==null?"return":"local",ae=M==="return"&&xe==="film";if(xe!==M&&(y=l.currentTime,xe==="return"&&(S=!1),M=xe),xe==="return")return!S&&fe>0&&fe<=1.22&&(S=B(0,W-fe,fe,fe)),W;if(!ue){if(f?.k!==ge){let R=f?l.currentTime-y:0;B(ge,mf(W)+R,ge===1&&W<49?.7:.48)}return de}if(f?.k!==0)return B(0,W,.48)?W:de;let Ge=k();f.partial&&(r.get(0)?.data||c&&f.node.buffer!==c.buffer)&&B(0,Ge,.12);let We=Wc(Ge-W+s/2,s)-s/2;return We<-.06||We>Math.max(1,j+.3)||ae&&Math.abs(We)>.075?(B(0,de,.12),de):W+Math.max(0,We)}async function ee(W,j){if(!l||!F())return;let me=j?Yr(W):0,I=await he(me)?.promise;if(!I)return;let fe=me?0:i;return{...I,low:fe,duration:Xr[me]-fe,offset:me?f?.k===me?k():mf(W):W,gain:F()}}try{l=window.takeFlightAudio?.()??new t({latencyHint:"interactive"}),u=new OfflineAudioContext(2,1,32e3),h=l.createGain(),h.gain.value=F(),h.connect(l.destination),e.addEventListener("input",V);for(let W of["pointerdown","pointerup","keydown","touchend","click"])window.addEventListener(W,G,{capture:!0,passive:!0});l.addEventListener("statechange",()=>{if(l.state==="running"){if(d||document.hidden){H(d);return}w=!0,b()}}),document.addEventListener("visibilitychange",()=>H(d)),window.addEventListener("pageshow",G),he(0).promise.then(()=>{v=!0,c=null,Ee(m)}),G()}catch(W){_=W.message,l=null,console.warn("\u97F3\u4E50\u4E0D\u53EF\u7528",W)}return{step:J,seek:N,dragging:oe,suspend:H,exportAudio:ee,debug:()=>({ctx:l?.state,active:f?.k??null,pos:k(),live:o.size,drag:g,gain:h?.gain.value,state:M,loaded:[...r].filter(([W,j])=>j.data).map(([W])=>W),lastError:_})}}async function vf(n){if(!n||!window.AudioEncoder||!window.AudioData)return;let e=48e3,t={codec:"mp4a.40.2",numberOfChannels:2,sampleRate:e,bitrate:192e3};if(!(await AudioEncoder.isConfigSupported(t)).supported)return;let{buffer:i,base:s,low:r,duration:o,offset:a,gain:c}=n;return{format:{codec:"aac",numberOfChannels:2,sampleRate:e},create(l,h){let u=Math.round(h*e),f=0,d=0,g=null,v,m=new AudioEncoder({output:(_,y)=>{if(g||d>=u)return;let S=Math.min(1024,u-d),M=Math.round(d*1e6/e),A=new Uint8Array(_.byteLength);_.copyTo(A);try{l.addAudioChunkRaw(A,_.type,M,Math.round((d+S)*1e6/e)-M,y)}catch(C){g=C}d+=S},error:_=>{g=_}});m.configure(t);let p=1024*128;async function x(){let y=new OfflineAudioContext(2,p+2048,e),S=y.createBufferSource(),M=y.createGain();S.buffer=i,S.loop=!0,S.loopStart=s+r,S.loopEnd=s+r+o,S.connect(M).connect(y.destination),M.gain.value=c,S.start(0,s+r+((a-r+(f-1024)/e)%o+o)%o),v=await y.startRendering()}return{async through(_){let y=Math.min(u,Math.round(_*e));for(;f<y;){if(g)throw g;f%p===0&&await x();let S=1024+f%p,M=new Float32Array(2048);for(let C=0;C<2;C++)M.set(v.getChannelData(C).subarray(S,S+1024),C*1024);let A=new AudioData({format:"f32-planar",sampleRate:e,numberOfFrames:1024,numberOfChannels:2,timestamp:Math.round(f*1e6/e),data:M});try{m.encode(A)}finally{A.close()}f+=1024}},async finish(){if(await m.flush(),g)throw g;if(d!==u)throw Error("\u97F3\u8F68\u672A\u5B8C\u6574\u5BFC\u51FA")},close(){m.state!=="closed"&&m.close()}}}}}var zf=0,wh=1,Bf=2;var bh=1,Vf=2,vi=3,Li=0,Yt=1,_t=2,ai=0,Fi=1,Cs=2,Mh=3,Sh=4,Gf=5,is=100,Hf=101,Wf=102,qf=103,Xf=104,Yf=200,Zf=201,Kf=202,jf=203,Ta=204,Ea=205,$f=206,Jf=207,Qf=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,tl=0,nl=1,il=2,ys=3,sl=4,rl=5,ol=6,al=7,Th=0,od=1,ad=2,Oi=0,ld=1,cd=2,hd=3,ud=4,fd=5,dd=6,pd=7;var Eh=300,Rs=301,Is=302,ll=303,cl=304,yo=306,Rt=1e3,ns=1001,Aa=1002,Tn=1003,md=1004;var _o=1005;var yt=1006,hl=1007;var Ft=1008;var xi=1009,Ah=1010,Ch=1011,yr=1012,ul=1013,yi=1014,li=1015,_r=1016,fl=1017,dl=1018,wr=1020,Rh=35902,Ih=35899,Ph=1021,Dh=1022,$n=1023,fr=1026,br=1027,dn=1028,pl=1029,Uh=1030,ml=1031;var gl=1033,wo=33776,bo=33777,Mo=33778,So=33779,vl=35840,xl=35841,yl=35842,_l=35843,wl=36196,bl=37492,Ml=37496,Sl=37808,Tl=37809,El=37810,Al=37811,Cl=37812,Rl=37813,Il=37814,Pl=37815,Dl=37816,Ul=37817,Nl=37818,Ll=37819,Fl=37820,kl=37821,Ol=36492,zl=36494,Bl=36495,Vl=36283,Gl=36284,Hl=36285,Wl=36286;var so=2300,Ca=2301,Ma=2302,mh=2400,gh=2401,vh=2402;var gd=3200,vd=3201;var xd=0,yd=1,zi="",Ln="srgb",_s="srgb-linear",ro="linear",bt="srgb";var xs=7680;var xh=519,_d=512,wd=513,bd=514,Nh=515,Md=516,Sd=517,Td=518,Ed=519,yh=35044,Lh=35048;var Fh="300 es",ri=2e3,oo=2001;var ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xf=1234567,eo=Math.PI/180,dr=180/Math.PI;function Mr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function kh(n,e){return(n%e+e)%e}function i0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function s0(n,e,t){return n!==e?(t-n)/(e-n):0}function to(n,e,t){return(1-t)*n+t*e}function r0(n,e,t,i){return to(n,e,1-Math.exp(-t*i))}function o0(n,e=1){return e-Math.abs(kh(n,e*2)-e)}function a0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function l0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function c0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function h0(n,e){return n+Math.random()*(e-n)}function u0(n){return n*(.5-Math.random())}function f0(n){n!==void 0&&(xf=n);let e=xf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function d0(n){return n*eo}function p0(n){return n*dr}function m0(n){return(n&n-1)===0&&n!==0}function g0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function v0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function x0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var je={DEG2RAD:eo,RAD2DEG:dr,generateUUID:Mr,clamp:ot,euclideanModulo:kh,mapLinear:i0,inverseLerp:s0,lerp:to,damp:r0,pingpong:o0,smoothstep:a0,smootherstep:l0,randInt:c0,randFloat:h0,randFloatSpread:u0,seededRandom:f0,degToRad:d0,radToDeg:p0,isPowerOfTwo:m0,ceilPowerOfTwo:g0,floorPowerOfTwo:v0,setQuaternionFromProperEuler:x0,normalize:yn,denormalize:hr},Le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let S=Math.sqrt(_),M=Math.atan2(S,p*x);m=Math.sin(m*M)/S,a=Math.sin(a*M)/S}let y=a*x;if(c=c*m+f*y,l=l*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new U,yf=new Fn,tt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],x=s[1],_=s[4],y=s[7],S=s[2],M=s[5],A=s[8];return r[0]=o*v+a*x+c*S,r[3]=o*m+a*_+c*M,r[6]=o*p+a*y+c*A,r[1]=l*v+h*x+u*S,r[4]=l*m+h*_+u*M,r[7]=l*p+h*y+u*A,r[2]=f*v+d*x+g*S,r[5]=f*m+d*_+g*M,r[8]=f*p+d*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new tt;function Oh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ad(){let n=pr("canvas");return n.style.display="block",n}var _f={};function mr(n){n in _f||(_f[n]=!0,console.warn(n))}function Cd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var wf=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y0(){let n={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_s]:{primaries:e,whitePoint:i,transfer:ro,toXYZ:wf,fromXYZ:bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:wf,fromXYZ:bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var ut=y0();function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var js,Ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{js===void 0&&(js=pr("canvas")),js.width=e.width,js.height=e.height;let s=js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=js}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ni(t[i]/255)*255):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_0=0,gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yc(s[o].image)):r.push(Yc(s[o]))}else r=Yc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ra.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var w0=0,Zc=new U,cn=class n extends ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ns,s=ns,r=yt,o=Ft,a=$n,c=xi,l=n.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Mr(),this.name="",this.source=new gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rt:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rt:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Eh;cn.DEFAULT_ANISOTROPY=1;var It=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,S=(p+1)/2,M=(h+f)/4,A=(u+v)/4,C=(g+m)/4;return _>y&&_>S?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=A/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=C/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=A/r,s=C/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new cn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends Ia{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ao=class extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zn=class extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ia.copy(i.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),sa.subVectors(this.max,Zr),$s.subVectors(e.a,Zr),Js.subVectors(e.b,Zr),Qs.subVectors(e.c,Zr),Ki.subVectors(Js,$s),ji.subVectors(Qs,Js),ps.subVectors($s,Qs);let t=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-ps.z,ps.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,ps.z,0,-ps.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-ps.y,ps.x,0];return!Kc(t,$s,Js,Qs,sa)||(t=[1,0,0,0,1,0,0,0,1],!Kc(t,$s,Js,Qs,sa))?!1:(ra.crossVectors(Ki,ji),t=[ra.x,ra.y,ra.z],Kc(t,$s,Js,Qs,sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new U,new U,new U,new U,new U,new U,new U,new U],ni=new U,ia=new pi,$s=new U,Js=new U,Qs=new U,Ki=new U,ji=new U,ps=new U,Zr=new U,sa=new U,ra=new U,ms=new U;function Kc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ms.fromArray(n,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=e.dot(ms),l=t.dot(ms),h=i.dot(ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var b0=new pi,Kr=new U,jc=new U,jt=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):b0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Kr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(jc)),this.expandByPoint(Kr.copy(e.center).sub(jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new U,$c=new U,oa=new U,$i=new U,Jc=new U,aa=new U,Qc=new U,Pa=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){$c.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),$i.copy(this.origin).sub($c);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oa),a=$i.dot(this.direction),c=-$i.dot(oa),l=$i.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($c).addScaledVector(oa,f),d}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,s,r){Jc.subVectors(t,e),aa.subVectors(i,e),Qc.crossVectors(Jc,aa);let o=this.direction.dot(Qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,e);let c=a*this.direction.dot(aa.crossVectors($i,aa));if(c<0)return null;let l=a*this.direction.dot(Jc.cross($i));if(l<0||c+l>o)return null;let h=-a*$i.dot(Qc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,v,m)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),o=1/er.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(M0,e,S0)}lookAt(e,t,i){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ji.crossVectors(i,Un),Ji.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ji.crossVectors(i,Un)),Ji.normalize(),la.crossVectors(Un,Ji),s[0]=Ji.x,s[4]=la.x,s[8]=Un.x,s[1]=Ji.y,s[5]=la.y,s[9]=Un.y,s[2]=Ji.z,s[6]=la.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],x=i[3],_=i[7],y=i[11],S=i[15],M=s[0],A=s[4],C=s[8],w=s[12],b=s[1],P=s[5],D=s[9],F=s[13],V=s[2],G=s[6],H=s[10],te=s[14],K=s[3],se=s[7],he=s[11],Ee=s[15];return r[0]=o*M+a*b+c*V+l*K,r[4]=o*A+a*P+c*G+l*se,r[8]=o*C+a*D+c*H+l*he,r[12]=o*w+a*F+c*te+l*Ee,r[1]=h*M+u*b+f*V+d*K,r[5]=h*A+u*P+f*G+d*se,r[9]=h*C+u*D+f*H+d*he,r[13]=h*w+u*F+f*te+d*Ee,r[2]=g*M+v*b+m*V+p*K,r[6]=g*A+v*P+m*G+p*se,r[10]=g*C+v*D+m*H+p*he,r[14]=g*w+v*F+m*te+p*Ee,r[3]=x*M+_*b+y*V+S*K,r[7]=x*A+_*P+y*G+S*se,r[11]=x*C+_*D+y*H+S*he,r[15]=x*w+_*F+y*te+S*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+v*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=u*m*l-v*f*l+v*c*d-a*m*d-u*c*p+a*f*p,_=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,y=h*v*l-g*u*l+g*a*d-o*v*d-h*a*p+o*u*p,S=g*u*c-h*v*c-g*a*f+o*v*f+h*a*m-o*u*m,M=t*x+i*_+s*y+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=x*A,e[1]=(v*f*r-u*m*r-v*s*d+i*m*d+u*s*p-i*f*p)*A,e[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*p+i*c*p)*A,e[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*A,e[4]=_*A,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=y*A,e[9]=(g*u*r-h*v*r-g*i*d+t*v*d+h*i*p-t*u*p)*A,e[10]=(o*v*r-g*a*r+g*i*l-t*v*l-o*i*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*d-t*a*d)*A,e[12]=S*A,e[13]=(h*v*s-g*u*s+g*i*f-t*v*f-h*i*m+t*u*m)*A,e[14]=(g*a*s-o*v*s-g*i*c+t*v*c+o*i*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*f+t*a*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,v=o*h,m=o*u,p=a*u,x=c*l,_=c*h,y=c*u,S=i.x,M=i.y,A=i.z;return s[0]=(1-(v+p))*S,s[1]=(d+y)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+p))*M,s[6]=(m+x)*M,s[7]=0,s[8]=(g+_)*A,s[9]=(m-x)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let l=1/r,h=1/o,u=1/a;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ri,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===ri)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===oo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ri,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===ri)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===oo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},er=new U,ii=new nt,M0=new U(0,0,0),S0=new U(1,1,1),Ji=new U,la=new U,Un=new U,Mf=new nt,Sf=new Fn,mi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T0=0,Tf=new U,tr=new Fn,Pi=new nt,ca=new U,jr=new U,E0=new U,A0=new Fn,Ef=new U(1,0,0),Af=new U(0,1,0),Cf=new U(0,0,1),Rf={type:"added"},C0={type:"removed"},nr={type:"childadded",child:null},eh={type:"childremoved",child:null},hn=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new mi,i=new Fn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new tt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(Ef,e)}rotateY(e){return this.rotateOnAxis(Af,e)}rotateZ(e){return this.rotateOnAxis(Cf,e)}translateOnAxis(e,t){return Tf.copy(e).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ef,e)}translateY(e){return this.translateOnAxis(Af,e)}translateZ(e){return this.translateOnAxis(Cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ca.copy(e):ca.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(jr,ca,this.up):Pi.lookAt(ca,jr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Pi),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rf),nr.child=e,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C0),eh.child=e,this.dispatchEvent(eh),eh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rf),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,E0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,A0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new U(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new U,Di=new U,th=new U,Ui=new U,ir=new U,sr=new U,If=new U,nh=new U,ih=new U,sh=new U,rh=new It,oh=new It,ah=new It,ts=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){si.subVectors(s,t),Di.subVectors(i,t),th.subVectors(e,t);let o=si.dot(si),a=si.dot(Di),c=si.dot(th),l=Di.dot(Di),h=Di.dot(th),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ui.x),c.addScaledVector(o,Ui.y),c.addScaledVector(a,Ui.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return rh.setScalar(0),oh.setScalar(0),ah.setScalar(0),rh.fromBufferAttribute(e,t),oh.fromBufferAttribute(e,i),ah.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(rh,r.x),o.addScaledVector(oh,r.y),o.addScaledVector(ah,r.z),o}static isFrontFacing(e,t,i,s){return si.subVectors(i,t),Di.subVectors(e,t),si.cross(Di).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),si.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,i),sr.subVectors(r,i),nh.subVectors(e,i);let c=ir.dot(nh),l=sr.dot(nh);if(c<=0&&l<=0)return t.copy(i);ih.subVectors(e,s);let h=ir.dot(ih),u=sr.dot(ih);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(ir,o);sh.subVectors(e,r);let d=ir.dot(sh),g=sr.dot(sh);if(g>=0&&d<=g)return t.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(sr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return If.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(If,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(i).addScaledVector(ir,o).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},ha={h:0,s:0,l:0};function lh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var mt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=kh(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=lh(o,r,e+1/3),this.g=lh(o,r,e),this.b=lh(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let i=Rd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return ut.workingToColorSpace(ln.copy(this),e),Math.round(ot(ln.r*255,0,255))*65536+Math.round(ot(ln.g*255,0,255))*256+Math.round(ot(ln.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(ln.copy(this),t);let i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Ln){ut.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,s=ln.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(ha);let i=to(Qi.h,ha.h,t),s=to(Qi.s,ha.s,t),r=to(Qi.l,ha.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new mt;mt.NAMES=Rd;var R0=0,ws=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=Fi,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Ea,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ta&&(i.blendSrc=this.blendSrc),this.blendDst!==Ea&&(i.blendDst=this.blendDst),this.blendEquation!==is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gi=class extends ws{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new U,ua=new Le,I0=0,Mt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yh,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=hr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hr(t,this.array)),t}setX(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hr(t,this.array)),t}setY(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hr(t,this.array)),t}setW(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),i=yn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),i=yn(i,this.array),s=yn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),i=yn(i,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yh&&(e.usage=this.usage),e}};var bs=class extends Mt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var co=class extends Mt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends Mt{constructor(e,t,i){super(new Float32Array(e),t,i)}},P0=0,Yn=new nt,ch=new hn,rr=new U,Nn=new pi,$r=new pi,tn=new U,St=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oh(e)?co:bs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return ch.lookAt(e),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Nn.min,$r.min),Nn.expandByPoint(tn),tn.addVectors(Nn.max,$r.max),Nn.expandByPoint(tn)):(Nn.expandByPoint($r.min),Nn.expandByPoint($r.max))}Nn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(rr.fromBufferAttribute(e,l),tn.add(rr)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new U,c[C]=new U;let l=new U,h=new U,u=new U,f=new Le,d=new Le,g=new Le,v=new U,m=new U;function p(C,w,b){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(v),a[w].add(v),a[b].add(v),c[C].add(m),c[w].add(m),c[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,w=x.length;C<w;++C){let b=x[C],P=b.start,D=b.count;for(let F=P,V=P+D;F<V;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new U,y=new U,S=new U,M=new U;function A(C){S.fromBufferAttribute(s,C),M.copy(S);let w=a[C];_.copy(w),_.sub(S.multiplyScalar(S.dot(w))).normalize(),y.crossVectors(M,w);let P=y.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,w=x.length;C<w;++C){let b=x[C],P=b.start,D=b.count;for(let F=P,V=P+D;F<V;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Mt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pf=new nt,gs=new Pa,fa=new jt,Df=new U,da=new U,pa=new U,ma=new U,hh=new U,ga=new U,Uf=new U,va=new U,Ue=class extends hn{constructor(e=new St,t=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ga.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(hh.fromBufferAttribute(u,e),o?ga.addScaledVector(hh,h):ga.addScaledVector(hh.sub(t),h))}t.add(ga)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(fa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(fa,Df)===null||gs.origin.distanceToSquared(Df)>(e.far-e.near)**2))&&(Pf.copy(r).invert(),gs.copy(e.ray).applyMatrix4(Pf),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,S=_;y<S;y+=3){let M=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);s=xa(this,p,e,i,l,h,u,M,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=xa(this,o,e,i,l,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,S=_;y<S;y+=3){let M=y,A=y+1,C=y+2;s=xa(this,p,e,i,l,h,u,M,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=m,_=m+1,y=m+2;s=xa(this,o,e,i,l,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function D0(n,e,t,i,s,r,o,a){let c;if(e.side===Yt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Li,a),c===null)return null;va.copy(a),va.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:n}}function xa(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,da),n.getVertexPosition(c,pa),n.getVertexPosition(l,ma);let h=D0(n,e,t,i,da,pa,ma,Uf);if(h){let u=new U;ts.getBarycoord(Uf,da,pa,ma,u),s&&(h.uv=ts.getInterpolatedAttribute(s,a,c,l,u,new Le)),r&&(h.uv1=ts.getInterpolatedAttribute(r,a,c,l,u,new Le)),o&&(h.normal=ts.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};ts.getNormal(da,pa,ma,f.normal),h.face=f,h.barycoord=u}return h}var _n=class n extends St{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function g(v,m,p,x,_,y,S,M,A,C,w){let b=y/A,P=S/C,D=y/2,F=S/2,V=M/2,G=A+1,H=C+1,te=0,K=0,se=new U;for(let he=0;he<H;he++){let Ee=he*P-F;for(let q=0;q<G;q++){let re=q*b-D;se[v]=re*x,se[m]=Ee*_,se[p]=V,l.push(se.x,se.y,se.z),se[v]=0,se[m]=0,se[p]=M>0?1:-1,h.push(se.x,se.y,se.z),u.push(q/A),u.push(1-he/C),te+=1}}for(let he=0;he<C;he++)for(let Ee=0;Ee<A;Ee++){let q=f+Ee+G*he,re=f+Ee+G*(he+1),oe=f+(Ee+1)+G*(he+1),B=f+(Ee+1)+G*he;c.push(q,re,B),c.push(re,oe,B),K+=6}a.addGroup(d,K,w),d+=K,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ps(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=Ps(n[t]);for(let s in i)e[s]=i[s]}return e}function U0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Id={clone:Ps,merge:pn},N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends ws{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=U0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},wn=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new U,Nf=new Le,Lf=new Le,qt=class extends wn{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Nf,Lf),t.subVectors(Lf,Nf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(eo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},or=-90,ar=1,Da=class extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(or,ar,e,t);s.layers=this.layers,this.add(s);let r=new qt(or,ar,e,t);r.layers=this.layers,this.add(r);let o=new qt(or,ar,e,t);o.layers=this.layers,this.add(o);let a=new qt(or,ar,e,t);a.layers=this.layers,this.add(a);let c=new qt(or,ar,e,t);c.layers=this.layers,this.add(c);let l=new qt(or,ar,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ho=class extends cn{constructor(e=[],t=Rs,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ho(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _n(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:ai});r.uniforms.tEquirect.value=t;let o=new Ue(s,r),a=t.minFilter;return t.minFilter===Ft&&(t.minFilter=yt),new Da(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},At=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},F0={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var En=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var un=class extends cn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Tn,h=Tn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ut=class extends Mt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new nt,Ff=new nt,ya=[],kf=new pi,k0=new nt,Jr=new Ue,Qr=new jt,uo=class extends Ue{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ut(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,k0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lr),kf.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lr),Qr.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(i),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Ff.multiplyMatrices(i,lr),Jr.matrixWorld=Ff,Jr.raycast(e,ya);for(let o=0,a=ya.length;o<a;o++){let c=ya[o];c.instanceId=r,c.object=this,t.push(c)}ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ut(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new un(new Float32Array(s*this.count),s,this.count,dn,li));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},uh=new U,O0=new U,z0=new tt,di=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=uh.subVectors(i,t).cross(O0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(uh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||z0.getNormalMatrix(e),s=this.coplanarPoint(uh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new jt,B0=new Le(.5,.5),_a=new U,Ms=class{constructor(e=new di,t=new di,i=new di,s=new di,r=new di,o=new di){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ri,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],_=r[13],y=r[14],S=r[15];if(s[0].setComponents(l-o,d-h,p-g,S-x).normalize(),s[1].setComponents(l+o,d+h,p+g,S+x).normalize(),s[2].setComponents(l+a,d+u,p+v,S+_).normalize(),s[3].setComponents(l-a,d-u,p-v,S-_).normalize(),i)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,S-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,S-y).normalize(),t===ri)s[5].setComponents(l+c,d+f,p+m,S+y).normalize();else if(t===oo)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=B0.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(_a.x=s.normal.x>0?e.max.x:e.min.x,_a.y=s.normal.y>0?e.max.y:e.min.y,_a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var oi=class extends cn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class extends cn{constructor(e,t,i=yi,s,r,o,a=Tn,c=Tn,l,h=fr,u=1){if(h!==fr&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fo=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Kn=class n extends St{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=i/2,p=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function x(){let y=new U,S=new U,M=0,A=(t-e)/i;for(let C=0;C<=r;C++){let w=[],b=C/r,P=b*(t-e)+e;for(let D=0;D<=s;D++){let F=D/s,V=F*c+a,G=Math.sin(V),H=Math.cos(V);S.x=P*G,S.y=-b*i+m,S.z=P*H,u.push(S.x,S.y,S.z),y.set(G,A,H).normalize(),f.push(y.x,y.y,y.z),d.push(F,1-b),w.push(g++)}v.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let b=v[w][C],P=v[w+1][C],D=v[w+1][C+1],F=v[w][C+1];(e>0||w!==0)&&(h.push(b,P,F),M+=3),(t>0||w!==r-1)&&(h.push(P,D,F),M+=3)}l.addGroup(p,M,0),p+=M}function _(y){let S=g,M=new Le,A=new U,C=0,w=y===!0?e:t,b=y===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let P=g;for(let D=0;D<=s;D++){let V=D/s*c+a,G=Math.cos(V),H=Math.sin(V);A.x=w*H,A.y=m*b,A.z=w*G,u.push(A.x,A.y,A.z),f.push(0,b,0),M.x=G*.5+.5,M.y=H*.5*b+.5,d.push(M.x,M.y),g++}for(let D=0;D<s;D++){let F=S+D,V=P+D;y===!0?h.push(V,V+1,F):h.push(V+1,V,F),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Na=class n extends St{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new U,y=new U,S=new U;for(let M=0;M<t.length;M+=3)d(t[M+0],_),d(t[M+1],y),d(t[M+2],S),c(_,y,S,x)}function c(x,_,y,S){let M=S+1,A=[];for(let C=0;C<=M;C++){A[C]=[];let w=x.clone().lerp(y,C/M),b=_.clone().lerp(y,C/M),P=M-C;for(let D=0;D<=P;D++)D===0&&C===M?A[C][D]=w:A[C][D]=w.clone().lerp(b,D/P)}for(let C=0;C<M;C++)for(let w=0;w<2*(M-C)-1;w++){let b=Math.floor(w/2);w%2===0?(f(A[C][b+1]),f(A[C+1][b]),f(A[C][b])):(f(A[C][b+1]),f(A[C+1][b+1]),f(A[C+1][b]))}}function l(x){let _=new U;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let x=new U;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=m(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;o.push(y,1-S)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){let _=o[x+0],y=o[x+2],S=o[x+4],M=Math.max(_,y,S),A=Math.min(_,y,S);M>.9&&A<.1&&(_<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){let y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let x=new U,_=new U,y=new U,S=new U,M=new Le,A=new Le,C=new Le;for(let w=0,b=0;w<r.length;w+=9,b+=6){x.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),M.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),S.copy(x).add(_).add(y).divideScalar(3);let P=m(S);v(M,b+0,x,P),v(A,b+2,_,P),v(C,b+4,y,P)}}function v(x,_,y,S){S<0&&x.x===1&&(o[_]=x.x-1),y.x===0&&y.z===0&&(o[_]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Le:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],o=[],a=new U,c=new nt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},po=class extends jn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Le){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},La=class extends po{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bh(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var wa=new U,fh=new Bh,dh=new Bh,ph=new Bh,An=class extends jn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(wa.subVectors(s[0],s[1]).add(s[0]),l=wa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),fh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,m),dh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,m),ph.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),dh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ph.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(fh.calc(c),dh.calc(c),ph.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Of(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function V0(n,e){let t=1-n;return t*t*e}function G0(n,e){return 2*(1-n)*n*e}function H0(n,e){return n*n*e}function no(n,e,t,i){return V0(n,e)+G0(n,t)+H0(n,i)}function W0(n,e){let t=1-n;return t*t*t*e}function q0(n,e){let t=1-n;return 3*t*t*n*e}function X0(n,e){return 3*(1-n)*n*n*e}function Y0(n,e){return n*n*n*e}function io(n,e,t,i,s){return W0(n,e)+q0(n,t)+X0(n,i)+Y0(n,s)}var Fa=class extends jn{constructor(e=new Le,t=new Le,i=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(io(e,s.x,r.x,o.x,a.x),io(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends jn{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(io(e,s.x,r.x,o.x,a.x),io(e,s.y,r.y,o.y,a.y),io(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends jn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends jn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends jn{constructor(e=new Le,t=new Le,i=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(no(e,s.x,r.x,o.x),no(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends jn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(no(e,s.x,r.x,o.x),no(e,s.y,r.y,o.y),no(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Of(a,c.x,l.x,h.x,u.x),Of(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},Z0=Object.freeze({__proto__:null,ArcCurve:La,CatmullRomCurve3:An,CubicBezierCurve:Fa,CubicBezierCurve3:ka,EllipseCurve:po,LineCurve:Oa,LineCurve3:za,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:mo,SplineCurve:Va});var Ts=class n extends Na{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},go=class n extends St{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new U,f=new Le,d=new U,g=new U,v=new U,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=t;x++){let _=i+x*h*s,y=Math.sin(_),S=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*S,o.push(u.x,u.y,u.z),f.x=x/t,f.y=M/(e.length-1),a.push(f.x,f.y);let A=c[3*M+0]*y,C=c[3*M+1],w=c[3*M+0]*S;l.push(A,C,w)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,S=y,M=y+e.length,A=y+e.length+1,C=y+1;r.push(S,M,C),r.push(A,C,M)}this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("uv",new $e(a,2)),this.setAttribute("normal",new $e(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var it=class n extends St{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*f-o;for(let _=0;_<l;_++){let y=_*u-r;g.push(y,-x,0),v.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let _=x+l*p,y=x+l*(p+1),S=x+1+l*(p+1),M=x+1+l*p;d.push(_,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xt=class n extends St{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,f=new U,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let x=[],_=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let M=S/t;u.x=-e*Math.cos(s+M*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+M*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(M+y,1-_),x.push(l++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let _=h[p][x+1],y=h[p][x],S=h[p+1][x],M=h[p+1][x+1];(p!==0||o>0)&&d.push(_,y,M),(p!==i-1||c<Math.PI)&&d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Es=class n extends St{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,x=(s+1)*d+g;o.push(v,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var kn=class n extends St{constructor(e=new mo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new Le,h=new U,u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function v(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),x(),p()}function m(_){h=e.getPointAt(_/t,h);let y=o.normals[_],S=o.binormals[_];for(let M=0;M<=s;M++){let A=M/s*Math.PI*2,C=Math.sin(A),w=-Math.cos(A);c.x=w*y.x+C*S.x,c.y=w*y.y+C*S.y,c.z=w*y.z+C*S.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let S=(s+1)*(_-1)+(y-1),M=(s+1)*_+(y-1),A=(s+1)*_+y,C=(s+1)*(_-1)+y;g.push(S,M,C),g.push(M,A,C)}}function x(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)l.x=_/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Z0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ga=class extends ws{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ha=class extends ws{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ba(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function K0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var As=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wa=class extends As{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gh:r=e,a=2*t-i;break;case vh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case gh:o=e,c=2*i-t;break;case vh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+x*o[l+S]+_*o[c+S]+y*o[u+S];return r}},qa=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Xa=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ba(t,this.TimeBufferType),this.values=ba(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ba(e.times,Array),values:ba(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case so:t=this.InterpolantFactoryMethodDiscrete;break;case Ca:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&K0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ma,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Ca;var ss=class extends On{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=so;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};Ya.prototype.ValueTypeName="color";var Za=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};Za.prototype.ValueTypeName="number";var Ka=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Fn.slerpFlat(r,0,o,l-a,o,l,c);return r}},vo=class extends On{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends On{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=so;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};ja.prototype.ValueTypeName="vector";var Sa={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},$a=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pd=new $a,xr=class{constructor(e){this.manager=e!==void 0?e:Pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=new WeakMap,Ja=class extends xr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Sa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=cr.get(o);u===void 0&&(u=[],cr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=pr("img");function c(){h(),t&&t(this);let u=cr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}cr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Sa.remove(`image:${e}`);let f=cr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Sa.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var xo=class extends xr{constructor(e){super(e)}load(e,t,i,s){let r=new cn,o=new Ja(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var Qa=class extends wn{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var fn=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var el=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vh="\\[\\]\\.:\\/",j0=new RegExp("["+Vh+"]","g"),Gh="[^"+Vh+"]",$0="[^"+Vh.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",Gh),Q0=/(WCOD+)?/.source.replace("WCOD",$0),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),ng=new RegExp("^"+J0+Q0+eg+tg+"$"),ig=["material","materials","bones","map"],_h=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(j0,"")}static parseTrackName(e){let t=ng.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ig.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=_h;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v3=new Float32Array(1);function Hh(n,e,t,i){let s=sg(i);switch(t){case Ph:return n*e;case dn:return n*e/s.components*s.byteLength;case pl:return n*e/s.components*s.byteLength;case Uh:return n*e*2/s.components*s.byteLength;case ml:return n*e*2/s.components*s.byteLength;case Dh:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case gl:return n*e*4/s.components*s.byteLength;case wo:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xl:case _l:return Math.max(n,16)*Math.max(e,8)/4;case vl:case yl:return Math.max(n,8)*Math.max(e,8)/2;case wl:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ol:case zl:case Bl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vl:case Gl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Hl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sg(n){switch(n){case xi:case Ah:return{byteLength:1,components:1};case yr:case Ch:case _r:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case yi:case ul:case li:return{byteLength:4,components:1};case Rh:case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ug(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_g=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Tg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Eg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Lg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Fg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,s1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,r1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,h1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,u1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,f1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,w1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,I1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,L1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,K1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,j1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,tv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ov=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_v=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ev=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Iv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Uv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ov=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Hv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,st={alphahash_fragment:fg,alphahash_pars_fragment:dg,alphamap_fragment:pg,alphamap_pars_fragment:mg,alphatest_fragment:gg,alphatest_pars_fragment:vg,aomap_fragment:xg,aomap_pars_fragment:yg,batching_pars_vertex:_g,batching_vertex:wg,begin_vertex:bg,beginnormal_vertex:Mg,bsdfs:Sg,iridescence_fragment:Tg,bumpmap_pars_fragment:Eg,clipping_planes_fragment:Ag,clipping_planes_pars_fragment:Cg,clipping_planes_pars_vertex:Rg,clipping_planes_vertex:Ig,color_fragment:Pg,color_pars_fragment:Dg,color_pars_vertex:Ug,color_vertex:Ng,common:Lg,cube_uv_reflection_fragment:Fg,defaultnormal_vertex:kg,displacementmap_pars_vertex:Og,displacementmap_vertex:zg,emissivemap_fragment:Bg,emissivemap_pars_fragment:Vg,colorspace_fragment:Gg,colorspace_pars_fragment:Hg,envmap_fragment:Wg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Xg,envmap_pars_vertex:Yg,envmap_physical_pars_fragment:s1,envmap_vertex:Zg,fog_vertex:Kg,fog_pars_vertex:jg,fog_fragment:$g,fog_pars_fragment:Jg,gradientmap_pars_fragment:Qg,lightmap_pars_fragment:e1,lights_lambert_fragment:t1,lights_lambert_pars_fragment:n1,lights_pars_begin:i1,lights_toon_fragment:r1,lights_toon_pars_fragment:o1,lights_phong_fragment:a1,lights_phong_pars_fragment:l1,lights_physical_fragment:c1,lights_physical_pars_fragment:h1,lights_fragment_begin:u1,lights_fragment_maps:f1,lights_fragment_end:d1,logdepthbuf_fragment:p1,logdepthbuf_pars_fragment:m1,logdepthbuf_pars_vertex:g1,logdepthbuf_vertex:v1,map_fragment:x1,map_pars_fragment:y1,map_particle_fragment:_1,map_particle_pars_fragment:w1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:M1,morphinstance_vertex:S1,morphcolor_vertex:T1,morphnormal_vertex:E1,morphtarget_pars_vertex:A1,morphtarget_vertex:C1,normal_fragment_begin:R1,normal_fragment_maps:I1,normal_pars_fragment:P1,normal_pars_vertex:D1,normal_vertex:U1,normalmap_pars_fragment:N1,clearcoat_normal_fragment_begin:L1,clearcoat_normal_fragment_maps:F1,clearcoat_pars_fragment:k1,iridescence_pars_fragment:O1,opaque_fragment:z1,packing:B1,premultiplied_alpha_fragment:V1,project_vertex:G1,dithering_fragment:H1,dithering_pars_fragment:W1,roughnessmap_fragment:q1,roughnessmap_pars_fragment:X1,shadowmap_pars_fragment:Y1,shadowmap_pars_vertex:Z1,shadowmap_vertex:K1,shadowmask_pars_fragment:j1,skinbase_vertex:$1,skinning_pars_vertex:J1,skinning_vertex:Q1,skinnormal_vertex:ev,specularmap_fragment:tv,specularmap_pars_fragment:nv,tonemapping_fragment:iv,tonemapping_pars_fragment:sv,transmission_fragment:rv,transmission_pars_fragment:ov,uv_pars_fragment:av,uv_pars_vertex:lv,uv_vertex:cv,worldpos_vertex:hv,background_vert:uv,background_frag:fv,backgroundCube_vert:dv,backgroundCube_frag:pv,cube_vert:mv,cube_frag:gv,depth_vert:vv,depth_frag:xv,distanceRGBA_vert:yv,distanceRGBA_frag:_v,equirect_vert:wv,equirect_frag:bv,linedashed_vert:Mv,linedashed_frag:Sv,meshbasic_vert:Tv,meshbasic_frag:Ev,meshlambert_vert:Av,meshlambert_frag:Cv,meshmatcap_vert:Rv,meshmatcap_frag:Iv,meshnormal_vert:Pv,meshnormal_frag:Dv,meshphong_vert:Uv,meshphong_frag:Nv,meshphysical_vert:Lv,meshphysical_frag:Fv,meshtoon_vert:kv,meshtoon_frag:Ov,points_vert:zv,points_frag:Bv,shadow_vert:Vv,shadow_frag:Gv,sprite_vert:Hv,sprite_frag:Wv},Ae={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},_i={basic:{uniforms:pn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:pn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new mt(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:pn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:pn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:pn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new mt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:pn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:pn([Ae.points,Ae.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:pn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:pn([Ae.common,Ae.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:pn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:pn([Ae.sprite,Ae.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:pn([Ae.common,Ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:pn([Ae.lights,Ae.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};_i.physical={uniforms:pn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var ql={r:0,b:0,g:0},Ds=new mi,qv=new nt;function Xv(n,e,t,i,s,r,o){let a=new mt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1,S=g(_);S===null?p(a,c):S&&S.isColor&&(p(S,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,y){let S=g(y);S&&(S.isCubeTexture||S.mapping===yo)?(h===void 0&&(h=new Ue(new _n(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Ps(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ds.copy(y.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qv.makeRotationFromEuler(Ds)),h.material.toneMapped=ut.getTransfer(S.colorSpace)!==bt,(u!==S||f!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ue(new it(2,2),new ze({name:"BackgroundMaterial",uniforms:Ps(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(S.colorSpace)!==bt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(ql,zh(n)),i.buffers.color.setClear(ql.r,ql.g,ql.b,y,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:m,dispose:x}}function Yv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,P,D,F,V){let G=!1,H=u(F,D,P);r!==H&&(r=H,l(r.object)),G=d(b,F,D,V),G&&g(b,F,D,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(b,P,D,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,P,D){let F=D.wireframe===!0,V=i[b.id];V===void 0&&(V={},i[b.id]=V);let G=V[P.id];G===void 0&&(G={},V[P.id]=G);let H=G[F];return H===void 0&&(H=f(c()),G[F]=H),H}function f(b){let P=[],D=[],F=[];for(let V=0;V<t;V++)P[V]=0,D[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,P,D,F){let V=r.attributes,G=P.attributes,H=0,te=D.getAttributes();for(let K in te)if(te[K].location>=0){let he=V[K],Ee=G[K];if(Ee===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(Ee=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(Ee=b.instanceColor)),he===void 0||he.attribute!==Ee||Ee&&he.data!==Ee.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function g(b,P,D,F){let V={},G=P.attributes,H=0,te=D.getAttributes();for(let K in te)if(te[K].location>=0){let he=G[K];he===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(he=b.instanceColor));let Ee={};Ee.attribute=he,he&&he.data&&(Ee.data=he.data),V[K]=Ee,H++}r.attributes=V,r.attributesNum=H,r.index=F}function v(){let b=r.newAttributes;for(let P=0,D=b.length;P<D;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){let D=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;D[b]=1,F[b]===0&&(n.enableVertexAttribArray(b),F[b]=1),V[b]!==P&&(n.vertexAttribDivisor(b,P),V[b]=P)}function x(){let b=r.newAttributes,P=r.enabledAttributes;for(let D=0,F=P.length;D<F;D++)P[D]!==b[D]&&(n.disableVertexAttribArray(D),P[D]=0)}function _(b,P,D,F,V,G,H){H===!0?n.vertexAttribIPointer(b,P,D,V,G):n.vertexAttribPointer(b,P,D,F,V,G)}function y(b,P,D,F){v();let V=F.attributes,G=D.getAttributes(),H=P.defaultAttributeValues;for(let te in G){let K=G[te];if(K.location>=0){let se=V[te];if(se===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(se=b.instanceColor)),se!==void 0){let he=se.normalized,Ee=se.itemSize,q=e.get(se);if(q===void 0)continue;let re=q.buffer,oe=q.type,B=q.bytesPerElement,k=oe===n.INT||oe===n.UNSIGNED_INT||se.gpuType===ul;if(se.isInterleavedBufferAttribute){let N=se.data,J=N.stride,ee=se.offset;if(N.isInstancedInterleavedBuffer){for(let W=0;W<K.locationSize;W++)p(K.location+W,N.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let W=0;W<K.locationSize;W++)m(K.location+W);n.bindBuffer(n.ARRAY_BUFFER,re);for(let W=0;W<K.locationSize;W++)_(K.location+W,Ee/K.locationSize,oe,he,J*B,(ee+Ee/K.locationSize*W)*B,k)}else{if(se.isInstancedBufferAttribute){for(let N=0;N<K.locationSize;N++)p(K.location+N,se.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let N=0;N<K.locationSize;N++)m(K.location+N);n.bindBuffer(n.ARRAY_BUFFER,re);for(let N=0;N<K.locationSize;N++)_(K.location+N,Ee/K.locationSize,oe,he,Ee*B,Ee/K.locationSize*N*B,k)}}else if(H!==void 0){let he=H[te];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(K.location,he);break;case 3:n.vertexAttrib3fv(K.location,he);break;case 4:n.vertexAttrib4fv(K.location,he);break;default:n.vertexAttrib1fv(K.location,he)}}}}x()}function S(){C();for(let b in i){let P=i[b];for(let D in P){let F=P[D];for(let V in F)h(F[V].object),delete F[V];delete P[D]}delete i[b]}}function M(b){if(i[b.id]===void 0)return;let P=i[b.id];for(let D in P){let F=P[D];for(let V in F)h(F[V].object),delete F[V];delete P[D]}delete i[b.id]}function A(b){for(let P in i){let D=i[P];if(D[b.id]===void 0)continue;let F=D[b.id];for(let V in F)h(F[V].object),delete F[V];delete D[b.id]}}function C(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Zv(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Kv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==$n&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===_r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==xi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==li&&!C)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:S,maxSamples:M}}function jv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new di,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:i,_=x*4,y=p.clippingState||null;c.value=y,y=h(g,f,_,d);for(let S=0;S!==_;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function $v(n){let e=new WeakMap;function t(o,a){return a===ll?o.mapping=Rs:a===cl&&(o.mapping=Is),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ll||a===cl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ua(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Tr=4,Dd=[.125,.215,.35,.446,.526,.582],Ls=20,Wh=new Qa,Ud=new mt,qh=null,Xh=0,Yh=0,Zh=!1,Ns=(1+Math.sqrt(5))/2,Sr=1/Ns,Nd=[new U(-Ns,Sr,0),new U(Ns,Sr,0),new U(-Sr,0,Ns),new U(Sr,0,Ns),new U(0,Ns,-Sr),new U(0,Ns,Sr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Jv=new U,Zl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Jv}=r;qh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qh,Xh,Yh),this._renderer.xr.enabled=Zh,e.scissorTest=!1,Xl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yt,minFilter:yt,generateMipmaps:!1,type:_r,format:$n,colorSpace:_s,depthBuffer:!1},s=Ld(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qv(r)),this._blurMaterial=ex(r,e,t)}return s}_compileMaterial(e){let t=new Ue(this._lodPlanes[0],e);this._renderer.compile(t,Wh)}_sceneToCubeUV(e,t,i,s,r){let c=new qt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ud),u.toneMapping=Oi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new gi({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),m=new Ue(new _n,v),p=!1,x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,p=!0):(v.color.copy(Ud),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let S=this._cubeSize;Xl(s,y*S,_>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Rs||e.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Xl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Wh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nd[(s-r-1)%Nd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ue(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ls-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ls;m>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ls}`);let p=[],x=0;for(let A=0;A<Ls;++A){let C=A/v,w=Math.exp(-C*C/2);p.push(w),A===0?x+=w:A<m&&(x+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let y=this._sizeLods[s],S=3*y*(s>_-Tr?s-_+Tr:0),M=4*(this._cubeSize-y);Xl(t,S,M,3*y,2*y),c.setRenderTarget(t),c.render(u,Wh)}};function Qv(n){let e=[],t=[],i=[],s=n,r=n-Tr+1+Dd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Tr?c=Dd[o-n+Tr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*d),_=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let M=0;M<d;M++){let A=M%3*2/3-1,C=M>2?0:-1,w=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];x.set(w,v*g*M),_.set(f,m*g*M);let b=[M,M,M,M,M,M];y.set(b,p*g*M)}let S=new St;S.setAttribute("position",new Mt(x,v)),S.setAttribute("uv",new Mt(_,m)),S.setAttribute("faceIndex",new Mt(y,p)),e.push(S),s>Tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ld(n,e,t){let i=new Gt(n,e,t);return i.texture.mapping=yo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ex(n,e,t){let i=new Float32Array(Ls),s=new U(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Fd(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function kd(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function su(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function tx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ll||c===cl,h=c===Rs||c===Is;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Zl(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Zl(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function nx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&mr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ix(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let _=0,y=x.length;_<y;_+=3){let S=x[_+0],M=x[_+1],A=x[_+2];f.push(S,M,M,A,A,S)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let S=_+0,M=_+1,A=_+2;f.push(S,M,M,A,A,S)}}else return;let m=new(Oh(f)?co:bs)(f,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function sx(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*v[x];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ox(n,e,t){let i=new WeakMap,s=new It;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*u),A=new ao(M,y,S,u);A.type=li,A.needsUpdate=!0;let C=_*4;for(let b=0;b<u;b++){let P=m[b],D=p[b],F=x[b],V=y*S*4*b;for(let G=0;G<P.count;G++){let H=G*C;d===!0&&(s.fromBufferAttribute(P,G),M[V+H+0]=s.x,M[V+H+1]=s.y,M[V+H+2]=s.z,M[V+H+3]=0),g===!0&&(s.fromBufferAttribute(D,G),M[V+H+4]=s.x,M[V+H+5]=s.y,M[V+H+6]=s.z,M[V+H+7]=0),v===!0&&(s.fromBufferAttribute(F,G),M[V+H+8]=s.x,M[V+H+9]=s.y,M[V+H+10]=s.z,M[V+H+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Le(y,S)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function ax(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var np=new cn,Od=new Ss(1,1),ip=new ao,sp=new Zn,rp=new ho,zd=[],Bd=[],Vd=new Float32Array(16),Gd=new Float32Array(9),Hd=new Float32Array(4);function Ar(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=zd[s];if(r===void 0&&(r=new Float32Array(s),zd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function jl(n,e){let t=Bd[e];t===void 0&&(t=new Int32Array(e),Bd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function fx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;Hd.set(i),n.uniformMatrix2fv(this.addr,!1,Hd),Qt(t,i)}}function dx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;Gd.set(i),n.uniformMatrix3fv(this.addr,!1,Gd),Qt(t,i)}}function px(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;Vd.set(i),n.uniformMatrix4fv(this.addr,!1,Vd),Qt(t,i)}}function mx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function yx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function Mx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Od.compareFunction=Nh,r=Od):r=np,t.setTexture2D(e||r,s)}function Sx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||sp,s)}function Tx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||rp,s)}function Ex(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ip,s)}function Ax(n){switch(n){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return fx;case 35675:return dx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return vx;case 35669:case 35673:return xx;case 5125:return yx;case 36294:return _x;case 36295:return wx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ex}}function Cx(n,e){n.uniform1fv(this.addr,e)}function Rx(n,e){let t=Ar(e,this.size,2);n.uniform2fv(this.addr,t)}function Ix(n,e){let t=Ar(e,this.size,3);n.uniform3fv(this.addr,t)}function Px(n,e){let t=Ar(e,this.size,4);n.uniform4fv(this.addr,t)}function Dx(n,e){let t=Ar(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ux(n,e){let t=Ar(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Nx(n,e){let t=Ar(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lx(n,e){n.uniform1iv(this.addr,e)}function Fx(n,e){n.uniform2iv(this.addr,e)}function kx(n,e){n.uniform3iv(this.addr,e)}function Ox(n,e){n.uniform4iv(this.addr,e)}function zx(n,e){n.uniform1uiv(this.addr,e)}function Bx(n,e){n.uniform2uiv(this.addr,e)}function Vx(n,e){n.uniform3uiv(this.addr,e)}function Gx(n,e){n.uniform4uiv(this.addr,e)}function Hx(n,e,t){let i=this.cache,s=e.length,r=jl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||np,r[o])}function Wx(n,e,t){let i=this.cache,s=e.length,r=jl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sp,r[o])}function qx(n,e,t){let i=this.cache,s=e.length,r=jl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||rp,r[o])}function Xx(n,e,t){let i=this.cache,s=e.length,r=jl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ip,r[o])}function Yx(n){switch(n){case 5126:return Cx;case 35664:return Rx;case 35665:return Ix;case 35666:return Px;case 35674:return Dx;case 35675:return Ux;case 35676:return Nx;case 5124:case 35670:return Lx;case 35667:case 35671:return Fx;case 35668:case 35672:return kx;case 35669:case 35673:return Ox;case 5125:return zx;case 36294:return Bx;case 36295:return Vx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Xx}}var jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ax(t.type)}},$h=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yx(t.type)}},Jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function Wd(n,e){n.seq.push(e),n.map[e.id]=e}function Zx(n,e,t){let i=n.name,s=i.length;for(Kh.lastIndex=0;;){let r=Kh.exec(i),o=Kh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Wd(t,l===void 0?new jh(a,n,e):new $h(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Jh(a),Wd(t,u)),t=u}}}var Er=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Zx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function qd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Kx=37297,jx=0;function $x(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Xd=new tt;function Jx(n){ut._getMatrix(Xd,ut.workingColorSpace,n);let e=`mat3( ${Xd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case ro:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$x(n.getShaderSource(e),a)}else return r}function Qx(n,e){let t=Jx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ey(n,e){let t;switch(e){case ld:t="Linear";break;case cd:t="Reinhard";break;case hd:t="Cineon";break;case ud:t="ACESFilmic";break;case dd:t="AgX";break;case pd:t="Neutral";break;case fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yl=new U;function ty(){ut.getLuminanceCoefficients(Yl);let n=Yl.x.toFixed(4),e=Yl.y.toFixed(4),t=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ny(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function iy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function To(n){return n!==""}function Zd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(n){return n.replace(ry,ay)}var oy=new Map;function ay(n,e){let t=st[e];if(t===void 0){let i=oy.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Qh(t)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(n){return n.replace(ly,cy)}function cy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $d(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function hy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function uy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rs:case Is:e="ENVMAP_TYPE_CUBE";break;case yo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Is:e="ENVMAP_MODE_REFRACTION";break}return e}function dy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Th:e="ENVMAP_BLENDING_MULTIPLY";break;case od:e="ENVMAP_BLENDING_MIX";break;case ad:e="ENVMAP_BLENDING_ADD";break}return e}function py(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function my(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=hy(t),l=uy(t),h=fy(t),u=dy(t),f=py(t),d=ny(t),g=iy(r),v=s.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(To).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(To).join(`
`),p.length>0&&(p+=`
`)):(m=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),p=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?st.tonemapping_pars_fragment:"",t.toneMapping!==Oi?ey("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Qx("linearToOutputTexel",t.outputColorSpace),ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(To).join(`
`)),o=Qh(o),o=Zd(o,t),o=Kd(o,t),a=Qh(a),a=Zd(a,t),a=Kd(a,t),o=jd(o),a=jd(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+o,y=x+p+a,S=qd(s,s.VERTEX_SHADER,_),M=qd(s,s.FRAGMENT_SHADER,y);s.attachShader(v,S),s.attachShader(v,M),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(P){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(S)||"",V=s.getShaderInfoLog(M)||"",G=D.trim(),H=F.trim(),te=V.trim(),K=!0,se=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,S,M);else{let he=Yd(s,S,"vertex"),Ee=Yd(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+he+`
`+Ee)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||te==="")&&(se=!1);se&&(P.diagnostics={runnable:K,programLog:G,vertexShader:{log:H,prefix:m},fragmentShader:{log:te,prefix:p}})}s.deleteShader(S),s.deleteShader(M),C=new Er(s,v),w=sy(s,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Kx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=M,this}var gy=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new tu(e),t.set(e,i)),i}},tu=class{constructor(e){this.id=gy++,this.code=e,this.usedTimes=0}};function vy(n,e,t,i,s,r,o){let a=new lo,c=new eu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,P,D,F){let V=D.fog,G=F.geometry,H=w.isMeshStandardMaterial?D.environment:null,te=(w.isMeshStandardMaterial?t:e).get(w.envMap||H),K=te&&te.mapping===yo?te.image.height:null,se=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let he=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ee=he!==void 0?he.length:0,q=0;G.morphAttributes.position!==void 0&&(q=1),G.morphAttributes.normal!==void 0&&(q=2),G.morphAttributes.color!==void 0&&(q=3);let re,oe,B,k;if(se){let xt=_i[se];re=xt.vertexShader,oe=xt.fragmentShader}else re=w.vertexShader,oe=w.fragmentShader,c.update(w),B=c.getVertexShaderID(w),k=c.getFragmentShaderID(w);let N=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),ee=F.isInstancedMesh===!0,W=F.isBatchedMesh===!0,j=!!w.map,me=!!w.matcap,I=!!te,fe=!!w.aoMap,de=!!w.lightMap,ge=!!w.bumpMap,ue=!!w.normalMap,Ce=!!w.displacementMap,xe=!!w.emissiveMap,ae=!!w.metalnessMap,Ge=!!w.roughnessMap,We=w.anisotropy>0,R=w.clearcoat>0,T=w.dispersion>0,L=w.iridescence>0,X=w.sheen>0,ie=w.transmission>0,$=We&&!!w.anisotropyMap,_e=R&&!!w.clearcoatMap,le=R&&!!w.clearcoatNormalMap,be=R&&!!w.clearcoatRoughnessMap,Re=L&&!!w.iridescenceMap,pe=L&&!!w.iridescenceThicknessMap,Se=X&&!!w.sheenColorMap,Ve=X&&!!w.sheenRoughnessMap,ke=!!w.specularMap,Te=!!w.specularColorMap,Je=!!w.specularIntensityMap,z=ie&&!!w.transmissionMap,ye=ie&&!!w.thicknessMap,Me=!!w.gradientMap,Pe=!!w.alphaMap,ve=w.alphaTest>0,ce=!!w.alphaHash,Oe=!!w.extensions,Qe=Oi;w.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Qe=n.toneMapping);let Dt={shaderID:se,shaderType:w.type,shaderName:w.name,vertexShader:re,fragmentShader:oe,defines:w.defines,customVertexShaderID:B,customFragmentShaderID:k,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:W,batchingColor:W&&F._colorsTexture!==null,instancing:ee,instancingColor:ee&&F.instanceColor!==null,instancingMorph:ee&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:N===null?n.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:_s,alphaToCoverage:!!w.alphaToCoverage,map:j,matcap:me,envMap:I,envMapMode:I&&te.mapping,envMapCubeUVHeight:K,aoMap:fe,lightMap:de,bumpMap:ge,normalMap:ue,displacementMap:f&&Ce,emissiveMap:xe,normalMapObjectSpace:ue&&w.normalMapType===yd,normalMapTangentSpace:ue&&w.normalMapType===xd,metalnessMap:ae,roughnessMap:Ge,anisotropy:We,anisotropyMap:$,clearcoat:R,clearcoatMap:_e,clearcoatNormalMap:le,clearcoatRoughnessMap:be,dispersion:T,iridescence:L,iridescenceMap:Re,iridescenceThicknessMap:pe,sheen:X,sheenColorMap:Se,sheenRoughnessMap:Ve,specularMap:ke,specularColorMap:Te,specularIntensityMap:Je,transmission:ie,transmissionMap:z,thicknessMap:ye,gradientMap:Me,opaque:w.transparent===!1&&w.blending===Fi&&w.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ve,alphaHash:ce,combine:w.combine,mapUv:j&&v(w.map.channel),aoMapUv:fe&&v(w.aoMap.channel),lightMapUv:de&&v(w.lightMap.channel),bumpMapUv:ge&&v(w.bumpMap.channel),normalMapUv:ue&&v(w.normalMap.channel),displacementMapUv:Ce&&v(w.displacementMap.channel),emissiveMapUv:xe&&v(w.emissiveMap.channel),metalnessMapUv:ae&&v(w.metalnessMap.channel),roughnessMapUv:Ge&&v(w.roughnessMap.channel),anisotropyMapUv:$&&v(w.anisotropyMap.channel),clearcoatMapUv:_e&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:le&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&v(w.sheenRoughnessMap.channel),specularMapUv:ke&&v(w.specularMap.channel),specularColorMapUv:Te&&v(w.specularColorMap.channel),specularIntensityMapUv:Je&&v(w.specularIntensityMap.channel),transmissionMapUv:z&&v(w.transmissionMap.channel),thicknessMapUv:ye&&v(w.thicknessMap.channel),alphaMapUv:Pe&&v(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ue||We),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(j||Pe),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:F.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qe,decodeVideoTexture:j&&w.map.isVideoTexture===!0&&ut.getTransfer(w.map.colorSpace)===bt,decodeVideoTextureEmissive:xe&&w.emissiveMap.isVideoTexture===!0&&ut.getTransfer(w.emissiveMap.colorSpace)===bt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_t,flipSided:w.side===Yt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Oe&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&w.extensions.multiDraw===!0||W)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)b.push(P),b.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(x(b,w),_(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function x(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function _(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let b=g[w.type],P;if(b){let D=_i[b];P=Id.clone(D.uniforms)}else P=w.uniforms;return P}function S(w,b){let P;for(let D=0,F=h.length;D<F;D++){let V=h[D];if(V.cacheKey===b){P=V,++P.usedTimes;break}}return P===void 0&&(P=new my(n,b,w,r),h.push(P)),P}function M(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function A(w){c.remove(w)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:C}}function xy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function yy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Jd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||yy),i.length>1&&i.sort(f||Jd),s.length>1&&s.sort(f||Jd)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function _y(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Qd,n.set(i,[o])):s>=r.length?(o=new Qd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function wy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new mt};break;case"SpotLight":t={position:new U,direction:new U,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function by(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var My=0;function Sy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ty(n){let e=new wy,t=by(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new nt,o=new nt;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,_=0,y=0,S=0,M=0,A=0;l.sort(Sy);for(let w=0,b=l.length;w<b;w++){let P=l[w],D=P.color,F=P.intensity,V=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=D.r*F,u+=D.g*F,f+=D.b*F;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],F);A++}else if(P.isDirectionalLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,K=t.get(P);K.shadowIntensity=te.intensity,K.shadowBias=te.bias,K.shadowNormalBias=te.normalBias,K.shadowRadius=te.radius,K.shadowMapSize=te.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=P.shadow.matrix,x++}i.directional[d]=H,d++}else if(P.isSpotLight){let H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(D).multiplyScalar(F),H.distance=V,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[v]=H;let te=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,te.updateMatrices(P),P.castShadow&&M++),i.spotLightMatrix[v]=te.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=te.intensity,K.shadowBias=te.bias,K.shadowNormalBias=te.normalBias,K.shadowRadius=te.radius,K.shadowMapSize=te.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=G,y++}v++}else if(P.isRectAreaLight){let H=e.get(P);H.color.copy(D).multiplyScalar(F),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=H,m++}else if(P.isPointLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let te=P.shadow,K=t.get(P);K.shadowIntensity=te.intensity,K.shadowBias=te.bias,K.shadowNormalBias=te.normalBias,K.shadowRadius=te.radius,K.shadowMapSize=te.mapSize,K.shadowCameraNear=te.camera.near,K.shadowCameraFar=te.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=H,g++}else if(P.isHemisphereLight){let H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(F),H.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==S||C.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+S-M,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=S,C.numLightProbes=A,i.version=My++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let _=l[p];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function ep(n){let e=new Ty(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ey(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ep(n),e.set(s,[a])):r>=o.length?(a=new ep(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ry(n,e,t){let i=new Ms,s=new Le,r=new Le,o=new It,a=new Ga({depthPacking:vd}),c=new Ha,l={},h=t.maxTextureSize,u={[Li]:Yt,[Yt]:Li,[_t]:_t},f=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Ay,fragmentShader:Cy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ue(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let p=this.type;this.render=function(M,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ai),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==vi&&this.type===vi,V=p===vi&&this.type!==vi;for(let G=0,H=M.length;G<H;G++){let te=M[G],K=te.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let se=K.getFrameExtents();if(s.multiply(se),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,K.mapSize.y=r.y)),K.map===null||F===!0||V===!0){let Ee=this.type!==vi?{minFilter:Tn,magFilter:Tn}:{};K.map!==null&&K.map.dispose(),K.map=new Gt(s.x,s.y,Ee),K.map.texture.name=te.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let he=K.getViewportCount();for(let Ee=0;Ee<he;Ee++){let q=K.getViewport(Ee);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),D.viewport(o),K.updateMatrices(te,Ee),i=K.getFrustum(),y(A,C,K.camera,te,this.type)}K.isPointLightShadow!==!0&&this.type===vi&&x(K,C),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,P)};function x(M,A){let C=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Gt(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(A,null,C,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(A,null,C,d,v,null)}function _(M,A,C,w){let b=null,P=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)b=P;else if(b=C.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=b.uuid,F=A.uuid,V=l[D];V===void 0&&(V={},l[D]=V);let G=V[F];G===void 0&&(G=b.clone(),V[F]=G,A.addEventListener("dispose",S)),b=G}if(b.visible=A.visible,b.wireframe=A.wireframe,w===vi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=n.properties.get(b);D.light=C}return b}function y(M,A,C,w,b){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===vi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let F=e.update(M),V=M.material;if(Array.isArray(V)){let G=F.groups;for(let H=0,te=G.length;H<te;H++){let K=G[H],se=V[K.materialIndex];if(se&&se.visible){let he=_(M,se,w,b);M.onBeforeShadow(n,M,A,C,F,he,K),n.renderBufferDirect(C,null,F,he,M,K),M.onAfterShadow(n,M,A,C,F,he,K)}}}else if(V.visible){let G=_(M,V,w,b);M.onBeforeShadow(n,M,A,C,F,G,null),n.renderBufferDirect(C,null,F,G,M,null),M.onAfterShadow(n,M,A,C,F,G,null)}}let D=M.children;for(let F=0,V=D.length;F<V;F++)y(D[F],A,C,w,b)}function S(M){M.target.removeEventListener("dispose",S);for(let C in l){let w=l[C],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var Iy={[tl]:nl,[il]:ol,[sl]:al,[ys]:rl,[nl]:tl,[ol]:il,[al]:sl,[rl]:ys};function Py(n,e){function t(){let z=!1,ye=new It,Me=null,Pe=new It(0,0,0,0);return{setMask:function(ve){Me!==ve&&!z&&(n.colorMask(ve,ve,ve,ve),Me=ve)},setLocked:function(ve){z=ve},setClear:function(ve,ce,Oe,Qe,Dt){Dt===!0&&(ve*=Qe,ce*=Qe,Oe*=Qe),ye.set(ve,ce,Oe,Qe),Pe.equals(ye)===!1&&(n.clearColor(ve,ce,Oe,Qe),Pe.copy(ye))},reset:function(){z=!1,Me=null,Pe.set(-1,0,0,0)}}}function i(){let z=!1,ye=!1,Me=null,Pe=null,ve=null;return{setReversed:function(ce){if(ye!==ce){let Oe=e.get("EXT_clip_control");ce?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ye=ce;let Qe=ve;ve=null,this.setClear(Qe)}},getReversed:function(){return ye},setTest:function(ce){ce?N(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(ce){Me!==ce&&!z&&(n.depthMask(ce),Me=ce)},setFunc:function(ce){if(ye&&(ce=Iy[ce]),Pe!==ce){switch(ce){case tl:n.depthFunc(n.NEVER);break;case nl:n.depthFunc(n.ALWAYS);break;case il:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case sl:n.depthFunc(n.EQUAL);break;case rl:n.depthFunc(n.GEQUAL);break;case ol:n.depthFunc(n.GREATER);break;case al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=ce}},setLocked:function(ce){z=ce},setClear:function(ce){ve!==ce&&(ye&&(ce=1-ce),n.clearDepth(ce),ve=ce)},reset:function(){z=!1,Me=null,Pe=null,ve=null,ye=!1}}}function s(){let z=!1,ye=null,Me=null,Pe=null,ve=null,ce=null,Oe=null,Qe=null,Dt=null;return{setTest:function(xt){z||(xt?N(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(xt){ye!==xt&&!z&&(n.stencilMask(xt),ye=xt)},setFunc:function(xt,Ci,fi){(Me!==xt||Pe!==Ci||ve!==fi)&&(n.stencilFunc(xt,Ci,fi),Me=xt,Pe=Ci,ve=fi)},setOp:function(xt,Ci,fi){(ce!==xt||Oe!==Ci||Qe!==fi)&&(n.stencilOp(xt,Ci,fi),ce=xt,Oe=Ci,Qe=fi)},setLocked:function(xt){z=xt},setClear:function(xt){Dt!==xt&&(n.clearStencil(xt),Dt=xt)},reset:function(){z=!1,ye=null,Me=null,Pe=null,ve=null,ce=null,Oe=null,Qe=null,Dt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,S=null,M=null,A=new mt(0,0,0),C=0,w=!1,b=null,P=null,D=null,F=null,V=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=te>=1):K.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=te>=2);let se=null,he={},Ee=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),re=new It().fromArray(Ee),oe=new It().fromArray(q);function B(z,ye,Me,Pe){let ve=new Uint8Array(4),ce=n.createTexture();n.bindTexture(z,ce),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<Me;Oe++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(ye+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ce}let k={};k[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(n.DEPTH_TEST),o.setFunc(ys),ge(!1),ue(wh),N(n.CULL_FACE),fe(ai);function N(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function J(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function ee(z,ye){return u[z]!==ye?(n.bindFramebuffer(z,ye),u[z]=ye,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ye),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function W(z,ye){let Me=d,Pe=!1;if(z){Me=f.get(ye),Me===void 0&&(Me=[],f.set(ye,Me));let ve=z.textures;if(Me.length!==ve.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Oe=ve.length;ce<Oe;ce++)Me[ce]=n.COLOR_ATTACHMENT0+ce;Me.length=ve.length,Pe=!0}}else Me[0]!==n.BACK&&(Me[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(Me)}function j(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let me={[is]:n.FUNC_ADD,[Hf]:n.FUNC_SUBTRACT,[Wf]:n.FUNC_REVERSE_SUBTRACT};me[qf]=n.MIN,me[Xf]=n.MAX;let I={[Yf]:n.ZERO,[Zf]:n.ONE,[Kf]:n.SRC_COLOR,[Ta]:n.SRC_ALPHA,[td]:n.SRC_ALPHA_SATURATE,[Qf]:n.DST_COLOR,[$f]:n.DST_ALPHA,[jf]:n.ONE_MINUS_SRC_COLOR,[Ea]:n.ONE_MINUS_SRC_ALPHA,[ed]:n.ONE_MINUS_DST_COLOR,[Jf]:n.ONE_MINUS_DST_ALPHA,[nd]:n.CONSTANT_COLOR,[id]:n.ONE_MINUS_CONSTANT_COLOR,[sd]:n.CONSTANT_ALPHA,[rd]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(z,ye,Me,Pe,ve,ce,Oe,Qe,Dt,xt){if(z===ai){v===!0&&(J(n.BLEND),v=!1);return}if(v===!1&&(N(n.BLEND),v=!0),z!==Gf){if(z!==m||xt!==w){if((p!==is||y!==is)&&(n.blendEquation(n.FUNC_ADD),p=is,y=is),xt)switch(z){case Fi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cs:n.blendFunc(n.ONE,n.ONE);break;case Mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Fi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,_=null,S=null,M=null,A.set(0,0,0),C=0,m=z,w=xt}return}ve=ve||ye,ce=ce||Me,Oe=Oe||Pe,(ye!==p||ve!==y)&&(n.blendEquationSeparate(me[ye],me[ve]),p=ye,y=ve),(Me!==x||Pe!==_||ce!==S||Oe!==M)&&(n.blendFuncSeparate(I[Me],I[Pe],I[ce],I[Oe]),x=Me,_=Pe,S=ce,M=Oe),(Qe.equals(A)===!1||Dt!==C)&&(n.blendColor(Qe.r,Qe.g,Qe.b,Dt),A.copy(Qe),C=Dt),m=z,w=!1}function de(z,ye){z.side===_t?J(n.CULL_FACE):N(n.CULL_FACE);let Me=z.side===Yt;ye&&(Me=!Me),ge(Me),z.blending===Fi&&z.transparent===!1?fe(ai):fe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Pe=z.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),xe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?N(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(z){b!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),b=z)}function ue(z){z!==zf?(N(n.CULL_FACE),z!==P&&(z===wh?n.cullFace(n.BACK):z===Bf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),P=z}function Ce(z){z!==D&&(H&&n.lineWidth(z),D=z)}function xe(z,ye,Me){z?(N(n.POLYGON_OFFSET_FILL),(F!==ye||V!==Me)&&(n.polygonOffset(ye,Me),F=ye,V=Me)):J(n.POLYGON_OFFSET_FILL)}function ae(z){z?N(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function Ge(z){z===void 0&&(z=n.TEXTURE0+G-1),se!==z&&(n.activeTexture(z),se=z)}function We(z,ye,Me){Me===void 0&&(se===null?Me=n.TEXTURE0+G-1:Me=se);let Pe=he[Me];Pe===void 0&&(Pe={type:void 0,texture:void 0},he[Me]=Pe),(Pe.type!==z||Pe.texture!==ye)&&(se!==Me&&(n.activeTexture(Me),se=Me),n.bindTexture(z,ye||k[z]),Pe.type=z,Pe.texture=ye)}function R(){let z=he[se];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function L(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(z){re.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),re.copy(z))}function Ve(z){oe.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),oe.copy(z))}function ke(z,ye){let Me=l.get(ye);Me===void 0&&(Me=new WeakMap,l.set(ye,Me));let Pe=Me.get(z);Pe===void 0&&(Pe=n.getUniformBlockIndex(ye,z.name),Me.set(z,Pe))}function Te(z,ye){let Pe=l.get(ye).get(z);c.get(ye)!==Pe&&(n.uniformBlockBinding(ye,Pe,z.__bindingPointIndex),c.set(ye,Pe))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},se=null,he={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,S=null,M=null,A=new mt(0,0,0),C=0,w=!1,b=null,P=null,D=null,F=null,V=null,re.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:J,bindFramebuffer:ee,drawBuffers:W,useProgram:j,setBlending:fe,setMaterial:de,setFlipSided:ge,setCullFace:ue,setLineWidth:Ce,setPolygonOffset:xe,setScissorTest:ae,activeTexture:Ge,bindTexture:We,unbindTexture:R,compressedTexImage2D:T,compressedTexImage3D:L,texImage2D:Re,texImage3D:pe,updateUBOMapping:ke,uniformBlockBinding:Te,texStorage2D:le,texStorage3D:be,texSubImage2D:X,texSubImage3D:ie,compressedTexSubImage2D:$,compressedTexSubImage3D:_e,scissor:Se,viewport:Ve,reset:Je}}function Dy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return d?new OffscreenCanvas(R,T):pr("canvas")}function v(R,T,L){let X=1,ie=We(R);if((ie.width>L||ie.height>L)&&(X=L/Math.max(ie.width,ie.height)),X<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let $=Math.floor(X*ie.width),_e=Math.floor(X*ie.height);u===void 0&&(u=g($,_e));let le=T?g($,_e):u;return le.width=$,le.height=_e,le.getContext("2d").drawImage(R,0,0,$,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+$+"x"+_e+")."),le}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(R,T,L,X,ie=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=T;if(T===n.RED&&(L===n.FLOAT&&($=n.R32F),L===n.HALF_FLOAT&&($=n.R16F),L===n.UNSIGNED_BYTE&&($=n.R8)),T===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&($=n.R8UI),L===n.UNSIGNED_SHORT&&($=n.R16UI),L===n.UNSIGNED_INT&&($=n.R32UI),L===n.BYTE&&($=n.R8I),L===n.SHORT&&($=n.R16I),L===n.INT&&($=n.R32I)),T===n.RG&&(L===n.FLOAT&&($=n.RG32F),L===n.HALF_FLOAT&&($=n.RG16F),L===n.UNSIGNED_BYTE&&($=n.RG8)),T===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&($=n.RG8UI),L===n.UNSIGNED_SHORT&&($=n.RG16UI),L===n.UNSIGNED_INT&&($=n.RG32UI),L===n.BYTE&&($=n.RG8I),L===n.SHORT&&($=n.RG16I),L===n.INT&&($=n.RG32I)),T===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&($=n.RGB8UI),L===n.UNSIGNED_SHORT&&($=n.RGB16UI),L===n.UNSIGNED_INT&&($=n.RGB32UI),L===n.BYTE&&($=n.RGB8I),L===n.SHORT&&($=n.RGB16I),L===n.INT&&($=n.RGB32I)),T===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&($=n.RGBA8UI),L===n.UNSIGNED_SHORT&&($=n.RGBA16UI),L===n.UNSIGNED_INT&&($=n.RGBA32UI),L===n.BYTE&&($=n.RGBA8I),L===n.SHORT&&($=n.RGBA16I),L===n.INT&&($=n.RGBA32I)),T===n.RGB&&(L===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),L===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),T===n.RGBA){let _e=ie?ro:ut.getTransfer(X);L===n.FLOAT&&($=n.RGBA32F),L===n.HALF_FLOAT&&($=n.RGBA16F),L===n.UNSIGNED_BYTE&&($=_e===bt?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(R,T){let L;return R?T===null||T===yi||T===wr?L=n.DEPTH24_STENCIL8:T===li?L=n.DEPTH32F_STENCIL8:T===yr&&(L=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===yi||T===wr?L=n.DEPTH_COMPONENT24:T===li?L=n.DEPTH_COMPONENT32F:T===yr&&(L=n.DEPTH_COMPONENT16),L}function S(R,T){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tn&&R.minFilter!==yt?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function M(R){let T=R.target;T.removeEventListener("dispose",M),C(T),T.isVideoTexture&&h.delete(T)}function A(R){let T=R.target;T.removeEventListener("dispose",A),b(T)}function C(R){let T=i.get(R);if(T.__webglInit===void 0)return;let L=R.source,X=f.get(L);if(X){let ie=X[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&w(R),Object.keys(X).length===0&&f.delete(L)}i.remove(R)}function w(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let L=R.source,X=f.get(L);delete X[T.__cacheKey],o.memory.textures--}function b(R){let T=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(T.__webglFramebuffer[X]))for(let ie=0;ie<T.__webglFramebuffer[X].length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[X][ie]);else n.deleteFramebuffer(T.__webglFramebuffer[X]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[X])}else{if(Array.isArray(T.__webglFramebuffer))for(let X=0;X<T.__webglFramebuffer.length;X++)n.deleteFramebuffer(T.__webglFramebuffer[X]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let X=0;X<T.__webglColorRenderbuffer.length;X++)T.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[X]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let L=R.textures;for(let X=0,ie=L.length;X<ie;X++){let $=i.get(L[X]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(L[X])}i.remove(R)}let P=0;function D(){P=0}function F(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function V(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function G(R,T){let L=i.get(R);if(R.isVideoTexture&&ae(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&L.__version!==R.version){let X=R.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(L,R,T);return}}else R.isExternalTexture&&(L.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+T)}function H(R,T){let L=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&L.__version!==R.version){k(L,R,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+T)}function te(R,T){let L=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&L.__version!==R.version){k(L,R,T);return}t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+T)}function K(R,T){let L=i.get(R);if(R.version>0&&L.__version!==R.version){N(L,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+T)}let se={[Rt]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[Aa]:n.MIRRORED_REPEAT},he={[Tn]:n.NEAREST,[md]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[yt]:n.LINEAR,[hl]:n.LINEAR_MIPMAP_NEAREST,[Ft]:n.LINEAR_MIPMAP_LINEAR},Ee={[_d]:n.NEVER,[Ed]:n.ALWAYS,[wd]:n.LESS,[Nh]:n.LEQUAL,[bd]:n.EQUAL,[Td]:n.GEQUAL,[Md]:n.GREATER,[Sd]:n.NOTEQUAL};function q(R,T){if(T.type===li&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===yt||T.magFilter===hl||T.magFilter===_o||T.magFilter===Ft||T.minFilter===yt||T.minFilter===hl||T.minFilter===_o||T.minFilter===Ft)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,se[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,se[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,se[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,he[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,he[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Tn||T.minFilter!==_o&&T.minFilter!==Ft||T.type===li&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function re(R,T){let L=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",M));let X=T.source,ie=f.get(X);ie===void 0&&(ie={},f.set(X,ie));let $=V(T);if($!==R.__cacheKey){ie[$]===void 0&&(ie[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,L=!0),ie[$].usedTimes++;let _e=ie[R.__cacheKey];_e!==void 0&&(ie[R.__cacheKey].usedTimes--,_e.usedTimes===0&&w(T)),R.__cacheKey=$,R.__webglTexture=ie[$].texture}return L}function oe(R,T,L){return Math.floor(Math.floor(R/L)/T)}function B(R,T,L,X){let $=R.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,L,X,T.data);else{$.sort((pe,Se)=>pe.start-Se.start);let _e=0;for(let pe=1;pe<$.length;pe++){let Se=$[_e],Ve=$[pe],ke=Se.start+Se.count,Te=oe(Ve.start,T.width,4),Je=oe(Se.start,T.width,4);Ve.start<=ke+1&&Te===Je&&oe(Ve.start+Ve.count-1,T.width,4)===Te?Se.count=Math.max(Se.count,Ve.start+Ve.count-Se.start):(++_e,$[_e]=Ve)}$.length=_e+1;let le=n.getParameter(n.UNPACK_ROW_LENGTH),be=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let pe=0,Se=$.length;pe<Se;pe++){let Ve=$[pe],ke=Math.floor(Ve.start/4),Te=Math.ceil(Ve.count/4),Je=ke%T.width,z=Math.floor(ke/T.width),ye=Te,Me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,Je,z,ye,Me,L,X,T.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,le),n.pixelStorei(n.UNPACK_SKIP_PIXELS,be),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function k(R,T,L){let X=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(X=n.TEXTURE_3D);let ie=re(R,T),$=T.source;t.bindTexture(X,R.__webglTexture,n.TEXTURE0+L);let _e=i.get($);if($.version!==_e.__version||ie===!0){t.activeTexture(n.TEXTURE0+L);let le=ut.getPrimaries(ut.workingColorSpace),be=T.colorSpace===zi?null:ut.getPrimaries(T.colorSpace),Re=T.colorSpace===zi||le===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let pe=v(T.image,!1,s.maxTextureSize);pe=Ge(T,pe);let Se=r.convert(T.format,T.colorSpace),Ve=r.convert(T.type),ke=_(T.internalFormat,Se,Ve,T.colorSpace,T.isVideoTexture);q(X,T);let Te,Je=T.mipmaps,z=T.isVideoTexture!==!0,ye=_e.__version===void 0||ie===!0,Me=$.dataReady,Pe=S(T,pe);if(T.isDepthTexture)ke=y(T.format===br,T.type),ye&&(z?t.texStorage2D(n.TEXTURE_2D,1,ke,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,ke,pe.width,pe.height,0,Se,Ve,null));else if(T.isDataTexture)if(Je.length>0){z&&ye&&t.texStorage2D(n.TEXTURE_2D,Pe,ke,Je[0].width,Je[0].height);for(let ve=0,ce=Je.length;ve<ce;ve++)Te=Je[ve],z?Me&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Te.width,Te.height,Se,Ve,Te.data):t.texImage2D(n.TEXTURE_2D,ve,ke,Te.width,Te.height,0,Se,Ve,Te.data);T.generateMipmaps=!1}else z?(ye&&t.texStorage2D(n.TEXTURE_2D,Pe,ke,pe.width,pe.height),Me&&B(T,pe,Se,Ve)):t.texImage2D(n.TEXTURE_2D,0,ke,pe.width,pe.height,0,Se,Ve,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){z&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,ke,Je[0].width,Je[0].height,pe.depth);for(let ve=0,ce=Je.length;ve<ce;ve++)if(Te=Je[ve],T.format!==$n)if(Se!==null)if(z){if(Me)if(T.layerUpdates.size>0){let Oe=Hh(Te.width,Te.height,T.format,T.type);for(let Qe of T.layerUpdates){let Dt=Te.data.subarray(Qe*Oe/Te.data.BYTES_PER_ELEMENT,(Qe+1)*Oe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,Qe,Te.width,Te.height,1,Se,Dt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,Te.width,Te.height,pe.depth,Se,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,ke,Te.width,Te.height,pe.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,Te.width,Te.height,pe.depth,Se,Ve,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,ke,Te.width,Te.height,pe.depth,0,Se,Ve,Te.data)}else{z&&ye&&t.texStorage2D(n.TEXTURE_2D,Pe,ke,Je[0].width,Je[0].height);for(let ve=0,ce=Je.length;ve<ce;ve++)Te=Je[ve],T.format!==$n?Se!==null?z?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,Te.width,Te.height,Se,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,ke,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Me&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Te.width,Te.height,Se,Ve,Te.data):t.texImage2D(n.TEXTURE_2D,ve,ke,Te.width,Te.height,0,Se,Ve,Te.data)}else if(T.isDataArrayTexture)if(z){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,ke,pe.width,pe.height,pe.depth),Me)if(T.layerUpdates.size>0){let ve=Hh(pe.width,pe.height,T.format,T.type);for(let ce of T.layerUpdates){let Oe=pe.data.subarray(ce*ve/pe.data.BYTES_PER_ELEMENT,(ce+1)*ve/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,pe.width,pe.height,1,Se,Ve,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Se,Ve,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,pe.width,pe.height,pe.depth,0,Se,Ve,pe.data);else if(T.isData3DTexture)z?(ye&&t.texStorage3D(n.TEXTURE_3D,Pe,ke,pe.width,pe.height,pe.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Se,Ve,pe.data)):t.texImage3D(n.TEXTURE_3D,0,ke,pe.width,pe.height,pe.depth,0,Se,Ve,pe.data);else if(T.isFramebufferTexture){if(ye)if(z)t.texStorage2D(n.TEXTURE_2D,Pe,ke,pe.width,pe.height);else{let ve=pe.width,ce=pe.height;for(let Oe=0;Oe<Pe;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,ke,ve,ce,0,Se,Ve,null),ve>>=1,ce>>=1}}else if(Je.length>0){if(z&&ye){let ve=We(Je[0]);t.texStorage2D(n.TEXTURE_2D,Pe,ke,ve.width,ve.height)}for(let ve=0,ce=Je.length;ve<ce;ve++)Te=Je[ve],z?Me&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Se,Ve,Te):t.texImage2D(n.TEXTURE_2D,ve,ke,Se,Ve,Te);T.generateMipmaps=!1}else if(z){if(ye){let ve=We(pe);t.texStorage2D(n.TEXTURE_2D,Pe,ke,ve.width,ve.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Ve,pe)}else t.texImage2D(n.TEXTURE_2D,0,ke,Se,Ve,pe);m(T)&&p(X),_e.__version=$.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function N(R,T,L){if(T.image.length!==6)return;let X=re(R,T),ie=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+L);let $=i.get(ie);if(ie.version!==$.__version||X===!0){t.activeTexture(n.TEXTURE0+L);let _e=ut.getPrimaries(ut.workingColorSpace),le=T.colorSpace===zi?null:ut.getPrimaries(T.colorSpace),be=T.colorSpace===zi||_e===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Re=T.isCompressedTexture||T.image[0].isCompressedTexture,pe=T.image[0]&&T.image[0].isDataTexture,Se=[];for(let ce=0;ce<6;ce++)!Re&&!pe?Se[ce]=v(T.image[ce],!0,s.maxCubemapSize):Se[ce]=pe?T.image[ce].image:T.image[ce],Se[ce]=Ge(T,Se[ce]);let Ve=Se[0],ke=r.convert(T.format,T.colorSpace),Te=r.convert(T.type),Je=_(T.internalFormat,ke,Te,T.colorSpace),z=T.isVideoTexture!==!0,ye=$.__version===void 0||X===!0,Me=ie.dataReady,Pe=S(T,Ve);q(n.TEXTURE_CUBE_MAP,T);let ve;if(Re){z&&ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,Je,Ve.width,Ve.height);for(let ce=0;ce<6;ce++){ve=Se[ce].mipmaps;for(let Oe=0;Oe<ve.length;Oe++){let Qe=ve[Oe];T.format!==$n?ke!==null?z?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,0,0,Qe.width,Qe.height,ke,Qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,Je,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,0,0,Qe.width,Qe.height,ke,Te,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,Je,Qe.width,Qe.height,0,ke,Te,Qe.data)}}}else{if(ve=T.mipmaps,z&&ye){ve.length>0&&Pe++;let ce=We(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,Je,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(pe){z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Se[ce].width,Se[ce].height,ke,Te,Se[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Je,Se[ce].width,Se[ce].height,0,ke,Te,Se[ce].data);for(let Oe=0;Oe<ve.length;Oe++){let Dt=ve[Oe].image[ce].image;z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,0,0,Dt.width,Dt.height,ke,Te,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,Je,Dt.width,Dt.height,0,ke,Te,Dt.data)}}else{z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ke,Te,Se[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Je,ke,Te,Se[ce]);for(let Oe=0;Oe<ve.length;Oe++){let Qe=ve[Oe];z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,0,0,ke,Te,Qe.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,Je,ke,Te,Qe.image[ce])}}}m(T)&&p(n.TEXTURE_CUBE_MAP),$.__version=ie.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function J(R,T,L,X,ie,$){let _e=r.convert(L.format,L.colorSpace),le=r.convert(L.type),be=_(L.internalFormat,_e,le,L.colorSpace),Re=i.get(T),pe=i.get(L);if(pe.__renderTarget=T,!Re.__hasExternalTextures){let Se=Math.max(1,T.width>>$),Ve=Math.max(1,T.height>>$);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,$,be,Se,Ve,T.depth,0,_e,le,null):t.texImage2D(ie,$,be,Se,Ve,0,_e,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),xe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,ie,pe.__webglTexture,0,Ce(T)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,ie,pe.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(R,T,L){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let X=T.depthTexture,ie=X&&X.isDepthTexture?X.type:null,$=y(T.stencilBuffer,ie),_e=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=Ce(T);xe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,$,T.width,T.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,$,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,$,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,R)}else{let X=T.textures;for(let ie=0;ie<X.length;ie++){let $=X[ie],_e=r.convert($.format,$.colorSpace),le=r.convert($.type),be=_($.internalFormat,_e,le,$.colorSpace),Re=Ce(T);L&&xe(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,be,T.width,T.height):xe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,be,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,be,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function W(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(T.depthTexture);X.__renderTarget=T,(!X.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);let ie=X.__webglTexture,$=Ce(T);if(T.depthTexture.format===fr)xe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(T.depthTexture.format===br)xe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function j(R){let T=i.get(R),L=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let X=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),X){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,X.removeEventListener("dispose",ie)};X.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=X}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let X=R.texture.mipmaps;X&&X.length>0?W(T.__webglFramebuffer[0],R):W(T.__webglFramebuffer,R)}else if(L){T.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[X]),T.__webglDepthbuffer[X]===void 0)T.__webglDepthbuffer[X]=n.createRenderbuffer(),ee(T.__webglDepthbuffer[X],R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,$)}}else{let X=R.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ee(T.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(R,T,L){let X=i.get(R);T!==void 0&&J(X.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&j(R)}function I(R){let T=R.texture,L=i.get(R),X=i.get(T);R.addEventListener("dispose",A);let ie=R.textures,$=R.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=T.version,o.memory.textures++),$){L.__webglFramebuffer=[];for(let le=0;le<6;le++)if(T.mipmaps&&T.mipmaps.length>0){L.__webglFramebuffer[le]=[];for(let be=0;be<T.mipmaps.length;be++)L.__webglFramebuffer[le][be]=n.createFramebuffer()}else L.__webglFramebuffer[le]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){L.__webglFramebuffer=[];for(let le=0;le<T.mipmaps.length;le++)L.__webglFramebuffer[le]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(_e)for(let le=0,be=ie.length;le<be;le++){let Re=i.get(ie[le]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&xe(R)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let le=0;le<ie.length;le++){let be=ie[le];L.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[le]);let Re=r.convert(be.format,be.colorSpace),pe=r.convert(be.type),Se=_(be.internalFormat,Re,pe,be.colorSpace,R.isXRRenderTarget===!0),Ve=Ce(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Se,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,L.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(L.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),q(n.TEXTURE_CUBE_MAP,T);for(let le=0;le<6;le++)if(T.mipmaps&&T.mipmaps.length>0)for(let be=0;be<T.mipmaps.length;be++)J(L.__webglFramebuffer[le][be],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,be);else J(L.__webglFramebuffer[le],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let le=0,be=ie.length;le<be;le++){let Re=ie[le],pe=i.get(Re),Se=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Se=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,pe.__webglTexture),q(Se,Re),J(L.__webglFramebuffer,R,Re,n.COLOR_ATTACHMENT0+le,Se,0),m(Re)&&p(Se)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,X.__webglTexture),q(le,T),T.mipmaps&&T.mipmaps.length>0)for(let be=0;be<T.mipmaps.length;be++)J(L.__webglFramebuffer[be],R,T,n.COLOR_ATTACHMENT0,le,be);else J(L.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,le,0);m(T)&&p(le),t.unbindTexture()}R.depthBuffer&&j(R)}function fe(R){let T=R.textures;for(let L=0,X=T.length;L<X;L++){let ie=T[L];if(m(ie)){let $=x(R),_e=i.get(ie).__webglTexture;t.bindTexture($,_e),p($),t.unbindTexture()}}}let de=[],ge=[];function ue(R){if(R.samples>0){if(xe(R)===!1){let T=R.textures,L=R.width,X=R.height,ie=n.COLOR_BUFFER_BIT,$=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(R),le=T.length>1;if(le)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let be=R.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Re]);let pe=i.get(T[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,L,X,0,0,L,X,ie,n.NEAREST),c===!0&&(de.length=0,ge.length=0,de.push(n.COLOR_ATTACHMENT0+Re),R.depthBuffer&&R.resolveDepthBuffer===!1&&(de.push($),ge.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ge)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Re]);let pe=i.get(T[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ce(R){return Math.min(s.maxSamples,R.samples)}function xe(R){let T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ae(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Ge(R,T){let L=R.colorSpace,X=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||L!==_s&&L!==zi&&(ut.getTransfer(L)===bt?(X!==$n||ie!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),T}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=te,this.setTextureCube=K,this.rebindTextures=me,this.setupRenderTarget=I,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=J,this.useMultisampledRTT=xe}function Uy(n,e){function t(i,s=zi){let r,o=ut.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ih)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ah)return n.BYTE;if(i===Ch)return n.SHORT;if(i===yr)return n.UNSIGNED_SHORT;if(i===ul)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===_r)return n.HALF_FLOAT;if(i===Ph)return n.ALPHA;if(i===Dh)return n.RGB;if(i===$n)return n.RGBA;if(i===fr)return n.DEPTH_COMPONENT;if(i===br)return n.DEPTH_STENCIL;if(i===dn)return n.RED;if(i===pl)return n.RED_INTEGER;if(i===Uh)return n.RG;if(i===ml)return n.RG_INTEGER;if(i===gl)return n.RGBA_INTEGER;if(i===wo||i===bo||i===Mo||i===So)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===xl||i===yl||i===_l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wl||i===bl||i===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wl||i===bl)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ml)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sl||i===Tl||i===El||i===Al||i===Cl||i===Rl||i===Il||i===Pl||i===Dl||i===Ul||i===Nl||i===Ll||i===Fl||i===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===El)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Al)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ul)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ll)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ol||i===zl||i===Bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ol)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vl||i===Gl||i===Hl||i===Wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ze({vertexShader:Ny,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new it(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends ki{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new nu,p={},x=t.getContextAttributes(),_=null,y=null,S=[],M=[],A=new Le,C=null,w=new qt;w.viewport=new It;let b=new qt;b.viewport=new It;let P=[w,b],D=new el,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let N=S[k];return N===void 0&&(N=new vr,S[k]=N),N.getTargetRaySpace()},this.getControllerGrip=function(k){let N=S[k];return N===void 0&&(N=new vr,S[k]=N),N.getGripSpace()},this.getHand=function(k){let N=S[k];return N===void 0&&(N=new vr,S[k]=N),N.getHandSpace()};function G(k){let N=M.indexOf(k.inputSource);if(N===-1)return;let J=S[N];J!==void 0&&(J.update(k.inputSource,k.frame,l||o),J.dispatchEvent({type:k.type,data:k.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",te);for(let k=0;k<S.length;k++){let N=M[k];N!==null&&(M[k]=null,S[k].disconnect(N))}F=null,V=null,m.reset();for(let k in p)delete p[k];e.setRenderTarget(_),d=null,f=null,u=null,s=null,y=null,B.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",te),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ee=null,W=null;x.depth&&(W=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=x.stencil?br:fr,ee=x.stencil?wr:yi);let j={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(j),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Gt(f.textureWidth,f.textureHeight,{format:$n,type:xi,depthTexture:new Ss(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let J={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Gt(d.framebufferWidth,d.framebufferHeight,{format:$n,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),B.setContext(s),B.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(k){for(let N=0;N<k.removed.length;N++){let J=k.removed[N],ee=M.indexOf(J);ee>=0&&(M[ee]=null,S[ee].disconnect(J))}for(let N=0;N<k.added.length;N++){let J=k.added[N],ee=M.indexOf(J);if(ee===-1){for(let j=0;j<S.length;j++)if(j>=M.length){M.push(J),ee=j;break}else if(M[j]===null){M[j]=J,ee=j;break}if(ee===-1)break}let W=S[ee];W&&W.connect(J)}}let K=new U,se=new U;function he(k,N,J){K.setFromMatrixPosition(N.matrixWorld),se.setFromMatrixPosition(J.matrixWorld);let ee=K.distanceTo(se),W=N.projectionMatrix.elements,j=J.projectionMatrix.elements,me=W[14]/(W[10]-1),I=W[14]/(W[10]+1),fe=(W[9]+1)/W[5],de=(W[9]-1)/W[5],ge=(W[8]-1)/W[0],ue=(j[8]+1)/j[0],Ce=me*ge,xe=me*ue,ae=ee/(-ge+ue),Ge=ae*-ge;if(N.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ge),k.translateZ(ae),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),W[10]===-1)k.projectionMatrix.copy(N.projectionMatrix),k.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let We=me+ae,R=I+ae,T=Ce-Ge,L=xe+(ee-Ge),X=fe*I/R*We,ie=de*I/R*We;k.projectionMatrix.makePerspective(T,L,X,ie,We,R),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Ee(k,N){N===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(N.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let N=k.near,J=k.far;m.texture!==null&&(m.depthNear>0&&(N=m.depthNear),m.depthFar>0&&(J=m.depthFar)),D.near=b.near=w.near=N,D.far=b.far=w.far=J,(F!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,V=D.far),D.layers.mask=k.layers.mask|6,w.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let ee=k.parent,W=D.cameras;Ee(D,ee);for(let j=0;j<W.length;j++)Ee(W[j],ee);W.length===2?he(D,w,b):D.projectionMatrix.copy(w.projectionMatrix),q(k,D,ee)};function q(k,N,J){J===null?k.matrix.copy(N.matrixWorld):(k.matrix.copy(J.matrixWorld),k.matrix.invert(),k.matrix.multiply(N.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(N.projectionMatrix),k.projectionMatrixInverse.copy(N.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=dr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(k){return p[k]};let re=null;function oe(k,N){if(h=N.getViewerPose(l||o),g=N,h!==null){let J=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ee=!1;J.length!==D.cameras.length&&(D.cameras.length=0,ee=!0);for(let I=0;I<J.length;I++){let fe=J[I],de=null;if(d!==null)de=d.getViewport(fe);else{let ue=u.getViewSubImage(f,fe);de=ue.viewport,I===0&&(e.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(y))}let ge=P[I];ge===void 0&&(ge=new qt,ge.layers.enable(I),ge.viewport=new It,P[I]=ge),ge.matrix.fromArray(fe.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(fe.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(de.x,de.y,de.width,de.height),I===0&&(D.matrix.copy(ge.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ee===!0&&D.cameras.push(ge)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let I=u.getDepthInformation(J[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(W&&W.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let I=0;I<J.length;I++){let fe=J[I].camera;if(fe){let de=p[fe];de||(de=new fo,p[fe]=de);let ge=u.getCameraImage(fe);de.sourceTexture=ge}}}}for(let J=0;J<S.length;J++){let ee=M[J],W=S[J];ee!==null&&W!==void 0&&W.update(ee,N,l||o)}re&&re(k,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),g=null}let B=new tp;B.setAnimationLoop(oe),this.setAnimationLoop=function(k){re=k},this.dispose=function(){}}},Us=new mi,Fy=new nt;function ky(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,zh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,Us.copy(y),Us.x*=-1,Us.y*=-1,Us.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),m.envMapRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(Us)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Oy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){let y=_.program;i.uniformBlockBinding(x,y)}function l(x,_){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",m));let S=_.program;i.updateUBOMapping(x,S);let M=e.render.frame;r[x.id]!==M&&(f(x),r[x.id]=M)}function h(x){let _=u();x.__bindingPointIndex=_;let y=n.createBuffer(),S=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=s[x.id],y=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,A=y.length;M<A;M++){let C=Array.isArray(y[M])?y[M]:[y[M]];for(let w=0,b=C.length;w<b;w++){let P=C[w];if(d(P,M,w,S)===!0){let D=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],V=0;for(let G=0;G<F.length;G++){let H=F[G],te=v(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,D+V,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,V),V+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,_,y,S){let M=x.value,A=_+"_"+y;if(S[A]===void 0)return typeof M=="number"||typeof M=="boolean"?S[A]=M:S[A]=M.clone(),!0;{let C=S[A];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return S[A]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function g(x){let _=x.uniforms,y=0,S=16;for(let A=0,C=_.length;A<C;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,P=w.length;b<P;b++){let D=w[b],F=Array.isArray(D.value)?D.value:[D.value];for(let V=0,G=F.length;V<G;V++){let H=F[V],te=v(H),K=y%S,se=K%te.boundary,he=K+se;y+=se,he!==0&&S-he<te.storage&&(y+=S-he),D.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=te.storage}}}let M=y%S;return M>0&&(y+=S-M),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Kl=class{constructor(e={}){let{canvas:t=Ad(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=Ln;let M=0,A=0,C=null,w=-1,b=null,P=new It,D=new It,F=null,V=new mt(0),G=0,H=t.width,te=t.height,K=1,se=null,he=null,Ee=new It(0,0,H,te),q=new It(0,0,H,te),re=!1,oe=new Ms,B=!1,k=!1,N=new nt,J=new U,ee=new It,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function me(){return C===null?K:1}let I=i;function fe(E,Y){return t.getContext(E,Y)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),I===null){let Y="webgl2";if(I=fe(Y,E),I===null)throw fe(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let de,ge,ue,Ce,xe,ae,Ge,We,R,T,L,X,ie,$,_e,le,be,Re,pe,Se,Ve,ke,Te,Je;function z(){de=new nx(I),de.init(),ke=new Uy(I,de),ge=new Kv(I,de,e,ke),ue=new Py(I,de),ge.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),Ce=new rx(I),xe=new xy,ae=new Dy(I,de,ue,xe,ge,ke,Ce),Ge=new $v(y),We=new tx(y),R=new ug(I),Te=new Yv(I,R),T=new ix(I,R,Ce,Te),L=new ax(I,T,R,Ce),pe=new ox(I,ge,ae),le=new jv(xe),X=new vy(y,Ge,We,de,ge,Te,le),ie=new ky(y,xe),$=new _y,_e=new Ey(de),Re=new Xv(y,Ge,We,ue,L,d,c),be=new Ry(y,L,ge),Je=new Oy(I,Ce,ge,ue),Se=new Zv(I,de,Ce),Ve=new sx(I,de,Ce),Ce.programs=X.programs,y.capabilities=ge,y.extensions=de,y.properties=xe,y.renderLists=$,y.shadowMap=be,y.state=ue,y.info=Ce}z();let ye=new iu(y,I);this.xr=ye,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=de.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=de.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize(H,te,!1))},this.getSize=function(E){return E.set(H,te)},this.setSize=function(E,Y,Q=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,te=Y,t.width=Math.floor(E*K),t.height=Math.floor(Y*K),Q===!0&&(t.style.width=E+"px",t.style.height=Y+"px"),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(H*K,te*K).floor()},this.setDrawingBufferSize=function(E,Y,Q){H=E,te=Y,K=Q,t.width=Math.floor(E*Q),t.height=Math.floor(Y*Q),this.setViewport(0,0,E,Y)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Ee)},this.setViewport=function(E,Y,Q,ne){E.isVector4?Ee.set(E.x,E.y,E.z,E.w):Ee.set(E,Y,Q,ne),ue.viewport(P.copy(Ee).multiplyScalar(K).round())},this.getScissor=function(E){return E.copy(q)},this.setScissor=function(E,Y,Q,ne){E.isVector4?q.set(E.x,E.y,E.z,E.w):q.set(E,Y,Q,ne),ue.scissor(D.copy(q).multiplyScalar(K).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(E){ue.setScissorTest(re=E)},this.setOpaqueSort=function(E){se=E},this.setTransparentSort=function(E){he=E},this.getClearColor=function(E){return E.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,Q=!0){let ne=0;if(E){let Z=!1;if(C!==null){let we=C.texture.format;Z=we===gl||we===ml||we===pl}if(Z){let we=C.texture.type,Ie=we===xi||we===yi||we===yr||we===wr||we===fl||we===dl,Fe=Re.getClearColor(),Ne=Re.getClearAlpha(),Ye=Fe.r,Ke=Fe.g,qe=Fe.b;Ie?(g[0]=Ye,g[1]=Ke,g[2]=qe,g[3]=Ne,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ye,v[1]=Ke,v[2]=qe,v[3]=Ne,I.clearBufferiv(I.COLOR,0,v))}else ne|=I.COLOR_BUFFER_BIT}Y&&(ne|=I.DEPTH_BUFFER_BIT),Q&&(ne|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Re.dispose(),$.dispose(),_e.dispose(),xe.dispose(),Ge.dispose(),We.dispose(),L.dispose(),Te.dispose(),Je.dispose(),X.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",fi),ye.removeEventListener("sessionend",rf),fs.stop()};function Me(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=Ce.autoReset,Y=be.enabled,Q=be.autoUpdate,ne=be.needsUpdate,Z=be.type;z(),Ce.autoReset=E,be.enabled=Y,be.autoUpdate=Q,be.needsUpdate=ne,be.type=Z}function ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ce(E){let Y=E.target;Y.removeEventListener("dispose",ce),Oe(Y)}function Oe(E){Qe(E),xe.remove(E)}function Qe(E){let Y=xe.get(E).programs;Y!==void 0&&(Y.forEach(function(Q){X.releaseProgram(Q)}),E.isShaderMaterial&&X.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,Q,ne,Z,we){Y===null&&(Y=W);let Ie=Z.isMesh&&Z.matrixWorld.determinant()<0,Fe=Xm(E,Y,Q,ne,Z);ue.setMaterial(ne,Ie);let Ne=Q.index,Ye=1;if(ne.wireframe===!0){if(Ne=T.getWireframeAttribute(Q),Ne===void 0)return;Ye=2}let Ke=Q.drawRange,qe=Q.attributes.position,lt=Ke.start*Ye,Et=(Ke.start+Ke.count)*Ye;we!==null&&(lt=Math.max(lt,we.start*Ye),Et=Math.min(Et,(we.start+we.count)*Ye)),Ne!==null?(lt=Math.max(lt,0),Et=Math.min(Et,Ne.count)):qe!=null&&(lt=Math.max(lt,0),Et=Math.min(Et,qe.count));let Vt=Et-lt;if(Vt<0||Vt===1/0)return;Te.setup(Z,ne,Fe,Q,Ne);let Nt,Ct=Se;if(Ne!==null&&(Nt=R.get(Ne),Ct=Ve,Ct.setIndex(Nt)),Z.isMesh)ne.wireframe===!0?(ue.setLineWidth(ne.wireframeLinewidth*me()),Ct.setMode(I.LINES)):Ct.setMode(I.TRIANGLES);else if(Z.isLine){let Xe=ne.linewidth;Xe===void 0&&(Xe=1),ue.setLineWidth(Xe*me()),Z.isLineSegments?Ct.setMode(I.LINES):Z.isLineLoop?Ct.setMode(I.LINE_LOOP):Ct.setMode(I.LINE_STRIP)}else Z.isPoints?Ct.setMode(I.POINTS):Z.isSprite&&Ct.setMode(I.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Xe=Z._multiDrawStarts,zt=Z._multiDrawCounts,dt=Z._multiDrawCount,In=Ne?R.get(Ne).bytesPerElement:1,Ks=xe.get(ne).currentProgram.getUniforms();for(let Pn=0;Pn<dt;Pn++)Ks.setValue(I,"_gl_DrawID",Pn),Ct.render(Xe[Pn]/In,zt[Pn])}else if(Z.isInstancedMesh)Ct.renderInstances(lt,Vt,Z.count);else if(Q.isInstancedBufferGeometry){let Xe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,zt=Math.min(Q.instanceCount,Xe);Ct.renderInstances(lt,Vt,zt)}else Ct.render(lt,Vt)};function Dt(E,Y,Q){E.transparent===!0&&E.side===_t&&E.forceSinglePass===!1?(E.side=Yt,E.needsUpdate=!0,ea(E,Y,Q),E.side=Li,E.needsUpdate=!0,ea(E,Y,Q),E.side=_t):ea(E,Y,Q)}this.compile=function(E,Y,Q=null){Q===null&&(Q=E),p=_e.get(Q),p.init(Y),_.push(p),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),E!==Q&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let ne=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let we=Z.material;if(we)if(Array.isArray(we))for(let Ie=0;Ie<we.length;Ie++){let Fe=we[Ie];Dt(Fe,Q,Z),ne.add(Fe)}else Dt(we,Q,Z),ne.add(we)}),p=_.pop(),ne},this.compileAsync=function(E,Y,Q=null){let ne=this.compile(E,Y,Q);return new Promise(Z=>{function we(){if(ne.forEach(function(Ie){xe.get(Ie).currentProgram.isReady()&&ne.delete(Ie)}),ne.size===0){Z(E);return}setTimeout(we,10)}de.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let xt=null;function Ci(E){xt&&xt(E)}function fi(){fs.stop()}function rf(){fs.start()}let fs=new tp;fs.setAnimationLoop(Ci),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(E){xt=E,ye.setAnimationLoop(E),E===null?fs.stop():fs.start()},ye.addEventListener("sessionstart",fi),ye.addEventListener("sessionend",rf),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(Y),Y=ye.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,Y,C),p=_e.get(E,_.length),p.init(Y),_.push(p),N.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),oe.setFromProjectionMatrix(N,ri,Y.reversedDepth),k=this.localClippingEnabled,B=le.init(this.clippingPlanes,k),m=$.get(E,x.length),m.init(),x.push(m),ye.enabled===!0&&ye.isPresenting===!0){let we=y.xr.getDepthSensingMesh();we!==null&&Gc(we,Y,-1/0,y.sortObjects)}Gc(E,Y,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(se,he),j=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,j&&Re.addToRenderList(m,E),this.info.render.frame++,B===!0&&le.beginShadows();let Q=p.state.shadowsArray;be.render(Q,E,Y),B===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,Z=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let we=Y.cameras;if(Z.length>0)for(let Ie=0,Fe=we.length;Ie<Fe;Ie++){let Ne=we[Ie];af(ne,Z,E,Ne)}j&&Re.render(E);for(let Ie=0,Fe=we.length;Ie<Fe;Ie++){let Ne=we[Ie];of(m,E,Ne,Ne.viewport)}}else Z.length>0&&af(ne,Z,E,Y),j&&Re.render(E),of(m,E,Y);C!==null&&A===0&&(ae.updateMultisampleRenderTarget(C),ae.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,Y),Te.resetDefaultState(),w=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],B===!0&&le.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Gc(E,Y,Q,ne){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||oe.intersectsSprite(E)){ne&&ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(N);let Ie=L.update(E),Fe=E.material;Fe.visible&&m.push(E,Ie,Fe,Q,ee.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||oe.intersectsObject(E))){let Ie=L.update(E),Fe=E.material;if(ne&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ee.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ee.copy(Ie.boundingSphere.center)),ee.applyMatrix4(E.matrixWorld).applyMatrix4(N)),Array.isArray(Fe)){let Ne=Ie.groups;for(let Ye=0,Ke=Ne.length;Ye<Ke;Ye++){let qe=Ne[Ye],lt=Fe[qe.materialIndex];lt&&lt.visible&&m.push(E,Ie,lt,Q,ee.z,qe)}}else Fe.visible&&m.push(E,Ie,Fe,Q,ee.z,null)}}let we=E.children;for(let Ie=0,Fe=we.length;Ie<Fe;Ie++)Gc(we[Ie],Y,Q,ne)}function of(E,Y,Q,ne){let Z=E.opaque,we=E.transmissive,Ie=E.transparent;p.setupLightsView(Q),B===!0&&le.setGlobalState(y.clippingPlanes,Q),ne&&ue.viewport(P.copy(ne)),Z.length>0&&Qo(Z,Y,Q),we.length>0&&Qo(we,Y,Q),Ie.length>0&&Qo(Ie,Y,Q),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function af(E,Y,Q,ne){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new Gt(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?_r:xi,minFilter:Ft,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let we=p.state.transmissionRenderTarget[ne.id],Ie=ne.viewport||P;we.setSize(Ie.z*y.transmissionResolutionScale,Ie.w*y.transmissionResolutionScale);let Fe=y.getRenderTarget(),Ne=y.getActiveCubeFace(),Ye=y.getActiveMipmapLevel();y.setRenderTarget(we),y.getClearColor(V),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),j&&Re.render(Q);let Ke=y.toneMapping;y.toneMapping=Oi;let qe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),B===!0&&le.setGlobalState(y.clippingPlanes,ne),Qo(E,Q,ne),ae.updateMultisampleRenderTarget(we),ae.updateRenderTargetMipmap(we),de.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Et=0,Vt=Y.length;Et<Vt;Et++){let Nt=Y[Et],Ct=Nt.object,Xe=Nt.geometry,zt=Nt.material,dt=Nt.group;if(zt.side===_t&&Ct.layers.test(ne.layers)){let In=zt.side;zt.side=Yt,zt.needsUpdate=!0,lf(Ct,Q,ne,Xe,zt,dt),zt.side=In,zt.needsUpdate=!0,lt=!0}}lt===!0&&(ae.updateMultisampleRenderTarget(we),ae.updateRenderTargetMipmap(we))}y.setRenderTarget(Fe,Ne,Ye),y.setClearColor(V,G),qe!==void 0&&(ne.viewport=qe),y.toneMapping=Ke}function Qo(E,Y,Q){let ne=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,we=E.length;Z<we;Z++){let Ie=E[Z],Fe=Ie.object,Ne=Ie.geometry,Ye=Ie.group,Ke=Ie.material;Ke.allowOverride===!0&&ne!==null&&(Ke=ne),Fe.layers.test(Q.layers)&&lf(Fe,Y,Q,Ne,Ke,Ye)}}function lf(E,Y,Q,ne,Z,we){E.onBeforeRender(y,Y,Q,ne,Z,we),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(y,Y,Q,ne,E,we),Z.transparent===!0&&Z.side===_t&&Z.forceSinglePass===!1?(Z.side=Yt,Z.needsUpdate=!0,y.renderBufferDirect(Q,Y,ne,Z,E,we),Z.side=Li,Z.needsUpdate=!0,y.renderBufferDirect(Q,Y,ne,Z,E,we),Z.side=_t):y.renderBufferDirect(Q,Y,ne,Z,E,we),E.onAfterRender(y,Y,Q,ne,Z,we)}function ea(E,Y,Q){Y.isScene!==!0&&(Y=W);let ne=xe.get(E),Z=p.state.lights,we=p.state.shadowsArray,Ie=Z.state.version,Fe=X.getParameters(E,Z.state,we,Y,Q),Ne=X.getProgramCacheKey(Fe),Ye=ne.programs;ne.environment=E.isMeshStandardMaterial?Y.environment:null,ne.fog=Y.fog,ne.envMap=(E.isMeshStandardMaterial?We:Ge).get(E.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,Ye===void 0&&(E.addEventListener("dispose",ce),Ye=new Map,ne.programs=Ye);let Ke=Ye.get(Ne);if(Ke!==void 0){if(ne.currentProgram===Ke&&ne.lightsStateVersion===Ie)return hf(E,Fe),Ke}else Fe.uniforms=X.getUniforms(E),E.onBeforeCompile(Fe,y),Ke=X.acquireProgram(Fe,Ne),Ye.set(Ne,Ke),ne.uniforms=Fe.uniforms;let qe=ne.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qe.clippingPlanes=le.uniform),hf(E,Fe),ne.needsLights=Zm(E),ne.lightsStateVersion=Ie,ne.needsLights&&(qe.ambientLightColor.value=Z.state.ambient,qe.lightProbe.value=Z.state.probe,qe.directionalLights.value=Z.state.directional,qe.directionalLightShadows.value=Z.state.directionalShadow,qe.spotLights.value=Z.state.spot,qe.spotLightShadows.value=Z.state.spotShadow,qe.rectAreaLights.value=Z.state.rectArea,qe.ltc_1.value=Z.state.rectAreaLTC1,qe.ltc_2.value=Z.state.rectAreaLTC2,qe.pointLights.value=Z.state.point,qe.pointLightShadows.value=Z.state.pointShadow,qe.hemisphereLights.value=Z.state.hemi,qe.directionalShadowMap.value=Z.state.directionalShadowMap,qe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,qe.spotShadowMap.value=Z.state.spotShadowMap,qe.spotLightMatrix.value=Z.state.spotLightMatrix,qe.spotLightMap.value=Z.state.spotLightMap,qe.pointShadowMap.value=Z.state.pointShadowMap,qe.pointShadowMatrix.value=Z.state.pointShadowMatrix),ne.currentProgram=Ke,ne.uniformsList=null,Ke}function cf(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=Er.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function hf(E,Y){let Q=xe.get(E);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function Xm(E,Y,Q,ne,Z){Y.isScene!==!0&&(Y=W),ae.resetTextureUnits();let we=Y.fog,Ie=ne.isMeshStandardMaterial?Y.environment:null,Fe=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:_s,Ne=(ne.isMeshStandardMaterial?We:Ge).get(ne.envMap||Ie),Ye=ne.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ke=!!Q.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),qe=!!Q.morphAttributes.position,lt=!!Q.morphAttributes.normal,Et=!!Q.morphAttributes.color,Vt=Oi;ne.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Vt=y.toneMapping);let Nt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ct=Nt!==void 0?Nt.length:0,Xe=xe.get(ne),zt=p.state.lights;if(B===!0&&(k===!0||E!==b)){let xn=E===b&&ne.id===w;le.setState(ne,E,xn)}let dt=!1;ne.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==zt.state.version||Xe.outputColorSpace!==Fe||Z.isBatchedMesh&&Xe.batching===!1||!Z.isBatchedMesh&&Xe.batching===!0||Z.isBatchedMesh&&Xe.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Xe.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Xe.instancing===!1||!Z.isInstancedMesh&&Xe.instancing===!0||Z.isSkinnedMesh&&Xe.skinning===!1||!Z.isSkinnedMesh&&Xe.skinning===!0||Z.isInstancedMesh&&Xe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Xe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Xe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Xe.instancingMorph===!1&&Z.morphTexture!==null||Xe.envMap!==Ne||ne.fog===!0&&Xe.fog!==we||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==le.numPlanes||Xe.numIntersection!==le.numIntersection)||Xe.vertexAlphas!==Ye||Xe.vertexTangents!==Ke||Xe.morphTargets!==qe||Xe.morphNormals!==lt||Xe.morphColors!==Et||Xe.toneMapping!==Vt||Xe.morphTargetsCount!==Ct)&&(dt=!0):(dt=!0,Xe.__version=ne.version);let In=Xe.currentProgram;dt===!0&&(In=ea(ne,Y,Z));let Ks=!1,Pn=!1,Wr=!1,Bt=In.getUniforms(),qn=Xe.uniforms;if(ue.useProgram(In.program)&&(Ks=!0,Pn=!0,Wr=!0),ne.id!==w&&(w=ne.id,Pn=!0),Ks||b!==E){ue.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Bt.setValue(I,"projectionMatrix",E.projectionMatrix),Bt.setValue(I,"viewMatrix",E.matrixWorldInverse);let Sn=Bt.map.cameraPosition;Sn!==void 0&&Sn.setValue(I,J.setFromMatrixPosition(E.matrixWorld)),ge.logarithmicDepthBuffer&&Bt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Bt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Pn=!0,Wr=!0)}if(Z.isSkinnedMesh){Bt.setOptional(I,Z,"bindMatrix"),Bt.setOptional(I,Z,"bindMatrixInverse");let xn=Z.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Bt.setValue(I,"boneTexture",xn.boneTexture,ae))}Z.isBatchedMesh&&(Bt.setOptional(I,Z,"batchingTexture"),Bt.setValue(I,"batchingTexture",Z._matricesTexture,ae),Bt.setOptional(I,Z,"batchingIdTexture"),Bt.setValue(I,"batchingIdTexture",Z._indirectTexture,ae),Bt.setOptional(I,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Bt.setValue(I,"batchingColorTexture",Z._colorsTexture,ae));let Xn=Q.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&pe.update(Z,Q,In),(Pn||Xe.receiveShadow!==Z.receiveShadow)&&(Xe.receiveShadow=Z.receiveShadow,Bt.setValue(I,"receiveShadow",Z.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(qn.envMap.value=Ne,qn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Y.environment!==null&&(qn.envMapIntensity.value=Y.environmentIntensity),Pn&&(Bt.setValue(I,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&Ym(qn,Wr),we&&ne.fog===!0&&ie.refreshFogUniforms(qn,we),ie.refreshMaterialUniforms(qn,ne,K,te,p.state.transmissionRenderTarget[E.id]),Er.upload(I,cf(Xe),qn,ae)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Er.upload(I,cf(Xe),qn,ae),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Bt.setValue(I,"center",Z.center),Bt.setValue(I,"modelViewMatrix",Z.modelViewMatrix),Bt.setValue(I,"normalMatrix",Z.normalMatrix),Bt.setValue(I,"modelMatrix",Z.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let xn=ne.uniformsGroups;for(let Sn=0,Hc=xn.length;Sn<Hc;Sn++){let ds=xn[Sn];Je.update(ds,In),Je.bind(ds,In)}}return In}function Ym(E,Y){E.ambientLightColor.needsUpdate=Y,E.lightProbe.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function Zm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,Y,Q){let ne=xe.get(E);ne.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),xe.get(E.texture).__webglTexture=Y,xe.get(E.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:Q,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let Q=xe.get(E);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0};let Km=I.createFramebuffer();this.setRenderTarget=function(E,Y=0,Q=0){C=E,M=Y,A=Q;let ne=!0,Z=null,we=!1,Ie=!1;if(E){let Ne=xe.get(E);if(Ne.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(I.FRAMEBUFFER,null),ne=!1;else if(Ne.__webglFramebuffer===void 0)ae.setupRenderTarget(E);else if(Ne.__hasExternalTextures)ae.rebindTextures(E,xe.get(E.texture).__webglTexture,xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let qe=E.depthTexture;if(Ne.__boundDepthTexture!==qe){if(qe!==null&&xe.has(qe)&&(E.width!==qe.image.width||E.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(E)}}let Ye=E.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ie=!0);let Ke=xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ke[Y])?Z=Ke[Y][Q]:Z=Ke[Y],we=!0):E.samples>0&&ae.useMultisampledRTT(E)===!1?Z=xe.get(E).__webglMultisampledFramebuffer:Array.isArray(Ke)?Z=Ke[Q]:Z=Ke,P.copy(E.viewport),D.copy(E.scissor),F=E.scissorTest}else P.copy(Ee).multiplyScalar(K).floor(),D.copy(q).multiplyScalar(K).floor(),F=re;if(Q!==0&&(Z=Km),ue.bindFramebuffer(I.FRAMEBUFFER,Z)&&ne&&ue.drawBuffers(E,Z),ue.viewport(P),ue.scissor(D),ue.setScissorTest(F),we){let Ne=xe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ne.__webglTexture,Q)}else if(Ie){let Ne=Y;for(let Ye=0;Ye<E.textures.length;Ye++){let Ke=xe.get(E.textures[Ye]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ye,Ke.__webglTexture,Q,Ne)}}else if(E!==null&&Q!==0){let Ne=xe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ne.__webglTexture,Q)}w=-1},this.readRenderTargetPixels=function(E,Y,Q,ne,Z,we,Ie,Fe=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne){ue.bindFramebuffer(I.FRAMEBUFFER,Ne);try{let Ye=E.textures[Fe],Ke=Ye.format,qe=Ye.type;if(!ge.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-ne&&Q>=0&&Q<=E.height-Z&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Fe),I.readPixels(Y,Q,ne,Z,ke.convert(Ke),ke.convert(qe),we))}finally{let Ye=C!==null?xe.get(C).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(E,Y,Q,ne,Z,we,Ie,Fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne)if(Y>=0&&Y<=E.width-ne&&Q>=0&&Q<=E.height-Z){ue.bindFramebuffer(I.FRAMEBUFFER,Ne);let Ye=E.textures[Fe],Ke=Ye.format,qe=Ye.type;if(!ge.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,lt),I.bufferData(I.PIXEL_PACK_BUFFER,we.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Fe),I.readPixels(Y,Q,ne,Z,ke.convert(Ke),ke.convert(qe),0);let Et=C!==null?xe.get(C).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,Et);let Vt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Cd(I,Vt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,lt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,we),I.deleteBuffer(lt),I.deleteSync(Vt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,Q=0){let ne=Math.pow(2,-Q),Z=Math.floor(E.image.width*ne),we=Math.floor(E.image.height*ne),Ie=Y!==null?Y.x:0,Fe=Y!==null?Y.y:0;ae.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,Q,0,0,Ie,Fe,Z,we),ue.unbindTexture()};let jm=I.createFramebuffer(),$m=I.createFramebuffer();this.copyTextureToTexture=function(E,Y,Q=null,ne=null,Z=0,we=null){we===null&&(Z!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=Z,Z=0):we=0);let Ie,Fe,Ne,Ye,Ke,qe,lt,Et,Vt,Nt=E.isCompressedTexture?E.mipmaps[we]:E.image;if(Q!==null)Ie=Q.max.x-Q.min.x,Fe=Q.max.y-Q.min.y,Ne=Q.isBox3?Q.max.z-Q.min.z:1,Ye=Q.min.x,Ke=Q.min.y,qe=Q.isBox3?Q.min.z:0;else{let Xn=Math.pow(2,-Z);Ie=Math.floor(Nt.width*Xn),Fe=Math.floor(Nt.height*Xn),E.isDataArrayTexture?Ne=Nt.depth:E.isData3DTexture?Ne=Math.floor(Nt.depth*Xn):Ne=1,Ye=0,Ke=0,qe=0}ne!==null?(lt=ne.x,Et=ne.y,Vt=ne.z):(lt=0,Et=0,Vt=0);let Ct=ke.convert(Y.format),Xe=ke.convert(Y.type),zt;Y.isData3DTexture?(ae.setTexture3D(Y,0),zt=I.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ae.setTexture2DArray(Y,0),zt=I.TEXTURE_2D_ARRAY):(ae.setTexture2D(Y,0),zt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Y.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Y.unpackAlignment);let dt=I.getParameter(I.UNPACK_ROW_LENGTH),In=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ks=I.getParameter(I.UNPACK_SKIP_PIXELS),Pn=I.getParameter(I.UNPACK_SKIP_ROWS),Wr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Nt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Nt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ye),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qe);let Bt=E.isDataArrayTexture||E.isData3DTexture,qn=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let Xn=xe.get(E),xn=xe.get(Y),Sn=xe.get(Xn.__renderTarget),Hc=xe.get(xn.__renderTarget);ue.bindFramebuffer(I.READ_FRAMEBUFFER,Sn.__webglFramebuffer),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,Hc.__webglFramebuffer);for(let ds=0;ds<Ne;ds++)Bt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(E).__webglTexture,Z,qe+ds),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(Y).__webglTexture,we,Vt+ds)),I.blitFramebuffer(Ye,Ke,Ie,Fe,lt,Et,Ie,Fe,I.DEPTH_BUFFER_BIT,I.NEAREST);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||xe.has(E)){let Xn=xe.get(E),xn=xe.get(Y);ue.bindFramebuffer(I.READ_FRAMEBUFFER,jm),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,$m);for(let Sn=0;Sn<Ne;Sn++)Bt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Xn.__webglTexture,Z,qe+Sn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Xn.__webglTexture,Z),qn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xn.__webglTexture,we,Vt+Sn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xn.__webglTexture,we),Z!==0?I.blitFramebuffer(Ye,Ke,Ie,Fe,lt,Et,Ie,Fe,I.COLOR_BUFFER_BIT,I.NEAREST):qn?I.copyTexSubImage3D(zt,we,lt,Et,Vt+Sn,Ye,Ke,Ie,Fe):I.copyTexSubImage2D(zt,we,lt,Et,Ye,Ke,Ie,Fe);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else qn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(zt,we,lt,Et,Vt,Ie,Fe,Ne,Ct,Xe,Nt.data):Y.isCompressedArrayTexture?I.compressedTexSubImage3D(zt,we,lt,Et,Vt,Ie,Fe,Ne,Ct,Nt.data):I.texSubImage3D(zt,we,lt,Et,Vt,Ie,Fe,Ne,Ct,Xe,Nt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,we,lt,Et,Ie,Fe,Ct,Xe,Nt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,we,lt,Et,Nt.width,Nt.height,Ct,Nt.data):I.texSubImage2D(I.TEXTURE_2D,we,lt,Et,Ie,Fe,Ct,Xe,Nt);I.pixelStorei(I.UNPACK_ROW_LENGTH,dt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,In),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ks),I.pixelStorei(I.UNPACK_SKIP_ROWS,Pn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Wr),we===0&&Y.generateMipmaps&&I.generateMipmap(zt),ue.unbindTexture()},this.initRenderTarget=function(E){xe.get(E).__webglFramebuffer===void 0&&ae.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ae.setTextureCube(E,0):E.isData3DTexture?ae.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ae.setTexture2DArray(E,0):ae.setTexture2D(E,0),ue.unbindTexture()},this.resetState=function(){M=0,A=0,C=null,ue.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Eo=new U;function Jn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Eo.copy(e),Eo[i]=0,Eo.normalize();let l=.5*o/(o+a),h=1-Eo.angleTo(n)/c;return Math.sign(Eo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var $l=class n extends _n{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new U,l=new U,h=new U(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new U,m=.5/o;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[x+0]=Jn(v,l,"z","y",r,i),d[x+1]=1-Jn(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),d[x+0]=1-Jn(v,l,"z","y",r,i),d[x+1]=1-Jn(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),d[x+0]=1-Jn(v,l,"x","z",r,e),d[x+1]=Jn(v,l,"z","x",r,i);break;case 3:v.set(0,-1,0),d[x+0]=1-Jn(v,l,"x","z",r,e),d[x+1]=1-Jn(v,l,"z","x",r,i);break;case 4:v.set(0,0,1),d[x+0]=1-Jn(v,l,"x","y",r,e),d[x+1]=1-Jn(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),d[x+0]=Jn(v,l,"x","y",r,e),d[x+1]=1-Jn(v,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function os(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new St,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=op(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let g=op(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function op(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Mt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var ru=new U(28,0,-506),zy=`
 attribute float finish;
 varying vec3 world, norm, local;
 varying float kind;
 void main(){
   kind=finish;
   norm=normal;local=position;
   world=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`,By=`
 varying vec3 world, norm, local;
 varying float kind;
 uniform sampler2D grain;
 uniform float dawn;
 uniform vec4 paperGlow[2];
 float bark(vec2 p){return texture2D(grain,p/256.).r-.5;}
 void main(){
   vec3 p=local;
   vec3 v=cameraPosition-world;
   float distanceToEye=length(v);
   v=normalize(v);
   vec3 n=normalize(norm);
   vec3 l=normalize(vec3(-.63,.3,-1.));
   float sky=clamp(.49+.46*n.y-.22*n.x,0.,1.);
   float direct=max(0.,dot(n,l));
   float fresnel=pow(1.-abs(clamp(dot(n,v),-1.,1.)),3.);
   float edge=pow(max(0.,dot(reflect(-v,n),l)),26.);
   float cap=abs(p.x)-abs(22.-p.y*.049);
   vec2 uv=vec2(p.x+.71*p.z,p.y+.52*p.z);
   if(kind<.5)uv=vec2(atan(cap,p.z)*2.52,p.y);
   float broad=bark(uv*vec2(2.3,.56));
   float fine=bark(uv*vec2(26.,1.12)+vec2(.9*broad,.23));
   float lines=bark(uv*vec2(97.,3.4)+.47*fine);
   // Follow the growth rings under the lacquer, across the lintels
   // and up the columns. Filter fine fibres as the gate recedes.
   vec2 wood=kind<.5?uv:uv.yx;
   float wave=bark(wood*vec2(1.2,.39));
   float flute=wood.x*37.+wave*9.+broad*4.;
   float ring=sin(flute)*exp(-.23*fwidth(flute));
   float weather=.136*broad+.091*fine+.046*lines+.032*ring;
   float belt=exp(-max(0.,abs(p.y-34.4)-1.46)*1.7);
   float shadow=1.;
   if(kind<.5)shadow-=.24*belt+.31*smoothstep(38.,41.,p.y);
   if(kind>.5&&kind<1.5)shadow-=.31*belt*(1.-smoothstep(2.4,4.2,abs(cap)));
   vec3 sun=mix(vec3(.78,.83,1.),vec3(1.,.66,.4),dawn);
   vec3 ink=mix(vec3(.039,.036,.091),vec3(.12,.148,.242),sky)+.49*weather;
   vec3 red=mix(vec3(.265,.042,.066),vec3(.766,.145,.083),sky)
     +vec3(.18,.092,.041)*direct+weather*vec3(1.,.38,.19);
   vec3 c=red;
   if(kind>1.5)c=ink;
   if(kind>2.5)c=mix(vec3(.261,.13,.059),vec3(.97,.726,.341),sky+.18*direct)
     +vec3(.89,.75,.52)*pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.54,.74,.52)))),8.)+.55*weather;
   if(kind>3.5)c=vec3(.92,.834,.757)*(.54+.36*sky)+weather;
   c*=shadow*(.94+.24*dawn);
   c+=sun*(.46*edge+fresnel*(.116+.35*direct))+.066*vec3(.31,.44,1.)*sky;
   if(kind<2.5){
     vec3 axis=kind<.5?vec3(n.z,0.,-n.x):vec3(0.,1.,0.);
     vec3 lacquer=normalize(n+axis*(.065*wave+.028*ring+.035*fine));
     vec3 reflected=reflect(-v,lacquer);
     float gloss=pow(max(0.,dot(reflected,normalize(vec3(-.55,.21,.85)))),24.);
     float moonRim=fresnel*smoothstep(-.32,.63,dot(n,l));
     c+=vec3(.15,.19,.29)*gloss*(.56+.35*wave);
     c+=vec3(.22,.34,.56)*moonRim*(.79+.35*wave);
   }
   if(p.y<10.){
     vec4 lamp=paperGlow[p.x<0.?0:1];
     vec3 light=lamp.xyz-(p+vec3(28.,0.,-506.));
     float falloff=lamp.w/(1.+.31*dot(light,light));
     float facing=max(0.,dot(n,normalize(light)));
     float spec=pow(max(0.,dot(reflect(-v,n),normalize(light))),9.);
     c+=vec3(1.,.525,.218)*falloff*(.12+.43*facing+.54*spec)
       *(1.-smoothstep(5.,10.,p.y));
   }
   c+=vec3(.22,.11,.053)*dawn*smoothstep(22.,46.,p.y);
   // Morning sun reaches the back of the same lacquered pillars.
   float daylight=max(0.,dot(n,normalize(vec3(-.55,.46,-1.))));
   vec3 lit=mix(vec3(.20,.235,.34),vec3(.46,.495,.57),sky);
   if(kind<1.5)lit=mix(vec3(.43,.12,.10),vec3(.83,.32,.206),sky)+weather*vec3(.91,.43,.27);
   else if(kind>2.5)lit=c*1.19;
   else lit+=.5*weather;
   lit+=vec3(.218,.151,.091)*daylight+.11*fresnel;
   c=mix(c,lit*shadow,dawn);
   float tide=exp(-p.y*.81);
   c+=vec3(.042,.102,.163)*tide;
   float mist=1.-exp(-distanceToEye*(.00061+.00047*exp(-p.y*.14)));
   c=mix(c,mix(vec3(.152,.213,.386),vec3(.823,.851,.966),dawn),mist*(1.+dawn*.65));
   gl_FragColor=vec4(c,1.);
 }`;function ap(n){let e=[];function a(S,M,A=0,C=0,w=0){S.index&&(S=S.toNonIndexed()),S.deleteAttribute("uv"),S.setAttribute("finish",new Mt(new Float32Array(S.attributes.position.count).fill(M),1)),e.push(S.translate(A,C,w))}function c(S,M,A,C,w,b,P,D=.06){a(new $l(S,M,A,1,D),C,w,b,P)}function l(S,M,A,C,w){a(new Kn(C*.8,C,.12,16).rotateX(w*Math.PI/2),3,S,M,A)}for(let S of[-1,1]){let M=function(A,C,w,b,P){let D=new Kn(b,w,C-A,80);D.translate(0,(A+C)*.5,0),D.applyMatrix4(new nt().makeShear(0,0,-S*.049,0,0,0)),a(D,P,S*22)};M(0,42.4,2.76,2.32,0),M(0,5.21,2.88,2.8,2),M(.15,.55,2.97,2.96,2),M(4.96,5.12,2.85,2.85,3),M(5.18,5.43,2.88,2.8,2),M(5.44,5.53,2.76,2.76,3),M(40.72,41.08,2.58,2.62,2),M(41.08,41.29,2.64,2.7,3),M(41.29,42.21,2.74,3.09,2),M(42.21,42.52,3.12,3.13,1);for(let A of[4.63,41.76])for(let C=0;C<16;C++){let w=C*Math.PI/8,b=A>40?2.92:2.81;a(new Xt(.104,8,6),3,S*(22-.049*A)+b*Math.sin(w),A,b*Math.cos(w))}}c(57.2,2.94,2.18,1,0,34.4,0,.11);for(let S of[-1,1]){c(.8,3.04,2.27,2,S*28.36,34.4,0),c(.13,3.06,2.29,3,S*28.05,34.4,0),c(8.2,.43,1.85,1,20.4*S,36,0);for(let M of[-1,1])l(S*28.4,34.4,M*1.15,.14,M)}function h(S,M,A,C,w,b,P){let D=new _n(S,C,M,100,1,2),F=D.attributes.position;for(let V=0;V<F.count;V++){let G=F.getX(V),H=F.getZ(V),te=F.getY(V)/C,K=Math.abs(G/35);F.setXYZ(V,G*(1+te*P),A+te*C+4.72*K**4.1-b*Math.abs(2*H/M),H)}D.computeVertexNormals(),a(D,w)}h(66,5.54,43.03,2.17,1,0,.026),h(67.9,6.13,44.27,.39,2,0,.012),h(68.4,6.28,44.53,.15,3,0,.002),h(69,6.38,45.08,.99,2,0,.021),h(70.68,7.3,46.34,.67,2,.82,.008),h(70.58,.86,46.79,.46,2,0,.004),c(3.94,6.42,2.02,1,0,38.99,0);for(let S of[-1,1]){c(3.79,5.78,.23,3,0,38.94,1.09*S),c(3.55,5.56,.25,2,0,38.94,1.14*S);for(let M=0;M<16;M++){let A=M*Math.PI/8;a(new Xt(1,10,7).scale(.121,.462,.09).rotateZ(-A),3,Math.sin(A)*.747,38.94+Math.cos(A)*.747,1.26*S)}l(0,38.94,S*1.3,.29,S)}let u=S=>27.86+.0145*S*S,f=Array.from({length:49},(S,M)=>new U((M-24)*.8,u((M-24)*.8),0));a(new kn(new An(f),64,.159,10,!1),3);for(let S of[-13.4,-4.7,4.7,13.4])for(let M=0;M<5;M++){let A=M%2?-.63:.63;a(new _n(.39,.711,.067).rotateZ(A),4,S,u(S)-.27-M*.528,0)}let d=os(e);for(let S of e)S.dispose();let g=7331,v=Uint8Array.from({length:65536},()=>(g=Math.imul(g,1664525)+1013904223|0)>>>24),m=new un(v,256,256,dn);m.wrapS=m.wrapT=Rt,m.magFilter=yt,m.minFilter=Ft,m.generateMipmaps=!0,m.needsUpdate=!0;let p={value:0},x={value:null},_=new ze({vertexShader:zy,fragmentShader:By,uniforms:{grain:{value:m},dawn:p,paperGlow:x}}),y=new Ue(d,_);return y.name="\u660E\u795E\u9CE5\u5C45",y.position.copy(ru),n.add(y),(S,M)=>{x.value=M,p.value=je.smoothstep(S,90,112)}}var Cr=[[11,-34,.89],[34,-43,1.09],[-28,-72,.9],[13,-82,1.11],[40,-93,.92],[53,-110,.86],[57,-114,1.01],[3,-148,1.03],[37,-155,1.05],[82,-176,.91],[53,-193,1.13],[15,-211,.82],[11,-217,.91],[31,-248,.85],[61,-254,.98],[76,-271,1.06],[70,-274,.89],[84,-281,.94],[42,-298,1.07],[9,-318,.88],[-21,-345,1.05],[46,-347,.97],[70,-359,.87],[14,-371,.95],[4,-379,.79],[61,-397,1.02],[64,-402,.91],[53,-407,.84],[24,-419,1.04],[-10,-427,.92],[88,-437,.87],[71,-445,.93],[40,-453,1.07],[10,-466,1.13],[2,-469,.87],[14,-474,.82],[44,-478,1.05],[57,-485,.92],[-22,-492,.88],[21,-494,.96],[51,-495,.81],[72,-498,.96],[39,-504,.84],[64,-512,.89],[9.42,-502.8,.98],[46.3,-504.2,.94]],ou=Cr.length-2,lp=3881,au=()=>(lp=Math.imul(lp,1664525)+1013904223>>>0)/4294967296;for(let[n,e,t,i,s]of[[-92,-471,16,42,9],[-46,-485,11,16,7],[-15,-442,15,27,6],[-61,-372,11,28,4],[-22,-335,9,18,3],[-9,-464,8,9,3],[76,-477,10,32,7],[118,-500,22,14,9],[91,-423,9,30,5],[136,-403,15,23,4],[67,-355,12,21,3],[101,-309,11,34,4]])for(let r=0;r<s;r++){let o=n+t*(au()*2-1),a=e+i*(au()*2-1);Cr.some(([c,l])=>(o-c)**2+(a-l)**2<5.5)||Cr.push([o,a,.43+.52*au()])}function Vy(){let n=[],e=[],t=[],i=[];function s(a,c,l,h,u){let f=n.length/3;n.push(...a,...c,...l,...h),e.push(0,0,1,0,1,1,0,1),t.push(u,u,u,u),i.push(f,f+1,f+2,f,f+2,f+3)}function r(a,c,l,h,u,f,d){let g=Array.from({length:8},(v,m)=>[a+((m&1)-.5)*h,c+((m>>1&1)-.5)*u,l+((m>>2&1)-.5)*f]);for(let[v,m,p,x]of[[4,5,7,6],[1,0,2,3],[0,4,6,2],[5,1,3,7],[6,7,3,2],[0,1,5,4]])s(g[v],g[m],g[p],g[x],d)}r(0,.012,0,.76,.086,.76,0),r(0,.065,0,.795,.03,.795,1),r(0,.151,0,.139,.125,.139,3);for(let a=0;a<6;a++){let c=a*Math.PI/3,l=c+Math.PI/3,h=(u,f,d=.368)=>[d*(Math.cos(c)*(1-u)+Math.cos(l)*u),f,d*(Math.sin(c)*(1-u)+Math.sin(l)*u)];r(.368*Math.cos(c),.389,.368*Math.sin(c),.025,.64,.025,0),s(h(0,.081,.379),h(1,.081,.379),h(1,.116,.379),h(0,.116,.379),1),s(h(0,.099),h(1,.099),h(1,.69),h(0,.69),2);for(let u=0;u<10;u++){let f=u*Math.PI/10,d=(u+1)*Math.PI/10,g=.5-.5*Math.cos(f),v=.5-.5*Math.cos(d),m=.69+.184*Math.sin(f),p=.69+.184*Math.sin(d);s(h(g,.69),h(v,.69),h(v,p),h(g,m),2),s(h(g,m-.004,.375),h(v,p-.004,.375),h(v,p+.013,.375),h(g,m+.013,.375),0),s(h(g,m+.013,.375),h(v,p+.013,.375),h(v,p-.014,.36),h(g,m-.014,.36),1)}}let o=new St;return o.setAttribute("position",new $e(n,3)),o.setAttribute("uv",new $e(e,2)),o.setAttribute("kind",new $e(t,1)),o.setIndex(i),o.computeVertexNormals(),o}var cp=`
  uniform float seconds;
  attribute float seed;
  varying float angle,dist,pulse;
  varying vec2 tex;
  void lamp(){
    angle=seed;
    tex=uv;
    dist=length(cameraPosition-(modelMatrix*instanceMatrix[3]).xyz);
    pulse=1.+.034*sin(2.71*seconds+seed)+.017*sin(5.4*seconds+2.39*seed)+.012*cos(11.1*seconds+seed);
  }
`,Gy=cp+`
  varying vec3 P,N,local;
  varying float surface;
  attribute float kind;
  void main(){
    lamp();
    vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
    P=p.xyz;local=position;
    N=normalize(mat3(instanceMatrix)*normal);
    surface=kind;
    if(kind==2.)tex.y=position.y/.89;
    gl_Position=projectionMatrix*viewMatrix*p;
  }
`,Hy=`
  uniform float day;
  varying vec3 P,N,local;
  varying float surface,angle,dist,pulse;
  varying vec2 tex;
  float hash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
    q+=dot(q,q.yzx+19.19);
    return fract((q.x+q.y)*q.z);
  }
  void main(){
    if(P.y<0.)discard;
    vec3 col;
    vec3 moon=normalize(vec3(-.63,.3,-1.));
    float key=max(0.,dot(moon,N));
    if(surface<1.5){
      float upper=max(N.y,0.);
      float grain=sin(55.*tex.y+3.*sin(8.*tex.x)+angle);
      col=mix(vec3(.255,.112,.061),vec3(.6,.327,.116),surface*.7+upper*.28+.054*grain);
      col+=vec3(.111,.128,.244)*(upper*.66+key*.47);
    }else if(surface<2.5){
      vec2 texPaper=vec2(fract(atan(local.z,local.x)*.95492966),tex.y);
      vec2 q=texPaper-vec2(.5+.018*cos(angle+3.*pulse),.34);
      float flame=exp(-dot(q,q)*7.2)*pulse;
      float rim=smoothstep(.14,.43,abs(texPaper.x-.5));
      float side=abs(dot(N,normalize(cameraPosition-P)));
      float folds=abs(fract(tex.y*8.)-.5);
      float weave=(hash(floor(texPaper*vec2(83.,147.))+angle)-.5)*.054;
      float close=1.-smoothstep(5.,20.,dist);
      float fibre=weave-.033*(1.-smoothstep(.01,.066,folds))-.068*exp(-abs(texPaper.x-.5)*139.);
      col=mix(vec3(.97,.693,.44),vec3(1.17,1.085,.964),.27+flame*.84);
      col*=.881+.105*side+.05*sin(angle)+fibre*close-.092*rim;
      col+=vec3(.093,.053,.021)*flame*(1.-side);
      col*=.85+.15*smoothstep(.0,.135,min(texPaper.x,1.-texPaper.x));
      col+=vec3(.045,.024,.012)*key;
    }else col=vec3(1.,.79,.39);
    // Subpixel struts merge into the paper as viewed from a distance.
    col=mix(col,vec3(.988,.883,.689)*pulse*(.87+.103*sin(angle)),smoothstep(24.,108.,dist));
    vec3 paper=mix(vec3(.88,.767,.633),vec3(1.,.974,.885),.55+.36*key);
    vec3 wood=vec3(.285,.146,.093)+.22*key;
    vec3 unlit=surface<1.5?wood:paper;
    unlit*=.77+.23*smoothstep(.12,.48,local.y);
    unlit=mix(unlit,vec3(.92,.785,.68),.38*smoothstep(94.,345.,dist));
    col=mix(col,unlit,day*.91);
    gl_FragColor=vec4(col,1.-smoothstep(87.+85.*day,308.+172.*day,dist));
  }
`,Wy=cp+`
  void main(){
    lamp();
    vec4 p=viewMatrix*modelMatrix*instanceMatrix*vec4(0.,.442,0.,1.);
    float scale=length(instanceMatrix[0].xyz);
    p.xy+=position.xy*max(2.65*scale,dist*.010);
    gl_Position=projectionMatrix*p;
  }
`,qy=`
  uniform float day;
  varying float angle,dist,pulse;
  varying vec2 tex;
  void main(){
    vec2 q=2.*tex-1.;
    float r=dot(q,q);
    float light=.125*exp(-5.7*r)+.22*exp(-34.*r);
    light+=smoothstep(37.,190.,dist)*.41*exp(-17.*r);
    light*=(1.-smoothstep(.58,1.,r))*(1.-smoothstep(112.,322.,dist));
    gl_FragColor=vec4(1.,.658,.337,light*pulse*(1.-.96*day));
  }
`;function hp(n){let e=Cr.length,t={value:0},i={value:0},s=Float32Array.from(Cr,(u,f)=>6.2831853*((.21+f*.618034)%1)),r=new Ut(s,1);function o(u,f,d,g){u.setAttribute("seed",r);let v=new ze({uniforms:{seconds:t,day:i},vertexShader:f,fragmentShader:d,side:_t,transparent:!0,depthWrite:!g,forceSinglePass:!0,blending:g?Cs:Fi}),m=new uo(u,v,e);return m.instanceMatrix.setUsage(Lh),m.frustumCulled=!1,m.renderOrder=g?5:1,n.add(m),m}let a=o(Vy(),Gy,Hy,!1),c=o(new it(2,2),Wy,qy,!0),l=new hn,h=[new It,new It];return(u,f)=>{i.value=je.smoothstep(u,91,116),t.value=f;for(let d=0;d<e;d++){let[g,v,m]=Cr[d],p=s[d],x=.72*f+v*.163+g*.079,_=1.14*f+v*.044-g*.32;if(l.position.set(g+.27*Math.sin(f*.21+p),.013+.011*Math.sin(x)+.006*Math.cos(_),v+.21*Math.cos(f*.16+2*p)),l.rotation.set(.039*Math.cos(x)+.012*Math.sin(_),p+.18*Math.sin(.159*f+p),.041*Math.sin(_),"YXZ"),d===ou||d===ou+1){let{x:y,y:S,z:M}=l.position;h[d-ou].set(y,S+.41,M,(1-.94*i.value)*m*(1+.05*Math.sin(2.71*f+p)+.09*Math.sin(x)))}l.scale.setScalar(m),l.updateMatrix(),a.setMatrixAt(d,l.matrix),c.setMatrixAt(d,l.matrix)}return a.instanceMatrix.needsUpdate=c.instanceMatrix.needsUpdate=!0,h}}var Jl=new U(-42.072,0,621);function up(){let n=new At,e=ap(n),t=hp(n),i=ru.clone().add(Jl),s,r;function o(a,c,l,h){n.parent!==a&&a.add(n),c?n.position.copy(Jl):n.position.set(0,0,0),(l!==s||r!==h)&&(e(l,t(l,h)),s=l,r=h)}return{arch:i,place:o}}var fp="data:font/woff;base64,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";var Yy=["\u300C\u539F\u6765\uFF0C\u4F60\u4E5F\u4F1A\u56DE\u5934\u770B\u554A\u3002\u300D","\u8FD9\u91CC\u7684\u4E00\u5207\uFF0C","\u6709\u4E9B\u6765\u81EA\u6211\u5728 VRChat \u91CC\u8D70\u8FC7\u7684\u4E16\u754C\uFF0C","\u6709\u4E9B\u6765\u81EA\u6211\u65E0\u6570\u6B21\u5E7B\u60F3\u8FC7\u7684\u98CE\u666F\u3002","\u6211\u4E00\u76F4\u60F3\u628A\u5B83\u4EEC\u53D8\u6210\u4E00\u4E2A","\u771F\u6B63\u53EF\u4EE5\u62B5\u8FBE\u7684\u5730\u65B9\u3002","\u540E\u6765\uFF0C\u5728 AI \u5927\u4EBA\u7684\u5E2E\u52A9\u4E0B\uFF0C","\u8FD9\u4E2A\u5C0F\u5C0F\u7684\u613F\u671B\u7EC8\u4E8E\u5B9E\u73B0\u4E86\u3002","\u8C22\u8C22\u4F60\uFF0C\u6765\u5230\u6211\u7684\u68A6\u91CC\u3002","\u613F\u98CE\u4E5F\u80FD\u62B5\u8FBE\u4F60\u6240\u5728\u7684\u5730\u65B9\u3002"],Zy=[0,1.9,3.28,4.66,6.38,7.76,9.48,10.86,12.55,14.4],{smoothstep:dp,clamp:pp}=je;async function Ky(n){let e=new FontFace("LXGW WenKai",`url("${fp}") format("woff")`);document.fonts.add(await e.load());let t=new it(20,2.5);Yy.forEach((i,s)=>{let r=document.createElement("canvas");r.width=1920,r.height=240;let o=r.getContext("2d"),a=s===0?113:s===9?104:96;o.font=a+'px "LXGW WenKai"',o.letterSpacing="5px",o.textAlign="center",o.textBaseline="middle",o.lineJoin="round",o.strokeStyle="rgba(37,52,75,.63)",o.lineWidth=6,o.shadowColor="rgba(28,39,58,.79)",o.shadowBlur=8,o.shadowOffsetY=3,o.strokeText(i,960,120),o.fillStyle=o.strokeStyle="#fff9ed",o.lineWidth=2.3,o.strokeText(i,960,120),o.shadowColor="transparent",o.fillText(i,960,120);let c=new oi(r);c.anisotropy=4;let l=new gi({map:c,transparent:!0,depthWrite:!1,depthTest:!0}),h=new Ue(t,l);h.layers.set(1),h.renderOrder=20+s,n.add(h)})}function mp(n,e,t){let i=new At,s=new U;i.position.copy(t).add(new U(0,13.86,11)),i.rotation.y=Math.PI,i.scale.setScalar(1.55),i.visible=!1,n.add(i),e.layers.enable(1);let r=!1,o=0,a=0,c=0,l=!1;function h(){i.visible=r=!1,o=a=0}function u(f,d,g){if(i.visible=!1,g)return;if(!d||f.returning){h();return}let v=performance.now()*.001,m=pp(v-c,0,.12);if(c=v,!r&&!a&&!f.turning)return;s.copy(i.position).applyMatrix4(e.matrixWorldInverse);let p=-s.z,x=Math.abs(Math.atan2(s.x,p)),_=Math.abs(Math.atan2(s.y,p)),y=e.fov*Math.PI/360,S=Math.atan(Math.tan(y)*e.aspect);if(!r&&f.turning&&p>1&&x<Math.min(.48,S*.94)&&_<y*.98&&(r=!0,l||(l=!0,Ky(i).catch(M=>{l=!1,h(),console.error(M)}))),(p<=1||x>Math.min(.94,S*1.55)||_>y*1.58)&&(r=!1),!!i.children.length){if(a=pp(a+(r?m/.9:-m/.62),0,1),!a){o=0;return}o+=m,i.visible=!0,i.children.forEach((M,A)=>{M.position.y=7.2-Zy[A]+.075*Math.sin(v*.67+A*.24),M.material.opacity=dp(a,0,1)*dp(o-A*.29,0,1.08)*(.977+.022*Math.sin(v*.87-A*.2))})}}return{update:u,reset:h,get reading(){return r?i.position:null}}}function Ql(n,e,t){let s=e.material.uniforms.epoch,r=Array.from({length:3},()=>({target:new Gt(t,Math.ceil(t*.8/(2*Math.PI)),{wrapS:Rt,depthBuffer:!1,generateMipmaps:!0,minFilter:Ft,anisotropy:4}),index:null,columns:0})),o=new wn,a={deck:{value:null},nextDeck:{value:null},blend:{value:0},sec:{value:0}};function c(h,u){let f=r[(h%3+3)%3],d=f.target;return f.index!==h&&(f.index=h,f.columns=0),f.columns<u&&(s.value=h*6,d.scissor.set(f.columns,0,u-f.columns,d.height),d.scissorTest=!0,n.setRenderTarget(d),d.texture.generateMipmaps=u===t,n.render(e,o),f.columns=u),d.texture}function l(h){h*=5;let u=Math.floor(h/6),f=h/6-u,d=n.getRenderTarget();a.deck.value=c(u,t),a.nextDeck.value=c(u+1,t),c(u+2,Math.min(t,Math.ceil(f*1.12*t/32)*32)),d!==n.getRenderTarget()&&n.setRenderTarget(d),a.blend.value=f,a.sec.value=h}return{uniforms:a,update:l}}var Rr=`
uniform sampler2D nextDeck;
uniform float blend;
uniform float bankOffset;

vec4 fields(vec2 uv,float lod){
    return mix(textureLod(deck,uv,lod),textureLod(nextDeck,uv,lod),blend);
}

// View rays crossing the cumulus layer. Blue stores integrated depth
// along the ray, allowing nearer towers to slip against distant banks.
vec4 cumulus(vec3 rd,float az,float el,out vec2 uv){
    float upper=smoothstep(.055,.44,el);
    float gust=.031*sin(sec*.0121)+.016*sin(sec*.0217+.9)+.029*sin(sec*.0053-1.4);
    float wind=gust*(.72+.54*upper);
    vec3 q=rd*vec3(13.,17.,13.)+vec3(-sec*.014,-sec*.0045,32.+.002*sec);
    vec2 curl=vec2(mist(q),mist(q.zxy+31.))-.5;
    vec2 angle=vec2(az+bankOffset-wind,el)+curl*vec2(.041,.029);
    vec2 scale=vec2(.159154943,1.25);
    uv=vec2(.5,0.)+angle*scale;
    float level=max(0.,log2(float(textureSize(deck,0).x)/560.));
    vec4 mass=fields(uv,level);
    float depth=(mass.b+.065)/(mass.a+.15);
    float radius=5450.+4400.*depth+1500.*upper;
    vec3 across=vec3(cos(az),0.,sin(az));
    vec3 up=vec3(-sin(az)*rd.y,cos(el),cos(az)*rd.y);
    vec2 parallax=vec2(dot(across,cameraPosition),dot(up,cameraPosition))/radius;
    uv+=(parallax+vec2((.44-depth)*gust*.34,0.))*scale;
    vec2 dx=dFdx(uv),dy=dFdy(uv);
    dx.x-=round(dx.x);dy.x-=round(dy.x);
    vec4 bank=mix(textureGrad(deck,uv,dx,dy),textureGrad(nextDeck,uv,dx,dy),blend);
    // Keep the sunlit contours defined while the density evolves.
    float alpha=smoothstep(.015,.985,bank.a);
    return bank*mix(1.,alpha/max(.001,bank.a),.52);
}

// Broad, soft crepuscular rays. Sample the gaps between the eye ray
// and the sun in the same evolving density field as the visible sky.
float shafts(vec2 uv,vec2 delta,float dist,float height,float opacity){
    if(dist>.85||height<.012)return 0.;
    vec2 dir=delta/max(.001,length(delta));
    vec2 stepUV=dir*vec2(.159154943,1.25);
    float gap=0.;
    float lod=max(0.,log2(float(textureSize(deck,0).x)/1150.));
    for(int i=0;i<6;i++){
        float s=(float(i)+.5)/6.;
        gap+=1.-fields(uv-stepUV*dist*s,lod+1.6*s).a;
    }
    float haze=mist(vec3(dir*4.7,sec*.008+14.));
    float light=smoothstep(.19,.96,gap/6.)*smoothstep(.25,.7,haze);
    return light*(1.-.83*opacity)*exp(-dist*3.9)*smoothstep(.012,.11,height)*(1.-smoothstep(.55,.85,dist));
}
`;var jy=`
precision highp sampler3D;
uniform sampler3D cells;
uniform float epoch;
varying vec2 uv0;
float n(vec3 p){return textureLod(cells,p*(1./96.),0.).r;}
float plume(vec3 p){
    vec3 b=vec3(1.9*sin(p.x),p.y,p.z+1.45*(1.-cos(p.x))*smoothstep(.85,1.55,abs(p.x))+.5*(1.-cos(p.x)))*vec3(7.368,17.,14.)+vec3(44.6,14.,9.);
    // Shear and lift vary through the column, finer eddies turn independently.
    b+=epoch*vec3(-.008,-.003,.0026);
    b+=.28*(n(b*.48+vec3(0.,-.014*epoch,7.))-.5);
    float u=n(b);
    b=b.yzx*2.13+3.46+vec3(-.004,.006,-.003)*epoch;
    u+=.53*n(b);
    b=b.zxy*2.04+7.0;
    u+=.28*n(b);
    b=b.zxy*2.16+17.;
    u+=.155*n(b);
    b=b.zxy*2.21+4.;
    u+=.081*n(b)+.04*n(b.zxy*2.06)+.02*n(b.yxz*4.23);
    return (u-1.056)*.123;
}
float puff(vec3 p,vec3 c,float r){
    return r-length((p-c)*vec3(.87,1.,1.));
}
float shape(vec3 p){
    float d=puff(p,vec3(.594,.237,.055),.162);
    d=max(d,puff(p,vec3(.544,.174,-.035),.099));
    d=max(d,puff(p,vec3(.43,.172,-.009),.074));
    d=max(d,puff(p,vec3(.37,.11,.031),.058));
    d=max(d,puff(p,vec3(.343,.065,.062),.036));
    d=max(d,puff(p,vec3(.685,.296,.07),.128));
    d=max(d,puff(p,vec3(-.69,.166,.083),.139));
    d=max(d,puff(p,vec3(-.58,.083,.016),.065));
    d=max(d,puff(p,vec3(-.432,.038,.02),.038));
    d=max(d,puff(p,vec3(-.118,.152,.073),.088));
    d=max(d,puff(p,vec3(-.219,.094,-.025),.05));
    d=max(d,puff(p,vec3(-.075,.090,-.040),.044));

    d=max(d,puff(p,vec3(-.337,.076,.009),.041));
    d=max(d,puff(p,vec3(-.182,.11,-.068),.072));
    d=max(d,puff(p,vec3(.49,.115,-.085),.076));
    d=max(d,puff(p,vec3(.59,.169,-.063),.061));
    d=max(d,puff(p,vec3(.608,.289,.01),.11));
    d=max(d,puff(p,vec3(.546,.345,.081),.095));
    d=max(d,puff(p,vec3(.512,.315,.015),.07));
    d=max(d,puff(p,vec3(-.015,.059,.08),.048));
    d=max(d,puff(p,vec3(-.204,.126,.153),.062));
    d=max(d,puff(p,vec3(-.153,.186,.15),.072));
    float field=n(vec3(sin(p.x),cos(p.x),p.z)*vec3(4.,4.,5.)+14.);
    float end=smoothstep(.67,.94,abs(p.x));
    float height=.034+end*(.016+field*.116);
    float bank=min(height-abs(p.y-height*.85),.075-abs(p.z-.044));
    d=max(d,puff(p,vec3(1.03,.115,.03),.154));
    d=max(d,puff(p,vec3(1.48,.16,.056),.139));
    d=max(d,puff(p,vec3(1.64,.228,.046),.212));
    return max(d,bank);
}
float density(vec3 p){
    float s=shape(p);
    if(s<-.086) return 0.;
    vec3 lift=vec3(sin(p.x)*6.,p.y*8.,cos(p.x)*6.+p.z*4.);
    float growth=n(lift+vec3(-.013,-.006,.008)*epoch)-.5;
    return smoothstep(-.002,.011,s+plume(p)+.035*growth) * smoothstep(.013,.085,p.y);
}
void main(){
    float a=(uv0.x-.5)*6.2831853;
    vec3 p=vec3(a,uv0.y*.72,-.175);
    if (p.y<.003 || p.y>.76){
        gl_FragColor=vec4(0.); return;
    }
    float t=1.;
    float lit=0.;
    float edge=0.;
    float depth=0.;
    vec3 toLight=normalize(vec3(sin(-.435-a),.36,cos(a+.435)*.73));
    float rand=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    p.z+=.0036*rand;
    for(int i=0;i<128;++i){
        if(t<.003 || p.z>.29)break;
        float d=density(p);
        if(d>.001){
            float shadow=.55*density(p+toLight*.007)+.8*density(p+toLight*.016)
                       +1.2*density(p+toLight*.032)+1.7*density(p+toLight*.058)
                       +2.2*density(p+toLight*.1)+2.4*density(p+toLight*.166);
            float seg=t*(1.-exp(-d*.66));
            lit+=seg*exp(-shadow*.38);
            edge+=seg*exp(-shadow*2.6);
            depth+=seg*(p.z+.175)/.465;
            t-=seg;
        }
        p.z+=.0036;
    }
    gl_FragColor=vec4(lit,edge,depth,1.-t);
}
`,$y=`
precision highp sampler3D;
uniform sampler3D cells;
uniform sampler2D deck;
uniform float sec;
varying vec3 ray;
float n(vec3 p){return texture(cells,p*(1./96.)).r;}
float mist(vec3 p){
    return n(p)*.49+n(p.yzx*2.02)*.26+n(p.zxy*4.1)*.14+n(p*8.32)*.07+n(p.zxy*17.)*.04;
}
${Rr}
void main(){
    vec3 rd=normalize(ray);
    vec3 light=normalize(vec3(-.55,.46,-1.));
    float dist=length(rd-light);
    float h=max(0.,rd.y);
    float az=atan(rd.x,-rd.z);
    float el=asin(clamp(h,0.,1.));
    float sun=exp(-1.7*dist);
    vec3 air=mix(vec3(.923,.89,.965),vec3(.472,.792,.988),smoothstep(.00,.318,h));
    air=mix(air,vec3(.04,.385,.791),1.-exp(-3.1*max(0.,h-.15)));
    air=mix(air,vec3(.054,.215,.514),smoothstep(.4,1.,h)*.87);
    air+=vec3(.045,.031,-.004)*sun;
    air=mix(air,vec3(1.,.895,.707),exp(-5.8*dist)*.73);
    // Convect long filaments above the main cloud bank.
    vec2 high=rd.xz/max(.05,rd.y)*(1.-cameraPosition.y/10500.)+cameraPosition.xz/10500.;
    vec3 cir=vec3(high*vec2(1.48,5.74),3.)+sec*vec3(-.005,.0021,.003);
    float silk=mist(cir+mist(cir*.68)*1.45);
    air=mix(air,vec3(1.,.96,.925),smoothstep(.516,.781,silk)*.48*smoothstep(.08,.31,h));
    vec2 uv;
    vec4 cloud=cumulus(rd,az,el,uv);
    float base=smoothstep(.04,.28,h);
    vec3 shade=mix(vec3(.763,.761,.934),vec3(.434,.556,.825),base);
    shade+=vec3(.105,.098,.091)*smoothstep(.17,.36,h);
    shade+=vec3(.141,.1,.06)*sun;
    vec3 soft=mix(vec3(1.,.922,.895),vec3(.984,.998,1.),base);
    vec3 rim=vec3(1.11,1.,.885);
    vec3 cloudColor=cloud.a*shade+cloud.r*(soft-shade)+cloud.g*(rim-soft);
    cloudColor+=vec3(1.,.84,.62)*sun*(.17*cloud.g+.32*cloud.r*(1.-cloud.a));
    vec3 col=air+(cloudColor-cloud.a*air)*smoothstep(.014,.07,h);
    // Thin streaks drift independently between the eye and the cumuli.
    vec3 low=normalize(rd+cameraPosition/3800.);
    vec3 streak=vec3(low.xz*9.,low.y*124.)+vec3(-sec*.024,.006*sec,19.-.008*sec);
    float strip=smoothstep(.568,.75,mist(streak))*smoothstep(.018,.1,h)*(1.-smoothstep(.083,.245,h));
    col=mix(col,mix(vec3(1.,.857,.778),vec3(1.,.961,.855),sun),strip*.76);
    // Solar aureole and forward scattering.
    vec2 delta=vec2(dot(rd,normalize(vec3(1.,0.,-.55))),rd.y-light.y);
    col+=vec3(1.,.816,.593)*.165*shafts(uv,delta,dist,h,cloud.a);
    vec2 beam=delta/max(.001,length(delta));
    float rays=mist(vec3(beam*9.,sec*.014));
    col+=vec3(1.,.742,.441)*(.03*exp(-dist*3.)+.179*exp(-dist*13.)+
        .244*exp(-dist*48.)+.143*rays*rays*exp(-dist*3.6));
    float disc=1.-smoothstep(.014,.0151,dist);
    col=mix(col,vec3(1.2,1.12,1.),disc*(1.-cloud.a*.89));
    gl_FragColor=vec4(col,1.);
}
`;function lu(n){let e=5878931,t=new Uint8Array(96**3);for(let c=0;c<t.length;c++)e=Math.imul(e,1664525)+1013904223>>>0,t[c]=e>>>24;let i=new Zn(t,96,96,96);i.format=dn,i.wrapS=i.wrapT=i.wrapR=Rt,i.minFilter=i.magFilter=yt,i.needsUpdate=!0;let s=Math.min(n.capabilities.maxTextureSize,pt?2304:9216),r={value:i},o=new Ue(new it(2,2),new ze({uniforms:{cells:r,epoch:{value:0}},vertexShader:`varying vec2 uv0;
        void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:jy}));o.frustumCulled=!1;let a=Ql(n,o,s);return a.update.prepare=()=>n.compileAsync(o,new wn),{cells:r,sequence:a}}function gp(n,e){let{cells:t,sequence:i}=lu(e),s=new Ue(new Xt(1,48,24),new ze({uniforms:{cells:t,bankOffset:{value:.147},...i.uniforms},vertexShader:`varying vec3 ray;
        void main(){
            ray=position;
            gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
        }`,fragmentShader:$y,side:Yt,depthWrite:!1,depthTest:!0}));return s.name="\u96F2\u9593",s.frustumCulled=!1,s.renderOrder=100,n.add(s),i.update}function cu(n,e,t){let i=new fn,s=new it(2,2);i.setAttribute("position",s.attributes.position),i.setIndex(s.index),i.setAttribute("source",new Ut(new Float32Array(e.flatMap(o=>o.slice(0,4))),4)),i.setAttribute("power",new Ut(new Float32Array(e.map(o=>o[4])),1)),i.instanceCount=e.length;let r=new Ue(i,new ze({transparent:!0,depthWrite:!1,blending:Cs,uniforms:{glow:t},vertexShader:`
      attribute vec4 source;
      attribute float power;
      varying vec2 uvHalo;
      varying float intensity;
      void main(){
        vec4 p=modelViewMatrix*vec4(source.xyz,1.);
        p.xyz+=source.w*vec3(position.xy,.18);
        gl_Position=projectionMatrix*p;
        uvHalo=position.xy;
        intensity=power;
      }`,fragmentShader:`
      uniform float glow;
      varying vec2 uvHalo;
      varying float intensity;
      void main(){
        float r2=dot(uvHalo,uvHalo);
        float light=(exp(-5.*r2)*.27+exp(-30.*r2)*.73)*(1.-smoothstep(.65,1.,r2));
        gl_FragColor=vec4(1.,.48,.115,light*glow*intensity);
      }`}));return r.frustumCulled=!1,r.renderOrder=3,n.add(r),r}function vp(n,e){let t=new At,i=new At;t.name="\u5BB5\u706F",t.add(i),n.add(t);let s={value:1},r=[[.475,-1.07],[.49,-1.01],[.56,-.84],[.67,-.37],[.71,.17],[.71,.67],[.695,.86],[.65,.99],[.57,1.05],[.42,1.078],[0,1.085]],o=new go(r.map(([f,d])=>new Le(f,d)),96),a=o.attributes.position;for(let f=0;f<a.count;f++){let d=o.attributes.uv.getX(f)*2*Math.PI,g=a.getY(f),v=1-.015*Math.cos(d*8)+.007*Math.sin(24*d+g*2)+.005*Math.cos(5*d-g);a.setXYZ(f,a.getX(f)*v,g,a.getZ(f)*v)}o.computeVertexNormals();let c=new ze({uniforms:{glow:s,dusk:e.dusk},side:_t,transparent:!0,vertexShader:`
      varying vec2 tex;
      varying float edge;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        tex=vec2(uv.x,position.y);
        edge=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 tex;
      varying float edge;
      uniform float glow,dusk;
      void main(){
        float a=tex.x*6.2831853,h=tex.y;
        float w=sin(a*32.+sin(h*5.+a*7.))*.012+cos(a*8.)*.024;
        float fold=abs(fract(tex.x*8.+.5)-.5);
        float aa=clamp(fwidth(tex.x)*8.,.002,.5);
        float seam=1.-smoothstep(.004,.014+aa,fold);
        float grain=fract(sin(dot(floor(tex*vec2(410.,115.)),vec2(21.31,73.01)))*4131.);
        float heat=exp(-1.45*(h+.66)*(h+.66))*(.54+.46*edge)*glow;
        vec3 c=mix(vec3(.98,.267,.066),vec3(1.,.67,.125),smoothstep(.0,.52,heat));
        c=mix(c,vec3(1.,1.,.78),smoothstep(.37,1.,heat));
        c+=vec3(.04,.055,.042)*(glow-1.+dusk);
        c*=1.+w+(grain-.5)*.04-.21*seam*.025/(.025+aa);
        c*=1.-.135*smoothstep(.982,1.04,abs(h));
        gl_FragColor=vec4(c,.89+.09*edge);
      }`});i.add(new Ue(o,c));let l=new ze({vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.61,.221,.057,1.);}"}),h=new Ue(new Es(.476,.021,8,64),l);h.rotation.x=Math.PI*.5,h.position.y=-1.068,i.add(h);for(let f=0;f<2;f++){let d=new Ue(new _n(.95,.012,.012),l);d.position.y=-1.068,d.rotation.y=f*Math.PI*.5,i.add(d)}let u=new Ue(new Xt(.137,16,12),new ze({vertexShader:l.vertexShader,fragmentShader:"void main(){gl_FragColor=vec4(1.,1.,.8,1.);}"}));return u.position.y=-.91,i.add(u),cu(i,[[0,-.34,0,5.15,.65],[0,-.95,0,1.32,.43]],s),{root:t,update(f){s.value=1+.061*Math.sin(f*2.03)+.023*Math.cos(f*4.41)+.013*Math.sin(f*8.4),u.scale.y=1.6*s.value,i.rotation.x=.041*Math.sin(.81*f),i.rotation.z=.052*Math.cos(f*.67)}}}function ec(n){let e=new At;e.name="\u98A8\u898B\u9CE5 \u2022 KAZAMIDORI",n.add(e);let t={value:0},i={value:0},s={value:0},r={value:new U(-.55,.46,-1).normalize()},o=[],a=new ze({side:_t,uniforms:{clock:t,twilight:i,glow:s,sun:r},vertexShader:`
    attribute vec4 paint;
    varying vec3 P,N,W;
    varying vec4 C;
    uniform float clock;
    void main(){
      P=position; C=paint;
      if(paint.w>5.5){
        float f=position.z-8.12;
        P.x+=f*(.37+.128*sin(f*3.56-clock*3.8)+.048*sin(f*6.-clock*4.8));
        P.y+=f*(.052*sin(f*4.1-clock*4.)-.093);
      }
      N=mat3(modelMatrix)*normal;
      W=(modelMatrix*vec4(P,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
    }`,fragmentShader:`
    varying vec3 P,N,W;
    varying vec4 C;
    uniform float twilight,glow;
    uniform vec3 sun;
    uniform float clock;
    const float pi=3.14159265;
    float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.107,.097));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    float grain(vec2 p){
      vec2 q=floor(p),f=smoothstep(0.,1.,fract(p));
      return mix(mix(hash(q),hash(q+vec2(1.,0.)),f.x),mix(hash(q+vec2(0.,1.)),hash(q+1.),f.x),f.y);
    }
    void main(){
      vec3 n=normalize(N),v=normalize(cameraPosition-W);
      if(dot(n,v)<0.)n=-n;
      vec3 l=normalize(vec3(-.55,.46,-1.));
      if(twilight>0.) l=normalize(mix(l,sun,smoothstep(0.,.25,twilight)));
      float d=dot(n,l),s=clamp(.44+d*.48+n.y*.31,.0,1.);
      float rim=pow(1.-max(0.,dot(n,v)),3.);
      vec3 base=C.rgb;
      float metal=step(.5,C.w)*(1.-step(1.5,C.w));
      vec2 q=P.zy+P.x*vec2(.21,1.);
      float m=grain(q*7.)*.4+grain(q*31.)*.26+grain(q*1.8)*.34-.5;
      if(abs(C.w-2.)<.3){
        float a=atan(P.y,P.x),z=P.z;
        float fold=abs(fract(a*10./pi+.5)-.5);
        float dr=abs(z-.48);
        float edge=dr-4.85-.22*cos(a*20.);
        float hem=step(.0,edge)*step(edge,.53)+step(.98,edge);
        float trim=1.-smoothstep(.022,.047,min(abs(edge-.72),abs(edge+.13)));
        base=mix(base,vec3(.064,.355,.39),hem);
        base=mix(base,vec3(1.,.715,.303),trim);
        base*=.935+.077*smoothstep(0.,.42,fold)+m*.095;
        base*=1.-.11*exp(-40.*fold);
        s=clamp(s+.066*cos(a*20.+pi)+.14,.03,1.);
        metal=trim;
      }else if(abs(C.w-3.)<.4){
        base*=.86+grain(q*vec2(3.,54.))*.21+grain(q*vec2(2.,9.))*.13;
      }
      vec3 warm=vec3(1.,.79,.52);
      vec3 color=base*mix(vec3(.56,.53,.64),vec3(1.15,1.105,.99),s)
        +vec3(.039,.043,.096)*(1.-s)+.053*m;
      if(P.y< -2.38) color*=.86+.14*smoothstep(0.,2.,abs(P.x));
      color+=warm*max(0.,d)*.088;
      color+=rim*(vec3(.095,.103,.155)+warm*.47*smoothstep(-.46,.42,d));
      vec3 r=reflect(-v,n);
      float spec=pow(max(0.,dot(r,l)),12.);
      color+=metal*(base*(.26*sin(r.y*7.)+.13)+warm*(spec*.8+.4*exp(-80.*r.y*r.y)));
      if(abs(C.w-4.)<.45)color=base*(1.+.045*sin(clock*2.+2.*P.z));
      color=mix(color,vec3(.86,.73,.68),metal*.115);
      color-=max(color-.72,0.)*.48;
      color=mix(color,vec3(.88,.83,.97),smoothstep(18.,102.,distance(W,cameraPosition))*.26);
      if(twilight>0.){
        float sunset=smoothstep(0.,.4,twilight);
        float rose=smoothstep(.4,.76,twilight);
        float night=smoothstep(.7,1.,twilight);
        vec3 tint=mix(vec3(1.),vec3(1.03,.83,.71),sunset);
        tint=mix(tint,vec3(.75,.55,.71),rose);
        tint=mix(tint,vec3(.38,.47,.74),night);
        vec3 edge=mix(vec3(1.,.65,.23),vec3(1.,.37,.25),rose);
        edge=mix(edge,vec3(.52,.58,1.),night);
        color*=tint;
        color+=vec3(.021,.018,.072)*rose*(1.-s);
        color+=sunset*edge*(.27*max(d,0.)*(1.-.72*night)
              +rim*(.10+.43*smoothstep(-.46,.35,d))+.21*metal*spec);
        vec3 ember=vec3(1.,.455,.106)*glow;
        float pool=exp(-.4*(P.y+3.65)*(P.y+3.65)-.15*P.x*P.x-.07*P.z*P.z);
        color+=ember*(.24*pool+.43*exp(-2.9*distance(P,vec3(0.,0.,8.45))));
        if(abs(C.w-4.)<.45){
          float light=.5+.5*sin(clock*1.7+P.z*2.);
          color=mix(color,vec3(1.,.87,.44)+vec3(.0,.07,.21)*light,glow);
        }
      }
      gl_FragColor=vec4(color,1.);
    }`}),c=U,l=Math.PI,h=l*2,u=16770227,f=1274490,d=1784133,g=15313489,v=9916978,m=5716020,p=9589047,x=16760929,_=11809320,y=[],S=[],M=[],A=[];function C(q,re,oe=0){let{position:B,normal:k}=q.attributes,N=y.length/3,J=(re>>16)/255,ee=(re>>8&255)/255,W=(re&255)/255;for(let j=0;j<B.count;j++)y.push(B.getX(j),B.getY(j),B.getZ(j)),S.push(k.getX(j),k.getY(j),k.getZ(j)),M.push(J,ee,W,oe);if(q.index)for(let j of q.index.array)A.push(N+j);else for(let j=0;j<B.count;j++)A.push(N+j);q.dispose()}function w(){let q=new St;q.setAttribute("position",new $e(y,3)),q.setAttribute("normal",new $e(S,3)),q.setAttribute("paint",new $e(M,4)),q.setIndex(A),y=[],S=[],M=[],A=[];let re=new Ue(q,a);return e.add(re),re}let b=(q,re,oe,B,k,N,J,ee=0)=>C(new Xt(1,20,14).scale(B,k,N).translate(q,re,oe),J,ee);function P(q,re,oe,B=g,k=1,N=oe){let J=new c(...q),ee=new c(...re),W=J.clone().lerp(ee,.5),j=new Kn(N,oe,J.distanceTo(ee),oe>.07?18:7);j.applyQuaternion(new Fn().setFromUnitVectors(new c(0,1,0),ee.sub(J).normalize())),C(j.translate(W.x,W.y,W.z),B,k)}function D(q,re,oe=g,B=1,k=!1){let N=new An(q.map(J=>new c(...J)),k);C(new kn(N,Math.max(8,q.length*3),re,6,k),oe,B)}function F(q,re,oe,B,k=0){let N=new it(1,1,q,re),J=N.attributes.position;for(let ee=0,W=0;ee<=re;ee++)for(let j=0;j<=q;j++,W++)J.setXYZ(W,...oe(j/q,ee/re));N.computeVertexNormals(),C(N,B,k)}function V(q,re,oe,B,k,N=g){C(new Es(B,k,7,Math.max(24,Math.floor(49*B))).translate(q,re,oe),N,1)}let G=q=>2.62*Math.sqrt(Math.max(0,1-(q/8)**2))*(1-.142*q/8);function H(q,re,oe=0){let B=G(q)*(.993-.007*Math.cos(20*re))+oe;return[B*Math.cos(re),B*Math.sin(re),q]}F(220,130,(q,re)=>H(-8*Math.cos(re*l),q*h),u,2);for(let q of[-6.75,-5.28,-3.97,-1.72,1.72,3.97,5.28,6.75]){let re=G(q);V(0,0,q,re-.002,.046,v),V(0,0,q,re+.028,.025),Math.abs(q)>3&&V(0,0,q-.128,G(q-.128),.016);for(let oe=0;oe<20;oe++){let B=h*oe/20;b(...H(q,B,.046),.047,.047,.056,g,1)}}for(let q=0;q<20;q++){let re=h*q/20;D(Array.from({length:34},(oe,B)=>H(7.74*Math.sin(l*(B/33-.5)),re,.012)),.013,11893570,1)}for(let q of[-1,1]){let re=function(oe,B,k=.018){let N=B*Math.cos(oe),J=Math.asin(B*Math.sin(oe)/G(N)),[ee,W]=H(N,J,k);return[ee*q,W,N]};F(90,8,(oe,B)=>re(oe*h,B*.877),f);for(let oe of[.69,.864,.963])D(Array.from({length:44},(B,k)=>re(h*k/44,oe,.033)),.024,g,1,!0);for(let oe=0;oe<8;oe++){let B=oe*l/4;F(6,8,(k,N)=>re(B+(k-.5)*.76*(1-N),.1+N*(oe%2?.47:.974),.064),g,1)}b(q*2.645,0,0,.11,.17,.17,g,1)}for(let q of[l/2,.143,l-.143,l*1.5]){let oe=function(B,k){let N=.49+(re-.49)*k,J=4.33+3.2*k**1.48,ee=J+(8.53-.34*k+.17*Math.sin(l*k)-J)*B,W=.103*Math.sin(l*B)*Math.sin(k*l);return[N*Math.cos(q)+W*Math.sin(q),N*Math.sin(q)-W*Math.cos(q),ee]},re=q===l/2?3.37:q>l?2.48:4.37;for(let[B,k,N]of[[0,.75,f],[.75,.773,g],[.773,.81,f],[.81,.885,u],[.885,.94,f],[.94,1,d]])F(16,Math.ceil(32*(k-B)),(J,ee)=>oe(J,B+(k-B)*ee),N);for(let B of[0,1])D(Array.from({length:18},(k,N)=>oe(B,N/17)),.055,g,1),P(oe(0,B),oe(1,B),.047,g);for(let B=1;B<7;B++)D(Array.from({length:8},(k,N)=>oe(N/7,B*.12)),.018,13469756)}b(0,0,7.64,.833,.833,.742,f),V(0,0,7.83,.79,.063),V(0,0,8.226,.53,.074),b(0,0,8.29,.377,.377,.207,g,1),b(0,0,8.433,.244,.244,.109,x,4),o.push([0,0,8.433,2.05,.73]),b(0,0,-7.89,.57,.57,.37,g,1),P([0,3.25,8.12],[0,4.03,8.12],.026),b(0,4.03,8.12,.059,.059,.059,g,1);for(let[q,re,oe]of[[0,.13,g],[.13,.88,_],[.88,1,g]])F(38,7,(B,k)=>{let N=q+k*(re-q);return[0,3.97-.475*N,8.12+B*(2.53-.9*Math.min(1-N,N))]},oe,6);function te(q,re){let oe=.21+.79*Math.sqrt(1-(1-re)**2),B=4.62*Math.cos(q)*oe-.16;return[1.013*Math.sin(q)*oe,-5.69+1.22*re+.46*Math.pow(B/4.6,4),B]}F(90,16,(q,re)=>te(q*h,re),p,3);for(let q of[0,1])F(80,2,(re,oe)=>{let[B,k,N]=te(re*h,q);return[B*oe,k,N]},8340262,3);for(let q of[0,.28,.48,.68,.84,1])D(Array.from({length:38},(re,oe)=>te(oe*h/38,q)),q===1?.067:.023,q===1||q===.48?g:5187616,1,!0);let K=(q,re)=>{let[oe,B,k]=te(q,1);return[oe,B+re,k]};for(let q=0;q<44;q++)P(K(h*q/44,0),K(h*q/44,.31),.02);D(Array.from({length:48},(q,re)=>K(re*h/48,.31)),.027,g,1,!0);for(let q of[-1,1]){for(let re=-4;re<=4;re++){let oe=re*.63,B=q*.934*Math.sqrt(1-((oe+.16)/4.22)**2);b(B,-4.882,oe,.061,.13,.13,g,1),b(B+q*.038,-4.882,oe,.047,.089,.09,x,4),o.push([B+q*.038,-4.882,oe,.7,.35])}for(let re of[-5.28,-3.97,-1.72,1.72,3.97,5.28]){let oe=H(re,-.31,.052);oe[0]*=q;let B=[q*(1-.26*(re/5.28)**2),-4.41,re*.58];P(oe,B,.022,m,0),P(oe,[q*.96,-4.4,re*.29],.014,m,0),b(...oe,.069,.069,.069,g,1)}}let se=(q,re)=>[Math.sin(q)*.86,-4.43+re,Math.cos(q)*2.97-.16];F(64,2,(q,re)=>se(q*h,re*.89),6632742,3);for(let q=0;q<28;q++)o.push([...se(h*(q+.5)/28,.45),1.06,.235]),F(6,4,(re,oe)=>{let[B,k,N]=se(h*(q+.086+.826*re)/28,.18+oe*(.46+.1*Math.sin(l*re)));return[B*1.016,k,N*1.018]},x,4),P(se(q*h/28,0),se(q*h/28,.85),.032);b(0,-3.59,-.16,1.026,.264,3.36,f),D(Array.from({length:48},(q,re)=>[1.013*Math.sin(re*h/48),-3.61,3.33*Math.cos(re*h/48)-.16]),.037,g,1,!0);for(let q of[-1,1]){let re=2.68*q;for(let oe of[.22,1.57])P([q*.81,-4.41,oe],[re,-3.02,.81],.09,v),P([q*2,-1.44,oe],[re,-3.02,.81],.054,g);b(re,-3.02,.79,.383,.383,1.06,f);for(let oe=-2;oe<=2;oe++)V(re,-3.02,.79+oe*.298,.38*Math.sqrt(1-(oe*.298/1.06)**2),.045);P([re,-3.02,1.49],[re,-3.02,2.18],.117,v),D([[q*.82,-4.36,-.47],[q*1.68,-4.12,-.31],[q*2.24,-3.17,.12],[re,-3.07,.5]],.069,v),P([q*.54,-4.35,3.56],[q*.54,-3.06,3.56],.06),b(q*.54,-3.15,3.56,.155,.231,.155,x,4),o.push([q*.54,-3.15,3.56,1.6,.59]),V(q*.54,-3.15,3.56,.184,.02);for(let oe of[-2.947,-3.353])b(q*.54,oe,3.56,.17,.067,.17,g,1)}w();let he=[];for(let q of[-1,1]){b(0,0,0,.198,.198,.281,g,1);for(let oe=0;oe<3;oe++){let k=function(N,J){let ee=.172*Math.sin(J*l)**.54,W=(2*N-1)*ee+.2*J*J,j=.12+1.17*J;return[Math.cos(B)*W+Math.sin(B)*j,-Math.sin(B)*W+Math.cos(B)*j,q*(N-.5)*ee]},B=h*oe/3;D(Array.from({length:16},(N,J)=>k(0,J/15)),.017,g,1);for(let[N,J,ee]of[[0,.838,7685413],[.838,.914,u],[.914,1,7685413]])F(5,Math.ceil(24*(J-N)),(W,j)=>k(W,N+j*(J-N)),ee,3)}let re=w();re.position.set(2.68*q,-3.02,2.134),he.push(re)}let Ee=cu(e,o,s);return{root:e,update(q,re=0,oe=null){t.value=q,i.value=re,s.value=je.smoothstep(re,.38,.86),Ee.visible=s.value>0,oe&&r.value.copy(oe),he[0].rotation.z=q*3.43,he[1].rotation.z=.57-q*3.43}}}var Ro=Math.PI,Fs=2*Ro,tc=U,Qn=7289640,Ao=10507830,Co=3743520,wi=2503241,ci=13996354,Jy=new ze({side:_t,vertexShader:`
    varying vec3 N,P,V; varying vec4 tint; attribute vec4 coat;
    void main(){
      vec4 p=modelMatrix*vec4(position,1.);
      V=cameraPosition-p.xyz; P=position; N=mat3(modelMatrix)*normal; tint=coat;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,fragmentShader:`
    varying vec3 N,P,V; varying vec4 tint;
    float hash(vec2 p){vec3 x=fract(p.xyx*vec3(.1281,.1743,.1435));x+=dot(x,x.yzx+19.19);return fract((x.x+x.y)*x.z);}
    float noise(vec2 p){vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(q),hash(q+vec2(1,0)),f.x),mix(hash(q+vec2(0,1)),hash(q+1.),f.x),f.y);}
    void main(){
      vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
      vec3 sun=normalize(vec3(-.77,.43,-.52));
      float u=dot(n,sun),h=clamp(.58+u*.7,0.,1.);
      float direct=smoothstep(.01,.4,u),sky=.5+.5*n.y;
      vec3 c=tint.rgb*(vec3(.44,.462,.61)+vec3(.36,.31,.245)*h+.19*sky);
      c+=vec3(.315,.225,.105)*direct*(tint.rgb+.09);
      float mat=floor(tint.a+.5);
      vec2 q=vec2(P.x-P.z*.73,P.y+.11*P.z);
      float patina=.58*noise(q*2.)+.28*noise(q*7.)+.14*noise(q*42.)-.5;
      if(mat==1.){
        float angle=atan(P.x,P.z);
        vec2 b=vec2(angle*27.,P.y*4.);
        b.x+=mod(floor(b.y),2.)*.5;
        float brick=hash(floor(b));
        float wear=noise(q*1.7)+.24*noise(q*7.)-.55;
        float mortar=smoothstep(.04,.09,min(fract(b.x),fract(b.y)));
        c+=patina*.12;
        c-=vec3(.21,.27,.24)*smoothstep(.15,.45,wear)*mortar*(.42+.68*brick);
        float edge=min(abs(P.y-5.15),abs(P.y-10.96));
        c*=1.-.34*exp(-edge*2.4)-.2*exp(-P.y*1.8);
      } else if(mat==2.){
        c+=vec3(.31,.235,.15)*pow(max(0.,dot(n,normalize(sun+normalize(V)))),12.);
      } else if(mat==3.){
        c=tint.rgb*(.92+.09*sky);
      } else if(mat==4.){
        c=mix(c,tint.rgb*vec3(1.1,.98,.93),.65)+.1*patina;
      } else {
        c+=.102*patina+.069*(noise(q*vec2(3.,58.))-.5);
      }
      c+=vec3(.047,.052,.098);
      gl_FragColor=vec4(mix(c,vec3(.866,.799,.937),.48*smoothstep(49.,295.,length(V))),1.);
    }`});function xp(n,e){let t=new At;n.add(t),t.position.set(28,e(28,-38),-38),t.scale.setScalar(1.22),t.rotation.y=Math.atan(-.43);let i=[],s=0,r=0;function o(m,p,x=0){m.index&&(m=m.toNonIndexed()),s&&m.rotateY(s),r&&m.rotateZ(r),m.deleteAttribute("uv");let _=new Float32Array(4*m.attributes.position.count);for(let y=0;y<_.length;y+=4)_[y]=(p>>16&255)/255,_[y+1]=(p>>8&255)/255,_[y+2]=(p&255)/255,_[y+3]=x;m.setAttribute("coat",new Mt(_,4)),i.push(m)}function a(m,p){let x=new Ue(os(i),Jy);return x.name=p,m.add(x),i=[],s=r=0,x}let c=(m,p,x,_,y,S,M,A=0)=>o(new _n(_,y,S).translate(m,p,x),M,A),l=(m,p,x,_,y=p,S=0)=>o(new Kn(y,p,x,72).translate(0,m,0),_,S),h=(m,p,x,_,y)=>o(new Xt(_,12,8).translate(m,p,x),y,2);function u(m,p,x,_,y=x,S=8){let M=new tc(...p),A=new tc(...m),C=M.clone().sub(A),w=new Kn(y,x,C.length(),S);w.applyQuaternion(new Fn().setFromUnitVectors(new tc(0,1,0),C.normalize())),o(w.translate(...M.lerp(A,.5).toArray()),_,_===ci?2:0)}l(5.55,3.85,11.1,16445656,2.43,1),l(.05,4.36,.56,8483194,4.25),l(.42,3.99,.28,10852499),l(1.02,3.83,1.05,10457735,3.73),l(1.58,3.77,.13,13416612),l(10.88,2.63,.28,Co),l(11.62,2.55,1.35,Qn);for(let m=0;m<42;m++)s=m*Fs/42,c(0,11.63,2.535,.364,1.22,.067,m%3===0?Ao:9456688);s=0,l(12.23,3.04,.23,Co,3.16),l(12.35,3.18,.13,ci,3.2,2);let f=m=>3.29*(1-m)**1.43+.11;for(let m=0;m<17;m++){let p=f(m/17),x=12.39+m*.211,_=Math.round(24+p*10);l(x+.1,p-.014,.225,2106677,f((m+1)/17));for(let y=0;y<_;y++){let S=[2834524,3690090,3164257,2703452,4020084][(m*3+y*7+m*y%9)%5];o(new Kn(f((m+1)/17),p+.05,.21,3,1,!0,(y+.5*(m%2))*Fs/_,Fs/_*.998).translate(0,x+.119,0),S)}}l(16.27,.14,.94,ci,.04,2),h(0,16.1,0,.23,ci),l(5.1,4.39,.19,Co),l(5.212,4.44,.1,Ao);for(let m=0;m<32;m++){s=m*Fs/32;let p=4.29;c(0,5.73,p,.103,1.13,.105,Qn);for(let x of[5.59,5.87,6.23])c(.415,x,p-.042,.868,x>6?.104:.057,.091,Ao);m%2===0&&(u([0,3.78,3.3],[0,5.05,4.27],.116,Qn,.107,4),c(0,5,3.82,.18,.18,1.45,Qn),c(0,6.32,p,.127,.102,.127,ci))}function d(m,p,x,_,y=!1){let S=y?4531491:5386276;if(c(0,m+_/2,p,x+.22,_+.16,.22,S),c(0,m+_/2,p+.123,x,_,.06,y?Ao:16759144,y?0:3),y){for(let M=-3;M<=3;M++)c(M*x/7,m+_/2,p+.17,.022,_,.02,Qn);for(let M of[.18,.82])c(0,m+_*M,p+.191,x,.108,.041,wi);h(.28,m+.96,p+.252,.076,ci)}else{c(0,m+_/2,p+.17,.076,_,.063,S),c(0,m+_*.58,p+.17,x,.082,.063,S);for(let M of[-1,1]){let A=(x*.73+.12)*M;c(A,m+_*.5,p-.037,.39*x,_+.07,.1,4092014);for(let C of[.19,.81])c(A,m+_*C,p+.02,.4*x,.071,.074,2506564)}}c(0,m-.052,p+.09,x+.39,.126,.4,y?10851464:Qn),c(0,m+_+.115,p+.014,x+.39,.126,.4,Qn);for(let M of[-1,1])u([M*(x+.34)/2,m+_+.173,p+.15],[0,m+_+.43,p+.15],.068,Qn,.068,4)}for(let m=0;m<8;m++)s=m*Fs/8,m%4===0?d(.36,3.78,1.32,2.68,!0):d(2.1,3.56,.73,1.15),m%4===0?d(5.29,3.11,1.09,2.17,!0):d(7.28,2.92,.72,1.28),m%2===0&&d(9.23,2.67,.55,.72);s=0,u([0,12,2.34],[0,12,5.32],.216,wi,.26,20),a(t,"\u6D77\u98CE\u78E8\u574A");for(let m=0;m<4;m++){r=m*Ro/2,u([0,.26,0],[0,10.05,0],.25,Qn,.114,4);for(let p of[1,1.34,2.47,9.84])c(0,p,0,.32,.135,.32,ci,2);u([-.59,1.58,0],[-.59,9.92,0],.066,Qn),u([1.06,2.05,0],[1.68,9.92,0],.065,Qn);for(let p=0;p<=16;p++){let x=1.89+p*.5;c(.217+p*.021,x,0,1.79+p*.04,.078,.097,Ao)}for(let p=0;p<14;p++){let x=new it(1,1,6,4),_=x.attributes.position;for(let y=0;y<_.count;y++){let S=_.getX(y)+.5,M=_.getY(y)+.5,A=9.89-(p+1-M)*.5;_.setXYZ(y,.031+S*(1.06+(A-2)*.079),A,.08+.155*Math.sin(Ro*S)+.038*Math.sin(Ro*M))}x.computeVertexNormals(),o(x,p===1||p===12?15309668:16772559,4)}u([-.59,1.58,0],[0,.92,0],.038,wi),u([1.08,2.05,0],[0,1.03,0],.045,Qn)}r=0,u([0,0,-.24],[0,0,.32],.6,Co,.57,12),u([0,0,.31],[0,0,.41],.565,ci,.51,16),h(0,0,.45,.32,wi),h(0,0,.69,.157,ci);for(let m=0;m<8;m++)h(.414*Math.sin(m*Fs/8),.414*Math.cos(m*Fs/8),.409,.052,Co);let g=a(t,"\u4E9A\u9EBB\u5E06");g.position.set(0,12,5.29),g.rotation.x=-.059;for(let m=0;m<4;m++)c(0,.72+.026*Math.abs(1.5-m),-.266+.164*m,2.51,.079,.148,m%2?9851703:12020029),c(0,.94+.145*m,-.31-.029*m,2.51,.128,.074,m%2?12020029:11033656);for(let m of[-1,1]){let p=m*.997;for(let[_,y]of[[.93,-.265],[1.38,-.359]])h(p,_,y,.022,ci);for(let _ of[-1,1])u([p,.23,.306*_],[p,.683,.183*_],.048,wi,.064),c(p,.225,.303*_,.13,.074,.175,wi);u([p,.633,-.316],[p,1.443,-.475],.044,wi);for(let _=0;_<4;_++)h(p,.94+.145*_,-.414-.029*_,.024,ci);u([p,.67,-.348],[p,.67,.268],.056,wi);let x=new An([[.1,.94],[.158,.91],[.191,.962],[.112,1.014],[-.231,1.05],[-.323,1.124]].map(([_,y])=>new tc(p,y,_)));o(new kn(x,24,.032,9),wi),u([p,.742,.17],[p,.919,.17],.026,wi)}for(let m=0;m<5;m++)c((m-2)*.614,.045,0,.605,.332,1.38,m%2?5719889:5326671);let v=a(n,"\u7B49\u98CE\u7684\u957F\u6905");return v.position.set(-10,e(-10,0),0),v.rotation.y=Ro+.18,m=>{g.rotation.z=.54-.183*m-.036*Math.sin(m*.63)}}var mn=U,as=Math.PI*2,{sin:ks,cos:Ir,sqrt:yp}=Math;function Qy(n){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d");for(let s=0;s<16;s++){t.save(),t.translate(s%4*256+128,Math.floor(s/4)*256+128);let r=12+s%4*3;for(let o=r;o>=0;o--){let a=o*2.4+n()*.55,c=yp(o/r)*(78+n()*11);t.save(),t.translate(c*Ir(a),c*ks(a)),t.rotate(as*n());let l=.7+n()*.58;t.scale(l,l*(.47+.53*n()));let h=t.createRadialGradient(0,0,1,1,-1,29),u=110+n()*48;h.addColorStop(0,"#b7516b"),h.addColorStop(.3,"rgb(226,"+u+",178)"),h.addColorStop(.75,"#ffedf4"),h.addColorStop(1,"#ffffff");for(let f=0;f<5;f++)t.rotate(as/5),t.fillStyle=h,t.beginPath(),t.moveTo(0,-2),t.bezierCurveTo(-23,-15,-11,-34,-5,-29),t.lineTo(0,-25),t.bezierCurveTo(13,-40,17,-11,0,-2),t.fill(),t.fillStyle="#ffe192",t.beginPath(),t.arc(0,-7,1.22,0,as),t.fill();t.restore()}t.restore()}let i=new oi(e);return i.anisotropy=2,i}function _p(n,e){let t=193356;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let s=new At;s.position.set(-17,e(-17,-6),-6),s.scale.x=.88,s.name="\u685C \u2022 \u4E00\u671F",n.add(s);let r={value:0},o=[],a=[];function c(C,w,b){let P=new An(C);P.arcLengthDivisions=C.length*5;let D=C.length*(w>.25?4:2),F=w>.2?14:6,V=new kn(P,D,w,F,!1),G=V.attributes.position,H=new mn,te=new mn;for(let K=0;K<=D;K++){P.getPointAt(K/D,te);for(let se=0;se<=F;se++){let he=K*(F+1)+se,Ee=as*se/F,q=1+(b/w-1)*K/D;q*=1+.079*ks(4*Ee+.084*K)+.054*Ir(3*Ee-K*.072),w>.8&&(q*=1+.34*Math.exp(-K*.29)),H.fromBufferAttribute(G,he).lerp(te,1-q),G.setXYZ(he,H.x,H.y,H.z)}}return o.push(V),P}let l=c([[0,-.9,0],[.13,.33,0],[-.17,1.3,0],[-.94,2.68,.3],[-1.06,3.4,.36],[-.79,4.11,.45],[-.88,5.24,.2],[-1.53,6.7,-.18],[-1.26,8.4,-.4],[-.47,9.7,-.3]].map(C=>new mn(...C)),.94,.24);for(let C=0;C<10;C++){let w=C*as/10,b=2.25+i(),P=Ir(w)*b,D=ks(w)*b,F=e(P-17,D-6)-s.position.y;c([l.getPointAt(.17),new mn(P*.36,.32,D*.26),new mn(P*.6,F*.6+.11,D*.67),new mn(P,F-.61,D)],.42,.055)}function h(C,w,b){let P=w.clone().sub(C),D=new mn(P.z,0,-P.x).normalize(),F=[C];for(let V=1;V<5;V++){let G=V/5,H=C.clone().lerp(w,G).addScaledVector(D,(i()-.5)*b*1.78);H.y+=b*(1.42*ks(G*as)-.23+i()*.72),F.push(H)}return c([...F,w],b,.018)}function u(C,w){let b=C.getPointAt(1);a.push([b,w]);for(let P=0;P<6;P++){let D=P*2.4+i()*.6,F=w*(.7+i()*.7),V=b.clone().add(new mn(F*Ir(D),(.8-i()*1.53)*w,F*ks(D)));V.y=Math.max(V.y,4.08);let G=h(C.getPointAt(.37+i()*.57),V,w*.083);if(a.push([V,w*(.51+.31*i())]),P%2===0){let H=G.getPointAt(.61),te=H.clone().add(new mn(.78*ks(D),-.64-i()*.63,-.72*Ir(D)));h(H,te,.033),a.push([te,w*(.25+.25*i())])}}}let f=[[.26,8.68,5.71,4.76,.41,1.53],[.39,5.48,6.64,6.44,.29,1.73],[.34,-8.63,6.05,2.46,.46,1.65],[.36,-6.72,6.92,-4.71,.41,1.58],[.36,5.97,7.72,-5.19,.38,1.93],[.42,7.68,7.45,.14,.39,1.84],[.45,-3.91,7.43,5.28,.32,1.82],[.48,-.7,8.63,5.76,.28,1.79],[.51,-.7,7.64,-6.68,.39,1.83],[.53,-7.91,8.91,.25,.31,1.87],[.65,-4.51,10.66,1.23,.33,1.94],[.66,4.84,9.58,2.47,.35,2.12],[.7,.62,10.28,-4.02,.26,1.92],[.75,-4.05,9.37,-3.61,.32,2.03],[.87,2.83,11.79,-.37,.21,1.66],[.91,-.05,12.34,1.29,.23,1.64]];for(let[C,w,b,P,D,F]of f){let V=h(l.getPointAt(C),new mn(w,b,P),D);u(V,F);let G=V.getPointAt(.56),H=G.clone().add(new mn(P*.23,1.6+i()*1.82,-w*.24));u(h(G,H,D*.42),F*.68)}let d=`
  vec3 veil(vec3 c,float d){
    return mix(c,vec3(.836,.814,.95),1.-exp(-max(0.,d-17.)*.0031));
  }`;s.add(new Ue(os(o),new ze({vertexShader:`
    varying vec3 p,n;varying float d;
    void main(){
      p=position;n=normal;vec4 v=modelViewMatrix*vec4(p,1.);
      d=length(v.xyz);gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    varying vec3 p,n;varying float d;
    ${d}
    float rand(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+19.19);return fract((a.x+a.y)*a.z);}
    float noise(vec2 p){
      vec2 i=floor(p),u=smoothstep(0.,1.,fract(p));
      return mix(mix(rand(i),rand(i+vec2(1,0)),u.x),mix(rand(i+vec2(0,1)),rand(i+1.),u.x),u.y);
    }
    void main(){
      vec3 N=normalize(n);
      vec2 q=vec2(p.x+.67*p.z-.17*p.y,p.y+.28*p.z);
      float split=noise(q*vec2(41.,5.)+noise(q*vec2(8.,3.)));
      float rough=.52*noise(q*4.)+.28*noise(q*15.)+.2*split;
      float lit=smoothstep(-.12,.81,dot(N,normalize(vec3(-.55,.46,-1.)))+rough*.38);
      vec3 c=mix(vec3(.238,.18,.232),vec3(.57,.371,.271),lit);
      c+=(rough-.5)*.215+(split-.5)*.12;
      c+=vec3(.26,.14,.069)*smoothstep(.37,.79,noise(q*2.+1.8*noise(q*.78))+rough*.26)*max(.0,N.y*.6+.4);
      c+=.14*pow(max(0.,1.-abs(N.z)),5.)*vec3(1.,.67,.55);
      c*=.75+.25*smoothstep(0.,.9,p.y);
      gl_FragColor=vec4(veil(c,d),1.);
    }`})));let g=new mn(-.55,.46,-1).normalize(),v=new mn(-g.z,0,g.x).normalize(),m=g.clone().cross(v),p=[],x=[],_=new Float32Array(256*256);a.sort((C,w)=>w[0].dot(g)-C[0].dot(g));for(let[C,w]of a){let b=128+C.dot(v)*8,P=187+C.dot(m)*8;for(let F=0;F<228*w*w;F++){let V=i()*as,G=i()*2-1,H=yp(1-G*G),te=Math.cbrt(i()),K=new mn(Ir(V)*H,G,ks(V)*H),se=C.clone().addScaledVector(K,te*w);se.y-=.36*G*te*w+.18*te;let he=Math.floor(128+se.dot(v)*8),Ee=Math.floor(187+se.dot(m)*8),q=_[he+256*Ee]||0,re=.47+.25*G+.31*K.dot(g)+.19*te+.021*(se.y-8)-.28*Math.min(1,q)+.16*(i()-.5);p.push(se.x,se.y,se.z,.107+.142*i()),x.push(re,i(),i(),i()*as)}let D=w*9;for(let F=Math.max(0,Math.floor(P-D));F<256&&F<P+D;F++)for(let V=Math.floor(b-D);V<b+D;V++)_[V+F*256]+=Math.max(0,1-((V-b)**2+(F-P)**2)/(D*D))}let y=new fn().copy(new it(2,2));y.setAttribute("sprig",new Ut(new Float32Array(p),4)),y.setAttribute("tone",new Ut(new Float32Array(x),4)),y.instanceCount=p.length/4,y.boundingSphere=new jt(new mn(0,8,0),16),s.add(new Ue(y,new ze({uniforms:{t:r,atlas:{value:Qy(i)}},alphaToCoverage:!0,vertexShader:`
    uniform float t;attribute vec4 sprig,tone;varying vec2 q;varying vec3 c;
    ${d}
    void main(){
      vec3 p=sprig.xyz;
      float breeze=sin(.87*p.x+.48*p.z-t*1.28)+.6*sin(.41*p.x-.67*p.z-t*.89);
      float b=sin(t*3.3+tone.w);
      p+=vec3(.095*breeze+.023*b,.055*breeze-.013*b,.04*breeze);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      float a=tone.w+.14*breeze+.065*b;
      vec2 f=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;
      mv.xyz+=sprig.w*vec3(f.x,f.y*(.78+.23*tone.y),f.x*(tone.z-.5));
      q=(floor(tone.yz*4.)+uv*.98+.01)*.25;
      vec3 bloom=mix(vec3(.684,.315,.551),vec3(.996,.602,.758),smoothstep(-.23,.48,tone.x));
      bloom=mix(bloom,vec3(1.115,.968,.887),smoothstep(.41,1.12,tone.x));
      c=veil(bloom+.065*(tone.y-.5)+.021*breeze,length(mv.xyz));
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying vec2 q;varying vec3 c;uniform sampler2D atlas;
    void main(){
      vec4 tex=texture2D(atlas,q,-.36);
      if(tex.a<.18)discard;
      gl_FragColor=vec4(c*(.67+.33*tex.rgb),smoothstep(.18,.48,tex.a));
    }`})));let S=new fn().copy(new it(2,2,3,3)),M=[],A=[];for(let C=0;C<1850;C++)M.push(i(),i(),i(),i()),a[Math.floor(i()*a.length)][0].toArray(A,C*3);return S.setAttribute("seed",new Ut(new Float32Array(M),4)),S.setAttribute("start",new Ut(new Float32Array(A),3)),S.instanceCount=M.length/4,S.boundingSphere=new jt(new mn(22,6,9),50),s.add(new Ue(S,new ze({uniforms:{t:r},side:_t,vertexShader:`
    uniform float t;attribute vec4 seed;attribute vec3 start;
    varying vec2 q;varying vec3 c;
    void main(){
      float age=fract(seed.x+t*(.043+.022*seed.z));
      float phase=seed.w*31.+age*54.+seed.z*17.;
      vec3 p=start+age*vec3(38.+18.*seed.z,-8.-8.*seed.w,-13.+53.*seed.y);
      p+=vec3(1.65*sin(phase*.33),1.56*sin(phase*.24)+.47*sin(phase*.62),1.4*cos(.24*phase));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      q=position.xy;
      float r=(.024+.042*seed.w)*smoothstep(.0,.073,age)*(1.-smoothstep(.79,1.,age))*smoothstep(.37,2.,-mv.z);
      float a=sin(1.8*phase),b=cos(1.8*phase);
      vec3 petal=vec3(.68*q.x,q.y,.33*q.x*q.x+.24*q.y*q.y);
      petal.xz=mat2(a,b,-b,a)*petal.xz;
      petal.xy=mat2(sin(phase),cos(phase),-cos(phase),sin(phase))*petal.xy;
      mv.xyz+=petal*r;
      c=mix(vec3(.973,.442,.628),vec3(1.12,.974,.898),.42+.43*a+.27*q.y);
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`varying vec2 q;varying vec3 c;
    void main(){
      if(dot(q,q)-.28*q.y*q.x*q.x>1.||q.y>.63+abs(q.x))discard;
      gl_FragColor=vec4(c,1.);
    }`}))),C=>{r.value=C}}var Pr=new Float32Array(256*256),hu=91631;for(let n=0;n<Pr.length;n++)hu=Math.imul(hu,1664525)+1013904223|0,Pr[n]=hu/2147483648;function nc(n,e,t){let i=Math.min(1,Math.max(0,(n-e)/(t-e)));return i*i*(3-2*i)}function gn(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=t&255,a=t+1&255,c=(i&255)*256,l=(i+1&255)*256;return((1-s)*Pr[c+o]+s*Pr[c+a])*(1-r)+((1-s)*Pr[l+o]+s*Pr[l+a])*r}function Bi(n,e,t,i){return Math.exp(-n*n/(t*t)-e*e/(i*i))}function hi(n,e){let t=Math.sqrt(n*n+e*e),i=n+.64*e,s=e-.64*n,r=gn(i*.006+45,s*.009+8),o=gn(n*.015+88.63,e*.023+31.74),a=gn(i*.024+103.5,s*.048+11),c=6.7+9.7*r+5.8*o+1.76*a+.32*gn(n*.095,e*.093);if(t<176){c-=6.2*Bi(n+17,e+70,45,44),c+=6.5*Bi(n+88,e+22,33,53),c+=4.4*Bi(n-70,e-50,44,26),c+=5.4*Bi(n+51,e-80,41,32),c-=2.3*Bi(n-2,e-35,20,44),c-=5.4*Bi(n+12,e-14,40,27),c-=7.9*Bi(n+11,e+32,37,36);let l=Bi(n+14,e+3,24,17);c+=(12.2-c)*l,c+=(12-c)*(1-nc((n+10)**2+e*e,5,78));let h=Bi(n-28+.19*(e+38),e+38,37,40);c+=(21-c)*h*h,c+=(21-c)*(1-nc((n-28)**2+(e+38)**2,27,140))}if(t>130){let l=nc(t,130,580);c+=l*(13+17*gn(n*.0067+41,e*.005-5)+9*gn(i*.011,s*.018)),c+=nc(t,370,1140)*(32+32*gn(i*.003-11,s*.004-7))}return c}var ic=`
float fieldHash(vec2 p){
  vec3 r=fract(p.xyx*vec3(.1031,.1099,.1279));
  r+=dot(r,r.yzx+19.19);
  return fract((r.x+r.z)*r.y);
}
float fieldNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(fieldHash(i),fieldHash(i+vec2(1,0)),f.x),
             mix(fieldHash(i+vec2(0,1)),fieldHash(i+1.),f.x),f.y);
}
vec3 meadow(vec2 p,float secField){
  vec2 u=mat2(.958,.284,-.284,.958)*p;
  float broad=fieldNoise(u*vec2(.028,.042)+37.);
  float curl=fieldNoise(u*.087);
  vec2 bent=u+vec2(7.*curl,12.*broad+3.*curl);
  float bed=fieldNoise(bent*vec2(.058,.112));
  float wave=fieldNoise(u*vec2(.31,.46)+curl);
  float f=.47*broad+.32*bed+.21*wave;
  vec3 lavender=vec3(.572,.479,.892);
  vec3 lilac=vec3(.81,.653,.968);
  vec3 rose=vec3(1.,.53,.759);
  vec3 blush=vec3(1.03,.771,.83);
  vec3 flowers=mix(lavender,lilac,smoothstep(.25,.443,f));
  flowers=mix(flowers,rose,smoothstep(.421,.522,f));
  flowers=mix(flowers,blush,smoothstep(.531,.663,f));
  flowers=mix(flowers,vec3(1.04,.987,.921),smoothstep(.63,.776,f+.043*curl));
  return flowers;
}
vec3 shadeField(vec2 p,float secField,vec3 airPos){
  vec2 plane=p-airPos.xz-vec2(4.6,8.4);
  plane=vec2(plane.x*.166,plane.y*.102);
  float air=1.-smoothstep(.22,1.34,dot(plane,plane));
  vec2 tower=p-vec2(28.,-38.);
  float base=1.-smoothstep(3.6,7.,length(tower));
  float wall=(1.-smoothstep(1.6,6.5,abs(tower.x-.49*tower.y)))*
      smoothstep(-3.,2.,tower.y)*(1.-smoothstep(10.,26.,tower.y));
  vec2 tree=p-vec2(-17.,-6.);
  float canopy=(1.-smoothstep(4.,12.,length(tree-vec2(3.,7.))))*(.72+.28*fieldNoise(p*.64));
  float root=1.-smoothstep(.5,4.,length(tree));
  float bench=1.-smoothstep(.4,1.7,length((p+vec2(9.7,-.65))*vec2(.86,1.39)));
  vec2 w=p-vec2(secField*1.035,secField*.55);
  float bank=fieldNoise(w*.015)+.36*fieldNoise(w*.053);
  float cloud=.29*smoothstep(.56,1.065,bank);
  float depth=clamp(air*.44+cloud+.48*max(wall,base)+.5*canopy+.29*root+bench*.36,0.,.79);
  return vec3(1.)-depth*vec3(1.,.91,.57);
}
`,wp=`
  varying vec3 world,normal0;
  void main(){
    world=position;normal0=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,e_=ic+`
  varying vec3 world,normal0;
  uniform float sec;
  uniform vec3 ship;
  float clusters(vec2 uv){
    vec2 cell=floor(uv);
    float result=0.;
    for(int i=0;i<4;i++){
      vec2 id=cell+vec2(i%2,i/2);
      vec2 c=id+vec2(fieldHash(id+14.),fieldHash(id+7.))-.5;
      float size=.128+.19*fieldHash(id+5.);
      vec2 r=(uv-c)/size;
      float mask=1.-smoothstep(.24,1.2,dot(r,r));
      result=max(result,mask*(.28+.97*fieldHash(id+33.)));
    }
    return result;
  }
  void main(){
    vec3 eye=world-cameraPosition;
    float dist=length(eye);
    vec3 sun=normalize(vec3(-.55,.46,-1.));
    float halo=pow(max(dot(eye/dist,sun),0.),4.);
    vec2 p=world.xz;
    float ray=dot(normalize(normal0),sun);
    float light=smoothstep(.18,.73,ray);
    float pixel=length(fwidth(p));
    float detail=mix(fieldNoise(p*.84),.5,smoothstep(.8,2.,pixel));
    float pepper=mix(fieldNoise(p*4.),.5,smoothstep(.16,.95,pixel));
    float fleck=mix(fieldNoise(p*7.63),.5,smoothstep(.1,.68,pixel));
    float shine=smoothstep(.72,1.,pepper);
    float ridge=fieldNoise(p*vec2(.32,.62)-vec2(.49,.24)*sec);
    float current=sin(dot(p,vec2(.86,.53))-sec*2.54+4.*detail);
    vec3 field=meadow(p+.38*(detail-.5),sec);
    float brush=.58*(detail-.5)+.72*(pepper-.5)+.36*(fleck-.5);
    vec3 groundCover=mix(vec3(.188,.297,.277),vec3(.411,.565,.368),detail+.26*(pepper-.5));
    vec3 purple=mix(vec3(.385,.506,.563),vec3(.616,.702,.623),smoothstep(.1,.77,detail));
    field=mix(field,purple,.145+.14*(1.-light));
    field+=vec3(1.,.98,.83)*(.56*brush+.23*shine+.076*(ridge-.5)+.032*current);
    field*=vec3(.628,.672,.794)+light*vec3(.487,.45,.217);
    vec2 clump=p+.037*vec2(current,ridge)+.21*vec2(detail,fieldNoise(.67*p+45.));
    float sprig=clusters(clump*2.93);
    float heads=clusters(mat2(.81,.586,-.586,.81)*clump*3.67);
    float flecks=max(sprig,heads)-.168;
    field+=vec3(.48,.445,.412)*flecks*(1.-smoothstep(.08,.39,pixel));
    float verdure=fieldNoise(p*.038+detail*.09)+.33*fieldNoise(p*.19)+.19*brush;
    field=mix(field,groundCover*vec3(1.09,1.2,1.17),.48*smoothstep(.81,1.23,verdure));
    field+=vec3(.032,.021,.0)*max(ray,0.);
    vec3 col=mix(groundCover,field,smoothstep(16.,48.,dist));
    col*=shadeField(p,sec,ship);
    // Sunlit haze pools in the lower folds before the slopes disappear.
    float trough=exp(-max(0.,world.y)/18.);
    float fog=1.-exp(-(.00178+.0021*trough)*max(0.,dist-34.));
    vec3 haze=mix(vec3(.672,.7,.898),vec3(.998,.879,.812),halo*.74);
    haze+=trough*vec3(.147,.104,.054);
    col=mix(col,haze,fog*.81);
    col=mix(col,vec3(.777,.804,.936)+halo*.06,smoothstep(490.,1220.,dist)*.63);
    gl_FragColor=vec4(col,1.);
  }
`;function bp(n){let e=Math.abs(n);return Math.sign(n)*(e*.52+.00145*e*e+32e-8*Math.max(0,e-196)**4)}function t_(n){let e=n?440:880,t=new it(1,1,e,e),i=t.attributes.position;for(let s=0;s<i.count;s++){let r=bp(i.getX(s)*880),o=bp(i.getY(s)*880)+50;i.setXYZ(s,r,hi(r,o),o)}for(let s=0;s<t.index.count;s+=3){let r=t.index.array,o=r[s];r[s]=r[s+1],r[s+1]=o}return t.computeVertexNormals(),t}function n_(n,e){let t=e?620:1232,i=e?28:52,s=new it(1,1,t,i),r=s.attributes.position,o=[1530,2270,3500][n];for(let a=0,c=0;a<=i;a++)for(let l=0;l<=t;l++,c++){let h=l/t*Math.PI*2,u=Math.sin(h),f=-Math.cos(h),d=a/i,g=u*6+n*12,v=f*6-n*11,m=o*(.72+d*.53+.078*gn(g,v)),x=.129+.084*gn(g*.82,v*.82)+.043*gn(g*2,v*2)+.022*gn(g*4,v*4)+.011*gn(g*9,v*9),_=m/o*14,y=.049*gn(g*1.6+_,v*1.6)+.021*gn(g*4,v*4+_)+.014*gn(g*11+_*2,v*11)+.006*gn(g*30,v*30+_*7),S=o*((x+y+.049*n)*(1-(d*2-1)**2)*.41-.008);r.setXYZ(c,u*m,S,f*m)}return s.computeVertexNormals(),s}var i_=ic+`
  varying vec3 world,normal0;
  uniform float layer;
  void main(){
    vec3 eye=world-cameraPosition;
    vec3 sun=normalize(vec3(-.55,.46,-1.));
    float halo=pow(max(dot(normalize(eye),sun),0.),4.);
    vec3 N=normalize(normal0);
    if(N.y<0.)N=-N;
    float mottling=fieldNoise((world.xz+world.y)*.022)-.5;
    float peak=dot(normalize(vec3(-.84,.71,-.24)),N)+mottling*.36;
    vec3 col=mix(vec3(.369,.445,.692),vec3(.798,.693,.792),smoothstep(.37,.91,peak));
    float valley=exp(-max(0.,world.y)*.008);
    col=mix(col,vec3(.773,.788,.94),valley*.88);
    col=mix(col,vec3(.821,.854,.969),.25+layer*.236);
    col=mix(col,vec3(1.,.906,.852),halo*.52);
    gl_FragColor=vec4(col,1.);
  }
`;function s_(n=pt){return[t_(n),...[0,1,2].map(e=>n_(e,n))]}function uu(n,e,t=s_()){let i={value:0},s=new Ue(t[0],new ze({uniforms:{sec:i,ship:{value:e}},vertexShader:wp,fragmentShader:e_}));s.name="Thousand hills",n.add(s);for(let r=0;r<3;r++){let o=new Ue(t[r+1],new ze({uniforms:{layer:{value:r}},vertexShader:wp,fragmentShader:i_,side:_t}));o.name="Violet haze "+r,n.add(o)}return r=>{i.value=r}}function r_(){let n=document.createElement("canvas");n.width=n.height=2048;let e=n.getContext("2d"),t=7292,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Math.PI*2;e.scale(2,2);for(let o=0;o<4;o++){let a=[8,14,5,8][o];e.save(),e.translate(o*256+128,128);for(let l=0;l<a;l++){e.save(),e.rotate(l*s/a+.048*i()),e.scale([.98,.54,1.37,.94][o]*(.87+.16*i()),.92+.075*i());let h=e.createLinearGradient(0,-5,0,-121);h.addColorStop(0,"#682c5f"),h.addColorStop(.24,o===2?"#ffc7c8":"#b87a9e"),h.addColorStop(.53,"#f4dbef"),h.addColorStop(.76,i()>.5?"#f0e3f5":"#fff2f4"),h.addColorStop(1,"#fffffb"),e.beginPath(),e.moveTo(0,-4),e.bezierCurveTo(-21,-31,-52,-82,-29,-112),o===0||o===3?(e.quadraticCurveTo(-24,-119,-16,-113),e.quadraticCurveTo(-5,-123,1,-114),e.quadraticCurveTo(17,-120,23,-110)):e.bezierCurveTo(-19,-127,15,-124,23,-110),e.bezierCurveTo(53,-96,32,-29,0,-4),e.fillStyle=h,e.fill(),e.clip();for(let u=-8;u<=8;u++)e.beginPath(),e.moveTo(u*.75,-17),e.quadraticCurveTo(u*5,-54,u*4,-119),e.lineWidth=.6+i()*1.8,e.strokeStyle=u%2?"rgba(253,231,243,.32)":"rgba(121,42,90,.135)",e.stroke();e.restore()}let c=[18,24,15,19][o];e.fillStyle="#fea547",e.beginPath(),e.arc(0,0,c*.9,0,s),e.fill();for(let l=98;l>=0;l--){let h=l*2.399,u=c*Math.sqrt(l/99);e.fillStyle=i()*.7+Math.sin(h)*.3>.31?"#ffb826":"#ffec6f",e.beginPath(),e.arc(Math.cos(h)*u,Math.sin(h)*u,i()*1.7+1.68,0,s),e.fill()}e.restore(),e.save(),e.translate(o*256+128,1021);for(let l=0;l<26;l++){let h=(i()-.5)*153,u=(i()-.5)*237,f=64+i()*461,d=3+i()*12,g=e.createLinearGradient(h,0,u,-f);g.addColorStop(0,"#35615c"),g.addColorStop(.7,i()>.5?"#80ad66":"#448775"),g.addColorStop(1,"#dfdc70"),e.fillStyle=g,e.beginPath(),e.moveTo(h-d,0),e.quadraticCurveTo(h*.51+u*.39-d,-f*.85,u,-f),e.quadraticCurveTo(h*.51+u*.39+d,-f*.76,h+d,0),e.fill()}e.fillStyle="#638c51",e.fillRect(-3,-754,6,754);for(let l=0;l<6;l++){let h=(l%2?-1:1)*(41+i()*64),u=-241-64*l;e.beginPath(),e.moveTo(0,u),e.quadraticCurveTo(h*.72,u-28,h,u-134),e.quadraticCurveTo(h*.23,u-92,0,u),e.fillStyle=l%2?"#7dac66":"#98bb70",e.fill()}e.restore()}let r=new oi(n);return r.anisotropy=4,r}function Mp(n){let e=[],t=[];function i(r,o,a){let c=e.length/3;for(let l=0;l<=o;++l)for(let h=0;h<=r;++h){let u=c+l*(r+1)+h;e.push(2*h/r-1,a===1?2*l/o-1:l/o,a),l&&h&&t.push(u-1,u-r-2,u,u,u-r-2,u-r-1)}}let s=pt?3:6;if(i(n?s:1,n?s:1,1),i(1,n?s:1,0),n)for(let r=pt?5:2;r<=7;++r)i(1,pt?2:3,r);return[new $e(e,3),new bs(t,1)]}var o_=`
attribute vec4 bush;
attribute vec4 variation;
uniform vec3 ship;
uniform float seconds;
varying vec2 vAtlas;
varying vec3 vTint;
varying float vKind;
varying float vMist;
${ic}
void main(){
  vec3 p=bush.xyz, toEye=cameraPosition-p;
  vec2 uv=p.xz;
  float range=length(toEye);
  float detail=1.-smoothstep(6.,12.,range);
  float farFalloff=1.-smoothstep(49.,86.,range);
  float t=seconds;
  float phase=variation.x*6.28319;
  float a=dot(uv,vec2(.84,.46))-2.44*t+.7*sin(uv.y*.63-1.06*t);
  float gust=sin(a)+.49*sin(dot(uv,vec2(1.53,-1.11))-3.74*t)+.37*sin(uv.x*.214-t*.85);
  float flutter=sin(phase*7.3+t*4.8);
  float h=bush.w;
  vec2 motion=vec2(.117+.139*gust,.08*gust)+vec2(.055,.061)*flutter;
  vec2 lean=.22*vec2(cos(phase),sin(phase))+motion;
  vec3 stalk=h*normalize(vec3(lean.x,1.,lean.y));
  vec3 facing=normalize(toEye);
  vec3 side=normalize(vec3(facing.z+.0001,0.,-facing.x));
  vec3 light=shadeField(uv,t,ship);
  float vigour=.93+.061*gust+.048*flutter;
  float u=floor(variation.x*4.)*.25+.125;
  vKind=position.z;
  vec3 w;
  vec2 q=position.xy;
  if(vKind>.5 && vKind<1.5){
    // Lift each outer petal with an eightfold twist. The cup flattens before
    // the low resolution mesh takes its place, leaving the silhouette intact.
    float turn=phase*5.45;
    vec3 axis=normalize(vec3(cos(turn)*.63+motion.x,1.,.2+.58*sin(turn)+motion.y));
    vec3 right=normalize(cross(axis,vec3(0.,0.,1.)));
    vec3 back=cross(axis,right);
    vec2 xy=mat2(cos(phase),sin(phase),-sin(phase),cos(phase))*q;
    float r=length(q);
    float cup=detail*(r*(.52-.284*r)+.108*exp(-r*r*54.)+
           r*r*(.13*cos(atan(q.y,q.x+.00001)*8.)+.075*flutter));
    float width=(.071+.064*variation.y)*(.61+.56*h)+.053*smoothstep(8.,47.,range);
    width*=farFalloff;
    w=p+stalk+width*(right*xy.x+back*xy.y+axis*cup);
    vAtlas=vec2(u,.875)+q*.1241;
    vec3 tone=meadow(uv,t);
    float hot=smoothstep(.14,.86,variation.z);
    vec3 petal=mix(vec3(.695,.626,.968),vec3(1.076,.637,.744),hot);
    tone=mix(petal,tone,.38+.29*smoothstep(12.,75.,range));
    tone=mix(tone,vec3(1.069,1.038,.998),smoothstep(.66,.79,variation.w));
    float sheen=.16*dot(axis,normalize(vec3(-.55,.46,-1.)))+.087*cup;
    vTint=tone*(vigour+sheen+.016)+vec3(1.,.936,.83)*.081*r;
  }else if(vKind<.5){
    w=p+stalk*q.y+side*q.x*.147;
    w.x-=detail*.072*sin(3.14159*q.y);
    vAtlas=vec2(u+.124*q.x,.747*q.y);
    vTint=vec3(.81,.82,1.1)*(.60+.45*q.y+.09*gust+.14*variation.y);
    vTint+=vec3(.085,.072,.169);
    w=mix(p,w,1.-smoothstep(22.,51.,range));
  }else{
    // Narrow arcing grass blades and two pairs of lanceolate leaves.
    float theta=phase+vKind*2.39996;
    vec2 dir=vec2(cos(theta),sin(theta));
    float b=step(5.5,vKind);
    float start=b*(.28+.12*(vKind-5.));
    float len=mix(.34+.29*variation.w,.26,b);
    float radius=mix(.008,.022,b)*(.44+.7*variation.y);
    vec2 spread=dir*mix(.21,.115,b)*q.y;
    spread+=vec2(dir.y,-dir.x)*q.x*radius*(.3+.7*sin(q.y*3.14))*(1.-q.y*q.y);
    spread+=motion*q.y*q.y*.31;
    vec3 blade=vec3(spread.x,len*h*q.y*(1.-q.y*.32),spread.y);
    w=p+start*stalk+blade*detail;
    w.x-=detail*.072*sin(3.14159*start);
    vAtlas=vec2(0.);
    vTint=mix(vec3(.075,.217,.224),vec3(.87,.88,.44),pow(q.y,2.1))*(vigour+.15*cos(theta));
  }
  vTint*=.09+.91*light;
  vMist=.048+.125*smoothstep(8.,71.,range);
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,a_=`
uniform sampler2D atlas;
varying vec2 vAtlas;
varying vec3 vTint;
varying float vKind;
varying float vMist;
void main(){
  vec3 c=vTint;
  float cover=1.;
  if(vKind<1.5){
    vec4 texel=texture2D(atlas,vAtlas,-.33);
    if(texel.a<.21)discard;
    cover=smoothstep(.22,.63,texel.a);
    c*=texel.rgb;
    if(vKind>.5){
      c=mix(c,vec3(1.,.789,.275)*(.8+.25*texel.g)*min(1.,dot(vTint,vec3(.6,.37,.28))),smoothstep(.25,.58,texel.r-texel.b));
    }
  }
  gl_FragColor=vec4(mix(c,vec3(.884,.815,.929),vMist),cover);
}`;function Sp(n,e){let t={value:0},i=new ze({vertexShader:o_,fragmentShader:a_,side:_t,uniforms:{atlas:{value:r_()},ship:{value:e},seconds:t},alphaToCoverage:!0}),s=new At;s.name="\u98A8\u306B\u54B2\u304F",n.add(s);let r=Mp(!1),o=Mp(!0),a=10,c=pt?34:46,l=c*c;function h(){let S=new Ut(new Float32Array(4*l),4),M=new Ut(new Float32Array(4*l),4);function A([P,D]){let F=new fn;return F.setAttribute("position",P),F.setIndex(D),F.setAttribute("bush",S),F.setAttribute("variation",M),F}let C=A(r),w=A(o),b=new Ue(C,i);return s.add(b),{mesh:b,bush:S,variation:M,far:C,near:w}}let u=new Map,f=[],{sin:d,cos:g,hypot:v}=Math,m=je.smoothstep;function p(S,M,A){let C=Math.imul(M,1042157)^Math.imul(A,93511403)^4627,w=()=>(C=Math.imul(1664525,C)+1013904223>>>0)/4294967296,b=0,P=1/0,D=-1/0,F=a/c;for(let G=0;G<l;G++){let H=a*M+(G%c+w())*F,te=a*A+(Math.floor(G/c)+w())*F,K=hi(H,te),se=.48*d(.77*H+.65*te)+.37*d(.57*te-.43*H)+.18*d(3.28*te+1.94*H),he=Math.min(m((H-28)**2+(te+38)**2,15,30),m(((H+10)*.62)**2+te*te,.71,2.58),m((H+17)**2+(te+6)**2,.72,2.48));if(w()>he)continue;let Ee=.97*d(.21*H-.145*te+se)+.64*g(.47*H+.31*te)+se,q=(.56+.36*w()+.148*se+.072*Ee)*(.63+.37*he);S.bush.setXYZW(b,H,K-.051,te,q),S.variation.setXYZW(b,w(),w(),.56+.35*Ee+.56*(w()-.5),Math.max(w()*.93,.26-Ee*.27)),P=Math.min(P,K),D=Math.max(D,K),b++}S.bush.needsUpdate=!0,S.variation.needsUpdate=!0;let V=new jt(new U(a*(M+.5),(P+D)*.5+.48,a*(A+.5)),v(7.78,(D-P)*.5+1.2));for(let G of[S.near,S.far])G.boundingSphere=V,G.instanceCount=b;return S.mesh.visible=!0,S}let x=new Ms,_=new nt,y=new jt;return(S,M,A=1/0)=>{t.value=S,M.updateMatrixWorld(),x.setFromProjectionMatrix(_.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));let C=M.position;for(let[P,D]of u)D.mesh.geometry.boundingSphere.center.distanceTo(C)>100&&(u.delete(P),f.push(D),D.mesh.visible=!1);let w=Math.floor(C.x/a),b=Math.floor(C.z/a);for(let P=w-10;P<=w+10;P++)for(let D=b-10;D<=b+10;D++){let F=P*a+5,V=D*a+5;if(y.center.set(F,hi(F,V),V),y.radius=14,!x.intersectsSphere(y)||y.center.distanceTo(C)>97)continue;let G=P+":"+D,H=u.get(G);if(!H){if(A!==1/0&&performance.now()>=A)return!1;H=p(f.pop()||h(),P,D),u.set(G,H)}H.mesh.geometry=H.far.boundingSphere.center.distanceTo(C)<21?H.near:H.far}return!0}}function sc(){let n=9871,e=new Uint8Array(64**3);for(let i=0;i<e.length;i++)n=Math.imul(n,1664525)+1013904223|0,e[i]=n>>>24;let t=new Zn(e,64,64,64);return t.format=dn,t.minFilter=t.magFilter=yt,t.wrapS=t.wrapT=t.wrapR=Rt,t.needsUpdate=!0,{value:t}}var Tp=`
precision highp sampler3D;
uniform sampler3D cloud;
uniform sampler2D depth;
uniform float marker;
uniform float driftTime;
uniform mat4 toWorld;
uniform vec3 eye;
float billow(vec3 p){
  vec3 u=p/64.;
  return texture(cloud,u).r*.50+texture(cloud,u.yzx*2.07).r*.252
     +texture(cloud,u.zxy*4.27).r*.152+texture(cloud,u*8.74).r*.096;
}
vec3 cloudPass(vec3 c,vec2 uv){
  vec4 farPoint=toWorld*vec4(uv*2.-1.,.5,1.);
  vec3 ray=normalize(farPoint.xyz/farPoint.w);
  vec4 point=toWorld*vec4(uv*2.-1.,texture2D(depth,uv).x*2.-1.,1.);
  // A finite bank shared by the two camera tracks. Intersect its envelope
  // first so a distant cloud has just as much depth detail as a nearby one.
  vec3 center=vec3(-9.,20.,141.);
  vec3 scale=vec3(49.,25.,32.);
  vec3 o=(eye-center)/scale,dr=ray/scale;
  float b=dot(o,dr),a=dot(dr,dr),disc=b*b-a*(dot(o,o)-1.);
  if(disc<=0.)return c;
  float nearEdge=max(0.,(-b-sqrt(disc))/a);
  float back=(-b+sqrt(disc))/a;
  float limit=min(back,length(point.xyz)/max(.00001,point.w));
  if(limit<=nearEdge)return c;
  float dt=(back-nearEdge)/44.;
  float tr=1.;
  vec3 acc=vec3(0.);
  vec3 sun=normalize(vec3(-.53,.36,-1.));
  float aureole=pow(max(0.,dot(ray,sun)),6.);
  for(int i=0;i<44;i++){
    float s=nearEdge+float(i)*dt;
    if(tr<.002||s>=limit)break;
    vec3 p=eye-center+ray*(s+.5*dt);
    vec3 uvw=(p-vec3(.42*driftTime,0.,.055*driftTime))*.188;
    float d=billow(uvw);
    float envelope=length(p/scale);
    float core=length(p/vec3(17.,12.,12.5));
    float left=length((p+vec3(18.,3.,0.))/vec3(23.,8.,12.));
    float right=length((p-vec3(6.,7.,-6.))/vec3(10.,9.5,10.));
    float form=min(core,min(left,right));
    float h=(1.-smoothstep(.54,1.18,form+1.46*(.5-d)))*(1.-smoothstep(.81,1.,envelope));
    float fringe=length((p-vec3(7.,0.,-14.))/vec3(21.,13.,13.));
    float wisps=(1.-smoothstep(.43,1.23,fringe+2.*(.5-d)))*(1.-smoothstep(.8,1.,envelope));
    if(h+wisps<.001)continue;
    float opacity=h*(.095+.20*smoothstep(.28,.72,d)+.42*(1.-smoothstep(.35,.85,core)))+.058*wisps;
    float occ=billow(uvw+sun*.61);
    float l=clamp(.48+1.63*(d-occ)+.031*p.y+.32*ray.y+.15*aureole,0.,1.);
    vec3 scatter=mix(vec3(.532,.655,.871),vec3(1.05,.989,.935),l);
    scatter+=vec3(.085,.042,.013)*aureole;
    scatter=mix(scatter,vec3(.931,.821,.839),.33*smoothstep(50.,205.,s));
    float w=1.-exp(-min(dt,limit-s)*opacity);
    acc+=tr*w*scatter;
    tr*=1.-w;
  }
  return acc+tr*c;
}
`;var l_=`
precision highp sampler3D;
uniform sampler3D cells;
uniform float epoch;
varying vec2 uv0;
float n(vec3 p){return textureLod(cells,p*(1./96.),0.).r;}
float plume(vec3 p){
    vec3 b=vec3(1.9*sin(p.x),p.y,p.z+1.45*(1.-cos(p.x))*smoothstep(.85,1.55,abs(p.x))+.5*(1.-cos(p.x)))*vec3(7.368,17.,14.)+vec3(44.6,14.,9.);
    // Shear and lift vary through the column, finer eddies turn independently.
    b+=epoch*vec3(-.008,-.003,.0026);
    b+=.28*(n(b*.48+vec3(0.,-.014*epoch,7.))-.5);
    float u=n(b);
    b=b.yzx*2.13+3.46+vec3(-.004,.006,-.003)*epoch;
    u+=.53*n(b);
    b=b.zxy*2.04+7.0;
    u+=.28*n(b);
    b=b.zxy*2.16+17.;
    u+=.155*n(b);
    b=b.zxy*2.21+4.;
    u+=.081*n(b)+.04*n(b.zxy*2.06)+.02*n(b.yxz*4.23);
    return (u-1.056)*.123;
}
float puff(vec3 p,vec3 c,float r){
    return r-length((p-c)*vec3(.87,1.,1.));
}
float shape(vec3 p){
    float d=puff(p,vec3(.594,.237,.055),.162);
    d=max(d,puff(p,vec3(.544,.174,-.035),.099));
    d=max(d,puff(p,vec3(.43,.172,-.009),.074));
    d=max(d,puff(p,vec3(.37,.11,.031),.058));
    d=max(d,puff(p,vec3(.343,.065,.062),.036));
    d=max(d,puff(p,vec3(.685,.296,.07),.128));
    d=max(d,puff(p,vec3(-.69,.166,.083),.139));
    d=max(d,puff(p,vec3(-.58,.083,.016),.065));
    d=max(d,puff(p,vec3(-.432,.038,.02),.038));
    d=max(d,puff(p,vec3(-.118,.152,.073),.088));
    d=max(d,puff(p,vec3(-.219,.094,-.025),.05));
    d=max(d,puff(p,vec3(-.075,.090,-.040),.044));

    d=max(d,puff(p,vec3(-.337,.076,.009),.041));
    d=max(d,puff(p,vec3(-.182,.11,-.068),.072));
    d=max(d,puff(p,vec3(.49,.115,-.085),.076));
    d=max(d,puff(p,vec3(.59,.169,-.063),.061));
    d=max(d,puff(p,vec3(.608,.289,.01),.11));
    d=max(d,puff(p,vec3(.546,.345,.081),.095));
    d=max(d,puff(p,vec3(.512,.315,.015),.07));
    d=max(d,puff(p,vec3(-.015,.059,.08),.048));
    d=max(d,puff(p,vec3(-.204,.126,.153),.062));
    d=max(d,puff(p,vec3(-.153,.186,.15),.072));
    float field=n(vec3(sin(p.x),cos(p.x),p.z)*vec3(4.,4.,5.)+14.);
    float end=smoothstep(.67,.94,abs(p.x));
    float height=.034+end*(.065+field*.25);
    float bank=min(height-abs(p.y-height*.85),.075-abs(p.z-.044));
    return max(d,bank);
}
float density(vec3 p){
    float s=shape(p);
    if(s<-.086) return 0.;
    vec3 lift=vec3(sin(p.x)*6.,p.y*8.,cos(p.x)*6.+p.z*4.);
    float growth=n(lift+vec3(-.013,-.006,.008)*epoch)-.5;
    return smoothstep(-.002,.011,s+plume(p)+.035*growth) * smoothstep(.013,.085,p.y);
}
void main(){
    float a=(uv0.x-.5)*6.2831853;
    vec3 p=vec3(a,uv0.y*.8,-.175);
    if (p.y<.003 || p.y>.76){
        gl_FragColor=vec4(0.); return;
    }
    float t=1.;
    float lit=0.;
    float edge=0.;
    float depth=0.;
    vec3 toLight=normalize(vec3(sin(-.435-a),.36,cos(a+.435)*.73));
    float rand=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    p.z+=.0036*rand;
    for(int i=0;i<128;++i){
        if(t<.003 || p.z>.29)break;
        float d=density(p);
        if(d>.001){
            float shadow=.55*density(p+toLight*.007)+.8*density(p+toLight*.016)
                       +1.2*density(p+toLight*.032)+1.7*density(p+toLight*.058)
                       +2.2*density(p+toLight*.1)+2.4*density(p+toLight*.166);
            float seg=t*(1.-exp(-d*.66));
            lit+=seg*exp(-shadow*.38);
            edge+=seg*exp(-shadow*2.6);
            depth+=seg*(p.z+.175)/.465;
            t-=seg;
        }
        p.z+=.0036;
    }
    gl_FragColor=vec4(lit,edge,depth,1.-t);
}
`,c_=`
precision highp sampler3D;
uniform sampler3D cells;
uniform sampler2D deck;
uniform float sec;
varying vec3 ray;
float n(vec3 p){return texture(cells,p*(1./96.)).r;}
float mist(vec3 p){
    return n(p)*.49+n(p.yzx*2.02)*.26+n(p.zxy*4.1)*.14+n(p*8.32)*.07+n(p.zxy*17.)*.04;
}
${Rr}
void main(){
    vec3 rd=normalize(ray);
    vec3 light=normalize(vec3(-.465,.22,-1.));
    float dist=length(rd-light);
    float h=max(0.,rd.y);
    float az=atan(rd.x,-rd.z);
    float el=asin(clamp(h,0.,1.));
    float sun=exp(-1.7*dist);
    vec3 air=mix(vec3(.996,.827,.755),vec3(.64,.825,.935),smoothstep(.015,.295,h));
    air=mix(air,vec3(.045,.41,.762),1.-exp(-3.72*max(0.,h-.07)));
    air=mix(air,vec3(.054,.215,.514),smoothstep(.4,1.,h)*.87);
    air+=vec3(.186,.035,-.009)*sun;
    air=mix(air,vec3(1.,.76,.612),exp(-4.8*dist)*.65);
    // Convect long filaments above the main cloud bank.
    vec2 high=rd.xz/max(.05,rd.y)*(1.-cameraPosition.y/10500.)+cameraPosition.xz/10500.;
    vec3 cir=vec3(high*vec2(1.48,5.74),3.)+sec*vec3(-.005,.0021,.003);
    float silk=mist(cir+mist(cir*.68)*1.45);
    air=mix(air,vec3(1.,.96,.925),smoothstep(.516,.781,silk)*.48*smoothstep(.08,.31,h));
    vec2 uv;
    vec4 cloud=cumulus(rd,az,el,uv);
    float base=smoothstep(.04,.28,h);
    vec3 shade=mix(vec3(.786,.609,.723),vec3(.37,.518,.778),base);
    shade+=vec3(.105,.098,.091)*smoothstep(.17,.36,h);
    shade+=vec3(.138,.069,.028)*sun;
    vec3 soft=mix(vec3(1.,.798,.679),vec3(1.,.972,.95),base);
    vec3 rim=vec3(1.11,1.,.885);
    vec3 cloudColor=cloud.a*shade+cloud.r*(soft-shade)+cloud.g*(rim-soft);
    cloudColor+=vec3(1.,.84,.62)*sun*(.17*cloud.g+.32*cloud.r*(1.-cloud.a));
    vec3 col=air+(cloudColor-cloud.a*air)*smoothstep(.014,.07,h);
    // Thin streaks drift independently between the eye and the cumuli.
    vec3 low=normalize(rd+cameraPosition/3800.);
    vec3 streak=vec3(low.xz*9.,low.y*124.)+vec3(-sec*.024,.006*sec,19.-.008*sec);
    float strip=smoothstep(.568,.75,mist(streak))*smoothstep(.018,.1,h)*(1.-smoothstep(.083,.245,h));
    col=mix(col,mix(vec3(1.,.857,.778),vec3(1.,.961,.855),sun),strip*.76);
    // Solar aureole and forward scattering.
    vec2 delta=vec2(dot(rd,normalize(vec3(1.,0.,-.465))),rd.y-light.y);
    col+=vec3(1.,.816,.593)*.165*shafts(uv,delta,dist,h,cloud.a);
    vec2 beam=delta/max(.001,length(delta));
    float rays=mist(vec3(beam*9.,sec*.014));
    col+=vec3(1.,.742,.441)*(.03*exp(-dist*3.)+.179*exp(-dist*13.)+
        .244*exp(-dist*48.)+.143*rays*rays*exp(-dist*3.6));
    float disc=1.-smoothstep(.014,.0151,dist);
    col=mix(col,vec3(1.2,1.12,1.),disc*(1.-cloud.a*.89));
    gl_FragColor=vec4(col,1.);
}
`;function Ep(n,e){let t=5878931,i=new Uint8Array(96**3);for(let h=0;h<i.length;h++)t=Math.imul(t,1664525)+1013904223>>>0,i[h]=t>>>24;let s=new Zn(i,96,96,96);s.format=dn,s.wrapS=s.wrapT=s.wrapR=Rt,s.minFilter=s.magFilter=yt,s.needsUpdate=!0;let r=Math.min(e.capabilities.maxTextureSize,pt?2304:9216),o={value:s},a=new Ue(new it(2,2),new ze({uniforms:{cells:o,epoch:{value:0}},vertexShader:`varying vec2 uv0;
        void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:l_}));a.frustumCulled=!1;let c=Ql(e,a,r),l=new Ue(new Xt(1,48,24),new ze({uniforms:{cells:o,bankOffset:{value:0},...c.uniforms},vertexShader:`varying vec3 ray;
        void main(){
            ray=position;
            gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
        }`,fragmentShader:c_,side:Yt,depthWrite:!1,depthTest:!0}));return l.name="\u96F2\u9593",l.frustumCulled=!1,l.renderOrder=100,n.add(l),c.update}function h_(){let n=820173,e=new Float32Array(65536);for(let t=0;t<e.length;t++)n=Math.imul(n,1664525)+1013904223|0,e[t]=n/2147483648;return(t,i)=>{let s=Math.floor(t),r=Math.floor(i),o=t-s,a=i-r;o=o*o*(3-2*o),a=a*a*(3-2*a);let c=s&255,l=s+1&255,h=(r&255)<<8,u=(r+1&255)<<8;return(1-a)*((1-o)*e[h+c]+o*e[h+l])+a*((1-o)*e[u+c]+o*e[u+l])}}var Ap=`
float hash(vec2 p) {
  vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float n(vec2 p){
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1.,0.)), f.x),
             mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 p){
  mat2 m=mat2(1.73,1.2,-1.2,1.73);
  return .5*n(p)+.27*n(m*p)+.15*n(m*m*p)+.08*n(m*m*m*p);
}
`,u_=`
varying vec3 P,N;
varying vec2 detail;
attribute vec2 weather;
void main(){
  P=position;
  N=normal;
  detail=weather;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`,f_=`
varying vec3 P,N;
varying vec2 detail;
uniform float layer;
${Ap}
void main(){
  vec3 V = cameraPosition-P;
  float D=length(V);
  V/=D;
  vec2 q=P.xz+vec2(.35,1.1)*P.y;
  float low=fbm(q*.009);
  float rough=fbm(q*.059)-.5;
  vec3 a=normalize(N+vec3(.22*rough,0.,.18*(n(q*.08)-.5)));
  float sunSide=dot(a,normalize(vec3(-1.,.52,-.32)));
  float up=smoothstep(.48,1.,a.y);
  float lit=smoothstep(.035,.33,sunSide)*mix(.18,1.,detail.y);
  // Indirect cool light on the near face, apricot light on western ribs.
  vec3 col;
  if(layer<.5){
    float snowHeight=1110.+(low-.5)*300.+rough*260.+detail.x*270.;
    float mantle=smoothstep(-65.,80.,P.y-snowHeight);
    float steep=smoothstep(.27,.66,a.y+.24*rough+.09*(low-.5)+.00035*(P.y-1410.)-.12*detail.x);
    float snow=mantle*(.06+.94*steep);
    vec3 rock=mix(vec3(.21,.26,.44),vec3(.42,.48,.68),up*.70+.28*sunSide+rough*.26);
    vec3 ice=mix(vec3(.48,.585,.815),vec3(.885,.898,1.),.25+up*.62+sunSide*.36+rough*.18);
    vec3 dark=mix(rock,ice,snow);
    vec3 bright=mix(vec3(.59,.47,.54)+.15*up+.16*rough,vec3(1.08,.92,.812)+vec3(.0,.073,.127)*sunSide,snow);
    col=mix(dark,bright,lit);
    col+=vec3(.09,.04,.015)*smoothstep(1530.,2070.,P.y);
    col=mix(col,vec3(.67,.69,.86),.12);
    float veil=.64*exp(-max(0.,P.y)/640.)+.10;
    col=mix(col,vec3(.855,.813,.935),veil);
  }else{
    float trees=.125*rough+.068*low;
    vec3 rock=mix(vec3(.11,.134,.305),vec3(.16,.28,.399),up+.26*sunSide);
    col=rock+trees+vec3(.055,.065,.06)*lit;
    float veil=clamp((layer-.51)*2.71+.03+.05*(low-.5)+.045*exp(-max(P.y,0.)*.006),0.,.92);
    col=mix(col,vec3(.79,.79,.94),veil);
  }
  float warm=exp(-4.2*length(V.xz-vec2(.42,.905)));
  col+=vec3(.215,.112,.064)*warm;
  vec3 haze=mix(vec3(.88,.827,.932),vec3(1.,.89,.78),warm);
  float bands=fbm(P.xz*vec2(.00045,.0011)+vec2(0.,P.y*.006));
  float groundMist=exp(-max(P.y,0.)/max(12.,(D*.011)*(bands+.5)));
  col=mix(col,haze,min(.78,groundMist*(.23+D*.000047)));
  gl_FragColor=vec4(col,1.);
}
`;function Cp(n){let e=h_(),t=new At;t.name="Morning \u2022 snow and volcanic coast",n.add(t);function i(a,c,l,h,u,f,d,g){pt&&(u=Math.round(u*.47),f=Math.round(f*.47));let v=new it(l,h,u,f);v.rotateX(-Math.PI/2);let m=v.attributes.position,p=new Float32Array(m.count*2),x=new Float32Array(u+1).fill(-500),_=x.slice(),y=h/f,S=.84*y*u/l;for(let A=0,C=0;A<=f;A++){for(let b=0;b<=u;b++,C++){let P=m.getX(C),D=m.getZ(C),F=g(P,D,p,C*2);m.setXYZ(C,a+P,F,c+D);let V=b-S,G=Math.floor(V),H=V<0?-500:x[G]+(x[G+1]-x[G])*(V-G)-y*.43;_[b]=Math.max(F,H),p[C*2+1]=Math.min(1,Math.max(.03,1-(H-F)*.038))}let w=x;x=_,_=w}v.setAttribute("weather",new Mt(p,2)),v.computeVertexNormals();let M=new Ue(v,new ze({uniforms:{layer:{value:d}},vertexShader:u_,fragmentShader:f_}));M.name=d?"Cape "+d:"Summit",t.add(M)}i(1500,-1e4,10900,10200,1250,960,0,(a,c,l,h)=>{let u=Math.sqrt(a*a+c*c);if(u>5250)return-60;let f=Math.min(1,Math.max(0,(5200-u)/1e3)),d=Math.min(1,(u+50)/840)*f,g=20*e(a*.005,c*.005)+6*e(a*.019,c*.019),v=21*e(c*.006,a*.006)+7*e(c*.016,a*.016),m=(a+g)/(u+120),p=(c+v)/(u+120),x=e(m*13+u*32e-5,p*13)*.54+e(m*38,p*38+u*82e-5)*.31+e(m*108+u*.002,p*108)*.17+e(m*241,p*241+u*.005)*.075;l[h]=x*1.95;let _=2050*Math.pow(Math.max(0,1-Math.max(0,u-170)/4830),2.07),y=105*e(a*.001,c*.001)+53*e(a*.002+c*.001,c*.003)+27*e((a+g)*.008,c*.008)+12*e(a*.021,c*.021)+6*e(a*.055,c*.055),S=9*e(a*.022,c*.022)+4*e(c*.05,a*.05)-.41*Math.max(0,147-u);return _+d*(x*(92-u*.009)+y*.45)+(1-d)*S-55*(1-f)});function s(a,c,l,h,u,f,d,g=540){i(a,c,l,h,g,86,f,(v,m)=>{let p=v/l,x=m/h,_=p*10+d,y=x*3,S=e(_,y)*.24+e(_*2.5,y*2.5)*.14+e(_*5,y*5)*.071+e(_*11,y*11)*.037+e(_*25,y*25)*.021+e(_*50,y*50)*.012,M=1-4*(p*p+x*x)+.19*e(_*.51,y*.78),A=4*e(v*.051,m*.051)+2.5*e(v*.127,m*.127);return u*(Math.max(0,M)*(.78+S)-.086)-5+A})}s(-6600,-10100,12600,3600,1030,.81,3),s(7800,-10400,10300,4200,1160,.77,12),s(-4860,-6950,9450,3100,605,.69,27),s(3930,-4990,7e3,1460,406,.65,51),s(-4750,-4970,7980,2170,345,.585,33),s(3980,-4510,7370,1580,254,.57,112),s(-3810,-3710,5480,1470,260,.54,86),s(3120,-3200,4350,1090,208,.523,163),s(2160,-2700,1900,705,98,.512,136),s(-1020,-3190,540,320,38,.551,100,120);let r={value:0},o=new Ue(new it(12100,1340),new ze({uniforms:{clock:r},transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        uniform float clock;
        ${Ap}
        void main(){
          vec2 p=vec2(st.x*10.-clock*.007,st.y*6.);
          float turbulence=fbm(p*vec2(1.2,2.3));
          float w=fbm(p*vec2(.48,1.23)+turbulence*.61);
          float body=1.-smoothstep(.0,.42,abs(st.y-.484-.12*sin(10.*st.x)-.18*(w-.5)));
          float alpha=smoothstep(.39,.80,w*.73+turbulence*.27)*body;
          alpha*=smoothstep(.0,.13,min(st.x,1.-st.x));
          gl_FragColor=vec4(mix(vec3(.85,.834,.962),vec3(1.,.945,.904),w),alpha*.74);
        }`}));return o.position.set(1200,608,-6120),t.add(o),a=>{r.value=a}}function d_(){let n=new At,e=new gi({color:6973065}),t=new Ue(new Xt(.1,12,10),e);t.scale.set(.86,.95,3.5);let i=new Ue(new Xt(.082,12,8),e);i.position.set(0,.047,-.269),n.add(t,i);let s=[];for(let r of[-1,1]){let o=[],a=[],c=[];for(let h=0;h<=16;h++){let u=h/16,f=.23*(1-Math.pow(u,3.1))+.01,d=.105-.155*Math.sin(u*3.2)+u*u*.055;o.push(r*u,0,d-f*.6,r*u,0,d+f*.4),h&&a.push(2*h-2,2*h-1,2*h,2*h,2*h-1,2*h+1);let g=u>.79?.15:.34+u*.18;c.push(g,.94*g,.91*g,g*.75,g*.75,g*.81)}let l=new St;l.setAttribute("position",new $e(o,3)),l.setAttribute("color",new $e(c,3)),l.setIndex(a),n.add(new Ue(l,new gi({side:_t,vertexColors:!0}))),s.push(l.attributes.position)}return[n,(r,o)=>{for(let a of s){for(let c=0;c<=16;c++){let l=c/16,h=.165*Math.sin(l*3.7)+o*.53*l*Math.sin(r-1.3*l);a.setY(c*2,h),a.setY(c*2+1,h-.027*(1-l))}a.needsUpdate=!0}}]}function Rp(n){let e=[[-7,2,-9],[0,0,0],[-11,1,4],[-16,-1,-4],[-25,4,-13],[-19,6,-18]];return(t=>i=>{t.forEach(([s,r],o)=>{let[a,c,l]=e[o],h=i*.039-.93,u=i+o*34.1;s.position.set(152*Math.sin(h)+88+a,23+c+1.35*Math.sin(u*.48)+8*Math.sin(h),42-(174-l)*Math.cos(h)),s.rotation.set(.09*Math.sin(u*.52),-Math.PI*.5-h,.08+.24*Math.cos(u*.7),"YXZ"),r(u*14,Math.max(0,Math.sin(u*1.5))**4)})})(e.map(()=>{let t=d_();return n.add(t[0]),t}))}function Ip(n){let e=U,t=39537,i=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=[];function r(f,d,g=0){f.index&&(f=f.toNonIndexed()),f.deleteAttribute("uv");let v=f.attributes.position;if(g){for(let m=0;m<v.count;m++){let p=v.getX(m),x=v.getY(m),_=v.getZ(m),y=Math.sin(p*1.83+_*.61)*.27+Math.sin(x*3.5+p*1.46+1.3*_)*.19+Math.sin(_*4.12+p*3.29-x*1.31)*.117+Math.sin(8*p+3*_)*.057;v.setXYZ(m,p+.41*g*y,x+g*y,_+g*.45*y)}f.computeVertexNormals()}f.setAttribute("kind",new Mt(new Float32Array(v.count).fill(d),1)),s.push(f)}function o(f,d,g,v,m,p,x){let _=new Ts(1,x===1?9:3);_.scale(v,m,p).rotateZ((i()-.5)*(x===1?.66:.28)).rotateY((i()-.5)*.9).translate(f,d,g),r(_,x,Math.min(m*1.18,1.21))}for(let f=0;f<65;f++){let d=22*(i()-.5),g=(i()-.5)*8,v=Math.max(.05,1-Math.abs(d)/11);o(d,-.48,g,.45+v*2.6,.35+v*(1.2+2*i()),.6+1.8*i(),1)}for(let f of[-17,-14,-13,11,12,14,17,19,22])o(f,-.32,i()*6,1.4*i()+.45,.4+i()*.85,1.33,1);o(-.8,1,0,4.8,2.21,2.53,1);for(let f=0;f<52;f++){let d=i()*12-6,g=i()*4-2;o(d,3.24-.059*d*d-.17*g*g,g,i()*.8+.48,i()*.49+.25,.83,2)}function a(f,d){let g=new An(f.map(p=>new e(...p))),v=new kn(g,16,d,7,!1),m=v.attributes.position;for(let p=0;p<m.count;p++){let x=Math.floor(p/8)/16,_=new e().fromBufferAttribute(m,p).lerp(g.getPointAt(x),x*.95);m.setXYZ(p,_.x,_.y,_.z)}r(v,0)}a([[.4,2.8,0],[-.21,4.45,0],[.1,5.25,.13],[1.61,6.59,0],[1.74,7.9,.2],[2.85,9.48,.12],[3.11,10.75,0]],.44);function c(f,d,g,v,m,p){let x=2*i()-1;a([[f,d,g],[f+v*.39,d+m*.5-.36,g+x*.48],[f+v*.8,d+m*.69-.21,g+x],[f+v,d+m,g+x]],p*.078);for(let _=0;_<8;_++){let y=(i()-.5)*p*1.52,S=(i()-.5)*p,M=p*(.31+.28*i());o(f+v+y,d+m+(i()-.46)*.53-y*y*.13,g+x+S,M,M*.49,M*.83,2);for(let A=0;A<7;A++)o(f+v+y+(i()-.5)*M*2,d+m+(i()-.5)*M-y*y*.14,g+x+S+(i()-.5)*M*1.9,M*.41,M*.22,M*.38,2)}}c(.05,5.25,0,-2.65,1.23,1.89),c(.26,5.46,0,4.52,.66,1.83),c(1.64,6.67,0,1.52,.67,1.68),c(1.7,7.69,0,-1.99,1.03,1.65),c(1.7,7.73,0,4.2,.69,1.42),c(2.32,8.73,.12,1.64,.87,1.68),c(2.81,9.53,.12,-.65,.82,1.1),c(3,10,0,1.29,.87,1.43);let l=os(s);for(let f of s)f.dispose();let h=new ze({vertexShader:`
    attribute float kind; varying vec3 P,N; varying float K;
    void main(){ P=position;N=normal;K=kind; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }
   `,fragmentShader:`
    varying vec3 P,N; varying float K;
    void main(){
      if(P.y<0.)discard;
      vec3 norm=normalize(N);
      float sun=clamp(dot(norm,normalize(vec3(-.8,.36,-.46))),0.,1.);
      float light=smoothstep(.21,1.,sun);
      float sky=norm.y*.5+.5;
      float fleck=sin(11.*P.x+16.*P.z)*sin(P.y*9.+P.z*6.+P.x*1.6);
      vec3 col=vec3(.077,.075,.108)+sky*.028+light*vec3(.37,.22,.11);
      if(K>.5){
        col=vec3(.073,.095,.146)+sky*vec3(.165,.158,.173)+fleck*.034;
        col+=light*vec3(.42,.29,.208);
        col*=.7+.3*smoothstep(.0,.77,P.y);
      }
      if(K>1.5){
        col=vec3(.052,.089,.13)+sky*vec3(.022,.112,.079);
        col+=vec3(.374,.342,.104)*light+fleck*.032;
      }
      col+=vec3(.078,.095,.149);
      col=mix(col,vec3(.64,.68,.81),.4*exp(-2.*P.y));
      gl_FragColor=vec4(col,1.);
    }
   `}),u=new Ue(l,h);u.position.set(72,0,-147),u.name="\u677E\u5F71",n.add(u)}function Pp(){let t=new Float32Array(1048576),i=new Uint8Array(1024*1024*4),s=907144,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=2*Math.PI;function a(f,d,g,v,m,p=0){let x=r()*o,_=.64+r()*.48,y=Math.cos(x),S=Math.sin(x);for(let M=Math.floor(d-g*1.22);M<=d+g*1.22;M++)for(let A=Math.floor(f-g*1.22);A<=f+g*1.22;A++){let C=((A-f)*y+(M-d)*S)/g,w=((M-d)*y-(A-f)*S)/(g*_),b=C*C+w*w+.078*Math.sin(C*8+x)*Math.cos(w*7-x)+.046*Math.sin(w*13+C*5);if(b>1)continue;let P=(A&1023)+(M&1023)*1024,D=v*(p?.84+.16*b:Math.sqrt(1-b));if(D<t[P])continue;let F=p?.68+.4*b+.12*Math.sin(b*17):1;t[P]=D;for(let V=0;V<3;V++)i[4*P+V]=m[V]*F}}let c=[[49,75,96],[65,97,105],[72,126,117],[80,132,112],[104,143,110]],l=[[238,137,105],[248,197,124],[215,137,159],[141,180,119],[172,142,200]],h=f=>f[Math.floor(r()*f.length)];for(let f=0;f<48;f++){let d=r()*1024,g=r()*1024,v=28+r()**2*66;for(let m=0;m<57;m++){let p=r()*o,x=r(),_=d+v*x*Math.cos(p),y=g+v*.7*x*Math.sin(p),S=2+v*(.035+.32*r()**2)*(1.3-x);a(_,y,S,Math.min(.83,S*.025+.05),h(c))}}for(let f=0;f<9400;f++){let d=r()*1024,g=r()*1024,v=Math.floor(d)+Math.floor(g)*1024,m=t[v];if(!m){r()<.4&&a(d,g,1+r()**3*4,.035+r()*.06,h(c));continue}if(r()>.095){a(d,g,1+r()*4,m+.028,h(c));continue}let p=h(l),x=Math.min(.96,m+.16);if(r()<.54)for(let _=0;_<10;_++){let y=r()*o,S=r()*10;a(d+S*Math.cos(y),g+S*Math.sin(y),3+r()*6,x+.004*_,p,1)}else{let _=function(y,S,M,A){for(let C=0;C<4;C++)y+=Math.cos(M)*A*.52,S+=Math.sin(M)*A*.52,a(y,S,A,x+.04-A*.01,p,1);if(A>1.1)for(let C of[-1,1])_(y,S,M+C*(.28+.55*r()),A*.66)};for(let y=0;y<6;y++)_(d,g,y*1.047+r()*.4,2.65)}}for(let f=0;f<1024*1024;f++){let d=t[f],g=t[f-2&1024*1024-1],v=t[f-2*1024&1024*1024-1],m=Math.max(.42,Math.min(1.45,.95+(2*d-g-v)*1.24+.24*(r()-.5)));for(let p=0;p<3;p++)i[f*4+p]=Math.min(255,m*i[f*4+p]);i[f*4+3]=Math.min(255,Math.round(255*d))}let u=new un(i,1024,1024);return u.wrapS=u.wrapT=Rt,u.magFilter=yt,u.minFilter=Ft,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,u}function p_(){let t=new Uint8Array(262144),i=new Float32Array(65536),s=i.slice(),r=i.slice(),o=i.slice(),a=112993,c=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=Math.PI*2,h=104,u=new Float32Array(256),f=u.slice();for(let v=0;v<256;v++)u[v]=Math.sin(l*v/256),f[v]=Math.cos(l*v/256);for(let v=0;v<h;v++){let m=4+c()*11,p=(c()+c()-1)*1.62,x=Math.round(Math.sin(p)*m),_=Math.round(Math.cos(p)*m),y=Math.floor(256*c()),S=Math.sqrt(2/h);for(let M=0,A=0;M<256;M++)for(let C=0,w=M*_+y;C<256;C++,A++,w+=x){let b=f[w&255]*S/10;i[A]+=x*b,s[A]+=_*b,r[A]+=u[w&255]*S}}for(let v=0;v<256;v++)for(let m=0;m<256;m++){let p=m+256*v,x=(m+1&255)+256*v,_=p+256&65535,y=x+256&65535;for(let S=0;S<1;S+=.25){let M=i[p]*(1-S)+i[_]*S,A=s[p]*(1-S)+s[_]*S,C=i[x]*(1-S)+i[y]*S,w=s[x]*(1-S)+s[y]*S;for(let b=0;b<1;b+=.25){let P=m+b+6.5*(M*(1-b)+C*b),D=v+S+6.5*(A*(1-b)+w*b),F=Math.floor(P),V=Math.floor(D),G=P-F,H=D-V,te=(V&255)*256,K=(V+1&255)*256,se=F&255,he=F+1&255;o[te+se]+=(1-G)*(1-H),o[te+he]+=G*(1-H),o[K+se]+=(1-G)*H,o[K+he]+=G*H}}}let d=v=>Math.max(0,Math.min(255,Math.round(127.5+36*v)));for(let v=0;v<65536;v++)t[4*v]=d(i[v]),t[4*v+1]=d(s[v]),t[4*v+2]=d(r[v]),t[4*v+3]=Math.min(255,o[v]*3.8);let g=new un(t,256,256);return g.wrapS=g.wrapT=Rt,g.magFilter=yt,g.minFilter=Ft,g.generateMipmaps=!0,g.anisotropy=4,g.needsUpdate=!0,g}function m_(){let n=pt?202:404,e=pt?288:640,t=new St,i=new Float32Array((n+1)*e*3),s=new Uint32Array(n*e*6);for(let r=0;r<=n;r++){let o=3*(Math.exp(9.4*r/n)-1);for(let a=0;a<e;a++){let c=a*Math.PI*2/e,l=r*e+a,h=r*e+(a+1)%e;i[3*l]=o*Math.cos(c),i[3*l+2]=o*Math.sin(c),r<n&&(s[6*l]=l,s[6*l+1]=h,s[6*l+2]=h+e,s[6*l+3]=l,s[6*l+4]=h+e,s[6*l+5]=l+e)}}return t.setAttribute("position",new Mt(i,3)),t.setIndex(new Mt(s,1)),t}var Dp=`
uniform sampler2D wind;
uniform float clockTime;
varying vec3 point;
mat2 spin(float angle) {
  float s = sin(angle), c = cos(angle);
  return mat2(c,s,-s,c);
}
vec3 band(vec2 p, float angle, float width, float speed, float strength) {
  mat2 m = spin(angle);
  vec2 uv = (m*p-vec2(0.0,speed*clockTime))/width;
  vec3 w = (texture2D(wind,uv).rgb-0.5)*7.08333;
  return vec3(w.xy*m, w.z*width/62.832)*strength;
}
vec3 swell(vec2 p, vec2 k, float a, float phase) {
  float t = dot(p,k)-sqrt(9.81*length(k))*clockTime + phase;
  return vec3(k*cos(t),sin(t))*a;
}
vec3 tide(vec2 p) {
  vec3 sum = swell(p, vec2(0.165,0.386),0.029,0.3);
  sum += swell(p, vec2(-0.280,0.605),0.018,2.8);
  sum += swell(p, vec2(0.252,0.063),0.039,4.2);
  sum += swell(p, vec2(0.635,0.804),0.007,1.7);
  return sum;
}
`,g_=Dp+`
void main() {
  vec2 p = position.xz + cameraPosition.xz;
  float dist = length(position.xz);
  float h = tide(p).z * (1.0-smoothstep(60.,260.,dist));
  h += band(p,0.42,29.0,1.93,0.016).z * (1.0-smoothstep(12.,48.,dist));
  point = vec3(p.x,h,p.y);
  gl_Position = projectionMatrix * viewMatrix * vec4(point,1.0);
}`,v_=Dp+`
uniform sampler2D mirror;
uniform sampler2D reef;
uniform mat4 projectMirror;

vec3 landscape(vec3 ray) {
  ray.y = max(0.0004, ray.y);
  vec4 clip = projectMirror * vec4(ray,0.);
  vec2 uv = clip.xy/clip.w;
  vec2 border = min(uv,1.-uv);
  vec3 colour = texture2D(mirror,clamp(uv,0.001,0.999),-.65).rgb;
  vec3 sky = mix(vec3(0.99,0.815,0.78),vec3(0.435,0.705,0.94),smoothstep(0.,0.45,ray.y));
  return mix(sky,colour,smoothstep(-0.05,0.012,min(border.x,border.y)));
}

float shelf(vec2 p) {
  // Sand tongues, separated by deeper tidal channels along the flight path.
  vec2 bend=texture2D(wind,p*.0033).rg-.5;
  p+=bend*12.+(texture2D(wind,p*.014).rg-.5)*2.2;
  float a=length(spin(.36)*(p-vec2(-12.,5.))*vec2(.040,.095));
  float b=length(spin(-.66)*(p-vec2(10.,-20.))*vec2(.025,.092));
  float c=length(spin(.50)*(p-vec2(21.,-69.))*vec2(.020,.053));
  float d=length(spin(-.64)*(p-vec2(-42.,-121.))*vec2(.019,.048));
  float e=length(spin(.68)*(p-vec2(-138.,-171.))*vec2(.021,.045));
  float f=length((p-vec2(72.,-147.))*vec2(.029,.041));
  return min(min(min(a,b),min(c,d)),min(e,f));
}
vec3 shallows(vec3 incident,vec3 normal) {
  float t = clockTime;
  vec2 p = point.xz;
  vec3 deep=vec3(.125,.295,.535);
  if(abs(p.x)>245.||p.y>90.||p.y< -278.)return deep;
  float edge=shelf(p);
  if(edge>2.03)return deep;
  vec3 ray = refract(incident,normal,0.75);
  vec2 slope=ray.xz/max(-ray.y,.3);
  float depth=.84+7.2*smoothstep(.22,1.99,edge);
  vec2 floorP=p+slope*(depth+point.y);
  vec2 warp=texture2D(wind,floorP*.005).rg-.5;
  vec2 drift=texture2D(wind,floorP*.00154).rg-.5;
  vec2 base=spin(.47)*(floorP+drift*11.+warp*2.2)/27.;
  float growth=smoothstep(.06,.48,edge)*(1.-smoothstep(1.,1.67,edge));
  growth*=.44+.56*smoothstep(-.2,.1,drift.y+.45*warp.x);
  float relief=texture2D(reef,base,1.85).a*growth;
  vec2 uv=base-spin(.47)*slope*(.63*relief/27.);
  vec4 rock=texture2D(reef,uv,-.32);
  float rockMask=smoothstep(.002,.10,rock.a)*growth;
  depth=max(.56,depth-.68*rock.a*growth);
  vec2 bent=texture2D(wind,floorP*.045+vec2(0.,.008*t)).rg-.5;
  vec2 q=floorP+bent*.31+vec2(-.29,-.47)*depth;
  float c1 = texture2D(wind,q*0.122-vec2(.027,.04)*t).a;
  float c2 = texture2D(wind,spin(-.88)*q*0.173+vec2(.034,-.022)*t).a;
  float caustic = 1.2*c1*c2 + 0.27*(c1+c2);
  float sand = texture2D(wind,floorP*.023).b;
  float ripples = texture2D(wind,spin(.65)*floorP*.43).b;
  float ripple=sin(dot(floorP,vec2(5.,17.))+4.*sand+1.5*ripples);
  vec3 bed=vec3(.925,.943,.809)*(.93+.22*(sand-.5)+.1*(ripples-.5)+.027*ripple);
  float shadow=texture2D(reef,uv-vec2(.003,.006),2.6).a;
  bed*=1.-growth*shadow*.82;
  bed=mix(bed,rock.rgb,rockMask);
  bed+=vec3(.59,.58,.46)*(caustic-.185)*(.62+.44*bed.g);
  float path=depth/max(.58,-ray.y);
  vec3 attenuation=exp(-path*vec3(.81-.26*rockMask,.168,.118));
  vec3 water=mix(vec3(.018,.747,.822),vec3(.016,.39,.667),smoothstep(1.4,6.4,depth));
  vec3 surf=mix(water,bed,attenuation);
  return mix(surf,deep,smoothstep(4.1,8.,depth));
}

void main() {
  vec3 incident = normalize(point-cameraPosition);
  vec2 p = point.xz;
  float dist = length(p-cameraPosition.xz);
  vec3 longWave = tide(p);
  vec2 slope = longWave.xy*(1.0-smoothstep(65.,300.,dist));
  vec2 distortion = slope*0.72;
  slope += band(p,0.42,29.,1.93,0.016).xy;
  slope += band(p+distortion,-0.57,14.53,1.31,0.013).xy;
  slope += band(p+distortion,0.28,5.74,0.85,0.011).xy;
  float breeze = smoothstep(0.18,0.87,texture2D(wind,p*.0045-vec2(.005,.009)*clockTime).b);
  vec2 capillary = band(p+distortion,1.02,2.85,.54,0.013).xy
                 + band(p+distortion,-.31,1.18,.34,0.009).xy
                 + band(p+distortion,.44,.60,.275,0.007).xy;
  slope += capillary*(.38+.91*breeze);
  slope *= .81-.29*smoothstep(.63,.985,1.+incident.y);
  vec3 normal = normalize(vec3(-slope.x, 1., -slope.y));
  float facing = clamp(dot(-incident,normal),0.,1.);
  vec3 ray = reflect(incident,normal);
  vec3 reflection = landscape(ray);
  vec3 transmitted = shallows(incident, normal);
  float fresnel = .065 + .84*pow(1.-facing,3.3);
  // Interleaved cool troughs and warm crests in raking light.
  vec3 colour = sqrt(mix(transmitted*transmitted, reflection*reflection, fresnel));
  colour *= 1.0+clamp(dot(slope,incident.xz)*1.24,-.09,.12);

  vec3 sun = normalize(vec3(-.465,.22,-1.));
  vec2 err = vec2(ray.x*sun.z-ray.z*sun.x,ray.y-sun.y);
  vec2 footprint = min(vec2(.024), fwidth(err)*.31);
  vec2 variance = vec2(.000026,.000036) + footprint*footprint;
  float disk = exp(-0.5*dot(err/variance,err))*0.0000306/sqrt(variance.x*variance.y);
  float glow = exp(-dot(err*vec2(630.,220.),err));
  float radiance = exp(-dot(err*vec2(92.,52.),err));
  float front = smoothstep(.60,.92,dot(ray,sun));
  colour += front*(vec3(1.,.65,.34)*(disk*3.5+.19*glow+.085*radiance));
  // Fine glints from the steep faces of capillary waves.
  vec2 sparkle=err+vec2(.53,2.2)*capillary;
  float pin=exp(-dot(sparkle*vec2(28000.,11800.),sparkle));
  colour+=vec3(.80,.62,.408)*pin*front*smoothstep(.06,.14,-incident.y);
  colour = mix(colour,vec3(.81,.795,.848),smoothstep(2100.,24000.,dist)*.74);
  gl_FragColor = vec4(colour,1.);
}`;function Up(n,e,t){let i={mirror:{value:e},projectMirror:{value:t},wind:{value:p_()},reef:{value:Pp()},clockTime:{value:0}},s=new ze({vertexShader:g_,fragmentShader:v_,uniforms:i}),r=new Ue(m_(),s);return r.frustumCulled=!1,r.name="A morning tide",n.add(r),{mesh:r,update(o){i.clockTime.value=o}}}function Np(n){let e=new En,t=new qt(43,1,.13,8e4),i=new Gt(2,2,{generateMipmaps:!0,minFilter:Ft}),s=new nt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r=new nt,o=new U,a=Ep(e,n),c=Cp(e),l=Rp(e),h=Up(e,i.texture,r);Ip(e);function u(f,d,g,v,m=d){i.setSize(Math.ceil(g*.8),Math.ceil(v*.8)),a(m),c(d),l(d),h.update(d),t.aspect=f.aspect,t.fov=Math.min(120,f.fov*1.27),t.position.copy(f.position),t.position.y*=-1,f.getWorldDirection(o),o.y*=-1,t.lookAt(o.add(t.position)),t.updateProjectionMatrix(),t.updateMatrixWorld(),r.copy(s).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse),h.mesh.visible=!1,n.setRenderTarget(i),n.render(e,t),h.mesh.visible=!0}return{scene:e,prepare:u}}var Io=[[0,0,-.39,.42,1201325,4438769,14743039,4616124,16774894,16774619],[44,.04,-.37,.39,1529515,5094896,14874111,4879803,16774894,16773070],[65,.17,-.27,.255,1987755,6404075,16773082,5857182,16773076,16768148],[78,.35,-.15,.122,2376600,8628699,16758636,6838678,16765833,16756805],[89,.58,-.085,.052,2502268,11696817,16749681,6768775,16750950,16742709],[98,.74,-.14,.012,2171749,9856167,16745349,4666995,16742802,16737861],[106,.85,-.15,-.038,1055064,6314149,16750249,3420776,15628700,16744548],[116,.96,-.14,-.082,661324,3688590,11633841,2238805,9598631,15692414],[126,1,-.14,-.11,528956,2111864,6649001,1581638,5793440,10054828]],Lp=["zenith","azure","hazeColor","shade","lit","glow"],Fp=Io.map(n=>n.slice(4).map(e=>new U(e>>16,e>>8&255,e&255).divideScalar(255)));function kp(n,e){let t={sunDir:{value:new U},dusk:{value:0},wind:{value:0},cloud:e};for(let o of Lp)t[o]={value:new U};let i=new ze({uniforms:t,side:Yt,depthWrite:!1,vertexShader:`
    varying vec3 dir;
    void main(){
      dir=position;
      gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
    }`,fragmentShader:`
   precision highp sampler3D;
   uniform sampler3D cloud;
   uniform vec3 zenith,azure,hazeColor,sunDir,glow,lit,shade;
   uniform float dusk,wind;
   varying vec3 dir;
   float n(vec3 p){return texture(cloud,p/64.).r;}
   float hash(vec2 uv){vec3 p=fract(uv.xyx*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
   float ridge(vec2 p){
     return .51*n(vec3(p,12.))+.27*n(vec3(p*2.14,22.))+.14*n(vec3(p*4.4,6.))+.08*n(vec3(p*9.,45.));
   }
   // A glaciated massif behind the weather layer. Trace broken snow lines
   // across radial gullies on either side of the summit.
   vec3 divide(vec3 sky,vec3 d){
     if(d.z>-.5||d.y>.28||dusk>.38)return sky;
     vec2 q=d.xy/-d.z;
     q.x+=.092+cameraPosition.x*.00016;
     float fac=1.+cameraPosition.z*.00014;
     q.y=q.y*fac+cameraPosition.y*.00014;
     float x=q.x*fac;
     float f=ridge(vec2(x*32.,12.7))-.5;
     float h=max(.196-.64*abs(x),max(.147-abs(x+.147)*.57,.126-abs(x-.17)*.55));
     h=max(h,.062+.035*sin(17.*x))+f*.078+(ridge(vec2(163.*x,1.))-.5)*.021;
     if(q.y>h)return sky;
     float u=x+sign(x)*q.y*.52+.011*f;
     vec2 g=vec2(u*113.,q.y*28.);
     float r=ridge(g+vec2(5.*ridge(g*.22),0.));
     float crags=ridge(g*3.36)-.5;
     float slope=smoothstep(.39,.63,r-.056*sign(x)+crags*.18);
     float ice=smoothstep(.085,.113,q.y-.12*(r-.5)+.06*crags);
     vec3 col=mix(vec3(.27,.405,.66),vec3(.60,.755,.93),ice);
     col=mix(col,mix(vec3(.59,.74,.9),vec3(1.04,1.01,.965),ice),slope);
     col+=.115*crags;
     return mix(sky,col,.86*smoothstep(.0,.132,q.y)*(1.-smoothstep(.14,.38,dusk)));
   }
   void main(){
     vec3 d=normalize(dir);
     float a=max(d.y,0.);
     vec3 c=mix(hazeColor,azure,1.-exp(-a*6.4));
     c=mix(c,zenith,smoothstep(.03,.98,pow(a,.81)));
     float ds=length(d-sunDir);
     float gold=smoothstep(.14,.6,dusk);
     float blue=smoothstep(.75,1.,dusk);
     float warm=exp(-ds*1.95);
     c+=glow*warm*(.082+.06*gold)*(1.-blue);
     if(a>.002){
       vec3 p=vec3(d.xz/(a+.046),1.);
       p.xy-=vec2(wind*.004,-wind*.0014);
       p.xy*=vec2(1.1,4.3);
       p.z+=wind*.006;
       float w=n(p*.46);
       p.y+=w*1.8;
       float thread=n(p)*.53+.24*n(p*2.21)+.138*n(p*5.1)+.092*n(p*10.2);
       float high=smoothstep(.46,.81,thread)*smoothstep(.26,.63,w)*smoothstep(.01,.12,a);
       c=mix(c,lit+glow*warm*.21,high*(.58+.34*gold-.52*blue));
       if(blue>.0){
         vec2 u=d.xy/(1.5-d.z)*310.;
         float k=hash(floor(u));
         c+=vec3(.94,.91,1.)*smoothstep(.993,1.,k)*exp(-60.*dot(fract(u)-.5,fract(u)-.5))*blue*smoothstep(.05,.52,a);
       }
     }
     c=divide(c,d);
     c+=glow*(.21*exp(-ds*6.1)+.52*exp(-ds*22.))*(1.-blue);
     float disc=mix(.016,.036,gold);
     c=mix(c,vec3(1.,1.,1.)-vec3(0.,.0,.065)*gold,1.-smoothstep(disc-.0018,disc+.0018,ds));
     gl_FragColor=vec4(c,1.);
   }`}),s=new Ue(new Xt(1,36,24),i);s.frustumCulled=!1,s.renderOrder=8,n.add(s);function r(o,a){let c=1;for(;c<Io.length-1&&o>Io[c][0];)c++;let l=Io[c-1],h=Io[c],u=je.clamp((o-l[0])/(h[0]-l[0]),0,1),f=u*(.63+.37*u*(3-2*u));t.wind.value=a,t.dusk.value=je.lerp(l[1],h[1],f),t.sunDir.value.set(je.lerp(l[2],h[2],f),je.lerp(l[3],h[3],f),-1).normalize(),Lp.forEach((d,g)=>t[d].value.lerpVectors(Fp[c-1][g],Fp[c][g],f))}return r(0,0),{env:t,update:r}}var{sin:Be,cos:gt,sqrt:zs,abs:Os,exp:Dr,PI:fu}=Math,bn=2*fu,zn=U,ls=je.smoothstep;function Po(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function x_(){let n=Po(7218),e=new Uint8Array(256*256*4);for(let i=0;i<e.length;i++)e[i]=n()*256;let t=new un(e,256,256);return t.wrapS=t.wrapT=Rt,t.minFilter=Ft,t.magFilter=yt,t.generateMipmaps=t.needsUpdate=!0,t}function y_(){let n=Po(82),e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d");t.scale(1,1);for(let s=0;s<16;s++){if(t.save(),t.translate(128+256*(s%4),128+256*Math.floor(s/4)),t.beginPath(),t.rect(-127,-127,254,254),t.clip(),s<8)for(let r=0;r<25;r++){let o=r*2.4+n(),a=zs(n())*91,c=a*gt(o),l=a*Be(o);for(let h=0;h<22;h++){let u=n()*bn,f=n()*24,d=c+f*gt(u),g=l+f*Be(u),v=Math.min(255,194+58*n()-.33*g-17*(h<5));t.beginPath(),t.ellipse(d,g,4+5*n(),7+8*n(),o-n()*1.3,0,bn),t.fillStyle="rgb("+[v,v+2,v+8]+")",t.fill()}}else for(let r=0;r<72;r++){let o=(n()-.5)*216,a=115-132*n(),c=o+45*(n()-.5),l=a-43-n()*72;if(t.beginPath(),t.moveTo(o,126),t.lineTo(c,l),t.lineTo(o+8,126),t.fillStyle="rgb("+[74+n()*66,115+115*n(),34+n()*64]+")",t.fill(),s>10&&r%6===0){let h=["#ffc4b7","#fff2d2","#fff8f4","#ffdd73","#f6bfff"][s-11];for(let u=0;u<5;u++)t.fillStyle=h,t.beginPath(),t.ellipse(c+gt(u*1.257)*6,l+Be(u*1.257)*6,7,4,u*1.257,0,bn),t.fill();t.fillStyle="#ffb344",t.beginPath(),t.arc(c,l,4,0,bn),t.fill()}}t.restore()}let i=new oi(e);return i.anisotropy=4,i}var Op=`
  uniform vec3 hazeColor,sunDir;
  uniform float dusk;
  vec3 weather(vec3 c,float dist,float direct){
    vec3 pink=mix(vec3(1.),vec3(1.12,.71,.54),smoothstep(.17,.6,dusk));
    pink=mix(pink,vec3(.83,.55,.65),smoothstep(.63,.95,dusk));
    vec3 shadow=mix(vec3(1.),vec3(.77,.57,.76),smoothstep(.07,.66,dusk));
    shadow=mix(shadow,vec3(.215,.239,.405),smoothstep(.64,1.,dusk));
    c*=mix(shadow,pink,direct*(1.-smoothstep(.74,1.,dusk)));
    c+=vec3(.052,.041,.089)*dusk;
    float fog=1.-exp(-max(dist-15.,0.)*.0018);
    return mix(c,hazeColor,fog);
  }`,__=`
  attribute vec3 info;
  varying vec3 P,N,params;
  void main(){
    P=position;N=normal;params=info;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
  }`,w_=Op+`
  varying vec3 P,N,params;
  uniform sampler2D soil;
  vec4 grain(vec2 q){return texture2D(soil,(q+.5)/256.);}
  void main(){
    vec3 n=normalize(N);
    float dist=length(cameraPosition-P);
    float kind=params.x;
    vec2 u=vec2(P.x*.81+P.z*.63+P.y*.14,P.y-.16*P.x+.08*P.z);
    vec4 strata=grain(P.xz*.21+u*vec2(.084,.17));
    u+=vec2(.82,1.6)*(strata.xy-.5);
    if(kind>1.5)u=vec2(.41*P.x+P.z,.095*P.y);
    vec4 ridge=grain(u*vec2(.56,.19));
    vec4 ripple=grain(u*vec2(3.,.84)+ridge.rg*.9);
    vec4 flake=grain(P.xz*3.+u*4.4);
    float grit=dot(vec3(.49,.29,.22),vec3(ridge.g,ripple.r,flake.b));
    n=normalize(n+.32*(ridge.rgb-.5)+.14*(ripple.rgb-.5));
    float raw=dot(n,sunDir);
    float direct=smoothstep(-.08,.38,raw);
    float slope=smoothstep(-.25,.89,n.y);
    float creases=abs(.51-ridge.g*.65-.23*ripple.b-.13*flake.b);
    vec3 warm=mix(vec3(.292,.28,.334),vec3(.78,.682,.508),grit);
    vec3 cold=mix(vec3(.16,.18,.304),vec3(.557,.54,.63),grit);
    vec3 rock=mix(cold,warm,.14+direct*.86);
    rock*=.70+.25*slope+.16*raw+.15*flake.a+.13*strata.g;
    rock*=mix(.73,1.,smoothstep(.004,.043,creases));
    float edge=params.y+.41*(strata.b-.47)+.27*(ridge.a-.5)+.17*(ripple.a-.5);
    float moss=smoothstep(.33,.67,.5*slope+.33*ridge.b+.23*ripple.b)*smoothstep(-.04,.6,edge);
    moss=max(moss,smoothstep(.7,.93,edge+.21*grit));
    if(kind>.93)moss=1.;
    vec2 q=P.xz*.185+vec2(0.,P.y*.23);
    float patches=grain(q).r+.38*grain(q*4.5).b+.13*flake.g;
    vec3 meadow=mix(vec3(.132,.437,.32),vec3(.66,.793,.208),smoothstep(.09,1.32,patches));
    meadow=mix(meadow,vec3(.93,.855,.432),.31*smoothstep(.85,1.27,patches));
    meadow*=mix(vec3(.37,.63,.73),vec3(1.06,1.02,.92),.13*raw+.87*direct);
    meadow+=.075*(grit-.37);
    meadow*=mix(vec3(.46,.74,.91),vec3(1.),smoothstep(.42,.91,edge));
    vec3 color=mix(rock,meadow,moss);
    if(kind>1.5){
      float stripes=grain(u*vec2(5.,1.7)+ripple.rr*vec2(.47,1.)).g;
      color=mix(vec3(.145,.109,.18),vec3(.64,.384,.245),.16+direct*.36+.23*grit+.25*stripes);
      color+=.125*smoothstep(.46,.92,ridge.a)*slope;
    }
    color*=mix(vec3(.37,.49,.64),vec3(1.),params.z);
    color+=vec3(.024,.032,.061)*(1.-direct);
    gl_FragColor=vec4(weather(color,dist,direct),1.);
  }`,b_=`
  uniform float breeze;
  attribute vec4 stem;
  attribute vec4 data;
  varying vec2 vUv;
  varying vec3 tint;
  varying float distance0,light0,grassy;
  void main(){
    vec3 anchor=stem.xyz;
    float size=stem.w;
    float type=data.w;
    grassy=step(7.5,type);
    float w=.065*size*sin(dot(anchor,vec3(.43,.31,.67))-1.28*breeze)+.03*size*cos(2.9*breeze-.8*anchor.z);
    vec4 eye=viewMatrix*vec4(anchor,1.);
    distance0=length(eye.xyz);
    vec2 v=position.xy;
    if(grassy>.5){
      vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
      vec3 p=anchor+right*v.x*size*1.33+vec3(w*uv.y,uv.y*size,.45*w*uv.y);
      eye=viewMatrix*vec4(p,1.);
    }else{
      eye.xy+=v*vec2(1.25,.86)*size+vec2(w,.36*w);
    }
    vUv=(vec2(mod(type,4.),3.-floor(type*.25))+uv*.988+.006)/4.;
    tint=data.xyz;
    light0=smoothstep(.21,.66,tint.g);
    gl_Position=projectionMatrix*eye;
  }`,M_=Op+`
  uniform sampler2D flora;
  varying vec2 vUv;
  varying vec3 tint;
  varying float distance0,light0,grassy;
  void main(){
    vec4 p=texture2D(flora,vUv,-.42);
    if(p.a<.34)discard;
    vec3 c=tint*p.rgb;
    if(grassy>.5)c*=1.+.45*smoothstep(.35,.66,p.b);
    gl_FragColor=vec4(weather(c,distance0,light0),smoothstep(.33,.74,p.a));
  }`;function du(n,e,t=S_(globalThis.matchMedia?.("(pointer:coarse)").matches)){let i={value:0},s=new ze({uniforms:{...e,soil:{value:x_()}},vertexShader:__,fragmentShader:w_,side:_t}),r=new ze({uniforms:{...e,flora:{value:y_()},breeze:i},vertexShader:b_,fragmentShader:M_,alphaToCoverage:!0});for(let o of t)n.add(new Ue(o,o.isInstancedBufferGeometry?r:s));return o=>{i.value=o}}function S_(n){let e=[],t=new Ts(1,1).attributes.position;function i(s,r,o,a,c,l,h,u="scrub"){let f=Po(h),d=a>25,g=a/58,v=f()*bn,m=u==="oak",p=u==="cedar",x=u==="pine",_=new St,y=[],S=[],M=[],A=[],C=[];function w(B,k,N,J,ee,W){return S.push(J,ee,W),y.push(B,k,N)/3-1}function b(B,k,N,J,ee,W,j,me){A.push(B,k,N,J),C.push(ee,W,j,me)}function P(B,k){for(let N=0;N<k;N++){let J=B+N,ee=B+(N+1)%k;M.push(J,ee,J+k,ee,ee+k,J+k)}}let D=Math.atan2(22,-52);function F(B){let k=1+.096*Be(B*3+v)+.072*Be(B*7-v)+.052*gt(B*11)+.038*Be(19*B+v)+.018*gt(31*B);return p?k*a*(1+.21*gt(2*B-2.34)+.074*Be(4*B)):x?k*a*(1+.23*gt(2*B-.7)-.1*Be(5*B)):m?56.46+(a*k-56.46)*ls(Os(B-D),.1,.32):k*a*(1+.18*gt(2*B-v))}function V(B,k){let N=B-22,J=k+282;return[N*.921-J*.39,Os(.39*N+.921*J)]}function G(B,k){let N=(B-s)/g,J=(k-o)/g,ee=r+g*(6.4*Dr(-81e-5*(N*N+J*J))+1.86*Be(.16*N+v)*gt(.087*J)+1.16*Be(J*.21+N*.09)+.28*Be(.5*N+.24*J));if(p&&(ee+=g*(12*Dr(-((N+17)**2+(J+26)**2)/810)-.11*J+.064*N)),x&&(ee+=g*(8*Dr(-((N-16)**2+(J-11)**2)/570)+.12*N)),m){let[W,j]=V(B,k),me=73.65-.035*W+3.77*ls(j,5.8,9.2)+4.5*ls(W,13,17);ee=me+(ee-me)*Math.max(ls(W,17,29),ls(j,10,18))}return ee}let H=s+(m?-9:p?-15:13)*g,te=o+(p?-21:x?9:-4)*g,K=(B,k)=>l?.99-.77*Dr(-((B-H-5)**2+(k-te-10)**2)/(410*l**2)):1,se=d?n?128:240:60,he=d?n?31:58:12;for(let B=0;B<=he;B++){let k=y.length/3;for(let N=0;N<se;N++){let J=bn*N/se,ee=F(J)*B/he,W=s+ee*gt(J),j=o+ee*Be(J);w(W,G(W,j),j,1,1,K(W,j))}B&&P(k-se,se)}let Ee=p?-.22:x?.09:.18,q=p?.16:x?-.19:-.11,re=p?1.35:x?.65:m?.85:1.12;for(let B=1;B<=he;B++){let k=y.length/3,N=B/he;for(let J=0;J<se;J++){let ee=bn*J/se,W=.19*Be(ee*8+v)+.067*Be(21*ee+1.13)+.053*Be(39*ee)+.03*Be(79*ee),j=ee+.077*Be(7*N+3*ee)*N,me=F(ee)*(1-N)**re*(1+W*ls(N,0,.27)),I=Be(N*26+1.35*Be(ee*4+v)+.45*gt(14*ee+6*N)),fe=Os(Be(23*ee+2.5*Be(8*ee+7*N)+1.7*Be(N*18+ee*3)));me+=g*Be(fu*N)**.64*(1.24*Be(53*N+5*ee)+1.35*Be(18*ee+17*N)+.75*Be(71*ee-11*N)+2.3*I+3*(fe-.65)),m&&Os(ee-D)<.2&&(me=Math.min(me,56.46*(1-N)));let de=G(s+F(ee)*gt(ee),o+F(ee)*Be(ee)),ge=.76-2.54*N+.19*Be(13*ee+v)+.13*Be(29*ee-3*N),ue=.43+.33*(1-N)+.31*W+.19*fe+.1*I;w(s+me*gt(j)+N*a*Ee,de+(r-c-de)*N,o+me*Be(j)+N*a*q,0,ge,ue)}P(k-se,se)}function oe(B,k,N,J,ee,W,j=0){let me=Be(B*1.2+N)*.36;for(let I=0;I<t.count;I++){let fe=t.getX(I),de=t.getY(I),ge=t.getZ(I),ue=.93+.083*Be(fe*32+de*18+ge*20+B)+.07*Be(de*12+N),Ce=de>.52?.52+.47*(de-.52):de,xe=w(B+(fe*ue+de*me)*J,k+(Ce*ue-.53*fe*me)*ee,N+(ge*ue+.17*de)*W,0,j+.32*de,.68+.34*de);M.push(xe)}}for(let B=0;B<(d?105:14);B++){let k=Math.floor(f()*se),N=bn*k/se;if(m&&Os(N-D)<.28)continue;let J=1+Math.floor((.025+.81*f()**1.5)*he),ee=3*((he+J)*se+k),W=y[ee],j=y[ee+1],me=y[ee+2],I=J/he,fe=g*(2.6+5.7*f()),de=Math.min(fe*(.7+f()),.9*c*I+1.8*g);if(oe(W,j,me,fe,de,fe*(.68+.5*f()),.59-1.32*I),d&&B%2===0)for(let ge=0;ge<3;ge++){let ue=(f()-.5)*2*fe,Ce=fe*(.15+.28*f());oe(W+ue*Be(N)+.48*fe*gt(N),j+(f()-.55)*1.6*de,me-ue*gt(N)+.48*fe*Be(N),Ce,.84*Ce,Ce,.44-1.12*I)}}if(d){let B=Po(h+720);for(let k=0;k<3;k++){let N=v+k*2.24,J=(.44+.34*B())*a;if(m&&Os(Math.atan2(Be(N-D),gt(N-D)))<.5)continue;let ee=s+J*gt(N),W=o+J*Be(N),j=r-c*(.65+.27*B());for(let me=0;me<7;me++){let I=(me?.35+1.16*B():2.1+1.4*B())*g;oe(ee+(B()-.5)*9*g,j+(B()-.5)*14*g,W+(B()-.5)*10*g,I,I*(.92+.73*B()),.84*I)}}}if(m){for(let B of[-1,1])for(let k=0;k<18;k++){let N=f()*15,J=B*(7.5+f()*2.5);oe(22+.92*N+.39*J,74.2+f(),-282-.39*N+.92*J,1+f(),1+2.7*f(),1+f(),.7)}for(let B=0;B<9;B++)oe(37+f()*3,75,-294+B*1.68,3,3+f()*2,2,.68)}if(d){let B=n?5200:15900;for(let N=0;N<B;N++){let J=f()*bn,ee=F(J)*zs(f()),W=s+ee*gt(J),j=o+ee*Be(J);if(m&&V(W,j)[0]<17&&V(W,j)[1]<6.7)continue;let me=G(W,j);if(N<110){let fe=g*(.5+2.3*f()**2);oe(W,me-.1,j,fe,fe*.79,fe*.95,.64)}let I=K(W,j)*(.85+f()*.37);b(W,me-.19*g,j,(.63+.82*f())*g,I,I,.93*I,8+Math.floor(f()*8))}let k=Po(517+h);for(let N=0;N<24;N++){let J=bn*(N+.78*k())/24,ee=3+17*k()**1.7;for(let W=0;W<10;W++){let j=J+.145*(k()-.5),me=F(j);if(m&&Os(j-D)<.185)continue;let I=s+me*gt(j),fe=o+me*Be(j),de=G(I,fe),ge=ee*(.16+.93*k()**2),ue=.72+k()*.87,Ce=k()*bn,xe=.5-.5*Be(j+.36);for(let ae=-.8;ae<ge;ae+=.29*ue*(n?1.7:1)){let Ge=Math.max(ae/ge,0),We=Be(ae*.68+Ce),R=g*(.55+.24*We+.06*ae+.32*k()),T=g*ue*(1.16-.57*Ge+.51*Dr(-ae*ae*.15)),L=I+R*gt(j)+g*(.45*Be(ae*.84+Ce)+.103*ae),X=fe+R*Be(j)+g*(.35*gt(ae*.38+Ce)+.29*(k()-.5)),ie=Math.min(1,.1+k()*.21+.19*xe+.43*Dr(-ae*ae*.1)+.07*We);b(L,de-ae*g,X,T,.022+.56*ie,.156+.62*ie,.148+.102*ie,Math.floor(k()*8))}}}}if(l){let J=function(ee,W,j,me,I){let fe=j>1?11:6,de=j>1?10:5,ge=W.clone().sub(ee).normalize(),ue=new zn(.76,0,.64).cross(ge).normalize(),Ce=ge.clone().cross(ue);for(let xe=0;xe<=de;xe++){let ae=xe/de,Ge=y.length/3,We=ee.clone().lerp(W,ae).addScaledVector(I,Be(fu*ae)*B).addScaledVector(ue,Be(bn*ae)*j*.19*B);for(let R=0;R<fe;R++){let T=bn*R/fe,L=(me+(j-me)*(1-ae)**1.47)*B*(1+.17*gt(5*T+ae)),X=We.clone().addScaledVector(ue,L*gt(T)).addScaledVector(Ce,L*Be(T));w(X.x,X.y,X.z,2,0,.76+.19*Be(T*4))}xe&&P(Ge-fe,fe)}},B=l,k=G(H,te)-1*B,N=(ee,W,j)=>new zn(H+ee*B,k+W*B,te+j*B);if(x||p){let ee=function(W,j,me,I,fe){let de=H+W*g,ge=te+j*g,ue=G(de,ge)-.7*g,Ce=new zn(de,ue,ge),xe=me*B,ae=(x?-.083:.023)*xe;function Ge(T){return Ce.clone().add(new zn(xe*I*T+ae*Be(6*T),xe*T,xe*(.038*Be(6*T)+.08*T)))}let We=Ce;for(let T=1;T<=6;T++){let L=Ge(T/6),X=x?2.3:1.5;J(We,L,X*(1.23-(T-1)/6),X*(1.14-T/6),new zn(.18,-.16,.31)),We=L}let R=x?16:27;for(let T=0;T<R;T++){let L=.25+.748*T/(R-1),X=T*2.38+v,ie=(.57+.46*f())*fe*B*(1-L)**(x?.37:.74),$=Ge(L),_e=T===R-1,le=new zn(gt(X)+(x?.31:.04),0,Be(X)),be=$.clone().addScaledVector(le,ie);be.y+=ie*(x?.18:-.16),J($,be,(.37+.68*(1-L))*(x?1:.59),.06,new zn(.35,x?-1.86:-.93,.12));let Re=n?56:94;for(let pe=0;pe<Re;pe++){let Se=f(),Ve=f()*bn,ke=Be(Ve)*zs(Se),Te=gt(Ve)*zs(Se),Je=x?.81+.26*Te:.6+.61*Te,z=(x?.51:.46)*ie+1.45*B,ye=(f()-.44)*(x?.48:.61)-.25*Se,Me=$.clone().lerp(be,Je);Me.x+=z*ke*Be(X),Me.z-=z*ke*gt(X),Me.y+=z*ye+B*(x?1.17:1.3);let Pe=ls(ye*.96+L*.21-.15*Be(X)+f()*.19,-.25,.69),ve=x?.68:.34;b(Me.x,Me.y,Me.z,B*(1.69+2.36*f()+.044*me)*(_e?.73:1),.034+ve*Pe,.156+Pe*(x?.58:.54),.171+Pe*(x?.1:.33),Math.floor(8*f()))}}};x?(ee(0,0,43,.32,27),ee(-6,4,24,-.45,14)):(ee(0,0,48,-.085,19),ee(11,17,34,.03,14),ee(-3,24,24,-.16,11),ee(28,35,17,.06,9))}else{let ee=N(0,-2,0),W=N(-2,13,1);J(ee,W,5.3,2.7,new zn(1,0,1.6));for(let me=0;me<10;me++){let I=me*2.4,fe=H+12*B*gt(I),de=te+12*B*Be(I);J(N(0,5,0),new zn(fe,G(fe,de)-1,de),1.95,.11,new zn(-gt(I),-1.85,-Be(I)))}let j=d?17:9;for(let me=0;me<j;me++){let I=me*2.399+v,fe=me/j,de=(27+f()*6)*zs(1-fe),ge=de*gt(I)-4*fe,ue=19+fe*24+f()*5,Ce=de*Be(I),xe=N(.72*ge,.84*ue,.72*Ce);J(W,xe,1.5+f(),.76,new zn(-ge*.16,2+f()*4,-Ce*.09));for(let ae=0;ae<5;ae++){let Ge=I+ae*2.38,We=ae===0?0:4+f()*3,R=N(ge+We*gt(Ge),ue+f()*5-2,Ce+We*Be(Ge));J(xe,R,.68,.12,new zn(f()*2,-2,1));let T=d?n?54:98:35,L=(4.9+f()*2.1)*B,X=f()*.14;for(let ie=0;ie<T;ie++){let $=f()*bn,_e=2*f()-1,le=zs(1-_e*_e)*gt($),be=zs(1-_e*_e)*Be($),Re=ls(.36*_e-.13*le-.14*be+fe*.36+f()*.22,-.22,.79);b(R.x+L*le,R.y+L*_e*.71,R.z+L*be,(2.7+2.55*f())*B*(d?1:1.6),.047+Re*(.57+X),.196+.63*Re,.183+.13*Re,Math.floor(f()*8))}}}}}if(_.setAttribute("position",new $e(y,3)),_.setAttribute("info",new $e(S,3)),_.setIndex(M),_.computeVertexNormals(),e.push(_),A.length){let B=new fn().copy(new it(1,1));B.setAttribute("stem",new Ut(new Float32Array(A),4)),B.setAttribute("data",new Ut(new Float32Array(C),4)),B.instanceCount=A.length/4,B.boundingSphere=new jt(new zn(s,r,o),a*1.6),e.push(B)}}return i(74,74,-304,58,65,1.25,433,"oak"),i(-94,44,-165,32,36,.54,221,"pine"),i(-196,78,-554,55,72,.91,152,"cedar"),i(-147,64,-523,9,16,0,722),i(187,129,-512,21,26,0,225),i(229,114,-557,7,10,0,733),i(-255,114,-860,24,39,.19,754),i(246,82,-924,20,24,0,618),e}var rc=`
uniform float fallsTime;
uniform vec3 sunDir,hazeColor;
uniform float dusk;
const vec3 edge=vec3(22.,74.,-282.);
const vec3 outwards=vec3(-.921,0.,.390);
const vec3 across=vec3(.390,0.,.921);
vec3 stream(float u,float age,float speed,float lift,float side){
  float a=max(0.,age);
  float f=fallsTime-age;
  float swell=.064*sin(3.9*f+u*1.3)+.036*sin(8.8*f-2.3*u)+.016*cos(16.3*f-4.8*u);
  float push=2.84+.54*sin(u*1.5)+.47*cos(3.*u-.86)+.16*sin(3.65*f+2.1*u);
  float run=min(age,0.)*2.84+(push+speed)*a/(1.+.073*a);
  float y=swell+.15*smoothstep(0.,3.,-age)-4.905*a*a+lift*a;
  float curl=.055*a*a*sin(1.6*u+f*.33)+a*.085*sin(u*4.03+1.2*f);
  float width=u*(1.+.13*smoothstep(.15,2.85,-age)-.035*a)+curl+a*side;
  return edge+vec3(0.,y,0.)+run*outwards+width*across;
}
vec3 tones(vec3 c,float d){
  c*=mix(vec3(1.),vec3(1.1,.814,.735),smoothstep(.1,.62,dusk));
  c*=mix(vec3(1.),vec3(.28,.375,.634),smoothstep(.56,.99,dusk));
  float mist=1.-exp(-.00118*max(d-18.,0.));
  return mix(c,hazeColor,mist);
}
`,T_=rc+`
uniform float veil;
varying vec3 world;
varying vec2 flow;
void main(){
  float age=mix(abs(veil)>.5?0.:-5.55,4.04,uv.y);
  float u=(uv.x-.5)*12.45;
  // The outer lip accelerates clear of the cliff. The inner streams
  // cling to it and drop more steeply. Both are visible in profile.
  float spread=1.03+.52*cos(2.3*u+veil)+.23*sin(5.2*u)+.12*sin(2.2*(fallsTime-age)+u);
  world=stream(u,age,veil*spread,veil*.14,veil*.27*sin(u*.75));
  flow=vec2(u,age);
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,E_=rc+`
varying vec3 world;
varying vec2 flow;
uniform sampler2D swirl;
uniform float veil;
float sm(vec2 p){return texture2D(swirl,p/256.).r;}
void main(){
  float age=flow.y;
  float a=max(age,0.);
  float f=fallsTime-age+.38*veil;
  float freefall=smoothstep(-.08,.53,age);
  float breakup=smoothstep(.62,3.7,a);
  float u=flow.x;
  float eddy=sm(vec2(u*1.41,f*1.37));
  u+=(.052+.43*breakup)*(eddy-.5)+.03*sin(2.5*f+2.*u);
  float broad=sm(vec2(u*1.76,f*2.26+31.));
  float strands=sm(vec2(u*6.3,f*4.2));
  float lace=sm(vec2(u*16.,f*9.3));
  float fine=sm(vec2(u*38.,f*18.6));
  float foam=.36*broad+.29*strands+.22*lace+.13*fine;
  float channel=.48+.18*sin(4.8*u)+.145*cos(1.66*u)+.197*sin(2.73*u+.7);
  float fragility=1.-smoothstep(5.12,6.2,abs(u)+.2*strands);
  float thick=channel*.35+.45*broad+.2*strands;
  float opacity=mix(.97,.36+.64*smoothstep(.17,.43,thick),freefall);
  opacity*=mix(1.,smoothstep(.18,.61,thick+.38*(fine-.5)),breakup);
  opacity*=fragility*(1.-smoothstep(2.45,3.96,a+.68*(eddy-.5)+.43*(strands-.5)));
  if(abs(veil)>.5)opacity*=.61*smoothstep(.02,.43,a)*smoothstep(.32,.66,foam+.14*(channel-.35));
  if(opacity<.02)discard;
  // Thin gaps progressively reveal the cloud volume behind the spray.
  // A zero-alpha depth writer would otherwise cut a hard hole in the fog.
  if(veil==0. && a>2.45){
    float coverage=smoothstep(.02,.48,opacity);
    float threshold=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    if(threshold>mix(1.,coverage,smoothstep(2.45,3.5,a)))discard;
  }
  vec3 eye=cameraPosition-world;
  vec3 N=normalize(cross(dFdx(world),dFdy(world)));
  if(dot(N,eye)<0.)N=-N;
  float incidence=abs(dot(normalize(eye),N));
  float glaze=pow(max(0.,1.-incidence),3.);
  float irradiance=.5+.5*dot(N,sunDir);
  float white=smoothstep(.33,.624,foam+.08*channel+.10*breakup+.05*veil);
  vec3 blue=mix(vec3(.146,.522,.622),vec3(.53,.835,.91),.36+.58*irradiance);
  vec3 clear=mix(vec3(.075,.405,.441),vec3(.505,.867,.946),.57*foam+.52*glaze);
  vec3 water=mix(clear,blue,freefall);
  float crest=smoothstep(-1.,-.05,age)*(1.-smoothstep(.02,.32,a));
  vec3 pearl=mix(vec3(.804,.882,.987),vec3(1.12,1.10,1.04),irradiance);
  // Skylit streams retain an aquamarine core even against white cloud.
  float core=.5+.5*cos(2.76*u+.5*eddy-.37*veil);
  float profile=1.-smoothstep(.13,.7,abs(dot(outwards,normalize(eye))));
  float farStream=max(profile,smoothstep(55.,191.,length(eye)));
  float absorption=mix(.145*core, (.22+.54*core)*(.87-.32*veil),farStream);
  water=mix(water,vec3(.12,.59,.78),absorption);
  water=mix(water,pearl,white*(.20+.77*freefall)*(1.-absorption)+crest*white*.44);
  water+=vec3(1.,.96,.85)*(.07*glaze+.22*smoothstep(.75,.94,lace*.6+fine*.4)+.09*crest);
  gl_FragColor=vec4(tones(water,length(eye)),opacity);
}`,A_=rc+`
attribute vec4 seed;
uniform float vapor;
varying vec2 q;
varying vec4 tint;
void main(){
  float life=mix(3.9,5.8,vapor);
  float t=fract(seed.x+fallsTime/life);
  float a=life*t;
  float u=11.9*(seed.y-.5);
  float speed=(seed.z-.39)*3.45;
  float lift=(seed.w-.35)*4.;
  float side=sin(seed.y*286.4+seed.x*52.)*1.78;
  vec3 p=stream(u,a,speed,lift,side);
  float fade=smoothstep(0.,.048,t)*(1.-smoothstep(.64,.99,t));
  float r=.010+.045*seed.w*seed.w;
  vec3 color=vec3(.921,1.02,1.08);
  if(vapor>.5){
    float late=smoothstep(.1,1.,t);
    p=stream(u,1.+2.65*t,speed*.83,lift*.57,side*1.35);
    p+=vec3(-5.6,1.6,2.5)*late+vec3(4.*sin(.58*a+seed.x*79.),2.3*cos(seed.x*54.+a),4.*sin(2.03*seed.y+a))*late;
    r=(1.96+seed.z*4.95)*(.45+late);
    color=vec3(.82,.934,1.01);
    fade*=.087*smoothstep(.05,.37,t);
  }else{
    float glint=pow(max(0.,sin(fallsTime*4.7+seed.y*321.2)),16.);
    r*=1.+glint;
    color+=vec3(.34,.27,.14)*glint;
    fade*=.88;
  }
  vec4 mv=viewMatrix*vec4(p,1.);
  float d=length(mv.xyz);
  q=position.xy;
  vec2 s=q*r;
  if(vapor<.5)s.y*=1.1+.57*a;
  mv.xy+=s;
  tint=vec4(tones(color,d),fade*smoothstep(.06,1.2,-mv.z));
  gl_Position=projectionMatrix*mv;
}`,C_=`
varying vec2 q;
varying vec4 tint;
uniform float vapor;
void main(){
  float k=max(0.,1.-dot(q,q));
  float a=mix(smoothstep(.0,.73,k),k*k*k,vapor);
  gl_FragColor=vec4(tint.rgb,tint.a*a);
}`,R_=`
varying vec2 arc;
varying vec3 world;
void main(){
  arc=position.xy;
  world=vec3(6.,21.,-273.)+vec3(.774,0.,.633)*arc.x+vec3(0.,arc.y+20.,0.);
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,I_=rc+`
uniform sampler2D swirl;
varying vec2 arc;
varying vec3 world;
void main(){
  vec2 p=arc+vec2(0.,20.);
  float dist=length(p)-23.;
  float mist=texture2D(swirl,arc*.0013+vec2(.0,fallsTime*.0012)).r;
  float wet=1.-smoothstep(6.,22.,abs(arc.x-2.)+1.6*(mist-.5));
  float light=smoothstep(-.08,.77,sin(.28*fallsTime-2.66)+.23*sin(.67*fallsTime));
  vec3 tint=mix(vec3(.73,.59,1.),vec3(.39,.85,1.),smoothstep(-1.4,-.4,dist));
  tint=mix(tint,vec3(.62,1.,.72),smoothstep(-.56,.12,dist));
  tint=mix(tint,vec3(1.,.925,.454),smoothstep(.0,.55,dist));
  tint=mix(tint,vec3(1.,.445,.389),smoothstep(.51,1.23,dist));
  float a=wet*light*exp(-.53*dist*dist)*(.12+.17*mist)*(1.-smoothstep(.12,.55,dusk));
  vec3 v=cameraPosition-world;
  a*=smoothstep(.2,.82,dot(normalize(v),vec3(-.633,0.,.774)))*smoothstep(3.,12.,length(v));
  gl_FragColor=vec4(tint,a);
}`;function zp(n,e){let t=new At;t.name="\u8679\u306E\u3057\u305A\u304F",n.add(t);let i=23786,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=new Uint8Array(256*256);for(let h=0;h<r.length;h++)r[h]=s()*256;let o=new un(r,256,256,dn);o.wrapS=o.wrapT=Rt,o.magFilter=yt,o.minFilter=Ft,o.generateMipmaps=!0,o.needsUpdate=!0;let a={value:0},c={...e,fallsTime:a,swirl:{value:o}};function l(h,u,f,d,g){let v=new ze({vertexShader:u,fragmentShader:f,uniforms:{...c,...d},side:_t,transparent:!0,depthWrite:d.veil?.value===0});v.forceSinglePass=!0;let m=new Ue(h,v);h.boundingSphere=new jt(new U(17,39,-279),64),m.renderOrder=g,t.add(m)}for(let h of[-1,0,1])l(new it(1,1,104,h?86:160),T_,E_,{veil:{value:h}},1+h);for(let h of[0,1]){let u=h?175:4600,f=new fn().copy(new it(2,2)),d=Float32Array.from({length:4*u},s);f.setAttribute("seed",new Ut(d,4)),f.instanceCount=u,l(f,A_,C_,{vapor:{value:h}},h?3:4)}return l(new it(46,28),R_,I_,{},5),h=>{a.value=h}}function Bp(n){return()=>((n=Math.imul(1664525,n)+1013904223|0)>>>0)/4294967296}function P_(){let t=new Uint8Array(2048e3),i=Bp(7853),s=Float32Array.from({length:8**3*3},()=>.06+.88*i()),r=0;for(let a=0;a<80;a++)for(let c=0;c<80;c++)for(let l=0;l<80;l++){let h=l/10,u=c/10,f=a/10,d=4,g=4;for(let v=(f|0)-1;v<=(f|0)+1;v++)for(let m=(u|0)-1;m<=(u|0)+1;m++)for(let p=(h|0)-1;p<=(h|0)+1;p++){let x=((v&7)*64+(m&7)*8+(p&7))*3,_=(p+s[x]-h)**2+(m+s[x+1]-u)**2+(v+s[x+2]-f)**2;_<d?(g=d,d=_):_<g&&(g=_)}t[r++]=Math.max(0,255-233*Math.sqrt(d)),t[r++]=Math.min(255,(Math.sqrt(g)-Math.sqrt(d))*280),t[r++]=0,t[r++]=255}let o=new Zn(t,80,80,80);return o.wrapS=o.wrapT=o.wrapR=Rt,o.generateMipmaps=!0,o.minFilter=Ft,o.magFilter=yt,o.needsUpdate=!0,o}function D_(){let t=.2222222222222222,i=Bp(2313),s=new Uint8Array(1024**2);function r(c,l,h,u,f){let d=(c+2304)*t,g=(l+4608*.5+450)*t,v=h*t,m=u*t;for(let p=Math.max(0,Math.floor(g-m));p<=Math.min(1023,g+m);p++)for(let x=Math.max(0,Math.floor(d-v));x<=Math.min(1023,d+v);x++){let _=1-((p-g)/m)**2-((x-d)/v)**2;_>0&&(s[p*1024+x]=Math.max(s[p*1024+x],Math.min(255,f*.5*Math.pow(_,.52))))}}function o(c,l,h,u){r(c,l,h,h*.92,u);for(let f=0;f<16;f++){let d=i()*6.28,g=.55+i()*1.14,v=h*(.28+.51*i());r(c+Math.cos(d)*h*g,l+Math.sin(d)*h*g,v,v*(i()*.38+.68),u*(1.12-.48*g)*(.42+.79*i()))}}for(let c of[[-485,-836,138,380],[620,-1100,202,412],[316,-686,109,206],[-302,-565,83,144],[-910,-1200,232,268],[-965,-263,235,430],[-441,233,164,229],[422,152,136,245],[800,-350,182,367],[-660,-1770,172,321],[554,-1830,207,366],[-158,-101,42,49],[132,-208,37,49],[-108,-366,30,48],[120,-510,47,83],[-229,-759,57,83],[144,-871,48,67],[-382,-1097,111,188],[362,-1155,111,181],[-26,-919,54,39],[34,-894,33,31],[-116,-927,50,38],[83,-961,59,40],[-94,-1073,32,42],[37,-1183,58,36],[-61,28,19,28],[40,-92,17,19],[42,-176,18,21],[-47,-243,26,26],[23,-356,25,27],[-132,-602,32,39]])c[3]>100&&(c[3]*=.06),o(...c);let a=new un(s,1024,1024,dn);return a.generateMipmaps=!0,a.minFilter=Ft,a.magFilter=yt,a.needsUpdate=!0,a}var U_=`
 precision highp sampler3D;
 varying vec2 uvw;
 uniform mat4 toWorld;
 uniform vec3 eye,sunDir,hazeColor,shade,lit,glow;
 uniform float cloudTime,dusk,flightTime,stepRate;
 uniform vec3 gateShift;
 uniform sampler3D cloud,puffs;
 uniform sampler2D depth,weather;
 uniform sampler2D deck;
 uniform float sec;
 float mist(vec3 p){
   return textureLod(cloud,p/64.,0.).r*.49+textureLod(cloud,p.yzx*(2.02/64.),0.).r*.26+
          textureLod(cloud,p.zxy*(4.1/64.),0.).r*.14+textureLod(cloud,p*(8.32/64.),0.).r*.07+
          textureLod(cloud,p.zxy*(17./64.),0.).r*.04;
 }
 ${Rr}
 vec4 skyline(vec3 d){
   float az=atan(d.x,-d.z);
   vec2 uv;
   // Sink the distant bases into the horizon haze above the lower deck.
   vec4 bank=cumulus(d,az,asin(clamp(d.y,-1.,1.))+.052,uv);
   float base=smoothstep(.04,.28,d.y);
   float sun=exp(-1.7*length(d-sunDir));
   vec3 blue=mix(vec3(.763,.761,.934),vec3(.434,.556,.825),base);
   blue+=vec3(.105,.098,.091)*smoothstep(.17,.36,d.y)+vec3(.141,.1,.06)*sun;
   float evening=smoothstep(.05,.54,dusk);
   vec3 shadow=mix(blue,mix(shade,hazeColor,.27+.22*(1.-base)),evening);
   vec3 soft=mix(mix(vec3(1.,.922,.895),vec3(.984,.998,1.),base),lit,evening);
   vec3 rim=mix(vec3(1.11,1.,.885),lit+glow*.16,evening);
   vec3 c=bank.a*shadow+bank.r*(soft-shadow)+bank.g*(rim-soft);
   c+=glow*sun*(.17*bank.g+.32*bank.r*(1.-bank.a))*(1.-smoothstep(.7,1.,dusk));
   float opening=smoothstep(.14,.36,abs(az+.08));
   return vec4(c,bank.a)*smoothstep(-.034,.074,d.y)*opening;
 }
 float wind,passageTime,footprint;
 float n(vec3 p){return textureLod(cloud,p/64.,0.).r;}
 float level(float texels){return log2(max(1.,footprint*texels*.48));}
 vec3 advect(vec3 p,float t){
   return p-vec3(t*.53+4.*sin(.012*p.y+t*.074),t*.094,t*.16);
 }
 vec3 advect(vec3 p){return advect(p,wind);}
 float heightAt(vec3 p){
   vec3 q=p*.018+vec3(wind*-.003,wind*.001,0.);
   vec2 flow=vec2(n(q),n(q.yzx+3.))-.5;
   flow+=.24*(vec2(n(q.zxy*2.13+3.46),n(q*2.04+7.))-.5);
   float width=12.+smoothstep(18.,208.,p.y)*71.;
   vec2 xz=p.xz+width*flow+vec2(sin(.029*p.y+wind*.039)*width*.18,0.);
   return textureLod(weather,(xz+vec2(0.,450.))/4608.+.5,level(.19)).r*510.;
 }
 float cell(vec3 p,float period){
   vec2 q=textureLod(puffs,p,level(80./period)).rg;
   return q.x+.16*q.y;
 }
 // Blend fixed world-space octaves. Scaling coordinates by the weather
 // height folded distant noise back across itself at every steep edge.
 float coarseField(vec3 a,float h){
   float b=cell(a/320.,320.);
   float upper=smoothstep(12.,195.,h);
   if(upper>0.)b=mix(b,cell(a.zxy/748.+3.46,748.),upper);
   vec3 b0=a*.014+vec3(0.,wind*.002,0.);
   float roll=n(b0)+.41*(n(b0.yzx*2.13+3.46+vec3(-.004,.006,-.003)*wind)-.5);
   return (b-.49)*39.+(roll-.49)*54.;
 }
 float body(vec3 p,float h){
   float m=1.+h*.010;
   vec3 a=advect(p);
   float coarse=h-p.y-7.+m*coarseField(a,h);
   if(abs(coarse)>28.*m)return coarse;
   vec3 q=a.yzx/113.+vec3(wind*.00091,0.,-wind*.00072);
   float mid=cell(q,113.);
   float d=coarse+m*((mid-.52)*18.+(n(a*.095)-.5)*12.*(1.-smoothstep(7.,21.,footprint)));
   float detail=(1.-smoothstep(7.,15.,abs(d)/m))*(1.-smoothstep(3.,11.,footprint));
   if(detail>0.){
     float fine=cell(q.zxy*3.08+wind*.0011,36.7);
     float micro=1.-smoothstep(1.3,3.6,footprint);
     d+=detail*((fine-.5)*6.3+micro*((n(a*.48)-.5)*3.4+(cell(q*10.67,10.6)-.51)*2.));
   }
   return d;
 }
 float occlude(vec3 p){
   float h=heightAt(p);
   vec3 a=advect(p);
   float small=(n(a*.095)-.5)*10.*(1.-smoothstep(7.,21.,footprint));
   return smoothstep(-6.,10.,(h-p.y-7.)/(1.+h*.010)+coarseField(a,h)+small);
 }
 // The two passages are local condensations of the same cloud field.
 float bank(vec3 p,bool late){
   vec3 q=p/(late?vec3(141.,27.,59.):vec3(67.,35.,35.));
   if(late)q.y=max(q.y,-.18);
   float shape=length(q*vec3(1.16,1.41,1.4));
   shape=min(shape,length((q-vec3(-.46,.17,.03))*vec3(2.2,1.61,1.94)));
   shape=min(shape,length((q-vec3(.34,.24,-.22))*vec3(2.84,1.5,1.55)));
   float core=1.-smoothstep(.16,.62,length(q));
   vec3 a=advect(p,passageTime);
   float b=.53*cell(a/154.,154.)+.25*cell(a.yzx/53.,53.)+.14*cell(a.zxy/22.,22.)+.08*n(a*.77);
   return max(core,1.-smoothstep(.70,1.02,shape+1.09*(.56-b)));
 }
 void main(){
   passageTime=cloudTime*5.;
   wind=passageTime*2.;
   vec4 point=toWorld*vec4(uvw*2.-1.,texture2D(depth,uvw).x*2.-1.,1.);
   vec3 d=normalize(point.xyz);
   float end=min(2520.,length(point.xyz)/max(.00001,point.w));
   vec4 distant=vec4(0.);
   if(flightTime>=0.)distant=skyline(d);
   // Stable screen-space jitter without the diagonal lattice of a dot hash.
   uvec2 xy=uvec2(gl_FragCoord.xy);
   uint bits=xy.x*1597334677u+xy.y*3812015801u;
   bits=(bits^(bits>>16u))*2246822519u;
   float seed=float(bits>>8u)/16777216.;
   vec3 sun=normalize(vec3(sunDir.x,max(.105,sunDir.y),sunDir.z));
   float cosine=max(dot(d,sunDir),0.);
   float day=1.-smoothstep(.74,1.,dusk);
   float silver=pow(cosine,11.);
   float aureole=pow(cosine,90.);
   float sunset=smoothstep(.1,.55,dusk)*day;
   bool late=flightTime>65.;
   vec3 origin=eye+gateShift;
   vec3 hub=late?vec3(-11.,25.,-906.):vec3(5.,56.,31.);
   vec3 rad=late?vec3(192.,65.,75.):vec3(94.,48.,52.);
   vec3 A=(origin-hub)/rad,B=d/rad;
   float ab=dot(A,B),bb=dot(B,B),det=ab*ab-bb*(dot(A,A)-1.);
   float entry=max(0.,(-ab-sqrt(max(0.,det)))/bb),exitAt=(-ab+sqrt(max(0.,det)))/bb;
   float fade=late?smoothstep(94.,116.,flightTime):smoothstep(-44.,-32.,flightTime)*(1.-smoothstep(12.,24.,flightTime));
   if(det<0.||fade==0.)exitAt=-1.;
   bool valley=flightTime<0.;
   float tr=1.,t=valley?entry:0.;
   if(valley)end=min(end,exitAt);
   vec3 acc=vec3(0.);
   float rate=stepRate;
   for(int i=0;i<260;i++){
     if(t>end||tr<.007)break;
     float dt=min(24.,.86+t*rate);
     bool passing=t+dt>=entry&&t<exitAt;
     if(passing&&late){
       // Reject clear sky above the lower bank before sampling its filaments.
       float y=origin.y+d.y*t;
       passing=y<63.+abs(d.y)*dt;
     }
     if(passing)dt=min(dt,1.44+t*(late?.018:.006));
     footprint=dt;
     vec3 p=origin+d*(t+seed*min(dt,end-t));
     if(passing&&(!late||p.y<61.)){
       vec3 u=p-hub;
       float inside=bank(u,late)*fade;
       if(inside>.001){
         float dark=bank(u+sun*7.,late)*.49+bank(u+sun*16.,late)*.51;
         float ripple=n((u-vec3(.61,.15,0.)*passageTime)*.22)-.5;
         vec3 curls=advect(u+9.*d,passageTime);
         float vapor=.62*cell(curls/72.,72.)+.38*n(curls*.38);
         float silverEdge=clamp(.93-dark+.35*inside+.39*d.y+.34*ripple+u.y*.009+.61*(vapor-.48),0.,1.);
         silverEdge+=.16*silver*(.7+vapor);
         if(late)silverEdge=mix(silverEdge,.57+.31*ripple+u.y*.008,smoothstep(13.,145.,t));
         vec3 col=mix(shade,lit,clamp(silverEdge,0.,1.));
         if(late)col=mix(col,hazeColor,.29*smoothstep(24.,270.,t));
         float alpha=1.-exp(-min(dt,end-t)*inside*((late?.082:.115)+.29*(1.-smoothstep(.12,.32,length(u/rad)))));
         acc+=tr*alpha*col;
         tr*=1.-alpha;
       }
     }
     if(valley){t+=dt;continue;}
     if(p.y>590.&&d.y>=0.)break;
     float h=heightAt(p);
     float m=1.+h*.01;
     float empty=p.y-h-44.*m;
     // Skip only whole strata to preserve the phase of the ray samples.
     if(empty>0.){
       float stride=dt*(2.+rate)*(2.+rate*(2.+rate));
       if(!passing&&empty>stride*4.&&stride<28.&&(t>=exitAt||t+stride<entry))t+=stride;
       else t+=dt;
       continue;
     }
     float den=body(p,h);
     if(den<-8.*m){t+=dt;continue;}
     float opacity=smoothstep(-6.,12.,den/m);
     if(opacity>.002){
       float ds=min(dt,end-t);
       float trStep=exp(-ds*opacity*.24/sqrt(m));
       float cloudShadow=occlude(p+sun*(6.*m))*.92+occlude(p+sun*(17.*m))*.86+occlude(p+sun*(45.*m))*.98;
       if(p.y<66.&&t<650.&&dusk<.38){
         vec2 lightPos=p.xz+sun.xz*(60.-p.y)/sun.y;
         float cover=max(1.-smoothstep(28.,80.,length(lightPos-vec2(74.,-304.))),
                          1.-smoothstep(27.,78.,length(lightPos-vec2(-196.,-554.))));
         cloudShadow+=1.3*cover*(1.-smoothstep(.18,.38,dusk));
       }
       float forward=(.135*silver+.34*aureole)*day;
       float light=exp(-cloudShadow*1.48);
       float rim=exp(-.55*cloudShadow)*(1.-.85*opacity);
       float skyLight=clamp(.43+.022*(p.y/m)+.21*(1.-opacity),0.,1.);
       float f=clamp(light*.72+skyLight*.24+rim*.205,0.,1.);
       vec3 water=mix(shade,lit,f);
       water=mix(water,lit,.15*silver*light);
       water+=vec3(.043,.045,.048)*(n(advect(p)*.154)-.5);
       water+=vec3(.031,.032,.043)*(skyLight-.49);
       water+=glow*(forward*(.34+light*.32+rim)+(.026+.13*sunset)*rim);
       float haze=1.-exp(-t*.00073);
       water=mix(water,hazeColor+glow*(.14*silver*day),haze*.79);
       acc+=tr*(1.-trStep)*water;
       tr*=trStep;
     }
     t+=dt;
   }
   // Soft shafts narrowing towards the light, modulated by high wind.
   if(end>=2520.){
     acc+=tr*distant.rgb;
     tr*=1.-distant.a;
   }
   vec3 side=normalize(cross(sunDir,vec3(0.,1.,0.)));
   vec2 a=vec2(dot(d,side),dot(d,cross(side,sunDir)));
   float len=length(a);
   vec2 tangent=a/(len+.001);
   float ray=n(vec3(tangent*12.,passageTime*.018))*.62+n(vec3(tangent*35.,passageTime*.013))*.38;
   float shafts=pow(ray,2.)*smoothstep(.015,.32,len)*(.115+.13*sunset);
   if(!valley)acc+=glow*day*smoothstep(0.,450.,min(t,end))*pow(cosine,2.)*shafts;
   gl_FragColor=vec4(acc,tr);
 }`;function Vp(n,e,t){let{sequence:i}=lu(n),s=new En,r=new wn,o=new Gt(1,1,{depthBuffer:!1}),a=new ze({uniforms:{...e,...i.uniforms,bankOffset:{value:.035},cloudTime:e.wind,stepRate:{value:.015},depth:t.depth,toWorld:t.toWorld,eye:t.eye,flightTime:t.flightTime,gateShift:t.gateShift,weather:{value:D_()},puffs:{value:P_()}},depthWrite:!1,depthTest:!1,blending:ai,vertexShader:"varying vec2 uvw;void main(){uvw=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:U_}),c=new Ue(new it(2,2),a);c.frustumCulled=!1,s.add(c),t.medium.value=o.texture;function l(h,u,f){t.flightTime.value>=0&&i.update(e.wind.value),r.position.copy(t.eye.value),a.uniforms.stepRate.value=f?.015:pt?.048:.019;let d=Math.min(1,Math.sqrt((f?52e5:pt?175e3:1166400)/(h*u)));o.setSize(Math.round(h*d),Math.round(u*d)),n.setRenderTarget(o),n.render(s,r)}return l.prepare=()=>{i.update.prepare(),n.compileAsync(s,r)},l}var N_=U,{smoothstep:cs,lerp:Do}=je,Bn=20,Hp=39+Bn,$S=72+Bn,ei=34+Bn,pu=354,mu=new nt().makeTranslation(-7,20,143).multiply(new nt().makeRotationY(-1.1)).multiply(new nt().makeTranslation(174,-35,pu-148)),L_=[[0,168,12,316],[10,100,12,296],[16,56,12,278],[22,16,14,255],[28,-21,21,232],[34,-62,32,216],[40,-103,45,196],[44,-131,51,178],[48,-158.44,53,161.53],[51,-173.98,50,145.76],[54,-187.14,43,127.51],[56,-195.68,38,115.64]],Wp=[[-3,55,11,335],[0,33,11,332],[4,6,13,321],[8,-12,21,301],[12,-20,35,274],[16,-21,48,244],[20,-17,54,213],[25,-5,50,178],[30,12,38,145],[35,19,27,110],[40,12,21,75],[45,2,18,43],[50,-1,19,15],[55,.4,21,-12],[60,2,23,-40],[65,8,26,-70],[70,12,32,-103],[74,11,37,-132]];function hs(n,e,t=1){let i=1;for(;i<n.length-1&&e>n[i][0];)i++;let s=n[Math.max(i-2,0)],r=n[i-1],o=n[i],a=n[Math.min(i+1,n.length-1)],c=o[0]-r[0],l=(e-r[0])/c,h=u=>r[u]+(o[u]-r[u])*l*l*(3-2*l)+c*((o[u]-s[u])/(o[0]-s[0])*l*(1-l)*(1-l)-(a[u]-r[u])/(a[0]-r[0])*l*l*(1-l));return new N_(h(t),h(t+1),h(t+2))}function qp(n,e,t){let i=e<ei?Math.max(0,e):e-Bn,s=e<ei?L_:Wp;n.visible=e>=0;let r=hs(s,i);n.position.copy(r),e<ei&&(n.position.z-=pu),n.position.y+=.16*Math.sin(t*.72);let o=l=>hs(s,l+.25).sub(hs(s,l-.25)).normalize(),a=o(i),c=o(i+1.35).cross(a).y;n.rotation.set(.44*Math.asin(a.y)+.012*Math.sin(t*.73),Math.atan2(-a.x,-a.z),.025*Math.sin(t*.54)+c*.65,"YXZ")}var Gp=[[0,-12.072,2.35,362,-.01945,.052,43],[6,1.5,1.4,347,.055,-.084,47],[12,12,3.2,332,.179,.025,39],[16,16,5,318,.204,.08,38],[20,16,7.4,304,.115,.095,42],[24,10,12.1,293,-.104,.012,45],[28,-4,20,279,-.276,-.02,48],[32,-25,31,266,-.355,-.095,51],[36,-48,45,251,-.422,-.159,52],[40,-70,55,239,-.5,-.176,52],[44,-96,55,217,-.696,-.104,49],[48,-127.33,49,188.58,-.939,.053,46],[51,-153.6,41,171.85,-.717,.252,44],[52.4,-163.94,37.6,160.19,-.635,.318,43.3],[53.35,-170.16,35.8,152.59,-.554,.254,43],[54,-174,35,148,-.503,.185,43]],F_=[[34,-7,20,143,-8,-3,0,43],[36,-4,18.4,127,-6,-1.7,0,43],[38,-2,17,111,-3,-1.3,0,43],[41,2,14.1,96,3,-1.8,0,47],[44,5.9,11,82,5,-3.1,0,53]],k_=[[49,-1,5.7,53.5,3.4,-4.1,0,55],[51,-.61,5.9,52.4,3.6,-4.8,0,55],[53,-.5,8.4,46.9,4.4,-4.7,0,55],[55,-1.8,11.7,35.8,5.6,-4.2,0,54],[58,-4,16.2,21,5,-3,0,54],[61,-6.4,17,12.8,-2,-6,0,49],[65,-8.8,15,9.2,-10,-11,0,45],[69,-9.3,14.39,8.35,-14,-17,0,42],[72,-9.35,14.32,8.2,-15,-21,0,41]];function Xp(n,e,t=e){if(e<0){let g=e*Math.PI/36,v=cs(1.55-n.aspect,0,1);return n.position.set(31*Math.sin(g-.4),2.35+4.6*(1-Math.cos(g))+.35*Math.sin(2*g),-28*Math.sin(g)+8*Math.cos(g)),[Do(-.027+.084*Math.sin(g+.09),.132+.046*Math.sin(g),v),.045+.031*Math.sin(g+.23),43+1.7*(Math.cos(g)-1)]}let i=1-cs(n.aspect,.56,1.5);if(e<ei){n.position.copy(hs(Gp,e)),n.position.z-=pu;let g=hs(Gp,e,4);return[g.x+.15145*cs(1.55-n.aspect,0,1)*(1-cs(e,0,12)),g.y,g.z+23*i*cs(e,10,18)]}e-=Bn,t-=Bn;let s=t<44?F_:k_,r=hs(s,e),o=hs(s,e,4);o.x*=1-.88*i;let a=hs(Wp,e),c=hi(r.x,r.z)+1.05;r.y+=Math.log1p(Math.exp(4*(c-r.y)))/4;let l=1;for(;l<s.length-1&&e>s[l][0];)l++;let h=Do(s[l-1][7],s[l][7],cs(e,s[l-1][0],s[l][0]))+i*23,u=a.add(o).sub(r).normalize(),f=Math.atan2(u.x,-u.z),d=Math.asin(u.y);if(t>=44&&e<53.5){let g=-2.5+(e-44)*.27,v=57-(e-44)*.45,m=cs(e,44,51),p=t<51?0:cs(e,51,53.5);return n.position.set(g,hi(g,v)+1.012,v).lerp(r,p),[Do(.123-.048*m,f,p),Do(.088+.114*m,d,p),Do(55+6*i,h,p)]}return n.position.copy(r),[f,d,h]}var{smoothstep:oc,lerp:O_}=je,Zp=U,Uo=92,Zt=108;var lc=new Zp(0,-18,245),ac=[[-20,12,12,156],[-16,11.9,16.4,127.6],[-12,9.2,25,98],[-6,1.7,44,51],[0,0,60,0],[6,5,72,-46],[14,19,65,-107],[22,20,32,-166],[26,13,24,-197],[33,1,39,-248],[40,3,54,-296],[47,-5,64,-348],[53,-25,72,-390],[62,-60,78,-456],[70,-74,76,-516],[79,-68,68,-584],[88,-42,61,-651],[98,-12,54,-725],[106,2,52,-785],[114,0,48,-846],[121,-9,35,-898],[126,-13,21,-938],[131,-14,10,-979]];function Ur(n,e,t=1){let i=1;for(;i<n.length-1&&e>n[i][0];)i++;let s=n[Math.max(0,i-2)],r=n[i-1],o=n[i],a=n[Math.min(n.length-1,i+1)],c=o[0]-r[0],l=(e-r[0])/c;function h(u){return r[u]+(o[u]-r[u])*l*l*(3-2*l)+c*l*(1-l)*((1-l)*(o[u]-s[u])/(o[0]-s[0])-l*(a[u]-r[u])/(a[0]-r[0]))}return new Zp(h(t),h(t+1),h(t+2))}function Kp(n,e,t){if(e<Uo)return qp(n,e,t);let i=e-Zt;n.visible=!0;let s=a=>Ur(ac,a+.25).sub(Ur(ac,a-.25)).normalize(),r=s(i),o=s(i+1.35).cross(r).y;n.position.copy(Ur(ac,i)),i<0&&n.position.sub(lc),n.position.y+=.16*Math.sin(t*.72),n.rotation.set(.44*Math.asin(r.y)+.012*Math.sin(t*.73),Math.atan2(-r.x,-r.z),.025*Math.sin(t*.54)+o*.65,"YXZ")}var z_=[[-17,23,-7,22,-2,-2,0,42],[-12,21,-6,25,-3,-1,0,43],[-7,13,-5,29,-3,-1,0,43],[0,5,-4,32,0,-1,0,44],[5,6,5,41,9,1,0,48],[10,4,13,55,12,5,0,53],[15,1,21,67,10,9,0,55],[20,0,22,76,5,10,0,54],[24,2,20,78,1,10,0,52]],B_=[[19,25,-2,16,2,-1,1,44],[23,21,-4,23,1,-.4,-2,43],[28,7,-7,30,7,-.8,-3,49],[33,-9,-9,33,11,3,0,53],[37,-15,-7,36,12,0,-2,56],[41,-18,-4,32,10,-3,1,54]],Yp=[[37,-14,-4,23,6,0,0,49],[41,-17,-1,16,5,-3,7,52],[45,-22,1,5,3,-1,4,48],[49,-24,1,-5,1,-1,4,47],[54,-23,4,-14,-2,0,3,47],[58,-21,7,-16,-2,0,1,46]],V_=[[54,41,10,23,-6,-3,0,47],[60,43,14,42,-12,4,0,53],[67,29,22,61,-10,5,0,55],[74,8,18,58,-4,4,0,52],[81,-4,9,50,-5,2,0,49],[87,-8,4,42,-3,2,0,46],[92,-4,1,35,-3,1,0,44],[97,5,-2,32,-2,0,0,44],[102,10,-2,32,-4,-1,0,44],[108,3,-1,30,-5,0,0,43],[113,0,0,32,-4,1,0,45],[119,0,4,34,-5,1,0,46],[126,2,4,32,-2,1,0,45]],jp=[[64,.12],[71,.1],[Uo,.39],[Zt+21,.26],[Zt+39,.21],[Zt+56,.33]];function gu(n,e,t){if(t<Uo)return Xp(n,Math.min(92,e),t);let i=e-Zt,s=t-Zt,r=s<21?z_:s<39?B_:s<56?Yp:V_,o=Ur(ac,i),a=Ur(r,i),c=Ur(r,i,4),l=1-oc(n.aspect,.56,1.55);r===Yp&&a.multiplyScalar(1+.2*l),c.multiplyScalar(1-l*(.82-.54*oc(i,96,103))),n.position.copy(o).add(a),i<0&&n.position.sub(lc);let h=c.sub(a).normalize(),u=1;for(;u<r.length-1&&r[u][0]<i;)u++;let f=O_(r[u-1][7],r[u][7],oc(i,r[u-1][0],r[u][0]));return[Math.atan2(h.x,-h.z),Math.asin(h.y),f+23*l]}function $p(n,e,t){let i=e-Zt;if(n.visible=i>=94,!n.visible)return;let s=oc(i,90,124);n.position.set(-9.5+Math.sin(t*.45)*.51,14+75*s,-791-4.69*(i-106)+.39*Math.cos(t)),n.rotation.set(.088*Math.sin(t),t*.17,.09*Math.cos(t*.66))}var Au=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},O=(n,e,t)=>(Au(n,e,"read from private field"),t?t.call(n):e.get(n)),rt=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},sn=(n,e,t,i)=>(Au(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),G_=(n,e,t,i)=>({set _(s){sn(n,e,s,t)},get _(){return O(n,e,i)}}),ct=(n,e,t)=>(Au(n,e,"access private method"),t),ht=new Uint8Array(8),Ti=new DataView(ht.buffer),en=n=>[(n%256+256)%256],vt=n=>(Ti.setUint16(0,n,!1),[ht[0],ht[1]]),H_=n=>(Ti.setInt16(0,n,!1),[ht[0],ht[1]]),Qp=n=>(Ti.setUint32(0,n,!1),[ht[1],ht[2],ht[3]]),De=n=>(Ti.setUint32(0,n,!1),[ht[0],ht[1],ht[2],ht[3]]),W_=n=>(Ti.setInt32(0,n,!1),[ht[0],ht[1],ht[2],ht[3]]),qs=n=>(Ti.setUint32(0,Math.floor(n/2**32),!1),Ti.setUint32(4,n,!1),[ht[0],ht[1],ht[2],ht[3],ht[4],ht[5],ht[6],ht[7]]),Cu=n=>(Ti.setInt16(0,2**8*n,!1),[ht[0],ht[1]]),Mi=n=>(Ti.setInt32(0,2**16*n,!1),[ht[0],ht[1],ht[2],ht[3]]),vu=n=>(Ti.setInt32(0,2**30*n,!1),[ht[0],ht[1],ht[2],ht[3]]),ti=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return e&&t.push(0),t},pc=n=>n&&n[n.length-1],Ru=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},Si=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},em=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},tm=em(0),nm=n=>[Mi(n[0]),Mi(n[1]),vu(n[2]),Mi(n[3]),Mi(n[4]),vu(n[5]),Mi(n[6]),Mi(n[7]),vu(n[8])],Fo=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Fo):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Fo(t)])),kr=n=>n>=0&&n<2**32,$t=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),kt=(n,e,t,i,s)=>$t(n,[en(e),Qp(t),i??[]],s),q_=n=>{let e=512;return n.fragmented?$t("ftyp",[ti("iso5"),De(e),ti("iso5"),ti("iso6"),ti("mp41")]):$t("ftyp",[ti("isom"),De(e),ti("isom"),n.holdsAvc?ti("avc1"):[],ti("mp41")])},xu=n=>({type:"mdat",largeSize:n}),X_=n=>({type:"free",size:n}),cc=(n,e,t=!1)=>$t("moov",null,[Y_(e,n),...n.map(i=>Z_(i,e)),t?T2(n):null]),Y_=(n,e)=>{let t=Si(Math.max(0,...e.filter(o=>o.samples.length>0).map(o=>{let a=Ru(o.samples);return a.presentationTimestamp+a.duration})),wu),i=Math.max(...e.map(o=>o.id))+1,s=!kr(n)||!kr(t),r=s?qs:De;return kt("mvhd",+s,0,[r(n),r(n),De(wu),r(t),Mi(1),Cu(1),Array(10).fill(0),nm(tm),Array(24).fill(0),De(i)])},Z_=(n,e)=>$t("trak",null,[K_(n,e),j_(n,e)]),K_=(n,e)=>{let t=Ru(n.samples),i=Si(t?t.presentationTimestamp+t.duration:0,wu),s=!kr(e)||!kr(i),r=s?qs:De,o;return n.info.type==="video"?o=typeof n.info.rotation=="number"?em(n.info.rotation):n.info.rotation:o=tm,kt("tkhd",+s,3,[r(e),r(e),De(n.id),De(0),r(i),Array(8).fill(0),vt(0),vt(0),Cu(n.info.type==="audio"?1:0),vt(0),nm(o),Mi(n.info.type==="video"?n.info.width:0),Mi(n.info.type==="video"?n.info.height:0)])},j_=(n,e)=>$t("mdia",null,[$_(n,e),J_(n.info.type==="video"?"vide":"soun"),Q_(n)]),$_=(n,e)=>{let t=Ru(n.samples),i=Si(t?t.presentationTimestamp+t.duration:0,n.timescale),s=!kr(e)||!kr(i),r=s?qs:De;return kt("mdhd",+s,0,[r(e),r(e),De(n.timescale),r(i),vt(21956),vt(0)])},J_=n=>kt("hdlr",0,0,[ti("mhlr"),ti(n),De(0),De(0),De(0),ti("mp4-muxer-hdlr",!0)]),Q_=n=>$t("minf",null,[n.info.type==="video"?e2():t2(),n2(),r2(n)]),e2=()=>kt("vmhd",0,1,[vt(0),vt(0),vt(0),vt(0)]),t2=()=>kt("smhd",0,0,[vt(0),vt(0)]),n2=()=>$t("dinf",null,[i2()]),i2=()=>kt("dref",0,0,[De(1)],[s2()]),s2=()=>kt("url ",0,1),r2=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return $t("stbl",null,[o2(n),y2(n),_2(n),w2(n),b2(n),M2(n),e?S2(n):null])},o2=n=>kt("stsd",0,0,[De(1)],[n.info.type==="video"?a2(L2[n.info.codec],n):g2(k2[n.info.codec],n)]),a2=(n,e)=>$t(n,[Array(6).fill(0),vt(1),vt(0),vt(0),Array(12).fill(0),vt(e.info.width),vt(e.info.height),De(4718592),De(4718592),De(0),vt(1),Array(32).fill(0),vt(24),H_(65535)],[F2[e.info.codec](e),e.info.decoderConfig.colorSpace?u2(e):null]),l2={bt709:1,bt470bg:5,smpte170m:6},c2={bt709:1,smpte170m:6,"iec61966-2-1":13},h2={rgb:0,bt709:1,bt470bg:5,smpte170m:6},u2=n=>$t("colr",[ti("nclx"),vt(l2[n.info.decoderConfig.colorSpace.primaries]),vt(c2[n.info.decoderConfig.colorSpace.transfer]),vt(h2[n.info.decoderConfig.colorSpace.matrix]),en((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),f2=n=>n.info.decoderConfig&&$t("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),d2=n=>n.info.decoderConfig&&$t("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),p2=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),s=Number(t[2]),a=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return kt("vpcC",1,0,[en(i),en(s),en(a),en(2),en(2),en(2),vt(0)])},m2=()=>{let t=(1<<7)+1;return $t("av1C",[t,0,0,0])},g2=(n,e)=>$t(n,[Array(6).fill(0),vt(1),vt(0),vt(0),De(0),vt(e.info.numberOfChannels),vt(16),vt(0),vt(0),Mi(e.info.sampleRate)],[O2[e.info.codec](e)]),v2=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return kt("esds",0,0,[De(58753152),en(32+e.byteLength),vt(1),en(0),De(75530368),en(18+e.byteLength),en(64),en(21),Qp(0),De(130071),De(130071),De(92307584),en(e.byteLength),...e,De(109084800),en(1),en(2)])},x2=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=s.getUint16(10,!0),t=s.getInt16(14,!0)}return $t("dOps",[en(0),en(n.info.numberOfChannels),vt(e),De(n.info.sampleRate),Cu(t),en(0)])},y2=n=>kt("stts",0,0,[De(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[De(e.sampleCount),De(e.sampleDelta)])]),_2=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return kt("stss",0,0,[De(e.length),e.map(([t])=>De(t+1))])},w2=n=>kt("stsc",0,0,[De(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[De(e.firstChunk),De(e.samplesPerChunk),De(1)])]),b2=n=>kt("stsz",0,0,[De(0),De(n.samples.length),n.samples.map(e=>De(e.size))]),M2=n=>n.finalizedChunks.length>0&&pc(n.finalizedChunks).offset>=2**32?kt("co64",0,0,[De(n.finalizedChunks.length),n.finalizedChunks.map(e=>qs(e.offset))]):kt("stco",0,0,[De(n.finalizedChunks.length),n.finalizedChunks.map(e=>De(e.offset))]),S2=n=>kt("ctts",0,0,[De(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[De(e.sampleCount),De(e.sampleCompositionTimeOffset)])]),T2=n=>$t("mvex",null,n.map(E2)),E2=n=>kt("trex",0,0,[De(n.id),De(1),De(0),De(0),De(0)]),Jp=(n,e)=>$t("moof",null,[A2(n),...e.map(C2)]),A2=n=>kt("mfhd",0,0,[De(n)]),im=n=>{let e=0,t=0,i=0,s=0,r=n.type==="delta";return t|=+r,r?e|=1:e|=2,e<<24|t<<16|i<<8|s},C2=n=>$t("traf",null,[R2(n),I2(n),P2(n)]),R2=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:im(t)};return kt("tfhd",0,e,[De(n.id),De(i.duration),De(i.size),De(i.flags)])},I2=n=>kt("tfdt",1,0,[qs(Si(n.currentChunk.startTimestamp,n.timescale))]),P2=n=>{let e=n.currentChunk.samples.map(v=>v.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(v=>v.size),i=n.currentChunk.samples.map(im),s=n.currentChunk.samples.map(v=>Si(v.presentationTimestamp-v.decodeTimestamp,n.timescale)),r=new Set(e),o=new Set(t),a=new Set(i),c=new Set(s),l=a.size===2&&i[0]!==i[1],h=r.size>1,u=o.size>1,f=!l&&a.size>1,d=c.size>1||[...c].some(v=>v!==0),g=0;return g|=1,g|=4*+l,g|=256*+h,g|=512*+u,g|=1024*+f,g|=2048*+d,kt("trun",1,g,[De(n.currentChunk.samples.length),De(n.currentChunk.offset-n.currentChunk.moofOffset||0),l?De(i[0]):[],n.currentChunk.samples.map((v,m)=>[h?De(e[m]):[],u?De(t[m]):[],f?De(i[m]):[],d?W_(s[m]):[]])])},D2=n=>$t("mfra",null,[...n.map(U2),N2()]),U2=(n,e)=>kt("tfra",1,0,[De(n.id),De(63),De(n.finalizedChunks.length),n.finalizedChunks.map(i=>[qs(Si(i.startTimestamp,n.timescale)),qs(i.moofOffset),De(e+1),De(1),De(1)])]),N2=()=>kt("mfro",0,0,[De(0)]),L2={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},F2={avc:f2,hevc:d2,vp9:p2,av1:m2},k2={aac:"mp4a",opus:"Opus"},O2={aac:v2,opus:x2},iT=Symbol("isTarget"),_c=class{},Iu=class extends _c{constructor(){super(...arguments),this.buffer=null}},sm=class extends _c{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},Pu=class extends _c{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Bs,Nr,rm=class{constructor(){this.pos=0,rt(this,Bs,new Uint8Array(8)),rt(this,Nr,new DataView(O(this,Bs).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){O(this,Nr).setUint32(0,n,!1),this.write(O(this,Bs).subarray(0,4))}writeU64(n){O(this,Nr).setUint32(0,Math.floor(n/2**32),!1),O(this,Nr).setUint32(4,n,!1),this.write(O(this,Bs).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)O(this,Nr).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(O(this,Bs));n.length%8!==0&&this.write(O(this,Bs).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};Bs=new WeakMap;Nr=new WeakMap;var hc,Ws,Vo,No,uc,yu,z2=class extends rm{constructor(n){super(),rt(this,uc),rt(this,hc,void 0),rt(this,Ws,new ArrayBuffer(2**16)),rt(this,Vo,new Uint8Array(O(this,Ws))),rt(this,No,0),sn(this,hc,n)}write(n){ct(this,uc,yu).call(this,this.pos+n.byteLength),O(this,Vo).set(n,this.pos),this.pos+=n.byteLength,sn(this,No,Math.max(O(this,No),this.pos))}finalize(){ct(this,uc,yu).call(this,this.pos),O(this,hc).buffer=O(this,Ws).slice(0,Math.max(O(this,No),this.pos))}};hc=new WeakMap;Ws=new WeakMap;Vo=new WeakMap;No=new WeakMap;uc=new WeakSet;yu=function(n){let e=O(this,Ws).byteLength;for(;e<n;)e*=2;if(e===O(this,Ws).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(O(this,Vo),0),sn(this,Ws,t),sn(this,Vo,i)};var B2=2**24,V2=2,ko,Vs,Lo,Gi,Gn,mc,_u,Du,om,Uu,am,Oo,gc,Nu=class extends rm{constructor(n){super(),rt(this,mc),rt(this,Du),rt(this,Uu),rt(this,Oo),rt(this,ko,void 0),rt(this,Vs,[]),rt(this,Lo,void 0),rt(this,Gi,void 0),rt(this,Gn,[]),sn(this,ko,n),sn(this,Lo,n.options?.chunked??!1),sn(this,Gi,n.options?.chunkSize??B2)}write(n){O(this,Vs).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(O(this,Vs).length===0)return;let n=[],e=[...O(this,Vs)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],s=e[t];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of O(this,Vs))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);O(this,Lo)?(ct(this,mc,_u).call(this,t.data,t.start),ct(this,Oo,gc).call(this)):O(this,ko).options.onData?.(t.data,t.start)}O(this,Vs).length=0}finalize(){O(this,Lo)&&ct(this,Oo,gc).call(this,!0)}};ko=new WeakMap;Vs=new WeakMap;Lo=new WeakMap;Gi=new WeakMap;Gn=new WeakMap;mc=new WeakSet;_u=function(n,e){let t=O(this,Gn).findIndex(a=>a.start<=e&&e<a.start+O(this,Gi));t===-1&&(t=ct(this,Uu,am).call(this,e));let i=O(this,Gn)[t],s=e-i.start,r=n.subarray(0,Math.min(O(this,Gi)-s,n.byteLength));i.data.set(r,s);let o={start:s,end:s+r.byteLength};if(ct(this,Du,om).call(this,i,o),i.written[0].start===0&&i.written[0].end===O(this,Gi)&&(i.shouldFlush=!0),O(this,Gn).length>V2){for(let a=0;a<O(this,Gn).length-1;a++)O(this,Gn)[a].shouldFlush=!0;ct(this,Oo,gc).call(this)}r.byteLength<n.byteLength&&ct(this,mc,_u).call(this,n.subarray(r.byteLength),e+r.byteLength)};Du=new WeakSet;om=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};Uu=new WeakSet;am=function(n){let t={start:Math.floor(n/O(this,Gi))*O(this,Gi),data:new Uint8Array(O(this,Gi)),written:[],shouldFlush:!1};return O(this,Gn).push(t),O(this,Gn).sort((i,s)=>i.start-s.start),O(this,Gn).indexOf(t)};Oo=new WeakSet;gc=function(n=!1){for(let e=0;e<O(this,Gn).length;e++){let t=O(this,Gn)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)O(this,ko).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);O(this,Gn).splice(e--,1)}}};var G2=class extends Nu{constructor(n){super(new sm({onData:(e,t)=>n.stream.write({type:"write",data:e,position:t}),chunked:!0,chunkSize:n.options?.chunkSize}))}},wu=1e3,H2=["avc","hevc","vp9","av1"],W2=["aac","opus"],q2=2082844800,X2=["strict","offset","cross-track-offset"],He,Ze,vc,Vn,rn,nn,Lr,Fr,Lu,Gs,Hs,zo,bu,lm,Mu,cm,Fu,hm,Su,um,ku,fm,fc,Tu,bi,Vi,Ou,dm,Bo,xc,yc,zu,Or,Go,dc,Eu,pm=class{constructor(n){if(rt(this,bu),rt(this,Mu),rt(this,Fu),rt(this,Su),rt(this,ku),rt(this,fc),rt(this,bi),rt(this,Ou),rt(this,Bo),rt(this,yc),rt(this,Or),rt(this,dc),rt(this,He,void 0),rt(this,Ze,void 0),rt(this,vc,void 0),rt(this,Vn,void 0),rt(this,rn,null),rt(this,nn,null),rt(this,Lr,Math.floor(Date.now()/1e3)+q2),rt(this,Fr,[]),rt(this,Lu,1),rt(this,Gs,[]),rt(this,Hs,[]),rt(this,zo,!1),ct(this,bu,lm).call(this,n),n.video=Fo(n.video),n.audio=Fo(n.audio),n.fastStart=Fo(n.fastStart),this.target=n.target,sn(this,He,{firstTimestampBehavior:"strict",...n}),n.target instanceof Iu)sn(this,Ze,new z2(n.target));else if(n.target instanceof sm)sn(this,Ze,new Nu(n.target));else if(n.target instanceof Pu)sn(this,Ze,new G2(n.target));else throw new Error(`Invalid target: ${n.target}`);ct(this,Su,um).call(this),ct(this,Mu,cm).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(ct(this,dc,Eu).call(this),!O(this,He).video)throw new Error("No video track declared.");if(typeof O(this,He).fastStart=="object"&&O(this,rn).samples.length===O(this,He).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${O(this,He).fastStart.expectedVideoChunks}).`);let o=ct(this,fc,Tu).call(this,O(this,rn),n,e,t,i,s,r);if(O(this,He).fastStart==="fragmented"&&O(this,nn)){for(;O(this,Hs).length>0&&O(this,Hs)[0].decodeTimestamp<=o.decodeTimestamp;){let a=O(this,Hs).shift();ct(this,bi,Vi).call(this,O(this,nn),a)}o.decodeTimestamp<=O(this,nn).lastDecodeTimestamp?ct(this,bi,Vi).call(this,O(this,rn),o):O(this,Gs).push(o)}else ct(this,bi,Vi).call(this,O(this,rn),o)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(ct(this,dc,Eu).call(this),!O(this,He).audio)throw new Error("No audio track declared.");if(typeof O(this,He).fastStart=="object"&&O(this,nn).samples.length===O(this,He).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${O(this,He).fastStart.expectedAudioChunks}).`);let r=ct(this,fc,Tu).call(this,O(this,nn),n,e,t,i,s);if(O(this,He).fastStart==="fragmented"&&O(this,rn)){for(;O(this,Gs).length>0&&O(this,Gs)[0].decodeTimestamp<=r.decodeTimestamp;){let o=O(this,Gs).shift();ct(this,bi,Vi).call(this,O(this,rn),o)}r.decodeTimestamp<=O(this,rn).lastDecodeTimestamp?ct(this,bi,Vi).call(this,O(this,nn),r):O(this,Hs).push(r)}else ct(this,bi,Vi).call(this,O(this,nn),r)}finalize(){if(O(this,zo))throw new Error("Cannot finalize a muxer more than once.");if(O(this,He).fastStart==="fragmented"){for(let e of O(this,Gs))ct(this,bi,Vi).call(this,O(this,rn),e);for(let e of O(this,Hs))ct(this,bi,Vi).call(this,O(this,nn),e);ct(this,yc,zu).call(this,!1)}else O(this,rn)&&ct(this,Bo,xc).call(this,O(this,rn)),O(this,nn)&&ct(this,Bo,xc).call(this,O(this,nn));let n=[O(this,rn),O(this,nn)].filter(Boolean);if(O(this,He).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=cc(n,O(this,Lr)),r=O(this,Ze).measureBox(s);e=O(this,Ze).measureBox(O(this,Vn));let o=O(this,Ze).pos+r+e;for(let a of O(this,Fr)){a.offset=o;for(let{data:c}of a.samples)o+=c.byteLength,e+=c.byteLength}if(o<2**32)break;e>=2**32&&(O(this,Vn).largeSize=!0)}let t=cc(n,O(this,Lr));O(this,Ze).writeBox(t),O(this,Vn).size=e,O(this,Ze).writeBox(O(this,Vn));for(let i of O(this,Fr))for(let s of i.samples)O(this,Ze).write(s.data),s.data=null}else if(O(this,He).fastStart==="fragmented"){let e=O(this,Ze).pos,t=D2(n);O(this,Ze).writeBox(t);let i=O(this,Ze).pos-e;O(this,Ze).seek(O(this,Ze).pos-4),O(this,Ze).writeU32(i)}else{let e=O(this,Ze).offsets.get(O(this,Vn)),t=O(this,Ze).pos-e;O(this,Vn).size=t,O(this,Vn).largeSize=t>=2**32,O(this,Ze).patchBox(O(this,Vn));let i=cc(n,O(this,Lr));if(typeof O(this,He).fastStart=="object"){O(this,Ze).seek(O(this,vc)),O(this,Ze).writeBox(i);let s=e-O(this,Ze).pos;O(this,Ze).writeBox(X_(s))}else O(this,Ze).writeBox(i)}ct(this,Or,Go).call(this),O(this,Ze).finalize(),sn(this,zo,!0)}};He=new WeakMap;Ze=new WeakMap;vc=new WeakMap;Vn=new WeakMap;rn=new WeakMap;nn=new WeakMap;Lr=new WeakMap;Fr=new WeakMap;Lu=new WeakMap;Gs=new WeakMap;Hs=new WeakMap;zo=new WeakMap;bu=new WeakSet;lm=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof _c))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!H2.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!W2.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!X2.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Mu=new WeakSet;cm=function(){if(O(this,Ze).writeBox(q_({holdsAvc:O(this,He).video?.codec==="avc",fragmented:O(this,He).fastStart==="fragmented"})),sn(this,vc,O(this,Ze).pos),O(this,He).fastStart==="in-memory")sn(this,Vn,xu(!1));else if(O(this,He).fastStart!=="fragmented"){if(typeof O(this,He).fastStart=="object"){let n=ct(this,Fu,hm).call(this);O(this,Ze).seek(O(this,Ze).pos+n)}sn(this,Vn,xu(!0)),O(this,Ze).writeBox(O(this,Vn))}ct(this,Or,Go).call(this)};Fu=new WeakSet;hm=function(){if(typeof O(this,He).fastStart!="object")return;let n=0,e=[O(this,He).fastStart.expectedVideoChunks,O(this,He).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};Su=new WeakSet;um=function(){if(O(this,He).video&&sn(this,rn,{id:1,info:{type:"video",codec:O(this,He).video.codec,width:O(this,He).video.width,height:O(this,He).video.height,rotation:O(this,He).video.rotation??0,decoderConfig:null},timescale:O(this,He).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),O(this,He).audio&&(sn(this,nn,{id:O(this,He).video?2:1,info:{type:"audio",codec:O(this,He).audio.codec,numberOfChannels:O(this,He).audio.numberOfChannels,sampleRate:O(this,He).audio.sampleRate,decoderConfig:null},timescale:O(this,He).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),O(this,He).audio.codec==="aac")){let n=ct(this,ku,fm).call(this,2,O(this,He).audio.sampleRate,O(this,He).audio.numberOfChannels);O(this,nn).info.decoderConfig={codec:O(this,He).audio.codec,description:n,numberOfChannels:O(this,He).audio.numberOfChannels,sampleRate:O(this,He).audio.sampleRate}}};ku=new WeakSet;fm=function(n,e,t){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=t,o="";o+=n.toString(2).padStart(5,"0"),o+=s.toString(2).padStart(4,"0"),s===15&&(o+=e.toString(2).padStart(24,"0")),o+=r.toString(2).padStart(4,"0");let a=Math.ceil(o.length/8)*8;o=o.padEnd(a,"0");let c=new Uint8Array(o.length/8);for(let l=0;l<o.length;l+=8)c[l/8]=parseInt(o.slice(l,l+8),2);return c};fc=new WeakSet;Tu=function(n,e,t,i,s,r,o){let a=i/1e6,c=(i-(o??0))/1e6,l=s/1e6,h=ct(this,Ou,dm).call(this,a,c,n);return a=h.presentationTimestamp,c=h.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:a,decodeTimestamp:c,duration:l,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:Si(l,n.timescale)}};bi=new WeakSet;Vi=function(n,e){O(this,He).fastStart!=="fragmented"&&n.samples.push(e);let t=Si(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=Si(e.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,O(this,He).fastStart!=="fragmented"){let o=pc(n.timeToSampleTable);o.sampleCount===1?(o.sampleDelta=r,o.sampleCount++):o.sampleDelta===r?o.sampleCount++:(o.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let a=pc(n.compositionTimeOffsetTable);a.sampleCompositionTimeOffset===t?a.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,O(this,He).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:Si(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let s=e.presentationTimestamp-n.currentChunk.startTimestamp;if(O(this,He).fastStart==="fragmented"){let r=O(this,rn)??O(this,nn),o=O(this,He).minFragmentDuration??1;n===r&&e.type==="key"&&s>=o&&(i=!0,ct(this,yc,zu).call(this))}else i=s>=.5}i&&(n.currentChunk&&ct(this,Bo,xc).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};Ou=new WeakSet;dm=function(n,e,t){let i=O(this,He).firstTimestampBehavior==="strict",s=t.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(O(this,He).firstTimestampBehavior==="offset"||O(this,He).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let o;O(this,He).firstTimestampBehavior==="offset"?o=t.firstDecodeTimestamp:o=Math.min(O(this,rn)?.firstDecodeTimestamp??1/0,O(this,nn)?.firstDecodeTimestamp??1/0),e-=o,n-=o}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Bo=new WeakSet;xc=function(n){if(O(this,He).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),O(this,Fr).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||pc(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),O(this,He).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=O(this,Ze).pos;for(let e of n.currentChunk.samples)O(this,Ze).write(e.data),e.data=null;ct(this,Or,Go).call(this)}};yc=new WeakSet;zu=function(n=!0){if(O(this,He).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[O(this,rn),O(this,nn)].filter(a=>a&&a.currentChunk);if(e.length===0)return;let t=G_(this,Lu)._++;if(t===1){let a=cc(e,O(this,Lr),!0);O(this,Ze).writeBox(a)}let i=O(this,Ze).pos,s=Jp(t,e);O(this,Ze).writeBox(s);{let a=xu(!1),c=0;for(let h of e)for(let u of h.currentChunk.samples)c+=u.size;let l=O(this,Ze).measureBox(a)+c;l>=2**32&&(a.largeSize=!0,l=O(this,Ze).measureBox(a)+c),a.size=l,O(this,Ze).writeBox(a)}for(let a of e){a.currentChunk.offset=O(this,Ze).pos,a.currentChunk.moofOffset=i;for(let c of a.currentChunk.samples)O(this,Ze).write(c.data),c.data=null}let r=O(this,Ze).pos;O(this,Ze).seek(O(this,Ze).offsets.get(s));let o=Jp(t,e);O(this,Ze).writeBox(o),O(this,Ze).seek(r);for(let a of e)a.finalizedChunks.push(a.currentChunk),O(this,Fr).push(a.currentChunk),a.currentChunk=null;n&&ct(this,Or,Go).call(this)};Or=new WeakSet;Go=function(){O(this,Ze)instanceof Nu&&O(this,Ze).flush()};dc=new WeakSet;Eu=function(){if(O(this,zo))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};function Bu(n,e){let t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}var mm=n=>new Promise(e=>setTimeout(e,n));async function gm(n,e,{width:t,height:i,seconds:s,fps:r,stream:o,filename:a,music:c},l){if(!window.VideoEncoder)throw Error("\u8BF7\u5728\u6700\u65B0\u7248 Chrome \u6216 Edge \u4E2D\u5BFC\u51FA");let h={codec:t*i>22e5?"avc1.640034":r>30?"avc1.64002a":"avc1.640029",width:t,height:i,framerate:r,bitrate:Math.min(1e8,Math.round(t*i*r*.46),o?1/0:Math.floor(134e7*8/s)),hardwareAcceleration:"prefer-software",avc:{format:"avc"},latencyMode:"quality"};if(!(await VideoEncoder.isConfigSupported(h)).supported)throw Error("\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5F53\u524D H.264 \u914D\u7F6E\uFF0C\u8BF7\u964D\u4F4E\u5206\u8FA8\u7387\u6216\u5E27\u7387");let f=o?new Pu(o):new Iu,d=new pm({target:f,video:{codec:"avc",width:t,height:i,frameRate:r},audio:c?.format,fastStart:o?!1:"in-memory"}),g=null,v=new VideoEncoder({output:(x,_)=>{try{d.addVideoChunk(x,_)}catch(y){g=y}},error:x=>g=x}),m=Math.round(s*r),p=c?.create(d,m/r);try{v.configure(h);for(let x=0;x<m;x++){for(;!g&&v.encodeQueueSize>4;)await mm(5);if(g)throw g;p&&await p.through((x+1)/r),e(x/r);let _=new VideoFrame(n,{timestamp:Math.round(x*1e6/r),duration:Math.round((x+1)*1e6/r)-Math.round(x*1e6/r)});try{v.encode(_,{keyFrame:x%(2*r)===0})}finally{_.close()}l(x+1,m),x%6===0&&await mm(1)}if(await v.flush(),p&&await p.finish(),g)throw g;d.finalize(),o?await o.close():Bu(new Blob([f.buffer],{type:"video/mp4"}),a||document.title+".mp4")}finally{p?.close(),v.state!=="closed"&&v.close()}}var Y2=U,at=234,Vr=244,vn=352,vm=[],wc=[[-5,4,35,40],[0,0,21,0],[5,-1,12.4,-39],[10,2,10.7,-76],[21,17,10,-151],[35,29,9.1,-238],[50,43,9.4,-325],[65,36,10,-410],[75,30,10.5,-461],[84,28,10.3,-506],[91,28,10.2,-541],[99,33,10,-581],[106,49,11,-613],[112,73,12,-636],[118,105,12,-651],[123,135,12,-656]];function Br(n,e,t=1){let i=1;for(;i<n.length-1&&e>n[i][0];)i++;let s=n[Math.max(0,i-2)],r=n[i-1],o=n[i],a=n[Math.min(n.length-1,i+1)],c=o[0]-r[0],l=(e-r[0])/c;function h(u){return r[u]+(o[u]-r[u])*l*l*(3-2*l)+c*l*(1-l)*((1-l)*(o[u]-s[u])/(o[0]-s[0])-l*(a[u]-r[u])/(a[0]-r[0]))}return new Y2(h(t),h(t+1),h(t+2))}function bc(n,e,t){let i=o=>Br(wc,o+.2).sub(Br(wc,o-.2)).normalize(),s=i(e),r=i(e+1.35).cross(s).y;n.position.copy(Br(wc,e)),n.position.y+=.16*Math.sin(t*.72),n.rotation.set(.44*Math.asin(s.y)+.012*Math.sin(t*.73),Math.atan2(-s.x,-s.z),.025*Math.sin(t*.54)+r*.65,"YXZ")}var zr=[[-5,0,4,34,-5,1,0,46],[0,2,4,32,-2,1,0,45],[4,8,-2.9,39,6,-4.2,0,49],[10,18,-8.2,54,18,-9.6,0,55],[20,24,-3.4,52,17,-6.1,0,54],[28,23,-2.2,39,11,-4.9,0,51],[37,15,-6.9,31,7,-5.1,0,51],[44,15,-6.6,40,8,-4.1,0,54],[51,4,-3.1,56,2,-2.6,0,56],[60,5,-3.4,68,3,-1.8,0,59],[69,2,-6.6,68,1,-.6,0,61],[77,-.8,-7,59,-.2,-.7,0,63],[84,0,-6.3,49,0,-1,0,65],[89,0,-6,45,0,-1.6,0,66],[94,0,-6,42,0,-4,0,61],[99,-5,-6.5,42,-4,-6.3,0,55],[106,-21,-8.2,40,-21,-7.6,0,49],[112,-45,-9.6,39,-46,-8.2,0,45],[118,-75,-9.65,38,-75.739,-7.672,0,43]];function xm(n,e){let t=Br(wc,e),i=Br(zr,e),s=Br(zr,e,4),r=(1-je.smoothstep(n.aspect,.52,1.48))*(1-je.smoothstep(e,93,118)),o=r*je.smoothstep(e,13,31)*(1-je.smoothstep(e,42,58));i.x*=1-.68*r+.29*o,s.x*=1-.68*r+.34*o,i.z+=10*o;let a=(e-118)*je.smoothstep(e,112,118);i.x+=1.929*a,i.y-=.15*a,i.z+=.167*a,n.position.copy(t).add(i);let c=s.sub(i).normalize(),l=1;for(;l<zr.length-1&&zr[l][0]<e;)l++;let h=zr[l-1],u=zr[l],f=je.lerp(h[7],u[7],je.smoothstep(e,h[0],u[0])),d=je.smoothstep(e,107,118);return[je.lerp(Math.atan2(c.x,-c.z),-.01945+.15145*je.smoothstep(1.55-n.aspect,0,1),d)+.01241*a,je.lerp(Math.asin(c.y),.052,d)-.02267*a,f+23*r+.66667*a]}var ym=`
uniform vec4 course[16];
vec3 swellSlope(vec2 p,vec2 k,float frequency,float offset,float warp,vec2 view,float width,float depth){
  float span=width*length(k)+abs(dot(view,k))*depth;
  float keep=1.-smoothstep(.58,2.8,span);
  float a=dot(k,p)-frequency*clock+warp+offset;
  // Crest radiance is nonlinear. Suppress unresolved harmonics earlier
  // than the broad normals, especially along the long axis of a pixel.
  return vec3(normalize(k)*cos(a),sin(a)*exp(-.44*span*span))*keep;
}
// The ship always advances toward negative Z here. Invert its measured
// path as x(z) and interpolate in metres, with a continuous tangent at
// the knots. A fixed point on the sea retains the time it was crossed.
vec3 crossing(float z,out vec3 tangent){
  int i=0;
  for(int j=1;j<15;j++)if(course[j].y<z)i=j;
  vec4 a=course[max(i-1,0)],b=course[i],c=course[i+1],e=course[min(i+2,15)];
  float dz=max(.001,c.y-b.y);
  float f=clamp((z-b.y)/dz,0.,1.);
  float left=(c.x-a.x)/max(.001,c.y-a.y);
  float right=(e.x-b.x)/max(.001,e.y-b.y);
  float center=mix(b.x,c.x,f*f*(3.-2.*f))+dz*f*(1.-f)*mix(left,-right,f);
  float dx=6.*f*(1.-f)*(c.x-b.x)/dz+(1.-2.*f)*mix(left,-right,f)
           -f*(1.-f)*(left+right);
  tangent=vec3(dx,(c.zw-b.zw)/dz);
  return vec3(center,mix(b.z,c.z,f),mix(b.w,c.w,f));
}

// A family of neighbouring Gaussian filaments. Each has its own width,
// drift and lifetime. Integrate narrow strands into a continuous sheen
// where a grazing pixel covers multiple threads.
float skein(float u,float z,float lanes,float seed,float span){
  float x=u*lanes+seed;
  float pixel=lanes*span;
  float cell=floor(x);
  vec3 h=fract((cell+seed)*vec3(.1031,.11369,.13787));
  h+=dot(h,h.yzx+19.19);
  h=fract((h.xxy+h.yzz)*h.zyx);
  float run=z-(.47+1.26*h.z)*clock;
  float twist=run*(.071+.074*h.x)+6.283*h.y;
  float offset=fract(x)-.5+.25*(h.x-.5)+.12*sin(twist);
  float w=.048+.119*h.y*h.y;
  float spread=sqrt(w*w+.17*pixel*pixel);
  float fibre=exp(-offset*offset/(spread*spread))*w/spread;
  float life=.5+.5*sin(run*(.096+.146*h.y)+6.283*h.z+1.28*sin(.48*twist));
  float gloss=(.38+.62*h.x)*(.13+.87*life);
  float fade=1.-smoothstep(.29,.49,abs(offset));
  return mix(fibre*fade*gloss,.061,smoothstep(.19,.86,pixel));
}
vec3 braid(vec2 p,vec3 passAt,float warp,float wave,out float u,out float swell){
  float age=phase-passAt.z;
  // Low-frequency currents carry adjacent folds together. Finer wakes
  // bow in opposite directions; all remain bound to the water plane.
  float z=p.y;
  float a=.094*z-.37*clock;
  float b=.209*z-.31*clock+.53*sin(a);
  float breadth=(6.86+.426*age)*(1.+.133*cos(.74*b)+.11*sin(.55*a+1.4));
  float bend=(3.6*sin(a)+1.12*sin(b)+.76*(warp-.5))*smoothstep(0.,2.4,age);
  u=(p.x-passAt.x-bend)/breadth;
  swell=.32*z-.8*clock+.49*sin(2.2*u+a);
  float wash=.084*sin(b+2.42*u)+.025*sin(swell)+.005*wave;
  float x=u+.24*sin(.79*a+1.06*u+.8)+wash;
  float y=u-.37*sin(.96*a+.81*u+.74)+.063*cos(b-.82*u)+.65*wash;
  float v=u+.29*cos(.43*b-.73*u)+.24*sin(1.04*a+u)+.58*wash;
  return vec3(x,y,v);
}
vec3 silk(vec2 p,vec3 sea,float warp,vec2 view,float width,float depth,inout vec2 slope){
  if(phase<=3.||phase>=88.||p.y<=course[0].y||p.y>=course[15].y)return vec3(0.);
  vec3 tangent;
  vec3 passAt=crossing(p.y,tangent);
  float age=phase-passAt.z;
  float air=smoothstep(3.,9.,passAt.z)*(1.-smoothstep(9.2,14.,passAt.y));
  air*=smoothstep(.02,1.42,age)*(1.-smoothstep(8.85,14.98,age));
  air*=1.-smoothstep(73.,88.,phase);

  float u,swell;
  vec3 uv=braid(p,passAt,warp,sea.z,u,swell);
  if(abs(u)>2.4)return vec3(0.);
  // Estimate footprint from the projected water pixel and path tangent.
  // Avoid derivatives inside a non-uniform branch at the edges of the wake.
  float u2,w2;
  vec2 stepXZ=view*min(depth,.65);
  vec3 nearUV=braid(p+stepXZ,passAt+tangent*stepXZ.y,warp,sea.z,u2,w2);
  vec3 span=abs(nearUV-uv)*max(1.,depth/.65);
  span=sqrt(span*span+pow(width/(6.86+.426*age),2.));
  float x=uv.x,y=uv.y,v=uv.z;
  float z=p.y;
  float envelope=exp(-1.05*u*u)*(1.-smoothstep(1.43,2.23,abs(u)));
  // Broad pearlescent folds separate, then pass through each other as
  // they drift. Each carries its own strands instead of a common stripe.
  float first=exp(-7.6*x*x),second=exp(-10.8*y*y),third=exp(-13.6*v*v);
  float fold=.168*first+.152*second+.092*third;
  float ribbons=(.096+1.35*sqrt(first))*(.45*skein(x,z,4.56,12.4,span.x)+.32*skein(x,z,18.8,9.15,span.x))
               +(.099+1.26*sqrt(second))*(.48*skein(y,z,7.23,5.7,span.y)+.27*skein(y,z,32.9,17.9,span.y))
               +(.08+1.23*sqrt(third))*(.39*skein(v,z,11.93,43.8,span.z)+.21*skein(v,z,58.6,45.7,span.z));
  float sheen=.026+fold+ribbons;
  sheen*=.96+.054*sin(swell)+.038*sea.z;
  float light=air*envelope*.464*(1.-exp(-sheen*3.12));
  slope+=air*envelope*vec2(.15*sin(5.*x),.117*cos(swell));
  return mix(vec3(.68,.82,1.),vec3(.97,.985,1.),smoothstep(.02,.32,light))*light;
}
vec2 surface(vec3 d,float foot,out vec3 emission){
  emission=vec3(0.);
  float incidence=max(.0001,-d.y);
  float l=eye.y/incidence;
  if(l>380.)return vec2(0.);
  vec2 p=eye.xz+l*d.xz;
  vec2 view=d.xz/max(length(d.xz),.001);
  vec2 across=vec2(-view.y,view.x);
  float width=foot*l;
  float depth=width/incidence;
  float mask=(1.-smoothstep(85.,380.,l))*smoothstep(.002,.046,incidence);
  float warp=n(vec3(p*.077,.06*clock));
  float drift=n(vec3(.19*p+warp,-.082*clock));
  vec3 sea=
      .74*swellSlope(p,vec2(.37,-.66),.74,1.7,warp*2.,view,width,depth)
     +.62*swellSlope(p,vec2(-.81,.39),.94,4.3,warp*3.,view,width,depth)
     +.72*swellSlope(p,vec2(.53,1.74),1.31,2.8,drift*3.,view,width,depth)
     +.54*swellSlope(p,vec2(-1.75,-1.18),1.54,5.2,drift*4.,view,width,depth)
     +.44*swellSlope(p,vec2(.89,-3.32),1.84,.4,warp*4.+drift*2.,view,width,depth)
     +.32*swellSlope(p,vec2(3.75,2.24),2.06,3.3,drift*5.,view,width,depth);
  vec2 slope=sea.xy;
  emission=silk(p,sea,warp,view,width,depth,slope);
  vec2 ripple=vec2(dot(across,slope)*(.072+.4*incidence),dot(view,slope));
  ripple*=mask*(.0037+.0028*drift)*(.56+.44*smoothstep(.04,.30,incidence));
  return ripple;
}
`;var _m=`
// Rotate the original celestial pole 30 degrees east about world up.
// This basis is fixed in the world, even when the viewer looks around.
const float yaw30=.5235987756;
vec3 pole=normalize(vec3(sin(yaw30)-.084*cos(yaw30),.396,-cos(yaw30)-.084*sin(yaw30)));
vec3 spin(vec3 ray,float a){
 return ray*cos(a)+cross(pole,ray)*sin(a)+pole*dot(pole,ray)*(1.-cos(a));
}
float rampIntegral(float x,float w){
 float t=clamp(x/w,0.,1.);
 return w*t*t*t*(1.-.5*t)+max(0.,x-w);
}
float siderealAngle(){
 return .0075*(phase+held.x)+.094*(rampIntegral(phase-37.,31.)-rampIntegral(phase-78.,17.));
}
float trailSpeed(){
 return smoothstep(37.,68.,phase)-smoothstep(78.,95.,phase);
}
// Each cell denotes one fixed star in the co-rotating celestial frame.
// Its instantaneous image and the integral over its past path use exactly
// the same angular centre, spectrum, flux and point spread function.
vec3 stellarField(vec3 q,float foot,float speed){
 if(phase>=97.)return vec3(0.);
 vec3 east=normalize(cross(pole,vec3(0.,1.,0.)));
 vec3 high=cross(east,pole);
 vec2 plane=vec2(dot(q,east),dot(q,high));
 float radius=length(plane);
 if(radius<.001)return vec3(0.);
 float longitude=atan(plane.y,plane.x)/tau;
 float theta=atan(radius,dot(q,pole));
 float aa=max(.00013,foot*.55);
 vec3 light=vec3(0.);
 // Narrow latitude and longitude cells for fainter stars. Subdivide
 // each latitude circle in proportion to its circumference, with a
 // different meridian per row. Integer sector counts close the seam.
 for(int i=0;i<8;i++){
   float group=float(i);
   float density=89.+23.*group;
   float k=theta*density+fract(group*.618034);
   float row=floor(k);
   float latitude=(row+.5-fract(group*.618034))/density;
   float seed=group*43.57+3.4;
   float count=max(1.,floor((5.+.51*group*group)*sin(latitude)+.5));
   float cell=fract(longitude+hash(vec2(row,seed)).x)*count;
   vec2 id=vec2(row+seed,floor(cell)+seed);
   vec3 pos=hash(id+8.71),spectrum=hash(id+31.65);
   float crossTrack=(fract(k)-.31-.38*pos.x)/density;
   float turn=tau/count;
   float along=(fract(cell)-.09-.46*pos.y)*turn;
   float latitudeStar=theta-crossTrack;
   float radiusStar=sin(latitudeStar);
   float arcDistance=radiusStar*along;
   float power=exp(-.345*group)*(.30+.70*pos.z*pos.z);
   // A longer shutter for slow-moving circumpolar sources, where
   // projection otherwise hides a short arc inside its own stellar disc.
   float polar=1.-smoothstep(.05,.43,radiusStar);
   float outer=smoothstep(.42,.89,radiusStar)*smoothstep(.48,.93,power);
   float arc=min(.43*turn,(.008+.095*power+speed*(.012+.39*power))*(1.+.43*polar-.205*outer*speed));
   if(arcDistance<-.009||arcDistance>radiusStar*arc+.009)continue;
   float az=longitude*tau-along;
   vec3 source=cos(latitudeStar)*pole+radiusStar*(cos(az)*east+sin(az)*high);
   float band=exp(-9.*abs(dot(source,galacticNormal)));
   float flux=(.81+band*(.58+.43*group))*power*(2.22+.78*spectrum.y);
   flux*=1.+.32*polar;
   flux*=.965+.035*sin(clock*(.59+spectrum.x)+tau*spectrum.y);
   vec3 color=mix(vec3(.43,.68,1.),vec3(.97,.98,1.),spectrum.x);
   color=mix(color,vec3(1.,.79,.62),.84*smoothstep(.86,.99,spectrum.z));

   float w=(.00023+.00072*sqrt(power))*(.83+.34*spectrum.y)*(1.-.072*outer);
   float sigma=sqrt(w*w+aa*aa);
   float radial=crossTrack/sigma;
   float tangent=arcDistance/sigma;
   float dist2=radial*radial+tangent*tangent;
   float peak=w/sigma;
   float head=exp(-dist2)+(.081+.089*power)*exp(-.115*dist2);
   // The leading half of the exposure overlaps the photosphere. A
   // normalized shutter age tapers both brightness and colour to zero.
   float age=clamp(along/arc,0.,1.);
   float shutter=smoothstep(-1.2,1.2,tangent)*(1.-smoothstep(.08,1.,age))*exp(-1.34*age);
   float line=exp(-radial*radial)+.085*exp(-.21*radial*radial);
   vec3 tail=mix(color,color*vec3(.26,.70,1.18),smoothstep(.0,.78,age));
   float support=1.-smoothstep(.235,.307,abs(crossTrack)*density);
   float exposure=(.22+.39*sqrt(power))*(.78+.22*speed);
   light+=flux*support*peak*(color*peak*head+tail*line*exposure*shutter);
 }
 return light*smoothstep(.001,.027,radius)*(1.-smoothstep(85.,97.,phase));
}
// A low bank over the distant horizon. Keep the moon and the initial
// Milky Way clear, letting the darker blue bank gather as the sky turns.
vec3 midnight(vec3 c,vec3 d,float weight){
 if(weight<.001||d.y>.44)return c;
 vec3 q=vec3(d.x,d.y,d.z)*vec3(7.,9.,7.)+vec3(.060*clock,.0,9.);
 float broad=dust(q);
 float fine=dust(q*4.3+broad*.88);
 float height=.035+.127*smoothstep(.14,.61,abs(d.x))+.1*(n(q*.62)-.5);
 float cloud=height-d.y+.31*(broad-.48)+.092*(fine-.49);
 float bank=smoothstep(-.012,.015,cloud);
 float silver=exp(-max(0.,cloud)*25.);
 vec3 ink=mix(vec3(.051,.102,.181),vec3(.071,.215,.381),smoothstep(-.05,.19,d.y+.19*(fine-.51)));
 ink+=vec3(.026,.055,.093)*silver*smoothstep(.035,.18,d.y);
 float haze=.8*exp(-d.y*11.);
 return mix(c,mix(mix(c,ink,bank),vec3(.063,.115,.172),haze),weight);
}
vec3 borealis(vec3 d){
 float weight=smoothstep(15.,26.,phase)*(1.-smoothstep(38.,50.,phase));
 if(weight<=0.||d.y<.005)return vec3(0.);
 float az=atan(d.x,-d.z);
 float region=exp(-pow(abs(az+.57)*1.65,2.))+.38*exp(-pow(abs(az-.78)*3.,2.));
 vec3 c=vec3(0.);
 for(int i=0;i<3;i++){
   float k=float(i);
   float u=az+.018*clock+.041*k;
   float bend=.046*sin(7.*u+.2*k)+.012*sin(18.*u+.08*clock)+.027*sin(4.*u);
   float base=.135+.067*k+bend+.032*cos(5.*az);
   float h=d.y-base;
   float folds=.24+.43*n(vec3(az*37.+k+clock*.19,3.+clock*.093,14.))+
       .33*n(vec3(az*129.+clock*.31+d.y*9.,k,clock*.18));
   float curtain=smoothstep(-.018,.025,h)*exp(-max(0.,h)*10.)*folds;
   vec3 col=mix(vec3(.055,.91,.65),vec3(.29,.29,.88),smoothstep(.01,.2,h));
   c+=col*curtain*(.74-.17*k);
 }
 return c*region*weight;
}
// Work in angular coordinates. Each point in the tail has its own
// ignition time and cools after the nucleus has gone by.
vec3 meteor(vec3 d,float age,vec3 from,vec3 to,float duration,float cooling,float pixel){
 if(age<=0.||age>duration+5.*cooling)return vec3(0.);
 vec3 a=normalize(from),b=normalize(to);
 vec3 axis=normalize(cross(a,b)),tangent=cross(axis,a);
 float arc=acos(clamp(dot(a,b),-1.,1.));
 float x=atan(dot(d,tangent),dot(d,a));
 float u=x/arc;
 float speed=arc/duration;
 float past=age-duration*u;
 float fade=max(past,0.)/cooling;
 float shine=smoothstep(0.,.22,u)*(1.-smoothstep(.68,1.,u));
 float heat=smoothstep(0.,.2,age/duration)*(1.-smoothstep(.69,1.,age/duration));
 float side=dot(d,axis);
 float headDist=length(vec2(side,past*speed));
 float radius=.0015+.001*heat;
 float core=exp(-pow(headDist/max(radius,pixel),2.));
 float halo=exp(-headDist*154.)+.12*exp(-headDist*44.);
 float w=.00027+.00136*exp(-fade*1.55);
 float blur=sqrt(w*w+pixel*pixel);
 float tail=exp(-side*side/(blur*blur))*w/blur;
 float haze=exp(-abs(side)*246.);
 tail+=.22*haze+.11*exp(-abs(side)*91.)*exp(-fade*1.6);
 tail*=exp(-fade*1.13)*(1.-smoothstep(3.,5.,fade))*smoothstep(-.008,.025,past);
 vec3 light=heat*(vec3(2.7,2.9,3.)*core+vec3(.46,.73,1.3)*halo);
 // The diffuse train spreads after the fine core has cooled.
 float train=exp(-abs(side)*116./(1.+.27*fade))*smoothstep(.04,.46,past)
           *exp(-.82*fade)*(1.-smoothstep(3.,5.,fade));
 return light+shine*(vec3(.76,.91,1.26)*tail+vec3(.14,.26,.45)*train);
}
vec3 perseids(vec3 d,float foot,bool water){
 float t=phase-67.+held.y;
 if(t<0.||t>16.||d.y<.065)return vec3(0.);
 float px=max(.00038,foot*.59)*(water?1.85:1.);
 vec3 shower=meteor(d,t,vec3(-.86,.69,-1.),vec3(-.175,.245,-1.),2.35,.46,px)*1.38;
 // Widely spaced companions, crossing at slightly different inclinations.
 shower+=.61*meteor(d,t-2.63,vec3(.18,.64,-1.),vec3(.63,.295,-1.),1.19,.29,px);
 shower+=.47*meteor(d,t-4.27,vec3(-.94,.5,-1.),vec3(-.54,.19,-1.),1.6,.27,px);
 shower+=.78*meteor(d,t-5.45,vec3(-.48,.74,-1.),vec3(.04,.36,-1.),1.63,.36,px);
 shower+=.43*meteor(d,t-7.8,vec3(.52,.57,-1.),vec3(.89,.28,-1.),1.13,.21,px);
 shower+=.53*meteor(d,t-9.28,vec3(-.84,.68,-1.),vec3(-.43,.33,-1.),1.44,.3,px);
 return shower*smoothstep(.065,.18,d.y)*(water?.235:1.);
}
`;var wm="./assets/galaxy-ZSK5TET3.webp";var Ho,Mc,bm=new xo;function Vu(){return Mc||(Mc=bm.loadAsync(wm).then(n=>{n.wrapS=Rt,Ho?.dispose(),Ho=n}).catch(n=>{throw Mc=null,n})),Mc}var Mm=bm.loadAsync("data:image/webp;base64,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").then(n=>{n.wrapS=Rt,Ho?n.dispose():Ho=n}),K2=`
precision highp sampler3D;
varying vec2 v;
uniform sampler3D field;
uniform sampler2D atlas,front,reflection,dawnFrame;
uniform vec3 ship,eye;
uniform mat4 rays;
uniform float clock,phase;
uniform vec2 held;

const float tau=6.2831853;
float n(vec3 p){
 vec3 q=floor(p),f=fract(p);
 return textureLod(field,(q+f*f*(3.-2.*f)+.5)/64.,0.).r;
}
float dust(vec3 p){
 mat3 rot=mat3(.0,.80,.60,-.8,.36,-.48,-.6,-.48,.64);
 float s=0.,w=.51;
 for(int i=0;i<7;i++){
   s+=w*n(p);
   p=rot*p*2.071+9.47;
   w*=.515;
 }
 return s;
}
vec3 hash(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
 a+=dot(a,a.yxz+33.33);
 return fract((a.xxy+a.yxx)*a.zyx);
}
vec3 galacticNormal=normalize(vec3(.86,-.51,.14));
${ym}
${_m}
vec3 sky(vec3 world,float foot,float rough,bool water){
 float trails=trailSpeed();
 vec3 d=spin(world,-siderealAngle());
 float y=max(world.y,0.);
 vec3 up=galacticNormal;
 vec3 X=normalize(cross(vec3(0.,1.,0.),up));
 vec3 Y=cross(up,X);
 vec3 g=vec3(dot(d,X),dot(d,Y),dot(d,up));
 float az=atan(g.y,g.x);
 float lat=asin(clamp(g.z,-1.,1.));
 vec2 uv=vec2(.5-(az-.22)/tau,.5+lat/3.14159265);
 // Use only the extended galactic light of the map. All resolved
 // sources come from the same spherical catalogue as their exposures.
 float lod=1.85+.94*rough;
 float census=textureLod(atlas,uv,lod).r;
 float mass=textureLod(atlas,uv,lod+1.3).r;
 float cloud=pow(max(.0,.59*census+.41*mass),1.65);
 float wide=dust(g*4.+vec3(0.,.0,3.));
 float gas=dust(g*14.+wide*2.1+vec3(17.,0.,3.));
 float curl=dust(g*52.+vec3(gas*3.6,2.,7.));
 float drift=dust(g*113.+4.*gas);
 float offset=lat+.05*(wide-.5);
 float band=exp(-abs(offset)*4.1);
 float core=exp(-abs(offset)*10.3);
 float spine=exp(-abs(offset+.037*(gas-.46))*23.);
 float matter=clamp(.49+1.68*(gas-.5)+1.16*(curl-.51)+.72*(drift-.5),.03,1.25);
 float light=exp(-2.7*length(g-normalize(vec3(.962,.26,.0))));
 vec3 c=mix(vec3(.064,.125,.244),vec3(.009,.022,.093),smoothstep(.0,.5,y));
 c+=vec3(.054,.022,.106)*wide;
 vec3 atmosphere=c;
 vec3 hue=mix(vec3(.037,.32,.7),vec3(.46,.21,.68),smoothstep(.28,.74,wide));
 hue=mix(hue,vec3(.86,.36,.58),smoothstep(.55,.91,gas)*.69);
 c+=hue*band*(.12+.27*matter);
 c+=mix(vec3(.12,.62,.95),vec3(1.,.59,.95),light*gas*1.74)*cloud*(.54+.76*matter);
 float vein=dust(g*23.+curl*1.8+5.);
 float block=spine*smoothstep(.37,.59,vein)*.88;
 c+=mix(vec3(.27,.58,.88),vec3(1.,.69,.58),light)*core*pow(matter,1.55)*(.21+light*.31);
 c*=1.-block*.85;
 c+=vec3(.15,.29,.48)*max(.0,curl-.49)*band;
 // Extinguish low galactic dust first as the original coast emerges.
 float elevation=smoothstep(.0,.52,y);
 c=mix(c,atmosphere,smoothstep(86.+5.*elevation,97.+7.*elevation,phase));
 c=max(vec3(0.),c)-max(vec3(0.),c-.71)*.54;
 c=mix(c,c*.72+vec3(.014,.033,.065),trails);
 vec3 stars=stellarField(d,foot*(1.+.25*rough),trails)*(water?.82:1.)*smoothstep(.01,.098,y);
 c+=borealis(world)+perseids(world,foot,water);
 d=world;
 vec3 moon=normalize(vec3(-.628,.292,-1.));
 float a=length(d-moon);
 c+=stars*mix(smoothstep(.026,.069,a),1.,smoothstep(29.,32.,phase));
 float b=length(d-normalize(moon+vec3(.007,.006,0.)));
 c+=(1.-smoothstep(18.,32.,phase))*vec3(.54,.79,1.)*(.21*exp(-a*10.)+.46*exp(-a*48.)+1.35*(1.-smoothstep(.021,.023,a))*smoothstep(.020,.022,b));
 c+=vec3(.07,.085,.10)*exp(-y*27.)*(.46+wide);
 return midnight(c,d,smoothstep(43.,62.,phase)*(1.-smoothstep(86.,100.,phase)));
}
void main(){
 vec2 screen=v*2.-1.;
 vec3 d=normalize((rays*vec4(screen,.5,1.)).xyz);
 float foot=length(dFdy(d));
 vec2 ripple=vec2(0.);
 vec3 emission=vec3(0.);
 if(d.y<0.)ripple=surface(d,foot,emission);
 float rough=smoothstep(.012,.087,-d.y)*(1.-smoothstep(.125,.42,-d.y));
 // A distant wave field fills a pixel with many different surface normals.
 // Use their gentler mean slope for the celestial reflection.
 vec2 meanSlope=ripple*(1.-.59*rough-.32*smoothstep(.18,.72,-d.y));
 vec3 reflected=normalize((rays*vec4(screen+2.*meanSlope,.5,1.)).xyz);
 vec3 D=d.y<0.?vec3(reflected.x,abs(reflected.y),reflected.z):d;
 vec3 c=sky(D,foot,rough,d.y<0.);
 if(d.y<0.)c*=mix(vec3(1.),vec3(.83,.91,.97),smoothstep(.0,.22,-d.y));
 if(phase>=85.){
   float horizon=exp(-abs(d.y)*6.);
   float bloom=smoothstep(85.,100.,phase)*(1.-smoothstep(99.,114.,phase));
   c=c*(1.-smoothstep(87.,109.,phase)*.78)+bloom*vec3(.66,.295,.18)*horizon;
   float rise=smoothstep(91.-horizon*4.,116.-horizon*5.,phase);
   vec3 tint=mix(vec3(.72,.52,.70),vec3(1.),smoothstep(94.,116.,phase));
   c=mix(c,texture2D(dawnFrame,v).rgb*tint,rise);
 }
 float leave=1.-smoothstep(114.,117.9,phase);
 if(d.y<0.){
   float tide=smoothstep(94.,110.,phase);
   vec2 hit=vec2(v.x,1.-v.y)+vec2(ripple.x,-ripple.y)*(1.+2.8*tide);
   vec4 m=texture2D(reflection,hit);
   // Let the small warm reflections stretch and break on capillary
   // ripples without adding roughness to the reflected sky.
   if(d.y<-.01&&phase<96.){
     float drift=n(vec3(d.x*51.,d.y*380.,clock*.82));
     vec2 wave=vec2(.00085*(drift-.5),.0015+.005*drift);
     vec4 blur=.5*(texture2D(reflection,hit+wave)+texture2D(reflection,hit-wave));
     vec3 light=max(m.rgb,blur.rgb);
     float warmth=smoothstep(.34,.76,light.g)*smoothstep(.055,.21,light.r-light.b);
     m=mix(m,blur,.54*warmth*smoothstep(.01,.049,-d.y));
     m*=1.-warmth*(.23-.15*drift);
   }
   if(tide>0.){
     vec2 delta=vec2(.0007,.0036)*tide;
     m=(2.*m+texture2D(reflection,hit+delta)+texture2D(reflection,hit-delta)
        +texture2D(reflection,hit+2.*delta)+texture2D(reflection,hit-2.*delta))/6.;
   }
   // Looking back, the coast has its own rippled reflection of the same gate.
   m*=leave*(1.-.72*tide)*(1.-smoothstep(.0,.45,d.z)*smoothstep(90.,111.,phase));
   c=m.rgb+c*(1.-m.a);
   // Preserve the reflected hull and the bright spine of the Milky Way.
   float glimmer=smoothstep(.30,.70,dot(c,vec3(.21,.72,.07)));
   c+=emission*(1.-.82*m.a)*(1.-.65*clamp(c,0.,1.))*(1.-.08*glimmer);
 }
 vec4 fg=texture2D(front,v)*leave;
 c=c*(1.-fg.a)+fg.rgb;
 if(phase<10.){
   float remaining=1.-smoothstep(.1,9.8,phase);
   vec3 p=d*2.4+vec3(.043*clock,.4,-.21*phase);
   float w=dust(p);
   float veil=smoothstep(.0,1.,remaining+1.48*(w-.50)*sin(3.14159*remaining));
   vec3 vapor=mix(vec3(.144,.178,.325),vec3(.282,.337,.537),mix(.5,w+.46*d.y,smoothstep(.0,2.8,phase)));
   c=mix(c,vapor*(1.-.35*smoothstep(0.,9.,phase)),veil);
 }
 gl_FragColor=vec4(c,1.);
}`;function Sm(n,e){let t=Array.from({length:16},()=>new It),i=new hn,s=new qt,r=new nt().makeScale(1,-1,1),o=new En,a=new wn,c=()=>new Gt(1,1,{samples:pt?0:4}),l=c(),h=c(),u={course:{value:t},held:{value:new Le},dawnFrame:{value:null},atlas:{value:null},field:sc(),front:{value:l.texture},reflection:{value:h.texture},eye:{value:new U},rays:{value:new nt},clock:{value:0},phase:{value:0},ship:{value:new U}},f=new ze({uniforms:u,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:K2,depthTest:!1,depthWrite:!1});o.add(new Ue(new it(2,2),f));function d(g,v,m,p,x,_,y){if(p>3&&p<88)for(let C=0;C<t.length;C++){bc(i,Math.max(0,p-C),x+at-C);let w=i.position;t[C].set(w.x,w.z,w.y,p-C)}u.held.value.copy(y),u.dawnFrame.value=_;let S=v.width,M=v.height;u.atlas.value=Ho,u.clock.value=x,u.phase.value=p,u.eye.value.copy(g.position),u.ship.value.copy(m.position),u.rays.value.copy(g.matrixWorld).setPosition(0,0,0).multiply(g.projectionMatrixInverse),s.copy(g),s.matrixAutoUpdate=!1,s.matrix.copy(r).multiply(g.matrixWorld).multiply(r),s.matrixWorldNeedsUpdate=!0;let A=n.getClearAlpha();n.setClearAlpha(0),l.setSize(S,M),h.setSize(S,M),n.setRenderTarget(h),n.render(e,s),n.setRenderTarget(l),n.render(e,g),n.setClearAlpha(A),n.setRenderTarget(v),n.render(o,a)}return d.prepare=()=>n.compileAsync(o,a),d}var j2=`
  if(twilight>0.&&abs(C.w-4.)>.45){
    vec3 natural=color;
    vec3 skyBlue=vec3(.49,.73,1.);
    float silk=1.-step(.45,abs(C.w-2.));
    float key=smoothstep(-.15,.93,d);
    float sheen=pow(max(0.,dot(r,l)),8.);
    float crest=smoothstep(.08,.98,n.y);
    color*=vec3(.82,.86,.95);
    color+=skyBlue*(.14*rim+.20*crest+.11*key+.12*silk*sheen);
    color+=vec3(.68,.87,1.)*crest*(.085+.32*rim)*(.5+.5*key);
    // Reflected starlight catches the rims of the metal bands on both sides.
    vec3 waterMoon=vec3(l.x,-l.y,l.z);
    float reflected=pow(max(dot(r,waterMoon),0.),32.);
    color+=metal*(vec3(.25,.15,.044)*base+
           vec3(.71,.86,1.)*(.39*spec+.21*reflected+.07*rim));
    float wood=1.-step(.45,abs(C.w-3.));
    // The elongated saloon casts a soft pool of amber light on the lower
    // silk gores and picks out the planking below each cabin window.
    float z=P.z+.16;
    float warmth=exp(-.061*z*z)*(.98+.02*sin(clock*1.7+P.z*2.));
    float belly=smoothstep(.19,2.74,-P.y)*smoothstep(-3.6,-2.68,P.y);
    float rail=exp(-1.6*abs(P.y+4.39));
    float ports=exp(-3.4*abs(P.y+4.88))*(.7+.3*cos(P.z*9.9733));
    color+=warmth*vec3(1.,.49,.136)*(belly*(.29+.14*silk+.23*metal)
                          +(rail+.68*ports)*(.10+.28*wood+.13*metal));
    color-=max(color-.83,0.)*.56;
    color=mix(natural,color,twilight);
  }
  gl_FragColor=vec4(color,1.);`;function Tm(n){let e=ec(n),t=new U(-.48,.42,-1).normalize(),i=e.root.children.find(s=>s.geometry?.attributes.paint).material;return i.fragmentShader=i.fragmentShader.replace("gl_FragColor=vec4(color,1.);",j2),{root:e.root,update(s,r){e.update(s,1-je.smoothstep(r,94,109),t)}}}var $2=[...jp,...vm],Ot=n=>document.getElementById(n),ui=Ot("view"),Rn=Ot("menu"),Em=Ot("status"),Am=!1,Yi=!1;function Hr(n){Em.textContent=n,Em.hidden=!n}window.addEventListener("error",n=>Hr(n.message));var on=new Kl({canvas:ui,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),qi=new En,Pt=new qt(43,16/9,.13,8e4),Hn=new Gt(2,2,{samples:pt?0:4,depthTexture:new Ss(2,2,yi)}),Hi=Np(on),Gr=new qt,J2=new nt().extractRotation(mu),Wi=ec(qi),Pc=new En,Gu=new Gt(1,1,{depthBuffer:!1}),Tc,Dc,Yu,Uc,Pm,Dm,Nc,Lc,Um,Ec,Fc,Nm=new En,Q2=new wn,Wu=new Gt(1,1,{depthBuffer:!1}),ft={frame:{value:Hn.texture},resolution:{value:new Le},ev:{value:0},previousView:{value:null},dissolve:{value:1},lowView:{value:!1},depth:{value:Hn.depthTexture},cloud:sc(),marker:{value:0},driftTime:{value:0},toWorld:{value:new nt},eye:{value:new U},radiant:{value:0},flare:{value:new Le},loopVeil:{value:0}},Xs=new En,Lm=kp(Xs,ft.cloud),Ys=Lm?.env;Object.assign(ft,{medium:{value:null},loopColor:{value:new U(1,.972,.938)},gateShift:{value:new U},coastFrame:{value:Hn.texture},landed:{value:0},home:{value:0},afterDark:{value:!1},flightTime:{value:0}});function Fm(n=!1){Yu??=gp(qi,on),n||(Uc??=uu(qi,Wi.root.position)),Pm??=_p(qi,hi),Dm??=xp(qi,hi),Nc??=Sp(qi,Wi.root.position)}function km(n=!1){n||(Lc??=du(Xs,Ys)),Um??=zp(Xs,Ys),Ec??=vp(Xs,Ys)}function Om(){Fc??=Vp(on,Ys,ft)}function zm(){Tc??=Tm(Pc),Dc??=Sm(on,Pc)}var e3=new ze({uniforms:ft,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
  uniform sampler2D frame,previousView,coastFrame;
  uniform float dissolve,home,landed;
  uniform bool afterDark;
  uniform bool lowView;
  uniform vec2 resolution,flare;
  uniform float ev,radiant,loopVeil;
  varying vec2 v;
  ${Tp}
  uniform sampler2D medium;
  uniform float flightTime;
  uniform vec3 loopColor;
  void main(){
    vec2 dp=.32/resolution;
    vec3 c=.25*(texture2D(frame,v+dp).rgb+texture2D(frame,v-dp).rgb+
        texture2D(frame,v+vec2(dp.x,-dp.y)).rgb+texture2D(frame,v+vec2(-dp.x,dp.y)).rgb);
    if(landed>0.){
      vec3 clear=.25*(texture2D(coastFrame,v+dp).rgb+texture2D(coastFrame,v-dp).rgb+
        texture2D(coastFrame,v+vec2(dp.x,-dp.y)).rgb+texture2D(coastFrame,v+vec2(-dp.x,dp.y)).rgb);
      c=mix(c,clear,landed);
    }
    if(lowView){
      float rack=smoothstep(45.2,48.25,marker);
      float focal=mix(.59,.044,rack);
      float reciprocal=(1.-texture2D(depth,v).r)/.13;
      float blur=min(.016,abs(reciprocal-focal)*.0155);
      vec3 b=c;
      float w=1.;
      vec2 q=vec2(1.,0.);
      for(int i=0;i<32;i++){
        float r=sqrt((float(i)+.5)/32.);
        vec2 tap=v+q*r*blur*resolution.y/resolution;
        float di=(1.-texture2D(depth,tap).r)/.13;
        float weight=1.-.92*smoothstep(.24,.68,(reciprocal-di));
        b+=weight*texture2D(frame,tap).rgb;
        w+=weight;
        q=mat2(-.73737,.67549,-.67549,-.73737)*q;
      }
      c=b/w;
    }
    vec3 haze=vec3(0.);
    vec2 p=vec2(1.,0.);
    for(int i=0;i<16;i++){
      float t=float(i+1)/16.;
      vec3 l=texture2D(frame,v+p*(.001+.025*t*t)*resolution.y/resolution).rgb;
      haze+=smoothstep(.72,1.,dot(l,vec3(.3,.55,.15)))*l;
      p=mat2(-.73737,.67549,-.67549,-.73737)*p;
    }
    float day=afterDark?0.:smoothstep(31.,37.,marker);
    if(flightTime<0.){
    vec3 nightGrade=c+haze*(.17/16.)*(1.-c);
    c+=haze*((.088+.061*day)/16.)*(1.-.55*c);
    c=clamp(c,0.,1.);
    c+=mix(.67,.51,day)*(c-mix(.72,.615,day))*c*(1.-c);
    c=mix(vec3(dot(c,vec3(.265,.61,.125))),c,mix(1.095,.99,day));
    c+=vec3(.033,.034,.059)*(1.-c)*(1.-c)*day;
    c+=vec3(-.023,.006,.027)*(1.-c);
    if(afterDark)c=mix(nightGrade,c,home);
    }else{
      c+=haze*(.029/16.)*(1.-c);
      c+=.21*c*(1.-c)*(c-.53);
    }
    vec2 st=(v-.5);
    vec2 glow=(v-flare)*vec2(resolution.x/resolution.y,1.);
    c+=vec3(.216,.119,.058)*radiant*exp(-3.1*length(glow))*day;
    if(flightTime> -44.){
      vec2 pix=1./vec2(textureSize(medium,0));
      vec4 clouds=texture2D(medium,v);
      float z=texture2D(depth,v).r;
      float w=1.;
      for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){
        if(j==0&&k==0)continue;
        vec2 tap=v+vec2(float(j),float(k))*pix*1.16;
        float zz=texture2D(depth,tap).r;
        float weight=.78*(1.-smoothstep(.00015,.00075,abs(zz-z)));
        clouds+=texture2D(medium,tap)*weight;
        w+=weight;
      }
      clouds/=w;
      c=c*clouds.a+clouds.rgb;
    }
    c*=1.015-.135*dot(st,st);
    if(marker<39.)c=cloudPass(c,v);
    if(afterDark&&home>0.)c=mix(c,cloudPass(c,v),home);
    c=mix(c,loopColor,loopVeil);
    c=clamp(c*exp2(ev*.52),0.,1.);
    float d=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    c+=(d-.5)/255.;
    if(dissolve<1.)c=mix(texture2D(previousView,v).rgb,c,dissolve);
    gl_FragColor=vec4(c,1.);
  }`});Nm.add(new Ue(new it(2,2),e3));function Bm(n,e){on.setSize(n,e,!1),Pt.aspect=n/e;let t=pt?1:Math.max(1,Math.min(2,Math.sqrt(54e5/(n*e))));Hn.setSize(Math.round(n*t),Math.round(e*t)),ft.resolution.value.set(n,e)}var Wn=!1,kc=!1;function Zu(){if(!Wn){let n=Math.min(devicePixelRatio,Math.sqrt((pt?78e4:42e5)/(innerWidth*innerHeight)));Bm(Math.round(innerWidth*n),Math.round(innerHeight*n))}}window.addEventListener("resize",Zu);Zu();var Vm=U,Sc=new Vm,Cm=new Vm(-.55,.46,-1).normalize(),Ht=vn,Wt=Yi?Vr:0,Cn="film",Ei=Wt,Tt=Wt,Yo=0,Zo=0,qu=0,Oc=43,us=new Set,Ko=!1,Ac=up(),Ku=mp(Hi.scene,Pt,Ac.arch),Mn=df({camera:Pt,guideOnOpen:!1,reading:()=>Ku.reading,film:()=>Cn==="film",paused:Wm,toggleMenu:tf,locked:()=>Wn,cancel:()=>{kc=!0},zoom:n=>{qu=je.clamp(qu+n,-20,25)},limit:1900,ceiling:520,ground:(n,e)=>Tt>=at&&Ht>at?.6:Tt>=Zt?-55:Tt<ei?.85:hi(n,e)+.89});function Bc(n,e=!1){let t=Cn==="film";Mn.returning&&n!=="film"&&!e&&(Yo=-Pt.rotation.y,Zo=Pt.rotation.x,Mn.reset()),Cn=n,e&&Ku.reset(),Mn.modeChanged(t,e)}function ju(n,e=n){let t=n>=at&&Ht>at?xm(Pt,n-at,e-at):gu(Pt,n,e);Yo=t[0],Zo=t[1],Oc=t[2]}var Zs=0,jo=new Le,Cc=new Le,t3=at+67;function Gm(n,e,t){e>=at&&(n.x+=t),e>=t3&&(n.y+=t)}function Wo(n,e,t=0,i=n+Zs,s=0){Ko||e<Tt?Cc.set(0,0):Cc.copy(jo),Gm(Cc,e,s);let r=$2.find(([o,a])=>o>Wt&&o<Ht&&Math.abs(e-o)<a);if(Cn==="film"&&r){let[o,a]=r;Wu.setSize(ui.width,ui.height),Hu(n,e,t,o-1,Wu,1,i),Hu(n,e,t,o,null,je.smoothstep(e,o-a,o+a),i)}else Hu(n,e,t,e,null,1,i)}function Hu(n,e,t,i,s,r,o){Cn==="film"&&ju(e,i),Pt.fov=je.clamp(Oc+qu,20,95),Mn.orient(Yo,Zo,Ko),Pt.updateProjectionMatrix(),Pt.updateMatrixWorld();let a=e>=at&&Ht>at;ft.landed.value=je.smoothstep(e,vn-2,vn-.1),ft.afterDark.value=a,ft.home.value=je.smoothstep(e,at+95,vn-1),ft.frame.value=a&&ft.landed.value<1?Gu.texture:Hn.texture;let c=Hi&&e<ei;Ku.update(Mn,c,Wn||Ko);let l=e>=Zt;if(a){Dc||zm();let u=pt?1:Math.max(1,Math.min(1.5,Math.sqrt((Wn||Am?51e5:28e5)/(ui.width*ui.height))));Gu.setSize(Math.round(ui.width*u),Math.round(ui.height*u)),bc(Tc.root,e-at,n),Tc.update(n,e-at);let f=e>=at+85;if(f){Gr.copy(Pt),Gr.position.add(Jl),Ac.place(Hi.scene,!0,e-at,n-at),Gr.updateMatrixWorld(),Wi?.root.parent===Hi.scene&&Wi.root.removeFromParent();let d=n-vn+72;Hi.prepare(Gr,d,Hn.width,Hn.height,d),on.setRenderTarget(Hn),on.render(Hi.scene,Gr)}ft.landed.value<1&&(Ac.place(Pc,!1,e-at,n-at),Dc(Pt,Gu,Tc.root,e-at,n-at,f?Hn.texture:null,Cc))}else{let u=l?Xs:c?Hi.scene:qi;Lm.update(e-Zt,o-Zt),Wi.root.parent!==u&&u.add(Wi.root),Kp(Wi.root,e,n),Wi.update(n,l?Ys.dusk.value:0,l?Ys.sunDir.value:null),l?((!Ec||!Lc)&&km(),Lc(n),Um(n-Zt),$p(Ec.root,e,n),Ec.update(n)):c?(Ac.place(Hi.scene,!0,vn-at,n+vn-at),Hi.prepare(Pt,n+72,Hn.width,Hn.height,o+72)):((!Uc||!Nc)&&Fm(),Yu(o),Uc(n),Dm(n),Pm(n),Nc(n,Pt)),on.setRenderTarget(Hn),on.render(u,Pt)}ft.flightTime.value=a||Ht<=Uo?-60:e-Zt,ft.gateShift.value.set(0,0,0),l||ft.gateShift.value.copy(lc),ft.marker.value=e-Bn,ft.driftTime.value=n-Bn-(a?vn:0),ft.lowView.value=i>=Bn+44&&i<Bn+51,ft.previousView.value=r<1?Wu.texture:null,ft.dissolve.value=r,e>at-1.6&&e<at&&Ht>at?(ft.loopVeil.value=.86*je.smoothstep(e,at-1.6,at),ft.loopColor.value.set(.206,.255,.428)):ft.loopVeil.value=t,ft.toWorld.value.copy(Pt.matrixWorld).setPosition(0,0,0).multiply(Pt.projectionMatrixInverse);let h=a&&ft.home.value>0;ft.eye.value.copy(h?Gr.position:Pt.position),(c||h)&&(ft.eye.value.applyMatrix4(mu),ft.toWorld.value.premultiply(J2)),ft.radiant.value=l?0:je.smoothstep(Pt.getWorldDirection(Sc).dot(Cm),.2,.83),Sc.copy(Cm).multiplyScalar(500).add(Pt.position).project(Pt),ft.flare.value.set(Sc.x*.5+.5,Sc.y*.5+.5),ft.flightTime.value>-44&&(Fc||Om(),Fc(ui.width,ui.height,Wn||Am)),on.setRenderTarget(s),on.render(Nm,Q2)}var Ai=Ot("phase"),Rc=Ot("speed"),Ic=Rn.querySelector("details"),qo=Ot("volume"),Xi=gf({solo:Yi,volume:qo});qo.oninput=()=>{Ju(qo),Ot("level").value=qo.value+"%"};qo.oninput();var n3=[0,Hp,Zt,Vr],Xu=[0,ei,Zt,at],Xo=[...Ot("chapters").children];Ai.min=Wt;Ai.max=Ht;Xo.forEach((n,e)=>{Yi&&e!==3?n.remove():n.onclick=()=>ef(n3[e])});Ic.ontoggle=()=>{Rn.scrollTop=Ic.open?Math.min(Ic.offsetTop-6,Rn.scrollHeight-Rn.clientHeight):0};var $o=Ot("exportRoute"),$u=[{name:Yi?"\u6C34\u5929\u4E00\u8272":"\u5B8C\u6574\u822A\u7A0B",from:Wt,to:Ht}];Yi||Xo.forEach((n,e)=>{let t=n.lastChild.textContent;$u.push({name:n.firstChild.textContent+" "+t,from:Xu[e],to:Xu[e+1]??vn})});$u.forEach(({name:n,from:e,to:t},i)=>$o.add(new Option(n+" \xB7 "+(t-e)+" \u79D2",String(i))));Ot("routeLabel").hidden=Yi;$o.onchange=()=>{Ot("whole").textContent=Yi?"\u5BFC\u51FA\u6C34\u5929\u4E00\u8272 MP4":$o.selectedIndex?"\u5BFC\u51FA\u6240\u9009\u7AE0\u8282 MP4":"\u5BFC\u51FA\u5B8C\u6574\u822A\u7A0B MP4"};$o.onchange();function Rm(n){return[Math.floor(n/60),Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":")}function Ju(n){n.style.setProperty("--fill",100*(n.value-n.min)/(n.max-n.min)+"%")}function Qu(){Ai.value=Tt,Ju(Ai);let n=Rm(Tt-Wt)+" / "+Rm(Ht-Wt);Ot("position").value!==n&&(Ot("position").value=n);let e=0;for(;Tt>=Xu[e+1];)e++;if(!Xo[e].hasAttribute("aria-current")){for(let t of Xo)t.removeAttribute("aria-current");Xo[e].setAttribute("aria-current","step")}}Rc.oninput=()=>{Ju(Rc),Ot("rate").value=Number(Rc.value).toFixed(2)+"\xD7"};Rc.oninput();function ef(n,e=!0){n>=at&&sf(),us.clear(),Xi.seek(),Tt=Ei=n,Zs=0,jo.set(0,0),ft.loopColor.value.set(1,.972,.938),ju(n),Bc("film",!0),e&&(Rn.hidden=!0,Mn.menuChanged())}ef(Wt,!1);var Im=0;function Hm(n){requestAnimationFrame(Hm);let e=Math.min(.09,(n-Im)/1e3);if(Im=n,Wn||document.hidden)return;Mn.step(e,us),Ei+=e*Number(Ot("speed").value);let t=Cn==="film"&&!Mn.returning;Tt=Xi.step(Tt,e,t,Mn.readingPace,Mn.returnSeconds),t?Tt>=Ht&&(jo.set(0,0),Tt=Wt+(Tt-Ht),Wt===0&&Ht===vn?(Ei-=vn,Zs=0):(Zs+=Ei-Tt,Ei=Tt,Mn.reset()),Ht===vn&&ft.loopColor.value.set(.04,.08,.17)):Gm(jo,Tt,e),Rn.hidden||Qu();let i=Cn==="film"&&!Mn.returning,s=(Wt===Zt||Wt===Vr)&&!Zs,r=i&&(Wt!==0||Ht!==vn)?1-je.smoothstep(Math.min(Ht===at?1:Ht-Tt,s?1:Tt-Wt),0,.8):0;Ht===vn&&Tt>Ht-1&&ft.loopColor.value.set(.04,.08,.17),Wo(Ei,Tt,r)}function tf(){document.activeElement.blur(),Rn.hidden=!Rn.hidden,us.clear(),Mn.menuChanged(),Rn.hidden||(Ic.open=!1,Rn.scrollTop=0,Qu())}function Wm(){us.clear(),Bc(Cn==="film"?"still":"film")}window.addEventListener("keydown",n=>{if(Wn){n.code==="Escape"&&(kc=!0);return}if(n.code==="KeyH"||n.code==="Escape"&&!Rn.hidden){tf();return}if(!(n.target.matches("input,select")||n.code==="Space"&&n.target.matches("summary"))){if(/^Digit[0-9]$/.test(n.code)){let e=i3[(Number(n.code.slice(-1))||10)-1];(!Yi||e>=Vr)&&ef(e);return}n.code==="KeyF"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()),n.code==="Space"&&(n.preventDefault(),n.repeat||Wm()),["KeyW","KeyS","KeyA","KeyD","KeyE","KeyQ"].includes(n.code)&&Bc("free"),us.add(n.code)}});window.addEventListener("keyup",n=>us.delete(n.code));window.addEventListener("blur",()=>us.clear());Ot("close").onclick=tf;var i3=[0,Bn+41,Bn+58,Zt,Zt+32,Zt+72,Zt+100,Vr,at+58,at+81],zc=null,Jo=!1;function Vc(n){n?.pointerId!==void 0&&n.pointerId!==zc||(zc=null,Jo=!1,Xi.dragging(!1))}Ai.addEventListener("pointerdown",n=>{!n.isPrimary||n.button!==0||(zc=n.pointerId,Xi.dragging(!0))});for(let n of["pointerup","pointercancel"])window.addEventListener(n,Vc,!0);window.addEventListener("blur",Vc);Ai.addEventListener("keydown",n=>{/^(Arrow|Page|Home|End)/.test(n.key)&&(Jo=!0,Xi.dragging(!0))});Ai.addEventListener("keyup",()=>{Jo&&Vc()});Ai.addEventListener("blur",()=>{Jo&&Vc()});Ai.oninput=()=>{zc===null&&!Jo&&Xi.seek(),Ei=Tt=Number(Ai.value),Zs=0,jo.set(0,0),ju(Tt),Bc("still",!0),Tt>=at&&sf(),Qu()};function qm(){let n=Number(Ot("size").value),e=Ot("shape").value,t=Math.round(n/(e==="24"?2.4:16/9)/2)*2;return{width:e==="9"?t:n,height:e==="9"?n:t,seconds:je.clamp(Number(Ot("seconds").value),1,600),fps:Number(Ot("fps").value)}}async function nf(n,e=qm(),t=!0){if(Wn)return;let i=document.title+" \xB7 "+(e.name??(n?"\u822A\u7A0B\u7247\u6BB5":"\u6444\u5F71"))+(n?".mp4":".png");Wn=!0,kc=!1,us.clear(),Mn.busy(!0,n),Xi.suspend(!0);let s=Rn.hidden,r;try{if(n&&t&&window.showSaveFilePicker)try{r=await(await showSaveFilePicker({suggestedName:i,types:[{description:"MP4",accept:{"video/mp4":[".mp4"]}}]})).createWritable()}catch(u){if(u.name!=="SecurityError")throw u}Rn.hidden=!0,Bm(e.width,e.height);let o=Number(Ot("speed").value),a=u=>{if(Cn!=="film"&&!e.whole){Wo(Ei+u*o,Tt,0,void 0,u);return}let f=(e.whole?e.from??Wt:Tt)+u,d=(e.whole?e.from??Wt:Ei)+u*o,g=d+(e.whole?0:Zs);for(;f>=Ht;)f-=Ht-Wt,d-=Ht-Wt;Wo(d,f,0,Wt===0&&Ht===vn?d:g)},c=Cn,l=Pt.position.clone(),h=[Yo,Zo,Oc];e.whole&&(Cn="film",Ko=!0);try{let u=e.whole?e.from??Wt:Tt;(u>=at||n&&Cn==="film"&&u+e.seconds>at)&&await Vu();let f=n?await vf(await Xi.exportAudio(u,!e.whole&&Cn!=="film")):null;n?await gm(ui,a,{...e,stream:r,filename:i,music:f},(d,g)=>{if(kc)throw new DOMException("Cancelled","AbortError");(d===1||d%6===0)&&Hr("\u6E32\u67D3\u4E2D\u3000"+d+" / "+g+"\u3000\u3000Esc \u53D6\u6D88")}):(a(0),Bu(await new Promise(d=>ui.toBlob(d)),i))}finally{Cn=c,Ko=!1,Pt.position.copy(l),[Yo,Zo,Oc]=h}Hr("")}catch(o){if(r&&await r.abort().catch(()=>{}),!t)throw o;Hr(o.name==="AbortError"?"":o.message),setTimeout(()=>{Wn||Hr("")},7e3)}finally{Wn=!1,Xi.suspend(!1),Rn.hidden=s,Mn.busy(!1,!1),Zu(),Wo(Ei,Tt)}}Ot("movie").onclick=()=>nf(!0);Ot("whole").onclick=()=>{let{name:n,from:e,to:t}=$u[$o.selectedIndex];nf(!0,{...qm(),whole:!0,name:n,from:e,seconds:t-e})};Ot("photo").onclick=()=>nf(!1);function sf(){Vu().catch(()=>console.warn("\u9AD8\u6E05\u661F\u56FE\u6682\u4E0D\u53EF\u7528\uFF0C\u5148\u4F7F\u7528\u9884\u89C8\u661F\u56FE"))}function s3(){let n=({array:t,itemSize:i,instanced:s})=>s?new Ut(t,i):new Mt(t,i);function e({index:t,attributes:i,sphere:s,instances:r}){let o=r===void 0?new St:new fn;r!==void 0&&(o.instanceCount=r),o.setIndex(n(t));for(let[a,c]of i)o.setAttribute(a,n(c));return o.boundingSphere=new jt(new U().copy(s.center),s.radius),o}try{let t=new Worker("assets/terrain-RZEEQQ6G.js");t.onmessage=({data:i})=>{i.name==="hills"&&(Uc??=uu(qi,Wi.root.position,i.geometry.map(e))),i.name==="islands"&&(Lc??=du(Xs,Ys,i.geometry.map(e)))},t.onerror=i=>{i.preventDefault(),t.terminate()},t.postMessage({mobile:pt,coarse:matchMedia("(pointer:coarse)").matches})}catch{}}function r3(){if(Tt>=ei)return;let n=Pt.clone(),[e,t,i]=gu(n,ei);n.fov=i,n.rotation.set(t,-e,0,"YXZ"),n.updateProjectionMatrix();function s(){Wn||Tt>=ei||Nc(ei,n,performance.now()+5)||requestAnimationFrame(s)}s()}function o3(){s3();function n(i){let s=on.getRenderTarget();on.setRenderTarget(Hn);try{i()}finally{on.setRenderTarget(s)}}let e=[()=>Fm(!0),r3,()=>n(()=>{on.compileAsync(qi,Pt),Yu.prepare()}),Om,()=>km(!0),()=>n(()=>{on.compileAsync(Xs,Pt),Fc.prepare()}),zm,()=>n(()=>{on.compileAsync(Pc,Pt),Dc.prepare()}),sf];function t(){!document.hidden&&!Wn&&e.shift()(),e.length&&setTimeout(t,1200)}setTimeout(t,2200)}function a3(){Wo(Wt,Wt,0),requestAnimationFrame(Hm),requestAnimationFrame(()=>{let n=Ot("opening");n.classList.add("ready"),setTimeout(()=>n.remove(),650)}),o3()}Mm.then(a3).catch(n=>Hr(n.message));})();
