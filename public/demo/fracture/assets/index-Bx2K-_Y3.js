var Vf=Object.defineProperty;var Hf=(r,t,e)=>t in r?Vf(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var L=(r,t,e)=>Hf(r,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const Te={notes:["/demo/fracture/assets/notes-top.webp","/demo/fracture/assets/notes-heart.webp","/demo/fracture/assets/notes-base.webp"],crystal:["/demo/fracture/assets/flacon-front.webp","/demo/fracture/assets/flacon-side.webp","/demo/fracture/assets/flacon-back.webp"],smallBottles:["/demo/fracture/assets/original-50.webp","/demo/fracture/assets/blanc-50.webp","/demo/fracture/assets/noir-50.webp"],bottles:["/demo/fracture/assets/original.webp","/demo/fracture/assets/blanc.webp","/demo/fracture/assets/noir.webp"],intro:{desktop:"/demo/fracture/assets/intro-model.jpg",mobile:"/demo/fracture/assets/intro-model-mobile.jpg",focusDesktop:[.7,.42],focusMobile:[.5,.42]},audio:{impact:null,crack:null,shatter:null,tinkle:null,boom:null}},dc="fracture:sound";class Gf{constructor(){L(this,"ctx",null);L(this,"master",null);L(this,"reverbIn",null);L(this,"noise",null);L(this,"samples",{});L(this,"listeners",new Set);L(this,"enabled");try{this.enabled=localStorage.getItem(dc)!=="0"}catch{this.enabled=!0}}onChange(t){return this.listeners.add(t),t(this.enabled),()=>this.listeners.delete(t)}setEnabled(t){this.enabled=t;try{localStorage.setItem(dc,t?"1":"0")}catch{}this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.linearRampToValueAtTime(t?.9:0,this.ctx.currentTime+.12)),this.listeners.forEach(e=>e(t))}toggle(){this.setEnabled(!this.enabled),this.enabled&&this.unlock()}async unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t({latencyHint:"interactive"});const e=this.ctx.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=18,e.ratio.value=4,e.attack.value=.003,e.release.value=.2,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(e).connect(this.ctx.destination);const n=this.ctx.createConvolver();n.buffer=this.makeImpulse(2.9),this.reverbIn=this.ctx.createGain(),this.reverbIn.gain.value=.55;const i=this.ctx.createGain();i.gain.value=.7,this.reverbIn.connect(n).connect(i).connect(this.master),this.noise=this.makeNoise(2.5),this.loadSamples()}this.ctx.state==="suspended"&&await this.ctx.resume()}async loadSamples(){if(!this.ctx)return;const t=Object.entries(Te.audio);await Promise.all(t.map(async([e,n])=>{if(n)try{const i=await fetch(n);if(!i.ok||!(i.headers.get("content-type")??"").match(/audio|ogg|mpeg|wav|octet/))return;this.samples[e]=await this.ctx.decodeAudioData(await i.arrayBuffer())}catch{}}))}makeNoise(t){const e=this.ctx,n=e.createBuffer(1,Math.floor(e.sampleRate*t),e.sampleRate),i=n.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;return n}makeImpulse(t){const e=this.ctx,n=Math.floor(e.sampleRate*t),i=e.createBuffer(2,n,e.sampleRate);for(let s=0;s<2;s++){const o=i.getChannelData(s);let a=0;for(let l=0;l<n;l++){const c=l/n,h=Math.random()*2-1;a+=(h-a)*(.55-.4*c),o[l]=a*Math.pow(1-c,3.4)*(1+.4*Math.sin(l*7e-4))}}return i}route(t,e,n){const i=this.ctx;let s=t;if(i.createStereoPanner){const o=i.createStereoPanner();o.pan.value=e,s.connect(o),s=o}if(s.connect(this.master),n>0&&this.reverbIn){const o=i.createGain();o.gain.value=n,s.connect(o).connect(this.reverbIn)}}burst(t,e,n,i,s,o=0,a=.4,l="bandpass"){const c=this.ctx,h=c.createBufferSource();h.buffer=this.noise;const u=c.createBiquadFilter();u.type=l,u.frequency.value=n,u.Q.value=i;const f=c.createGain();f.gain.setValueAtTime(1e-4,t),f.gain.exponentialRampToValueAtTime(s,t+.0015),f.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(u).connect(f),this.route(f,o,a),h.start(t,Math.random()*1.8,e+.05)}ping(t,e,n,i,s=0,o=.6){const a=this.ctx,l=a.createOscillator();l.type="sine",l.frequency.setValueAtTime(e,t),l.frequency.exponentialRampToValueAtTime(e*.985,t+n);const c=a.createOscillator();c.type="sine",c.frequency.value=e*2.76;const h=a.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(i,t+.002),h.gain.exponentialRampToValueAtTime(1e-4,t+n);const u=a.createGain();u.gain.value=.35,l.connect(h),c.connect(u).connect(h),this.route(h,s,o),l.start(t),c.start(t),l.stop(t+n+.05),c.stop(t+n+.05)}sample(t,e,n=1,i=.3){const s=this.samples[t];if(!s||!this.ctx)return!1;const o=this.ctx.createBufferSource();o.buffer=s;const a=this.ctx.createGain();return a.gain.value=n,o.connect(a),this.route(a,0,i),o.start(e),!0}playShatter(){if(!this.ctx||!this.master||!this.noise)return;const t=this.ctx,e=t.currentTime+.012,n=(i,s)=>i+Math.random()*(s-i);if(this.sample("impact",e,1,.25)||(this.burst(e,.03,4200,.7,.9,0,.3,"highpass"),this.burst(e,.012,7800,1.2,.6,0,.2),this.ping(e,3250,.16,.2,0,.5),this.ping(e+.004,5900,.1,.09,0,.5)),!this.sample("crack",e+.07,1,.3)){for(let l=0;l<30;l++){const c=Math.pow(l/30,.8),h=e+.07+c*.19+Math.random()*.004;this.burst(h,n(.004,.012),n(2600,9500),n(4,12),n(.1,.34),n(-.8,.8),.35)}const s=t.createBufferSource();s.buffer=this.noise;const o=t.createBiquadFilter();o.type="bandpass",o.Q.value=3,o.frequency.setValueAtTime(1800,e+.06),o.frequency.exponentialRampToValueAtTime(9e3,e+.27);const a=t.createGain();a.gain.setValueAtTime(1e-4,e+.06),a.gain.linearRampToValueAtTime(.09,e+.14),a.gain.exponentialRampToValueAtTime(1e-4,e+.3),s.connect(o).connect(a),this.route(a,0,.3),s.start(e+.06,.2,.3)}if(!this.sample("shatter",e+.24,1,.45)){const i=t.createBufferSource();i.buffer=this.noise;const s=t.createBiquadFilter();s.type="bandpass",s.Q.value=.9,s.frequency.setValueAtTime(6500,e+.24),s.frequency.exponentialRampToValueAtTime(2300,e+1.7);const o=t.createBiquadFilter();o.type="highpass",o.frequency.value=1400;const a=t.createGain();a.gain.setValueAtTime(1e-4,e+.24),a.gain.exponentialRampToValueAtTime(.5,e+.3),a.gain.exponentialRampToValueAtTime(.16,e+.75),a.gain.exponentialRampToValueAtTime(1e-4,e+1.8),i.connect(s).connect(o).connect(a),this.route(a,0,.5),i.start(e+.24,.1,1.7);const l=150;for(let c=0;c<l;c++){const h=Math.pow(Math.random(),1.6),u=e+.25+h*1.5,f=Math.pow(1-h,1.3);this.burst(u,n(.006,.03),n(1500,8800),n(1.5,7),n(.05,.24)*f+.01,n(-.9,.9),.5)}}if(!this.sample("tinkle",e+.6,1,.6))for(let s=0;s<46;s++){const o=s/46,a=Math.sin(o*Math.PI)*.7+.3;if(Math.random()>a)continue;const l=e+.62+Math.pow(o,.9)*2.1+Math.random()*.05,c=n(2100,7600);this.ping(l,c,n(.06,.3),n(.02,.075)*(1.1-o*.5),n(-.9,.9),.7),Math.random()<.5&&this.burst(l-.004,.01,n(3e3,8e3),5,.1,n(-.8,.8),.5)}if(!this.sample("boom",e,1,.5)){const i=t.createOscillator();i.type="sine",i.frequency.setValueAtTime(74,e),i.frequency.exponentialRampToValueAtTime(31,e+.9);const s=t.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.8,e+.012),s.gain.exponentialRampToValueAtTime(1e-4,e+1.5),i.connect(s),this.route(s,0,.35),i.start(e),i.stop(e+1.6),this.burst(e,.22,140,.8,.7,0,.2,"lowpass")}}}const xs=()=>typeof window<"u"&&(window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window),In=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function pc(){return window.innerWidth<760||xs()&&window.innerHeight>window.innerWidth}function Kh(){const r=navigator.hardwareConcurrency??4,t=navigator.deviceMemory??4,e=xs(),n=Math.min(window.innerWidth,window.innerHeight)<600;if(e||n){const i=r<=4||t<=3;return{name:i?"low":"medium",fragments:i?95:130,dust:i?320:600,maxDpr:i?1.25:1.75,energy:.9,shake:!0}}return r<=4||t<=4?{name:"medium",fragments:190,dust:1e3,maxDpr:1.5,energy:1,shake:!0}:{name:"high",fragments:270,dust:1800,maxDpr:2,energy:1,shake:!0}}let Cs;function Zh(){var r;if(Cs!==void 0)return Cs;try{const t=document.createElement("canvas").getContext("webgl2");return Cs=!!t,(r=t==null?void 0:t.getExtension("WEBGL_lose_context"))==null||r.loseContext(),Cs}catch{return!1}}function jh(r){const t=r.getExtension("WEBGL_debug_renderer_info");return!!t&&/swiftshader|llvmpipe|software rasterizer|microsoft basic render/i.test(String(r.getParameter(t.UNMASKED_RENDERER_WEBGL)))}function ys(r){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Bt=(r,t,e)=>t+(e-t)*r(),ce=(r,t,e)=>Math.min(e,Math.max(t,r)),go=(r,t,e)=>{const n=ce((e-r)/(t-r),0,1);return n*n*(3-2*n)},Ji=98,ii=145;function so(r,t,e,n,i,s,o){const a=new Path2D,l=new Path2D;a.moveTo(e,n);const c=Math.ceil(s/14);for(let h=0;h<c;h++){const u=i+Bt(t,-.36,.36),f=s/c*Bt(t,.55,1.35),d=Math.cos(u)*f,g=Math.sin(u)*f;t()<.42&&(l.moveTo(e,n),l.lineTo(e+d,n+g),l.lineTo(e+d*.4-g*.095,n+g*.4+d*.095),l.closePath()),e+=d,n+=g,a.lineTo(e,n),o>.75&&h===2&&so(r,t,e,n,u+(t()<.5?-1:1)*Bt(t,.55,1.4),Bt(t,24,55),.52)}r.save(),r.translate(.65,.95),r.strokeStyle="rgba(24, 9, 14, 0.6)",r.lineWidth=o*1.5,r.stroke(a),r.restore(),r.strokeStyle="rgba(241, 246, 255, 0.62)",r.lineWidth=o,r.stroke(a),r.fillStyle="rgba(255, 248, 229, 0.6)",r.fill(l)}class Wf{constructor(t){L(this,"canvas",document.createElement("canvas"));L(this,"ctx",this.canvas.getContext("2d"));L(this,"frame",0);L(this,"x",0);L(this,"y",0);L(this,"paint",()=>{this.frame=0;const{ctx:t,canvas:e,x:n,y:i}=this;if(!t)return;const s=Math.round(ii*2*Math.min(window.devicePixelRatio,2));(e.width!==s||e.height!==s)&&(e.width=e.height=s);const o=s/(ii*2),a=n-ii,l=i-ii;e.style.transform=`translate3d(${a}px, ${l}px, 0)`,t.setTransform(o,0,0,o,-a*o,-l*o),t.clearRect(a,l,ii*2,ii*2),t.lineJoin="round";const c=ii+150;for(let h=Math.floor((i-c)/Ji);h<=Math.floor((i+c)/Ji);h++)for(let u=Math.floor((n-c)/Ji);u<=Math.floor((n+c)/Ji);u++){const f=ys(Math.imul(h,19349663)^Math.imul(u,73856093)),d=Ji*(u+Bt(f,.1,.9)),g=Ji*(h+Bt(f,.1,.9));if(Math.hypot(d-n,g-i)>c)continue;const m=f()*Math.PI*2;so(t,f,d,g,m,Bt(f,72,108),1.05),so(t,f,d,g,m+Bt(f,2.5,3.6),Bt(f,57,91),.85),so(t,f,d,g,m+Bt(f,.7,1.9),Bt(f,30,75),.68)}e.classList.add("is-lit")});L(this,"hide",()=>{cancelAnimationFrame(this.frame),this.frame=0,this.canvas.classList.remove("is-lit")});this.root=t,this.canvas.className="intro__light",this.canvas.setAttribute("aria-hidden","true"),this.canvas.style.width=this.canvas.style.height=`${ii*2}px`,t.querySelector(".intro__ui").before(this.canvas),t.addEventListener("pointerleave",this.hide),window.addEventListener("blur",this.hide)}move(t){if(t.target.closest(".intro__skip")){this.hide();return}this.x=Math.round(t.clientX),this.y=Math.round(t.clientY),this.frame||(this.frame=requestAnimationFrame(this.paint))}destroy(){this.hide(),this.root.removeEventListener("pointerleave",this.hide),window.removeEventListener("blur",this.hide),this.canvas.remove()}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rl="170",Xf=0,mc=1,qf=2,Jh=1,Yf=2,Wn=3,Nn=0,ke=1,Mn=2,gi=0,Hi=1,_c=2,gc=3,vc=4,$f=5,Oi=100,Kf=101,Zf=102,jf=103,Jf=104,Qf=200,td=201,ed=202,nd=203,Ra=204,Ca=205,id=206,rd=207,sd=208,od=209,ad=210,ld=211,cd=212,hd=213,ud=214,Pa=0,La=1,Da=2,wr=3,Ia=4,Ua=5,Na=6,Fa=7,Qh=0,fd=1,dd=2,vi=0,pd=1,md=2,_d=3,gd=4,vd=5,xd=6,yd=7,tu=300,Ar=301,Rr=302,Oa=303,Ba=304,Po=306,za=1e3,zi=1001,ka=1002,bn=1003,Md=1004,Ps=1005,En=1006,Bo=1007,di=1008,jn=1009,eu=1010,nu=1011,as=1012,Cl=1013,Yi=1014,Yn=1015,Ms=1016,Pl=1017,Ll=1018,Cr=1020,iu=35902,ru=1021,su=1022,Tn=1023,ou=1024,au=1025,Mr=1026,Pr=1027,lu=1028,Dl=1029,cu=1030,Il=1031,Ul=1033,oo=33776,ao=33777,lo=33778,co=33779,Va=35840,Ha=35841,Ga=35842,Wa=35843,Xa=36196,qa=37492,Ya=37496,$a=37808,Ka=37809,Za=37810,ja=37811,Ja=37812,Qa=37813,tl=37814,el=37815,nl=37816,il=37817,rl=37818,sl=37819,ol=37820,al=37821,ho=36492,ll=36494,cl=36495,hu=36283,hl=36284,ul=36285,fl=36286,Sd=3200,Ed=3201,Td=0,bd=1,Ln="",un="srgb",Ki="srgb-linear",Lo="linear",jt="srgb",Qi=7680,xc=519,wd=512,Ad=513,Rd=514,uu=515,Cd=516,Pd=517,Ld=518,Dd=519,yc=35044,Mc="300 es",$n=2e3,vo=2001;class Or{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sc=1234567;const ns=Math.PI/180,ls=180/Math.PI;function Br(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[r&255]+Re[r>>8&255]+Re[r>>16&255]+Re[r>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Le(r,t,e){return Math.max(t,Math.min(e,r))}function Nl(r,t){return(r%t+t)%t}function Id(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Ud(r,t,e){return r!==t?(e-r)/(t-r):0}function is(r,t,e){return(1-e)*r+e*t}function Nd(r,t,e,n){return is(r,t,1-Math.exp(-e*n))}function Fd(r,t=1){return t-Math.abs(Nl(r,t*2)-t)}function Od(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Bd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function zd(r,t){return r+Math.floor(Math.random()*(t-r+1))}function kd(r,t){return r+Math.random()*(t-r)}function Vd(r){return r*(.5-Math.random())}function Hd(r){r!==void 0&&(Sc=r);let t=Sc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gd(r){return r*ns}function Wd(r){return r*ls}function Xd(r){return(r&r-1)===0&&r!==0}function qd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Yd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function $d(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _r(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ne(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Kd={DEG2RAD:ns,RAD2DEG:ls,generateUUID:Br,clamp:Le,euclideanModulo:Nl,mapLinear:Id,inverseLerp:Ud,lerp:is,damp:Nd,pingpong:Fd,smoothstep:Od,smootherstep:Bd,randInt:zd,randFloat:kd,randFloatSpread:Vd,seededRandom:Hd,degToRad:Gd,radToDeg:Wd,isPowerOfTwo:Xd,ceilPowerOfTwo:qd,floorPowerOfTwo:Yd,setQuaternionFromProperEuler:$d,normalize:Ne,denormalize:_r};class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class It{constructor(t,e,n,i,s,o,a,l,c){It.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],m=i[0],_=i[3],p=i[6],x=i[1],S=i[4],M=i[7],C=i[2],b=i[5],E=i[8];return s[0]=o*m+a*x+l*C,s[3]=o*_+a*S+l*b,s[6]=o*p+a*M+l*E,s[1]=c*m+h*x+u*C,s[4]=c*_+h*S+u*b,s[7]=c*p+h*M+u*E,s[2]=f*m+d*x+g*C,s[5]=f*_+d*S+g*b,s[8]=f*p+d*M+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return t[0]=u*m,t[1]=(i*c-h*n)*m,t[2]=(a*n-i*o)*m,t[3]=f*m,t[4]=(h*e-i*l)*m,t[5]=(i*s-a*e)*m,t[6]=d*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*s)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zo.makeScale(t,e)),this}rotate(t){return this.premultiply(zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zo=new It;function fu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function cs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Zd(){const r=cs("canvas");return r.style.display="block",r}const Ec={};function jr(r){r in Ec||(Ec[r]=!0,console.warn(r))}function jd(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Jd(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qd(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Xt={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===jt&&(r.r=Kn(r.r),r.g=Kn(r.g),r.b=Kn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===jt&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ln?Lo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Kn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Sr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Tc=[.64,.33,.3,.6,.15,.06],bc=[.2126,.7152,.0722],wc=[.3127,.329],Ac=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xt.define({[Ki]:{primaries:Tc,whitePoint:wc,transfer:Lo,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:bc,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:Tc,whitePoint:wc,transfer:jt,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:bc,outputColorSpaceConfig:{drawingBufferColorSpace:un}}});let tr;class tp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{tr===void 0&&(tr=cs("canvas")),tr.width=t.width,tr.height=t.height;const n=tr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=tr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=cs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Kn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ep=0;class du{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ko(i[o].image)):s.push(ko(i[o]))}else s=ko(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function ko(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?tp.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let np=0;class be extends Or{constructor(t=be.DEFAULT_IMAGE,e=be.DEFAULT_MAPPING,n=zi,i=zi,s=En,o=di,a=Tn,l=jn,c=be.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Br(),this.name="",this.source=new du(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case za:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case za:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}be.DEFAULT_IMAGE=null;be.DEFAULT_MAPPING=tu;be.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,i=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],m=l[2],_=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(g-_)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(g+_)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,M=(d+1)/2,C=(p+1)/2,b=(h+f)/4,E=(u+m)/4,R=(g+_)/4;return S>M&&S>C?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=b/n,s=E/n):M>C?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=b/i,s=R/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=E/s,i=R/s),this.set(n,i,s,e),this}let x=Math.sqrt((_-g)*(_-g)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(_-g)/x,this.y=(u-m)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ip extends Or{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new be(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new du(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $i extends ip{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class pu extends be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rp extends be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[o+0],d=s[o+1],g=s[o+2],m=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=m;return}if(u!==m||l!==f||c!==d||h!==g){let _=1-a;const p=l*f+c*d+h*g+u*m,x=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const C=Math.sqrt(S),b=Math.atan2(C,p*x);_=Math.sin(_*b)/C,a=Math.sin(a*b)/C}const M=a*x;if(l=l*_+f*M,c=c*_+d*M,h=h*_+g*M,u=u*_+m*M,_===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vo.copy(this).projectOnVector(t),this.sub(Vo)}reflect(t){return this.sub(Vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vo=new W,Cc=new Ss;class Es{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(s,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ls.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(t.matrixWorld),this.union(Ls)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gr),Ds.subVectors(this.max,Gr),er.subVectors(t.a,Gr),nr.subVectors(t.b,Gr),ir.subVectors(t.c,Gr),ri.subVectors(nr,er),si.subVectors(ir,nr),wi.subVectors(er,ir);let e=[0,-ri.z,ri.y,0,-si.z,si.y,0,-wi.z,wi.y,ri.z,0,-ri.x,si.z,0,-si.x,wi.z,0,-wi.x,-ri.y,ri.x,0,-si.y,si.x,0,-wi.y,wi.x,0];return!Ho(e,er,nr,ir,Ds)||(e=[1,0,0,0,1,0,0,0,1],!Ho(e,er,nr,ir,Ds))?!1:(Is.crossVectors(ri,si),e=[Is.x,Is.y,Is.z],Ho(e,er,nr,ir,Ds))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zn=[new W,new W,new W,new W,new W,new W,new W,new W],vn=new W,Ls=new Es,er=new W,nr=new W,ir=new W,ri=new W,si=new W,wi=new W,Gr=new W,Ds=new W,Is=new W,Ai=new W;function Ho(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ai.fromArray(r,s);const a=i.x*Math.abs(Ai.x)+i.y*Math.abs(Ai.y)+i.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const sp=new Es,Wr=new W,Go=new W;class zr{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);const e=Wr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Wr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(Go)),this.expandByPoint(Wr.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const kn=new W,Wo=new W,Us=new W,oi=new W,Xo=new W,Ns=new W,qo=new W;class mu{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Wo.copy(t).add(e).multiplyScalar(.5),Us.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(Wo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Us),a=oi.dot(this.direction),l=-oi.dot(Us),c=oi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const m=1/h;u*=m,f*=m,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Wo).addScaledVector(Us,f),d}intersectSphere(t,e){kn.subVectors(t.center,this.origin);const n=kn.dot(this.direction),i=kn.dot(kn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,i,s){Xo.subVectors(e,t),Ns.subVectors(n,t),qo.crossVectors(Xo,Ns);let o=this.direction.dot(qo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,t);const l=a*this.direction.dot(Ns.crossVectors(oi,Ns));if(l<0)return null;const c=a*this.direction.dot(Xo.cross(oi));if(c<0||l+c>o)return null;const h=-a*oi.dot(qo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,g,m,_){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,g,m,_)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,g,m,_){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=m,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/rr.setFromMatrixColumn(t,0).length(),s=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,m=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-m*c,e[9]=-a*l,e[2]=m-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,m=c*u;e[0]=f+m*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=m+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,m=c*u;e[0]=f-m*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=m-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,m=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+m,e[1]=l*u,e[5]=m*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,m=a*c;e[0]=l*h,e[4]=m-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-m*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,m=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+m,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(op,t,ap)}lookAt(t,e,n){const i=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),ai.crossVectors(n,Ke),ai.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),ai.crossVectors(n,Ke)),ai.normalize(),Fs.crossVectors(Ke,ai),i[0]=ai.x,i[4]=Fs.x,i[8]=Ke.x,i[1]=ai.y,i[5]=Fs.y,i[9]=Ke.y,i[2]=ai.z,i[6]=Fs.z,i[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],m=n[6],_=n[10],p=n[14],x=n[3],S=n[7],M=n[11],C=n[15],b=i[0],E=i[4],R=i[8],v=i[12],y=i[1],A=i[5],D=i[9],I=i[13],z=i[2],H=i[6],N=i[10],V=i[14],k=i[3],Z=i[7],nt=i[11],ot=i[15];return s[0]=o*b+a*y+l*z+c*k,s[4]=o*E+a*A+l*H+c*Z,s[8]=o*R+a*D+l*N+c*nt,s[12]=o*v+a*I+l*V+c*ot,s[1]=h*b+u*y+f*z+d*k,s[5]=h*E+u*A+f*H+d*Z,s[9]=h*R+u*D+f*N+d*nt,s[13]=h*v+u*I+f*V+d*ot,s[2]=g*b+m*y+_*z+p*k,s[6]=g*E+m*A+_*H+p*Z,s[10]=g*R+m*D+_*N+p*nt,s[14]=g*v+m*I+_*V+p*ot,s[3]=x*b+S*y+M*z+C*k,s[7]=x*E+S*A+M*H+C*Z,s[11]=x*R+S*D+M*N+C*nt,s[15]=x*v+S*I+M*V+C*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],m=t[7],_=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+m*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+_*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],m=t[13],_=t[14],p=t[15],x=u*_*c-m*f*c+m*l*d-a*_*d-u*l*p+a*f*p,S=g*f*c-h*_*c-g*l*d+o*_*d+h*l*p-o*f*p,M=h*m*c-g*u*c+g*a*d-o*m*d-h*a*p+o*u*p,C=g*u*l-h*m*l-g*a*f+o*m*f+h*a*_-o*u*_,b=e*x+n*S+i*M+s*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=x*E,t[1]=(m*f*s-u*_*s-m*i*d+n*_*d+u*i*p-n*f*p)*E,t[2]=(a*_*s-m*l*s+m*i*c-n*_*c-a*i*p+n*l*p)*E,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*E,t[4]=S*E,t[5]=(h*_*s-g*f*s+g*i*d-e*_*d-h*i*p+e*f*p)*E,t[6]=(g*l*s-o*_*s-g*i*c+e*_*c+o*i*p-e*l*p)*E,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*E,t[8]=M*E,t[9]=(g*u*s-h*m*s-g*n*d+e*m*d+h*n*p-e*u*p)*E,t[10]=(o*m*s-g*a*s+g*n*c-e*m*c-o*n*p+e*a*p)*E,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*E,t[12]=C*E,t[13]=(h*m*i-g*u*i+g*n*f-e*m*f-h*n*_+e*u*_)*E,t[14]=(g*a*i-o*m*i-g*n*l+e*m*l+o*n*_-e*a*_)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,m=o*h,_=o*u,p=a*u,x=l*c,S=l*h,M=l*u,C=n.x,b=n.y,E=n.z;return i[0]=(1-(m+p))*C,i[1]=(d+M)*C,i[2]=(g-S)*C,i[3]=0,i[4]=(d-M)*b,i[5]=(1-(f+p))*b,i[6]=(_+x)*b,i[7]=0,i[8]=(g+S)*E,i[9]=(_-x)*E,i[10]=(1-(f+m))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=rr.set(i[0],i[1],i[2]).length();const o=rr.set(i[4],i[5],i[6]).length(),a=rr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],xn.copy(this);const c=1/s,h=1/o,u=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=$n){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,g;if(a===$n)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===vo)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=$n){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),f=(e+t)*c,d=(n+i)*h;let g,m;if(a===$n)g=(o+s)*u,m=-2*u;else if(a===vo)g=s*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=m,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const rr=new W,xn=new ge,op=new W(0,0,0),ap=new W(1,1,1),ai=new W,Fs=new W,Ke=new W,Pc=new ge,Lc=new Ss;class Jn{constructor(t=0,e=0,n=0,i=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lc.setFromEuler(this),this.setFromQuaternion(Lc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class _u{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lp=0;const Dc=new W,sr=new Ss,Vn=new ge,Os=new W,Xr=new W,cp=new W,hp=new Ss,Ic=new W(1,0,0),Uc=new W(0,1,0),Nc=new W(0,0,1),Fc={type:"added"},up={type:"removed"},or={type:"childadded",child:null},Yo={type:"childremoved",child:null};class Ve extends Or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new W,e=new Jn,n=new Ss,i=new W(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new It}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _u,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(Ic,t)}rotateY(t){return this.rotateOnAxis(Uc,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Dc.copy(t).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ic,t)}translateY(t){return this.translateOnAxis(Uc,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Os.copy(t):Os.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Xr,Os,this.up):Vn.lookAt(Os,Xr,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),sr.setFromRotationMatrix(Vn),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fc),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(up),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fc),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ve.DEFAULT_UP=new W(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new W,Hn=new W,$o=new W,Gn=new W,ar=new W,lr=new W,Oc=new W,Ko=new W,Zo=new W,jo=new W,Jo=new _e,Qo=new _e,ta=new _e;class Sn{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),yn.subVectors(t,e),i.cross(yn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){yn.subVectors(i,e),Hn.subVectors(n,e),$o.subVectors(t,e);const o=yn.dot(yn),a=yn.dot(Hn),l=yn.dot($o),c=Hn.dot(Hn),h=Hn.dot($o),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Jo.setScalar(0),Qo.setScalar(0),ta.setScalar(0),Jo.fromBufferAttribute(t,e),Qo.fromBufferAttribute(t,n),ta.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Jo,s.x),o.addScaledVector(Qo,s.y),o.addScaledVector(ta,s.z),o}static isFrontFacing(t,e,n,i){return yn.subVectors(n,e),Hn.subVectors(t,e),yn.cross(Hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),yn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Sn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;ar.subVectors(i,n),lr.subVectors(s,n),Ko.subVectors(t,n);const l=ar.dot(Ko),c=lr.dot(Ko);if(l<=0&&c<=0)return e.copy(n);Zo.subVectors(t,i);const h=ar.dot(Zo),u=lr.dot(Zo);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ar,o);jo.subVectors(t,s);const d=ar.dot(jo),g=lr.dot(jo);if(g>=0&&d<=g)return e.copy(s);const m=d*c-l*g;if(m<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(lr,a);const _=h*g-d*u;if(_<=0&&u-h>=0&&d-g>=0)return Oc.subVectors(s,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Oc,a);const p=1/(_+m+f);return o=m*p,a=f*p,e.copy(n).addScaledVector(ar,o).addScaledVector(lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function ea(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Xt.workingColorSpace){if(t=Nl(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ea(o,s,t+1/3),this.g=ea(o,s,t),this.b=ea(o,s,t-1/3)}return Xt.toWorkingColorSpace(this,i),this}setStyle(t,e=un){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){const n=gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return Xt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Le(Ce.r*255,0,255))*65536+Math.round(Le(Ce.g*255,0,255))*256+Math.round(Le(Ce.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.fromWorkingColorSpace(Ce.copy(this),e);const n=Ce.r,i=Ce.g,s=Ce.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=un){Xt.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,i=Ce.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Bs);const n=is(li.h,Bs.h,e),i=is(li.s,Bs.s,e),s=is(li.l,Bs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Zt;Zt.NAMES=gu;let fp=0;class Ts extends Or{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Br(),this.name="",this.blending=Hi,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Ca,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class vu extends Ts{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new W,zs=new Pt;class fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zs.fromBufferAttribute(this,e),zs.applyMatrix3(t),this.setXY(e,zs.x,zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_r(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_r(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_r(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_r(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_r(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),i=Ne(i,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}}class xu extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yu extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ze extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let dp=0;const ln=new ge,na=new Ve,cr=new W,Ze=new Es,qr=new Es,Se=new W;class sn extends Or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fu(t)?yu:xu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new It().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return na.lookAt(t),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ze.setFromBufferAttribute(s),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Se.addVectors(Ze.min,qr.min),Ze.expandByPoint(Se),Se.addVectors(Ze.max,qr.max),Ze.expandByPoint(Se)):(Ze.expandByPoint(qr.min),Ze.expandByPoint(qr.max))}Ze.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Se.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Se));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Se.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(t,c),Se.add(cr)),i=Math.max(i,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new W,l[R]=new W;const c=new W,h=new W,u=new W,f=new Pt,d=new Pt,g=new Pt,m=new W,_=new W;function p(R,v,y){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,y),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,v),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(A),_.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(A),a[R].add(m),a[v].add(m),a[y].add(m),l[R].add(_),l[v].add(_),l[y].add(_))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,v=x.length;R<v;++R){const y=x[R],A=y.start,D=y.count;for(let I=A,z=A+D;I<z;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const S=new W,M=new W,C=new W,b=new W;function E(R){C.fromBufferAttribute(i,R),b.copy(C);const v=a[R];S.copy(v),S.sub(C.multiplyScalar(C.dot(v))).normalize(),M.crossVectors(b,v);const A=M.dot(l[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,A)}for(let R=0,v=x.length;R<v;++R){const y=x[R],A=y.start,D=y.count;for(let I=A,z=A+D;I<z;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new W,s=new W,o=new W,a=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),m=t.getX(f+1),_=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let m=0,_=l.length;m<_;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new fe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new sn,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bc=new ge,Ri=new mu,ks=new zr,zc=new W,Vs=new W,Hs=new W,Gs=new W,ia=new W,Ws=new W,kc=new W,Xs=new W;class dn extends Ve{constructor(t=new sn,e=new vu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Ws.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(ia.fromBufferAttribute(u,t),o?Ws.addScaledVector(ia,h):Ws.addScaledVector(ia.sub(e),h))}e.add(Ws)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(s),Ri.copy(t.ray).recast(t.near),!(ks.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(ks,zc)===null||Ri.origin.distanceToSquared(zc)>(t.far-t.near)**2))&&(Bc.copy(s).invert(),Ri.copy(t.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,m=f.length;g<m;g++){const _=f[g],p=o[_.materialIndex],x=Math.max(_.start,d.start),S=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let M=x,C=S;M<C;M+=3){const b=a.getX(M),E=a.getX(M+1),R=a.getX(M+2);i=qs(this,p,t,n,c,h,u,b,E,R),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let _=g,p=m;_<p;_+=3){const x=a.getX(_),S=a.getX(_+1),M=a.getX(_+2);i=qs(this,o,t,n,c,h,u,x,S,M),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,m=f.length;g<m;g++){const _=f[g],p=o[_.materialIndex],x=Math.max(_.start,d.start),S=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let M=x,C=S;M<C;M+=3){const b=M,E=M+1,R=M+2;i=qs(this,p,t,n,c,h,u,b,E,R),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let _=g,p=m;_<p;_+=3){const x=_,S=_+1,M=_+2;i=qs(this,o,t,n,c,h,u,x,S,M),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}}}function pp(r,t,e,n,i,s,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Nn,a),l===null)return null;Xs.copy(a),Xs.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Xs);return c<e.near||c>e.far?null:{distance:c,point:Xs.clone(),object:r}}function qs(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Vs),r.getVertexPosition(l,Hs),r.getVertexPosition(c,Gs);const h=pp(r,t,e,n,Vs,Hs,Gs,kc);if(h){const u=new W;Sn.getBarycoord(kc,Vs,Hs,Gs,u),i&&(h.uv=Sn.getInterpolatedAttribute(i,a,l,c,u,new Pt)),s&&(h.uv1=Sn.getInterpolatedAttribute(s,a,l,c,u,new Pt)),o&&(h.normal=Sn.getInterpolatedAttribute(o,a,l,c,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new W,materialIndex:0};Sn.getNormal(Vs,Hs,Gs,f.normal),h.face=f,h.barycoord=u}return h}class bs extends sn{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2));function g(m,_,p,x,S,M,C,b,E,R,v){const y=M/E,A=C/R,D=M/2,I=C/2,z=b/2,H=E+1,N=R+1;let V=0,k=0;const Z=new W;for(let nt=0;nt<N;nt++){const ot=nt*A-I;for(let yt=0;yt<H;yt++){const Ft=yt*y-D;Z[m]=Ft*x,Z[_]=ot*S,Z[p]=z,c.push(Z.x,Z.y,Z.z),Z[m]=0,Z[_]=0,Z[p]=b>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(yt/E),u.push(1-nt/R),V+=1}}for(let nt=0;nt<R;nt++)for(let ot=0;ot<E;ot++){const yt=f+ot+H*nt,Ft=f+ot+H*(nt+1),Y=f+(ot+1)+H*(nt+1),et=f+(ot+1)+H*nt;l.push(yt,Ft,et),l.push(Ft,Y,et),k+=6}a.addGroup(d,k,v),d+=k,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Lr(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Fe(r){const t={};for(let e=0;e<r.length;e++){const n=Lr(r[e]);for(const i in n)t[i]=n[i]}return t}function mp(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Mu(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}const _p={clone:Lr,merge:Fe};var gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class He extends Ts{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Su extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new W,Vc=new Pt,Hc=new Pt;class fn extends Su{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,Vc,Hc),e.subVectors(Hc,Vc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ns*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hr=-90,ur=1;class xp extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new fn(hr,ur,t,e);i.layers=this.layers,this.add(i);const s=new fn(hr,ur,t,e);s.layers=this.layers,this.add(s);const o=new fn(hr,ur,t,e);o.layers=this.layers,this.add(o);const a=new fn(hr,ur,t,e);a.layers=this.layers,this.add(a);const l=new fn(hr,ur,t,e);l.layers=this.layers,this.add(l);const c=new fn(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Eu extends be{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ar,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yp extends $i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Eu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:En}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bs(5,5,5),s=new He({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:gi});s.uniforms.tEquirect.value=e;const o=new dn(i,s),a=e.minFilter;return e.minFilter===di&&(e.minFilter=En),new xp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const ra=new W,Mp=new W,Sp=new It;class Ui{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ra.subVectors(n,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ra),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Sp.getNormalMatrix(t),i=this.coplanarPoint(ra).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new zr,Ys=new W;class Tu{constructor(t=new Ui,e=new Ui,n=new Ui,i=new Ui,s=new Ui,o=new Ui){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],m=i[10],_=i[11],p=i[12],x=i[13],S=i[14],M=i[15];if(n[0].setComponents(l-s,f-c,_-d,M-p).normalize(),n[1].setComponents(l+s,f+c,_+d,M+p).normalize(),n[2].setComponents(l+o,f+h,_+g,M+x).normalize(),n[3].setComponents(l-o,f-h,_-g,M-x).normalize(),n[4].setComponents(l-a,f-u,_-m,M-S).normalize(),e===$n)n[5].setComponents(l+a,f+u,_+m,M+S).normalize();else if(e===vo)n[5].setComponents(a,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ys.x=i.normal.x>0?t.max.x:t.min.x,Ys.y=i.normal.y>0?t.max.y:t.min.y,Ys.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bu(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Ep(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],m=u[d];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,u[f]=m)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const m=u[d];r.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class Do extends sn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],m=[],_=[];for(let p=0;p<h;p++){const x=p*f-o;for(let S=0;S<c;S++){const M=S*u-s;g.push(M,-x,0),m.push(0,0,1),_.push(S/a),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const S=x+c*p,M=x+c*(p+1),C=x+1+c*(p+1),b=x+1+c*p;d.push(S,M,b),d.push(M,C,b)}this.setIndex(d),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(m,3)),this.setAttribute("uv",new ze(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Do(t.width,t.height,t.widthSegments,t.heightSegments)}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,Bp=`#ifdef USE_BUMPMAP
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yp=`#define PI 3.141592653589793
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
} // validated`,$p=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,um=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mm=`uniform bool receiveShadow;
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
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mm=`PhysicalMaterial material;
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
#endif`,Sm=`struct PhysicalMaterial {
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
}`,Em=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,c_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,u_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,d_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,__=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T_=`uniform sampler2D t2D;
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,P_=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,L_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`uniform float scale;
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
}`,F_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,B_=`uniform vec3 diffuse;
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
}`,z_=`#define LAMBERT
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
}`,k_=`#define LAMBERT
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
}`,V_=`#define MATCAP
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
}`,H_=`#define MATCAP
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
}`,G_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,X_=`#define PHONG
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
}`,q_=`#define PHONG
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
}`,Y_=`#define STANDARD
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
}`,$_=`#define STANDARD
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
}`,K_=`#define TOON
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
}`,Z_=`#define TOON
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
}`,j_=`uniform float size;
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
}`,J_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,tg=`uniform vec3 color;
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
}`,eg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:Tp,alphahash_pars_fragment:bp,alphamap_fragment:wp,alphamap_pars_fragment:Ap,alphatest_fragment:Rp,alphatest_pars_fragment:Cp,aomap_fragment:Pp,aomap_pars_fragment:Lp,batching_pars_vertex:Dp,batching_vertex:Ip,begin_vertex:Up,beginnormal_vertex:Np,bsdfs:Fp,iridescence_fragment:Op,bumpmap_pars_fragment:Bp,clipping_planes_fragment:zp,clipping_planes_pars_fragment:kp,clipping_planes_pars_vertex:Vp,clipping_planes_vertex:Hp,color_fragment:Gp,color_pars_fragment:Wp,color_pars_vertex:Xp,color_vertex:qp,common:Yp,cube_uv_reflection_fragment:$p,defaultnormal_vertex:Kp,displacementmap_pars_vertex:Zp,displacementmap_vertex:jp,emissivemap_fragment:Jp,emissivemap_pars_fragment:Qp,colorspace_fragment:tm,colorspace_pars_fragment:em,envmap_fragment:nm,envmap_common_pars_fragment:im,envmap_pars_fragment:rm,envmap_pars_vertex:sm,envmap_physical_pars_fragment:_m,envmap_vertex:om,fog_vertex:am,fog_pars_vertex:lm,fog_fragment:cm,fog_pars_fragment:hm,gradientmap_pars_fragment:um,lightmap_pars_fragment:fm,lights_lambert_fragment:dm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:gm,lights_toon_pars_fragment:vm,lights_phong_fragment:xm,lights_phong_pars_fragment:ym,lights_physical_fragment:Mm,lights_physical_pars_fragment:Sm,lights_fragment_begin:Em,lights_fragment_maps:Tm,lights_fragment_end:bm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Cm,map_fragment:Pm,map_pars_fragment:Lm,map_particle_fragment:Dm,map_particle_pars_fragment:Im,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Fm,morphcolor_vertex:Om,morphnormal_vertex:Bm,morphtarget_pars_vertex:zm,morphtarget_vertex:km,normal_fragment_begin:Vm,normal_fragment_maps:Hm,normal_pars_fragment:Gm,normal_pars_vertex:Wm,normal_vertex:Xm,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Ym,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Zm,opaque_fragment:jm,packing:Jm,premultiplied_alpha_fragment:Qm,project_vertex:t_,dithering_fragment:e_,dithering_pars_fragment:n_,roughnessmap_fragment:i_,roughnessmap_pars_fragment:r_,shadowmap_pars_fragment:s_,shadowmap_pars_vertex:o_,shadowmap_vertex:a_,shadowmask_pars_fragment:l_,skinbase_vertex:c_,skinning_pars_vertex:h_,skinning_vertex:u_,skinnormal_vertex:f_,specularmap_fragment:d_,specularmap_pars_fragment:p_,tonemapping_fragment:m_,tonemapping_pars_fragment:__,transmission_fragment:g_,transmission_pars_fragment:v_,uv_pars_fragment:x_,uv_pars_vertex:y_,uv_vertex:M_,worldpos_vertex:S_,background_vert:E_,background_frag:T_,backgroundCube_vert:b_,backgroundCube_frag:w_,cube_vert:A_,cube_frag:R_,depth_vert:C_,depth_frag:P_,distanceRGBA_vert:L_,distanceRGBA_frag:D_,equirect_vert:I_,equirect_frag:U_,linedashed_vert:N_,linedashed_frag:F_,meshbasic_vert:O_,meshbasic_frag:B_,meshlambert_vert:z_,meshlambert_frag:k_,meshmatcap_vert:V_,meshmatcap_frag:H_,meshnormal_vert:G_,meshnormal_frag:W_,meshphong_vert:X_,meshphong_frag:q_,meshphysical_vert:Y_,meshphysical_frag:$_,meshtoon_vert:K_,meshtoon_frag:Z_,points_vert:j_,points_frag:J_,shadow_vert:Q_,shadow_frag:tg,sprite_vert:eg,sprite_frag:ng},st={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},Pn={basic:{uniforms:Fe([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Fe([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Fe([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Fe([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Fe([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Fe([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Fe([st.points,st.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Fe([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Fe([st.common,st.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Fe([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Fe([st.sprite,st.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:Fe([st.common,st.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:Fe([st.lights,st.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};Pn.physical={uniforms:Fe([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};const $s={r:0,b:0,g:0},Pi=new Jn,ig=new ge;function rg(r,t,e,n,i,s,o){const a=new Zt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let S=x.isScene===!0?x.background:null;return S&&S.isTexture&&(S=(x.backgroundBlurriness>0?e:t).get(S)),S}function m(x){let S=!1;const M=g(x);M===null?p(a,l):M&&M.isColor&&(p(M,1),S=!0);const C=r.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(x,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===Po)?(h===void 0&&(h=new dn(new bs(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Lr(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Pi.copy(S.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(Pi)),h.material.toneMapped=Xt.getTransfer(M.colorSpace)!==jt,(u!==M||f!==M.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new dn(new Do(2,2),new He({name:"BackgroundMaterial",uniforms:Lr(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Xt.getTransfer(M.colorSpace)!==jt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,S){x.getRGB($s,Mu(r)),n.buffers.color.setClear($s.r,$s.g,$s.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:m,addToRenderList:_}}function sg(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(y,A,D,I,z){let H=!1;const N=u(I,D,A);s!==N&&(s=N,c(s.object)),H=d(y,I,D,z),H&&g(y,I,D,z),z!==null&&t.update(z,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(y,A,D,I),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,A,D){const I=D.wireframe===!0;let z=n[y.id];z===void 0&&(z={},n[y.id]=z);let H=z[A.id];H===void 0&&(H={},z[A.id]=H);let N=H[I];return N===void 0&&(N=f(l()),H[I]=N),N}function f(y){const A=[],D=[],I=[];for(let z=0;z<e;z++)A[z]=0,D[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:I,object:y,attributes:{},index:null}}function d(y,A,D,I){const z=s.attributes,H=A.attributes;let N=0;const V=D.getAttributes();for(const k in V)if(V[k].location>=0){const nt=z[k];let ot=H[k];if(ot===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor)),nt===void 0||nt.attribute!==ot||ot&&nt.data!==ot.data)return!0;N++}return s.attributesNum!==N||s.index!==I}function g(y,A,D,I){const z={},H=A.attributes;let N=0;const V=D.getAttributes();for(const k in V)if(V[k].location>=0){let nt=H[k];nt===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));const ot={};ot.attribute=nt,nt&&nt.data&&(ot.data=nt.data),z[k]=ot,N++}s.attributes=z,s.attributesNum=N,s.index=I}function m(){const y=s.newAttributes;for(let A=0,D=y.length;A<D;A++)y[A]=0}function _(y){p(y,0)}function p(y,A){const D=s.newAttributes,I=s.enabledAttributes,z=s.attributeDivisors;D[y]=1,I[y]===0&&(r.enableVertexAttribArray(y),I[y]=1),z[y]!==A&&(r.vertexAttribDivisor(y,A),z[y]=A)}function x(){const y=s.newAttributes,A=s.enabledAttributes;for(let D=0,I=A.length;D<I;D++)A[D]!==y[D]&&(r.disableVertexAttribArray(D),A[D]=0)}function S(y,A,D,I,z,H,N){N===!0?r.vertexAttribIPointer(y,A,D,z,H):r.vertexAttribPointer(y,A,D,I,z,H)}function M(y,A,D,I){m();const z=I.attributes,H=D.getAttributes(),N=A.defaultAttributeValues;for(const V in H){const k=H[V];if(k.location>=0){let Z=z[V];if(Z===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),Z!==void 0){const nt=Z.normalized,ot=Z.itemSize,yt=t.get(Z);if(yt===void 0)continue;const Ft=yt.buffer,Y=yt.type,et=yt.bytesPerElement,_t=Y===r.INT||Y===r.UNSIGNED_INT||Z.gpuType===Cl;if(Z.isInterleavedBufferAttribute){const at=Z.data,wt=at.stride,Ct=Z.offset;if(at.isInstancedInterleavedBuffer){for(let Ot=0;Ot<k.locationSize;Ot++)p(k.location+Ot,at.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ot=0;Ot<k.locationSize;Ot++)_(k.location+Ot);r.bindBuffer(r.ARRAY_BUFFER,Ft);for(let Ot=0;Ot<k.locationSize;Ot++)S(k.location+Ot,ot/k.locationSize,Y,nt,wt*et,(Ct+ot/k.locationSize*Ot)*et,_t)}else{if(Z.isInstancedBufferAttribute){for(let at=0;at<k.locationSize;at++)p(k.location+at,Z.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let at=0;at<k.locationSize;at++)_(k.location+at);r.bindBuffer(r.ARRAY_BUFFER,Ft);for(let at=0;at<k.locationSize;at++)S(k.location+at,ot/k.locationSize,Y,nt,ot*et,ot/k.locationSize*at*et,_t)}}else if(N!==void 0){const nt=N[V];if(nt!==void 0)switch(nt.length){case 2:r.vertexAttrib2fv(k.location,nt);break;case 3:r.vertexAttrib3fv(k.location,nt);break;case 4:r.vertexAttrib4fv(k.location,nt);break;default:r.vertexAttrib1fv(k.location,nt)}}}}x()}function C(){R();for(const y in n){const A=n[y];for(const D in A){const I=A[D];for(const z in I)h(I[z].object),delete I[z];delete A[D]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const A=n[y.id];for(const D in A){const I=A[D];for(const z in I)h(I[z].object),delete I[z];delete A[D]}delete n[y.id]}function E(y){for(const A in n){const D=n[A];if(D[y.id]===void 0)continue;const I=D[y.id];for(const z in I)h(I[z].object),delete I[z];delete D[y.id]}}function R(){v(),o=!0,s!==i&&(s=i,c(s.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:_,disableUnusedAttributes:x}}function og(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let m=0;m<u;m++)g+=h[m]*f[m];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ag(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Tn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const R=E===Ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==jn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Yn&&!R)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_TEXTURE_SIZE),_=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:C,maxSamples:b}}function lg(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Ui,a=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,m=u.clipIntersection,_=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!_)s?h(null):c();else{const x=s?0:n,S=x*4;let M=p.clippingState||null;l.value=M,M=h(g,f,S,d);for(let C=0;C!==S;++C)M[C]=e[C];p.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const m=u!==null?u.length:0;let _=null;if(m!==0){if(_=l.value,g!==!0||_===null){const p=d+m*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(_===null||_.length<p)&&(_=new Float32Array(p));for(let S=0,M=d;S!==m;++S,M+=4)o.copy(u[S]).applyMatrix4(x,a),o.normal.toArray(_,M),_[M+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,_}}function cg(r){let t=new WeakMap;function e(o,a){return a===Oa?o.mapping=Ar:a===Ba&&(o.mapping=Rr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Oa||a===Ba)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new yp(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class wu extends Su{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const gr=4,Gc=[.125,.215,.35,.446,.526,.582],Bi=20,sa=new wu,Wc=new Zt;let oa=null,aa=0,la=0,ca=!1;const Ni=(1+Math.sqrt(5))/2,fr=1/Ni,Xc=[new W(-Ni,fr,0),new W(Ni,fr,0),new W(-fr,0,Ni),new W(fr,0,Ni),new W(0,Ni,-fr),new W(0,Ni,fr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class qc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){oa=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oa,aa,la),this._renderer.xr.enabled=ca,t.scissorTest=!1,Ks(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ar||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oa=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Ms,format:Tn,colorSpace:Ki,depthBuffer:!1},i=Yc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hg(s)),this._blurMaterial=ug(s,t,e)}return i}_compileMaterial(t){const e=new dn(this._lodPlanes[0],t);this._renderer.compile(e,sa)}_sceneToCubeUV(t,e,n,i){const a=new fn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Wc),h.toneMapping=vi,h.autoClear=!1;const d=new vu({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new dn(new bs,d);let m=!1;const _=t.background;_?_.isColor&&(d.color.copy(_),t.background=null,m=!0):(d.color.copy(Wc),m=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const S=this._cubeSize;Ks(i,x*S,p>2?S:0,S,S),h.setRenderTarget(i),m&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ar||t.mapping===Rr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$c());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new dn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Ks(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,sa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Xc[(i-s-1)%Xc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new dn(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Bi-1),m=s/g,_=isFinite(s)?1+Math.floor(h*m):Bi;_>Bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Bi}`);const p=[];let x=0;for(let E=0;E<Bi;++E){const R=E/m,v=Math.exp(-R*R/2);p.push(v),E===0?x+=v:E<_&&(x+=2*v)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;f.envMap.value=t.texture,f.samples.value=_,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const M=this._sizeLods[i],C=3*M*(i>S-gr?i-S+gr:0),b=4*(this._cubeSize-M);Ks(e,C,b,3*M,2*M),l.setRenderTarget(e),l.render(u,sa)}}function hg(r){const t=[],e=[],n=[];let i=r;const s=r-gr+1+Gc.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-gr?l=Gc[o-r+gr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,m=3,_=2,p=1,x=new Float32Array(m*g*d),S=new Float32Array(_*g*d),M=new Float32Array(p*g*d);for(let b=0;b<d;b++){const E=b%3*2/3-1,R=b>2?0:-1,v=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];x.set(v,m*g*b),S.set(f,_*g*b);const y=[b,b,b,b,b,b];M.set(y,p*g*b)}const C=new sn;C.setAttribute("position",new fe(x,m)),C.setAttribute("uv",new fe(S,_)),C.setAttribute("faceIndex",new fe(M,p)),t.push(C),i>gr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Yc(r,t,e){const n=new $i(r,t,e);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ks(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function ug(r,t,e){const n=new Float32Array(Bi),i=new W(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function $c(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Kc(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Fl(){return`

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
	`}function fg(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Oa||l===Ba,h=l===Ar||l===Rr;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new qc(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new qc(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function dg(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function pg(r,t,e,n){const i={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const m=f.morphAttributes[g];for(let _=0,p=m.length;_<p;_++)t.remove(m[_])}f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],r.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const m=d[g];for(let _=0,p=m.length;_<p;_++)t.update(m[_],r.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let m=0;if(d!==null){const x=d.array;m=d.version;for(let S=0,M=x.length;S<M;S+=3){const C=x[S+0],b=x[S+1],E=x[S+2];f.push(C,b,b,E,E,C)}}else if(g!==void 0){const x=g.array;m=g.version;for(let S=0,M=x.length/3-1;S<M;S+=3){const C=S+0,b=S+1,E=S+2;f.push(C,b,b,E,E,C)}}else return;const _=new(fu(f)?yu:xu)(f,1);_.version=m;const p=s.get(u);p&&t.remove(p),s.set(u,_)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function mg(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let _=0;for(let p=0;p<g;p++)_+=d[p];e.update(_,n,1)}function u(f,d,g,m){if(g===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],m[p]);else{_.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,m,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*m[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _g(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function gg(r,t,e){const n=new WeakMap,i=new _e;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let C=a.attributes.position.count*M,b=1;C>t.maxTextureSize&&(b=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const E=new Float32Array(C*b*4*u),R=new pu(E,C,b,u);R.type=Yn,R.needsUpdate=!0;const v=M*4;for(let A=0;A<u;A++){const D=p[A],I=x[A],z=S[A],H=C*b*4*A;for(let N=0;N<D.count;N++){const V=N*v;g===!0&&(i.fromBufferAttribute(D,N),E[H+V+0]=i.x,E[H+V+1]=i.y,E[H+V+2]=i.z,E[H+V+3]=0),m===!0&&(i.fromBufferAttribute(I,N),E[H+V+4]=i.x,E[H+V+5]=i.y,E[H+V+6]=i.z,E[H+V+7]=0),_===!0&&(i.fromBufferAttribute(z,N),E[H+V+8]=i.x,E[H+V+9]=i.y,E[H+V+10]=i.z,E[H+V+11]=z.itemSize===4?i.w:1)}}f={count:u,texture:R,size:new Pt(C,b)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];const m=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function vg(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class Au extends be{constructor(t,e,n,i,s,o,a,l,c,h=Mr){if(h!==Mr&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Mr&&(n=Yi),n===void 0&&h===Pr&&(n=Cr),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bn,this.minFilter=l!==void 0?l:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ru=new be,Zc=new Au(1,1),Cu=new pu,Pu=new rp,Lu=new Eu,jc=[],Jc=[],Qc=new Float32Array(16),th=new Float32Array(9),eh=new Float32Array(4);function kr(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=jc[i];if(s===void 0&&(s=new Float32Array(i),jc[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function ye(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Me(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Io(r,t){let e=Jc[t];e===void 0&&(e=new Int32Array(t),Jc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function xg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function yg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2fv(this.addr,t),Me(e,t)}}function Mg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;r.uniform3fv(this.addr,t),Me(e,t)}}function Sg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4fv(this.addr,t),Me(e,t)}}function Eg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;eh.set(n),r.uniformMatrix2fv(this.addr,!1,eh),Me(e,n)}}function Tg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;th.set(n),r.uniformMatrix3fv(this.addr,!1,th),Me(e,n)}}function bg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;Qc.set(n),r.uniformMatrix4fv(this.addr,!1,Qc),Me(e,n)}}function wg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Ag(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2iv(this.addr,t),Me(e,t)}}function Rg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;r.uniform3iv(this.addr,t),Me(e,t)}}function Cg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4iv(this.addr,t),Me(e,t)}}function Pg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Lg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2uiv(this.addr,t),Me(e,t)}}function Dg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;r.uniform3uiv(this.addr,t),Me(e,t)}}function Ig(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4uiv(this.addr,t),Me(e,t)}}function Ug(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Zc.compareFunction=uu,s=Zc):s=Ru,e.setTexture2D(t||s,i)}function Ng(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Pu,i)}function Fg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Lu,i)}function Og(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Cu,i)}function Bg(r){switch(r){case 5126:return xg;case 35664:return yg;case 35665:return Mg;case 35666:return Sg;case 35674:return Eg;case 35675:return Tg;case 35676:return bg;case 5124:case 35670:return wg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Lg;case 36295:return Dg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}function zg(r,t){r.uniform1fv(this.addr,t)}function kg(r,t){const e=kr(t,this.size,2);r.uniform2fv(this.addr,e)}function Vg(r,t){const e=kr(t,this.size,3);r.uniform3fv(this.addr,e)}function Hg(r,t){const e=kr(t,this.size,4);r.uniform4fv(this.addr,e)}function Gg(r,t){const e=kr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Wg(r,t){const e=kr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Xg(r,t){const e=kr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function qg(r,t){r.uniform1iv(this.addr,t)}function Yg(r,t){r.uniform2iv(this.addr,t)}function $g(r,t){r.uniform3iv(this.addr,t)}function Kg(r,t){r.uniform4iv(this.addr,t)}function Zg(r,t){r.uniform1uiv(this.addr,t)}function jg(r,t){r.uniform2uiv(this.addr,t)}function Jg(r,t){r.uniform3uiv(this.addr,t)}function Qg(r,t){r.uniform4uiv(this.addr,t)}function t0(r,t,e){const n=this.cache,i=t.length,s=Io(e,i);ye(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Ru,s[o])}function e0(r,t,e){const n=this.cache,i=t.length,s=Io(e,i);ye(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Pu,s[o])}function n0(r,t,e){const n=this.cache,i=t.length,s=Io(e,i);ye(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Lu,s[o])}function i0(r,t,e){const n=this.cache,i=t.length,s=Io(e,i);ye(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Cu,s[o])}function r0(r){switch(r){case 5126:return zg;case 35664:return kg;case 35665:return Vg;case 35666:return Hg;case 35674:return Gg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return $g;case 35669:case 35673:return Kg;case 5125:return Zg;case 36294:return jg;case 36295:return Jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}class s0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bg(e.type)}}class o0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r0(e.type)}}class a0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const ha=/(\w+)(\])?(\[|\.)?/g;function nh(r,t){r.seq.push(t),r.map[t.id]=t}function l0(r,t,e){const n=r.name,i=n.length;for(ha.lastIndex=0;;){const s=ha.exec(n),o=ha.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){nh(e,c===void 0?new s0(a,r,t):new o0(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new a0(a),nh(e,u)),e=u}}}class uo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);l0(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function ih(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const c0=37297;let h0=0;function u0(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const rh=new It;function f0(r){Xt._getMatrix(rh,Xt.workingColorSpace,r);const t=`mat3( ${rh.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(r)){case Lo:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function sh(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+u0(r.getShaderSource(t),o)}else return i}function d0(r,t){const e=f0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function p0(r,t){let e;switch(t){case pd:e="Linear";break;case md:e="Reinhard";break;case _d:e="Cineon";break;case gd:e="ACESFilmic";break;case xd:e="AgX";break;case yd:e="Neutral";break;case vd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Zs=new W;function m0(){Xt.getLuminanceCoefficients(Zs);const r=Zs.x.toFixed(4),t=Zs.y.toFixed(4),e=Zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function g0(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function v0(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Jr(r){return r!==""}function oh(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ah(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const x0=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(r){return r.replace(x0,M0)}const y0=new Map;function M0(r,t){let e=Nt[t];if(e===void 0){const n=y0.get(t);if(n!==void 0)e=Nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dl(e)}const S0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(r){return r.replace(S0,E0)}function E0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ch(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function T0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Yf?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function b0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ar:case Rr:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function w0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Rr:t="ENVMAP_MODE_REFRACTION";break}return t}function A0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Qh:t="ENVMAP_BLENDING_MULTIPLY";break;case fd:t="ENVMAP_BLENDING_MIX";break;case dd:t="ENVMAP_BLENDING_ADD";break}return t}function R0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function C0(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=T0(e),c=b0(e),h=w0(e),u=A0(e),f=R0(e),d=_0(e),g=g0(s),m=i.createProgram();let _,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jr).join(`
`),p.length>0&&(p+=`
`)):(_=[ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),p=[ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Nt.tonemapping_pars_fragment:"",e.toneMapping!==vi?p0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,d0("linearToOutputTexel",e.outputColorSpace),m0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),o=dl(o),o=oh(o,e),o=ah(o,e),a=dl(a),a=oh(a,e),a=ah(a,e),o=lh(o),a=lh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=x+_+o,M=x+p+a,C=ih(i,i.VERTEX_SHADER,S),b=ih(i,i.FRAGMENT_SHADER,M);i.attachShader(m,C),i.attachShader(m,b),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(A){if(r.debug.checkShaderErrors){const D=i.getProgramInfoLog(m).trim(),I=i.getShaderInfoLog(C).trim(),z=i.getShaderInfoLog(b).trim();let H=!0,N=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,C,b);else{const V=sh(i,C,"vertex"),k=sh(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+V+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||z==="")&&(N=!1);N&&(A.diagnostics={runnable:H,programLog:D,vertexShader:{log:I,prefix:_},fragmentShader:{log:z,prefix:p}})}i.deleteShader(C),i.deleteShader(b),R=new uo(i,m),v=v0(i,m)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(m,c0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=b,this}let P0=0;class L0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new D0(t),e.set(t,n)),n}}class D0{constructor(t){this.id=P0++,this.code=t,this.usedTimes=0}}function I0(r,t,e,n,i,s,o){const a=new _u,l=new L0,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function _(v,y,A,D,I){const z=D.fog,H=I.geometry,N=v.isMeshStandardMaterial?D.environment:null,V=(v.isMeshStandardMaterial?e:t).get(v.envMap||N),k=V&&V.mapping===Po?V.image.height:null,Z=g[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const nt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ot=nt!==void 0?nt.length:0;let yt=0;H.morphAttributes.position!==void 0&&(yt=1),H.morphAttributes.normal!==void 0&&(yt=2),H.morphAttributes.color!==void 0&&(yt=3);let Ft,Y,et,_t;if(Z){const Kt=Pn[Z];Ft=Kt.vertexShader,Y=Kt.fragmentShader}else Ft=v.vertexShader,Y=v.fragmentShader,l.update(v),et=l.getVertexShaderID(v),_t=l.getFragmentShaderID(v);const at=r.getRenderTarget(),wt=r.state.buffers.depth.getReversed(),Ct=I.isInstancedMesh===!0,Ot=I.isBatchedMesh===!0,oe=!!v.map,Gt=!!v.matcap,pe=!!V,B=!!v.aoMap,on=!!v.lightMap,kt=!!v.bumpMap,Vt=!!v.normalMap,Tt=!!v.displacementMap,ne=!!v.emissiveMap,Et=!!v.metalnessMap,P=!!v.roughnessMap,T=v.anisotropy>0,G=v.clearcoat>0,j=v.dispersion>0,tt=v.iridescence>0,K=v.sheen>0,Mt=v.transmission>0,ct=T&&!!v.anisotropyMap,dt=G&&!!v.clearcoatMap,Wt=G&&!!v.clearcoatNormalMap,it=G&&!!v.clearcoatRoughnessMap,pt=tt&&!!v.iridescenceMap,bt=tt&&!!v.iridescenceThicknessMap,At=K&&!!v.sheenColorMap,mt=K&&!!v.sheenRoughnessMap,Ht=!!v.specularMap,Ut=!!v.specularColorMap,te=!!v.specularIntensityMap,U=Mt&&!!v.transmissionMap,lt=Mt&&!!v.thicknessMap,$=!!v.gradientMap,J=!!v.alphaMap,ft=v.alphaTest>0,ht=!!v.alphaHash,Lt=!!v.extensions;let ue=vi;v.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ue=r.toneMapping);const Ae={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Ft,fragmentShader:Y,defines:v.defines,customVertexShaderID:et,customFragmentShaderID:_t,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ot,batchingColor:Ot&&I._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&I.instanceColor!==null,instancingMorph:Ct&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?r.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ki,alphaToCoverage:!!v.alphaToCoverage,map:oe,matcap:Gt,envMap:pe,envMapMode:pe&&V.mapping,envMapCubeUVHeight:k,aoMap:B,lightMap:on,bumpMap:kt,normalMap:Vt,displacementMap:f&&Tt,emissiveMap:ne,normalMapObjectSpace:Vt&&v.normalMapType===bd,normalMapTangentSpace:Vt&&v.normalMapType===Td,metalnessMap:Et,roughnessMap:P,anisotropy:T,anisotropyMap:ct,clearcoat:G,clearcoatMap:dt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:it,dispersion:j,iridescence:tt,iridescenceMap:pt,iridescenceThicknessMap:bt,sheen:K,sheenColorMap:At,sheenRoughnessMap:mt,specularMap:Ht,specularColorMap:Ut,specularIntensityMap:te,transmission:Mt,transmissionMap:U,thicknessMap:lt,gradientMap:$,opaque:v.transparent===!1&&v.blending===Hi&&v.alphaToCoverage===!1,alphaMap:J,alphaTest:ft,alphaHash:ht,combine:v.combine,mapUv:oe&&m(v.map.channel),aoMapUv:B&&m(v.aoMap.channel),lightMapUv:on&&m(v.lightMap.channel),bumpMapUv:kt&&m(v.bumpMap.channel),normalMapUv:Vt&&m(v.normalMap.channel),displacementMapUv:Tt&&m(v.displacementMap.channel),emissiveMapUv:ne&&m(v.emissiveMap.channel),metalnessMapUv:Et&&m(v.metalnessMap.channel),roughnessMapUv:P&&m(v.roughnessMap.channel),anisotropyMapUv:ct&&m(v.anisotropyMap.channel),clearcoatMapUv:dt&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:At&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:mt&&m(v.sheenRoughnessMap.channel),specularMapUv:Ht&&m(v.specularMap.channel),specularColorMapUv:Ut&&m(v.specularColorMap.channel),specularIntensityMapUv:te&&m(v.specularIntensityMap.channel),transmissionMapUv:U&&m(v.transmissionMap.channel),thicknessMapUv:lt&&m(v.thicknessMap.channel),alphaMapUv:J&&m(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Vt||T),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(oe||J),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:yt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:ue,decodeVideoTexture:oe&&v.map.isVideoTexture===!0&&Xt.getTransfer(v.map.colorSpace)===jt,decodeVideoTextureEmissive:ne&&v.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(v.emissiveMap.colorSpace)===jt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mn,flipSided:v.side===ke,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Lt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&v.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function p(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const A in v.defines)y.push(A),y.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(x(y,v),S(y,v),y.push(r.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function x(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function S(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){const y=g[v.type];let A;if(y){const D=Pn[y];A=_p.clone(D.uniforms)}else A=v.uniforms;return A}function C(v,y){let A;for(let D=0,I=h.length;D<I;D++){const z=h[D];if(z.cacheKey===y){A=z,++A.usedTimes;break}}return A===void 0&&(A=new C0(r,y,v,s),h.push(A)),A}function b(v){if(--v.usedTimes===0){const y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function E(v){l.remove(v)}function R(){l.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:M,acquireProgram:C,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:R}}function U0(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function N0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function hh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function uh(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,m,_){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:m,group:_},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=m,p.group=_),t++,p}function a(u,f,d,g,m,_){const p=o(u,f,d,g,m,_);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,m,_){const p=o(u,f,d,g,m,_);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||N0),n.length>1&&n.sort(f||hh),i.length>1&&i.sort(f||hh)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function F0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new uh,r.set(n,[o])):i>=s.length?(o=new uh,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function O0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Zt};break;case"SpotLight":e={position:new W,direction:new W,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new W,halfWidth:new W,halfHeight:new W};break}return r[t.id]=e,e}}}function B0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let z0=0;function k0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function V0(r){const t=new O0,e=B0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const i=new W,s=new ge,o=new ge;function a(c){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,g=0,m=0,_=0,p=0,x=0,S=0,M=0,C=0,b=0,E=0;c.sort(k0);for(let v=0,y=c.length;v<y;v++){const A=c[v],D=A.color,I=A.intensity,z=A.distance,H=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=D.r*I,u+=D.g*I,f+=D.b*I;else if(A.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(A.sh.coefficients[N],I);E++}else if(A.isDirectionalLight){const N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const V=A.shadow,k=e.get(A);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=A.shadow.matrix,x++}n.directional[d]=N,d++}else if(A.isSpotLight){const N=t.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(D).multiplyScalar(I),N.distance=z,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,n.spot[m]=N;const V=A.shadow;if(A.map&&(n.spotLightMap[C]=A.map,C++,V.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[m]=V.matrix,A.castShadow){const k=e.get(A);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,n.spotShadow[m]=k,n.spotShadowMap[m]=H,M++}m++}else if(A.isRectAreaLight){const N=t.get(A);N.color.copy(D).multiplyScalar(I),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),n.rectArea[_]=N,_++}else if(A.isPointLight){const N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){const V=A.shadow,k=e.get(A);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,k.shadowCameraNear=V.camera.near,k.shadowCameraFar=V.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=A.shadow.matrix,S++}n.point[g]=N,g++}else if(A.isHemisphereLight){const N=t.get(A);N.skyColor.copy(A.color).multiplyScalar(I),N.groundColor.copy(A.groundColor).multiplyScalar(I),n.hemi[p]=N,p++}}_>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==m||R.rectAreaLength!==_||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==S||R.numSpotShadows!==M||R.numSpotMaps!==C||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=m,n.rectArea.length=_,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,R.directionalLength=d,R.pointLength=g,R.spotLength=m,R.rectAreaLength=_,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=S,R.numSpotShadows=M,R.numSpotMaps=C,R.numLightProbes=E,n.version=z0++)}function l(c,h){let u=0,f=0,d=0,g=0,m=0;const _=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const S=c[p];if(S.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(_),u++}else if(S.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(_),M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(_),d++}else if(S.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(_),o.identity(),s.copy(S.matrixWorld),s.premultiply(_),o.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(_),f++}else if(S.isHemisphereLight){const M=n.hemi[m];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function fh(r){const t=new V0(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function H0(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new fh(r),t.set(i,[a])):s>=o.length?(a=new fh(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class G0 extends Ts{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class W0 extends Ts{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const X0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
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
}`;function Y0(r,t,e){let n=new Tu;const i=new Pt,s=new Pt,o=new _e,a=new G0({depthPacking:Ed}),l=new W0,c={},h=e.maxTextureSize,u={[Nn]:ke,[ke]:Nn,[Mn]:Mn},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:X0,fragmentShader:q0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new sn;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new dn(g,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jh;let p=this.type;this.render=function(b,E,R){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;const v=r.getRenderTarget(),y=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),D=r.state;D.setBlending(gi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=p!==Wn&&this.type===Wn,z=p===Wn&&this.type!==Wn;for(let H=0,N=b.length;H<N;H++){const V=b[H],k=V.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const Z=k.getFrameExtents();if(i.multiply(Z),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,k.mapSize.y=s.y)),k.map===null||I===!0||z===!0){const ot=this.type!==Wn?{minFilter:bn,magFilter:bn}:{};k.map!==null&&k.map.dispose(),k.map=new $i(i.x,i.y,ot),k.map.texture.name=V.name+".shadowMap",k.camera.updateProjectionMatrix()}r.setRenderTarget(k.map),r.clear();const nt=k.getViewportCount();for(let ot=0;ot<nt;ot++){const yt=k.getViewport(ot);o.set(s.x*yt.x,s.y*yt.y,s.x*yt.z,s.y*yt.w),D.viewport(o),k.updateMatrices(V,ot),n=k.getFrustum(),M(E,R,k.camera,V,this.type)}k.isPointLightShadow!==!0&&this.type===Wn&&x(k,R),k.needsUpdate=!1}p=this.type,_.needsUpdate=!1,r.setRenderTarget(v,y,A)};function x(b,E){const R=t.update(m);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new $i(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(E,null,R,f,m,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(E,null,R,d,m,null)}function S(b,E,R,v){let y=null;const A=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)y=A;else if(y=R.isPointLight===!0?l:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=y.uuid,I=E.uuid;let z=c[D];z===void 0&&(z={},c[D]=z);let H=z[I];H===void 0&&(H=y.clone(),z[I]=H,E.addEventListener("dispose",C)),y=H}if(y.visible=E.visible,y.wireframe=E.wireframe,v===Wn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=r.properties.get(y);D.light=R}return y}function M(b,E,R,v,y){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Wn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const I=t.update(b),z=b.material;if(Array.isArray(z)){const H=I.groups;for(let N=0,V=H.length;N<V;N++){const k=H[N],Z=z[k.materialIndex];if(Z&&Z.visible){const nt=S(b,Z,v,y);b.onBeforeShadow(r,b,E,R,I,nt,k),r.renderBufferDirect(R,null,I,nt,b,k),b.onAfterShadow(r,b,E,R,I,nt,k)}}}else if(z.visible){const H=S(b,z,v,y);b.onBeforeShadow(r,b,E,R,I,H,null),r.renderBufferDirect(R,null,I,H,b,null),b.onAfterShadow(r,b,E,R,I,H,null)}}const D=b.children;for(let I=0,z=D.length;I<z;I++)M(D[I],E,R,v,y)}function C(b){b.target.removeEventListener("dispose",C);for(const R in c){const v=c[R],y=b.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}const $0={[Pa]:La,[Da]:Na,[Ia]:Fa,[wr]:Ua,[La]:Pa,[Na]:Da,[Fa]:Ia,[Ua]:wr};function K0(r,t){function e(){let U=!1;const lt=new _e;let $=null;const J=new _e(0,0,0,0);return{setMask:function(ft){$!==ft&&!U&&(r.colorMask(ft,ft,ft,ft),$=ft)},setLocked:function(ft){U=ft},setClear:function(ft,ht,Lt,ue,Ae){Ae===!0&&(ft*=ue,ht*=ue,Lt*=ue),lt.set(ft,ht,Lt,ue),J.equals(lt)===!1&&(r.clearColor(ft,ht,Lt,ue),J.copy(lt))},reset:function(){U=!1,$=null,J.set(-1,0,0,0)}}}function n(){let U=!1,lt=!1,$=null,J=null,ft=null;return{setReversed:function(ht){if(lt!==ht){const Lt=t.get("EXT_clip_control");lt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);const ue=ft;ft=null,this.setClear(ue)}lt=ht},getReversed:function(){return lt},setTest:function(ht){ht?at(r.DEPTH_TEST):wt(r.DEPTH_TEST)},setMask:function(ht){$!==ht&&!U&&(r.depthMask(ht),$=ht)},setFunc:function(ht){if(lt&&(ht=$0[ht]),J!==ht){switch(ht){case Pa:r.depthFunc(r.NEVER);break;case La:r.depthFunc(r.ALWAYS);break;case Da:r.depthFunc(r.LESS);break;case wr:r.depthFunc(r.LEQUAL);break;case Ia:r.depthFunc(r.EQUAL);break;case Ua:r.depthFunc(r.GEQUAL);break;case Na:r.depthFunc(r.GREATER);break;case Fa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}J=ht}},setLocked:function(ht){U=ht},setClear:function(ht){ft!==ht&&(lt&&(ht=1-ht),r.clearDepth(ht),ft=ht)},reset:function(){U=!1,$=null,J=null,ft=null,lt=!1}}}function i(){let U=!1,lt=null,$=null,J=null,ft=null,ht=null,Lt=null,ue=null,Ae=null;return{setTest:function(Kt){U||(Kt?at(r.STENCIL_TEST):wt(r.STENCIL_TEST))},setMask:function(Kt){lt!==Kt&&!U&&(r.stencilMask(Kt),lt=Kt)},setFunc:function(Kt,_n,On){($!==Kt||J!==_n||ft!==On)&&(r.stencilFunc(Kt,_n,On),$=Kt,J=_n,ft=On)},setOp:function(Kt,_n,On){(ht!==Kt||Lt!==_n||ue!==On)&&(r.stencilOp(Kt,_n,On),ht=Kt,Lt=_n,ue=On)},setLocked:function(Kt){U=Kt},setClear:function(Kt){Ae!==Kt&&(r.clearStencil(Kt),Ae=Kt)},reset:function(){U=!1,lt=null,$=null,J=null,ft=null,ht=null,Lt=null,ue=null,Ae=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,m=!1,_=null,p=null,x=null,S=null,M=null,C=null,b=null,E=new Zt(0,0,0),R=0,v=!1,y=null,A=null,D=null,I=null,z=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,V=0;const k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=V>=2);let Z=null,nt={};const ot=r.getParameter(r.SCISSOR_BOX),yt=r.getParameter(r.VIEWPORT),Ft=new _e().fromArray(ot),Y=new _e().fromArray(yt);function et(U,lt,$,J){const ft=new Uint8Array(4),ht=r.createTexture();r.bindTexture(U,ht),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Lt=0;Lt<$;Lt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(lt,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,ft):r.texImage2D(lt+Lt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ft);return ht}const _t={};_t[r.TEXTURE_2D]=et(r.TEXTURE_2D,r.TEXTURE_2D,1),_t[r.TEXTURE_CUBE_MAP]=et(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[r.TEXTURE_2D_ARRAY]=et(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),_t[r.TEXTURE_3D]=et(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(r.DEPTH_TEST),o.setFunc(wr),kt(!1),Vt(mc),at(r.CULL_FACE),B(gi);function at(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function wt(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Ct(U,lt){return u[U]!==lt?(r.bindFramebuffer(U,lt),u[U]=lt,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=lt),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ot(U,lt){let $=d,J=!1;if(U){$=f.get(lt),$===void 0&&($=[],f.set(lt,$));const ft=U.textures;if($.length!==ft.length||$[0]!==r.COLOR_ATTACHMENT0){for(let ht=0,Lt=ft.length;ht<Lt;ht++)$[ht]=r.COLOR_ATTACHMENT0+ht;$.length=ft.length,J=!0}}else $[0]!==r.BACK&&($[0]=r.BACK,J=!0);J&&r.drawBuffers($)}function oe(U){return g!==U?(r.useProgram(U),g=U,!0):!1}const Gt={[Oi]:r.FUNC_ADD,[Kf]:r.FUNC_SUBTRACT,[Zf]:r.FUNC_REVERSE_SUBTRACT};Gt[jf]=r.MIN,Gt[Jf]=r.MAX;const pe={[Qf]:r.ZERO,[td]:r.ONE,[ed]:r.SRC_COLOR,[Ra]:r.SRC_ALPHA,[ad]:r.SRC_ALPHA_SATURATE,[sd]:r.DST_COLOR,[id]:r.DST_ALPHA,[nd]:r.ONE_MINUS_SRC_COLOR,[Ca]:r.ONE_MINUS_SRC_ALPHA,[od]:r.ONE_MINUS_DST_COLOR,[rd]:r.ONE_MINUS_DST_ALPHA,[ld]:r.CONSTANT_COLOR,[cd]:r.ONE_MINUS_CONSTANT_COLOR,[hd]:r.CONSTANT_ALPHA,[ud]:r.ONE_MINUS_CONSTANT_ALPHA};function B(U,lt,$,J,ft,ht,Lt,ue,Ae,Kt){if(U===gi){m===!0&&(wt(r.BLEND),m=!1);return}if(m===!1&&(at(r.BLEND),m=!0),U!==$f){if(U!==_||Kt!==v){if((p!==Oi||M!==Oi)&&(r.blendEquation(r.FUNC_ADD),p=Oi,M=Oi),Kt)switch(U){case Hi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _c:r.blendFunc(r.ONE,r.ONE);break;case gc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case vc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _c:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case gc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case vc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,S=null,C=null,b=null,E.set(0,0,0),R=0,_=U,v=Kt}return}ft=ft||lt,ht=ht||$,Lt=Lt||J,(lt!==p||ft!==M)&&(r.blendEquationSeparate(Gt[lt],Gt[ft]),p=lt,M=ft),($!==x||J!==S||ht!==C||Lt!==b)&&(r.blendFuncSeparate(pe[$],pe[J],pe[ht],pe[Lt]),x=$,S=J,C=ht,b=Lt),(ue.equals(E)===!1||Ae!==R)&&(r.blendColor(ue.r,ue.g,ue.b,Ae),E.copy(ue),R=Ae),_=U,v=!1}function on(U,lt){U.side===Mn?wt(r.CULL_FACE):at(r.CULL_FACE);let $=U.side===ke;lt&&($=!$),kt($),U.blending===Hi&&U.transparent===!1?B(gi):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const J=U.stencilWrite;a.setTest(J),J&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ne(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?at(r.SAMPLE_ALPHA_TO_COVERAGE):wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function kt(U){y!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),y=U)}function Vt(U){U!==Xf?(at(r.CULL_FACE),U!==A&&(U===mc?r.cullFace(r.BACK):U===qf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):wt(r.CULL_FACE),A=U}function Tt(U){U!==D&&(N&&r.lineWidth(U),D=U)}function ne(U,lt,$){U?(at(r.POLYGON_OFFSET_FILL),(I!==lt||z!==$)&&(r.polygonOffset(lt,$),I=lt,z=$)):wt(r.POLYGON_OFFSET_FILL)}function Et(U){U?at(r.SCISSOR_TEST):wt(r.SCISSOR_TEST)}function P(U){U===void 0&&(U=r.TEXTURE0+H-1),Z!==U&&(r.activeTexture(U),Z=U)}function T(U,lt,$){$===void 0&&(Z===null?$=r.TEXTURE0+H-1:$=Z);let J=nt[$];J===void 0&&(J={type:void 0,texture:void 0},nt[$]=J),(J.type!==U||J.texture!==lt)&&(Z!==$&&(r.activeTexture($),Z=$),r.bindTexture(U,lt||_t[U]),J.type=U,J.texture=lt)}function G(){const U=nt[Z];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(U){Ft.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Ft.copy(U))}function mt(U){Y.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function Ht(U,lt){let $=c.get(lt);$===void 0&&($=new WeakMap,c.set(lt,$));let J=$.get(U);J===void 0&&(J=r.getUniformBlockIndex(lt,U.name),$.set(U,J))}function Ut(U,lt){const J=c.get(lt).get(U);l.get(lt)!==J&&(r.uniformBlockBinding(lt,J,U.__bindingPointIndex),l.set(lt,J))}function te(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Z=null,nt={},u={},f=new WeakMap,d=[],g=null,m=!1,_=null,p=null,x=null,S=null,M=null,C=null,b=null,E=new Zt(0,0,0),R=0,v=!1,y=null,A=null,D=null,I=null,z=null,Ft.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:at,disable:wt,bindFramebuffer:Ct,drawBuffers:Ot,useProgram:oe,setBlending:B,setMaterial:on,setFlipSided:kt,setCullFace:Vt,setLineWidth:Tt,setPolygonOffset:ne,setScissorTest:Et,activeTexture:P,bindTexture:T,unbindTexture:G,compressedTexImage2D:j,compressedTexImage3D:tt,texImage2D:pt,texImage3D:bt,updateUBOMapping:Ht,uniformBlockBinding:Ut,texStorage2D:Wt,texStorage3D:it,texSubImage2D:K,texSubImage3D:Mt,compressedTexSubImage2D:ct,compressedTexSubImage3D:dt,scissor:At,viewport:mt,reset:te}}function dh(r,t,e,n){const i=Z0(n);switch(e){case ru:return r*t;case ou:return r*t;case au:return r*t*2;case lu:return r*t/i.components*i.byteLength;case Dl:return r*t/i.components*i.byteLength;case cu:return r*t*2/i.components*i.byteLength;case Il:return r*t*2/i.components*i.byteLength;case su:return r*t*3/i.components*i.byteLength;case Tn:return r*t*4/i.components*i.byteLength;case Ul:return r*t*4/i.components*i.byteLength;case oo:case ao:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case lo:case co:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Wa:return Math.max(r,16)*Math.max(t,8)/4;case Va:case Ga:return Math.max(r,8)*Math.max(t,8)/2;case Xa:case qa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ya:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ho:case ll:case cl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case hu:case hl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ul:case fl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z0(r){switch(r){case jn:case eu:return{byteLength:1,components:1};case as:case nu:case Ms:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case Yi:case Cl:case Yn:return{byteLength:4,components:1};case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function j0(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):cs("canvas")}function m(P,T,G){let j=1;const tt=Et(P);if((tt.width>G||tt.height>G)&&(j=G/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(j*tt.width),Mt=Math.floor(j*tt.height);u===void 0&&(u=g(K,Mt));const ct=T?g(K,Mt):u;return ct.width=K,ct.height=Mt,ct.getContext("2d").drawImage(P,0,0,K,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+Mt+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function _(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(P,T,G,j,tt=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=T;if(T===r.RED&&(G===r.FLOAT&&(K=r.R32F),G===r.HALF_FLOAT&&(K=r.R16F),G===r.UNSIGNED_BYTE&&(K=r.R8)),T===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.R8UI),G===r.UNSIGNED_SHORT&&(K=r.R16UI),G===r.UNSIGNED_INT&&(K=r.R32UI),G===r.BYTE&&(K=r.R8I),G===r.SHORT&&(K=r.R16I),G===r.INT&&(K=r.R32I)),T===r.RG&&(G===r.FLOAT&&(K=r.RG32F),G===r.HALF_FLOAT&&(K=r.RG16F),G===r.UNSIGNED_BYTE&&(K=r.RG8)),T===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RG8UI),G===r.UNSIGNED_SHORT&&(K=r.RG16UI),G===r.UNSIGNED_INT&&(K=r.RG32UI),G===r.BYTE&&(K=r.RG8I),G===r.SHORT&&(K=r.RG16I),G===r.INT&&(K=r.RG32I)),T===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RGB8UI),G===r.UNSIGNED_SHORT&&(K=r.RGB16UI),G===r.UNSIGNED_INT&&(K=r.RGB32UI),G===r.BYTE&&(K=r.RGB8I),G===r.SHORT&&(K=r.RGB16I),G===r.INT&&(K=r.RGB32I)),T===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),G===r.UNSIGNED_INT&&(K=r.RGBA32UI),G===r.BYTE&&(K=r.RGBA8I),G===r.SHORT&&(K=r.RGBA16I),G===r.INT&&(K=r.RGBA32I)),T===r.RGB&&G===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),T===r.RGBA){const Mt=tt?Lo:Xt.getTransfer(j);G===r.FLOAT&&(K=r.RGBA32F),G===r.HALF_FLOAT&&(K=r.RGBA16F),G===r.UNSIGNED_BYTE&&(K=Mt===jt?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(P,T){let G;return P?T===null||T===Yi||T===Cr?G=r.DEPTH24_STENCIL8:T===Yn?G=r.DEPTH32F_STENCIL8:T===as&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yi||T===Cr?G=r.DEPTH_COMPONENT24:T===Yn?G=r.DEPTH_COMPONENT32F:T===as&&(G=r.DEPTH_COMPONENT16),G}function C(P,T){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==En?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function b(P){const T=P.target;T.removeEventListener("dispose",b),R(T),T.isVideoTexture&&h.delete(T)}function E(P){const T=P.target;T.removeEventListener("dispose",E),y(T)}function R(P){const T=n.get(P);if(T.__webglInit===void 0)return;const G=P.source,j=f.get(G);if(j){const tt=j[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&v(P),Object.keys(j).length===0&&f.delete(G)}n.remove(P)}function v(P){const T=n.get(P);r.deleteTexture(T.__webglTexture);const G=P.source,j=f.get(G);delete j[T.__cacheKey],o.memory.textures--}function y(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let tt=0;tt<T.__webglFramebuffer[j].length;tt++)r.deleteFramebuffer(T.__webglFramebuffer[j][tt]);else r.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)r.deleteFramebuffer(T.__webglFramebuffer[j]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=P.textures;for(let j=0,tt=G.length;j<tt;j++){const K=n.get(G[j]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(G[j])}n.remove(P)}let A=0;function D(){A=0}function I(){const P=A;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),A+=1,P}function z(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function H(P,T){const G=n.get(P);if(P.isVideoTexture&&Tt(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,P,T);return}}e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+T)}function N(P,T){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+T)}function V(P,T){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,T);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+T)}function k(P,T){const G=n.get(P);if(P.version>0&&G.__version!==P.version){et(G,P,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+T)}const Z={[za]:r.REPEAT,[zi]:r.CLAMP_TO_EDGE,[ka]:r.MIRRORED_REPEAT},nt={[bn]:r.NEAREST,[Md]:r.NEAREST_MIPMAP_NEAREST,[Ps]:r.NEAREST_MIPMAP_LINEAR,[En]:r.LINEAR,[Bo]:r.LINEAR_MIPMAP_NEAREST,[di]:r.LINEAR_MIPMAP_LINEAR},ot={[wd]:r.NEVER,[Dd]:r.ALWAYS,[Ad]:r.LESS,[uu]:r.LEQUAL,[Rd]:r.EQUAL,[Ld]:r.GEQUAL,[Cd]:r.GREATER,[Pd]:r.NOTEQUAL};function yt(P,T){if(T.type===Yn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===En||T.magFilter===Bo||T.magFilter===Ps||T.magFilter===di||T.minFilter===En||T.minFilter===Bo||T.minFilter===Ps||T.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,Z[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Z[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Z[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,nt[T.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,nt[T.minFilter]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bn||T.minFilter!==Ps&&T.minFilter!==di||T.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ft(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",b));const j=T.source;let tt=f.get(j);tt===void 0&&(tt={},f.set(j,tt));const K=z(T);if(K!==P.__cacheKey){tt[K]===void 0&&(tt[K]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[K].usedTimes++;const Mt=tt[P.__cacheKey];Mt!==void 0&&(tt[P.__cacheKey].usedTimes--,Mt.usedTimes===0&&v(T)),P.__cacheKey=K,P.__webglTexture=tt[K].texture}return G}function Y(P,T,G){let j=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=r.TEXTURE_3D);const tt=Ft(P,T),K=T.source;e.bindTexture(j,P.__webglTexture,r.TEXTURE0+G);const Mt=n.get(K);if(K.version!==Mt.__version||tt===!0){e.activeTexture(r.TEXTURE0+G);const ct=Xt.getPrimaries(Xt.workingColorSpace),dt=T.colorSpace===Ln?null:Xt.getPrimaries(T.colorSpace),Wt=T.colorSpace===Ln||ct===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let it=m(T.image,!1,i.maxTextureSize);it=ne(T,it);const pt=s.convert(T.format,T.colorSpace),bt=s.convert(T.type);let At=S(T.internalFormat,pt,bt,T.colorSpace,T.isVideoTexture);yt(j,T);let mt;const Ht=T.mipmaps,Ut=T.isVideoTexture!==!0,te=Mt.__version===void 0||tt===!0,U=K.dataReady,lt=C(T,it);if(T.isDepthTexture)At=M(T.format===Pr,T.type),te&&(Ut?e.texStorage2D(r.TEXTURE_2D,1,At,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,At,it.width,it.height,0,pt,bt,null));else if(T.isDataTexture)if(Ht.length>0){Ut&&te&&e.texStorage2D(r.TEXTURE_2D,lt,At,Ht[0].width,Ht[0].height);for(let $=0,J=Ht.length;$<J;$++)mt=Ht[$],Ut?U&&e.texSubImage2D(r.TEXTURE_2D,$,0,0,mt.width,mt.height,pt,bt,mt.data):e.texImage2D(r.TEXTURE_2D,$,At,mt.width,mt.height,0,pt,bt,mt.data);T.generateMipmaps=!1}else Ut?(te&&e.texStorage2D(r.TEXTURE_2D,lt,At,it.width,it.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,it.width,it.height,pt,bt,it.data)):e.texImage2D(r.TEXTURE_2D,0,At,it.width,it.height,0,pt,bt,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ut&&te&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,At,Ht[0].width,Ht[0].height,it.depth);for(let $=0,J=Ht.length;$<J;$++)if(mt=Ht[$],T.format!==Tn)if(pt!==null)if(Ut){if(U)if(T.layerUpdates.size>0){const ft=dh(mt.width,mt.height,T.format,T.type);for(const ht of T.layerUpdates){const Lt=mt.data.subarray(ht*ft/mt.data.BYTES_PER_ELEMENT,(ht+1)*ft/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,ht,mt.width,mt.height,1,pt,Lt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,0,mt.width,mt.height,it.depth,pt,mt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,$,At,mt.width,mt.height,it.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,0,mt.width,mt.height,it.depth,pt,bt,mt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,$,At,mt.width,mt.height,it.depth,0,pt,bt,mt.data)}else{Ut&&te&&e.texStorage2D(r.TEXTURE_2D,lt,At,Ht[0].width,Ht[0].height);for(let $=0,J=Ht.length;$<J;$++)mt=Ht[$],T.format!==Tn?pt!==null?Ut?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,$,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(r.TEXTURE_2D,$,At,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?U&&e.texSubImage2D(r.TEXTURE_2D,$,0,0,mt.width,mt.height,pt,bt,mt.data):e.texImage2D(r.TEXTURE_2D,$,At,mt.width,mt.height,0,pt,bt,mt.data)}else if(T.isDataArrayTexture)if(Ut){if(te&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,At,it.width,it.height,it.depth),U)if(T.layerUpdates.size>0){const $=dh(it.width,it.height,T.format,T.type);for(const J of T.layerUpdates){const ft=it.data.subarray(J*$/it.data.BYTES_PER_ELEMENT,(J+1)*$/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,pt,bt,ft)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,pt,bt,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,At,it.width,it.height,it.depth,0,pt,bt,it.data);else if(T.isData3DTexture)Ut?(te&&e.texStorage3D(r.TEXTURE_3D,lt,At,it.width,it.height,it.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,pt,bt,it.data)):e.texImage3D(r.TEXTURE_3D,0,At,it.width,it.height,it.depth,0,pt,bt,it.data);else if(T.isFramebufferTexture){if(te)if(Ut)e.texStorage2D(r.TEXTURE_2D,lt,At,it.width,it.height);else{let $=it.width,J=it.height;for(let ft=0;ft<lt;ft++)e.texImage2D(r.TEXTURE_2D,ft,At,$,J,0,pt,bt,null),$>>=1,J>>=1}}else if(Ht.length>0){if(Ut&&te){const $=Et(Ht[0]);e.texStorage2D(r.TEXTURE_2D,lt,At,$.width,$.height)}for(let $=0,J=Ht.length;$<J;$++)mt=Ht[$],Ut?U&&e.texSubImage2D(r.TEXTURE_2D,$,0,0,pt,bt,mt):e.texImage2D(r.TEXTURE_2D,$,At,pt,bt,mt);T.generateMipmaps=!1}else if(Ut){if(te){const $=Et(it);e.texStorage2D(r.TEXTURE_2D,lt,At,$.width,$.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,pt,bt,it)}else e.texImage2D(r.TEXTURE_2D,0,At,pt,bt,it);_(T)&&p(j),Mt.__version=K.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function et(P,T,G){if(T.image.length!==6)return;const j=Ft(P,T),tt=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+G);const K=n.get(tt);if(tt.version!==K.__version||j===!0){e.activeTexture(r.TEXTURE0+G);const Mt=Xt.getPrimaries(Xt.workingColorSpace),ct=T.colorSpace===Ln?null:Xt.getPrimaries(T.colorSpace),dt=T.colorSpace===Ln||Mt===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const Wt=T.isCompressedTexture||T.image[0].isCompressedTexture,it=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let J=0;J<6;J++)!Wt&&!it?pt[J]=m(T.image[J],!0,i.maxCubemapSize):pt[J]=it?T.image[J].image:T.image[J],pt[J]=ne(T,pt[J]);const bt=pt[0],At=s.convert(T.format,T.colorSpace),mt=s.convert(T.type),Ht=S(T.internalFormat,At,mt,T.colorSpace),Ut=T.isVideoTexture!==!0,te=K.__version===void 0||j===!0,U=tt.dataReady;let lt=C(T,bt);yt(r.TEXTURE_CUBE_MAP,T);let $;if(Wt){Ut&&te&&e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,Ht,bt.width,bt.height);for(let J=0;J<6;J++){$=pt[J].mipmaps;for(let ft=0;ft<$.length;ft++){const ht=$[ft];T.format!==Tn?At!==null?Ut?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ht.width,ht.height,At,ht.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Ht,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ht.width,ht.height,At,mt,ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Ht,ht.width,ht.height,0,At,mt,ht.data)}}}else{if($=T.mipmaps,Ut&&te){$.length>0&&lt++;const J=Et(pt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,Ht,J.width,J.height)}for(let J=0;J<6;J++)if(it){Ut?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pt[J].width,pt[J].height,At,mt,pt[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ht,pt[J].width,pt[J].height,0,At,mt,pt[J].data);for(let ft=0;ft<$.length;ft++){const Lt=$[ft].image[J].image;Ut?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Lt.width,Lt.height,At,mt,Lt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Ht,Lt.width,Lt.height,0,At,mt,Lt.data)}}else{Ut?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,At,mt,pt[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ht,At,mt,pt[J]);for(let ft=0;ft<$.length;ft++){const ht=$[ft];Ut?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,At,mt,ht.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Ht,At,mt,ht.image[J])}}}_(T)&&p(r.TEXTURE_CUBE_MAP),K.__version=tt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function _t(P,T,G,j,tt,K){const Mt=s.convert(G.format,G.colorSpace),ct=s.convert(G.type),dt=S(G.internalFormat,Mt,ct,G.colorSpace),Wt=n.get(T),it=n.get(G);if(it.__renderTarget=T,!Wt.__hasExternalTextures){const pt=Math.max(1,T.width>>K),bt=Math.max(1,T.height>>K);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,dt,pt,bt,T.depth,0,Mt,ct,null):e.texImage2D(tt,K,dt,pt,bt,0,Mt,ct,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),Vt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,tt,it.__webglTexture,0,kt(T)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,tt,it.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function at(P,T,G){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){const j=T.depthTexture,tt=j&&j.isDepthTexture?j.type:null,K=M(T.stencilBuffer,tt),Mt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=kt(T);Vt(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ct,K,T.width,T.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ct,K,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,K,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,P)}else{const j=T.textures;for(let tt=0;tt<j.length;tt++){const K=j[tt],Mt=s.convert(K.format,K.colorSpace),ct=s.convert(K.type),dt=S(K.internalFormat,Mt,ct,K.colorSpace),Wt=kt(T);G&&Vt(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Wt,dt,T.width,T.height):Vt(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Wt,dt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,dt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function wt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(T.depthTexture);j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);const tt=j.__webglTexture,K=kt(T);if(T.depthTexture.format===Mr)Vt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(T.depthTexture.format===Pr)Vt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ct(P){const T=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){const tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=j}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");wt(T.__webglFramebuffer,P)}else if(G){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=r.createRenderbuffer(),at(T.__webglDepthbuffer[j],P,!1);else{const tt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),at(T.__webglDepthbuffer,P,!1);else{const j=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ot(P,T,G){const j=n.get(P);T!==void 0&&_t(j.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&Ct(P)}function oe(P){const T=P.texture,G=n.get(P),j=n.get(T);P.addEventListener("dispose",E);const tt=P.textures,K=P.isWebGLCubeRenderTarget===!0,Mt=tt.length>1;if(Mt||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=T.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[ct]=[];for(let dt=0;dt<T.mipmaps.length;dt++)G.__webglFramebuffer[ct][dt]=r.createFramebuffer()}else G.__webglFramebuffer[ct]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let ct=0;ct<T.mipmaps.length;ct++)G.__webglFramebuffer[ct]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(Mt)for(let ct=0,dt=tt.length;ct<dt;ct++){const Wt=n.get(tt[ct]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&Vt(P)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){const dt=tt[ct];G.__webglColorRenderbuffer[ct]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[ct]);const Wt=s.convert(dt.format,dt.colorSpace),it=s.convert(dt.type),pt=S(dt.internalFormat,Wt,it,dt.colorSpace,P.isXRRenderTarget===!0),bt=kt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,bt,pt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,G.__webglColorRenderbuffer[ct])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),at(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),yt(r.TEXTURE_CUBE_MAP,T);for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let dt=0;dt<T.mipmaps.length;dt++)_t(G.__webglFramebuffer[ct][dt],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,dt);else _t(G.__webglFramebuffer[ct],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);_(T)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ct=0,dt=tt.length;ct<dt;ct++){const Wt=tt[ct],it=n.get(Wt);e.bindTexture(r.TEXTURE_2D,it.__webglTexture),yt(r.TEXTURE_2D,Wt),_t(G.__webglFramebuffer,P,Wt,r.COLOR_ATTACHMENT0+ct,r.TEXTURE_2D,0),_(Wt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ct=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ct,j.__webglTexture),yt(ct,T),T.mipmaps&&T.mipmaps.length>0)for(let dt=0;dt<T.mipmaps.length;dt++)_t(G.__webglFramebuffer[dt],P,T,r.COLOR_ATTACHMENT0,ct,dt);else _t(G.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,ct,0);_(T)&&p(ct),e.unbindTexture()}P.depthBuffer&&Ct(P)}function Gt(P){const T=P.textures;for(let G=0,j=T.length;G<j;G++){const tt=T[G];if(_(tt)){const K=x(P),Mt=n.get(tt).__webglTexture;e.bindTexture(K,Mt),p(K),e.unbindTexture()}}}const pe=[],B=[];function on(P){if(P.samples>0){if(Vt(P)===!1){const T=P.textures,G=P.width,j=P.height;let tt=r.COLOR_BUFFER_BIT;const K=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=n.get(P),ct=T.length>1;if(ct)for(let dt=0;dt<T.length;dt++)e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let dt=0;dt<T.length;dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),ct){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[dt]);const Wt=n.get(T[dt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Wt,0)}r.blitFramebuffer(0,0,G,j,0,0,G,j,tt,r.NEAREST),l===!0&&(pe.length=0,B.length=0,pe.push(r.COLOR_ATTACHMENT0+dt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(pe.push(K),B.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,B)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ct)for(let dt=0;dt<T.length;dt++){e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[dt]);const Wt=n.get(T[dt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,Wt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function kt(P){return Math.min(i.maxSamples,P.samples)}function Vt(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Tt(P){const T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function ne(P,T){const G=P.colorSpace,j=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ki&&G!==Ln&&(Xt.getTransfer(G)===jt?(j!==Tn||tt!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Et(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=k,this.rebindTextures=Ot,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=on,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Vt}function J0(r,t){function e(n,i=Ln){let s;const o=Xt.getTransfer(i);if(n===jn)return r.UNSIGNED_BYTE;if(n===Pl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return r.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return r.BYTE;if(n===nu)return r.SHORT;if(n===as)return r.UNSIGNED_SHORT;if(n===Cl)return r.INT;if(n===Yi)return r.UNSIGNED_INT;if(n===Yn)return r.FLOAT;if(n===Ms)return r.HALF_FLOAT;if(n===ru)return r.ALPHA;if(n===su)return r.RGB;if(n===Tn)return r.RGBA;if(n===ou)return r.LUMINANCE;if(n===au)return r.LUMINANCE_ALPHA;if(n===Mr)return r.DEPTH_COMPONENT;if(n===Pr)return r.DEPTH_STENCIL;if(n===lu)return r.RED;if(n===Dl)return r.RED_INTEGER;if(n===cu)return r.RG;if(n===Il)return r.RG_INTEGER;if(n===Ul)return r.RGBA_INTEGER;if(n===oo||n===ao||n===lo||n===co)if(o===jt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===Ha||n===Ga||n===Wa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Va)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===qa||n===Ya)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xa||n===qa)return o===jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ya)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$a||n===Ka||n===Za||n===ja||n===Ja||n===Qa||n===tl||n===el||n===nl||n===il||n===rl||n===sl||n===ol||n===al)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$a)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===ll||n===cl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ho)return o===jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hu||n===hl||n===ul||n===fl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ho)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class Q0 extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Qr extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tv={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const m of t.hand.values()){const _=e.getJointPose(m,n),p=this._getHandJoint(c,m);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nv=`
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

}`;class iv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new be,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new He({vertexShader:ev,fragmentShader:nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dn(new Do(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rv extends Or{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const m=new iv,_=e.getContextAttributes();let p=null,x=null;const S=[],M=[],C=new Pt;let b=null;const E=new fn;E.viewport=new _e;const R=new fn;R.viewport=new _e;const v=[E,R],y=new Q0;let A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=S[Y];return et===void 0&&(et=new ua,S[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=S[Y];return et===void 0&&(et=new ua,S[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=S[Y];return et===void 0&&(et=new ua,S[Y]=et),et.getHandSpace()};function I(Y){const et=M.indexOf(Y.inputSource);if(et===-1)return;const _t=S[et];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,c||o),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",H);for(let Y=0;Y<S.length;Y++){const et=M[Y];et!==null&&(M[Y]=null,S[Y].disconnect(et))}A=null,D=null,m.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,x=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",z),i.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){const et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new $i(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let et=null,_t=null,at=null;_.depth&&(at=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=_.stencil?Pr:Mr,_t=_.stencil?Cr:Yi);const wt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(wt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new $i(f.textureWidth,f.textureHeight,{format:Tn,type:jn,depthTexture:new Au(f.textureWidth,f.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ft.setContext(i),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Y){for(let et=0;et<Y.removed.length;et++){const _t=Y.removed[et],at=M.indexOf(_t);at>=0&&(M[at]=null,S[at].disconnect(_t))}for(let et=0;et<Y.added.length;et++){const _t=Y.added[et];let at=M.indexOf(_t);if(at===-1){for(let Ct=0;Ct<S.length;Ct++)if(Ct>=M.length){M.push(_t),at=Ct;break}else if(M[Ct]===null){M[Ct]=_t,at=Ct;break}if(at===-1)break}const wt=S[at];wt&&wt.connect(_t)}}const N=new W,V=new W;function k(Y,et,_t){N.setFromMatrixPosition(et.matrixWorld),V.setFromMatrixPosition(_t.matrixWorld);const at=N.distanceTo(V),wt=et.projectionMatrix.elements,Ct=_t.projectionMatrix.elements,Ot=wt[14]/(wt[10]-1),oe=wt[14]/(wt[10]+1),Gt=(wt[9]+1)/wt[5],pe=(wt[9]-1)/wt[5],B=(wt[8]-1)/wt[0],on=(Ct[8]+1)/Ct[0],kt=Ot*B,Vt=Ot*on,Tt=at/(-B+on),ne=Tt*-B;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ne),Y.translateZ(Tt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),wt[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Et=Ot+Tt,P=oe+Tt,T=kt-ne,G=Vt+(at-ne),j=Gt*oe/P*Et,tt=pe*oe/P*Et;Y.projectionMatrix.makePerspective(T,G,j,tt,Et,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Z(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let et=Y.near,_t=Y.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),y.near=R.near=E.near=et,y.far=R.far=E.far=_t,(A!==y.near||D!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,D=y.far),E.layers.mask=Y.layers.mask|2,R.layers.mask=Y.layers.mask|4,y.layers.mask=E.layers.mask|R.layers.mask;const at=Y.parent,wt=y.cameras;Z(y,at);for(let Ct=0;Ct<wt.length;Ct++)Z(wt[Ct],at);wt.length===2?k(y,E,R):y.projectionMatrix.copy(E.projectionMatrix),nt(Y,y,at)};function nt(Y,et,_t){_t===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ls*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(y)};let ot=null;function yt(Y,et){if(h=et.getViewerPose(c||o),g=et,h!==null){const _t=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let at=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,at=!0);for(let Ct=0;Ct<_t.length;Ct++){const Ot=_t[Ct];let oe=null;if(d!==null)oe=d.getViewport(Ot);else{const pe=u.getViewSubImage(f,Ot);oe=pe.viewport,Ct===0&&(t.setRenderTargetTextures(x,pe.colorTexture,f.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(x))}let Gt=v[Ct];Gt===void 0&&(Gt=new fn,Gt.layers.enable(Ct),Gt.viewport=new _e,v[Ct]=Gt),Gt.matrix.fromArray(Ot.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ot.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(oe.x,oe.y,oe.width,oe.height),Ct===0&&(y.matrix.copy(Gt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),at===!0&&y.cameras.push(Gt)}const wt=i.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const Ct=u.getDepthInformation(_t[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(t,Ct,i.renderState)}}for(let _t=0;_t<S.length;_t++){const at=M[_t],wt=S[_t];at!==null&&wt!==void 0&&wt.update(at,et,c||o)}ot&&ot(Y,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const Ft=new bu;Ft.setAnimationLoop(yt),this.setAnimationLoop=function(Y){ot=Y},this.dispose=function(){}}}const Li=new Jn,sv=new ge;function ov(r,t){function e(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,Mu(r)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function i(_,p,x,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(_,p):p.isMeshToonMaterial?(s(_,p),u(_,p)):p.isMeshPhongMaterial?(s(_,p),h(_,p)):p.isMeshStandardMaterial?(s(_,p),f(_,p),p.isMeshPhysicalMaterial&&d(_,p,M)):p.isMeshMatcapMaterial?(s(_,p),g(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),m(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(o(_,p),p.isLineDashedMaterial&&a(_,p)):p.isPointsMaterial?l(_,p,x,S):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,e(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===ke&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,e(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===ke&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,e(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,e(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const x=t.get(p),S=x.envMap,M=x.envMapRotation;S&&(_.envMap.value=S,Li.copy(M),Li.x*=-1,Li.y*=-1,Li.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),_.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Li)),_.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,_.aoMapTransform))}function o(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform))}function a(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,x,S){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*x,_.scale.value=S*.5,p.map&&(_.map.value=p.map,e(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function u(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function f(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function d(_,p,x){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=x.texture,_.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function m(_,p){const x=t.get(p).light;_.referencePosition.value.setFromMatrixPosition(x.matrixWorld),_.nearDistance.value=x.shadow.camera.near,_.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function av(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){const M=S.program;n.uniformBlockBinding(x,M)}function c(x,S){let M=i[x.id];M===void 0&&(g(x),M=h(x),i[x.id]=M,x.addEventListener("dispose",_));const C=S.program;n.updateUBOMapping(x,C);const b=t.render.frame;s[x.id]!==b&&(f(x),s[x.id]=b)}function h(x){const S=u();x.__bindingPointIndex=S;const M=r.createBuffer(),C=x.__size,b=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,C,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,M),M}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const S=i[x.id],M=x.uniforms,C=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let b=0,E=M.length;b<E;b++){const R=Array.isArray(M[b])?M[b]:[M[b]];for(let v=0,y=R.length;v<y;v++){const A=R[v];if(d(A,b,v,C)===!0){const D=A.__offset,I=Array.isArray(A.value)?A.value:[A.value];let z=0;for(let H=0;H<I.length;H++){const N=I[H],V=m(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,D+z,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,z),z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(x,S,M,C){const b=x.value,E=S+"_"+M;if(C[E]===void 0)return typeof b=="number"||typeof b=="boolean"?C[E]=b:C[E]=b.clone(),!0;{const R=C[E];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return C[E]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(x){const S=x.uniforms;let M=0;const C=16;for(let E=0,R=S.length;E<R;E++){const v=Array.isArray(S[E])?S[E]:[S[E]];for(let y=0,A=v.length;y<A;y++){const D=v[y],I=Array.isArray(D.value)?D.value:[D.value];for(let z=0,H=I.length;z<H;z++){const N=I[z],V=m(N),k=M%C,Z=k%V.boundary,nt=k+Z;M+=Z,nt!==0&&C-nt<V.storage&&(M+=C-nt),D.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=V.storage}}}const b=M%C;return b>0&&(M+=C-b),x.__size=M,x.__cache={},this}function m(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function _(x){const S=x.target;S.removeEventListener("dispose",_);const M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function p(){for(const x in i)r.deleteBuffer(i[x]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Du{constructor(t={}){const{canvas:e=Zd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),m=new Int32Array(4);let _=null,p=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=vi,this.toneMappingExposure=1;const M=this;let C=!1,b=0,E=0,R=null,v=-1,y=null;const A=new _e,D=new _e;let I=null;const z=new Zt(0);let H=0,N=e.width,V=e.height,k=1,Z=null,nt=null;const ot=new _e(0,0,N,V),yt=new _e(0,0,N,V);let Ft=!1;const Y=new Tu;let et=!1,_t=!1;const at=new ge,wt=new ge,Ct=new W,Ot=new _e,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function pe(){return R===null?k:1}let B=n;function on(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rl}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ht,!1),B===null){const F="webgl2";if(B=on(F,w),B===null)throw on(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let kt,Vt,Tt,ne,Et,P,T,G,j,tt,K,Mt,ct,dt,Wt,it,pt,bt,At,mt,Ht,Ut,te,U;function lt(){kt=new dg(B),kt.init(),Ut=new J0(B,kt),Vt=new ag(B,kt,t,Ut),Tt=new K0(B,kt),Vt.reverseDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),ne=new _g(B),Et=new U0,P=new j0(B,kt,Tt,Et,Vt,Ut,ne),T=new cg(M),G=new fg(M),j=new Ep(B),te=new sg(B,j),tt=new pg(B,j,ne,te),K=new vg(B,tt,j,ne),At=new gg(B,Vt,P),it=new lg(Et),Mt=new I0(M,T,G,kt,Vt,te,it),ct=new ov(M,Et),dt=new F0,Wt=new H0(kt),bt=new rg(M,T,G,Tt,K,d,l),pt=new Y0(M,K,Vt),U=new av(B,ne,Vt,Tt),mt=new og(B,kt,ne),Ht=new mg(B,kt,ne),ne.programs=Mt.programs,M.capabilities=Vt,M.extensions=kt,M.properties=Et,M.renderLists=dt,M.shadowMap=pt,M.state=Tt,M.info=ne}lt();const $=new rv(M,B);this.xr=$,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(N,V,!1))},this.getSize=function(w){return w.set(N,V)},this.setSize=function(w,F,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=w,V=F,e.width=Math.floor(w*k),e.height=Math.floor(F*k),X===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(N*k,V*k).floor()},this.setDrawingBufferSize=function(w,F,X){N=w,V=F,k=X,e.width=Math.floor(w*X),e.height=Math.floor(F*X),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(A)},this.getViewport=function(w){return w.copy(ot)},this.setViewport=function(w,F,X,q){w.isVector4?ot.set(w.x,w.y,w.z,w.w):ot.set(w,F,X,q),Tt.viewport(A.copy(ot).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(yt)},this.setScissor=function(w,F,X,q){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,F,X,q),Tt.scissor(D.copy(yt).multiplyScalar(k).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(w){Tt.setScissorTest(Ft=w)},this.setOpaqueSort=function(w){Z=w},this.setTransparentSort=function(w){nt=w},this.getClearColor=function(w){return w.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(w=!0,F=!0,X=!0){let q=0;if(w){let O=!1;if(R!==null){const rt=R.texture.format;O=rt===Ul||rt===Il||rt===Dl}if(O){const rt=R.texture.type,ut=rt===jn||rt===Yi||rt===as||rt===Cr||rt===Pl||rt===Ll,gt=bt.getClearColor(),vt=bt.getClearAlpha(),Rt=gt.r,Dt=gt.g,xt=gt.b;ut?(g[0]=Rt,g[1]=Dt,g[2]=xt,g[3]=vt,B.clearBufferuiv(B.COLOR,0,g)):(m[0]=Rt,m[1]=Dt,m[2]=xt,m[3]=vt,B.clearBufferiv(B.COLOR,0,m))}else q|=B.COLOR_BUFFER_BIT}F&&(q|=B.DEPTH_BUFFER_BIT),X&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),dt.dispose(),Wt.dispose(),Et.dispose(),T.dispose(),G.dispose(),K.dispose(),te.dispose(),U.dispose(),Mt.dispose(),$.dispose(),$.removeEventListener("sessionstart",sc),$.removeEventListener("sessionend",oc),bi.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const w=ne.autoReset,F=pt.enabled,X=pt.autoUpdate,q=pt.needsUpdate,O=pt.type;lt(),ne.autoReset=w,pt.enabled=F,pt.autoUpdate=X,pt.needsUpdate=q,pt.type=O}function ht(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Lt(w){const F=w.target;F.removeEventListener("dispose",Lt),ue(F)}function ue(w){Ae(w),Et.remove(w)}function Ae(w){const F=Et.get(w).programs;F!==void 0&&(F.forEach(function(X){Mt.releaseProgram(X)}),w.isShaderMaterial&&Mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,X,q,O,rt){F===null&&(F=oe);const ut=O.isMesh&&O.matrixWorld.determinant()<0,gt=Bf(w,F,X,q,O);Tt.setMaterial(q,ut);let vt=X.index,Rt=1;if(q.wireframe===!0){if(vt=tt.getWireframeAttribute(X),vt===void 0)return;Rt=2}const Dt=X.drawRange,xt=X.attributes.position;let qt=Dt.start*Rt,ee=(Dt.start+Dt.count)*Rt;rt!==null&&(qt=Math.max(qt,rt.start*Rt),ee=Math.min(ee,(rt.start+rt.count)*Rt)),vt!==null?(qt=Math.max(qt,0),ee=Math.min(ee,vt.count)):xt!=null&&(qt=Math.max(qt,0),ee=Math.min(ee,xt.count));const ie=ee-qt;if(ie<0||ie===1/0)return;te.setup(O,q,gt,X,vt);let Oe,Yt=mt;if(vt!==null&&(Oe=j.get(vt),Yt=Ht,Yt.setIndex(Oe)),O.isMesh)q.wireframe===!0?(Tt.setLineWidth(q.wireframeLinewidth*pe()),Yt.setMode(B.LINES)):Yt.setMode(B.TRIANGLES);else if(O.isLine){let St=q.linewidth;St===void 0&&(St=1),Tt.setLineWidth(St*pe()),O.isLineSegments?Yt.setMode(B.LINES):O.isLineLoop?Yt.setMode(B.LINE_LOOP):Yt.setMode(B.LINE_STRIP)}else O.isPoints?Yt.setMode(B.POINTS):O.isSprite&&Yt.setMode(B.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Yt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const St=O._multiDrawStarts,Bn=O._multiDrawCounts,$t=O._multiDrawCount,gn=vt?j.get(vt).bytesPerElement:1,ji=Et.get(q).currentProgram.getUniforms();for(let $e=0;$e<$t;$e++)ji.setValue(B,"_gl_DrawID",$e),Yt.render(St[$e]/gn,Bn[$e])}else if(O.isInstancedMesh)Yt.renderInstances(qt,ie,O.count);else if(X.isInstancedBufferGeometry){const St=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Bn=Math.min(X.instanceCount,St);Yt.renderInstances(qt,ie,Bn)}else Yt.render(qt,ie)};function Kt(w,F,X){w.transparent===!0&&w.side===Mn&&w.forceSinglePass===!1?(w.side=ke,w.needsUpdate=!0,Rs(w,F,X),w.side=Nn,w.needsUpdate=!0,Rs(w,F,X),w.side=Mn):Rs(w,F,X)}this.compile=function(w,F,X=null){X===null&&(X=w),p=Wt.get(X),p.init(F),S.push(p),X.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),w!==X&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const q=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const rt=O.material;if(rt)if(Array.isArray(rt))for(let ut=0;ut<rt.length;ut++){const gt=rt[ut];Kt(gt,X,O),q.add(gt)}else Kt(rt,X,O),q.add(rt)}),S.pop(),p=null,q},this.compileAsync=function(w,F,X=null){const q=this.compile(w,F,X);return new Promise(O=>{function rt(){if(q.forEach(function(ut){Et.get(ut).currentProgram.isReady()&&q.delete(ut)}),q.size===0){O(w);return}setTimeout(rt,10)}kt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let _n=null;function On(w){_n&&_n(w)}function sc(){bi.stop()}function oc(){bi.start()}const bi=new bu;bi.setAnimationLoop(On),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(w){_n=w,$.setAnimationLoop(w),w===null?bi.stop():bi.start()},$.addEventListener("sessionstart",sc),$.addEventListener("sessionend",oc),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,F,R),p=Wt.get(w,S.length),p.init(F),S.push(p),wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(wt),_t=this.localClippingEnabled,et=it.init(this.clippingPlanes,_t),_=dt.get(w,x.length),_.init(),x.push(_),$.enabled===!0&&$.isPresenting===!0){const rt=M.xr.getDepthSensingMesh();rt!==null&&Oo(rt,F,-1/0,M.sortObjects)}Oo(w,F,0,M.sortObjects),_.finish(),M.sortObjects===!0&&_.sort(Z,nt),Gt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Gt&&bt.addToRenderList(_,w),this.info.render.frame++,et===!0&&it.beginShadows();const X=p.state.shadowsArray;pt.render(X,w,F),et===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=_.opaque,O=_.transmissive;if(p.setupLights(),F.isArrayCamera){const rt=F.cameras;if(O.length>0)for(let ut=0,gt=rt.length;ut<gt;ut++){const vt=rt[ut];lc(q,O,w,vt)}Gt&&bt.render(w);for(let ut=0,gt=rt.length;ut<gt;ut++){const vt=rt[ut];ac(_,w,vt,vt.viewport)}}else O.length>0&&lc(q,O,w,F),Gt&&bt.render(w),ac(_,w,F);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(M,w,F),te.resetDefaultState(),v=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],et===!0&&it.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?_=x[x.length-1]:_=null};function Oo(w,F,X,q){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){q&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(wt);const ut=K.update(w),gt=w.material;gt.visible&&_.push(w,ut,gt,X,Ot.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){const ut=K.update(w),gt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ot.copy(ut.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(wt)),Array.isArray(gt)){const vt=ut.groups;for(let Rt=0,Dt=vt.length;Rt<Dt;Rt++){const xt=vt[Rt],qt=gt[xt.materialIndex];qt&&qt.visible&&_.push(w,ut,qt,X,Ot.z,xt)}}else gt.visible&&_.push(w,ut,gt,X,Ot.z,null)}}const rt=w.children;for(let ut=0,gt=rt.length;ut<gt;ut++)Oo(rt[ut],F,X,q)}function ac(w,F,X,q){const O=w.opaque,rt=w.transmissive,ut=w.transparent;p.setupLightsView(X),et===!0&&it.setGlobalState(M.clippingPlanes,X),q&&Tt.viewport(A.copy(q)),O.length>0&&As(O,F,X),rt.length>0&&As(rt,F,X),ut.length>0&&As(ut,F,X),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function lc(w,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new $i(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Ms:jn,minFilter:di,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));const rt=p.state.transmissionRenderTarget[q.id],ut=q.viewport||A;rt.setSize(ut.z,ut.w);const gt=M.getRenderTarget();M.setRenderTarget(rt),M.getClearColor(z),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),Gt&&bt.render(X);const vt=M.toneMapping;M.toneMapping=vi;const Rt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),et===!0&&it.setGlobalState(M.clippingPlanes,q),As(w,X,q),P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let xt=0,qt=F.length;xt<qt;xt++){const ee=F[xt],ie=ee.object,Oe=ee.geometry,Yt=ee.material,St=ee.group;if(Yt.side===Mn&&ie.layers.test(q.layers)){const Bn=Yt.side;Yt.side=ke,Yt.needsUpdate=!0,cc(ie,X,q,Oe,Yt,St),Yt.side=Bn,Yt.needsUpdate=!0,Dt=!0}}Dt===!0&&(P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt))}M.setRenderTarget(gt),M.setClearColor(z,H),Rt!==void 0&&(q.viewport=Rt),M.toneMapping=vt}function As(w,F,X){const q=F.isScene===!0?F.overrideMaterial:null;for(let O=0,rt=w.length;O<rt;O++){const ut=w[O],gt=ut.object,vt=ut.geometry,Rt=q===null?ut.material:q,Dt=ut.group;gt.layers.test(X.layers)&&cc(gt,F,X,vt,Rt,Dt)}}function cc(w,F,X,q,O,rt){w.onBeforeRender(M,F,X,q,O,rt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(M,F,X,q,w,rt),O.transparent===!0&&O.side===Mn&&O.forceSinglePass===!1?(O.side=ke,O.needsUpdate=!0,M.renderBufferDirect(X,F,q,O,w,rt),O.side=Nn,O.needsUpdate=!0,M.renderBufferDirect(X,F,q,O,w,rt),O.side=Mn):M.renderBufferDirect(X,F,q,O,w,rt),w.onAfterRender(M,F,X,q,O,rt)}function Rs(w,F,X){F.isScene!==!0&&(F=oe);const q=Et.get(w),O=p.state.lights,rt=p.state.shadowsArray,ut=O.state.version,gt=Mt.getParameters(w,O.state,rt,F,X),vt=Mt.getProgramCacheKey(gt);let Rt=q.programs;q.environment=w.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(w.isMeshStandardMaterial?G:T).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Rt===void 0&&(w.addEventListener("dispose",Lt),Rt=new Map,q.programs=Rt);let Dt=Rt.get(vt);if(Dt!==void 0){if(q.currentProgram===Dt&&q.lightsStateVersion===ut)return uc(w,gt),Dt}else gt.uniforms=Mt.getUniforms(w),w.onBeforeCompile(gt,M),Dt=Mt.acquireProgram(gt,vt),Rt.set(vt,Dt),q.uniforms=gt.uniforms;const xt=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(xt.clippingPlanes=it.uniform),uc(w,gt),q.needsLights=kf(w),q.lightsStateVersion=ut,q.needsLights&&(xt.ambientLightColor.value=O.state.ambient,xt.lightProbe.value=O.state.probe,xt.directionalLights.value=O.state.directional,xt.directionalLightShadows.value=O.state.directionalShadow,xt.spotLights.value=O.state.spot,xt.spotLightShadows.value=O.state.spotShadow,xt.rectAreaLights.value=O.state.rectArea,xt.ltc_1.value=O.state.rectAreaLTC1,xt.ltc_2.value=O.state.rectAreaLTC2,xt.pointLights.value=O.state.point,xt.pointLightShadows.value=O.state.pointShadow,xt.hemisphereLights.value=O.state.hemi,xt.directionalShadowMap.value=O.state.directionalShadowMap,xt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,xt.spotShadowMap.value=O.state.spotShadowMap,xt.spotLightMatrix.value=O.state.spotLightMatrix,xt.spotLightMap.value=O.state.spotLightMap,xt.pointShadowMap.value=O.state.pointShadowMap,xt.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=Dt,q.uniformsList=null,Dt}function hc(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=uo.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function uc(w,F){const X=Et.get(w);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Bf(w,F,X,q,O){F.isScene!==!0&&(F=oe),P.resetTextureUnits();const rt=F.fog,ut=q.isMeshStandardMaterial?F.environment:null,gt=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ki,vt=(q.isMeshStandardMaterial?G:T).get(q.envMap||ut),Rt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Dt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),xt=!!X.morphAttributes.position,qt=!!X.morphAttributes.normal,ee=!!X.morphAttributes.color;let ie=vi;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ie=M.toneMapping);const Oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Yt=Oe!==void 0?Oe.length:0,St=Et.get(q),Bn=p.state.lights;if(et===!0&&(_t===!0||w!==y)){const an=w===y&&q.id===v;it.setState(q,w,an)}let $t=!1;q.version===St.__version?(St.needsLights&&St.lightsStateVersion!==Bn.state.version||St.outputColorSpace!==gt||O.isBatchedMesh&&St.batching===!1||!O.isBatchedMesh&&St.batching===!0||O.isBatchedMesh&&St.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&St.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&St.instancing===!1||!O.isInstancedMesh&&St.instancing===!0||O.isSkinnedMesh&&St.skinning===!1||!O.isSkinnedMesh&&St.skinning===!0||O.isInstancedMesh&&St.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&St.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&St.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&St.instancingMorph===!1&&O.morphTexture!==null||St.envMap!==vt||q.fog===!0&&St.fog!==rt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==it.numPlanes||St.numIntersection!==it.numIntersection)||St.vertexAlphas!==Rt||St.vertexTangents!==Dt||St.morphTargets!==xt||St.morphNormals!==qt||St.morphColors!==ee||St.toneMapping!==ie||St.morphTargetsCount!==Yt)&&($t=!0):($t=!0,St.__version=q.version);let gn=St.currentProgram;$t===!0&&(gn=Rs(q,F,O));let ji=!1,$e=!1,Vr=!1;const re=gn.getUniforms(),wn=St.uniforms;if(Tt.useProgram(gn.program)&&(ji=!0,$e=!0,Vr=!0),q.id!==v&&(v=q.id,$e=!0),ji||y!==w){Tt.buffers.depth.getReversed()?(at.copy(w.projectionMatrix),Jd(at),Qd(at),re.setValue(B,"projectionMatrix",at)):re.setValue(B,"projectionMatrix",w.projectionMatrix),re.setValue(B,"viewMatrix",w.matrixWorldInverse);const ei=re.map.cameraPosition;ei!==void 0&&ei.setValue(B,Ct.setFromMatrixPosition(w.matrixWorld)),Vt.logarithmicDepthBuffer&&re.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&re.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,$e=!0,Vr=!0)}if(O.isSkinnedMesh){re.setOptional(B,O,"bindMatrix"),re.setOptional(B,O,"bindMatrixInverse");const an=O.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),re.setValue(B,"boneTexture",an.boneTexture,P))}O.isBatchedMesh&&(re.setOptional(B,O,"batchingTexture"),re.setValue(B,"batchingTexture",O._matricesTexture,P),re.setOptional(B,O,"batchingIdTexture"),re.setValue(B,"batchingIdTexture",O._indirectTexture,P),re.setOptional(B,O,"batchingColorTexture"),O._colorsTexture!==null&&re.setValue(B,"batchingColorTexture",O._colorsTexture,P));const Hr=X.morphAttributes;if((Hr.position!==void 0||Hr.normal!==void 0||Hr.color!==void 0)&&At.update(O,X,gn),($e||St.receiveShadow!==O.receiveShadow)&&(St.receiveShadow=O.receiveShadow,re.setValue(B,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(wn.envMap.value=vt,wn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(wn.envMapIntensity.value=F.environmentIntensity),$e&&(re.setValue(B,"toneMappingExposure",M.toneMappingExposure),St.needsLights&&zf(wn,Vr),rt&&q.fog===!0&&ct.refreshFogUniforms(wn,rt),ct.refreshMaterialUniforms(wn,q,k,V,p.state.transmissionRenderTarget[w.id]),uo.upload(B,hc(St),wn,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(uo.upload(B,hc(St),wn,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&re.setValue(B,"center",O.center),re.setValue(B,"modelViewMatrix",O.modelViewMatrix),re.setValue(B,"normalMatrix",O.normalMatrix),re.setValue(B,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const an=q.uniformsGroups;for(let ei=0,ni=an.length;ei<ni;ei++){const fc=an[ei];U.update(fc,gn),U.bind(fc,gn)}}return gn}function zf(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function kf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,F,X){Et.get(w.texture).__webglTexture=F,Et.get(w.depthTexture).__webglTexture=X;const q=Et.get(w);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const X=Et.get(w);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,X=0){R=w,b=F,E=X;let q=!0,O=null,rt=!1,ut=!1;if(w){const vt=Et.get(w);if(vt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(B.FRAMEBUFFER,null),q=!1;else if(vt.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(vt.__hasExternalTextures)P.rebindTextures(w,Et.get(w.texture).__webglTexture,Et.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const xt=w.depthTexture;if(vt.__boundDepthTexture!==xt){if(xt!==null&&Et.has(xt)&&(w.width!==xt.image.width||w.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}const Rt=w.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ut=!0);const Dt=Et.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Dt[F])?O=Dt[F][X]:O=Dt[F],rt=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?O=Et.get(w).__webglMultisampledFramebuffer:Array.isArray(Dt)?O=Dt[X]:O=Dt,A.copy(w.viewport),D.copy(w.scissor),I=w.scissorTest}else A.copy(ot).multiplyScalar(k).floor(),D.copy(yt).multiplyScalar(k).floor(),I=Ft;if(Tt.bindFramebuffer(B.FRAMEBUFFER,O)&&q&&Tt.drawBuffers(w,O),Tt.viewport(A),Tt.scissor(D),Tt.setScissorTest(I),rt){const vt=Et.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,vt.__webglTexture,X)}else if(ut){const vt=Et.get(w.texture),Rt=F||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.__webglTexture,X||0,Rt)}v=-1},this.readRenderTargetPixels=function(w,F,X,q,O,rt,ut){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt){Tt.bindFramebuffer(B.FRAMEBUFFER,gt);try{const vt=w.texture,Rt=vt.format,Dt=vt.type;if(!Vt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-q&&X>=0&&X<=w.height-O&&B.readPixels(F,X,q,O,Ut.convert(Rt),Ut.convert(Dt),rt)}finally{const vt=R!==null?Et.get(R).__webglFramebuffer:null;Tt.bindFramebuffer(B.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(w,F,X,q,O,rt,ut){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt){const vt=w.texture,Rt=vt.format,Dt=vt.type;if(!Vt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-q&&X>=0&&X<=w.height-O){Tt.bindFramebuffer(B.FRAMEBUFFER,gt);const xt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,xt),B.bufferData(B.PIXEL_PACK_BUFFER,rt.byteLength,B.STREAM_READ),B.readPixels(F,X,q,O,Ut.convert(Rt),Ut.convert(Dt),0);const qt=R!==null?Et.get(R).__webglFramebuffer:null;Tt.bindFramebuffer(B.FRAMEBUFFER,qt);const ee=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await jd(B,ee,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,xt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,rt),B.deleteBuffer(xt),B.deleteSync(ee),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,X=0){w.isTexture!==!0&&(jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const q=Math.pow(2,-X),O=Math.floor(w.image.width*q),rt=Math.floor(w.image.height*q),ut=F!==null?F.x:0,gt=F!==null?F.y:0;P.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,ut,gt,O,rt),Tt.unbindTexture()},this.copyTextureToTexture=function(w,F,X=null,q=null,O=0){w.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,w=arguments[1],F=arguments[2],O=arguments[3]||0,X=null);let rt,ut,gt,vt,Rt,Dt,xt,qt,ee;const ie=w.isCompressedTexture?w.mipmaps[O]:w.image;X!==null?(rt=X.max.x-X.min.x,ut=X.max.y-X.min.y,gt=X.isBox3?X.max.z-X.min.z:1,vt=X.min.x,Rt=X.min.y,Dt=X.isBox3?X.min.z:0):(rt=ie.width,ut=ie.height,gt=ie.depth||1,vt=0,Rt=0,Dt=0),q!==null?(xt=q.x,qt=q.y,ee=q.z):(xt=0,qt=0,ee=0);const Oe=Ut.convert(F.format),Yt=Ut.convert(F.type);let St;F.isData3DTexture?(P.setTexture3D(F,0),St=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),St=B.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),St=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);const Bn=B.getParameter(B.UNPACK_ROW_LENGTH),$t=B.getParameter(B.UNPACK_IMAGE_HEIGHT),gn=B.getParameter(B.UNPACK_SKIP_PIXELS),ji=B.getParameter(B.UNPACK_SKIP_ROWS),$e=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ie.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ie.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,vt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Rt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Dt);const Vr=w.isDataArrayTexture||w.isData3DTexture,re=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const wn=Et.get(w),Hr=Et.get(F),an=Et.get(wn.__renderTarget),ei=Et.get(Hr.__renderTarget);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,an.__webglFramebuffer),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let ni=0;ni<gt;ni++)Vr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Et.get(w).__webglTexture,O,Dt+ni),w.isDepthTexture?(re&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Et.get(F).__webglTexture,O,ee+ni),B.blitFramebuffer(vt,Rt,rt,ut,xt,qt,rt,ut,B.DEPTH_BUFFER_BIT,B.NEAREST)):re?B.copyTexSubImage3D(St,O,xt,qt,ee+ni,vt,Rt,rt,ut):B.copyTexSubImage2D(St,O,xt,qt,ee+ni,vt,Rt,rt,ut);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else re?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(St,O,xt,qt,ee,rt,ut,gt,Oe,Yt,ie.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(St,O,xt,qt,ee,rt,ut,gt,Oe,ie.data):B.texSubImage3D(St,O,xt,qt,ee,rt,ut,gt,Oe,Yt,ie):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,O,xt,qt,rt,ut,Oe,Yt,ie.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,O,xt,qt,ie.width,ie.height,Oe,ie.data):B.texSubImage2D(B.TEXTURE_2D,O,xt,qt,rt,ut,Oe,Yt,ie);B.pixelStorei(B.UNPACK_ROW_LENGTH,Bn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,$t),B.pixelStorei(B.UNPACK_SKIP_PIXELS,gn),B.pixelStorei(B.UNPACK_SKIP_ROWS,ji),B.pixelStorei(B.UNPACK_SKIP_IMAGES,$e),O===0&&F.generateMipmaps&&B.generateMipmap(St),Tt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,X=null,q=null,O=0){return w.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,w=arguments[2],F=arguments[3],O=arguments[4]||0),jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,X,q,O)},this.initRenderTarget=function(w){Et.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),Tt.unbindTexture()},this.resetState=function(){b=0,E=0,R=null,Tt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}}class Iu extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lv extends Ts{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ph=new ge,pl=new mu,js=new zr,Js=new W;class cv extends Ve{constructor(t=new sn,e=new lv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(i),js.radius+=s,t.ray.intersectsSphere(js)===!1)return;ph.copy(i).invert(),pl.copy(t.ray).applyMatrix4(ph);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,m=d;g<m;g++){const _=c.getX(g);Js.fromBufferAttribute(u,_),mh(Js,_,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,m=d;g<m;g++)Js.fromBufferAttribute(u,g),mh(Js,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function mh(r,t,e,n,i,s,o){const a=pl.distanceSqToPoint(r);if(a<e){const l=new W;pl.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class hv extends be{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ol extends sn{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Le(i,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/e,u=new W,f=new Pt,d=new W,g=new W,m=new W;let _=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:_=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-_,d.z=p*0,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:_=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-_,d.z=p*0,g.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(g)}for(let x=0;x<=e;x++){const S=n+x*h*i,M=Math.sin(S),C=Math.cos(S);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*C,o.push(u.x,u.y,u.z),f.x=x/e,f.y=b/(t.length-1),a.push(f.x,f.y);const E=l[3*b+0]*M,R=l[3*b+1],v=l[3*b+0]*C;c.push(E,R,v)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){const M=S+x*t.length,C=M,b=M+t.length,E=M+t.length+1,R=M+1;s.push(C,b,R),s.push(E,R,b)}this.setIndex(s),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.points,t.segments,t.phiStart,t.phiLength)}}const _h={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class uv{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const fv=new uv;class Bl{constructor(t){this.manager=t!==void 0?t:fv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Bl.DEFAULT_MATERIAL_NAME="__DEFAULT";class dv extends Bl{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=_h.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=cs("img");function l(){h(),_h.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class pv extends Bl{constructor(t){super(t)}load(t,e,n,i){const s=new be,o=new dv(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);const Zn=11102230246251565e-32,Pe=134217729,mv=(3+8*Zn)*Zn;function fa(r,t,e,n,i){let s,o,a,l,c=t[0],h=n[0],u=0,f=0;h>c==h>-c?(s=c,c=t[++u]):(s=h,h=n[++f]);let d=0;if(u<r&&f<e)for(h>c==h>-c?(o=c+s,a=s-(o-c),c=t[++u]):(o=h+s,a=s-(o-h),h=n[++f]),s=o,a!==0&&(i[d++]=a);u<r&&f<e;)h>c==h>-c?(o=s+c,l=o-s,a=s-(o-l)+(c-l),c=t[++u]):(o=s+h,l=o-s,a=s-(o-l)+(h-l),h=n[++f]),s=o,a!==0&&(i[d++]=a);for(;u<r;)o=s+c,l=o-s,a=s-(o-l)+(c-l),c=t[++u],s=o,a!==0&&(i[d++]=a);for(;f<e;)o=s+h,l=o-s,a=s-(o-l)+(h-l),h=n[++f],s=o,a!==0&&(i[d++]=a);return(s!==0||d===0)&&(i[d++]=s),d}function _v(r,t){let e=t[0];for(let n=1;n<r;n++)e+=t[n];return e}function Q(r){return new Float64Array(r)}const gv=(3+16*Zn)*Zn,vv=(2+12*Zn)*Zn,xv=(9+64*Zn)*Zn*Zn,dr=Q(4),gh=Q(8),vh=Q(12),xh=Q(16),Ue=Q(4);function yv(r,t,e,n,i,s,o){let a,l,c,h,u,f,d,g,m,_,p,x,S,M,C,b,E,R;const v=r-i,y=e-i,A=t-s,D=n-s;M=v*D,f=Pe*v,d=f-(f-v),g=v-d,f=Pe*D,m=f-(f-D),_=D-m,C=g*_-(M-d*m-g*m-d*_),b=A*y,f=Pe*A,d=f-(f-A),g=A-d,f=Pe*y,m=f-(f-y),_=y-m,E=g*_-(b-d*m-g*m-d*_),p=C-E,u=C-p,dr[0]=C-(p+u)+(u-E),x=M+p,u=x-M,S=M-(x-u)+(p-u),p=S-b,u=S-p,dr[1]=S-(p+u)+(u-b),R=x+p,u=R-x,dr[2]=x-(R-u)+(p-u),dr[3]=R;let I=_v(4,dr),z=vv*o;if(I>=z||-I>=z||(u=r-v,a=r-(v+u)+(u-i),u=e-y,c=e-(y+u)+(u-i),u=t-A,l=t-(A+u)+(u-s),u=n-D,h=n-(D+u)+(u-s),a===0&&l===0&&c===0&&h===0)||(z=xv*o+mv*Math.abs(I),I+=v*h+D*a-(A*c+y*l),I>=z||-I>=z))return I;M=a*D,f=Pe*a,d=f-(f-a),g=a-d,f=Pe*D,m=f-(f-D),_=D-m,C=g*_-(M-d*m-g*m-d*_),b=l*y,f=Pe*l,d=f-(f-l),g=l-d,f=Pe*y,m=f-(f-y),_=y-m,E=g*_-(b-d*m-g*m-d*_),p=C-E,u=C-p,Ue[0]=C-(p+u)+(u-E),x=M+p,u=x-M,S=M-(x-u)+(p-u),p=S-b,u=S-p,Ue[1]=S-(p+u)+(u-b),R=x+p,u=R-x,Ue[2]=x-(R-u)+(p-u),Ue[3]=R;const H=fa(4,dr,4,Ue,gh);M=v*h,f=Pe*v,d=f-(f-v),g=v-d,f=Pe*h,m=f-(f-h),_=h-m,C=g*_-(M-d*m-g*m-d*_),b=A*c,f=Pe*A,d=f-(f-A),g=A-d,f=Pe*c,m=f-(f-c),_=c-m,E=g*_-(b-d*m-g*m-d*_),p=C-E,u=C-p,Ue[0]=C-(p+u)+(u-E),x=M+p,u=x-M,S=M-(x-u)+(p-u),p=S-b,u=S-p,Ue[1]=S-(p+u)+(u-b),R=x+p,u=R-x,Ue[2]=x-(R-u)+(p-u),Ue[3]=R;const N=fa(H,gh,4,Ue,vh);M=a*h,f=Pe*a,d=f-(f-a),g=a-d,f=Pe*h,m=f-(f-h),_=h-m,C=g*_-(M-d*m-g*m-d*_),b=l*c,f=Pe*l,d=f-(f-l),g=l-d,f=Pe*c,m=f-(f-c),_=c-m,E=g*_-(b-d*m-g*m-d*_),p=C-E,u=C-p,Ue[0]=C-(p+u)+(u-E),x=M+p,u=x-M,S=M-(x-u)+(p-u),p=S-b,u=S-p,Ue[1]=S-(p+u)+(u-b),R=x+p,u=R-x,Ue[2]=x-(R-u)+(p-u),Ue[3]=R;const V=fa(N,vh,4,Ue,xh);return xh[V-1]}function Qs(r,t,e,n,i,s){const o=(t-s)*(e-i),a=(r-i)*(n-s),l=o-a,c=Math.abs(o+a);return Math.abs(l)>=gv*c?l:-yv(r,t,e,n,i,s,c)}Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(8);Q(8);Q(8);Q(4);Q(8);Q(8);Q(16);Q(12);Q(192);Q(192);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(8);Q(8);Q(8);Q(8);Q(8);Q(8);Q(8);Q(8);Q(8);Q(4);Q(4);Q(4);Q(8);Q(16);Q(16);Q(16);Q(32);Q(32);Q(48);Q(64);Q(1152);Q(1152);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(4);Q(24);Q(24);Q(24);Q(24);Q(24);Q(24);Q(24);Q(24);Q(24);Q(24);Q(1152);Q(1152);Q(1152);Q(1152);Q(1152);Q(2304);Q(2304);Q(3456);Q(5760);Q(8);Q(8);Q(8);Q(16);Q(24);Q(48);Q(48);Q(96);Q(192);Q(384);Q(384);Q(384);Q(768);Q(96);Q(96);Q(96);Q(1152);const yh=Math.pow(2,-52),to=new Uint32Array(512);class xo{static from(t,e=bv,n=wv){const i=t.length,s=new Float64Array(i*2);for(let o=0;o<i;o++){const a=t[o];s[2*o]=e(a),s[2*o+1]=n(a)}return new xo(s)}constructor(t){const e=t.length>>1;if(e>0&&typeof t[0]!="number")throw new Error("Expected coords to contain numbers.");this.coords=t;const n=Math.max(2*e-5,0);this._triangles=new Uint32Array(n*3),this._halfedges=new Int32Array(n*3),this._hashSize=Math.ceil(Math.sqrt(e)),this._hullPrev=new Uint32Array(e),this._hullNext=new Uint32Array(e),this._hullTri=new Uint32Array(e),this._hullHash=new Int32Array(this._hashSize),this._ids=new Uint32Array(e),this._dists=new Float64Array(e),this.trianglesLen=0,this._cx=0,this._cy=0,this._hullStart=0,this.hull=this._triangles,this.triangles=this._triangles,this.halfedges=this._halfedges,this.update()}update(){const{coords:t,_hullPrev:e,_hullNext:n,_hullTri:i,_hullHash:s}=this,o=t.length>>1;let a=1/0,l=1/0,c=-1/0,h=-1/0;for(let v=0;v<o;v++){const y=t[2*v],A=t[2*v+1];y<a&&(a=y),A<l&&(l=A),y>c&&(c=y),A>h&&(h=A),this._ids[v]=v}const u=(a+c)/2,f=(l+h)/2;let d=0,g=0,m=0;for(let v=0,y=1/0;v<o;v++){const A=da(u,f,t[2*v],t[2*v+1]);A<y&&(d=v,y=A)}const _=t[2*d],p=t[2*d+1];for(let v=0,y=1/0;v<o;v++){if(v===d)continue;const A=da(_,p,t[2*v],t[2*v+1]);A<y&&A>0&&(g=v,y=A)}let x=t[2*g],S=t[2*g+1],M=1/0;for(let v=0;v<o;v++){if(v===d||v===g)continue;const y=Ev(_,p,x,S,t[2*v],t[2*v+1]);y<M&&(m=v,M=y)}let C=t[2*m],b=t[2*m+1];if(M===1/0){for(let A=0;A<o;A++)this._dists[A]=t[2*A]-t[0]||t[2*A+1]-t[1];vr(this._ids,this._dists,0,o-1);const v=new Uint32Array(o);let y=0;for(let A=0,D=-1/0;A<o;A++){const I=this._ids[A],z=this._dists[I];z>D&&(v[y++]=I,D=z)}this.hull=v.subarray(0,y),this.triangles=new Uint32Array(0),this.halfedges=new Int32Array(0);return}if(Qs(_,p,x,S,C,b)<0){const v=g,y=x,A=S;g=m,x=C,S=b,m=v,C=y,b=A}const E=Tv(_,p,x,S,C,b);this._cx=E.x,this._cy=E.y;for(let v=0;v<o;v++)this._dists[v]=da(t[2*v],t[2*v+1],E.x,E.y);vr(this._ids,this._dists,0,o-1),this._hullStart=d;let R=3;n[d]=e[m]=g,n[g]=e[d]=m,n[m]=e[g]=d,i[d]=0,i[g]=1,i[m]=2,s.fill(-1),s[this._hashKey(_,p)]=d,s[this._hashKey(x,S)]=g,s[this._hashKey(C,b)]=m,this.trianglesLen=0,this._addTriangle(d,g,m,-1,-1,-1);for(let v=0,y=0,A=0;v<this._ids.length;v++){const D=this._ids[v],I=t[2*D],z=t[2*D+1];if(v>0&&Math.abs(I-y)<=yh&&Math.abs(z-A)<=yh||(y=I,A=z,D===d||D===g||D===m))continue;let H=0;for(let nt=0,ot=this._hashKey(I,z);nt<this._hashSize&&(H=s[(ot+nt)%this._hashSize],!(H!==-1&&H!==n[H]));nt++);H=e[H];let N=H,V;for(;V=n[N],Qs(I,z,t[2*N],t[2*N+1],t[2*V],t[2*V+1])>=0;)if(N=V,N===H){N=-1;break}if(N===-1)continue;let k=this._addTriangle(N,D,n[N],-1,-1,i[N]);i[D]=this._legalize(k+2),i[N]=k,R++;let Z=n[N];for(;V=n[Z],Qs(I,z,t[2*Z],t[2*Z+1],t[2*V],t[2*V+1])<0;)k=this._addTriangle(Z,D,V,i[D],-1,i[Z]),i[D]=this._legalize(k+2),n[Z]=Z,R--,Z=V;if(N===H)for(;V=e[N],Qs(I,z,t[2*V],t[2*V+1],t[2*N],t[2*N+1])<0;)k=this._addTriangle(V,D,N,-1,i[N],i[V]),this._legalize(k+2),i[V]=k,n[N]=N,R--,N=V;this._hullStart=e[D]=N,n[N]=e[Z]=D,n[D]=Z,s[this._hashKey(I,z)]=D,s[this._hashKey(t[2*N],t[2*N+1])]=N}this.hull=new Uint32Array(R);for(let v=0,y=this._hullStart;v<R;v++)this.hull[v]=y,y=n[y];this.triangles=this._triangles.subarray(0,this.trianglesLen),this.halfedges=this._halfedges.subarray(0,this.trianglesLen)}_hashKey(t,e){return Math.floor(Mv(t-this._cx,e-this._cy)*this._hashSize)%this._hashSize}_legalize(t){const{_triangles:e,_halfedges:n,coords:i}=this;let s=0,o=0;for(;;){const a=n[t],l=t-t%3;if(o=l+(t+2)%3,a===-1){if(s===0)break;t=to[--s];continue}const c=a-a%3,h=l+(t+1)%3,u=c+(a+2)%3,f=e[o],d=e[t],g=e[h],m=e[u];if(Sv(i[2*f],i[2*f+1],i[2*d],i[2*d+1],i[2*g],i[2*g+1],i[2*m],i[2*m+1])){e[t]=m,e[a]=f;const p=n[u];if(p===-1){let S=this._hullStart;do{if(this._hullTri[S]===u){this._hullTri[S]=t;break}S=this._hullPrev[S]}while(S!==this._hullStart)}this._link(t,p),this._link(a,n[o]),this._link(o,u);const x=c+(a+1)%3;s<to.length&&(to[s++]=x)}else{if(s===0)break;t=to[--s]}}return o}_link(t,e){this._halfedges[t]=e,e!==-1&&(this._halfedges[e]=t)}_addTriangle(t,e,n,i,s,o){const a=this.trianglesLen;return this._triangles[a]=t,this._triangles[a+1]=e,this._triangles[a+2]=n,this._link(a,i),this._link(a+1,s),this._link(a+2,o),this.trianglesLen+=3,a}}function Mv(r,t){const e=r/(Math.abs(r)+Math.abs(t));return(t>0?3-e:1+e)/4}function da(r,t,e,n){const i=r-e,s=t-n;return i*i+s*s}function Sv(r,t,e,n,i,s,o,a){const l=r-o,c=t-a,h=e-o,u=n-a,f=i-o,d=s-a,g=l*l+c*c,m=h*h+u*u,_=f*f+d*d;return l*(u*_-m*d)-c*(h*_-m*f)+g*(h*d-u*f)<0}function Ev(r,t,e,n,i,s){const o=e-r,a=n-t,l=i-r,c=s-t,h=o*o+a*a,u=l*l+c*c,f=.5/(o*c-a*l),d=(c*h-a*u)*f,g=(o*u-l*h)*f;return d*d+g*g}function Tv(r,t,e,n,i,s){const o=e-r,a=n-t,l=i-r,c=s-t,h=o*o+a*a,u=l*l+c*c,f=.5/(o*c-a*l),d=r+(c*h-a*u)*f,g=t+(o*u-l*h)*f;return{x:d,y:g}}function vr(r,t,e,n){if(n-e<=20)for(let i=e+1;i<=n;i++){const s=r[i],o=t[s];let a=i-1;for(;a>=e&&t[r[a]]>o;)r[a+1]=r[a--];r[a+1]=s}else{const i=e+n>>1;let s=e+1,o=n;Yr(r,i,s),t[r[e]]>t[r[n]]&&Yr(r,e,n),t[r[s]]>t[r[n]]&&Yr(r,s,n),t[r[e]]>t[r[s]]&&Yr(r,e,s);const a=r[s],l=t[a];for(;;){do s++;while(t[r[s]]<l);do o--;while(t[r[o]]>l);if(o<s)break;Yr(r,s,o)}r[e+1]=r[o],r[o]=a,n-s+1>=o-e?(vr(r,t,s,n),vr(r,t,e,o-1)):(vr(r,t,e,o-1),vr(r,t,s,n))}}function Yr(r,t,e){const n=r[t];r[t]=r[e],r[e]=n}function bv(r){return r[0]}function wv(r){return r[1]}const Mh=1e-6;class ki{constructor(){this._x0=this._y0=this._x1=this._y1=null,this._=""}moveTo(t,e){this._+=`M${this._x0=this._x1=+t},${this._y0=this._y1=+e}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._+="Z")}lineTo(t,e){this._+=`L${this._x1=+t},${this._y1=+e}`}arc(t,e,n){t=+t,e=+e,n=+n;const i=t+n,s=e;if(n<0)throw new Error("negative radius");this._x1===null?this._+=`M${i},${s}`:(Math.abs(this._x1-i)>Mh||Math.abs(this._y1-s)>Mh)&&(this._+="L"+i+","+s),n&&(this._+=`A${n},${n},0,1,1,${t-n},${e}A${n},${n},0,1,1,${this._x1=i},${this._y1=s}`)}rect(t,e,n,i){this._+=`M${this._x0=this._x1=+t},${this._y0=this._y1=+e}h${+n}v${+i}h${-n}Z`}value(){return this._||null}}class ml{constructor(){this._=[]}moveTo(t,e){this._.push([t,e])}closePath(){this._.push(this._[0].slice())}lineTo(t,e){this._.push([t,e])}value(){return this._.length?this._:null}}class Av{constructor(t,[e,n,i,s]=[0,0,960,500]){if(!((i=+i)>=(e=+e))||!((s=+s)>=(n=+n)))throw new Error("invalid bounds");this.delaunay=t,this._circumcenters=new Float64Array(t.points.length*2),this.vectors=new Float64Array(t.points.length*2),this.xmax=i,this.xmin=e,this.ymax=s,this.ymin=n,this._init()}update(){return this.delaunay.update(),this._init(),this}_init(){const{delaunay:{points:t,hull:e,triangles:n},vectors:i}=this;let s,o;const a=this.circumcenters=this._circumcenters.subarray(0,n.length/3*2);for(let m=0,_=0,p=n.length,x,S;m<p;m+=3,_+=2){const M=n[m]*2,C=n[m+1]*2,b=n[m+2]*2,E=t[M],R=t[M+1],v=t[C],y=t[C+1],A=t[b],D=t[b+1],I=v-E,z=y-R,H=A-E,N=D-R,V=(I*N-z*H)*2;if(Math.abs(V)<1e-9){if(s===void 0){s=o=0;for(const Z of e)s+=t[Z*2],o+=t[Z*2+1];s/=e.length,o/=e.length}const k=1e9*Math.sign((s-E)*N-(o-R)*H);x=(E+A)/2-k*N,S=(R+D)/2+k*H}else{const k=1/V,Z=I*I+z*z,nt=H*H+N*N;x=E+(N*Z-z*nt)*k,S=R+(I*nt-H*Z)*k}a[_]=x,a[_+1]=S}let l=e[e.length-1],c,h=l*4,u,f=t[2*l],d,g=t[2*l+1];i.fill(0);for(let m=0;m<e.length;++m)l=e[m],c=h,u=f,d=g,h=l*4,f=t[2*l],g=t[2*l+1],i[c+2]=i[h]=d-g,i[c+3]=i[h+1]=f-u}render(t){const e=t==null?t=new ki:void 0,{delaunay:{halfedges:n,inedges:i,hull:s},circumcenters:o,vectors:a}=this;if(s.length<=1)return null;for(let h=0,u=n.length;h<u;++h){const f=n[h];if(f<h)continue;const d=Math.floor(h/3)*2,g=Math.floor(f/3)*2,m=o[d],_=o[d+1],p=o[g],x=o[g+1];this._renderSegment(m,_,p,x,t)}let l,c=s[s.length-1];for(let h=0;h<s.length;++h){l=c,c=s[h];const u=Math.floor(i[c]/3)*2,f=o[u],d=o[u+1],g=l*4,m=this._project(f,d,a[g+2],a[g+3]);m&&this._renderSegment(f,d,m[0],m[1],t)}return e&&e.value()}renderBounds(t){const e=t==null?t=new ki:void 0;return t.rect(this.xmin,this.ymin,this.xmax-this.xmin,this.ymax-this.ymin),e&&e.value()}renderCell(t,e){const n=e==null?e=new ki:void 0,i=this._clip(t);if(i===null||!i.length)return;e.moveTo(i[0],i[1]);let s=i.length;for(;i[0]===i[s-2]&&i[1]===i[s-1]&&s>1;)s-=2;for(let o=2;o<s;o+=2)(i[o]!==i[o-2]||i[o+1]!==i[o-1])&&e.lineTo(i[o],i[o+1]);return e.closePath(),n&&n.value()}*cellPolygons(){const{delaunay:{points:t}}=this;for(let e=0,n=t.length/2;e<n;++e){const i=this.cellPolygon(e);i&&(i.index=e,yield i)}}cellPolygon(t){const e=new ml;return this.renderCell(t,e),e.value()}_renderSegment(t,e,n,i,s){let o;const a=this._regioncode(t,e),l=this._regioncode(n,i);a===0&&l===0?(s.moveTo(t,e),s.lineTo(n,i)):(o=this._clipSegment(t,e,n,i,a,l))&&(s.moveTo(o[0],o[1]),s.lineTo(o[2],o[3]))}contains(t,e,n){return e=+e,e!==e||(n=+n,n!==n)?!1:this.delaunay._step(t,e,n)===t}*neighbors(t){const e=this._clip(t);if(e)for(const n of this.delaunay.neighbors(t)){const i=this._clip(n);if(i){t:for(let s=0,o=e.length;s<o;s+=2)for(let a=0,l=i.length;a<l;a+=2)if(e[s]===i[a]&&e[s+1]===i[a+1]&&e[(s+2)%o]===i[(a+l-2)%l]&&e[(s+3)%o]===i[(a+l-1)%l]){yield n;break t}}}}_cell(t){const{circumcenters:e,delaunay:{inedges:n,halfedges:i,triangles:s}}=this,o=n[t];if(o===-1)return null;const a=[];let l=o;do{const c=Math.floor(l/3);if(a.push(e[c*2],e[c*2+1]),l=l%3===2?l-2:l+1,s[l]!==t)break;l=i[l]}while(l!==o&&l!==-1);return a}_clip(t){if(t===0&&this.delaunay.hull.length===1)return[this.xmax,this.ymin,this.xmax,this.ymax,this.xmin,this.ymax,this.xmin,this.ymin];const e=this._cell(t);if(e===null)return null;const{vectors:n}=this,i=t*4;return this._simplify(n[i]||n[i+1]?this._clipInfinite(t,e,n[i],n[i+1],n[i+2],n[i+3]):this._clipFinite(t,e))}_clipFinite(t,e){const n=e.length;let i=null,s,o,a=e[n-2],l=e[n-1],c,h=this._regioncode(a,l),u,f=0;for(let d=0;d<n;d+=2)if(s=a,o=l,a=e[d],l=e[d+1],c=h,h=this._regioncode(a,l),c===0&&h===0)u=f,f=0,i?i.push(a,l):i=[a,l];else{let g,m,_,p,x;if(c===0){if((g=this._clipSegment(s,o,a,l,c,h))===null)continue;[m,_,p,x]=g}else{if((g=this._clipSegment(a,l,s,o,h,c))===null)continue;[p,x,m,_]=g,u=f,f=this._edgecode(m,_),u&&f&&this._edge(t,u,f,i,i.length),i?i.push(m,_):i=[m,_]}u=f,f=this._edgecode(p,x),u&&f&&this._edge(t,u,f,i,i.length),i?i.push(p,x):i=[p,x]}if(i)u=f,f=this._edgecode(i[0],i[1]),u&&f&&this._edge(t,u,f,i,i.length);else if(this.contains(t,(this.xmin+this.xmax)/2,(this.ymin+this.ymax)/2))return[this.xmax,this.ymin,this.xmax,this.ymax,this.xmin,this.ymax,this.xmin,this.ymin];return i}_clipSegment(t,e,n,i,s,o){const a=s<o;for(a&&([t,e,n,i,s,o]=[n,i,t,e,o,s]);;){if(s===0&&o===0)return a?[n,i,t,e]:[t,e,n,i];if(s&o)return null;let l,c,h=s||o;h&8?(l=t+(n-t)*(this.ymax-e)/(i-e),c=this.ymax):h&4?(l=t+(n-t)*(this.ymin-e)/(i-e),c=this.ymin):h&2?(c=e+(i-e)*(this.xmax-t)/(n-t),l=this.xmax):(c=e+(i-e)*(this.xmin-t)/(n-t),l=this.xmin),s?(t=l,e=c,s=this._regioncode(t,e)):(n=l,i=c,o=this._regioncode(n,i))}}_clipInfinite(t,e,n,i,s,o){let a=Array.from(e),l;if((l=this._project(a[0],a[1],n,i))&&a.unshift(l[0],l[1]),(l=this._project(a[a.length-2],a[a.length-1],s,o))&&a.push(l[0],l[1]),a=this._clipFinite(t,a))for(let c=0,h=a.length,u,f=this._edgecode(a[h-2],a[h-1]);c<h;c+=2)u=f,f=this._edgecode(a[c],a[c+1]),u&&f&&(c=this._edge(t,u,f,a,c),h=a.length);else this.contains(t,(this.xmin+this.xmax)/2,(this.ymin+this.ymax)/2)&&(a=[this.xmin,this.ymin,this.xmax,this.ymin,this.xmax,this.ymax,this.xmin,this.ymax]);return a}_edge(t,e,n,i,s){for(;e!==n;){let o,a;switch(e){case 5:e=4;continue;case 4:e=6,o=this.xmax,a=this.ymin;break;case 6:e=2;continue;case 2:e=10,o=this.xmax,a=this.ymax;break;case 10:e=8;continue;case 8:e=9,o=this.xmin,a=this.ymax;break;case 9:e=1;continue;case 1:e=5,o=this.xmin,a=this.ymin;break}(i[s]!==o||i[s+1]!==a)&&this.contains(t,o,a)&&(i.splice(s,0,o,a),s+=2)}return s}_project(t,e,n,i){let s=1/0,o,a,l;if(i<0){if(e<=this.ymin)return null;(o=(this.ymin-e)/i)<s&&(l=this.ymin,a=t+(s=o)*n)}else if(i>0){if(e>=this.ymax)return null;(o=(this.ymax-e)/i)<s&&(l=this.ymax,a=t+(s=o)*n)}if(n>0){if(t>=this.xmax)return null;(o=(this.xmax-t)/n)<s&&(a=this.xmax,l=e+(s=o)*i)}else if(n<0){if(t<=this.xmin)return null;(o=(this.xmin-t)/n)<s&&(a=this.xmin,l=e+(s=o)*i)}return[a,l]}_edgecode(t,e){return(t===this.xmin?1:t===this.xmax?2:0)|(e===this.ymin?4:e===this.ymax?8:0)}_regioncode(t,e){return(t<this.xmin?1:t>this.xmax?2:0)|(e<this.ymin?4:e>this.ymax?8:0)}_simplify(t){if(t&&t.length>4){for(let e=0;e<t.length;e+=2){const n=(e+2)%t.length,i=(e+4)%t.length;(t[e]===t[n]&&t[n]===t[i]||t[e+1]===t[n+1]&&t[n+1]===t[i+1])&&(t.splice(n,2),e-=2)}t.length||(t=null)}return t}}const Rv=2*Math.PI,pr=Math.pow;function Cv(r){return r[0]}function Pv(r){return r[1]}function Lv(r){const{triangles:t,coords:e}=r;for(let n=0;n<t.length;n+=3){const i=2*t[n],s=2*t[n+1],o=2*t[n+2];if((e[o]-e[i])*(e[s+1]-e[i+1])-(e[s]-e[i])*(e[o+1]-e[i+1])>1e-10)return!1}return!0}function Dv(r,t,e){return[r+Math.sin(r+t)*e,t+Math.cos(r-t)*e]}class zl{static from(t,e=Cv,n=Pv,i){return new zl("length"in t?Iv(t,e,n,i):Float64Array.from(Uv(t,e,n,i)))}constructor(t){this._delaunator=new xo(t),this.inedges=new Int32Array(t.length/2),this._hullIndex=new Int32Array(t.length/2),this.points=this._delaunator.coords,this._init()}update(){return this._delaunator.update(),this._init(),this}_init(){const t=this._delaunator,e=this.points;if(t.hull&&t.hull.length>2&&Lv(t)){this.collinear=Int32Array.from({length:e.length/2},(f,d)=>d).sort((f,d)=>e[2*f]-e[2*d]||e[2*f+1]-e[2*d+1]);const l=this.collinear[0],c=this.collinear[this.collinear.length-1],h=[e[2*l],e[2*l+1],e[2*c],e[2*c+1]],u=1e-8*Math.hypot(h[3]-h[1],h[2]-h[0]);for(let f=0,d=e.length/2;f<d;++f){const g=Dv(e[2*f],e[2*f+1],u);e[2*f]=g[0],e[2*f+1]=g[1]}this._delaunator=new xo(e)}else delete this.collinear;const n=this.halfedges=this._delaunator.halfedges,i=this.hull=this._delaunator.hull,s=this.triangles=this._delaunator.triangles,o=this.inedges.fill(-1),a=this._hullIndex.fill(-1);for(let l=0,c=n.length;l<c;++l){const h=s[l%3===2?l-2:l+1];(n[l]===-1||o[h]===-1)&&(o[h]=l)}for(let l=0,c=i.length;l<c;++l)a[i[l]]=l;i.length<=2&&i.length>0&&(this.triangles=new Int32Array(3).fill(-1),this.halfedges=new Int32Array(3).fill(-1),this.triangles[0]=i[0],o[i[0]]=1,i.length===2&&(o[i[1]]=0,this.triangles[1]=i[1],this.triangles[2]=i[1]))}voronoi(t){return new Av(this,t)}*neighbors(t){const{inedges:e,hull:n,_hullIndex:i,halfedges:s,triangles:o,collinear:a}=this;if(a){const u=a.indexOf(t);u>0&&(yield a[u-1]),u<a.length-1&&(yield a[u+1]);return}const l=e[t];if(l===-1)return;let c=l,h=-1;do{if(yield h=o[c],c=c%3===2?c-2:c+1,o[c]!==t)return;if(c=s[c],c===-1){const u=n[(i[t]+1)%n.length];u!==h&&(yield u);return}}while(c!==l)}find(t,e,n=0){if(t=+t,t!==t||(e=+e,e!==e))return-1;const i=n;let s;for(;(s=this._step(n,t,e))>=0&&s!==n&&s!==i;)n=s;return s}_step(t,e,n){const{inedges:i,hull:s,_hullIndex:o,halfedges:a,triangles:l,points:c}=this;if(c.length<2)return-1;if(i[t]===-1)return(t+1)%(c.length>>1);let h=t,u=pr(e-c[t*2],2)+pr(n-c[t*2+1],2);const f=i[t];let d=f;do{let g=l[d];const m=pr(e-c[g*2],2)+pr(n-c[g*2+1],2);if(m<u&&(u=m,h=g),d=d%3===2?d-2:d+1,l[d]!==t)break;if(d=a[d],d===-1){if(d=s[(o[t]+1)%s.length],d!==g&&pr(e-c[d*2],2)+pr(n-c[d*2+1],2)<u)return d;break}}while(d!==f);return h}render(t){const e=t==null?t=new ki:void 0,{points:n,halfedges:i,triangles:s}=this;for(let o=0,a=i.length;o<a;++o){const l=i[o];if(l<o)continue;const c=s[o]*2,h=s[l]*2;t.moveTo(n[c],n[c+1]),t.lineTo(n[h],n[h+1])}return this.renderHull(t),e&&e.value()}renderPoints(t,e){e===void 0&&(!t||typeof t.moveTo!="function")&&(e=t,t=null),e=e==null?2:+e;const n=t==null?t=new ki:void 0,{points:i}=this;for(let s=0,o=i.length&-2;s<o;s+=2){const a=i[s],l=i[s+1];t.moveTo(a+e,l),t.arc(a,l,e,0,Rv)}return n&&n.value()}renderHull(t){const e=t==null?t=new ki:void 0,{hull:n,points:i}=this,s=n[0]*2,o=n.length;t.moveTo(i[s],i[s+1]);for(let a=1;a<o;++a){const l=2*n[a];t.lineTo(i[l],i[l+1])}return t.closePath(),e&&e.value()}hullPolygon(){const t=new ml;return this.renderHull(t),t.value()}renderTriangle(t,e){const n=e==null?e=new ki:void 0,{points:i,triangles:s}=this,o=s[t*=3]*2,a=s[t+1]*2,l=s[t+2]*2;return e.moveTo(i[o],i[o+1]),e.lineTo(i[a],i[a+1]),e.lineTo(i[l],i[l+1]),e.closePath(),n&&n.value()}*trianglePolygons(){const{triangles:t}=this;for(let e=0,n=t.length/3;e<n;++e)yield this.trianglePolygon(e)}trianglePolygon(t){const e=new ml;return this.renderTriangle(t,e),e.value()}}function Iv(r,t,e,n){const i=r.length,s=new Float64Array(i*2);for(let o=0;o<i;++o){const a=r[o];s[o*2]=t.call(n,a,o,r),s[o*2+1]=e.call(n,a,o,r)}return s}function*Uv(r,t,e,n){let i=0;for(const s of r)yield t.call(n,s,i,r),yield e.call(n,s,i,r),++i}const eo=Math.PI*2;function hi(r,t,e,n){const i=[];if(!r.length)return i;let s=r[r.length-1],o=t*s[0]+e*s[1]-n;for(const a of r){const l=t*a[0]+e*a[1]-n;if(o>0!=l>0){const c=o/(o-l);i.push([s[0]+c*(a[0]-s[0]),s[1]+c*(a[1]-s[1])])}l<=0&&i.push(a),s=a,o=l}return i}function Nv(r){let t=0;for(let e=0;e<r.length;e++){const[n,i]=r[e],[s,o]=r[(e+1)%r.length];t+=n*o-s*i}return t/2}function Fv(r,t){let e=0,n=0;for(let s=0;s<r.length;s++){const[o,a]=r[s],[l,c]=r[(s+1)%r.length],h=o*c-l*a;e+=(o+l)*h,n+=(a+c)*h}const i=1/(6*t);return[e*i,n*i]}function Ov(r,t=1e-5){const e=[];for(const n of r){const i=e[e.length-1];(!i||Math.hypot(n[0]-i[0],n[1]-i[1])>t)&&e.push(n)}if(e.length>1){const n=e[0],i=e[e.length-1];Math.hypot(n[0]-i[0],n[1]-i[1])<=t&&e.pop()}return e}function fo(r,t,e){let n=Ov(r);if(n.length<3)return null;let i=Nv(n);if(Math.abs(i)<1e-5)return null;i<0&&(n=n.reverse(),i=-i);const s=Fv(n,i);let o=0;for(const l of n)o=Math.max(o,Math.hypot(l[0]-s[0],l[1]-s[1]));const a=Math.hypot(s[0]-t[0],s[1]-t[1]);return{points:n,centroid:s,area:i,dist:a,distN:ce(a/e,0,1),radius:o}}function Uu(r){var y;const{width:t,height:e,impact:n,targetCount:i,seed:s}=r,o=ys(s),a=[[-t/2,-e/2],[t/2,-e/2],[t/2,e/2],[-t/2,e/2]],l=Math.max(...a.map(A=>Math.hypot(A[0]-n[0],A[1]-n[1]))),[c,h]=n,u=Math.min(t,e),f=Math.max(3,u*.014),d=[],g=A=>{const D=fo(A,n,l);D&&d.push(D)},m=Math.min(1,(t/2-Math.abs(c))/(u*.26))*Math.min(1,(e/2-Math.abs(h))/(u*.26)),_=Math.round(Math.sqrt(i)*(1.45+(1-m)*1.12)),p=o()*eo,x=Array.from({length:_},(A,D)=>p+(D+o()*.76)*eo/_),S=[];for(let A=0;A<_;A++){const D=x[A],I=A===_-1?x[0]+eo:x[A+1],z=Math.cos(D),H=Math.sin(D),N=Math.cos(I),V=Math.sin(I);S.push([c+f*z,h+f*H]);const k=hi(hi(a,H,-z,H*c-z*h),-V,N,-V*c+N*h);if(!k.length)continue;const Z=(D+I)/2,nt=Math.cos(Z),ot=Math.sin(Z);let yt=hi(k,-nt,-ot,-(nt*c+ot*h+f*Math.cos((I-D)/2))),Ft=f*Bt(o,1.6,4.5);for(;Ft<l&&yt.length&&d.length<i*.73;){const Y=Z+Bt(o,-1.02,1.02),et=Math.cos(Y),_t=Math.sin(Y),at=et*c+_t*h+Ft*Math.cos(Y-Z);g(hi(yt,et,_t,at)),yt=hi(yt,-et,-_t,-at),Ft*=Bt(o,1.55,3.05)}g(yt)}const M=[n];for(let A=0;A<Math.ceil(i*.062);A++){const D=o()*eo,I=Math.sqrt(o())*f;M.push([c+Math.cos(D)*I,h+Math.sin(D)*I])}const C=zl.from(M).voronoi([-t/2,-e/2,t/2,e/2]);for(let A=0;A<M.length;A++){let D=(y=C.cellPolygon(A))==null?void 0:y.slice(0,-1);if(D){for(let I=0;I<_&&D.length;I++){const z=S[I],H=S[(I+1)%_],N=H[1]-z[1],V=z[0]-H[0];D=hi(D,N,V,N*z[0]+V*z[1])}g(D)}}const b=A=>A.area/(A.dist+u*.082)**1.55*Bt(o,.45,1.8),E=d.map(b);for(let A=0;d.length<i&&A<i*2;A++){let D=0;for(let Y=1;Y<E.length;Y++)E[Y]>E[D]&&(D=Y);const I=d[D],[z,H]=I.centroid,N=Math.atan2(H-h,z-c)+(o()<.5?1:-1)*Bt(o,.62,1.69),V=Math.cos(N),k=Math.sin(N),Z=I.points[Math.floor(o()*I.points.length)],nt=z*V+H*k,ot=nt+(Z[0]*V+Z[1]*k-nt)*Bt(o,.04,.62),yt=fo(hi(I.points,V,k,ot),n,l),Ft=fo(hi(I.points,-V,-k,-ot),n,l);if(!yt||!Ft||Math.min(yt.area,Ft.area)<2){E[D]=0;continue}d[D]=yt,E[D]=b(yt),d.push(Ft),E.push(b(Ft))}const R=d.map(A=>A.area).sort((A,D)=>A-D),v=R[Math.floor(R.length/2)]??1;return{shards:d,chips:Bv(d,n,l,o),maxDist:l,medianArea:v}}function Bv(r,t,e,n){const i=[],s=Math.min(90,Math.round(r.length*.32));let o=0;for(;i.length<s&&o++<s*6;){const a=r[Math.floor(Math.pow(n(),.7)*r.length)];if(a.radius<14)continue;const l=Math.floor(n()*a.points.length),c=a.points[l],h=a.points[(l+1)%a.points.length],u=h[0]-c[0],f=h[1]-c[1],d=Math.hypot(u,f);if(d<18)continue;const g=Bt(n,.08,.6),m=Math.min(.95,g+Bt(n,.12,.3)),_=[c[0]+u*g,c[1]+f*g],p=[c[0]+u*m,c[1]+f*m],x=Bt(n,4,Math.min(18,d*.35)),S=(g+m)/2,M=[c[0]+u*(S+Bt(n,-.08,.08))+-f/d*x,c[1]+f*(S+Bt(n,-.08,.08))+u/d*x],C=fo([_,p,M],t,e);C&&i.push(C)}return i}class pa{constructor(){L(this,"position",[]);L(this,"normal",[]);L(this,"uv",[]);L(this,"center",[]);L(this,"p0",[]);L(this,"p1",[]);L(this,"p2",[]);L(this,"edge",[]);L(this,"chip",[]);L(this,"count",0)}push(t,e,n,i,s,o,a,l,c,h,u,f,d){this.position.push(t,e,n),this.normal.push(i,s,o),this.uv.push(a,l),this.center.push(c[0],c[1],c[2]),this.p0.push(h.velocity[0],h.velocity[1],h.velocity[2],h.delay),this.p1.push(h.axis[0],h.axis[1],h.axis[2],h.angVel),this.p2.push(h.gravity,h.drag,h.angDrag,h.rand),this.edge.push(u,f),this.chip.push(d),this.count++}}function Sh(r,t){const{width:e,height:n,rng:i}=t,s=new pa,o=new pa,a=new pa,l=(u,f)=>[u/e+.5,f/n+.5];for(const{shard:u,physics:f,chip:d}of r){const g=t.thickness*(1+(i()-.5)*2*t.thicknessJitter)*(d?.8:1),m=d?.45:0,_=m-g,p=[u.centroid[0],u.centroid[1],m-g/2],x=d?1:0,S=u.points,M=S.length,[C,b]=u.centroid,[E,R]=l(C,b);for(let v=0;v<M;v++){const y=S[v],A=S[(v+1)%M],D=A[0]-y[0],I=A[1]-y[1],z=Math.hypot(D,I)||1,H=Math.abs((C-y[0])*I-(b-y[1])*D)/z,[N,V]=l(y[0],y[1]),[k,Z]=l(A[0],A[1]);s.push(C,b,m,0,0,1,E,R,p,f,1,H,x),s.push(y[0],y[1],m,0,0,1,N,V,p,f,0,H,x),s.push(A[0],A[1],m,0,0,1,k,Z,p,f,0,H,x),o.push(C,b,_,0,0,-1,E,R,p,f,1,H,x),o.push(A[0],A[1],_,0,0,-1,k,Z,p,f,0,H,x),o.push(y[0],y[1],_,0,0,-1,N,V,p,f,0,H,x);const nt=I/z,ot=-D/z;a.push(y[0],y[1],m,nt,ot,0,N,V,p,f,0,0,x),a.push(y[0],y[1],_,nt,ot,0,N,V,p,f,0,1,x),a.push(A[0],A[1],_,nt,ot,0,k,Z,p,f,0,1,x),a.push(y[0],y[1],m,nt,ot,0,N,V,p,f,0,0,x),a.push(A[0],A[1],_,nt,ot,0,k,Z,p,f,0,1,x),a.push(A[0],A[1],m,nt,ot,0,k,Z,p,f,0,0,x)}}const c=new sn,h=u=>{const f=s[u],d=o[u],g=a[u],m=new Float32Array(f.length+d.length+g.length);return m.set(f),m.set(d,f.length),m.set(g,f.length+d.length),m};return c.setAttribute("position",new fe(h("position"),3)),c.setAttribute("normal",new fe(h("normal"),3)),c.setAttribute("uv",new fe(h("uv"),2)),c.setAttribute("aCenter",new fe(h("center"),3)),c.setAttribute("aPhys0",new fe(h("p0"),4)),c.setAttribute("aPhys1",new fe(h("p1"),4)),c.setAttribute("aPhys2",new fe(h("p2"),4)),c.setAttribute("aEdge",new fe(h("edge"),2)),c.setAttribute("aChip",new fe(h("chip"),1)),c.addGroup(0,s.count,0),c.addGroup(s.count,o.count,1),c.addGroup(s.count+o.count,a.count,2),c.boundingSphere=new zr(new W,1e6),c}const Nu=`
float hash11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash21(i), hash21(i + vec2(1., 0.)), f.x), mix(hash21(i + vec2(0., 1.)), hash21(i + vec2(1., 1.)), f.x), f.y);
}
float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++){ s += a * vnoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
mat3 rotAxis(vec3 ax, float an){
  ax = normalize(ax); float s = sin(an), c = cos(an), t = 1. - c;
  return mat3(
    t*ax.x*ax.x + c,        t*ax.x*ax.y + s*ax.z, t*ax.x*ax.z - s*ax.y,
    t*ax.x*ax.y - s*ax.z,   t*ax.y*ax.y + c,      t*ax.y*ax.z + s*ax.x,
    t*ax.x*ax.z + s*ax.y,   t*ax.y*ax.z - s*ax.x, t*ax.z*ax.z + c
  );
}
`,ma=`
${Nu}
attribute vec3 aCenter;
attribute vec4 aPhys0; // velocity.xyz, delay
attribute vec4 aPhys1; // axis.xyz, angular speed
attribute vec4 aPhys2; // gravity, drag, angular drag, random
attribute vec2 aEdge;  // barycentric weight of the fan centre, height to opposite edge (px)
attribute float aChip;

uniform float uSim;

varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec2 vOrigin;
varying vec2 vEdge;
varying float vSep;
varying float vRand;
varying float vChip;

void main(){
  vUv = uv;
  vOrigin = position.xy;
  vEdge = aEdge;
  vRand = aPhys2.w;
  vChip = aChip;

  float te = max(uSim - aPhys0.w, 0.0);
  float ramp = smoothstep(0.0, 0.2, te);
  float tm = te * ramp;                 // eased detachment: no velocity pop
  vSep = smoothstep(0.0, 0.14, te);

  float k = aPhys2.y;
  float dragF = (1.0 - exp(-k * tm)) / k;
  vec3 disp = aPhys0.xyz * dragF;
  disp.y -= aPhys2.x * (tm - dragF) / k;           // gravity with linear drag

  float ka = aPhys2.z;
  float ang = aPhys1.w * (1.0 - exp(-ka * tm)) / ka;
  mat3 R = rotAxis(aPhys1.xyz, ang);

  vec3 local = position - aCenter;
  vec3 world = aCenter + disp + R * local;
  vN = R * normal;
  vWorld = world;

  if (aChip > 0.5 && uSim < aPhys0.w) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`,kl=`
precision highp float;
${Nu}
uniform sampler2D uTex;
uniform vec2  uRes;
uniform vec2  uCoverScale;
uniform vec2  uCoverOffset;
uniform vec2  uMouse;
uniform vec2  uParallax;
uniform vec2  uImpact;
uniform float uTime;
uniform float uTau;
uniform float uFront;
uniform float uCamZ;
uniform float uFade;
uniform float uIntro;     // 0..1 photograph fade-in after load
uniform float uReflect;

varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec2 vOrigin;
varying vec2 vEdge;
varying float vSep;
varying float vRand;
varying float vChip;

vec2 coverUV(vec2 su){ return (su - 0.5) * uCoverScale + 0.5 + uCoverOffset; }

// A tiny studio: one large soft round light, one tall strip light, a wine kicker.
vec3 studio(vec3 r){
  vec3 L1 = normalize(vec3(-0.52 + uMouse.x * 0.5 + sin(uTime * 0.17) * 0.12, 0.42 + uMouse.y * 0.32, 0.78));
  float s1 = pow(max(dot(r, L1), 0.0), 34.0);
  vec3 L2 = normalize(vec3(0.66 + uMouse.x * 0.34 + cos(uTime * 0.13) * 0.06, -0.08 + uMouse.y * 0.2, 0.72));
  float s2 = (1.-smoothstep(0., .05, abs(r.x-L2.x))) * (1.-smoothstep(.15,1.05,abs(r.y-L2.y)));
  float low = 1.-smoothstep(-.75,.05,r.y);
  float rim = pow(1.0 - clamp(abs(r.z), 0.0, 1.0), 2.4);
  vec3 c = vec3(0.86, 0.88, 0.92) * s1 * 1.1;
  c += vec3(0.82, 0.84, 0.88) * s2 * 1.35;
  c += vec3(0.30, 0.05, 0.10) * low * 0.75;
  c += vec3(0.10, 0.10, 0.11) * rim;
  return c;
}

float fresnel(float c){ return 0.04 + 0.96 * pow(1.0 - clamp(c, 0.0, 1.0), 5.0); }
`,zv=`
${kl}
void main(){
  float on = step(0.0, uTau);
  vec2 p = vOrigin;
  vec2 toI = p - uImpact;
  float d = length(toI);
  vec2 dirI = toI / (d + 1e-3);

  // ---- phase 1: pressure around the contact point ------------------------------------
  float bulge = exp(-d * d / (2.0 * 52.0 * 52.0)) * exp(-uTau * 8.0) * on;
  float wr = uTau * 1700.0;
  float wave = exp(-pow(abs(d - wr) / (24.0 + max(uTau,0.) * 110.0), 2.0)) * exp(-uTau * 16.0) * on;
  vec2 press = -dirI * (bulge * 16.0 + wave * 9.0) / uRes.y;

  // ---- micro-surface of the pane: very soft undulation + imperfections ----------------
  vec2 q = p * 0.0045 + vec2(3.7, 1.3);
  vec2 e = vec2(0.012, 0.0);
  vec2 g = vec2(vnoise(q + e.xy) - vnoise(q - e.xy), vnoise(q + e.yx) - vnoise(q - e.yx));
  float sa = 0.38;
  vec2 sp = vec2(cos(sa) * p.x + sin(sa) * p.y, -sin(sa) * p.x + cos(sa) * p.y);
  float scratch = pow(vnoise(vec2(sp.x * 0.012, sp.y * 0.55)), 12.0) * smoothstep(0.45, 0.85, vnoise(sp * 0.004)) * 0.35;
  float smudge = vnoise(p * 0.0038 + 9.0);

  vec3 N = normalize(vN + vec3(g * 0.9, 0.0));
  vec3 V = normalize(cameraPosition - vWorld);
  float cosT = clamp(dot(N, V), 0.0, 1.0);
  float F = fresnel(cosT);

  // ---- the photograph (cover-fit, focal point, tiny parallax) --------------------------
  vec2 cuv = coverUV(vUv) + uParallax + g * 0.0006 + press;
  float zv = vWorld.z;
  float bias = clamp((zv - 30.0) / (uCamZ * 0.45) * 4.5, 0.0, 4.5) + clamp(-zv / uCamZ * 3.0, 0.0, 2.0);
  vec2 cd = normalize(p + 1e-3) / uRes.y;
  float tilt = 1.0 - clamp(dot(vN, vec3(0.0, 0.0, 1.0)), 0.0, 1.0);
  float ca = 0.26 + vSep * 0.75 + tilt * 3.8 + bulge * 2.5;       // px of dispersion
  vec3 col;
  col.r = texture2D(uTex, clamp(cuv + cd * ca, 0.001, 0.999), bias).r;
  col.g = texture2D(uTex, clamp(cuv, 0.001, 0.999), bias).g;
  col.b = texture2D(uTex, clamp(cuv - cd * ca, 0.001, 0.999), bias).b;

  // photographic grade baked into the print: vignette + tonal floor for the UI
  float vig = smoothstep(0.35, 1.15, length((vUv - 0.5) * vec2(1.05, 0.9)));
  col *= 1.0 - 0.42 * vig;
  col *= mix(0.62, 1.0, smoothstep(0.0, 0.28, vUv.y));
  col *= mix(0.78, 1.0, 1.-smoothstep(.82,1.,vUv.y));

  // ---- reflections on the glass -------------------------------------------------------
  vec3 R = reflect(-V, N);
  vec3 env = studio(R);
  float rough = 0.85 + smudge * 0.7 + scratch * 3.0;
  col = col * (1.0 - F * 0.35) + env * rough * (0.075 * uReflect + F * 1.1);
  // faint diagonal sheen that glides slowly across the pane
  float sheen = smoothstep(0.0, 1.0, 1.0 - abs(dot(p / uRes.y, normalize(vec2(0.62, 0.78))) - 0.9 * sin(uTime * 0.11 + 0.8)) * 3.2);
  col += vec3(0.9, 0.92, 0.96) * sheen * 0.018 * uReflect;
  // microscopic dust on the surface
  col += vec3(0.8) * smoothstep(0.985, 1.0, hash21(floor(p * 0.5))) * 0.04 * uReflect * (1.0 - on);

  // Primary stress rays are more reflective than lateral hairlines.
  // The derivatives recover the actual edge direction in each triangle.
  if (on > 0.5) {
    float edge = vEdge.x * vEdge.y;
    vec2 normal2 = normalize(vec2(dFdx(edge),dFdy(edge))+1e-6);
    float radial = pow(1.0 - min(1.0,abs(dot(normal2,dirI))),8.);
    float fleck = vnoise(p*.053) * .68 + .32 * vnoise(p*.28);
    float core = 1. - smoothstep(.025,.36 + .63*radial + fleck*.32,edge);
    float halo = exp(-edge / 1.75);
    float angle = atan(toI.y, toI.x);
    float front = uFront * (.93 + .14 * vnoise(vec2(angle*3.1,3.1)) + .07*radial);
    float reach = 1. - smoothstep(front - 6.,front,d);
    float tip = exp(-max(front-d,0.)/42.);
    float brightness = (.14 + .48*radial + .45*fleck + .46*tip) * (.58+.65*vRand);
    float boundary = smoothstep(0.,2.,min(uRes.x*.5-abs(p.x),uRes.y*.5-abs(p.y)));
    float crack = reach * boundary * (1.-.55*vSep);
    col *= 1. - crack * .64 * (1.-smoothstep(.15,1.35,edge));
    col += vec3(.87,.89,.92) * (brightness*core+.072*halo) * crack;
    col += vec3(.97,.94,.92) * exp(-d / 14.) * (core+.15) * reach;
  }

  // tiny, restrained highlight at the exact point of impact
  col += vec3(1.0, 0.96, 0.92) * exp(-d * d / (2.0 * 5.0 * 5.0)) * exp(-uTau * 20.0) * 1.3 * on;

  // film grain
  col += (hash21(gl_FragCoord.xy + fract(uTime) * 91.7) - 0.5) * 0.028;
  col *= uIntro;

  if (uFade < 1.0 && hash21(gl_FragCoord.xy) > uFade) discard;
  gl_FragColor = vec4(col, 1.0);
}
`,kv=`
${kl}
void main(){
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vWorld);
  float cosT = abs(dot(N, V));
  float F = fresnel(cosT);
  vec3 R = reflect(-V, N);
  vec2 cuv = coverUV(vUv) + uParallax;
  vec3 print = texture2D(uTex, clamp(cuv, 0.001, 0.999), 3.5).rgb;
  vec3 col = print * 0.2 + vec3(0.018, 0.016, 0.018);
  col += studio(R) * (0.12 + F * 1.25);
  col += vec3(0.95) * pow(1.0 - cosT, 4.0) * 0.14;
  float a = clamp(0.36 + F * 0.55 + (1.0 - cosT) * 0.12, 0.0, 0.92);
  if (uFade < 1.0 && hash21(gl_FragCoord.xy) > uFade) discard;
  gl_FragColor = vec4(col, a);
}
`,Vv=`
${kl}
void main(){
  vec3 N = normalize(gl_FrontFacing ? vN : -vN);
  vec3 V = normalize(cameraPosition - vWorld);
  float cosT = abs(dot(N, V));
  float F = fresnel(cosT);
  vec3 R = reflect(-V, N);
  float disp = 0.009;
  vec3 e = vec3(studio(normalize(R + vec3(disp, 0.0, 0.0))).r, studio(R).g, studio(normalize(R - vec3(disp, 0.0, 0.0))).b);
  // edges of float glass glow with light piped through the pane
  float pipe = 0.16 + 0.55 * pow(1.0 - cosT, 1.6);
  vec3 col = vec3(0.60, 0.63, 0.66) * pipe * (0.45 + 0.55 * hash11(vRand * 91.0 + 3.0));
  col += mix(e, studio(R), .52) * (0.66 + F * 2.4);
  col += vec3(0.28, 0.04, 0.09) * pipe * 0.55;                        // burgundy absorption in the body
  float a = clamp(0.42 + F * 0.5 + pipe * 0.55, 0.0, 0.97);
  if (uFade < 1.0 && hash21(gl_FragCoord.xy) > uFade) discard;
  gl_FragColor = vec4(col, a);
}
`,Hv=`
attribute vec4 aVel;   // velocity.xyz, drag
attribute vec4 aLife;  // delay, life, size, random
uniform float uSim;
uniform float uPixelRatio;
uniform float uCamZ;
uniform float uGravity;
varying float vAlpha;
varying float vSpark;
void main(){
  float t = max(uSim - aLife.x, 0.0);
  float k = aVel.w;
  float dragF = (1.0 - exp(-k * t)) / k;
  vec3 p = position + aVel.xyz * dragF;
  p.y -= uGravity * 0.18 * (t - dragF) / k;
  p.x += sin(t * 2.3 + aLife.w * 40.0) * 6.0 * dragF;   // slow drifting turbulence
  float life = clamp(t / aLife.y, 0.0, 1.0);
  vAlpha = (t > 0.0 ? 1.0 : 0.0) * smoothstep(0.0, 0.05, life) * (1.0 - smoothstep(0.55, 1.0, life));
  vSpark = step(0.93, aLife.w);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aLife.z * uPixelRatio * (uCamZ / max(-mv.z, 1.0)) * (0.6 + 0.4 * (1.0 - life));
}
`,Gv=`
precision highp float;
varying float vAlpha;
varying float vSpark;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  float a = 1.-smoothstep(0.,1.,d);
  a *= a;
  vec3 col = mix(vec3(0.78, 0.80, 0.84), vec3(1.0), vSpark);
  gl_FragColor = vec4(col, a * vAlpha * mix(0.42, 0.85, vSpark));
}
`;function Wv(){return{uTex:{value:null},uRes:{value:new Pt(1,1)},uCoverScale:{value:new Pt(1,1)},uCoverOffset:{value:new Pt(0,0)},uMouse:{value:new Pt(0,0)},uParallax:{value:new Pt(0,0)},uImpact:{value:new Pt(0,0)},uTime:{value:0},uSim:{value:0},uTau:{value:-1},uFront:{value:0},uCamZ:{value:1e3},uFade:{value:1},uIntro:{value:0},uReflect:{value:1}}}function Xv(r){const t=new He({uniforms:r,vertexShader:ma,fragmentShader:zv,side:Nn,transparent:!1,depthWrite:!0,depthTest:!0}),e=new He({uniforms:r,vertexShader:ma,fragmentShader:kv,side:Nn,transparent:!0,depthWrite:!1,depthTest:!0}),n=new He({uniforms:r,vertexShader:ma,fragmentShader:Vv,side:Mn,transparent:!0,depthWrite:!1,depthTest:!0});return[t,e,n]}const hn=class hn{constructor(){L(this,"tau",-1);L(this,"sim",0);L(this,"maxDist",1);L(this,"shakeScale",1);L(this,"slowmo",!0);L(this,"running",!1)}get active(){return this.running}trigger(t){this.tau=0,this.sim=0,this.maxDist=t,this.running=!0}rate(t){return this.slowmo?1-.46*go(.28,.72,t)+.46*go(1.08,1.85,t):1}update(t){if(!this.running)return;const e=Math.min(hn.END,this.tau+t);for(;this.tau<e;){const n=Math.min(.008333333333333333,e-this.tau);this.sim+=n*this.rate(this.tau+n*.5),this.tau+=n}this.tau>=hn.END&&(this.running=!1)}seek(t){this.tau=0,this.sim=0;const e=1/240;for(;this.tau<t;)this.tau+=e,this.sim+=e*this.rate(this.tau);this.running=!0}get phase(){if(this.tau<0)return"idle";if(!this.running&&this.tau>=hn.END)return"done";const t=this.tau;return t<.08?"impact":t<.25?"crack":t<.6?"separation":t<1.6?"explosion":"reveal"}get crackFront(){if(this.tau<0)return 0;const t=ce((this.tau-hn.CRACK_START)/(hn.CRACK_END-hn.CRACK_START),0,1);return 6+(1-Math.pow(1-t,2.2))*this.maxDist*1.14}shake(t){if(this.tau<0||this.tau>.4||this.shakeScale===0)return[0,0,0];const e=this.tau,n=Math.exp(-e*26)*(e<0?0:1)*this.shakeScale,i=(Math.sin(e*163)+.5*Math.sin(e*271+1.3))*4.2*t*n,s=(Math.sin(e*149+.7)+.5*Math.sin(e*233))*3.4*t*n,o=Math.sin(e*121+2.1)*.0014*n;return[i,s,o]}get revealProgress(){return ce((this.tau-.6)/(hn.END-.6-.15),0,1)}};L(hn,"END",2.32),L(hn,"CRACK_START",.045),L(hn,"CRACK_END",.25);let yo=hn;class qv{constructor(t,e,n){L(this,"points");L(this,"geometry");L(this,"material");const{count:i,impact:s,maxDist:o,k:a,shards:l}=t,c=ys(t.seed^2654435769),h=new Float32Array(i*3),u=new Float32Array(i*4),f=new Float32Array(i*4),d=l.map(p=>Math.exp(-p.distN*2.4)*Math.sqrt(p.area)+.5),g=[];let m=0;for(const p of d)g.push(m+=p);const _=()=>{const p=c()*m;let x=0,S=g.length-1;for(;x<S;){const M=x+S>>1;g[M]<p?x=M+1:S=M}return l[x]};for(let p=0;p<i;p++){const x=_(),S=Math.floor(c()*x.points.length),M=x.points[S],C=x.points[(S+1)%x.points.length],b=c(),E=M[0]+(C[0]-M[0])*b,R=M[1]+(C[1]-M[1])*b;h.set([E,R,Bt(c,-3,1)],p*3);let v=E-s[0],y=R-s[1];const A=Math.hypot(v,y)||1;v/=A,y/=A;const D=ce(A/o,0,1),I=a*(30+420*Math.exp(-D*2.4))*Bt(c,.15,1.2),z=Bt(c,-.6,.6);u.set([(v-y*z)*I,(y+v*z)*I+Bt(c,-10,90)*a,Bt(c,-60,380)*a*Math.exp(-D*2),Bt(c,.9,3)],p*4);const H=.24+D*.28+c()*.12;f.set([H,Bt(c,1.1,2.6),Bt(c,1.4,4.2)*(c()<.08?2.2:1),c()],p*4)}this.geometry=new sn,this.geometry.setAttribute("position",new fe(h,3)),this.geometry.setAttribute("aVel",new fe(u,4)),this.geometry.setAttribute("aLife",new fe(f,4)),this.geometry.boundingSphere=new zr(new W,1e6),this.material=new He({uniforms:{uSim:e.uSim,uCamZ:e.uCamZ,uPixelRatio:{value:n},uGravity:{value:2400*a}},vertexShader:Hv,fragmentShader:Gv,transparent:!0,depthWrite:!1,blending:Hi}),this.points=new cv(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}dispose(){this.geometry.dispose(),this.material.dispose()}}const Yv={velocity:[0,0,0],delay:1e9,axis:[0,1,0],angVel:0,gravity:0,drag:1,angDrag:1,rand:0,mass:1};function $v(r,t=.55){const e=r()*2-1,n=r()*Math.PI*2,i=Math.sqrt(1-e*e),s=i*Math.cos(n),o=i*Math.sin(n),a=e*t,l=Math.hypot(s,o,a)||1;return[s/l,o/l,a/l]}function Eh(r,t,e,n="shard"){const{k:i}=t,s=t.energy??1,o=r.distN,a=ce(r.area/t.medianArea,.04,14),l=Math.pow(a,.5);let c=r.centroid[0]-t.impact[0],h=r.centroid[1]-t.impact[1];const u=Math.hypot(c,h);if(u<1.5){const R=e()*Math.PI*2;c=Math.cos(R),h=Math.sin(R)}else c/=u,h/=u;const f=Bt(e,-.28,.28),d=c*Math.cos(f)-h*Math.sin(f),g=c*Math.sin(f)+h*Math.cos(f),m=Math.exp(-o*2.7),_=1/Math.pow(ce(a,.12,6),.3);let p=i*s*(90+780*m)*Bt(e,.55,1.3)*_;e()<.16&&(p*=.2);let x=i*s*(60+1250*Math.exp(-o*3.2))*Bt(e,-.18,1)*_;e()<.12&&(x=-Math.abs(x)*.6);const S=i*s*Bt(e,-40,260)*Math.exp(-o*2.2),M=(1.8+6.4*Math.pow(e(),2.2))/Math.max(.58,Math.pow(l,.72)),C=1+1.4*m,b=e()<.5?-1:1,E=n==="chip";return{velocity:[d*p*(E?1.6:1),g*p*(E?1.6:1)+S,x*(E?1.4:1)],delay:E?.3+o*.2+e()*.35:.23+o*.15+e()*.05,axis:$v(e),angVel:b*M*C*(E?2.4:1)*s,gravity:i*Bt(e,2900,3900)*(.9+.1*Math.min(l,2)),drag:ce((.22+.55/l)*Bt(e,.75,1.25),.16,1.5),angDrag:Bt(e,.18,.55),rand:e(),mass:a}}const _a=36;class Kv{constructor(t){L(this,"controller",new yo);L(this,"uniforms",Wv());L(this,"renderer");L(this,"scene",new Iu);L(this,"camera");L(this,"mesh");L(this,"materials",Xv(this.uniforms));L(this,"texture");L(this,"dust",null);L(this,"w",1);L(this,"h",1);L(this,"camZ",1e3);L(this,"dpr",1);L(this,"raf",0);L(this,"last",0);L(this,"startedAt",0);L(this,"disposed",!1);L(this,"state","idle");L(this,"mouseTarget",new Pt);L(this,"mouse",new Pt);L(this,"frameAvg",16);L(this,"software",!1);L(this,"impactTime",0);L(this,"slowFrames",0);L(this,"introFade",.3);L(this,"imgAspect");L(this,"lastShards",[]);L(this,"resize",()=>{if(this.disposed)return;const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);this.w=t,this.h=e,this.renderer.setSize(t,e,!1);const n=this.renderer.domElement;n.style.width="100%",n.style.height="100%",this.camZ=e/2/Math.tan(Kd.degToRad(_a/2)),this.camera.fov=_a,this.camera.aspect=t/e,this.camera.near=this.camZ*.04,this.camera.far=this.camZ*6,this.camera.position.set(0,0,this.camZ),this.camera.lookAt(0,0,0),this.camera.updateProjectionMatrix();const i=this.uniforms;i.uRes.value.set(t,e),i.uCamZ.value=this.camZ;const s=t/e,o=s>this.imgAspect?new Pt(1,this.imgAspect/s):new Pt(s/this.imgAspect,1);o.multiplyScalar(.965),i.uCoverScale.value.copy(o);const[a,l]=this.opts.focus,c=(1-o.x)/2,h=(1-o.y)/2;i.uCoverOffset.value.set(ce(a-.5,-c,c),ce(1-l-.5,-h,h)),this.state==="idle"&&this.buildIntactGeometry()});L(this,"frozenTau",null);L(this,"tick",t=>{var s,o;if(this.disposed||(this.raf=requestAnimationFrame(this.tick),this.state==="idle"&&this.introFade===1&&t-this.last<(this.software?80:24)))return;const e=Math.max(0,Math.min((t-this.last)/1e3,.12));this.last=t;const n=this.uniforms;n.uTime.value=(t-this.startedAt)/1e3,this.introFade=Math.min(1,this.introFade+e/.74),n.uIntro.value=1-Math.pow(1-this.introFade,3);const i=this.opts.reducedMotion?0:1;if(this.state==="idle"&&(this.mouse.lerp(this.mouseTarget,1-Math.pow(.0015,e)),n.uMouse.value.copy(this.mouse).multiplyScalar(i),n.uParallax.value.set(-this.mouse.x*.0085*i,-this.mouse.y*.0085*i)),this.state==="breaking"){const a=this.controller;if(this.frozenTau===null){const u=Math.max(0,(t-this.impactTime)/1e3);a.update(Math.max(0,u-a.tau))}else a.seek(this.frozenTau);n.uTau.value=a.tau,n.uSim.value=a.sim,n.uFront.value=a.crackFront,n.uMouse.value.lerp(this.mouseTarget,.04);const[l,c,h]=a.shake(this.k);if(this.camera.position.set(l,c,this.camZ),this.camera.rotation.set(0,0,h),this.camera.updateMatrixWorld(),n.uFade.value=1-ce((a.tau-(yo.END-.3))/.3,0,1),(o=(s=this.opts).onFrame)==null||o.call(s,a),this.adaptQuality(e),!a.active){this.state="done",this.opts.onComplete();return}}this.renderer.render(this.scene,this.camera)});this.opts=t;const{canvas:e,image:n,tier:i}=t;this.renderer=new Du({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=Ki,this.software=jh(this.renderer.getContext()),this.dpr=Math.min(window.devicePixelRatio||1,this.software?1:i.maxDpr),this.renderer.setPixelRatio(this.dpr),this.camera=new fn(_a,1,1,1e4),this.texture=new be(n),this.texture.colorSpace=Ln,this.texture.generateMipmaps=!0,this.texture.minFilter=di,this.texture.magFilter=En,this.texture.anisotropy=Math.min(this.software?1:4,this.renderer.capabilities.getMaxAnisotropy()),this.texture.needsUpdate=!0,this.uniforms.uTex.value=this.texture,this.imgAspect=n.width/n.height,this.controller.shakeScale=i.shake&&!t.reducedMotion?1:0,this.uniforms.uReflect.value=t.reducedMotion?.7:1,this.mesh=new dn(new sn,this.materials),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.resize(),this.startedAt=performance.now(),this.last=this.startedAt,this.raf=requestAnimationFrame(this.tick)}get k(){return ce(Math.hypot(this.w,this.h)/2200,.35,1.5)}buildIntactGeometry(){const t=this.w,e=this.h,n={points:[[-t/2,-e/2],[t/2,-e/2],[t/2,e/2],[-t/2,e/2]],centroid:[0,0],area:t*e,dist:0,distN:0,radius:Math.hypot(t,e)/2},i=Sh([{shard:n,physics:Yv}],{width:t,height:e,thickness:6,thicknessJitter:0,rng:()=>.5});this.mesh.geometry.dispose(),this.mesh.geometry=i}setPointer(t,e){this.mouseTarget.set(t/this.w*2-1,-(e/this.h*2-1))}get isIdle(){return this.state==="idle"}shatter(t,e){if(this.state!=="idle"||this.disposed)return!1;this.state="breaking",this.introFade=1;const n=this.w,i=this.h,s=[ce(t,0,n)-n/2,i/2-ce(e,0,i)],o=(Math.floor(performance.now()*1e3)^(Math.floor(t*73856093)^Math.floor(e*19349663)))>>>0;performance.now();const a=this.software?Math.min(this.opts.tier.fragments,165):this.opts.tier.fragments,l=Uu({width:n,height:i,impact:s,targetCount:a,seed:o});this.lastShards=l.shards;const c=ys(o^2779096485),h={impact:s,k:this.k,medianArea:l.medianArea,energy:this.opts.tier.energy},u=[];for(const d of l.shards)u.push({shard:d,physics:Eh(d,h,c)});if(this.opts.tier.name!=="low")for(const d of l.chips)u.push({shard:d,physics:Eh(d,h,c,"chip"),chip:!0});const f=Sh(u,{width:n,height:i,thickness:ce(6.5*this.k,2,8),thicknessJitter:.45,rng:c});return this.mesh.geometry.dispose(),this.mesh.geometry=f,this.dust=new qv({count:this.opts.tier.dust,impact:s,maxDist:l.maxDist,k:this.k,seed:o,shards:l.shards},this.uniforms,this.dpr),this.scene.add(this.dust.points),this.uniforms.uImpact.value.set(s[0],s[1]),this.controller.slowmo=!this.opts.reducedMotion,this.controller.trigger(l.maxDist),this.impactTime=performance.now(),this.uniforms.uTau.value=0,this.uniforms.uSim.value=0,!0}get shardCount(){return this.lastShards.length}debugFreeze(t){t===null&&(this.impactTime=performance.now()-this.controller.tau*1e3),this.frozenTau=t}adaptQuality(t){var e,n;if(this.software){this.controller.tau>.22&&this.dpr>.8&&(this.dpr=Math.min(.8,Math.max(.45,Math.sqrt(295e3/(this.w*this.h)))),this.renderer.setPixelRatio(this.dpr),(e=this.dust)==null||e.setPixelRatio(this.dpr));return}this.frameAvg=this.frameAvg*.9+t*1e3*.1,this.frameAvg>27&&this.dpr>1?++this.slowFrames>6&&(this.dpr=Math.max(1,this.dpr-.25),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.w,this.h,!1),(n=this.dust)==null||n.setPixelRatio(this.dpr),this.slowFrames=0,this.frameAvg=16):this.slowFrames=0}dispose(){this.disposed||(this.disposed=!0,cancelAnimationFrame(this.raf),this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.materials.forEach(t=>t.dispose()),this.dust&&(this.scene.remove(this.dust.points),this.dust.dispose()),this.texture.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.lastShards=[],this.renderer.domElement.remove())}}const ga=new Map;function no(r){let t=ga.get(r);return t||(t=new Promise((e,n)=>{const i=new Image;i.decoding="async",i.onload=()=>e(i),i.onerror=()=>{ga.delete(r),n(new Error(`Failed to load ${r}`))},i.src=r}),ga.set(r,t)),t}class Fu{constructor(t,e){L(this,"root");L(this,"canvasEl");L(this,"light");L(this,"glass",null);L(this,"state","loading");L(this,"onResize",()=>{var t;return(t=this.glass)==null?void 0:t.resize()});L(this,"mobile",pc());L(this,"onGlobalKey",t=>{(t.key==="Enter"||t.key===" ")&&t.target===document.body&&(t.preventDefault(),this.breakAt(window.innerWidth/2,window.innerHeight*.45))});L(this,"onPointerMove",t=>{var e;(e=this.glass)==null||e.setPointer(t.clientX,t.clientY),!(this.state==="breaking"||this.state==="done"||t.pointerType==="touch")&&(this.light??(this.light=new Wf(this.root)),this.light.move(t))});L(this,"onPointerDown",t=>{t.pointerType==="mouse"&&t.button!==0||(t.preventDefault(),this.breakAt(t.clientX,t.clientY))});L(this,"onKey",t=>{t.target===this.root&&(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.breakAt(window.innerWidth/2,window.innerHeight*.45))});this.deps=t,this.hooks=e}static preload(){const t=pc()?Te.intro.mobile:Te.intro.desktop;return no(t).catch(()=>no(Te.intro.desktop))}async start(){const t=xs();this.root=document.createElement("div"),this.root.className="intro",this.root.setAttribute("role","group"),this.root.setAttribute("tabindex","0"),this.root.setAttribute("aria-label",t?"Tap to break the glass and enter the site":"Click to break the glass and enter the site"),this.root.innerHTML=`
      <canvas class="intro__canvas" aria-hidden="true"></canvas>
      <div class="intro__ui" aria-hidden="true">
        <div class="intro__brand"><span>FRACTURE</span><sup>®</sup></div>
        <div class="intro__cta">
          <span class="intro__cta-label">${t?"TAP TO BREAK":"CLICK TO BREAK"}</span>
          <span class="intro__line"><i></i></span>
        </div>
      </div>
      <button class="intro__skip" type="button" data-cursor="link"><span>Skip intro</span></button>
    `,document.body.appendChild(this.root),document.documentElement.classList.add("is-intro"),this.canvasEl=this.root.querySelector(".intro__canvas"),this.deps.cursor.force("break"),this.root.setAttribute("aria-keyshortcuts","Enter Space"),this.root.addEventListener("pointermove",this.onPointerMove,{passive:!0}),this.root.addEventListener("pointerdown",this.onPointerDown),this.root.addEventListener("keydown",this.onKey),this.root.querySelector(".intro__skip").addEventListener("pointerdown",i=>i.stopPropagation()),this.root.querySelector(".intro__skip").addEventListener("click",i=>{i.stopPropagation(),this.skip()}),window.addEventListener("resize",this.onResize),window.addEventListener("orientationchange",this.onResize);let e,n=this.mobile?Te.intro.focusMobile:Te.intro.focusDesktop;try{e=await no(this.mobile?Te.intro.mobile:Te.intro.desktop)}catch{e=await no(Te.intro.desktop),n=Te.intro.focusDesktop}if("fonts"in document&&await Promise.race([document.fonts.ready,new Promise(i=>setTimeout(i,1200))]),Zh()&&!In())try{this.glass=new Kv({canvas:this.canvasEl,image:e,focus:n,tier:Kh(),reducedMotion:In(),onComplete:()=>this.finish()})}catch(i){console.warn("[intro] WebGL init failed – using fallback",i),this.useFallback(e)}else this.useFallback(e);this.state="ready",window.addEventListener("keydown",this.onGlobalKey),requestAnimationFrame(()=>{var i;this.root.classList.add("is-ready"),(i=document.getElementById("boot"))==null||i.remove()})}breakAt(t,e){if(this.state!=="ready")return;if(this.state="breaking",this.root.classList.add("is-breaking"),!this.glass||In()){this.deps.audio.unlock().then(()=>this.deps.audio.enabled&&this.deps.audio.playShatter()),this.softExit(!1);return}this.glass.shatter(t,e)&&(this.root.classList.add("is-broken"),this.hooks.onBreak({instant:!1}),this.deps.audio.unlock().then(()=>{this.deps.audio.enabled&&this.deps.audio.playShatter()}))}skip(){this.state==="ready"&&(this.state="breaking",this.root.classList.add("is-breaking"),this.softExit(!0))}softExit(t){this.root.classList.add("is-soft-exit","is-broken"),this.hooks.onBreak({instant:!0}),window.setTimeout(()=>this.finish(),t?650:1100)}useFallback(t){this.canvasEl.remove();const e=document.createElement("div");e.className="intro__fallback",e.style.backgroundPosition=this.mobile?"50% 42%":"70% 42%",e.style.backgroundImage=`url("${t.src}")`,this.root.prepend(e)}finish(){this.state!=="done"&&(this.state="done",this.destroy(),this.hooks.onComplete())}destroy(){var t,e,n;window.removeEventListener("keydown",this.onGlobalKey),window.removeEventListener("resize",this.onResize),window.removeEventListener("orientationchange",this.onResize),(t=this.light)==null||t.destroy(),(e=this.glass)==null||e.dispose(),this.glass=null,(n=this.root)==null||n.remove(),document.documentElement.classList.remove("is-intro"),this.deps.cursor.force(null)}}const fi=[{name:"Original",description:"Black rose and smoked amber in deep burgundy glass.",prices:[165,245]},{name:"Blanc",description:"White iris, pale woods and bergamot in frosted crystal.",prices:[155,230]},{name:"Noir",description:"Dark musk, saffron and resin in black smoked glass.",prices:[180,265]}],Zv=new Intl.NumberFormat("en-IE",{style:"currency",currency:"EUR",maximumFractionDigits:0}),io=r=>Zv.format(r),An=r=>document.getElementById(r),Ou="fracture:bag:v1",va=r=>fi[r.index].prices[r.size===50?0:1];function jv(){try{return JSON.parse(localStorage.getItem(Ou)||"[]").filter(t=>Number.isInteger(t.index)&&fi[t.index]&&[50,100].includes(t.size)&&Number.isInteger(t.quantity)&&t.quantity>0&&t.quantity<=99)}catch{return[]}}class Jv{constructor(t,e,n){L(this,"bag",jv());L(this,"selection",{index:0,size:100,quantity:1});L(this,"mode","shop");L(this,"content",An("bag-content"));L(this,"area",An("collection"));this.showroom=t,this.area.querySelectorAll("[data-variant]").forEach(o=>o.onclick=()=>this.select(Number(o.dataset.variant))),this.area.querySelectorAll("[data-slide]").forEach(o=>o.onclick=()=>this.select(this.selection.index+Number(o.dataset.slide))),this.area.querySelectorAll("[data-size]").forEach(o=>o.onclick=()=>{this.selection.size=Number(o.dataset.size),this.update()}),this.area.querySelectorAll("[data-qty]").forEach(o=>o.onclick=()=>{this.selection.quantity=ce(this.selection.quantity+Number(o.dataset.qty),1,99),this.update()});const i=this.area.querySelector(".edition-copy");let s=0;i.onpointerdown=o=>{o.isPrimary&&(i.setPointerCapture(o.pointerId),s=o.clientX)},i.onpointerup=o=>{i.hasPointerCapture(o.pointerId)&&Math.abs(o.clientX-s)>36&&this.select(this.selection.index+(o.clientX<s?1:-1))},An("add").onclick=()=>{const{index:o,size:a,quantity:l}=this.selection,c=this.bag.find(h=>h.index===o&&h.size===a);c?c.quantity=Math.min(99,c.quantity+l):this.bag.push({...this.selection}),this.mode="shop",this.selection.quantity=1,this.update(),this.commit(),e()},this.content.onclick=o=>{const a=o.target.closest("button");if(!a)return;const l=Number(a.dataset.row),c=a.dataset.action;if(c==="browse"){n();return}if(c==="checkout"&&(this.mode="confirm"),c==="edit"&&(this.mode="shop"),c==="order"&&(this.bag=[],this.mode="complete"),c==="remove"&&this.bag.splice(l,1),c==="plus"||c==="minus"){const u=this.bag[l];u.quantity=ce(u.quantity+(c==="plus"?1:-1),1,99)}this.commit();const h=this.content.querySelector('[data-row="'+l+'"][data-action="'+c+'"]:not(:disabled)')||this.content.querySelector(".buy,button:not(:disabled)");h==null||h.focus({preventScroll:!0})},this.update(),this.render()}show(){this.mode="shop",this.render()}select(t){const e=(t+fi.length)%fi.length;if(e===this.selection.index)return;const n=(e-this.selection.index+fi.length)%fi.length===1?1:-1;this.selection.index=e,this.update(),In()||this.area.querySelector(".edition-copy").animate([{opacity:0,transform:"translateX("+n*48+"px)"},{opacity:1,transform:"none"}],{duration:760,easing:"cubic-bezier(.16,.76,.19,1)"})}update(){const{index:t,size:e,quantity:n}=this.selection,i=fi[t];this.area.dataset.edition=String(t),An("edition-index").textContent="FRACTURE  /  N° 0"+(t+1),An("edition-title").textContent=i.name,An("edition-desc").textContent=i.description,An("slide-count").textContent="0"+(t+1)+"  /  03",An("quantity").textContent=String(n),An("price").textContent=io(va(this.selection)*n),this.area.querySelectorAll("[data-size]").forEach(s=>s.setAttribute("aria-pressed",String(Number(s.dataset.size)===e))),this.area.querySelectorAll("[data-variant]").forEach(s=>s.setAttribute("aria-pressed",String(Number(s.dataset.variant)===t))),this.area.querySelectorAll("[data-qty]").forEach(s=>s.disabled=Number(s.dataset.qty)<0?n===1:n===99),this.showroom.edition(t,e)}commit(){try{localStorage.setItem(Ou,JSON.stringify(this.bag))}catch{}this.render()}render(){const t=this.bag.reduce((i,s)=>i+s.quantity,0),e=this.bag.reduce((i,s)=>i+va(s)*s.quantity,0);if(document.querySelectorAll("[data-bag-count]").forEach(i=>i.textContent=String(t)),An("bag-status").textContent=t+" items, "+io(e),!t){this.content.innerHTML=`<div class="drawer__empty"><p>${this.mode==="complete"?"Demo order confirmed.":"Your bag is empty."}</p>
        ${this.mode==="complete"?"<small>No payment was taken.</small>":""}</div>
        <button class="buy mono" data-action="browse">Explore the collection <span>↗</span></button>`;return}const n=this.mode==="confirm";this.content.innerHTML=`<div class="bag-lines">${this.bag.map((i,s)=>{const o=fi[i.index].name;return`<article class="bag-item">
        <img src="${(i.size===50?Te.smallBottles:Te.bottles)[i.index]}" alt="">
        <div><h3>${o}</h3><span class="mono mono--dim">${i.size} ML</span>
        ${n?`<p>Qty. ${i.quantity}</p>`:`<div class="qty">
          <button data-row="${s}" data-action="minus" aria-label="Decrease ${o} quantity" ${i.quantity<=1?"disabled":""}>−</button>
          <span>${i.quantity}</span>
          <button data-row="${s}" data-action="plus" aria-label="Increase ${o} quantity" ${i.quantity>=99?"disabled":""}>+</button>
        </div>`}</div>
        <div><span>${io(va(i)*i.quantity)}</span>
        ${n?"":`<button data-row="${s}" data-action="remove">Remove</button>`}</div>
      </article>`}).join("")}</div>
    <div class="price-line"><span class="mono">${n?"Total":"Subtotal"}</span><span>${io(e)}</span></div>
    <p class="bag-notice">${n?"Review your selection. This is a simulation and no payment will be taken.":"Demo store. No real payment or shipping."}</p>
    <button class="buy mono" data-action="${n?"order":"checkout"}">${n?"Confirm demo order":"Checkout"} <span>↗</span></button>
    <button class="bag-back" data-action="${n?"edit":"browse"}">${n?"Edit bag":"Continue exploring"}</button>`}}function Qv(r){const t=document.getElementById("notes"),e=t.querySelector(".notes__pin"),n=t.querySelector(".notes__track"),i=Array.from(t.querySelectorAll(".notes__layer")),s=Array.from(t.querySelectorAll("[data-tab]")),o=In();Te.notes.forEach((E,R)=>{const v=new Image;v.alt="",v.loading="lazy",v.decoding="async",v.src=E,v.draggable=!1,i[R].querySelector(".notes__image").append(v)});let a=-1;const l=E=>{a!==E&&(a=E,n.style.setProperty("--note",String(E)),i.forEach((R,v)=>{R.classList.toggle("is-active",E===v),R.setAttribute("aria-pressed",String(E===v)),s[v].setAttribute("aria-pressed",String(E===v))}))},c=()=>Math.max(1,t.offsetHeight-e.offsetHeight),h=E=>{if(o){l(E);return}const R=scrollY+t.getBoundingClientRect().top;r(R+c()*[.08,.5,.92][E])};s.forEach((E,R)=>{E.onclick=()=>h(R),i[R].onclick=()=>h(R),i[R].addEventListener("focus",()=>{matchMedia("(max-width:700px)").matches&&i[R].matches(":focus-visible")&&h(R)})});let u=0,f=0;n.addEventListener("touchstart",E=>{u=E.touches[0].clientX,f=E.touches[0].clientY},{passive:!0}),n.addEventListener("touchend",E=>{const R=E.changedTouches[0].clientX-u;Math.abs(R)>44&&Math.abs(R)>Math.abs(E.changedTouches[0].clientY-f)&&h(ce(a+(R<0?1:-1),0,2))},{passive:!0});const d=document.querySelector(".reassembly"),g=d.getContext("2d");let m=[];function _(E,R){const v=ys(773);return Uu({width:E,height:R,impact:[E*.22,R*.03],targetCount:E>800?108:68,seed:783}).shards.map(y=>{const A=new Path2D;for(const[D,I]of y.points)A.lineTo(D-y.centroid[0],I-y.centroid[1]);return A.closePath(),{x:y.centroid[0],y:y.centroid[1],path:A,angle:(v()-.5)*5,fall:R*(v()-.45),drift:E*(v()-.5),light:v()}})}let p=-1,x=1;const S=()=>{const E=d.offsetWidth,R=d.offsetHeight;x=Math.min(1.5,devicePixelRatio),d.width=E*x,d.height=R*x,m=_(E,R),p=-1},M=E=>{if(Math.abs(p-E)<1e-4)return;p=E;const R=d.width/x,v=d.height/x;g.setTransform(x,0,0,x,0,0),g.clearRect(0,0,R,v),g.translate(R/2,v/2);const y=1-go(.03,1,E);for(const A of m){g.save(),g.translate(A.x+y*A.drift,A.y+y*A.fall),g.rotate(y*A.angle),g.scale(Math.cos(y*A.angle),1);const D=g.createLinearGradient(-90,-30,105,63);D.addColorStop(0,"rgba(215,217,224,.01)"),D.addColorStop(.64,"rgba(187,188,198,"+(.03+y*A.light*.16)+")"),D.addColorStop(1,"rgba(60,12,23,.09)"),g.fillStyle=D,g.fill(A.path),g.lineWidth=.68,g.strokeStyle="rgba(235,231,225,"+(.09+A.light*(.08+y*.38))+")",g.stroke(A.path),g.restore()}},C=()=>{const E=t.getBoundingClientRect();if(E.top<innerHeight&&E.bottom>0&&!o){const v=ce(-E.top/c(),0,1);l(Math.min(2,Math.floor(v*3))),e.style.setProperty("--progress",String(v))}const R=d.getBoundingClientRect();R.top<innerHeight&&M(o?1:ce((innerHeight-R.top)/R.height,0,1))};l(0),S(),C(),window.addEventListener("scroll",C,{passive:!0}),window.addEventListener("resize",()=>{S(),C()});const b=document.querySelector(".newsletter");b.onsubmit=E=>{E.preventDefault(),b.reset(),b.querySelector("p").textContent="Demo subscription confirmed. No email was sent."}}const Th=`
attribute float surface;
attribute vec3 bary;
varying vec3 world, n, edges;
varying float side;
varying vec2 tex;
void main(){
  tex=uv;side=surface;edges=bary;
  n=mat3(modelMatrix)*normal;
  vec4 p=modelMatrix*vec4(position,1.);
  world=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
}
`,Bu=`
varying vec3 world,n,edges;
varying vec2 tex;
varying float side;
uniform float time,lightShift;
const vec3 pearl=vec3(1.,.876,.851);
float strip(float d,float softness){return 1.-smoothstep(.0,softness,abs(d));}
vec3 environment(vec3 ray){
  float u=atan(ray.x,ray.z)+.18*lightShift+.035*sin(time*.45);
  float v=ray.y+.09*world.y;
  float lamp=strip(u+.85+.31*v,.24)*smoothstep(-.8,.51,v);
  lamp+=strip(u-.55+.29*v,.13)*.75;
  lamp+=strip(u+1.92,.025)*1.6;
  lamp+=strip(u-2.37,.19)*1.25;
  lamp+=strip(v-.67,.18)*.59;
  lamp+=strip(u+.05-v*.17,.32)*.055;
  return pearl*lamp+vec3(.39,.008,.035)*strip(u-1.6-v*.5,.34);
}
`,tx=`
${Bu}
uniform sampler2D frontMap,profileMap,backMap,smallMark;
uniform float variant,volume;
void main(){
  vec3 V=normalize(cameraPosition-world);
  vec3 N=normalize(n);
  if(dot(N,V)<0.)N=-N;
  float fres=pow(1.-clamp(dot(N,V),0.,1.),4.);
  vec3 R=reflect(-V,N);
  vec3 base;
  if(side<.5)base=texture2D(frontMap,tex).rgb;
  else if(side<1.5)base=texture2D(backMap,tex).rgb;
  else base=texture2D(profileMap,tex).rgb;
  vec3 w=edges/max(fwidth(edges),vec3(.00001));
  float rim=1.-smoothstep(.05,.88,min(w.x,min(w.y,w.z)));
  vec3 lamp=environment(R);
  #if METAL == 1
    vec3 col=base*(.92+.19*lamp)+lamp*(.19+.44*fres);
    col+=pearl*rim*(.045+.28*fres+.11*lamp.r);
  #else
    vec2 px=vec2(tex.x*460.,(1.-tex.y)*706.);
    bool front=side<.5;
    bool lettering=front && px.x>138. && px.x<351. && px.y>320. && px.y<393.;
    bool sizeText=front && px.x>206. && px.x<274. && px.y>519. && px.y<542.;
    if(sizeText && volume<75.){
      vec2 mark=vec2((px.x-206.)/68.,1.-(px.y-519.)/23.);
      base=mix(texture2D(frontMap,tex+vec2(0.,.04)).rgb,pearl*.79,texture2D(smallMark,mark).a);
    }
    float lum=dot(base,vec3(.28,.58,.14));
    float textMask=lettering||sizeText?smoothstep(.15,.55,lum):0.;
    if(variant>1.5)base=mix(vec3(.84,.83,.85)*lum,base,.064);
    else if(variant>.5){
      float glow=.34+.18*(N.y+.4)+.09*sin(2.4*world.x+world.y);
      vec3 frosted=vec3(.94,.918,.90)*(glow+.72*lum+.10*max(0.,N.z));
      base=mix(frosted,vec3(.096,.065,.063),textMask);
    }
    vec3 col=base+lamp*(.065+.61*fres+.08*lum);
    float polish=strip(world.x+.16*world.y-lightShift*.35+.71,.023);
    col+=pearl*(polish*.038+rim*(.008+.12*fres+.026*lamp.r));
    col+=pearl*pow(fres,2.)*.085;
  #endif
  gl_FragColor=vec4(col,1.);
}
`,ex=`
${Bu}
void main(){
  vec3 V=normalize(cameraPosition-world);
  vec3 R=reflect(-V,normalize(n));
  vec3 c=vec3(.043,.024,.027)+environment(R)*.74;
  c+=pearl*strip(world.y-.928,.005)*.3;
  gl_FragColor=vec4(c,1.);
}
`,xa=191,nx=([r,t,e],n)=>new W((r-230)/xa,(353-t)/xa,n*e/xa),ix=[[167,188,57,102,81],[296,183,58,56,79],[410,196,39,22,82],[421,206,42,18,87],[446,419,45,13,189],[372,681,56,28,282],[324,694,83,56,287],[99,690,78,132,286],[69,679,57,141,282],[25,360,38,154,192],[15,257,50,161,114],[21,251,43,157,110]],bh=[[170,226,98,105,104],[316,205,98,56,95],[393,209,98,29,91],[390,286,98,32,120],[410,353,98,39,160],[371,520,98,49,245],[327,540,98,69,235],[158,619,98,127,202],[110,513,98,138,182],[114,417,98,139,170],[72,282,98,143,131],[25,284,98,155,122]],rx=[[107,66,50,125,40],[169,28,63,112,27],[398,12,21,29,10],[309,173,57,50,66],[301,178,61,54,70],[112,178,53,122,79]];function sx(r){const t=[],e=[],n=[],i=[],s=r?rx:ix,o=r?[169,115,82,113,51]:[237,383,98,88,160],a=(h,u)=>{const f=r?10+(h[1]-12)*.36:79+(h[1]-183)*.406,d=r?14:10,g=r?56:64;return[(50+(h[0]<230?1:-1)*u*(50-d)*Math.min(1,h[2]/g))/100,1-f/300]};function l(h,u,f,d,g=d,m=d){const _=d===g&&d===m?d>0?0:1:2;[h,u,f].forEach((p,x)=>{const S=[d,g,m][x];t.push(...nx(p,S).toArray()),_===0?e.push(p[0]/460,1-p[1]/706):_===1?e.push(p[3]/170,1-p[4]/300):e.push(...a(p,S)),n.push(_),i.push(+(x===0),+(x===1),+(x===2))})}for(let h=0;h<s.length;h++){const u=(h+1)%s.length,f=s[h],d=s[u];for(const g of[1,-1])if(r)l(f,d,o,g);else{const m=bh[h],_=bh[u];l(f,d,m,g),l(m,d,_,g),l(m,_,o,g)}l(f,d,f,1,1,-1),l(d,d,f,1,-1,-1)}const c=new sn;return c.setAttribute("position",new ze(t,3)),c.setAttribute("uv",new ze(e,2)),c.setAttribute("surface",new ze(n,1)),c.setAttribute("bary",new ze(i,3)),c.computeVertexNormals(),c}function ox(){const r=document.createElement("canvas");r.width=256,r.height=80;const t=r.getContext("2d");return t.textAlign="center",t.textBaseline="middle",t.font='400 46px "Manrope Variable"',t.letterSpacing="5px",t.fillStyle="white",t.fillText("50 ML",128,40),new hv(r)}class ax{constructor(){L(this,"root",new Qr);L(this,"ready");L(this,"uniforms",{variant:{value:0},volume:{value:100},time:{value:0},lightShift:{value:0},frontMap:{value:null},profileMap:{value:null},backMap:{value:null},smallMark:{value:ox()}});const t=new pv;this.ready=Promise.all(["frontMap","profileMap","backMap"].map(async(n,i)=>{const s=await t.loadAsync(Te.crystal[i]);s.colorSpace=Ln,s.anisotropy=4,this.uniforms[n].value=s})).then(()=>{this.root.visible=!0}),this.root.visible=!1;for(const n of[!1,!0]){const i=new He({uniforms:this.uniforms,vertexShader:Th,fragmentShader:tx,side:Mn,defines:{METAL:n?1:0}});this.root.add(new dn(sx(n),i))}const e=new Ol([[0,.83],[.33,.83],[.345,.865],[.347,.895],[.372,.9],[.374,.925],[.36,.94],[.336,.946],[.336,.994],[0,.995]].map(([n,i])=>new Pt(n,i)),96);this.root.add(new dn(e,new He({vertexShader:Th,fragmentShader:ex,uniforms:this.uniforms})))}setEdition(t,e=100){this.uniforms.variant.value=t,this.uniforms.volume.value=e}light(t,e){this.uniforms.lightShift.value=t,this.uniforms.time.value=e}}const $r=Math.PI*2;class lx{constructor(){L(this,"stage",document.getElementById("hero-stage"));L(this,"scene",new Iu);L(this,"camera",new wu(-2.12,2.12,2.12,-2.12,.1,80));L(this,"bottle",new ax);L(this,"renderer");L(this,"fallback",new Image);L(this,"reduced",In());L(this,"hero",document.getElementById("hero"));L(this,"story",document.getElementById("concept"));L(this,"collection",document.getElementById("collection"));L(this,"x",0);L(this,"y",0);L(this,"yaw",0);L(this,"pitch",0);L(this,"roll",0);L(this,"spin",0);L(this,"inertia",0);L(this,"index",0);L(this,"volume",100);L(this,"changeTime",-5e3);L(this,"last",0);L(this,"paint",0);L(this,"tier",Kh());L(this,"dirty",!0);L(this,"active",!1);L(this,"software",!1);L(this,"lastLight",0);L(this,"dragging",!1);L(this,"visible",!1);L(this,"lastWidth",0);L(this,"lastHeight",0);L(this,"scrollY",-1);L(this,"shopping",!1);L(this,"frame",t=>{if(requestAnimationFrame(this.frame),document.hidden)return;(this.lastWidth!==innerWidth||this.lastHeight!==innerHeight)&&this.resize();const e=this.scrollY!==scrollY;if(!e&&!this.dirty&&(!this.active||this.reduced||!this.visible)||!e&&!this.dirty&&t-this.paint<(this.tier.name==="low"?32:15))return;this.scrollY=scrollY;const n=Math.min(.09,Math.max(0,(t-this.last)*.001));this.last=t;const i=this.reduced?0:t*.001,s=Math.sin(i*.85),o=this.collection.getBoundingClientRect().top<innerHeight;o!==this.shopping&&(this.spin=this.inertia=this.yaw=0,this.shopping=o),!this.dragging&&!this.reduced&&(this.spin+=this.inertia*n*60,this.inertia*=Math.exp(-n*5.2));let a;if(o){const x=this.reduced?0:Math.sin(Math.PI*ce((t-this.changeTime)/880,0,1));a=this.pose(this.collection,this.spin+x*.89,0,0),a.x-=x*a.size*.075}else{const x=ce(1-this.story.getBoundingClientRect().top/this.hero.offsetHeight,0,1),S=Math.round(this.spin/$r)*$r;a=this.between(this.pose(this.hero,this.spin,0,0),this.pose(this.story,S-.58,.027,.02),x)}const l=a.size;if(this.visible=a.y+l*.54>0&&a.y-l*.54<innerHeight,this.stage.hidden=!this.visible,!this.visible){this.dirty=!1;return}const c=!this.active||this.reduced||t-this.paint>450,h=c?1:1-Math.exp(-n*(this.dragging?24:7)),u=a.yaw+(this.active?this.x*(o?.045:.09):0),f=a.pitch+this.y*(o?.014:.032);this.yaw+=(u-this.yaw)*h,this.pitch+=(f-this.pitch)*h,this.roll+=(a.roll-this.roll)*h;const d=this.active&&!this.reduced?s*l*.007:0;this.stage.style.width=l+"px",this.stage.style.transform="translate3d("+(a.x-l/2)+"px,"+(a.y-l/2+d)+"px,0)";const g=o?this.index:0,m=o?this.volume:100,_=this.x*.6+s*.22,p=m===50?.82:1;if(this.renderer){const x=Math.abs(u-this.yaw)>.002||Math.abs(f-this.pitch)>.002;(!this.software||this.dirty||e||c||x||Math.abs(this.lastLight-_)>.064)&&(this.bottle.root.rotation.set(this.pitch,this.yaw,this.roll,"YXZ"),this.bottle.setEdition(g,m),this.bottle.light(_,i),this.camera.zoom=p,this.camera.updateProjectionMatrix(),this.renderer.render(this.scene,this.camera),this.lastLight=_)}else{const x=m===50?Te.smallBottles[g]:Te.bottles[g];this.fallback.src.endsWith(x)||(this.fallback.src=x),this.fallback.style.transform="scale("+p+") rotate("+this.roll+"rad)"}this.paint=t,this.dirty=!1});if(this.camera.position.z=10,this.scene.add(this.bottle.root),Zh())try{const t=new Du({alpha:!0,antialias:!0,powerPreference:"high-performance"});this.renderer=t,this.software=jh(t.getContext()),t.setClearColor(0,0),t.domElement.addEventListener("webglcontextrestored",()=>this.dirty=!0),this.stage.append(t.domElement)}catch{this.renderer=void 0}this.renderer||this.showStill(),this.bottle.ready.then(()=>{this.dirty=!0}).catch(()=>this.showStill()),this.resize(),window.addEventListener("resize",()=>this.resize()),window.addEventListener("pointermove",t=>{t.pointerType==="touch"||this.reduced||this.dragging||(this.x=t.clientX/innerWidth*2-1,this.y=t.clientY/innerHeight*2-1)},{passive:!0}),document.querySelectorAll("[data-orbit]").forEach(t=>this.bindRotation(t)),this.frame(performance.now())}showStill(){var t,e;(t=this.renderer)==null||t.dispose(),(e=this.renderer)==null||e.domElement.remove(),this.renderer=void 0,this.fallback.alt="",this.fallback.src=Te.bottles[0],this.stage.append(this.fallback),document.documentElement.classList.add("still-product"),this.dirty=!0}resize(){var n;this.lastWidth=innerWidth,this.lastHeight=innerHeight;const t=Math.min(this.tier.maxDpr,devicePixelRatio),e=Math.min(this.software?900:1536,Math.ceil(Math.min(innerHeight*.88,innerWidth*1.04)*t));(n=this.renderer)==null||n.setSize(e,e,!1),this.dirty=!0}reveal(){this.active=!0,this.dirty=!0}reset(){this.active=!1,this.yaw=this.pitch=this.roll=this.spin=this.inertia=0,this.dirty=!0}edition(t,e){t!==this.index&&(this.changeTime=performance.now(),this.faceFront()),this.index=t,this.volume=e,this.dirty=!0}faceFront(){this.spin=Math.round(this.yaw/$r)*$r,this.inertia=0,this.dirty=!0}bindRotation(t){let e=0,n=0,i=-1,s=0;t.addEventListener("pointerdown",o=>{!o.isPrimary||o.button!==0||(this.dragging=!0,this.inertia=0,s=0,e=o.clientX,n=o.timeStamp,i=o.pointerId,t.setPointerCapture(i))}),t.addEventListener("pointermove",o=>{if(!this.dragging||i!==o.pointerId)return;const a=o.clientX-e,l=a*$r/t.clientWidth;s+=Math.abs(a),this.spin+=l,this.inertia=ce(l*16/Math.max(8,o.timeStamp-n),-.14,.14),e=o.clientX,n=o.timeStamp,this.dirty=!0}),t.addEventListener("lostpointercapture",o=>{this.dragging=!1,i=-1,(o.timeStamp-n>90||this.reduced||s<5)&&(this.inertia=0)}),t.addEventListener("click",o=>{o.detail>0&&s>=5||(this.inertia=0,this.spin+=Math.PI/2,this.dirty=!0)}),t.addEventListener("keydown",o=>{["ArrowRight","ArrowLeft","Home","Escape"].includes(o.key)&&(o.preventDefault(),this.inertia=0,o.key==="Home"||o.key==="Escape"?this.faceFront():this.spin+=o.key==="ArrowRight"?Math.PI/4:-Math.PI/4,this.dirty=!0)})}pose(t,e,n,i){const s=t.querySelector(".anchor").getBoundingClientRect();return{x:s.x+s.width/2,y:s.y+s.height/2,size:s.width,yaw:e,pitch:n,roll:i}}between(t,e,n){const i=go(.02,.98,n),s={...t};for(const o of Object.keys(t))s[o]=t[o]+(e[o]-t[o])*i;return s.y=t.y+(e.y-t.y)*n,s}}function Xn(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function zu(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var en={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},hs={duration:.5,overwrite:!1,delay:0},Vl,we,se,pn=1e8,Jt=1/pn,_l=Math.PI*2,cx=_l/4,hx=0,ku=Math.sqrt,ux=Math.cos,fx=Math.sin,Ee=function(t){return typeof t=="string"},de=function(t){return typeof t=="function"},Qn=function(t){return typeof t=="number"},Hl=function(t){return typeof t>"u"},Fn=function(t){return typeof t=="object"},Ge=function(t){return t!==!1},Gl=function(){return typeof window<"u"},ro=function(t){return de(t)||Ee(t)},Vu=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ie=Array.isArray,dx=/random\([^)]+\)/g,px=/,\s*/g,wh=/(?:-?\.?\d|\.)+/gi,Hu=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,xr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ya=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Gu=/[+-]=-?[.\d]+/,mx=/[^,'"\[\]\s]+/gi,_x=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,le,Rn,gl,Wl,nn={},Mo={},Wu,Xu=function(t){return(Mo=Dr(t,nn))&&Ye},Xl=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},us=function(t,e){return!e&&console.warn(t)},qu=function(t,e){return t&&(nn[t]=e)&&Mo&&(Mo[t]=e)||nn},fs=function(){return 0},gx={suppressEvents:!0,isStart:!0,kill:!1},po={suppressEvents:!0,kill:!1},vx={suppressEvents:!0},ql={},xi=[],vl={},Yu,je={},Ma={},Ah=30,mo=[],Yl="",$l=function(t){var e=t[0],n,i;if(Fn(e)||de(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=mo.length;i--&&!mo[i].targetTest(e););n=mo[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new _f(t[i],n)))||t.splice(i,1);return t},Gi=function(t){return t._gsap||$l(mn(t))[0]._gsap},$u=function(t,e,n){return(n=t[e])&&de(n)?t[e]():Hl(n)&&t.getAttribute&&t.getAttribute(e)||n},We=function(t,e){return(t=t.split(",")).forEach(e)||t},me=function(t){return Math.round(t*1e5)/1e5||0},ae=function(t){return Math.round(t*1e7)/1e7||0},Er=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},xx=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},So=function(){var t=xi.length,e=xi.slice(0),n,i;for(vl={},xi.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Kl=function(t){return!!(t._initted||t._startAt||t.add)},Ku=function(t,e,n,i){xi.length&&!we&&So(),t.render(e,n,!!(we&&e<0&&Kl(t))),xi.length&&!we&&So()},Zu=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(mx).length<2?e:Ee(t)?t.trim():t},ju=function(t){return t},rn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},yx=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Dr=function(t,e){for(var n in e)t[n]=e[n];return t},Rh=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Fn(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},Eo=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},rs=function(t){var e=t.parent||le,n=t.keyframes?yx(Ie(t.keyframes)):rn;if(Ge(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Mx=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Ju=function(t,e,n,i,s){var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Uo=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Mi=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Wi=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Sx=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},xl=function(t,e,n,i){return t._startAt&&(we?t._startAt.revert(po):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Ex=function r(t){return!t||t._ts&&r(t.parent)},Ch=function(t){return t._repeat?Ir(t._tTime,t=t.duration()+t._rDelay)*t:0},Ir=function(t,e){var n=Math.floor(t=ae(t/e));return t&&n===t?n-1:n},To=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},No=function(t){return t._end=ae(t._start+(t._tDur/Math.abs(t._ts||t._rts||Jt)||0))},Fo=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=ae(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),No(t),n._dirty||Wi(n,t)),t},Qu=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=To(t.rawTime(),e),(!e._dur||ws(0,e.totalDuration(),n)-e._tTime>Jt)&&e.render(n,!0)),Wi(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Jt}},Dn=function(t,e,n,i){return e.parent&&Mi(e),e._start=ae((Qn(n)?n:!n&&bo(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==le?cn(t,n,e):t._time)+e._delay),e._end=ae(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Ju(t,e,"_first","_last",t._sort?"_start":0),bo(e)||(t._recent=e),i||Qu(t,e),t._ts<0&&Fo(t,t._tTime),t},tf=function(t,e){return(nn.ScrollTrigger||Xl("scrollTrigger",e))&&nn.ScrollTrigger.create(e,t)},ef=function(t,e,n,i,s){if(jl(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!we&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Yu!==Je.frame)return xi.push(t),t._lazy=[s,i],1},Tx=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},bo=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},bx=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&Tx(t)&&!(!t._initted&&bo(t))||(t._ts<0||t._dp._ts<0)&&!bo(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=ws(0,t._tDur,e),h=Ir(l,a),t._yoyo&&h&1&&(o=1-o),h!==Ir(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||we||i||t._zTime===Jt||!e&&t._zTime){if(!t._initted&&ef(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?Jt:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&xl(t,e,n,!0),t._onUpdate&&!n&&Qe(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Qe(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Mi(t,1),!n&&!we&&(Qe(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},wx=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Ur=function(t,e,n,i){var s=t._repeat,o=ae(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:ae(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Fo(t,t._tTime=t._tDur*a),t.parent&&No(t),n||Wi(t.parent,t),t},Ph=function(t){return t instanceof Be?Wi(t):Ur(t,t._dur)},Ax={_start:0,endTime:fs,totalDuration:fs},cn=function r(t,e,n){var i=t.labels,s=t._recent||Ax,o=t.duration()>=pn?s.endTime(!1):t._dur,a,l,c;return Ee(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Ie(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},ss=function(t,e,n){var i=Qn(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Ge(l.vars.inherit)&&l.parent;o.immediateRender=Ge(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new xe(e[0],o,e[s+1])},Ti=function(t,e){return t||t===0?e(t):e},ws=function(t,e,n){return n<t?t:n>e?e:n},De=function(t,e){return!Ee(t)||!(e=_x.exec(t))?"":e[1]},Rx=function(t,e,n){return Ti(n,function(i){return ws(t,e,i)})},yl=[].slice,nf=function(t,e){return t&&Fn(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Fn(t[0]))&&!t.nodeType&&t!==Rn},Cx=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return Ee(i)&&!e||nf(i,1)?(s=n).push.apply(s,mn(i)):n.push(i)})||n},mn=function(t,e,n){return se&&!e&&se.selector?se.selector(t):Ee(t)&&!n&&(gl||!Nr())?yl.call((e||Wl).querySelectorAll(t),0):Ie(t)?Cx(t,n):nf(t)?yl.call(t,0):t?[t]:[]},Ml=function(t){return t=mn(t)[0]||us("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return mn(e,n.querySelectorAll?n:n===t?us("Invalid scope")||Wl.createElement("div"):t)}},rf=function(t){return t.sort(function(){return .5-Math.random()})},sf=function(t){if(de(t))return t;var e=Fn(t)?t:{each:t},n=Xi(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,u=i;return Ee(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],u=i[1]),function(f,d,g){var m=(g||e).length,_=o[m],p,x,S,M,C,b,E,R,v;if(!_){if(v=e.grid==="auto"?0:(e.grid||[1,pn])[1],!v){for(E=-pn;E<(E=g[v++].getBoundingClientRect().left)&&v<m;);v<m&&v--}for(_=o[m]=[],p=l?Math.min(v,m)*h-.5:i%v,x=v===pn?0:l?m*u/v-.5:i/v|0,E=0,R=pn,b=0;b<m;b++)S=b%v-p,M=x-(b/v|0),_[b]=C=c?Math.abs(c==="y"?M:S):ku(S*S+M*M),C>E&&(E=C),C<R&&(R=C);i==="random"&&rf(_),_.max=E-R,_.min=R,_.v=m=(parseFloat(e.amount)||parseFloat(e.each)*(v>m?m-1:c?c==="y"?m/v:v:Math.max(v,m/v))||0)*(i==="edges"?-1:1),_.b=m<0?s-m:s,_.u=De(e.amount||e.each)||0,n=n&&m<0?Hx(n):n}return m=(_[f]-_.min)/_.max||0,ae(_.b+(n?n(m):m)*_.v)+_.u}},Sl=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=ae(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Qn(n)?0:De(n))}},of=function(t,e){var n=Ie(t),i,s;return!n&&Fn(t)&&(i=n=t.radius||pn,t.values?(t=mn(t.values),(s=!Qn(t[0]))&&(i*=i)):t=Sl(t.increment)),Ti(e,n?de(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=pn,h=0,u=t.length,f,d;u--;)s?(f=t[u].x-a,d=t[u].y-l,f=f*f+d*d):f=Math.abs(t[u]-a),f<c&&(c=f,h=u);return h=!i||c<=i?t[h]:o,s||h===o||Qn(o)?h:h+De(o)}:Sl(t))},af=function(t,e,n,i){return Ti(Ie(t)?!e:n===!0?!!(n=0):!i,function(){return Ie(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Px=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},Lx=function(t,e){return function(n){return t(parseFloat(n))+(e||De(n))}},Dx=function(t,e,n){return cf(t,e,0,1,n)},lf=function(t,e,n){return Ti(n,function(i){return t[~~e(i)]})},Ix=function r(t,e,n){var i=e-t;return Ie(t)?lf(t,r(0,t.length),e):Ti(n,function(s){return(i+(s-t)%i)%i+t})},Ux=function r(t,e,n){var i=e-t,s=i*2;return Ie(t)?lf(t,r(0,t.length-1),e):Ti(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},ds=function(t){return t.replace(dx,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(px);return af(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},cf=function(t,e,n,i,s){var o=e-t,a=i-n;return Ti(s,function(l){return n+((l-t)/o*a||0)})},Nx=function r(t,e,n,i){var s=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!s){var o=Ee(t),a={},l,c,h,u,f;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Ie(t)&&!Ie(e)){for(h=[],u=t.length,f=u-2,c=1;c<u;c++)h.push(r(t[c-1],t[c]));u--,s=function(g){g*=u;var m=Math.min(f,~~g);return h[m](g-m)},n=e}else i||(t=Dr(Ie(t)?[]:{},t));if(!h){for(l in e)Zl.call(a,t,l,"get",e[l]);s=function(g){return tc(g,a)||(o?t.p:t)}}}return Ti(n,s)},Lh=function(t,e,n){var i=t.labels,s=pn,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Qe=function(t,e,n){var i=t.vars,s=i[e],o=se,a=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&xi.length&&So(),a&&(se=a),h=l?s.apply(c,l):s.call(c),se=o,h},ts=function(t){return Mi(t),t.scrollTrigger&&t.scrollTrigger.kill(!!we),t.progress()<1&&Qe(t,"onInterrupt"),t},yr,hf=[],uf=function(t){if(t)if(t=!t.name&&t.default||t,Gl()||t.headless){var e=t.name,n=de(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:fs,render:tc,add:Zl,kill:Jx,modifier:jx,rawVars:0},o={targetTest:0,get:0,getSetter:Ql,aliases:{},register:0};if(Nr(),t!==i){if(je[e])return;rn(i,rn(Eo(t,s),o)),Dr(i.prototype,Dr(s,Eo(t,o))),je[i.prop=e]=i,t.targetTest&&(mo.push(i),ql[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}qu(e,i),t.register&&t.register(Ye,i,Xe)}else hf.push(t)},Qt=255,es={aqua:[0,Qt,Qt],lime:[0,Qt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Qt],navy:[0,0,128],white:[Qt,Qt,Qt],olive:[128,128,0],yellow:[Qt,Qt,0],orange:[Qt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Qt,0,0],pink:[Qt,192,203],cyan:[0,Qt,Qt],transparent:[Qt,Qt,Qt,0]},Sa=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Qt+.5|0},ff=function(t,e,n){var i=t?Qn(t)?[t>>16,t>>8&Qt,t&Qt]:0:es.black,s,o,a,l,c,h,u,f,d,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),es[t])i=es[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Qt,i&Qt,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Qt,t&Qt]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(wh),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,i.length>3&&(i[3]*=1),i[0]=Sa(l+1/3,s,o),i[1]=Sa(l,s,o),i[2]=Sa(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(Hu),n&&i.length<4&&(i[3]=1),i}else i=t.match(wh)||es.transparent;i=i.map(Number)}return e&&!g&&(s=i[0]/Qt,o=i[1]/Qt,a=i[2]/Qt,u=Math.max(s,o,a),f=Math.min(s,o,a),h=(u+f)/2,u===f?l=c=0:(d=u-f,c=h>.5?d/(2-u-f):d/(u+f),l=u===s?(o-a)/d+(o<a?6:0):u===o?(a-s)/d+2:(s-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},df=function(t){var e=[],n=[],i=-1;return t.split(yi).forEach(function(s){var o=s.match(xr)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},Dh=function(t,e,n){var i="",s=(t+i).match(yi),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!s)return t;if(s=s.map(function(f){return(f=ff(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=df(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(yi,"1").split(xr),u=c.length-1;a<u;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(yi),u=c.length-1;a<u;a++)i+=c[a]+s[a];return i+c[u]},yi=function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in es)r+="|"+t+"\\b";return new RegExp(r+")","gi")}(),Fx=/hsl[a]?\(/,pf=function(t){var e=t.join(" "),n;if(yi.lastIndex=0,yi.test(e))return n=Fx.test(e),t[1]=Dh(t[1],n),t[0]=Dh(t[0],n,df(t[1])),!0},ps,Je=function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,h,u,f,d,g=function m(_){var p=r()-i,x=_===!0,S,M,C,b;if((p>t||p<0)&&(n+=p-e),i+=p,C=i-n,S=C-o,(S>0||x)&&(b=++u.frame,f=C-u.time*1e3,u.time=C=C/1e3,o+=S+(S>=s?0:s-S),M=1),x||(l=c(m)),M)for(d=0;d<a.length;d++)a[d](C,f,b,_)};return u={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(_){return f/(1e3/(_||60))},wake:function(){Wu&&(!gl&&Gl()&&(Rn=gl=window,Wl=Rn.document||{},nn.gsap=Ye,(Rn.gsapVersions||(Rn.gsapVersions=[])).push(Ye.version),Xu(Mo||Rn.GreenSockGlobals||!Rn.gsap&&Rn||{}),hf.forEach(uf)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(_){return setTimeout(_,o-u.time*1e3+1|0)},ps=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),ps=0,c=fs},lagSmoothing:function(_,p){t=_||1/0,e=Math.min(p||33,t)},fps:function(_){s=1e3/(_||240),o=u.time*1e3+s},add:function(_,p,x){var S=p?function(M,C,b,E){_(M,C,b,E),u.remove(S)}:_;return u.remove(_),a[x?"unshift":"push"](S),Nr(),S},remove:function(_,p){~(p=a.indexOf(_))&&a.splice(p,1)&&d>=p&&d--},_listeners:a},u}(),Nr=function(){return!ps&&Je.wake()},zt={},Ox=/^[\d.\-M][\d.\-,\s]/,Bx=/["']/g,zx=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(Bx,"").trim():+c,i=l.substr(a+1).trim();return e},kx=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Vx=function(t){var e=(t+"").split("("),n=zt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[zx(e[1])]:kx(t).split(",").map(Zu)):zt._CE&&Ox.test(t)?zt._CE("",t):n},Hx=function(t){return function(e){return 1-t(1-e)}},Xi=function(t,e){return t&&(de(t)?t:zt[t]||Vx(t))||e},Zi=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return We(t,function(a){zt[a]=nn[a]=s,zt[o=a.toLowerCase()]=n;for(var l in s)zt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=zt[a+"."+l]=s[l]}),s},mf=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Ea=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/_l*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*fx((h-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:mf(a);return s=_l/s,l.config=function(c,h){return r(t,c,h)},l},Ta=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:mf(n);return i.config=function(s){return r(t,s)},i};We("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Zi(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});zt.Linear.easeNone=zt.none=zt.Linear.easeIn;Zi("Elastic",Ea("in"),Ea("out"),Ea());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};Zi("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Zi("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Zi("Circ",function(r){return-(ku(1-r*r)-1)});Zi("Sine",function(r){return r===1?1:-ux(r*cx)+1});Zi("Back",Ta("in"),Ta("out"),Ta());zt.SteppedEase=zt.steps=nn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Jt;return function(a){return((i*ws(0,o,a)|0)+s)*n}}};hs.ease=zt["quad.out"];We("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Yl+=r+","+r+"Params,"});var _f=function(t,e){this.id=hx++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:$u,this.set=e?e.getSetter:Ql},ms=function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Ur(this,+e.duration,1,1),this.data=e.data,se&&(this._ctx=se,se.data.push(this)),ps||Je.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Ur(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Nr(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Fo(this,n),!s._dp||s.parent||Qu(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Dn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Jt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Ku(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ch(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ch(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Ir(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Jt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?To(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Jt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(ws(-Math.abs(this._delay),a,s),i!==!1),No(this),Sx(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Nr(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Jt,o;if(s)for(this._tTime-=Jt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Jt){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=ae(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Dn(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Ge(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?To(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=vx);var i=we;return we=n,Kl(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),we=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Ph(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Ph(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(cn(this,n),Ge(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Ge(i)),this._dur||(this._zTime=-Jt),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Jt:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Jt,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Jt)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=de(n)?n:ju,l=function(){var h=i.then;i.then=null,s&&s(),de(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){ts(this)},r}();rn(ms.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Jt,_prom:0,_ps:!1,_rts:1});var Be=function(r){zu(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Ge(n.sortChildren),le&&Dn(n.parent||le,Xn(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&tf(Xn(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return ss(0,arguments,this),this},e.from=function(i,s,o){return ss(1,arguments,this),this},e.fromTo=function(i,s,o,a){return ss(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,rs(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new xe(i,s,cn(this,o),1),this},e.call=function(i,s,o){return Dn(this,xe.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new xe(i,o,cn(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,h){return o.runBackwards=1,rs(o).immediateRender=Ge(o.immediateRender),this.staggerTo(i,s,o,a,l,c,h)},e.staggerFromTo=function(i,s,o,a,l,c,h,u){return a.startAt=o,rs(a).immediateRender=Ge(a.immediateRender),this.staggerTo(i,s,a,l,c,h,u)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:ae(i),u=this._zTime<0!=i<0&&(this._initted||!c),f,d,g,m,_,p,x,S,M,C,b,E;if(this!==le&&h>l&&i>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),f=h,M=this._start,S=this._ts,p=!S,u&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,_=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(_*100+i,s,o);if(f=ae(h%_),h===l?(m=this._repeat,f=c):(C=ae(h/_),m=~~C,m&&m===C&&(f=c,m--),f>c&&(f=c)),C=Ir(this._tTime,_),!a&&this._tTime&&C!==m&&this._tTime-C*_-this._dur<=0&&(C=m),b&&m&1&&(f=c-f,E=1),m!==C&&!this._lock){var R=b&&C&1,v=R===(b&&m&1);if(m<C&&(R=!R),a=R?0:h%c?c:h,this._lock=1,this.render(a||(E?0:ae(m*_)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&Qe(this,"onRepeat"),this.vars.repeatRefresh&&!E&&(this.invalidate()._lock=1,C=m),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,v&&(this._lock=2,a=R?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!E&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=wx(this,ae(a),ae(f)),x&&(h-=f-(f=x._start))),this._tTime=h,this._time=f,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!s&&!C&&(Qe(this,"onStart"),this._tTime!==h))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(g=d._next,(d._act||f>=d._start)&&d._ts&&x!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!p){x=0,g&&(h+=this._zTime=-Jt);break}}d=g}else{d=this._last;for(var y=i<0?i:f;d;){if(g=d._prev,(d._act||y<=d._end)&&d._ts&&x!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(y-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(y-d._start)*d._ts,s,o||we&&Kl(d)),f!==this._time||!this._ts&&!p){x=0,g&&(h+=this._zTime=y?-Jt:Jt);break}}d=g}}if(x&&!s&&(this.pause(),x.render(f>=a?0:-Jt)._zTime=f>=a?1:-1,this._ts))return this._start=M,No(this),this.render(i,s,o);this._onUpdate&&!s&&Qe(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(M===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Mi(this,1),!s&&!(i<0&&!a)&&(h||a||!l)&&(Qe(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Qn(s)||(s=cn(this,s,i)),!(i instanceof ms)){if(Ie(i))return i.forEach(function(a){return o.add(a,s)}),this;if(Ee(i))return this.addLabel(i,s);if(de(i))i=xe.delayedCall(0,i);else return this}return this!==i?Dn(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-pn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof xe?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return Ee(i)?this.removeLabel(i):de(i)?this.killTweensOf(i):(i.parent===this&&Uo(this,i),i===this._recent&&(this._recent=this._last),Wi(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ae(Je.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=cn(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=xe.delayedCall(0,s||fs,o);return a.data="isPause",this._hasPause=1,Dn(this,a,cn(this,i))},e.removePause=function(i){var s=this._first;for(i=cn(this,i);s;)s._start===i&&s.data==="isPause"&&Mi(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)pi!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=mn(i),l=this._first,c=Qn(s),h;l;)l instanceof xe?xx(l._targets,a)&&(c?(!pi||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=cn(o,i),l=s,c=l.startAt,h=l.onStart,u=l.onStartParams,f=l.immediateRender,d,g=xe.to(o,rn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Jt,onStart:function(){if(o.pause(),!d){var _=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==_&&Ur(g,_,0,1).render(g._time,!0,!0),d=1}h&&h.apply(g,u||[])}},s));return f?g.render(0):g},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,rn({startAt:{time:cn(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Lh(this,cn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Lh(this,cn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Jt)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=ae(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Wi(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Wi(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=pn,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Dn(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=ae(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Ur(o,o===le&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(le._ts&&(Ku(le,To(i,le)),Yu=Je.frame),Je.frame>=Ah){Ah+=en.autoSleep||120;var s=le._first;if((!s||!s._ts)&&en.autoSleep&&Je._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Je.sleep()}}},t}(ms);rn(Be.prototype,{_lock:0,_hasPause:0,_forcing:0});var Gx=function(t,e,n,i,s,o,a){var l=new Xe(this._pt,t,e,0,1,Mf,null,s),c=0,h=0,u,f,d,g,m,_,p,x;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=ds(i)),o&&(x=[n,i],o(x,t,e),n=x[0],i=x[1]),f=n.match(ya)||[];u=ya.exec(i);)g=u[0],m=i.substring(c,u.index),d?d=(d+1)%5:m.substr(-5)==="rgba("&&(d=1),g!==f[h++]&&(_=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:m||h===1?m:",",s:_,c:g.charAt(1)==="="?Er(_,g)-_:parseFloat(g)-_,m:d&&d<4?Math.round:0},c=ya.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Gu.test(i)||p)&&(l.e=0),this._pt=l,l},Zl=function(t,e,n,i,s,o,a,l,c,h){de(i)&&(i=i(s||0,t,o));var u=t[e],f=n!=="get"?n:de(u)?c?t[e.indexOf("set")||!de(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,d=de(u)?c?$x:xf:Jl,g;if(Ee(i)&&(~i.indexOf("random(")&&(i=ds(i)),i.charAt(1)==="="&&(g=Er(f,i)+(De(f)||0),(g||g===0)&&(i=g))),!h||f!==i||El)return!isNaN(f*i)&&i!==""?(g=new Xe(this._pt,t,e,+f||0,i-(f||0),typeof u=="boolean"?Zx:yf,0,d),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!u&&!(e in t)&&Xl(e,i),Gx.call(this,t,e,f,i,d,l||en.stringFilter,c))},Wx=function(t,e,n,i,s){if(de(t)&&(t=os(t,s,e,n,i)),!Fn(t)||t.style&&t.nodeType||Ie(t)||Vu(t))return Ee(t)?os(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=os(t[a],s,e,n,i);return o},gf=function(t,e,n,i,s,o){var a,l,c,h;if(je[t]&&(a=new je[t]).init(s,a.rawVars?e[t]:Wx(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Xe(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==yr))for(c=n._ptLookup[n._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},pi,El,jl=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,f=i.keyframes,d=i.autoRevert,g=t._dur,m=t._startAt,_=t._targets,p=t.parent,x=p&&p.data==="nested"?p.vars.targets:_,S=t._overwrite==="auto"&&!Vl,M=t.timeline,C=i.easeReverse||u,b,E,R,v,y,A,D,I,z,H,N,V,k;if(M&&(!f||!s)&&(s="none"),t._ease=Xi(s,hs.ease),t._rEase=C&&(Xi(C)||t._ease),t._from=!M&&!!i.runBackwards,t._from&&(t.ratio=1),!M||f&&!i.stagger){if(I=_[0]?Gi(_[0]).harness:0,V=I&&i[I.prop],b=Eo(i,ql),m&&(m._zTime<0&&m.progress(1),e<0&&h&&a&&!d?m.render(-1,!0):m.revert(h&&g?po:gx),m._lazy=0),o){if(Mi(t._startAt=xe.set(_,rn({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!m&&Ge(l),startAt:null,delay:0,onUpdate:c&&function(){return Qe(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(we||!a&&!d)&&t._startAt.revert(po),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&g&&!m){if(e&&(a=!1),R=rn({overwrite:!1,data:"isFromStart",lazy:a&&!m&&Ge(l),immediateRender:a,stagger:0,parent:p},b),V&&(R[I.prop]=V),Mi(t._startAt=xe.set(_,R)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(we?t._startAt.revert(po):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Jt,Jt);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&Ge(l)||l&&!g,E=0;E<_.length;E++){if(y=_[E],D=y._gsap||$l(_)[E]._gsap,t._ptLookup[E]=H={},vl[D.id]&&xi.length&&So(),N=x===_?E:x.indexOf(y),I&&(z=new I).init(y,V||b,t,N,x)!==!1&&(t._pt=v=new Xe(t._pt,y,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(Z){H[Z]=v}),z.priority&&(A=1)),!I||V)for(R in b)je[R]&&(z=gf(R,b,t,N,y,x))?z.priority&&(A=1):H[R]=v=Zl.call(t,y,R,"get",b[R],N,x,0,i.stringFilter);t._op&&t._op[E]&&t.kill(y,t._op[E]),S&&t._pt&&(pi=t,le.killTweensOf(y,H,t.globalTime(e)),k=!t.parent,pi=0),t._pt&&l&&(vl[D.id]=1)}A&&Sf(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!k,f&&e<=0&&M.render(pn,!0,!0)},Xx=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,f,d;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,d=t._targets.length;d--;){if(h=f[d][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return El=1,t.vars[e]="+=0",jl(t,a),El=0,l?us(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(d=c.length;d--;)u=c[d],h=u._pt||u,h.s=(i||i===0)&&!s?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=me(n)+De(u.e)),u.b&&(u.b=h.s+De(u.b))},qx=function(t,e){var n=t[0]?Gi(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=Dr({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},Yx=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(Ie(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},os=function(t,e,n,i,s){return de(t)?t.call(e,n,i,s):Ee(t)&&~t.indexOf("random(")?ds(t):t},wo=Yl+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",vf={};We(wo+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return vf[r]=1});wo=wo.split(",");var xe=function(r){zu(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:rs(i))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,f=l.stagger,d=l.overwrite,g=l.keyframes,m=l.defaults,_=l.scrollTrigger,p=i.parent||le,x=(Ie(n)||Vu(n)?Qn(n[0]):"length"in i)?[n]:mn(n),S,M,C,b,E,R,v,y;if(a._targets=x.length?$l(x):us("GSAP target "+n+" not found. https://gsap.com",!en.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,g||f||ro(c)||ro(h)){i=a.vars;var A=i.easeReverse||i.yoyoEase;if(S=a.timeline=new Be({data:"nested",defaults:m||{},targets:p&&p.data==="nested"?p.vars.targets:x}),S.kill(),S.parent=S._dp=Xn(a),S._start=0,f||ro(c)||ro(h)){if(b=x.length,v=f&&sf(f),Fn(f))for(E in f)~wo.indexOf(E)&&(y||(y={}),y[E]=f[E]);for(M=0;M<b;M++)C=Eo(i,vf),C.stagger=0,A&&(C.easeReverse=A),y&&Dr(C,y),R=x[M],C.duration=+os(c,Xn(a),M,R,x),C.delay=(+os(h,Xn(a),M,R,x)||0)-a._delay,!f&&b===1&&C.delay&&(a._delay=h=C.delay,a._start+=h,C.delay=0),S.to(R,C,v?v(M,R,x):0),S._ease=zt.none;S.duration()?c=h=0:a.timeline=0}else if(g){rs(rn(S.vars.defaults,{ease:"none"})),S._ease=Xi(g.ease||i.ease||"none");var D=0,I,z,H;if(Ie(g))g.forEach(function(N){return S.to(x,N,">")}),S.duration();else{C={};for(E in g)E==="ease"||E==="easeEach"||Yx(E,g[E],C,g.easeEach);for(E in C)for(I=C[E].sort(function(N,V){return N.t-V.t}),D=0,M=0;M<I.length;M++)z=I[M],H={ease:z.e,duration:(z.t-(M?I[M-1].t:0))/100*c},H[E]=z.v,S.to(x,H,D),D+=H.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return d===!0&&!Vl&&(pi=Xn(a),le.killTweensOf(x),pi=0),Dn(p,Xn(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!c&&!g&&a._start===ae(p._time)&&Ge(u)&&Ex(Xn(a))&&p.data!=="nested")&&(a._tTime=-Jt,a.render(Math.max(0,-h)||0)),_&&tf(Xn(a),_),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-Jt&&!h?l:i<Jt?0:i,f,d,g,m,_,p,x,S;if(!c)bx(this,i,s,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=u,S=this.timeline,this._repeat){if(m=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(m*100+i,s,o);if(f=ae(u%m),u===l?(g=this._repeat,f=c):(_=ae(u/m),g=~~_,g&&g===_?(f=c,g--):f>c&&(f=c)),p=this._yoyo&&g&1,p&&(f=c-f),_=Ir(this._tTime,m),f===a&&!o&&this._initted&&g===_)return this._tTime=u,this;g!==_&&this.vars.repeatRefresh&&!p&&!this._lock&&f!==m&&this._initted&&(this._lock=o=1,this.render(ae(m*g),!0).invalidate()._lock=0)}if(!this._initted){if(ef(this,h?i:f,o,s,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==_))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var M=f<a;if(M!==this._inv){var C=M?a:c-a;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=C?(M?-1:1)/C:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(f/c);if(this._from&&(this.ratio=x=1-x),this._tTime=u,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!s&&!_&&(Qe(this,"onStart"),this._tTime!==u))return this;for(d=this._pt;d;)d.r(x,d.d),d=d._next;S&&S.render(i<0?i:S._dur*S._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&xl(this,i,s,o),Qe(this,"onUpdate")),this._repeat&&g!==_&&this.vars.onRepeat&&!s&&this.parent&&Qe(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&xl(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Mi(this,1),!s&&!(h&&!a)&&(u||a||p)&&(Qe(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){ps||Je.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||jl(this,c),h=this._ease(c/this._dur),Xx(this,i,s,o,a,h,c,l)?this.resetTo(i,s,o,a,1):(Fo(this,0),this.parent||Ju(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ts(this):this.scrollTrigger&&this.scrollTrigger.kill(!!we),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,pi&&pi.vars.overwrite!==!0)._first||ts(this),this.parent&&o!==this.timeline.totalDuration()&&Ur(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?mn(i):a,c=this._ptLookup,h=this._pt,u,f,d,g,m,_,p;if((!s||s==="all")&&Mx(a,l))return s==="all"&&(this._pt=0),ts(this);for(u=this._op=this._op||[],s!=="all"&&(Ee(s)&&(m={},We(s,function(x){return m[x]=1}),s=m),s=qx(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){f=c[p],s==="all"?(u[p]=s,g=f,d={}):(d=u[p]=u[p]||{},g=s);for(m in g)_=f&&f[m],_&&((!("kill"in _.d)||_.d.kill(m)===!0)&&Uo(this,_,"_pt"),delete f[m]),d!=="all"&&(d[m]=1)}return this._initted&&!this._pt&&h&&ts(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return ss(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return ss(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return le.killTweensOf(i,s,o)},t}(ms);rn(xe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});We("staggerTo,staggerFrom,staggerFromTo",function(r){xe[r]=function(){var t=new Be,e=yl.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var Jl=function(t,e,n){return t[e]=n},xf=function(t,e,n){return t[e](n)},$x=function(t,e,n,i){return t[e](i.fp,n)},Kx=function(t,e,n){return t.setAttribute(e,n)},Ql=function(t,e){return de(t[e])?xf:Hl(t[e])&&t.setAttribute?Kx:Jl},yf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Zx=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Mf=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},tc=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},jx=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},Jx=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Uo(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Qx=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Sf=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Xe=function(){function r(e,n,i,s,o,a,l,c,h){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||yf,this.d=l||this,this.set=c||Jl,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Qx,this.m=n,this.mt=s,this.tween=i},r}();We(Yl+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return ql[r]=1});nn.TweenMax=nn.TweenLite=xe;nn.TimelineLite=nn.TimelineMax=Be;le=new Be({sortChildren:!1,defaults:hs,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});en.stringFilter=pf;var qi=[],_o={},ty=[],Ih=0,ey=0,ba=function(t){return(_o[t]||ty).map(function(e){return e()})},_s=function(){var t=Date.now(),e=[];t-Ih>2&&(ba("matchMediaInit"),qi.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Rn.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),ba("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Ih=t,ba("matchMedia"))},Ef=function(){function r(e,n){this.selector=n&&Ml(n),this.data=[],this._r=[],this.isReverted=!1,this.id=ey++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){de(n)&&(s=i,i=n,n=de);var o=this,a=function(){var c=se,h=o.selector,u;return c&&c!==o&&c.data.push(o),s&&(o.selector=Ml(s)),se=o,u=i.apply(o,arguments),de(u)&&o._r.push(u),se=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===de?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=se;se=null,n(this),se=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof xe&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Be?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof xe)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=qi.length;o--;)qi[o].id===this.id&&qi.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(_s):a.removeEventListener("change",_s)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r}(),ny=function(){function r(e){this.contexts=[],this.scope=e,se&&se.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Fn(n)||(n={matches:n});var o=new Ef(0,s||this.scope),a=o.conditions={},l,c,h;se&&!o.selector&&(o.selector=se.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=Rn.matchMedia(n[c]),l&&(qi.indexOf(o)<0&&qi.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(_s):l.addEventListener("change",_s),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r}(),Ao={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return uf(i)})},timeline:function(t){return new Be(t)},getTweensOf:function(t,e){return le.getTweensOf(t,e)},getProperty:function(t,e,n,i){Ee(t)&&(t=mn(t)[0]);var s=Gi(t||{}).get,o=n?ju:Zu;return n==="native"&&(n=""),t&&(e?o((je[e]&&je[e].get||s)(t,e,n,i)):function(a,l,c){return o((je[a]&&je[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=mn(t),t.length>1){var i=t.map(function(h){return Ye.quickSetter(h,e,n)}),s=i.length;return function(h){for(var u=s;u--;)i[u](h)}}t=t[0]||{};var o=je[e],a=Gi(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;yr._pt=0,u.init(t,n?h+n:h,yr,0,[t]),u.render(1,u),yr._pt&&tc(1,yr)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,s=Ye.to(t,rn((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return s.resetTo(e,l,c,h)};return o.tween=s,o},isTweening:function(t){return le.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Xi(t.ease,hs.ease)),Rh(hs,t||{})},config:function(t){return Rh(en,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!je[a]&&!nn[a]&&us(e+" effect requires "+a+" plugin.")}),Ma[e]=function(a,l,c){return n(mn(a),rn(l||{},s),c)},o&&(Be.prototype[e]=function(a,l,c){return this.add(Ma[e](a,Fn(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){zt[t]=Xi(e)},parseEase:function(t,e){return arguments.length?Xi(t,e):zt},getById:function(t){return le.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Be(t),i,s;for(n.smoothChildTiming=Ge(t.smoothChildTiming),le.remove(n),n._dp=0,n._time=n._tTime=le._time,i=le._first;i;)s=i._next,(e||!(!i._dur&&i instanceof xe&&i.vars.onComplete===i._targets[0]))&&Dn(n,i,i._start-i._delay),i=s;return Dn(le,n,0),n},context:function(t,e){return t?new Ef(t,e):se},matchMedia:function(t){return new ny(t)},matchMediaRefresh:function(){return qi.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||_s()},addEventListener:function(t,e){var n=_o[t]||(_o[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=_o[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Ix,wrapYoyo:Ux,distribute:sf,random:af,snap:of,normalize:Dx,getUnit:De,clamp:Rx,splitColor:ff,toArray:mn,selector:Ml,mapRange:cf,pipe:Px,unitize:Lx,interpolate:Nx,shuffle:rf},install:Xu,effects:Ma,ticker:Je,updateRoot:Be.updateRoot,plugins:je,globalTimeline:le,core:{PropTween:Xe,globals:qu,Tween:xe,Timeline:Be,Animation:ms,getCache:Gi,_removeLinkedListItem:Uo,reverting:function(){return we},context:function(t){return t&&se&&(se.data.push(t),t._ctx=se),se},suppressOverwrites:function(t){return Vl=t}}};We("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Ao[r]=xe[r]});Je.add(Be.updateRoot);yr=Ao.to({},{duration:0});var iy=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},ry=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=iy(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},wa=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(Ee(s)&&(l={},We(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}ry(a,s)}}}},Ye=Ao.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)we?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},wa("roundProps",Sl),wa("modifiers"),wa("snap",of))||Ao;xe.version=Be.version=Ye.version="3.15.1";Wu=1;Gl()&&Nr();zt.Power0;zt.Power1;zt.Power2;zt.Power3;zt.Power4;zt.Linear;zt.Quad;zt.Cubic;zt.Quart;zt.Quint;zt.Strong;zt.Elastic;zt.Back;zt.SteppedEase;zt.Bounce;zt.Sine;zt.Expo;zt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Uh,mi,Tr,ec,Vi,Nh,nc,sy=function(){return typeof window<"u"},ti={},Fi=180/Math.PI,br=Math.PI/180,mr=Math.atan2,Fh=1e8,ic=/([A-Z])/g,oy=/(left|right|width|margin|padding|x)/i,ay=/[\s,\(]\S/,Un={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Tl=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},ly=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},cy=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},hy=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},uy=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Tf=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},bf=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},fy=function(t,e,n){return t.style[e]=n},dy=function(t,e,n){return t.style.setProperty(e,n)},py=function(t,e,n){return t._gsap[e]=n},my=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},_y=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},gy=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},he="transform",qe=he+"Origin",vy=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in ti&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Un[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=qn(i,a)}):this.tfm[t]=o.x?o[t]:qn(i,t),t===qe&&(this.tfm.zOrigin=o.zOrigin);else return Un.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(he)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(qe,e,"")),t=he}(s||e)&&this.props.push(t,e,s[t])},wf=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},xy=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(ic,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=nc(),(!s||!s.isStart)&&!n[he]&&(wf(n),i.zOrigin&&n[qe]&&(n[qe]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Af=function(t,e){var n={target:t,props:[],revert:xy,save:vy};return t._gsap||Ye.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Rf,bl=function(t,e){var n=mi.createElementNS?mi.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):mi.createElement(t);return n&&n.style?n:mi.createElement(t)},tn=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(ic,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,Fr(e)||e,1)||""},Oh="O,Moz,ms,Ms,Webkit".split(","),Fr=function(t,e,n){var i=e||Vi,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Oh[o]+t in s););return o<0?null:(o===3?"ms":o>=0?Oh[o]:"")+t},wl=function(){sy()&&window.document&&(Uh=window,mi=Uh.document,Tr=mi.documentElement,Vi=bl("div")||{style:{}},bl("div"),he=Fr(he),qe=he+"Origin",Vi.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Rf=!!Fr("perspective"),nc=Ye.core.reverting,ec=1)},Bh=function(t){var e=t.ownerSVGElement,n=bl("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Tr.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Tr.removeChild(n),s},zh=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Cf=function(t){var e,n;try{e=t.getBBox()}catch{e=Bh(t),n=1}return e&&(e.width||e.height)||n||(e=Bh(t)),e&&!e.width&&!e.x&&!e.y?{x:+zh(t,["x","cx","x1"])||0,y:+zh(t,["y","cy","y1"])||0,width:0,height:0}:e},Pf=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Cf(t))},Si=function(t,e){if(e){var n=t.style,i;e in ti&&e!==qe&&(e=he),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(ic,"-$1").toLowerCase())):n.removeAttribute(e)}},_i=function(t,e,n,i,s,o){var a=new Xe(t._pt,e,n,0,1,o?bf:Tf);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},kh={deg:1,rad:1,turn:1},yy={grid:1,flex:1},Ei=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Vi.style,l=oy.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,f=i==="px",d=i==="%",g,m,_,p;if(i===o||!s||kh[i]||kh[o])return s;if(o!=="px"&&!f&&(s=r(t,e,n,"px")),p=t.getCTM&&Pf(t),(d||o==="%")&&(ti[e]||~e.indexOf("adius")))return g=p?t.getBBox()[l?"width":"height"]:t[h],me(d?s/g*u:s/100*g);if(a[l?"width":"height"]=u+(f?o:i),m=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(m=(t.ownerSVGElement||{}).parentNode),(!m||m===mi||!m.appendChild)&&(m=mi.body),_=m._gsap,_&&d&&_.width&&l&&_.time===Je.time&&!_.uncache)return me(s/_.width*u);if(d&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=u+i,g=t[h],x?t.style[e]=x:Si(t,e)}else(d||o==="%")&&!yy[tn(m,"display")]&&(a.position=tn(t,"position")),m===t&&(a.position="static"),m.appendChild(Vi),g=Vi[h],m.removeChild(Vi),a.position="absolute";return l&&d&&(_=Gi(m),_.time=Je.time,_.width=m[h]),me(f?g*s/u:g&&s?u/g*s:0)},qn=function(t,e,n,i){var s;return ec||wl(),e in Un&&e!=="transform"&&(e=Un[e],~e.indexOf(",")&&(e=e.split(",")[0])),ti[e]&&e!=="transform"?(s=vs(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Co(tn(t,qe))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Ro[e]&&Ro[e](t,e,n)||tn(t,e)||$u(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Ei(t,e,s,n)+n:s},My=function(t,e,n,i){if(!n||n==="none"){var s=Fr(e,t,1),o=s&&tn(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=tn(t,"borderTopColor"))}var a=new Xe(this._pt,t.style,e,0,1,Mf),l=0,c=0,h,u,f,d,g,m,_,p,x,S,M,C;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=tn(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(m=t.style[e],t.style[e]=i,i=tn(t,e)||i,m?t.style[e]=m:Si(t,e)),h=[n,i],pf(h),n=h[0],i=h[1],f=n.match(xr)||[],C=i.match(xr)||[],C.length){for(;u=xr.exec(i);)_=u[0],x=i.substring(l,u.index),g?g=(g+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(g=1),_!==(m=f[c++]||"")&&(d=parseFloat(m)||0,M=m.substr((d+"").length),_.charAt(1)==="="&&(_=Er(d,_)+M),p=parseFloat(_),S=_.substr((p+"").length),l=xr.lastIndex-S.length,S||(S=S||en.units[e]||M,l===i.length&&(i+=S,a.e+=S)),M!==S&&(d=Ei(t,e,m,S)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:d,c:p-d,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?bf:Tf;return Gu.test(i)&&(a.e=0),this._pt=a,a},Vh={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Sy=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Vh[n]||n,e[1]=Vh[i]||i,e.join(" ")},Ey=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],ti[a]&&(l=1,a=a==="transformOrigin"?qe:he),Si(n,a);l&&(Si(n,he),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",vs(n,1),o.uncache=1,wf(i)))}},Ro={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Xe(t._pt,e,n,0,0,Ey);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},gs=[1,0,0,1,0,0],Lf={},Df=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Hh=function(t){var e=tn(t,he);return Df(e)?gs:e.substr(7).match(Hu).map(me)},rc=function(t,e){var n=t._gsap||Gi(t),i=t.style,s=Hh(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?gs:s):(s===gs&&!t.offsetParent&&t!==Tr&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Tr.appendChild(t)),s=Hh(t),l?i.display=l:Si(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Tr.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Al=function(t,e,n,i,s,o){var a=t._gsap,l=s||rc(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,f=a.yOffset||0,d=l[0],g=l[1],m=l[2],_=l[3],p=l[4],x=l[5],S=e.split(" "),M=parseFloat(S[0])||0,C=parseFloat(S[1])||0,b,E,R,v;n?l!==gs&&(E=d*_-g*m)&&(R=M*(_/E)+C*(-m/E)+(m*x-_*p)/E,v=M*(-g/E)+C*(d/E)-(d*x-g*p)/E,M=R,C=v):(b=Cf(t),M=b.x+(~S[0].indexOf("%")?M/100*b.width:M),C=b.y+(~(S[1]||S[0]).indexOf("%")?C/100*b.height:C)),i||i!==!1&&a.smooth?(p=M-c,x=C-h,a.xOffset=u+(p*d+x*m)-p,a.yOffset=f+(p*g+x*_)-x):a.xOffset=a.yOffset=0,a.xOrigin=M,a.yOrigin=C,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[qe]="0px 0px",o&&(_i(o,a,"xOrigin",c,M),_i(o,a,"yOrigin",h,C),_i(o,a,"xOffset",u,a.xOffset),_i(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",M+" "+C)},vs=function(t,e){var n=t._gsap||new _f(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=tn(t,qe)||"0",h,u,f,d,g,m,_,p,x,S,M,C,b,E,R,v,y,A,D,I,z,H,N,V,k,Z,nt,ot,yt,Ft,Y,et;return h=u=f=m=_=p=x=S=M=0,d=g=1,n.svg=!!(t.getCTM&&Pf(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[he]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[he]!=="none"?l[he]:"")),i.scale=i.rotate=i.translate="none"),E=rc(t,n.svg),n.svg&&(n.uncache?(k=t.getBBox(),c=n.xOrigin-k.x+"px "+(n.yOrigin-k.y)+"px",V=""):V=!e&&t.getAttribute("data-svg-origin"),Al(t,V||c,!!V||n.originIsAbsolute,n.smooth!==!1,E)),C=n.xOrigin||0,b=n.yOrigin||0,E!==gs&&(A=E[0],D=E[1],I=E[2],z=E[3],h=H=E[4],u=N=E[5],E.length===6?(d=Math.sqrt(A*A+D*D),g=Math.sqrt(z*z+I*I),m=A||D?mr(D,A)*Fi:0,x=I||z?mr(I,z)*Fi+m:0,x&&(g*=Math.abs(Math.cos(x*br))),n.svg&&(h-=C-(C*A+b*I),u-=b-(C*D+b*z))):(et=E[6],Ft=E[7],nt=E[8],ot=E[9],yt=E[10],Y=E[11],h=E[12],u=E[13],f=E[14],R=mr(et,yt),_=R*Fi,R&&(v=Math.cos(-R),y=Math.sin(-R),V=H*v+nt*y,k=N*v+ot*y,Z=et*v+yt*y,nt=H*-y+nt*v,ot=N*-y+ot*v,yt=et*-y+yt*v,Y=Ft*-y+Y*v,H=V,N=k,et=Z),R=mr(-I,yt),p=R*Fi,R&&(v=Math.cos(-R),y=Math.sin(-R),V=A*v-nt*y,k=D*v-ot*y,Z=I*v-yt*y,Y=z*y+Y*v,A=V,D=k,I=Z),R=mr(D,A),m=R*Fi,R&&(v=Math.cos(R),y=Math.sin(R),V=A*v+D*y,k=H*v+N*y,D=D*v-A*y,N=N*v-H*y,A=V,H=k),_&&Math.abs(_)+Math.abs(m)>359.9&&(_=m=0,p=180-p),d=me(Math.sqrt(A*A+D*D+I*I)),g=me(Math.sqrt(N*N+et*et)),R=mr(H,N),x=Math.abs(R)>2e-4?R*Fi:0,M=Y?1/(Y<0?-Y:Y):0),n.svg&&(V=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Df(tn(t,he)),V&&t.setAttribute("transform",V))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(d*=-1,x+=m<=0?180:-180,m+=m<=0?180:-180):(g*=-1,x+=x<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=me(d),n.scaleY=me(g),n.rotation=me(m)+a,n.rotationX=me(_)+a,n.rotationY=me(p)+a,n.skewX=x+a,n.skewY=S+a,n.transformPerspective=M+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[qe]=Co(c)),n.xOffset=n.yOffset=0,n.force3D=en.force3D,n.renderTransform=n.svg?by:Rf?If:Ty,n.uncache=0,n},Co=function(t){return(t=t.split(" "))[0]+" "+t[1]},Aa=function(t,e,n){var i=De(e);return me(parseFloat(e)+parseFloat(Ei(t,"x",n+"px",i)))+i},Ty=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,If(t,e)},Di="0deg",Kr="0px",Ii=") ",If=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,f=n.skewX,d=n.skewY,g=n.scaleX,m=n.scaleY,_=n.transformPerspective,p=n.force3D,x=n.target,S=n.zOrigin,M="",C=p==="auto"&&t&&t!==1||p===!0;if(S&&(u!==Di||h!==Di)){var b=parseFloat(h)*br,E=Math.sin(b),R=Math.cos(b),v;b=parseFloat(u)*br,v=Math.cos(b),o=Aa(x,o,E*v*-S),a=Aa(x,a,-Math.sin(b)*-S),l=Aa(x,l,R*v*-S+S)}_!==Kr&&(M+="perspective("+_+Ii),(i||s)&&(M+="translate("+i+"%, "+s+"%) "),(C||o!==Kr||a!==Kr||l!==Kr)&&(M+=l!==Kr||C?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ii),c!==Di&&(M+="rotate("+c+Ii),h!==Di&&(M+="rotateY("+h+Ii),u!==Di&&(M+="rotateX("+u+Ii),(f!==Di||d!==Di)&&(M+="skew("+f+", "+d+Ii),(g!==1||m!==1)&&(M+="scale("+g+", "+m+Ii),x.style[he]=M||"translate(0, 0)"},by=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,f=n.scaleY,d=n.target,g=n.xOrigin,m=n.yOrigin,_=n.xOffset,p=n.yOffset,x=n.forceCSS,S=parseFloat(o),M=parseFloat(a),C,b,E,R,v;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=br,c*=br,C=Math.cos(l)*u,b=Math.sin(l)*u,E=Math.sin(l-c)*-f,R=Math.cos(l-c)*f,c&&(h*=br,v=Math.tan(c-h),v=Math.sqrt(1+v*v),E*=v,R*=v,h&&(v=Math.tan(h),v=Math.sqrt(1+v*v),C*=v,b*=v)),C=me(C),b=me(b),E=me(E),R=me(R)):(C=u,R=f,b=E=0),(S&&!~(o+"").indexOf("px")||M&&!~(a+"").indexOf("px"))&&(S=Ei(d,"x",o,"px"),M=Ei(d,"y",a,"px")),(g||m||_||p)&&(S=me(S+g-(g*C+m*E)+_),M=me(M+m-(g*b+m*R)+p)),(i||s)&&(v=d.getBBox(),S=me(S+i/100*v.width),M=me(M+s/100*v.height)),v="matrix("+C+","+b+","+E+","+R+","+S+","+M+")",d.setAttribute("transform",v),x&&(d.style[he]=v)},wy=function(t,e,n,i,s){var o=360,a=Ee(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Fi:1),c=l-i,h=i+c+"deg",u,f;return a&&(u=s.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*Fh)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*Fh)%o-~~(c/o)*o)),t._pt=f=new Xe(t._pt,e,n,i,c,ly),f.e=h,f.u="deg",t._props.push(n),f},Gh=function(t,e){for(var n in e)t[n]=e[n];return t},Ay=function(t,e,n){var i=Gh({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,f,d,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[he]=e,a=vs(n,1),Si(n,he),n.setAttribute("transform",c)):(c=getComputedStyle(n)[he],o[he]=e,a=vs(n,1),o[he]=c);for(l in ti)c=i[l],h=a[l],c!==h&&s.indexOf(l)<0&&(d=De(c),g=De(h),u=d!==g?Ei(n,l,c,g):parseFloat(c),f=parseFloat(h),t._pt=new Xe(t._pt,a,l,u,f-u,Tl),t._pt.u=g||0,t._props.push(l));Gh(a,i)};We("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});Ro[t>1?"border"+r:r]=function(a,l,c,h,u){var f,d;if(arguments.length<4)return f=o.map(function(g){return qn(a,g,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(h+"").split(" "),d={},o.forEach(function(g,m){return d[g]=f[m]=f[m]||f[(m-1)/2|0]}),a.init(l,d,u)}});var Uf={name:"css",register:wl,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,f,d,g,m,_,p,x,S,M,C,b,E,R,v;ec||wl(),this.styles=this.styles||Af(t),R=this.styles.props,this.tween=n;for(m in e)if(m!=="autoRound"&&(h=e[m],!(je[m]&&gf(m,e,n,i,t,s)))){if(d=typeof h,g=Ro[m],d==="function"&&(h=h.call(n,i,t,s),d=typeof h),d==="string"&&~h.indexOf("random(")&&(h=ds(h)),g)g(this,t,m,h,n)&&(E=1);else if(m.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(m)+"").trim(),h+="",yi.lastIndex=0,yi.test(c)||(_=De(c),p=De(h),p?_!==p&&(c=Ei(t,m,c,p)+p):_&&(h+=_)),this.add(a,"setProperty",c,h,i,s,0,0,m),o.push(m),R.push(m,0,a[m]);else if(d!=="undefined"){if(l&&m in l?(c=typeof l[m]=="function"?l[m].call(n,i,t,s):l[m],Ee(c)&&~c.indexOf("random(")&&(c=ds(c)),De(c+"")||c==="auto"||(c+=en.units[m]||De(qn(t,m))||""),(c+"").charAt(1)==="="&&(c=qn(t,m))):c=qn(t,m),f=parseFloat(c),x=d==="string"&&h.charAt(1)==="="&&h.substr(0,2),x&&(h=h.substr(2)),u=parseFloat(h),m in Un&&(m==="autoAlpha"&&(f===1&&qn(t,"visibility")==="hidden"&&u&&(f=0),R.push("visibility",0,a.visibility),_i(this,a,"visibility",f?"inherit":"hidden",u?"inherit":"hidden",!u)),m!=="scale"&&m!=="transform"&&(m=Un[m],~m.indexOf(",")&&(m=m.split(",")[0]))),S=m in ti,S){if(this.styles.save(m),v=h,d==="string"&&h.substring(0,6)==="var(--"){if(h=tn(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var y=t.style.perspective;t.style.perspective=h,h=tn(t,"perspective"),y?t.style.perspective=y:Si(t,"perspective")}u=parseFloat(h)}if(M||(C=t._gsap,C.renderTransform&&!e.parseTransform||vs(t,e.parseTransform),b=e.smoothOrigin!==!1&&C.smooth,M=this._pt=new Xe(this._pt,a,he,0,1,C.renderTransform,C,0,-1),M.dep=1),m==="scale")this._pt=new Xe(this._pt,C,"scaleY",C.scaleY,(x?Er(C.scaleY,x+u):u)-C.scaleY||0,Tl),this._pt.u=0,o.push("scaleY",m),m+="X";else if(m==="transformOrigin"){R.push(qe,0,a[qe]),h=Sy(h),C.svg?Al(t,h,0,b,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==C.zOrigin&&_i(this,C,"zOrigin",C.zOrigin,p),_i(this,a,m,Co(c),Co(h)));continue}else if(m==="svgOrigin"){Al(t,h,1,b,0,this);continue}else if(m in Lf){wy(this,C,m,f,x?Er(f,x+h):h);continue}else if(m==="smoothOrigin"){_i(this,C,"smooth",C.smooth,h);continue}else if(m==="force3D"){C[m]=h;continue}else if(m==="transform"){Ay(this,h,t);continue}}else m in a||(m=Fr(m)||m);if(S||(u||u===0)&&(f||f===0)&&!ay.test(h)&&m in a)_=(c+"").substr((f+"").length),u||(u=0),p=De(h)||(m in en.units?en.units[m]:_),_!==p&&(f=Ei(t,m,c,p)),this._pt=new Xe(this._pt,S?C:a,m,f,(x?Er(f,x+u):u)-f,!S&&(p==="px"||m==="zIndex")&&e.autoRound!==!1?uy:Tl),this._pt.u=p||0,S&&v!==h?(this._pt.b=c,this._pt.e=v,this._pt.r=hy):_!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=cy);else if(m in a)My.call(this,t,m,c,x?x+h:h);else if(m in t)this.add(t,m,c||t[m],x?x+h:h,i,s);else if(m!=="parseTransform"){Xl(m,h);continue}S||(m in a?R.push(m,0,a[m]):typeof t[m]=="function"?R.push(m,2,t[m]()):R.push(m,1,c||t[m])),o.push(m)}}E&&Sf(this)},render:function(t,e){if(e.tween._time||!nc())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:qn,aliases:Un,getSetter:function(t,e,n){var i=Un[e];return i&&i.indexOf(",")<0&&(e=i),e in ti&&e!==qe&&(t._gsap.x||qn(t,"x"))?n&&Nh===n?e==="scale"?my:py:(Nh=n||{})&&(e==="scale"?_y:gy):t.style&&!Hl(t.style[e])?fy:~e.indexOf("-")?dy:Ql(t,e)},core:{_removeProperty:Si,_getMatrix:rc}};Ye.utils.checkPrefix=Fr;Ye.core.getStyleSaver=Af;(function(r,t,e,n){var i=We(r+","+t+","+e,function(s){ti[s]=1});We(t,function(s){en.units[s]="deg",Lf[s]=1}),Un[i[13]]=r+","+t,We(n,function(s){var o=s.split(":");Un[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");We("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){en.units[r]="px"});Ye.registerPlugin(Uf);var Cn=Ye.registerPlugin(Uf)||Ye;Cn.core.Tween;var Wh="1.3.32";function Nf(r,t,e){return Math.max(r,Math.min(t,e))}function Ry(r,t,e){return(1-e)*r+e*t}function Cy(r,t,e,n){return Ry(r,t,1-Math.exp(-e*n))}function Xh(r,t){return(r%t+t)%t}const Py=.05;var Ly=class{constructor(){L(this,"isRunning",!1);L(this,"value",0);L(this,"from",0);L(this,"to",0);L(this,"currentTime",0);L(this,"lerp");L(this,"duration");L(this,"easing");L(this,"onUpdate")}advance(r){var e;if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=r;const n=Nf(0,this.currentTime/this.duration,1);t=n>=1;const i=t?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=Cy(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<Py&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),(e=this.onUpdate)==null||e.call(this,this.value,t)}stop(){this.isRunning=!1}fromTo(r,t,{lerp:e,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s==null||s(),this.onUpdate=o}};function Dy(r,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,r.apply(this,n)},t)}}var Iy=class{constructor(r,t,{autoResize:e=!0,debounce:n=250}={}){L(this,"wrapper");L(this,"content");L(this,"width",0);L(this,"height",0);L(this,"scrollHeight",0);L(this,"scrollWidth",0);L(this,"debouncedResize");L(this,"wrapperResizeObserver");L(this,"contentResizeObserver");L(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});L(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});L(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=t,e&&(this.debouncedResize=Dy(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,t;(r=this.wrapperResizeObserver)==null||r.disconnect(),(t=this.contentResizeObserver)==null||t.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Ff=class{constructor(){L(this,"events",{})}emit(r,...t){var n;const e=this.events[r]||[];for(let i=0,s=e.length;i<s;i++)(n=e[i])==null||n.call(e,...t)}on(r,t){return this.events[r]?this.events[r].push(t):this.events[r]=[t],()=>{var e;this.events[r]=(e=this.events[r])==null?void 0:e.filter(n=>t!==n)}}off(r,t){var e;this.events[r]=(e=this.events[r])==null?void 0:e.filter(n=>t!==n)}destroy(){this.events={}}};const qh=40,Uy=.875,Ny=new Set(["button","checkbox","image","reset","submit"]);function Fy(r,t){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&Ny.has(r.type)?t===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function Oy({key:r,shiftKey:t},e,n,i){if(t&&r!==" ")return;const s=e*Uy;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:qh};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:qh,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-s};if(r==="PageDown")return{deltaX:0,deltaY:s};if(r===" ")return{deltaX:0,deltaY:t?-s:s};if(r==="Home")return{deltaX:0,deltaY:-n};if(r==="End")return{deltaX:0,deltaY:i-n}}const By=100/6,ui={passive:!1};function Yh(r,t){return r===1?By:r===2?t:1}var zy=class{constructor(r,t={wheelMultiplier:1,touchMultiplier:1}){L(this,"element");L(this,"options");L(this,"touchStart",{x:0,y:0});L(this,"lastDelta",{x:0,y:0});L(this,"window",{width:0,height:0});L(this,"emitter",new Ff);L(this,"onTouchStart",r=>{const{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});L(this,"onTouchMove",r=>{const{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});L(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});L(this,"onWheel",r=>{const{deltaMode:t}=r;let{deltaX:e,deltaY:n}=r;const i=Yh(t,this.window.width),s=Yh(t,this.window.height);e*=i,n*=s,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:r})});L(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,ui),this.element.addEventListener("touchstart",this.onTouchStart,ui),this.element.addEventListener("touchmove",this.onTouchMove,ui),this.element.addEventListener("touchend",this.onTouchEnd,ui)}on(r,t){return this.emitter.on(r,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,ui),this.element.removeEventListener("touchstart",this.onTouchStart,ui),this.element.removeEventListener("touchmove",this.onTouchMove,ui),this.element.removeEventListener("touchend",this.onTouchEnd,ui)}};const $h=r=>Math.min(1,1.001-2**(-10*r)),Zr=new WeakMap;var ky=class Of{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:d=f==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:m=1,autoResize:_=!0,prevent:p,virtualScroll:x,overscroll:S=!0,autoRaf:M=!1,anchors:C=!1,autoToggle:b=!1,allowNestedScroll:E=!1,__experimental__naiveDimensions:R=!1,naiveDimensions:v=R,stopInertiaOnNavigate:y=!1,respectReducedMotion:A=!0,smoothKeyboard:D=!1}={}){L(this,"_isScrolling",!1);L(this,"_isStopped",!1);L(this,"_isLocked",!1);L(this,"_isManuallyLocked",!1);L(this,"_preventNextNativeScrollEvent",!1);L(this,"_resetVelocityTimeout",null);L(this,"_rafId",null);L(this,"_isDraggingSelection",!1);L(this,"_pressedNode",null);L(this,"nestedInstances",new Set);L(this,"_nestedSweepFrame",0);L(this,"_adopter",null);L(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));L(this,"isTouching");L(this,"isIos");L(this,"time",0);L(this,"userData",{});L(this,"lastVelocity",0);L(this,"velocity",0);L(this,"direction",0);L(this,"options");L(this,"targetScroll");L(this,"animatedScroll");L(this,"animate",new Ly);L(this,"emitter",new Ff);L(this,"dimensions");L(this,"virtualScroll");L(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});L(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});L(this,"onTransitionEnd",t=>{var e;(e=t.propertyName)!=null&&e.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});L(this,"onClick",t=>{const e=t.composedPath().flatMap(i=>{if(!(i instanceof HTMLAnchorElement&&i.href))return[];try{return[new URL(i.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){const i=e.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){const s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=i,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,s);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});L(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});L(this,"onPress",t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))});L(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});L(this,"onKeyDown",t=>{var s;if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(Fy(e[0],t.key))return;const n=(s=this._pressedNode)==null?void 0:s.deref();if(e[0]===document.body&&(n!=null&&n.isConnected)){e=[];for(let o=n;o;o=o.parentNode??o.host??null)e.push(o)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;const i=Oy(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Xh(this.targetScroll,this.limit):this.targetScroll,this.limit);i&&this.onVirtualScroll({...i,event:t},e)});L(this,"onVirtualScroll",(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;const{deltaX:n,deltaY:i,event:s}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:i,event:s}),s.ctrlKey||s.lenisStopPropagation)return;const o=s.type.includes("touch"),a=s.type.includes("wheel"),l=s.type==="keydown";if(o&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";const c=n===0&&i===0;if(this.options.syncTouch&&o&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}const h=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&n===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;const f=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;const d=e.slice(0,e.indexOf(this.rootElement)),g=this.options.prevent,m=b=>{var E,R,v,y,A,D;return typeof g=="function"&&(g==null?void 0:g(b))||((E=b.hasAttribute)==null?void 0:E.call(b,"data-lenis-prevent"))||f==="vertical"&&((R=b.hasAttribute)==null?void 0:R.call(b,"data-lenis-prevent-vertical"))||f==="horizontal"&&((v=b.hasAttribute)==null?void 0:v.call(b,"data-lenis-prevent-horizontal"))||o&&((y=b.hasAttribute)==null?void 0:y.call(b,"data-lenis-prevent-touch"))||a&&((A=b.hasAttribute)==null?void 0:A.call(b,"data-lenis-prevent-wheel"))||l&&((D=b.hasAttribute)==null?void 0:D.call(b,"data-lenis-prevent-keyboard"))},_=d.find(b=>b instanceof HTMLElement&&(m(b)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(b,{deltaX:n,deltaY:i})));if(_){u&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!d.slice(d.indexOf(_)).some(b=>b instanceof HTMLElement&&m(b))&&this.isNestedAdoptable(_)&&this.adoptNestedScroller(_,t);return}if(h)return;const p=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,x=!p&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!x){s.cancelable&&s.preventDefault();return}if(!p){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let S=i;this.options.gestureOrientation==="both"?S=Math.abs(i)>Math.abs(n)?i:n:this.options.gestureOrientation==="horizontal"&&(S=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?S:i)>0||this.animatedScroll===this.limit&&(this._adopter?S:i)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();const M=o&&this.options.syncTouch,C=o&&s.type==="touchend";C&&(S=Math.sign(S)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+S,{programmatic:!1,...M?{lerp:C?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});L(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});L(this,"raf",t=>{const e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Wh,window.lenis||(window.lenis={}),window.lenis.version=Wh,f==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=$h:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:d,orientation:f,touchMultiplier:g,wheelMultiplier:m,autoResize:_,prevent:p,virtualScroll:x,overscroll:S,autoRaf:M,anchors:C,autoToggle:b,allowNestedScroll:E,naiveDimensions:v,stopInertiaOnNavigate:y,respectReducedMotion:A,smoothKeyboard:D},this.dimensions=new Iy(t,e,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new zy(n,{touchMultiplier:g,wheelMultiplier:m}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Zr.set(this.rootElement,this)}static get(t){return Zr.get(t)}destroy(){for(const t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Zr.get(this.rootElement)===this&&Zr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){const t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){const e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;const n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;const i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;const s=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(s?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let d=t,g=e;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let m=null;if(typeof d=="string"?(m=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),m||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(m=d),m){if(this.options.wrapper!==window){const C=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?C.left:C.top}const _=m.getBoundingClientRect(),p=getComputedStyle(m),x=this.isHorizontal?Number.parseFloat(p.scrollMarginLeft):Number.parseFloat(p.scrollMarginTop),S=getComputedStyle(this.rootElement),M=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);d=(this.isHorizontal?_.left:_.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(M)?0:M)}}if(typeof d=="number"){if(d+=g,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;const m=d-this.animatedScroll;m>this.limit/2?d-=this.limit:m<-this.limit/2&&(d+=this.limit)}}else d=Nf(0,d,this.limit);if(d===this.targetScroll){c==null||c(this),h==null||h(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h==null||h(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=d),typeof a=="number"&&typeof l!="function"?l=$h:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,d,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c==null||c(this)},onUpdate:(m,_)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=m-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=m,this.setScroll(this.scroll),s&&(this.targetScroll=m),_||this.emit(),_&&(this.internalReset(),this.emit(),h==null||h(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Zr.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){var c;const n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!s?"horizontal":"vertical",a=(c=window.lenis)==null?void 0:c.horizontal,l=new Of({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){const i=Date.now();t._lenis||(t._lenis={});const s=t._lenis;let o,a,l,c,h,u,f,d,g,m;if(i-(s.time??0)>2e3){s.time=Date.now();const E=window.getComputedStyle(t);if(s.computedStyle=E,o=["auto","overlay","scroll"].includes(E.overflowX),a=["auto","overlay","scroll"].includes(E.overflowY),h=["auto"].includes(E.overscrollBehaviorX),u=["auto"].includes(E.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;f=t.scrollWidth,d=t.scrollHeight,g=t.clientWidth,m=t.clientHeight,l=f>g,c=d>m,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=f,s.scrollHeight=d,s.clientWidth=g,s.clientHeight=m,s.hasOverscrollBehaviorX=h,s.hasOverscrollBehaviorY=u}else l=s.isScrollableX,c=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,f=s.scrollWidth,d=s.scrollHeight,g=s.clientWidth,m=s.clientHeight,h=s.hasOverscrollBehaviorX,u=s.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;const _=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";let p,x,S,M,C,b;if(_==="horizontal")p=Math.round(t.scrollLeft),x=f-g,S=e,M=o,C=l,b=h;else if(_==="vertical")p=Math.round(t.scrollTop),x=d-m,S=n,M=a,C=c,b=u;else return!1;return!b&&(p>=x||p<=0)?!0:(S>0?p<x:p>0)&&M&&C}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Xh(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(const t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};function Vy(r=document){xs()||r.querySelectorAll("[data-magnetic]").forEach(t=>{if(t._mag)return;t._mag=!0;const e=Cn.quickTo(t,"x",{duration:.7,ease:"power3.out"}),n=Cn.quickTo(t,"y",{duration:.7,ease:"power3.out"});t.addEventListener("pointermove",i=>{const s=t.getBoundingClientRect();e((i.clientX-(s.left+s.width/2))*.28),n((i.clientY-(s.top+s.height/2))*.36)}),t.addEventListener("pointerleave",()=>{e(0),n(0)})})}function Hy(r){const t=r.textContent??"";r.textContent="";const e=[];for(const n of t){const i=document.createElement("span");i.className="char-mask",i.setAttribute("aria-hidden","true");const s=document.createElement("span");s.className="char",s.textContent=n,i.appendChild(s),r.appendChild(i),e.push(s)}return e}function Gy(r,t,e=.965){r.style.fontSize="100px";const n=t.getBoundingClientRect().width;n>0&&(r.style.fontSize=`${100*window.innerWidth*e/n}px`)}class Wy{constructor(t,e){L(this,"shop");L(this,"showroom");L(this,"root",document.getElementById("site"));L(this,"word",document.getElementById("hero-word"));L(this,"wordWrap",this.word.parentElement);L(this,"chars",[]);L(this,"lenis",null);L(this,"intro",null);L(this,"revealTl",null);L(this,"openOverlay",null);L(this,"lastFocus",null);this.audio=t,this.cursor=e}async init(){history.scrollRestoration="manual",window.scrollTo(0,0),this.chars=Hy(this.word),this.setHeroHidden(),"fonts"in document&&await Promise.race([document.fonts.ready,new Promise(t=>setTimeout(t,1500))]),this.fit(),new ResizeObserver(()=>this.fit()).observe(document.documentElement),this.bindSound(),this.bindNavigation(),this.bindOverlays(),this.bindReveals(),this.bindActions(),In()||Vy(),this.initScroll(),this.startIntro(),this.showroom=new lx,this.shop=new Jv(this.showroom,()=>this.open("bag",document.getElementById("add")),()=>{this.closeOverlay(),this.scrollTo("#collection")}),Qv(t=>this.scrollTo(t))}startIntro(){var t;this.root.inert=!0,this.root.classList.add("is-prereveal"),this.setHeroHidden(),(t=this.lenis)==null||t.stop(),this.intro=new Fu({audio:this.audio,cursor:this.cursor},{onBreak:({instant:e})=>this.playReveal(e),onComplete:()=>this.onIntroComplete()}),this.intro.start()}setHeroHidden(){Cn.set(this.chars,{yPercent:118}),Cn.set("[data-hero-meta]",{opacity:0,y:14})}playReveal(t){var i;(i=this.revealTl)==null||i.kill();const e=Cn.timeline(),n=t?0:.28;if(In()){Cn.set(this.chars,{yPercent:0}),Cn.set("[data-hero-meta]",{opacity:1,y:0});return}e.to(this.chars,{yPercent:0,duration:t?.7:1.32,ease:"expo.out",stagger:t?.04:.075},n),e.to("[data-hero-meta]",{opacity:1,y:0,duration:1.2,ease:"power3.out",stagger:.09},n+(t?.3:1)),this.revealTl=e}onIntroComplete(){var t,e;this.intro=null,this.showroom.reveal(),this.root.inert=!1,this.root.classList.remove("is-prereveal"),(t=this.lenis)==null||t.start(),(e=this.revealTl)==null||e.progress(1)}replay(){var t;this.intro||(this.closeOverlay(!0),this.showroom.reset(),(t=this.lenis)==null||t.scrollTo(0,{immediate:!0,force:!0}),window.scrollTo(0,0),this.startIntro())}fit(){Gy(this.wordWrap,this.word,.968)}initScroll(){In()||(this.lenis=new ky({lerp:.085,wheelMultiplier:.95,smoothWheel:!0}),Cn.ticker.add(t=>{var e;return(e=this.lenis)==null?void 0:e.raf(t*1e3)}),Cn.ticker.lagSmoothing(0))}scrollTo(t){var e;this.lenis?this.lenis.scrollTo(t,{duration:1.25,easing:n=>1-Math.pow(1-n,4)}):typeof t=="number"?window.scrollTo({top:t}):(e=document.querySelector(t))==null||e.scrollIntoView()}bindSound(){const t=document.getElementById("sound-toggle");this.audio.onChange(e=>{t.setAttribute("aria-pressed",String(e)),t.setAttribute("aria-label",e?"Sound on":"Sound off"),document.querySelectorAll("[data-sound-state]").forEach(n=>n.textContent=e?"On":"Off")}),t.addEventListener("click",()=>this.audio.toggle())}bindNavigation(){document.querySelectorAll("a[data-nav-link]").forEach(t=>{t.addEventListener("click",e=>{const n=t.getAttribute("href")??"";if(!n.startsWith("#")||!document.querySelector(n))return;e.preventDefault();const s=!!this.openOverlay;this.closeOverlay(),window.setTimeout(()=>this.scrollTo(n),s?380:0)})})}bindActions(){var t,e;(t=document.querySelector('[data-action="replay"]'))==null||t.addEventListener("click",()=>this.replay()),(e=document.querySelector('[data-action="top"]'))==null||e.addEventListener("click",()=>this.scrollTo(0))}open(t,e){var i,s;if(this.openOverlay||this.intro)return;const n=document.getElementById(t);this.lastFocus=e,this.openOverlay=n,this.root.inert=!0,document.documentElement.classList.add("has-overlay"),document.getElementById("veil").hidden=t!=="bag",(i=this.lenis)==null||i.stop(),n.hidden=!1,n.inert=!1,n.offsetWidth,n.classList.add("is-open"),(s=n.querySelector("[data-close]"))==null||s.focus({preventScroll:!0})}bindOverlays(){document.getElementById("menu-toggle").onclick=t=>this.open("menu",t.currentTarget),document.getElementById("bag-toggle").onclick=t=>{this.shop.show(),this.open("bag",t.currentTarget)},document.querySelectorAll(".overlay button[data-close], #veil").forEach(t=>t.onclick=()=>this.closeOverlay()),window.addEventListener("keydown",t=>{if(!this.openOverlay)return;if(t.key==="Escape"){this.closeOverlay();return}if(t.key!=="Tab")return;const e=Array.from(this.openOverlay.querySelectorAll("button:not(:disabled),a[href],input")),n=e[0],i=e[e.length-1];t.shiftKey&&document.activeElement===n&&(t.preventDefault(),i.focus()),!t.shiftKey&&document.activeElement===i&&(t.preventDefault(),n.focus())})}closeOverlay(t=!1){var i,s;const e=this.openOverlay;if(!e)return;this.openOverlay=null,e.classList.remove("is-open"),e.inert=!0,document.getElementById("veil").hidden=!0,document.documentElement.classList.remove("has-overlay"),this.root.inert=!1,(i=this.lenis)==null||i.start();const n=()=>{e.classList.contains("is-open")||(e.hidden=!0)};t||In()?n():window.setTimeout(n,820),(s=this.lastFocus)==null||s.focus({preventScroll:!0})}bindReveals(){const t=new IntersectionObserver(e=>{for(const n of e)n.isIntersecting&&(n.target.classList.add("is-in"),t.unobserve(n.target))},{threshold:.25});document.querySelectorAll(".concept__title, [data-reveal-block]").forEach((e,n)=>{e instanceof HTMLElement&&e.hasAttribute("data-reveal-block")&&(e.style.transitionDelay=`${n%3*.08}s`),t.observe(e)})}}class Xy{constructor(){L(this,"root");L(this,"dot");L(this,"ring");L(this,"x",-100);L(this,"y",-100);L(this,"rx",-100);L(this,"ry",-100);L(this,"visible",!1);L(this,"forced",null);L(this,"raf",0);L(this,"enabled");L(this,"onOver",t=>{var n,i;if(this.forced)return;const e=(i=(n=t.target)==null?void 0:n.closest)==null?void 0:i.call(n,"a, button, [data-cursor], input, label, summary");if(!e)return this.applyState("default");this.applyState(e.dataset.cursor||"link")});L(this,"onMove",t=>{t.pointerType!=="touch"&&(this.x=t.clientX,this.y=t.clientY,this.visible?this.root.classList.contains("is-visible")||this.root.classList.add("is-visible"):(this.rx=this.x,this.ry=this.y,this.visible=!0,this.root.classList.add("is-visible")))});L(this,"onDown",t=>{t.pointerType!=="touch"&&this.root.classList.add("is-down")});L(this,"onUp",()=>this.root.classList.remove("is-down"));L(this,"loop",()=>{this.raf=requestAnimationFrame(this.loop),this.rx+=(this.x-this.rx)*.16,this.ry+=(this.y-this.ry)*.16,this.dot.style.transform=`translate3d(${this.x}px, ${this.y}px, 0)`,this.ring.style.transform=`translate3d(${this.rx}px, ${this.ry}px, 0)`});if(this.enabled=!xs(),this.root=document.createElement("div"),this.root.className="cursor",this.root.setAttribute("aria-hidden","true"),this.root.innerHTML='<span class="cursor__ring"></span><span class="cursor__dot"></span>',this.ring=this.root.querySelector(".cursor__ring"),this.dot=this.root.querySelector(".cursor__dot"),document.body.appendChild(this.root),!this.enabled){this.root.style.display="none";return}document.documentElement.classList.add("has-cursor"),window.addEventListener("pointermove",this.onMove,{passive:!0}),window.addEventListener("pointerdown",this.onDown,{passive:!0}),window.addEventListener("pointerup",this.onUp,{passive:!0}),document.addEventListener("pointerleave",()=>this.root.classList.remove("is-visible")),document.addEventListener("pointerover",this.onOver,{passive:!0}),this.raf=requestAnimationFrame(this.loop)}force(t){this.forced=t,this.applyState(t??"default")}applyState(t){this.root.dataset.state=t}destroy(){cancelAnimationFrame(this.raf),window.removeEventListener("pointermove",this.onMove),this.root.remove()}}Fu.preload().catch(()=>{});const qy=new Gf,Yy=new Xy,$y=new Wy(qy,Yy);$y.init();
