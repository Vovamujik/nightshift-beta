import{$ as e,A as t,B as n,C as r,Ct as i,D as a,Dt as o,E as s,Et as c,F as l,G as u,H as d,I as f,J as p,K as m,L as h,M as g,N as _,O as v,Ot as y,P as b,Q as x,R as S,S as C,St as w,T as ee,Tt as te,U as ne,V as re,W as ie,X as ae,Y as oe,Z as se,_ as ce,_t as le,a as ue,at as de,b as T,bt as E,c as fe,ct as pe,d as me,dt as he,et as D,f as ge,ft as _e,g as ve,gt as ye,h as be,ht as xe,i as Se,it as Ce,j as O,k as we,l as Te,lt as k,m as Ee,mt as A,n as et,nt as tt,o as nt,ot as rt,p as it,pt as at,q as ot,r as st,rt as ct,s as lt,st as ut,t as dt,tt as j,u as ft,ut as pt,v as mt,vt as M,w as ht,wt as gt,x as _t,xt as N,y as vt,yt,z as bt}from"./Vehicle-CdETpYCS.js";import{$ as xt,At as St,B as Ct,Ct as wt,D as P,F as Tt,Fn as Et,H as en,I as tn,It as nn,J as rn,L as an,Mn as F,N as on,Nn as I,O as sn,P as cn,S as ln,Sn as un,T as dn,Tn as fn,Tt as pn,V as mn,W as hn,_t as gn,a as _n,b as vn,bn as yn,c as bn,cn as L,ct as R,dn as xn,dt as z,en as Sn,et as Cn,f as wn,fn as Tn,hn as En,ht as er,i as tr,j as B,jn as nr,kn as rr,l as ir,ln as ar,lt as or,mn as sr,n as cr,o as lr,on as ur,p as V,pn as dr,pt as fr,rt as pr,s as mr,sn as hr,tn as gr,tt as _r,u as vr,un as yr,ut as H,wn as br,x as xr,xn as Sr,y as Cr,z as U}from"./three-DlmMu2O0.js";import{n as wr,o as Tr,s as Er}from"./loaders-CNtnZ8WS.js";import{a as ei,i as ti,n as ni,o as ri,r as ii,s as ai,t as oi}from"./petersburg-BOTsqhpH.js";import{a as si,n as ci,r as li,t as ui}from"./zsd-BvyBmSxn.js";var di=[{id:`dry`,name:`Сухо`,wet:0,cooling:0,rate:0,variation:0},{id:`wet`,name:`После дождя`,wet:.79,cooling:1,rate:0,variation:0},{id:`rain`,name:`Дождь`,wet:1,cooling:2,rate:1,variation:0},{id:`storm`,name:`Ливень`,wet:1,cooling:2.5,rate:1.36,variation:.19},{id:`drizzle`,name:`Морось`,wet:.88,cooling:1.5,rate:.27,variation:.1}],fi=.085,pi=1.55;function mi(e,t,n){let{rate:r,variation:i}=di[e];return i?r+i*(.64*Math.sin(t/163+n*.38)+.36*Math.sin(t/62-n*.81)):r}function hi(e){return .69+.31*Math.min(1,e)+.17*Math.max(0,e-1)}function gi(e){return 1.46-.31*e}var _i=[`Low`,`Medium`,`High`,`Ultra`,`Cinematic`],vi=[{id:`eco`,name:`Экономия  ·  30 FPS`,fps:30,pixels:144e4},{id:`balanced`,name:`Баланс  ·  60 FPS`,fps:60,pixels:2304e3},{id:`full`,name:`Без лимита`,fps:0,pixels:45e5}],yi=di.map(e=>e.name),bi=[`23:00`,`02:00`,`05:00`,`21:00`],xi=[{resolution:.66,mirror:192,hz:9,bloom:0,ssr:0,ao:0,blur:0},{resolution:.8,mirror:288,hz:13,bloom:1,ssr:0,ao:0,blur:3},{resolution:1,mirror:384,hz:20,bloom:1,ssr:8,ao:4,blur:5},{resolution:1,mirror:512,hz:25,bloom:2,ssr:14,ao:6,blur:7},{resolution:1.2,mirror:672,hz:30,bloom:2,ssr:22,ao:10,blur:9}],Si={origin:0,quality:2,power:1,dynamic:!0,hands:!0,chase:!1,brightness:1,exposure:0,contrast:1,weather:di.findIndex(e=>e.id===`storm`),hour:0,traffic:`Adaptive`,mode:`Comfort`,m1:`Sport`,m2:`Sport Plus`,fov:57,height:0,reach:0,volume:.8,music:!1,musicVolume:.5,sensitivity:1,motion:1,steeringScale:1,centering:i.centering,gapAssist:!0,modeBeforePreset:null};function Ci(e,t){if(t===`M1`||t===`M2`){let n=e.modeBeforePreset??e.mode,r=t===`M1`?e.m1:e.m2;e.mode=e.mode===r?n:r,e.modeBeforePreset=e.mode===n?null:n}else e.mode=t,e.modeBeforePreset=null;return e.mode}var wi=`nightshift.settings.2`;function Ti(){let e={...Si};try{let t=JSON.parse(localStorage.getItem(wi)??`{}`)??{},n={origin:[0,yt.length-1],quality:[0,4],power:[0,vi.length-1],brightness:[.25,1.35],exposure:[-1.5,1.5],contrast:[.5,1.5],weather:[0,di.length-1],hour:[0,3],fov:[43,76],height:[-.055,.055],reach:[-.085,.06],volume:[0,1],musicVolume:[0,1],sensitivity:[.35,2.25],motion:[0,1.5],steeringScale:[.75,1.15],centering:[0,1]};for(let r of Object.keys(n))Number.isFinite(t[r])&&(e[r]=x(t[r],n[r][0],n[r][1]));for(let t of[`origin`,`quality`,`power`,`weather`,`hour`])e[t]=Math.round(e[t]);y.includes(t.traffic)&&(e.traffic=t.traffic);for(let n of[`mode`,`m1`,`m2`])w.includes(t[n])&&(e[n]=t[n]);(e.mode===e.m1||e.mode===e.m2)&&t.modeBeforePreset!==e.mode&&w.includes(t.modeBeforePreset)&&(e.modeBeforePreset=t.modeBeforePreset),typeof t.dynamic==`boolean`&&(e.dynamic=t.dynamic),typeof t.gapAssist==`boolean`&&(e.gapAssist=t.gapAssist),typeof t.chase==`boolean`&&(e.chase=t.chase),typeof t.hands==`boolean`&&(e.hands=t.hands),typeof t.music==`boolean`&&(e.music=t.music)}catch{}return e}var Ei=new WeakMap;function ea(e=``){let t=Ti();if(!e)return t;let n=new URLSearchParams(e),r={origin:yt.findIndex(e=>e.id===n.get(`start`)),hour:bi.findIndex(e=>e.slice(0,2)===n.get(`time`)),weather:di.findIndex(e=>e.id===n.get(`weather`)),power:vi.findIndex(e=>e.id===n.get(`power`))},i=[`free`,`light`,`heavy`,`adaptive`].findIndex(e=>e===n.get(`traffic`)),a={};i>=0&&(a.traffic=t.traffic=y[i]);for(let e of[`origin`,`hour`,`weather`,`power`])r[e]>=0&&(a[e]=t[e]=r[e]);for(let e of[`centering`,`steeringScale`]){let r=n.get(e);if(!r||!/^\d{1,3}$/.test(r))continue;let i=Number(r);(e===`centering`?i<=100:i>=75&&i<=115)&&(a[e]=t[e]=i/100)}let o=n.get(`gapAssist`);return(o===`on`||o===`off`)&&(a.gapAssist=t.gapAssist=o===`on`),Object.keys(a).length&&Ei.set(t,a),t}function ta(e){let t=Ei.get(e),n={...e};if(t){let r=Ti(),i=i=>{e[i]===t[i]?n[i]=r[i]:delete t[i]};for(let e of Object.keys(t))i(e)}try{return localStorage.setItem(wi,JSON.stringify(n)),!0}catch{return!1}}var na=class{seconds=0;frames=0;physics=0;calls=0;tris=0;panel=document.createElement(`pre`);constructor(){this.panel.id=`telemetry`,this.panel.hidden=!0,document.body.appendChild(this.panel)}toggle(){this.panel.hidden=!this.panel.hidden}update(e,t,n,r,i,a){let o=e.gpu.info.render;if(this.seconds+=i,this.frames++,this.physics+=a,this.calls+=o.calls,this.tris+=o.triangles,this.seconds<.45)return;let s=this.frames;this.panel.hidden||(this.panel.textContent=[`NIGHTSHIFT     /     `+_i[n],(s/this.seconds).toFixed(1)+` fps   `+(1e3*this.seconds/s).toFixed(2)+` ms`,e.width+`×`+e.height+`   Мир `+e.post.world.width+`×`+e.post.world.height,Math.round(this.calls/s)+` вызовов   `+Math.round(this.tris/s/1e3)+` тыс. треугольников`,`Физика 120 Гц   `+(this.physics/s).toFixed(2)+` мс`,`Машин `+r+`   `+(t.s/1e3).toFixed(3)+` км`,(t.speed*3.6).toFixed(1)+` км/ч   `+Math.round(t.rpm)+` об/мин`].join(`
`)),this.frames=this.seconds=this.physics=this.calls=this.tris=0}},ra=[800,1280,2e3,2880,3840,4800,6e3],ia=[...ra.map(e=>`s58-`+e),`overrun`,`cruise`,`mechanical`,`start`,`check`,`shift`,`puff`,`road`,`tread`,`spray`,`rain`,`skid`,`crunch`,`tick`,`tock`,`press`,`sweep`,`return`],aa=(e=0)=>Math.min(1,Math.max(0,+e)),oa=(e,t,n)=>aa((n-e)/(t-e)),sa=new WeakMap;function ca(e,t,n,r=.035){sa.get(e)!==t&&(e.setTargetAtTime(t,n,r),sa.set(e,t))}function la(e,t=0){let n=e.context.createGain();return n.gain.value=t,n.connect(e),n}function ua(e,t,n,r=-2){let i=e.context.createBiquadFilter();return i.type=t,i.frequency.value=n,i.Q.value=r,i.connect(e),i}function da(e,t){let n=e.context.createStereoPanner();return n.pan.value=t,n.connect(e),n}function fa(e){let t=e.createBuffer(2,e.sampleRate*3,e.sampleRate),n=1736;for(let e=0;e<t.numberOfChannels;e++){let r=t.getChannelData(e);for(let e=0;e<r.length;e++)n=Math.imul(1664525,n)+0x3c6ef35f|0,r[e]=n/0x80000000}return t}var pa=class{gain;rate;constructor(e,t,n,r=0,i=1){let a=la(e),o=e.context.createBufferSource();this.gain=a.gain,this.rate=o.playbackRate,this.rate.value=i,t&&(o.buffer=t,o.loop=!0,o.connect(a),o.start(n,r*t.duration))}update(e,t,n,r=.035){ca(this.gain,t,e,r),ca(this.rate,n,e,r)}};function ma(e,t,n,r,i=1){if(!t||r<=0)return;let a=e.context.createBufferSource();return a.buffer=t,a.playbackRate.value=i,a.connect(la(e,r)),a.start(n),a}function ha(e,t,n,r,i){let a=e.context.createOscillator(),o=la(e);a.connect(o),a.frequency.setValueAtTime(r,t),a.frequency.exponentialRampToValueAtTime(r*.38,t+i),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(n,t+.004),o.gain.exponentialRampToValueAtTime(1e-4,t+i),a.start(t),a.stop(t+i)}function ga(e,t){function n(n,r,i,a,o=0,s=0){let c=t+o,l=c+i,u=Math.min(c+a*5,t+1.69),d=e.context.createOscillator(),f=la(e);d.frequency.setValueAtTime(n+s,c),s&&d.frequency.setTargetAtTime(n,c+.027,.046),f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(r*.7,c+i*.27),f.gain.linearRampToValueAtTime(r,l),f.gain.setTargetAtTime(0,l,a);let p=u-Math.min(a*.95,.34);f.gain.setValueAtTime(r*Math.exp((l-p)/a),p),f.gain.exponentialRampToValueAtTime(1e-5,u),d.connect(f),d.start(c),d.stop(u)}n(440,.186,.062,.426),n(293.66,.092,.119,.39,0,-1.6),n(587.33,.14,.061,.19,0,3.2),n(587.33,.044,.109,.39,0,-3.2),n(220,.019,.042,.097),n(880,.028,.038,.132),n(1174.66,.026,.035,.159),n(1760,.009,.028,.16),n(2349.32,.005,.044,.24),n(369.99,.247,.086,.331,.327,1.25),n(185,.022,.067,.163,.332),n(739.98,.005,.053,.141,.332)}function _a(e,t){let n=e.sampleRate,r=e.createBuffer(1,Math.ceil(n*.162),n),i=r.getChannelData(0),a=-Math.expm1(-2*Math.PI*(t?2140:1550)/n),o=-Math.expm1(-2*Math.PI*185/n),s=0,c=0,l=t?2527:113;for(let e=0;e<i.length;e++){l=Math.imul(1664525,l)+0x3c6ef35f|0,s+=(l/0x80000000-s)*a,c+=(s-c)*o;let r=e/n,u=2*Math.PI*r,d=(s-c)*1.32*Math.exp(-r*91),f=.37*Math.sin(u*164)*Math.exp(-r*74)+.17*Math.sin(u*354)*Math.exp(-r*152),p=.56*Math.sin(u*(t?86:68)+.91*(1-Math.exp(-r*230)))*Math.exp(-r*38),m=.185*Math.sin(u*237)*(1-Math.exp(-r*93))*Math.exp(-r*33);i[e]=(d+f+p+m)*(1-Math.exp(-r*1100))*(1-oa(.12,.162,r))}return r}var va=class{axles;previous=NaN;constructor(e){this.axles=[!0,!1].map(t=>({front:t,distance:gt(t),position:NaN,pan:da(e,0),buffer:_a(e.context,t)}))}reset(){this.previous=NaN}update(e,t,n,r,i){let a=e-this.previous,o=a>0&&a<.125&&Math.abs(n)>2,s=oa(2,73,Math.abs(n));this.previous=e;for(let n of this.axles){let c=t+n.distance*Math.cos(r),l=o&&xe(n.position,c);if(n.position=c,!l)continue;let u=e+Math.max(0,1/30-a*(1-l.phase)),d=l.strength*(n.front?.297:.251),f=.91+.14*s+.079*ye(l.index+791),p=Math.sin(i)*(n.front?-.55:.47);ca(n.pan.pan,p,e,.009),ma(n.pan,n.buffer,u,d*Math.sqrt(s),f)}}};function ya(e,t){let n=ra[t],r=ra[t+Math.sign(e-n)];if(!r||r===n)return 1;let i=1-aa(Math.log(e/n)/Math.log(r/n));return i*(1+.26*(1-i))}var ba=class{bus;bank;bands;coast;cruise;intake;mechanical;turbo;intakeFrequency;turboFrequency;engine;fired;pulse;wastegate;running=!1;gear=0;started=-100;gasMemory=0;lastPuff=-100;previous=0;starter;constructor(e,t,n,r){this.bus=e,this.bank=t,this.engine=ua(e,`lowpass`,1450),this.bands=ra.map(e=>new pa(this.engine,t.get(`s58-`+e),r,0,800/e)),this.coast=new pa(this.engine,t.get(`overrun`),r,0,800/2400),this.cruise=new pa(this.engine,t.get(`cruise`),r,0,800/4800);let i=e.context;this.fired=i.createOscillator();let a=new Float32Array(26);a[3]=.57,a[6]=.98,a[9]=.36,a[12]=.34,a[15]=.15,a[18]=.24,a[24]=.08,this.fired.setPeriodicWave(i.createPeriodicWave(new Float32Array(a.length),a)),this.fired.frequency.value=800/120;let o=la(this.engine);this.fired.connect(o),this.pulse=o.gain,this.fired.start(r);let s=ua(this.engine,`bandpass`,490,1.7);this.intake=new pa(s,n,r,.11),this.mechanical=new pa(this.engine,t.get(`mechanical`),r),this.intakeFrequency=s.frequency;let c=ua(da(e,.19),`bandpass`,1200,24);this.turbo=new pa(c,n,r,.78),this.turboFrequency=c.frequency,this.wastegate=la(ua(da(e,.21),`bandpass`,2440,1.8))}update(e,t){let n=Math.max(0,e-this.previous);this.previous=e;let r=aa(t.throttle),i=aa(t.boost??r),a=!t.mode||t.mode===`Comfort`?0:t.mode===`Sport`?.5:1;t.running!==this.running&&(this.running=t.running,t.running?(this.started=e,this.starter=ma(this.engine,this.bank.get(`start`),e,.62)):(this.starter?.stop(e+.01),this.starter=void 0,ha(this.bus,e,.083,88,.18),ma(this.engine,this.bank.get(`puff`),e,.12,.73)));let o=e-this.started,s=this.running?oa(.31,.76,o):0,c=Math.max(280,t.rpm),l=oa(750,7200,c),u=(.65*r+.35*i)*(t.shifting?.29:1),d=s*((t.limiter||c>7140)&&Math.sin(e*92)>0?.35:1)*(.36+.055*l+u*.42)*(.93+.14*a),f=d*(1-.5*oa(1100,2e3,c)*(1-u)),p=d*oa(800,2e3,c)*(1-u),m=oa(2800,4300,c),h=(3.4*Math.sin(e*5.2)+2.4*Math.sin(e*12.63))*oa(1550,900,c),g=this.running?c+h:800;for(let t=0;t<this.bands.length;t++)this.bands[t].update(e,f*ya(c,t),g/ra[t],.021);if(this.coast.update(e,p*(1-m)*.63,g/2400,.021),this.cruise.update(e,p*m*.81,g/4800,.021),ca(this.engine.frequency,1130+2160*u+720*a+600*l,e),ca(this.fired.frequency,g/120,e,.021),ca(this.pulse,d*(.083+.07*u),e,.021),ca(this.intakeFrequency,295+478*l,e),this.intake.update(e,d*(.063+.145*u),1),this.mechanical.update(e,s*(.055+.08*u+.03*l),.83+l*.86),ca(this.turboFrequency,1070+1680*i+750*l,e,.105),this.turbo.update(e,s*i*(.053+.104*l),1,.07),this.running&&this.gear!==t.gear&&this.gear>0&&t.gear>0){let n=t.gear>this.gear,i=n?.08+.45*r*l:.1+.12*l;ma(this.engine,this.bank.get(`shift`),e,i,n?1.04:.83),ha(this.bus,e,i*.25,115,.16)}if(this.gear=t.gear,this.gasMemory=Math.max(r,this.gasMemory*Math.exp(-n/.26)),this.running&&this.gasMemory-r>.41&&c>1900&&e-this.lastPuff>.47){this.lastPuff=e;let t=this.wastegate.gain;t.setValueAtTime(0,e),t.linearRampToValueAtTime(.085*i,e+.025),t.exponentialRampToValueAtTime(1e-4,e+.31),ma(this.wastegate,this.bank.get(`spray`),e,1,1.42)?.stop(e+.32),ma(this.engine,this.bank.get(`puff`),e+.06,(.08+.24*a)*i,.81+l*.46)}}},xa=343,Sa=68;function Ca(e,t){let n=e.x-t.x,r=e.s-t.s,i=Math.sqrt(n*n+r*r+1),a=t.yaw??0,o=Math.sin(a),s=Math.cos(a);return{pan:.88*(n*s-r*o)/i,front:(r*s+n*o)/i,doppler:(xa+t.speed*r/i)/(xa+e.speed*r/i),level:Math.min(1,3.8/i)*Math.max(0,1-i/Sa)}}var wa=class{key;pan;cutoff;tire;motor;constructor(e,t,n,r){let i=da(e,0),a=ua(i,`lowpass`,1400);this.pan=i.pan,this.cutoff=a.frequency,this.tire=new pa(a,t.get(`spray`),r,.171*n),this.motor=new pa(a,t.get(`s58-2000`),r,.149*n)}update(e,t,n,r){if(!n){this.key=void 0,ca(this.motor.gain,0,e,.1),ca(this.tire.gain,0,e,.1);return}this.key=n.id??n;let{pan:i,front:a,doppler:o,level:s}=Ca(n,t),c=(n.length??4)>5.4,l=aa(Math.abs(n.speed)/42),u=aa(Math.abs(n.speed-t.speed)/45),d=(c?.49:.74)+l*.55+(n.id??0)%7*.026,f=aa((n.acceleration??0)/2.4);ca(this.pan,i,e,.018),ca(this.cutoff,1400+3e3*s+700*a,e),this.tire.update(e,s*(.14+r*.36)*(l+.52*u),(.72+l*.38)*o,.021),this.motor.update(e,s*(.105+.11*f+.03*u)*(c?1.5:1),d*o,.021)}},Ta=class{voices;nearby=[];constructor(e,t,n){this.voices=Array.from({length:5},(r,i)=>new wa(e,t,i,n))}update(e,t,n){let r=this.nearby;r.length=0;for(let e of t.traffic)Math.abs(e.s-t.s)<Sa&&r.push(e);let i=e=>(e.s-t.s)**2+(e.x-t.x)**2;r.sort((e,t)=>i(e)-i(t)),r.length=Math.min(r.length,this.voices.length);for(let i of this.voices){let a=r.findIndex(e=>(e.id??e)===i.key);a>=0?i.update(e,t,r.splice(a,1)[0],n):i.key=void 0}for(let i of this.voices)i.key===void 0&&i.update(e,t,r.shift(),n)}};function Ea(e,t){let n=la(e),r=ua(n,`highpass`,88);for(let[n,i]of[[.046,-.74],[.078,.76]]){let a=e.context.createDelay(.1);a.delayTime.value=n;let o=ua(da(r,i),`lowpass`,2400);t.connect(a),a.connect(o),o.connect(la(a,.48))}return n.gain}var eo=class{ctx;bank;master;cabin;exterior;echo;joints;powertrain;traffic;tread;road;spray;rain;wind;gust;spatter;spatterPan;tire;pads;wipers;radio;airflow;wiperPan;lastABS=-1;lastClick=-1;lastImpact=-1;lastWiper=0;sweep=0;indicator=!1;greetingAt=-1/0;warning=!1;music;playing=!1;songPosition=0;songStart=0;constructor(e,t){this.ctx=e,this.bank=t;let n=e.createDynamicsCompressor();n.threshold.value=-8,n.knee.value=6,n.ratio.value=10,n.attack.value=.003,n.release.value=.18,n.connect(la(e.destination,.726)),this.master=la(n,.8),this.cabin=la(this.master,1),this.radio=la(this.cabin);let r=ua(this.cabin,`highshelf`,3e3);r.gain.value=-3,this.exterior=r,this.echo=Ea(this.cabin,this.exterior),this.joints=new va(this.exterior);let i=fa(e),a=e.currentTime+.016;this.powertrain=new ba(this.exterior,t,i,a),this.traffic=new Ta(this.exterior,t,a),this.tread=new pa(this.exterior,t.get(`tread`),a),this.road=new pa(this.exterior,t.get(`road`),a),this.spray=new pa(this.exterior,t.get(`spray`),a),this.rain=new pa(this.cabin,t.get(`rain`),a),this.tire=new pa(ua(this.exterior,`lowpass`,3180),t.get(`skid`),a),this.pads=new pa(ua(this.exterior,`bandpass`,860,4),i,a,.27);let o=ua(this.exterior,`lowpass`,520);this.wind=new pa(ua(o,`highpass`,135),i,a,.49),this.airflow=o.frequency,this.gust=new pa(ua(this.cabin,`bandpass`,118,.78),i,a,.15);let s=da(this.cabin,0);this.spatterPan=s.pan,this.spatter=new pa(ua(s,`highpass`,470),t.get(`rain`),a,.35);let c=da(this.cabin,0);this.wiperPan=c.pan,this.wipers=ua(c,`lowpass`,2200)}update(e,t=this.ctx.currentTime){ca(this.master.gain,aa(e.volume??.8),t),e.greeting&&this.greetingAt===-1/0&&(this.greetingAt=t,e.volume!==0&&ga(this.master,t)),e.engineWarning&&!this.warning&&ma(this.master,this.bank.get(`check`),t,.59),this.warning=!!e.engineWarning;let n=.39+.61*oa(.65,1.21,t-this.greetingAt);if(ca(this.cabin.gain,e.paused?0:this.warning?.39:n,t,.035),this.musicState(e,t),e.paused){this.joints.reset();return}let r=Math.abs(e.speed),i=oa(0,81,r),a=oa(0,9,r)**.68,o=aa(e.wetness),s=aa(e.tunnel),c=aa(e.slip),l=aa(e.brake);this.powertrain.update(t,e),this.traffic.update(t,e,o),ca(this.echo,s*.39,t,.19),ca(this.airflow,370+i*1200,t,.18),this.wind.update(t,i**1.35*.49,.75+i*.55,.19);let u=e.sprayLeft??0,d=e.sprayRight??0,f=u+d,p=(d-u)/Math.max(12,f),m=e.yaw??0;this.joints.update(t,e.s,e.speed,e.bodyYaw??0,m),ca(this.spatterPan,.65*(p*Math.cos(m)-Math.sin(m)),t,.045),this.spatter.update(t,aa(f/168)**.68*.18,1.27+.18*i,.051),this.gust.update(t,.38*aa(Math.abs(e.pressure??0)),.87+i*.29,.026),this.road.update(t,a*(.08+.21*i),.72+.62*i,.12),this.tread.update(t,a*(.09+.17*i),.52+1.11*i,.09),this.spray.update(t,a*o*(.17+.53*i),.83+.45*i,.11);let h=Math.min(pi,Math.max(0,Number(e.rain??0)));this.rain.update(t,h**.8*(.24+i*.11),.9+.1*h+.17*i,.18);let g=c**1.5*Math.max(oa(1.7,9,r),e.throttle)*(.39-.18*o);this.tire.update(t,g,.67+.29*c+.14*i+.044*Math.sin(t*16),.043),this.pads.update(t,a*l*(.13+.1*i),.8+.29*i),e.abs&&r>2.5&&l>.1&&t-this.lastABS>.071&&(this.lastABS=t,ha(this.cabin,t,.04*l,150,.075),ma(this.cabin,this.bank.get(`press`),t,.026,.62));let _=!!e.indicator;_!==this.indicator&&(this.indicator=_,ma(this.cabin,this.bank.get(_?`tick`:`tock`),t,.235));let v=aa(e.wiper),y=Math.sign(v-this.lastWiper);if(y&&y!==this.sweep){this.sweep=y;let e=this.bank.get(y>0?`sweep`:`return`);e&&ma(this.wipers,e,t,.18-.045*o,2*e.duration/gi(h))}this.lastWiper=v,ca(this.wiperPan,.16-.44*v,t)}get musicPlaying(){return this.playing}get musicTime(){let e=this.bank.get(`pulkovo`)?.duration;return!e||!this.playing?this.songPosition:(this.songPosition+(this.ctx.currentTime-this.songStart))%e}musicState(e,t){let n=this.bank.get(`pulkovo`);if(!n)return;let r=!!e.music&&!e.paused&&!this.warning;if(ca(this.radio.gain,r?aa(e.musicVolume??.5):0,t,.026),r!==this.playing){if(this.playing=r,r){let e=this.ctx.createBufferSource();e.buffer=n,e.loop=!0,e.connect(this.radio),e.start(t,this.songPosition),this.songStart=t,this.music=e}else this.songPosition=(this.songPosition+(t-this.songStart))%n.duration,this.music?.stop(t+.105),this.music=void 0}}click(e=this.ctx.currentTime){e-this.lastClick<.04||(this.lastClick=e,ma(this.master,this.bank.get(`press`),e,.145,1.18),ha(this.master,e,.053,427,.053))}crash(e,t=this.ctx.currentTime){if(t-this.lastImpact<.28)return;this.lastImpact=t;let n=aa(Math.abs(e)/39)**.6;ma(this.master,this.bank.get(`crunch`),t,.24+.86*n,1.04-.23*n),ha(this.master,t,.18+.32*n,109,.56),ha(this.master,t+.034,.13+.16*n,53,.58)}},to=e=>`./audio/`+e;async function no(e,t,n,r=`flac`){try{let i=await fetch(to(n+`.`+r));if(!i.ok)throw Error(`HTTP `+i.status);t.set(n,await e.decodeAudioData(await i.arrayBuffer()))}catch(e){console.warn(`Audio clip unavailable:`,n,e)}}function ro(e,t){return Promise.all(ia.map(n=>no(e,t,n)))}var io=class{bank=new Map;ready;ctx;mixer;radio;disposed=!1;resumeOnShow=!1;get musicTime(){return this.mixer?.musicTime??0}get musicDuration(){return this.bank.get(`pulkovo`)?.duration??128}get musicPlaying(){return this.ctx?.state===`running`&&!!this.mixer?.musicPlaying}preload(){return this.ready??=ro(new OfflineAudioContext(2,1,48e3),this.bank).then(()=>{})}prepare(){this.ctx||this.disposed||document.hidden||(this.ctx=new AudioContext({latencyHint:`interactive`,sampleRate:48e3}),document.addEventListener(`visibilitychange`,this.visibility))}get waitingForInput(){return this.ctx?.state===`suspended`}async unlock(){this.prepare(),this.ctx&&!document.hidden&&(this.ctx.state!==`running`&&await this.ctx.resume().catch(this.warn),this.mixer||(await this.preload(),this.ctx?.state===`running`&&(this.mixer??=new eo(this.ctx,this.bank))))}warn=e=>{this.disposed||console.warn(`Audio context:`,e)};visibility=()=>{this.ctx&&(document.hidden?(this.resumeOnShow=this.ctx.state===`running`,this.resumeOnShow&&this.ctx.suspend().catch(this.warn)):this.resumeOnShow&&(this.resumeOnShow=!1,this.ctx.resume().catch(this.warn)))};update(e){this.ctx?.state!==`running`||document.hidden||(this.mixer??=new eo(this.ctx,this.bank),e.music&&(this.radio??=no(this.ctx,this.bank,`pulkovo`,`mp3`)),this.mixer.update(e))}click(){this.mixer?.click()}crash(e){this.mixer?.crash(e)}dispose(){this.disposed=!0,document.removeEventListener(`visibilitychange`,this.visibility),this.ctx?.close().catch(this.warn),this.ctx=void 0,this.mixer=void 0,this.bank.clear()}},ao=46,oo=2*Math.PI,so=e=>Math.exp(-e*e),co=[[55,2.2,2.1,2,1,-1.3],[65,3.8,4,6,-3,2],[77,4.4,4.3,4,-10,-1],[89,3.4,3.6,-6,-10,2],[108,4,3.4,-12,6,2],[124,4,3.8,-19,8,-2],[157,5,4,17,-23,2],[184,5,3.6,22,-16,1],[202,5.5,4.9,17,5,-2],[228,6.6,6,-14,9,2],[256,6.1,6.6,-8,6,-1],[273,5,5.5,11,8,-1.2],[293,7,6,-9,-18,1.7],[311,7,6,-10,12,-2],[347,8,7,-23,18,1],[376,8.5,6.1,-19,12,-1.23],[402,9,4.7,22,-14,-2.36],[440,10,5.1,14,-28,-1.76],[472,8.4,4.9,21,-24,.66],[487,10.4,3.8,25,-35,-.65],[520,11,3.4,-12,24,-2.69],[545,8,3.9,-6,9,-1.38],[565,6.6,3.6,21,-24,.49],[585,7,3.8,14,-32,-1.7],[607,5,3.7,14,-11,.27],[627,6,3.2,-28,17,.83]];function lo(e){let t=[],n=[],r=[],i=[],a=[],o=[],s=new V,c=0;function l(l,u,d,f,p=!1,m=!1){s.setHex(f);let h=R.smoothstep(l,2,80),g=R.smoothstep(l,209,279),_=R.smoothstep(l,278,352),v=R.smoothstep(l,433,580),y=Math.min(Math.PI*.5,Math.max(0,(l-500)/89));for(let f=0;f<=ao;f++){let b=f*oo/ao,x=Math.cos(b),S=Math.sin(b),C=0,w=1;if(p){let t=b+.006*l+e*.17,n=.72*Math.sin(5*t+.019*l)+.83*Math.sin(4*t-.009*l);C+=n+1.6*Math.cos(3*b-.017*l);for(let[t,r,i,a,o,s]of co){let c=(l-t-a*x-o*S-2.3*Math.sin(2*b+s)-n-e*2.7*Math.sin(t*.16+b*2))/r,u=.52+.48*Math.cos(b+s);C+=u*i*(.83*so((c+1.07)*.69)-so(c*1.16)+.45*so((c-1.42)*.78)),w*=1-.42*u*so(c*.94)}w*=.94+.06*Math.sin(4*t)*Math.cos(.08*l)}else m&&(C+=.3*Math.cos(23*b),w*=.87+.13*Math.cos(23*b));l>=-2&&l<17&&(C+=1.3*R.smoothstep(b,.29,.45)*(1-R.smoothstep(b,2.4,2.57)));let ee=(Math.cos(b+.43)*1.3+e*.65*Math.sin(2*b))*(1-R.smoothstep(l,51,87));if(y>0){let e=y+.091*Math.sin(y*2)*x,n=Math.max(0,l-500-89*Math.PI*.5),r=(u+C)*x,i=R.smoothstep(l,498,641);t.push(((97+r)*Math.cos(e)-97-n)*.001,((d+C)*S-18*i)*.001,(500+(74+r)*Math.sin(e)-7*i)*.001),w*=1-.13*i-.045*so((l-589)/4)}else t.push((u+C)*x*.001,(d+C)*S*.001,(l+ee)*.001);if(n.push(s.r*w,s.g*w,s.b*w),r.push(f/ao,(l-.35*Math.max(0,l-500))*.0025),a.push(v>0?4:0,1,2,3),o.push(1-h+v,h-g,g-_,_-v),c&&f<ao){let e=(c-1)*47+f,t=e+ao+1;i.push(e,e+1,t,t,e+1,t+1)}}c++}l(-7,21,28,1052692),l(-5,24,32,1315864),l(-3.7,25,33,2829104),l(-2.2,25,33,2237224),l(-1.6,24.7,32.7,1579035),l(-1,25,33,2171689),l(11,26,34,2566446),l(16.2,26.8,34.4,2368810),l(16.7,26.7,34.3,1315864),l(17,26.9,34.6,4145737),l(17.7,26.9,34.6,3685441),l(18,26.9,34.6,1908259),l(20,27,34.6,2697776),l(21,26.7,34.2,1710880),l(21.3,25.9,33.6,855568),l(22,27,34.3,1381913),l(24,28,35.6,1973793,!1,!0),l(26,29,36.3,2303274,!1,!0),l(32,29.3,36.9,2698033,!1,!0),l(42,30,37.4,2434864,!1,!0),l(48,31,37.7,1118742,!1,!0),l(49,31,37.7,657932),l(47,35,41,1118741),l(46,37,43,2698291),l(46.4,38,44,3158842,!0);for(let e=48;e<=500;e+=e<124?2.45:e<340?4:6){let t=R.smoothstep(e,48,214),n=so((e-274)/36),r=39+15*t-3*n+5*R.smoothstep(e,302,431);l(e,r,r+6+n,2698033,!0)}for(let e=502;e<=586;e+=4){let t=R.smoothstep(e,523,594);l(e,59-4*t,65-14*t,2698033,!0)}l(587,55.3,51.4,2698291,!0),l(589,54.1,49.8,2171689,!0),l(590.5,54.3,50.2,1842722,!0),l(592,55,51,2829619,!0);for(let e=594;e<=650;e+=4){let t=R.smoothstep(e,589,654);l(e,55-17*t,51-15*t,2698033,!0)}l(657,31,26,2434860,!0),l(663,18,16,2237482),l(664,0,0,1381913);let u=new bn;u.setAttribute(`position`,new B(t,3)),u.setAttribute(`color`,new B(n,3)),u.setAttribute(`uv`,new B(r,2)),u.setAttribute(`skinIndex`,new br(a,4)),u.setAttribute(`skinWeight`,new B(o,4)),u.setIndex(i),u.computeVertexNormals();let d=u.getAttribute(`normal`),f=new F,p=new F;for(let e=0;e<c;e++){let t=e*47;f.fromBufferAttribute(d,t).add(p.fromBufferAttribute(d,t+ao)).normalize(),d.setXYZ(t,f.x,f.y,f.z),d.setXYZ(t+ao,f.x,f.y,f.z)}for(let e=0;e<=ao;e++)d.setXYZ((c-1)*47+e,-1,0,0);return u}function uo(){let{texture:e}=S(512,1024,e=>{e.scale(1,1.6),e.translate(0,10),e.fillStyle=`#9d9d9d`,e.fillRect(0,-10,512,640);function t(t,n,r,i,a,o){e.setLineDash([a*.69,a*.31]),e.strokeStyle=o,e.lineWidth=1.18,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke(),e.setLineDash([])}e.fillStyle=`#69696a`,e.fillRect(0,48,512,1.4),e.fillRect(108,50,4,577),t(0,51,512,51,6.4,`#c4c5c6`),t(106,51,106,628,3.8,`#b3b3b3`),t(115,51,115,628,3.8,`#bcbcbc`),e.fillStyle=`#78787b`,e.fillRect(0,398,512,1.6),t(0,401,512,401,5.5,`#b3b3b4`),t(0,559,512,559,5.8,`#bfbfc0`);for(let t=0;t<512;t+=4)e.fillStyle=`#626266`,e.fillRect(t,22,1.6,26),e.fillStyle=`#b8b8b8`,e.fillRect(t+2,22,1.2,26);e.fillStyle=`#52545b`,e.fillRect(0,-4,512,25),e.fillStyle=`#87888b`,e.fillRect(0,-2,512,21),t(0,-1,512,-1,8,`#d7d6cf`),t(0,17,512,17,8,`#e1e0df`),e.fillStyle=`#4b4d51`,e.beginPath(),e.roundRect(25,-2,188,20,5),e.fill(),e.fillStyle=`#a1a1a1`,e.beginPath(),e.roundRect(24,-2,180,19,4),e.fill(),e.strokeStyle=`#e2e0db`,e.lineWidth=1.15,e.setLineDash([5.6,2.4]),e.beginPath(),e.roundRect(28,.25,169,14.4,3),e.stroke(),e.setLineDash([]),e.fillStyle=`#c5292e`,e.fillRect(175,-1.2,7,17.4),e.fillStyle=`#781a23`,e.fillRect(182,-1.2,2,17.4);for(let t=0;t<7;t++)e.fillStyle=`#68696c`,e.fillRect(130+t*5,3.5,2,8);let n=e.getImageData(0,0,512,1024),r=3187;for(let e=0;e<n.data.length;e+=4){r=Math.imul(r,1664525)+0x3c6ef35f|0;let t=((e/4+Math.floor(e/2048))%4<2?6:-6)+(r>>27);for(let r=0;r<3;r++)n.data[e+r]+=t}e.putImageData(n,0,0)});return e.flipY=!1,e.repeat.y=.625,e.offset.y=10/640,e}var fo=Math.PI/180,po=120*fo,mo=116*fo,ho=N.steeringLimit*N.steeringRatio;function go(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function _o(e){let t=Math.max(0,Math.min(1,(e-.054)/.892)),n=.16;return t<n?t*t/(2*n*.84):t>.84?1-(1-t)*(1-t)/(2*n*.84):(t-n*.5)/.84}var vo=class{side;rotation=0;open=0;lift=0;previous=0;motion=0;constructor(e){this.side=e}update(e,t){let n=-Math.sign(e)*this.side,r=Math.abs(e),i=(n<0?80:136)*fo,a=t>0?Math.abs(e-this.previous)/t:0;if(this.previous=e,this.rotation=-e*this.side,this.lift=this.open=0,r<=i){this.motion=1;return}let o=Math.floor((r-i)/mo),s=i+o*mo,c=Math.min(s+46*fo,ho-.012),l=Math.min(1,(r-s)/(c-s)),u=_o(l);this.rotation=n*(r-po*(o+u)),this.motion=t?Math.max(0,Math.min(1,this.motion+t*(a>.18?11:-4.6))):0,this.open=go(l/.18)*go((1-l)/.18)*(.93+.07*go(this.motion)),this.lift=this.open*Math.sin(u*Math.PI)}},{sin:yo,cos:bo,PI:xo}=Math,So=R.smoothstep,W=e=>Math.exp(-e*e),Co=2698033,wo=2302758,To=class{p=[];uv=[];color=[];index=[];tint=new V;grid(e,t,n){let r=this.p.length/3,i=t+1;for(let a=0;a<=e;a++)for(let o=0;o<=t;o++)if(n(a/e,o/t),a<e&&o<t){let e=r+a*i+o;this.index.push(e,e+i,e+1,e+1,e+i,e+i+1)}}add(e,t,n,r,i,a,o){this.p.push(e*.001,(t-540)*.001,(n-80)*.001),this.uv.push(.24+.75*a,.147+o*1.35),this.tint.setHex(r).multiplyScalar(i),this.color.push(this.tint.r,this.tint.g,this.tint.b)}finish(e){let t=new bn;t.setAttribute(`position`,new B(this.p,3)),t.setAttribute(`uv`,new B(this.uv,2)),t.setAttribute(`color`,new B(this.color,3)),t.setIndex(this.index),t.computeVertexNormals();let n=new z(t,e);return n.position.set(-.375,.54,.08),n.receiveShadow=!0,n}};function Eo(e){return 1.18-(e-552)*.00425}function es(e,t){let n=bo(t),r=yo(t),i=153+30*So(e,680,903)-7*So(e,955,987),a=-20+.27*(e-540)+81*So(e,740,1005),o=(161+159*So(e,502,909)-a)*.5,s=e+17*yo(2*t+.73)+23*r,c=e=>W((s-e)*.081)-.66*W((s-e-12)*.146),l=5.8*c(594)+4.8*c(639)+6.4*c(672)+4.5*c(740)+3.6*W((t-.74-.26*yo(e*.02))/.13)-3.4*W((t+.76+.14*yo(e*.016))/.15)+.92*yo(e*.097+9*r)*yo(e*.036+4*t),u=2.2*W(t/.034)-1.4*W((Math.abs(t)-.06)/.018),d=a+o*(1-n)-l-u;return{x:(i+l)*r,y:e,z:d}}function ts(e){let t=new To;t.grid(72,70,(e,n)=>{let r=522+460*e,i=(n-.5)*2*xo,a=es(r,i),o=W((i-Eo(r))/.222)+W((r-573)/25),s=.64+.34*So(r,568,750),c=.5*W((Math.abs(i)-1.21)/.045);t.add(a.x,a.y,a.z,Co,s*(1-c)*Math.max(.3,1-.6*o),n,e)}),t.grid(15,70,(e,n)=>{let r=es(982,(n-.5)*2*xo),i=bo(e*xo*.5),a=r.x*i,o=249+(r.z-249)*i,s=r.y+24*yo(e*xo*.5)+7*W((i-.61)/.09);t.add(a,s,o,i<.68?1513500:Co,.84-.48*e,.5+a*.0025,(o-182)*.005)}),t.grid(114,6,(e,n)=>{let r=es(574+e*408,(n-.5)*.064),i=Math.abs(n-.5),a=i<.11&&Math.round(114*e)%2==0,o=i<.11?a?7961470:3553081:1382169;t.add(r.x,r.y,r.z-1.6-1.4*W(i/.17),o,.8-.36*W((r.x-850*(.801-e))/35),.37+n*.025,e)});function n(e){t.grid(e?86:54,16,(n,r)=>{let i=(r-.5)*2,a=e?550+432*n:575+(n-.5)*19+i*22,o=e?Eo(a)+i*.163:(n-.5)*2.65,s=es(a,o),c=W((Math.abs(i)-.84)/.09),l=(e?7.4:5.7)+c*.94,u=Math.abs(i)>.95?1710877:2698029,d=.87+.12*bo(r*60)+.21*c;t.add(s.x+l*yo(o),s.y,s.z-l*bo(o),u,d,r*.18+.36,n)})}n(!0),n(!1);let r=new vr([new F(-112,982,190),new F(-113,1006,193),new F(-118,1020,220),new F(-135,1028,259),new F(-218,1031,334),new F(-291,1028,445)]);t.grid(32,16,(e,n)=>{let i=n*2-1,a=Eo(982)+i*.163,o=es(982,a),s=W((Math.abs(i)-.84)/.09),c=7.4+s*.94,l=r.getPoint(e),u=So(e,0,.42),d=l.x+(1-u)*(o.x+c*yo(a)+112)+u*i*20,f=l.y+s*.94*u,p=l.z+(1-u)*(o.z-c*bo(a)-190)+u*i*9;t.add(d,f,p,Math.abs(i)>.95?1447705:2500651,.87+.12*bo(n*60)+.21*s,.36+.18*n,e)});let i=t.finish(e);return i.castShadow=!0,i}function ns(e){let t=new To;for(let e of[-1,1]){let n=e>0?105:125,r=new vr([new F(74,492,132),new F(78,496,50),new F(90,519,-51),new F(106,551,-151),new F(116,584,-252),new F(121,600,-326),new F(122,603,-403),new F(122,586,-455),new F(123,536,-494),new F(117,473,-536),new F(n+3,398,-592),new F(n,358,-639)]).getSpacedPoints(88),i=new F;t.grid(88,34,(n,a)=>{let o=Math.round(n*88),s=r[o];i.subVectors(r[Math.min(o+1,88)],r[Math.max(0,o-1)]).normalize();let c=(a-.5)*2*xo+xo*.5,l=bo(c),u=yo(c),d=n*830,f=So(n,.36,.723),p=So(n,.78,1),m=l*e,h=.96+.04*yo(d*.022+e),g=d+21*m+7*yo(2*c+e*2)-4*e,_=1.6*yo(c*4+.018*d)+.85*yo(c*8-.012*d),v=.8+.23*u;for(let e of[100,129,161,201,245,323,406,470,500,539,664,718,754]){let t=(g-e+17*yo(c+e*.08))*.107;_+=(W(t-1.3)*2.9-W(t)*3.25)*h,v*=1-.29*W(t)}let y=W((m-.785)/.033),b=s.x*e+l*(83-22*f-13*p+_-y),x=80-17*f-12*p+4*W((n-.22)*7)+_,S=s.y-u*i.z*x,C=s.z+u*i.y*x,w=.32+.68*So(n,.13,.29);t.add(b,S,C,wo,v*w*(1-.47*y),a,n)}),t.grid(26,18,(r,i)=>{let a=i*xo,o=bo(a),s=yo(a),c=42+5*W((r-.72)/.18),l=Math.sqrt(Math.max(0,1-Math.max(1-7*r,5*r-4,0)**2)),u=42*W((r-.23)/.25),d=r>.25&&r<.65&&Math.abs(o)<.51&&Math.round(26*r)%2==0,f=e*n-6*r+c*o*l,p=309+(e>0?99:33)*r**1.7+(61+u)*l*s**.78,m=-582-275*r,h=s<.25?2697771:d?3684669:1381913;t.add(f,p,m,h,.47+.15*s,i,r)})}return t.finish(e)}function rs(e,t){let n=e.geometry.getAttribute(`position`),r=new F,i=new Map;for(let e=0;e<n.count;e++){r.fromBufferAttribute(n,e);let a=Math.floor(r[t]*10);i.has(a)||i.set(a,new _n),i.get(a).expandByPoint(r)}return Array.from(i.values(),e=>e.expandByScalar(.009))}var is=class{coat;legs;bounds;frustum=new cn;clip=new H;constructor(e){this.coat=ts(e),this.legs=ns(e),this.bounds=[rs(this.coat,`y`),rs(this.legs,`z`)]}fit(e,t){this.coat.position.set(-.375,.54+e,.08+t),this.legs.position.copy(this.coat.position)}update(e,t,n){this.coat.rotation.set(t/.45,0,-e/.45);for(let e=0;e<2;e++){let t=e?this.legs:this.coat;if(t.visible=!0,n){t.updateMatrix(),this.clip.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(t.matrix),this.frustum.setFromProjectionMatrix(this.clip),t.visible=!1;for(let n of this.bounds[e])if(this.frustum.intersectsBox(n)){t.visible=!0;break}}}}dispose(){this.coat.geometry.dispose(),this.legs.geometry.dispose()}},as=.278,os=.308,ss=new F(.189,-.0308,.08),cs=new St().setFromAxisAngle(new F(1,0,0),.638),ls=new F(0,0,1),us=new F(1,0,0),ds=new F(.186,-.127,.562),fs=class{side;root=new Tt;grip=new Tt;hold;sleeve;wrist=new tr;fore=new tr;crease=new tr;upper=new tr;shoulder=new tr;base=new F;dir=new F;elbow=new F;axis=new F;bend=new St;fingers=[];constructor(e,t){this.side=e,this.hold=new vo(e),this.root.scale.x=e,this.sleeve=new dr(lo(e),t);let n=[this.wrist,this.fore,this.crease,this.upper,this.shoulder];this.sleeve.add(...n),this.sleeve.bind(new Tn(n)),this.sleeve.frustumCulled=!1,this.sleeve.castShadow=this.sleeve.receiveShadow=!0,this.root.add(this.grip,this.sleeve)}wear(e){this.grip.add(e),e.traverse(e=>{e instanceof z&&e.morphTargetInfluences&&this.fingers.push(e.morphTargetInfluences)})}update(e,t,n,r,i,a){let{wrist:o,fore:s,crease:c,upper:l,grip:u,base:d,dir:f,elbow:p,axis:m,bend:h}=this,g=this.hold;g.update(e,t);let _=this.side>0?i:0,v=Math.max(g.open,Math.sin(Math.PI*_));u.rotation.z=R.lerp(g.rotation,-.59+.09*g.rotation,_);for(let e of this.fingers)e[0]=v,e[1]=v**1.22;u.position.set(.006*v+.008*g.lift,0,.002*g.lift).applyQuaternion(u.quaternion),o.position.copy(ss).applyQuaternion(u.quaternion).add(u.position),o.quaternion.copy(u.quaternion).multiply(cs),d.copy(a),d.x+=n*this.side,d.y-=.376*r,d.z+=.927*r,f.subVectors(o.position,d);let y=f.length(),b=.043,x=.541,S=y<x?y:x-b*Math.expm1((x-y)/b);f.multiplyScalar(1/y),d.addScaledVector(f,y-S);let C=(os*os-as*as+S*S)/(2*S),w=Math.sqrt(Math.max(0,os*os-C*C));m.set(.29-.68*_,-1,-.28),m.addScaledVector(f,-m.dot(f)).normalize(),p.copy(d).addScaledVector(f,C).addScaledVector(m,w),f.subVectors(p,o.position).normalize(),m.set(0,0,1).applyQuaternion(o.quaternion),s.position.copy(o.position),s.quaternion.copy(h.setFromUnitVectors(m,f)).multiply(o.quaternion),o.quaternion.slerp(s.quaternion,.16),m.subVectors(d,p).normalize(),l.quaternion.copy(h.setFromUnitVectors(f,m)).multiply(s.quaternion),l.quaternion.slerp(h.setFromUnitVectors(ls,m),.63),l.position.copy(p).addScaledVector(m,-.278),this.shoulder.rotation.x=-.308,this.shoulder.position.copy(ls).applyQuaternion(this.shoulder.quaternion).multiplyScalar(-.5860000000000001).add(d),c.quaternion.copy(s.quaternion).slerp(l.quaternion,.5),c.position.set(0,0,-.278).applyQuaternion(c.quaternion).add(p)}},ps=class{ready;shadowPose=0;root=new Tt;rack=new Tt;neutral=ds.clone();origin=ds.clone();arms;body;cloth;fabric;leather;threads=new er({vertexColors:!0,roughness:.83});glove=[];disposed=!1;lean=0;thrust=0;tuck=0;constructor(e,t,n){if(this.cloth=n.alcantara.clone(),this.cloth.vertexColors=!0,this.cloth.color.setScalar(3.6),this.cloth.map=uo(),this.cloth.roughness=.81,this.cloth.normalScale.setScalar(.29),this.fabric=this.cloth.clone(),this.leather=n.rim.clone(),this.leather.onBeforeCompile=n.rim.onBeforeCompile,this.leather.vertexColors=!0,this.leather.color.setScalar(1/18),this.leather.normalScale.setScalar(.42),this.leather.roughness=.69,e.environment)for(let t of[this.leather,this.threads,this.cloth,this.fabric])t.envMap=e.environment,t.onBeforeRender=(e,n)=>{let r=n.environmentIntensity;t.envMapIntensity=r+.32*(1-R.smoothstep(r,.24,.85))};this.arms=[-1,1].map(e=>new fs(e,this.cloth)),this.root.visible=!1,this.body=new is(this.fabric);let r=this.rack;this.neutral.applyQuaternion(t.pivot.quaternion).add(t.pivot.position),r.position.copy(t.pivot.position),r.quaternion.copy(t.pivot.quaternion),r.add(...this.arms.map(e=>e.root)),this.root.add(r,this.body.coat,this.body.legs),e.add(this.root),this.ready=this.load()}async load(){let e=await new Er().setMeshoptDecoder(Tr).loadAsync(`./cockpit/arms/glove.glb`);if(e.scene.traverse(e=>{if(!(e instanceof z))return;let t=e.material.name===`Sewing`;e.material.dispose(),this.disposed?e.geometry.dispose():(this.glove.push(e.geometry),e.material=t?this.threads:this.leather,e.castShadow=e.receiveShadow=!0)}),!this.disposed)for(let t of this.arms)t.wear(e.scene.clone())}fit(e,t,n){this.rack.position.copy(e.position),this.rack.quaternion.copy(e.quaternion),this.body.fit(t,n),this.origin.copy(this.neutral),this.origin.y+=t,this.origin.z+=n,this.origin.sub(e.position).applyAxisAngle(us,-e.rotation.x)}update(e,t,n,r=0,i=0,a){if(this.shadowPose=e,(!this.root.visible||t>.15)&&(t=0),this.root.visible=n&&this.glove.length>0&&!this.disposed,!this.root.visible)return;let o=t>0?1-Math.exp(-t*11):1;this.lean=R.lerp(this.lean,R.clamp(-.0016*i,-.016,.016),o),this.thrust=R.lerp(this.thrust,R.clamp(.0019*r,-.027,.011),o);let s=a?R.smoothstep(-a.rotation.y,.12,.49)*R.smoothstep(-a.rotation.x,.36,.78):0,c=a?R.smoothstep(a.position.x,-.322,-.241)*(1-R.smoothstep(a.position.z,.114,.194)):0,l=Math.max(s,c);this.tuck=Math.max(c,R.lerp(this.tuck,l,t>0?1-Math.exp(-t*12):1)),this.shadowPose+=.7*this.tuck+this.lean+this.thrust,this.body.update(this.lean,this.thrust,a);for(let n of this.arms)n.update(e,t,this.lean,this.thrust,this.tuck,this.origin),this.shadowPose+=.18*n.hold.open+.13*n.hold.rotation}dispose(){this.disposed=!0,this.root.removeFromParent();for(let e of this.arms)e.sleeve.skeleton.dispose(),e.sleeve.geometry.dispose();this.body.dispose(),this.cloth.map?.dispose();for(let e of this.glove)e.dispose();this.threads.dispose(),this.cloth.dispose(),this.fabric.dispose(),this.leather.dispose()}},ms=class{dash=new ee;media=v(`media`);wheel;trim;arms;lights;interact;seat;fitDriver(e,t){this.seat.fit(e,t)&&(this.arms.fit(this.wheel.pivot,e,t),this.lights.invalidate())}assemble(e,t){let r=e.cabin;e.screenGlass=this.media.cover;let i=n(t);this.wheel=new a(i),this.trim=new s(i),r.add(bt(t,i),this.wheel.pivot,this.trim.root,this.dash.screen.holder,this.media.holder),this.seat=new h(t.body,this.wheel.pivot),r.environment=ie(e.gpu).texture,this.lights=new ne(r,!0),this.arms=new ps(r,this.wheel,i),e.post.shutter.connect(this.wheel.wheel,this.arms.arms,[this.dash.screen.face,this.media.face]),this.interact=new d(e.gpu.domElement,e.driver.local,this.wheel,this.trim,this.media.face)}};function hs(e){return JSON.stringify([e.id,e.mapping,e.axes.length,e.buttons.length])}var gs={ShiftLeft:`Передача вверх`,ControlLeft:`Передача вниз`,KeyE:`Пуск двигателя`,KeyG:`Селектор`,KeyM:`Автомат / ручной`,Space:`Ручник`,Digit1:`M1`,Digit2:`M2`,KeyP:`Парковка`,KeyV:`Дворники`,KeyL:`Свет`,KeyK:`Дальний свет`,KeyQ:`Левый поворот`,KeyR:`Правый поворот`,KeyH:`Аварийка`,Tab:`Меню`,ArrowUp:`Вверх`,ArrowDown:`Вниз`,ArrowLeft:`Влево`,ArrowRight:`Вправо`,Enter:`Выбрать`,Backspace:`Назад`,KeyN:`Повторить заезд`,KeyC:`Взгляд вперёд`,KeyF:`Сменить камеру`},_s=Object.keys(gs),vs=(e,t=-1,n=1)=>Number.isFinite(e)&&e>=t&&e<=n,ys=e=>Number.isInteger(e)&&vs(e,0,255),bs=e=>typeof e==`string`&&e.length>0&&e.length<2048,xs=.065,Ss=.18;function Cs(e){if(e===null)return!0;if(!e||!bs(e.device)||!ys(e.index)||e.kind!==`button`&&e.kind!==`axis`)return!1;let t=e.kind===`button`?0:-1;return vs(e.rest,t)&&vs(e.full,t)&&Math.abs(e.full-e.rest)>=Ss}function ws(e,t){let n=n=>n?.device===e.device&&n.kind===`button`&&n.index===t;return n(e.throttle)||n(e.brake)}function Ts(e,t){return!e||!t||e.device!==t.device||e.kind!==t.kind||e.index!==t.index?!1:e.kind!==`axis`||e.rest!==t.rest||(e.full-e.rest)*(t.full-t.rest)>=0}function Es(e){if(!e||!bs(e.device)||typeof e.enabled!=`boolean`||!vs(e.deadzone,0,.15)||!vs(e.range,.2,1))return!1;let t=e.steering;if(!t||!ys(t.axis)||!vs(t.centre)||!vs(t.left)||!vs(t.right)||(t.left-t.centre)*(t.right-t.centre)>=0||Math.min(Math.abs(t.left-t.centre),Math.abs(t.right-t.centre))<xs)return!1;for(let n of[e.throttle,e.brake])if(!Cs(n)||n?.device===e.device&&n.kind===`axis`&&n.index===t.axis)return!1;if(Ts(e.throttle,e.brake)||!e.buttons||typeof e.buttons!=`object`||Array.isArray(e.buttons))return!1;let n=new Set;for(let[t,r]of Object.entries(e.buttons)){if(!Object.hasOwn(gs,t)||!ys(r)||n.has(r)||ws(e,r))return!1;n.add(r)}return!0}function ec(e,t){return x((e-t)/(1-t))}function tc(e,t){if(!Number.isFinite(e))return 0;let{centre:n,left:r,right:i}=t.steering,a=e-n,o=a*(i-n)>0,s=a/((o?i:r)-n)/t.range;return s<=t.deadzone?0:ec(s,t.deadzone)*(o?1:-1)}function nc(e){return Number.isFinite(e?.value)?e.value:Number(!!e?.pressed)}function rc(e,t){if(!e)return 0;let n=t.find(t=>t.key===e.device)?.pad;if(!n)return 0;let r=e.kind===`axis`?n.axes[e.index]:nc(n.buttons[e.index]);return Number.isFinite(r)?ec((r-e.rest)/(e.full-e.rest)/.98,.025):0}var ic=class{device;neutral=new Map;steering;throttle=null;brake=null;constructor(e){this.device=e}centre(e){this.neutral.clear();for(let{pad:t,key:n}of e)this.neutral.set(n,{axes:Array.from(t.axes),buttons:t.buttons.map(nc)});this.steering=void 0,this.throttle=this.brake=null}turn(e,t){let n=this.neutral.get(this.device)?.axes;if(!n)return!1;if(t){let t=-1,r=xs;if(e.axes.forEach((e,i)=>{let a=Math.abs(e-n[i]);vs(e)&&a>=r&&(t=i,r=a)}),t<0)return!1;this.steering={axis:t,centre:n[t],left:e.axes[t],right:n[t]}}else{let t=this.steering;if(!t)return!1;let n=e.axes[t.axis];if(!vs(n)||Math.abs(n-t.centre)<xs||(n-t.centre)*(t.left-t.centre)>=0)return!1;t.right=n}return!0}movement(e,t){let n=null,r=t?Ss:xs;for(let{key:i,pad:a}of e){let e=this.neutral.get(i);if(!e||!t&&i!==this.device)continue;let o=(e,a,o,s)=>{if(t&&e===`axis`&&i===this.device&&this.steering?.axis===a)return;let c=Math.abs(o-s);vs(o)&&c>=r&&(n={device:i,kind:e,index:a,rest:s,full:o},r=c)};t&&a.buttons.forEach((t,n)=>o(`button`,n,nc(t),e.buttons[n])),a.axes.forEach((t,n)=>o(`axis`,n,t,e.axes[n]))}return n}pedal(e,t){return e===`brake`&&Ts(this.throttle,t)?!1:(this[e]=t,!0)}finish(e){if(!this.steering)return;let t={device:this.device,steering:{...this.steering},throttle:this.throttle,brake:this.brake,range:1,deadzone:e?.deadzone??.015,buttons:{...e?.buttons},enabled:!0};for(let e of _s){let n=t.buttons[e];n!==void 0&&ws(t,n)&&delete t.buttons[e]}return Es(t)?t:void 0}};function ac(e,t,n,r=26){e.font=`400 `+r+`px Arial, sans-serif`;let i=(t||`USB-контроллер`).replace(/\s*\((?:standard gamepad|vendor:).*\)$/i,``).trim();if(e.measureText(i).width<=n)return i;let a=Math.min(80,i.length);for(;a&&e.measureText(i.slice(0,a)+`…`).width>n;)a--;return i.slice(0,a)+`…`}function oc(e,t,n,r){let i=tc((t.find(n.device)?.pad)?.axes[n.steering.axis]??n.steering.centre,n),a=(t,n,i,a=!1,o=!1)=>{let s=o?n===`Газ`?`W`:`S`:(a&&i?i<0?`←  `:`→  `:``)+Math.round(Math.abs(i)*100)+` %`;l(e,n,t,r,25,_,`left`,400),l(e,s,t+247,r,25,f,`right`,400);let c=t+123.5;O(e,t,r+29,t+247,r+29,`#474b52`,6),a&&O(e,c,r+17,c,r+40,`#d7dbe2`,2);let u=a?c:t;i&&O(e,u,r+29,u+i*(a?123.5:247),r+29,b,7)};a(379,`Руль`,i,!0),a(681,`Газ`,rc(n.throttle,t.devices),!1,!n.throttle),a(979,`Тормоз`,rc(n.brake,t.devices),!1,!n.brake)}function sc(e,t,n,r){e.save(),e.translate(t,n),e.rotate(r*1.03);let i=(t,n,r)=>{e.strokeStyle=n,e.lineWidth=r,e.beginPath(),e.arc(0,0,t,0,Math.PI*2),e.stroke()};for(let t of[-1,1])O(e,15*t,0,59*t,-4,`#adb5c2`,10),O(e,t*9,13,t*5,59,`#adb5c2`,6);i(19,`#d7dbe2`,5),i(61,`#d7dbe2`,10),O(e,0,-68,0,-53,b,10),e.restore(),r&&(e.save(),e.translate(t,n),e.scale(r,1),e.strokeStyle=b,e.lineWidth=5,e.beginPath(),e.arc(0,0,82,-1.45,-.33),e.stroke(),O(e,61,-34,78,-25,b,5),O(e,78,-25,85,-43,b,5),e.restore())}function cc(e,t,n,r){for(let i of[!1,!0]){let a=r===i,o=i?t+22:t-68,s=i?42:66,c=i?n-47:n-28,l=i?107:63;O(e,o+s/2,n-69,o+s/2,c,a?b:_,8),e.strokeStyle=a?b:_,e.lineWidth=5,e.beginPath(),e.roundRect(o,c,s,l,7),e.stroke();for(let t=c+14;t<c+l-7;t+=13)O(e,o+8,t,o+s-8,t,a?b:_,3)}}var lc=[[`Поставьте руль прямо`,`Нажмите и отпустите обе педали.`,`Оставьте руль по центру, снимите ноги с педалей.`],[`Поверните руль влево`,`Выберите удобный предел поворота.`,`Удерживайте руль и нажмите «Далее».`],[`Поверните руль вправо`,`Поверните на такой же угол вправо.`,`Удерживайте руль и нажмите «Далее».`],[`Нажмите газ до упора`,`Верните руль в центр. Держите только газ.`,`Если нет педали газа, оставьте её на W.`],[`Нажмите тормоз до упора`,`Отпустите газ. Держите только тормоз.`,`Если нет педали тормоза, оставьте его на S.`]],uc=5,dc=class{wheel;leave;selected=``;cursor=1;calibration;step=0;review;buttons=!1;listening=!1;held=[];note=``;constructor(e,t){this.wheel=e,this.leave=t}open(){this.selected=this.wheel.suggested?.key??``,this.home()}home(e=``){this.buttons=this.listening=!1,this.calibration=this.review=void 0,this.step=0,this.cursor=1,this.note=e}get device(){let e=this.wheel.find(this.selected);if(e)return e;this.selected&&this.home(`Устройство отключено`);let t=this.wheel.suggested;return this.selected=t?.key??``,t}back(){this.listening?(this.listening=!1,this.note=``):this.calibration&&this.step>0?(this.step--,this.review=void 0,this.note=``,this.cursor=0):this.calibration||this.buttons?this.home():this.leave()}setupRows(e){let t=this.wheel,n=t.profile(e.key),r=[{name:`Устройство`,value:e.pad.id,adjust:!0,set:n=>{let r=t.devices.indexOf(e);this.selected=t.devices[rt(r+n,t.devices.length)]?.key??``,this.note=``}},{name:n?`Калибровка`:`Настроить руль и педали`,value:n?`Повторить    ›`:`Начать    ›`,set:()=>{this.calibration=new ic(e.key),this.step=0,this.cursor=0,this.note=``}}];return n&&r.push({name:`Лепестки и кнопки`,value:Object.keys(n.buttons).length+` назначено    ›`,set:()=>{this.buttons=!0,this.cursor=0,this.note=``}},{name:`Мёртвая зона руля`,value:+(n.deadzone*100).toFixed(1)+` %`,adjust:!0,set:e=>t.configure({...n,deadzone:x(Math.round(n.deadzone*200)+e,0,30)/200})},{name:`Полный поворот`,value:Math.round(n.range*100)+` % хода`,adjust:!0,set:e=>t.configure({...n,range:x(Math.round(n.range*20)+e,4,20)/20})},{name:`Управление рулём`,value:n.enabled?`Вкл.`:`Выкл.`,adjust:!0,set:()=>t.configure({...n,enabled:!n.enabled})}),!n?.enabled&&t.canChoosePad(e)&&r.push({name:`Использовать как геймпад`,value:t.isPad(e)?`Вкл.`:`Выкл.`,adjust:!0,set:()=>t.useAsPad(e.key,!t.isPad(e))}),r}next(e,t=!1){let n=this.calibration,r=this.wheel.devices,i=e=>{this.note=e};if(this.note=``,this.step===0)n.centre(r);else if(this.step<=2){if(!n.turn(e.pad,this.step===1))return i(this.step===1?`Поверните руль чуть сильнее`:`Нужен поворот в другую сторону`)}else if(this.step<=4){let a=t?null:n.movement(r,!0);if(!t&&!a)return i(`Педаль не сработала. Удерживайте её до нажатия «Далее».`);if(!n.pedal(this.step===3?`throttle`:`brake`,a))return i(`Это газ. Отпустите его и нажмите только тормоз.`);if(this.step===4&&(this.review=n.finish(this.wheel.profile(e.key)),!this.review))return i(`Не удалось определить оси. Начните заново.`)}else{let t=this.review;if(!this.wheel.complete(t))return i(`Подключите педали или повторите настройку`);if(rc(t.throttle,r)||rc(t.brake,r))return i(`Для сохранения отпустите обе педали`);if(Math.abs(tc(e.pad.axes[t.steering.axis],t))>.08)return i(`Для сохранения верните руль в центр`);this.wheel.configure(t)&&this.home(`Калибровка завершена`);return}this.cursor=0,this.step++}listen(e,t){this.cursor=t,this.held=e.pad.buttons.map(e=>e.pressed),this.listening=!0,this.note=``}bind(e,t){let n=_s[this.cursor],r={...e.buttons};if(t===void 0)delete r[n];else{if(ws(e,t)){this.note=`Эта кнопка уже работает как педаль`;return}for(let e of _s)r[e]===t&&delete r[e];r[n]=t}this.wheel.configure({...e,buttons:r}),this.listening=!1,this.note=t===void 0?`Назначение снято`:gs[n]+`   ·   Кнопка `+(t+1)}get capturing(){return this.listening||!!this.calibration}scanButtons(){if(!this.listening)return!1;let e=this.device;if(!e||!this.listening)return!1;let t=this.wheel.profile(e.key);for(let n=0;n<e.pad.buttons.length;n++){let r=e.pad.buttons[n].pressed,i=r&&!this.held[n];if(this.held[n]=r,i)return this.bind(t,n),!0}return!1}key(e){if(e===`Backspace`){this.back();return}let t=this.device;if(!t)return;let n=e===`Enter`||e===`NumpadEnter`,r=e===`ArrowDown`||e===`ArrowUp`,i=e===`ArrowLeft`||e===`ArrowUp`?-1:1;if(this.note=``,this.calibration)n?this.next(t,this.cursor===1):(this.step===3||this.step===4)&&(this.cursor=1-this.cursor);else if(this.buttons){if(this.listening)n&&this.bind(this.wheel.profile(t.key));else if(n)this.listen(t,this.cursor);else if(r)this.cursor=rt(this.cursor+i,_s.length);else{let e=rt(Math.floor(this.cursor/uc)+i,Math.ceil(_s.length/uc));this.cursor=Math.min(_s.length-1,e*uc+this.cursor%uc)}}else{let e=this.setupRows(t);r?this.cursor=rt(this.cursor+i,e.length):n||e[this.cursor].adjust?e[this.cursor].set(i):i<0?this.back():e[this.cursor].set(i)}}draw(e,t){let n=this.device,r=(n,r,i,a,o,s,c)=>{me(e,n,r,i,a,s),l(e,o,n+i/2,r+a/2,29,f,`center`,400),t.push({x:n,y:r,w:i,h:a,click:c})},i=this.wheel,a=n&&i.profile(n.key),o=this.note;if(!n){sc(e,484,252,0),l(e,i.supported?`Подключите руль`:`Браузер не видит контроллеры`,620,177,34,f,`left`);let t=i.supported?`Нажмите кнопку на руле, чтобы`:`Откройте игру по HTTPS в браузере`,n=i.supported?`браузер увидел устройство.`:`с поддержкой Gamepad API.`;l(e,t,620,242,28,_,`left`,400),l(e,n,620,281,28,_,`left`,400),i.supported&&l(e,`Если руль не появился, проверьте его в системе.`,621,345,24,_,`left`,400)}else if(this.calibration){let t=this.step,a=t===3||t===4;l(e,ac(e,n.pad.id,633),374,110,26,_,`left`,400),l(e,t<5?`Шаг `+(t+1)+` из 5`:`Проверка`,1228,110,25,f,`right`,400);for(let n=0;n<5;n++)e.fillStyle=n<=t?b:`#414449`,e.fillRect(372+n*173,140,164,4);if(this.review)l(e,`Проверьте руль и педали`,376,196,35,f,`left`),oc(e,i,this.review,268),o=this.note||`Верните руль в центр и отпустите педали`;else{let[r,s,c]=lc[t];a?cc(e,477,254,t===3):sc(e,477,254,t===0?0:t===1?-1:1),l(e,r,603,202,34,f,`left`),l(e,s,605,259,26,`#d7dbe2`,`left`,400),l(e,c,605,299,25,_,`left`,400);let u=t>0&&this.calibration.movement(i.devices,a);if(u&&(!this.note||t===1)){t===1&&(this.note=``);let r=i.find(u.device);o=(r&&u.device!==n.key?ac(e,r.pad.id,385,23)+`   ·   `:``)+(u.kind===`axis`?`Ось `:`Кнопка `)+(u.index+1)+`   ·   Сигнал есть`}}a?r(354,371,386,72,t===3?`Оставить W`:`Оставить S`,this.cursor===1,()=>this.next(n,!0)):r(354,371,386,72,`Отмена`,!1,()=>this.home()),r(750,371,509,72,(this.review?`Сохранить`:`Далее`)+`     ↵`,this.cursor===0,()=>this.next(n))}else if(this.buttons&&a){let i=Math.floor(this.cursor/uc)*uc;if(this.listening){let t=_s[this.cursor];l(e,gs[t],382,170,39,f,`left`),l(e,`Нажмите кнопку или лепесток на руле`,383,236,30,_,`left`,400),l(e,`Назначение сохранится автоматически.`,384,285,26,_,`left`,400),r(354,367,438,72,`Отмена`,!1,()=>this.back()),r(803,367,456,72,`Снять назначение    ↵`,!1,()=>this.bind(a))}else{l(e,`Лепестки и кнопки`,375,112,29,f,`left`,400),l(e,`‹      `+(1+i/uc)+` / `+Math.ceil(_s.length/uc)+`      ›`,1111,111,28,f,`center`,400),t.push({x:935,y:79,w:325,h:60,click:e=>this.key(e<1111?`ArrowLeft`:`ArrowRight`)});let r=305/uc;for(let o=i;o<Math.min(_s.length,i+uc);o++){let s=145+r*(o-i),c=_s[o],u=a.buttons[c];o===this.cursor?me(e,348,s,914,r):ge(e,369,s+r-2,874),l(e,gs[c],378,s+r/2,27,f,`left`,400),l(e,u===void 0?`Назначить    ›`:`Кнопка `+(u+1),1220,s+r/2,26,u===void 0?_:f,`right`,400),t.push({x:348,y:s,w:914,h:r,click:()=>this.listen(n,o)})}o||=`←   →    Страницы      ·      Enter    Назначить`}}else{let r=this.setupRows(n);a?(oc(e,i,a,171),i.complete(a)?this.cursor===4?o=`Меньше ход — резче отклик`:this.cursor===3&&(o=`Увеличьте, если руль дрожит у центра`):o=`Подключите педали или повторите калибровку`):(l(e,`Калибровка займёт пять шагов`,378,180,31,f,`left`),l(e,`Поворачивайте руль и нажимайте педали по подсказкам.`,379,229,26,_,`left`,400),l(e,`Подтверждайте каждое положение клавишей Enter.`,379,269,26,_,`left`,400)),r.forEach((o,s)=>{let c=s===0?57:(a?228:125)/(r.length-1),u=s===0?78:450-(r.length-s)*c,d=u+c/2;this.cursor===s?me(e,347,u,917,c):ge(e,365,u+c-1,885);let p=o.adjust&&(s!==0||i.devices.length>1);l(e,o.name,377,d,26,f,`left`,400);let m=s===0?ac(e,n.pad.id,525):o.value,h=s===0?902:1033;if(p){let t=s===0?304:167;for(let n of[-1,1])l(e,n<0?`‹`:`›`,h+n*t,d-2,36,f,`center`,400)}l(e,m,p?h:1229,d,26,f,p?`center`:`right`,400),t.push({x:347,y:u,w:917,h:c,click:e=>{this.note=``,this.cursor=s,o.set(e<h?-1:1)}})}),this.cursor===0&&i.devices.length>1&&(o=`←   →    Выберите устройство`),!o&&this.cursor===1&&(o=`Enter    Начать калибровку`)}ge(e,342,455,930,!0),l(e,`⌫   Назад`,376,484,26,f,`left`,400),t.push({x:342,y:455,w:188,h:57,click:()=>this.back()}),!i.persisted&&!this.calibration&&(o=`Настройки действуют только в этой вкладке`),l(e,o,1235,484,23,this.note&&this.calibration?b:_,`right`,400)}},fc=yt.map((e,t)=>t).sort((e,t)=>yt[e].s-yt[t].s),pc=73,mc=512,hc=439/fc.length,gc=641;function _c(e,t){return fc[rt(fc.indexOf(e)+t,fc.length)]}function vc(e,t){return e>gc||t<pc||t>=mc?-1:fc[Math.floor((t-pc)/hc)]}function yc(e,t,n,r){let i=yt[t];fe(e,`Место старта`,r),l(e,`До финиша`,607,35,25,_,`right`,400),it(e,i.s,i.x);let a=e.createLinearGradient(0,0,gc,0);a.addColorStop(0,`#1b1d21`),a.addColorStop(1,`#0c0d0f`),e.fillStyle=a,e.fillRect(0,pc,gc,439);for(let[r,i]of fc.entries()){let a=pc+hc*r,o=a+hc*.5,s=i===t;s?me(e,0,a,gc,hc,!0):O(e,74,a+hc-1,618,a+hc-1,`#303236`,1),r>0&&O(e,43,a,43,o-9,`#818994`,1.8),r<fc.length-1&&O(e,43,o+9,43,a+hc,`#818994`,1.8),e.beginPath(),e.arc(43,o,s?8:5.4,0,2*Math.PI),e.lineWidth=2.3,e.strokeStyle=s?f:`#a2acbc`,e.stroke(),n===i&&(e.fillStyle=b,e.fill());let c=s?f:`#d5d9de`;l(e,yt[i].name,74,o,28,c,`left`,400);let u=((M.length-yt[i].s)/1e3).toFixed(2).replace(`.`,`,`);l(e,u+` км`,608,o,26,s?f:_,`right`,400)}O(e,642,pc,642,mc,`#676b70`,2),e.fillStyle=`#07090de8`,e.fillRect(1058,85,206,51),O(e,1058,136,1264,136,b,2),l(e,`Выбрать   ↵`,1161,110,26,f,`center`,400)}var bc=.34,xc=1.96,Sc=3.126666666666667,Cc=`./cockpit/welcome/`,wc=250,Tc=332,Ec=439;function el(e,t){let n=A(1.71,1.94,t),r=A(bc,.61,t)*(1-A(1.85,1.96,t));if(r>0){e.save(),e.globalAlpha=r,e.translate(640,256),e.scale(1+n*.48,1.09*(1-.985*n)),g(e,-128,0,256,!1);let i=-230+465*A(.67,1.47,t);if(Math.abs(i)<218){e.globalCompositeOperation=`source-atop`;let t=e.createLinearGradient(i-65,-34,i+65,34);t.addColorStop(0,`#e8f4ff00`),t.addColorStop(.51,`#f3faff88`),t.addColorStop(1,`#e8f4ff00`),e.fillStyle=t,e.fillRect(-130,-48,260,96)}e.restore()}if(t<1.82||t>2.42)return;let i=A(1.88,2.4,t);e.save(),e.globalAlpha=A(1.82,1.94,t)*(1-A(2.16,2.42,t)),e.translate(640,256);for(let t of[-1,1]){e.save(),e.scale(t,1);let n=i*594,r=166+i*562,a=e.createLinearGradient(n,0,r,0);a.addColorStop(0,`#a5caf600`),a.addColorStop(.41,t<0?`#4b98ff`:`#fe4a3c`),a.addColorStop(.81,`#eff7ff`),a.addColorStop(1,`#c7e4ff00`),e.fillStyle=a,e.shadowBlur=14,e.shadowColor=t<0?`#196cff`:`#ff2521`,e.fillRect(n,-2,r-n,4),e.restore()}e.restore()}function tl(e,t){let n=e.createLinearGradient(0,0,0,512);for(let[e,t]of[[0,`#08090c`],[.47,`#121418`],[.64,`#26282d`],[.65,`#07080a`],[1,`#202328`]])n.addColorStop(e,t);e.fillStyle=n,e.fillRect(0,0,91,512),O(e,91,0,91,512,`#373940`,1.8);let r=e.createLinearGradient(0,0,92,0);r.addColorStop(0,`#33363b`),r.addColorStop(.55,`#afb4bc`),r.addColorStop(1,`#33363b`),e.fillStyle=r,e.fillRect(0,330,91,2),ft(e),e.lineWidth=7,e.strokeStyle=b,e.stroke(new Path2D(`M139 231L123 257L139 283`)),e.fillStyle=`#0e1014`,e.fill(new Path2D(`M1100 0L1124 46Q1130 58 1144 58H1280V0Z`)),e.lineWidth=2,e.strokeStyle=`#4b4d51`,e.stroke(new Path2D(`M1100 0L1124 46Q1130 58 1144 58H1280`)),e.strokeStyle=`#b9bdc2`,e.beginPath(),e.arc(1153,29,12,0,2*Math.PI),e.stroke(),e.fillStyle=`#e3e5e9`,e.fill(new Path2D(`M1147 33L1159 22L1156 37L1152 32Z`)),l(e,we(t),1256,31,29,f,`right`,400)}function nl(e,t,n,r,i){e.save(),e.globalAlpha=i,e.translate(186+(1-i)*16,r),e.lineWidth=1.8,e.strokeStyle=`#a4a7ad`,e.fillStyle=`#16181d`,e.beginPath(),e.roundRect(0,-24,72,48,6),e.fill(),e.stroke(),l(e,t,36,1,t===`E`?31:27,f,`center`,400),l(e,n,97,0,36,t===`E`?f:`#d5d8de`,`left`,400),e.restore()}function rl(e,t,n){e.save(),e.globalAlpha=n,e.translate(0,Ec);let r=e.createLinearGradient(177,0,721,0);r.addColorStop(0,`#383d43`),r.addColorStop(.46,`#777c83`),r.addColorStop(1,`#36394000`),e.fillStyle=r,e.fillRect(178,-51,559,1.8),e.strokeStyle=`#c2c8ce`,e.lineWidth=2.7,e.stroke(new Path2D(`M203 17C201 12 190 1 190 -5A13 13 0 1 1 216 -5C216 1 205 12 203 17Z`)),e.beginPath(),e.arc(203,-5,4.2,0,Math.PI*2),e.stroke(),l(e,`Старт`,231,1,27,`#c7cbd3`,`left`,400),e.strokeStyle=f,e.lineWidth=3.6,e.stroke(new Path2D(`M359 -10L349 0L359 10 M688 -10L698 0L688 10`)),l(e,yt[t].name,524,1,32,f,`center`,400),e.restore()}var il=class{animating=!0;car=new Image;sheets=[];decoded=new Map;current=-1;presented=0;async load(){this.car.src=Cc+`park.webp`;try{await this.car.decode(),this.sheets=await Promise.all([0,1,2,3,4].map(async e=>{let t=await fetch(Cc+e+`.webp`);if(!t.ok)throw Error(`Missing M4 frame sheet `+e);return t.blob()})),await this.decode(0)}catch(e){console.warn(`Using still vehicle portrait`,e)}}async decode(e){if(this.sheets[e])try{let t=await createImageBitmap(this.sheets[e]);this.animating&&e>=this.current?this.decoded.set(e,t):t.close()}catch(t){console.warn(`Could not decode M4 frame sheet`,e,t)}}settle(){this.animating=!1,this.sheets.length=0;for(let e of this.decoded.values())e.close();this.decoded.clear()}target(e,t){if(!(this.animating&&this.presented<2.62)){if(Math.abs(t-Ec)<52&&e>159&&e<740)return this.animating&&this.presented<2.87?void 0:e>315&&e<388?`previous`:e>659?`next`:`origins`;if(e<=154&&(t<100||Math.abs(t-257)<60))return`menu`;if(e>=161&&e<=679){if(Math.abs(t-wc)<41)return`engine`;if(Math.abs(t-Tc)<41)return`menu`}}}vehicle(e,t,n){let r=Math.floor((t-xc)*60);if(r<0)return;let i=Math.floor(r/15);this.animating&&i!==this.current&&(this.current=i,this.decode(i+1));let a=this.decoded.get(i);if(a)for(let[e,t]of this.decoded)e<i&&(t.close(),this.decoded.delete(e));if(e.save(),a)e.drawImage(a,r%5*624,Math.floor(r%15/5)*364,624,364,623,46,688,438);else if(this.animating&&this.sheets.length&&t<3.026666666666667){let t=this.decoded.get(i-1);t&&e.drawImage(t,2496,728,624,364,623,46,688,438)}else e.globalAlpha=A(2.2199999999999998,Sc,t),this.car.naturalWidth?e.drawImage(this.car,623,46,688,438):e.drawImage(n,632,127,633,289);e.globalCompositeOperation=`destination-in`;let o=e.createLinearGradient(623,0,683,0);o.addColorStop(0,`#0000`),o.addColorStop(1,`#000`),e.fillStyle=o,e.fillRect(0,0,1280,512);let s=e.createLinearGradient(0,46,0,484);s.addColorStop(0,`#0000`),s.addColorStop(.08,`#000`),s.addColorStop(.88,`#000`),s.addColorStop(1,`#0000`),e.fillStyle=s,e.fillRect(0,0,1280,512),e.restore()}draw(e,t,n,r,i){this.animating&&n>=Sc&&this.settle();let a=this.presented=this.animating?n:Sc;e.save(),e.clearRect(0,0,1280,512),this.vehicle(e,a,r),el(e,a),e.globalCompositeOperation=`destination-over`;let o=e.createRadialGradient(65,150,0,90,175,750);if(o.addColorStop(0,`#101218`),o.addColorStop(1,`#020305`),e.fillStyle=a<xc?`#020305`:o,e.fillRect(0,0,1280,512),e.globalCompositeOperation=`source-over`,a>=xc){e.globalAlpha=A(2.09,2.53,a),tl(e,t);let n=A(2.15,2.62,a);e.globalAlpha=n,e.fillStyle=f,e.textBaseline=`middle`,e.textAlign=`left`,e.font=`300 53px "Helvetica Neue", "Segoe UI", Arial, sans-serif`,e.fillText(`Добро пожаловать,`,182+(1-n)*17,97,491);let r=A(2.23,2.7,a);e.globalAlpha=r,e.fillText(`МАКС АНДРЕЕВ`,183+(1-r)*17,163,491),nl(e,`E`,`Завести двигатель`,wc,A(2.4,2.84,a)),nl(e,`Tab`,`Меню`,Tc,A(2.49,2.94,a)),rl(e,i,A(2.62,3.07,a))}e.restore()}},al=[`Поездка`,`Автомобиль`,`Дорога`,`Графика`,`Управление`,`Музыка`,`Рекорды`],ol=[`Свободный`,`Редкий`,`Плотный`,`Адаптивный`],sl={finish:`Финиш у Белоострова`,traffic:`Столкновение`,barrier:`Контакт с ограждением`,limit:`Граница трассы`},cl=[`M2 19L10 3L18 19L10 15Z`,`M2 15V10L5 4H15L18 10V15H2ZM2 9H18M5 12H7M13 12H15M4 15V18M16 15V18`,`M3 19L7 1M17 19L13 1M10 1V5M10 8V12M10 15V19`,`M1 3H19V15H1ZM10 15V18M6 18H14`,`M2 5H6M10 5H18M2 15H11M15 15H18M6 3H10V7H6ZM11 13H15V17H11Z`,`M5 15V5L16 2V13M5 8L16 5M5 15A2.5 2.5 0 1 1 4.99 15M16 13A2.5 2.5 0 1 1 15.99 13`,`M5 2H15V8Q10 19 5 8ZM10 13V18M6 18H14M5 4H1Q1 10 5 10M15 4H19Q19 10 15 10`].map(e=>new Path2D(e)),ll=e=>Math.round(e*100)+` %`,ul=e=>(e/1e3).toFixed(2).replace(`.`,`,`)+` км`,dl=class{screen;settings;car;run;sound;wheel;restart;engine;active=!1;paused=!1;welcoming=!1;cursor=-1;get choosing(){return this.cursor>=0}welcome=new il;get animating(){return this.welcoming&&this.welcome.animating}get focused(){return this.active||this.welcoming}page=0;carPhoto=new Image;index=-1;dirty=!0;last=-100;welcomeMinute=-1;boxes=[];detail=null;wheelMenu;get configuringWheel(){return this.active&&this.detail===`wheel`}get capturingWheel(){return this.configuringWheel&&this.wheelMenu.capturing}scanWheelButtons(){this.wheelMenu.scanButtons()&&(this.dirty=!0)}recordOffset=0;constructor(e,t,n,r,i,a,o,s){this.screen=e,this.settings=t,this.car=n,this.run=r,this.sound=i,this.wheel=a,this.restart=o,this.engine=s,this.wheelMenu=new dc(a,()=>{this.detail=null,this.index=6,this.dirty=!0})}async load(){this.carPhoto.src=`./cockpit/garage.png`,await Promise.all([this.carPhoto.decode(),this.welcome.load()])}get resultPage(){return this.run.finished&&this.page===0}open(e=0,t=!1){this.welcoming&&this.welcome.settle(),this.cursor=-1,this.active=!0,this.page=e,this.paused=t,this.index=-1,this.dirty=!0,this.detail=null,this.recordOffset=0,this.boxes.length=0}close(e=!1){this.run.finished?this.open(0):(e&&this.choosing&&this.cursor!==this.settings.origin&&(this.settings.origin=this.cursor,ta(this.settings)),this.cursor=-1,this.welcoming&&this.car.s!==yt[this.settings.origin].s?this.restart():(this.detail=null,this.active=this.paused=!1,this.index=-1,this.dirty=!0,this.boxes.length=0))}leaveWelcome(){this.welcoming&&(this.welcome.settle(),this.welcoming=!1,this.dirty=!0)}reset(e=!1){e||this.leaveWelcome(),this.cursor=-1,this.welcoming=e,this.detail=null,this.active=this.paused=!1,this.dirty=!0,this.index=-1,this.last=-100}tab(e){this.index=-1,this.page=rt(e,al.length),this.detail=null,this.recordOffset=0,this.dirty=!0}choose(e=0){this.open(),this.cursor=_c(this.settings.origin,e),e&&this.close(!0)}hover(e,t,n){let r=e*1280,i=t*512;if(this.choosing){let e=vc(r,i);return n&&e>=0&&e!==this.cursor&&(this.cursor=e,this.dirty=!0),e>=0||r>=645&&i>=73||r<90&&i<70}return this.welcoming&&!this.active?this.sound.waitingForInput||!!this.welcome.target(r,i):!0}tap(e,t){let n=e*1280,r=t*512;if(this.choosing){if(n<90&&r<70){this.close();return}let e=vc(n,r);e>=0&&(this.cursor=e),(e>=0||n>=645&&r>=73)&&this.close(!0);return}if(this.welcoming&&!this.active){let e=this.welcome.target(n,r);if(!e)return;this.welcome.settle(),this.dirty=!0,e===`engine`?this.engine():e===`menu`?this.open():e===`origins`?this.choose():this.choose(e===`previous`?-1:1);return}if(!this.active){let e=n<98&&r>=69?[5,2,1,0][Math.floor((r-69)/111)]:0;this.open(e);return}let i=this.boxes.find(e=>n>=e.x&&n<=e.x+e.w&&r>=e.y&&r<=e.y+e.h);i&&(i.click(n),this.dirty=!0)}key(e){if(this.dirty=!0,this.choosing){e===`Backspace`?this.close():e===`Enter`||e===`NumpadEnter`?this.close(!0):this.cursor=_c(this.cursor,e===`ArrowDown`||e===`ArrowRight`?1:-1);return}if(this.welcoming&&!this.active){this.choose(e===`ArrowLeft`?-1:+(e===`ArrowRight`));return}if(this.configuringWheel){this.wheelMenu.key(e);return}if(e===`Backspace`){this.index>=0?this.index=-1:this.detail?this.detail=null:this.close();return}let t=this.items();if(e===`ArrowDown`||e===`ArrowUp`){let n=e===`ArrowDown`?1:-1;this.index<0?this.tab(this.page+n):this.index=rt(this.index+n,t.length)}if((e===`ArrowRight`||e===`Enter`||e===`NumpadEnter`)&&(this.index<0?this.index=0:t[this.index]?.change?this.change(t[this.index],1):this.index=-1),e===`ArrowLeft`){let e=t[this.index];this.index<0?this.close():!e?.change||e.primary||e.button?this.index=-1:this.change(e,-1)}}change(e,t){e.change?.(t),this.configuringWheel||ta(this.settings),this.dirty=!0}items(){let e=this.settings,n=this.run,r=this.car,i=t=>()=>{e[t]=!e[t]},a=t=>n=>{let i=w[rt(w.indexOf(e[t])+n,w.length)];t===`mode`?r.setMode(Ci(e,i)):(e[t]=i,e.mode!==e.m1&&e.mode!==e.m2&&(e.modeBeforePreset=null))},o=(t,n)=>r=>{e[t]=rt(e[t]+r,n.length)},s=(t,n,r,i)=>a=>{e[t]=Math.round(1e3*x(e[t]+a*i,n,r))/1e3},c={key:`Новый заезд`,value:`↵`,change:()=>this.restart(),primary:!0};switch(this.page){case 0:if(n.practice){let e=n.practice,i=e=>e==null?`—`:e.toFixed(2).replace(`.`,`,`)+` с`,a=[{key:`Время   /   путь`,value:t(n.elapsed)+`    `+ul(n.distance)},{key:`Разгон   0 – 100 км/ч`,value:i(e.to100)},{key:`Разгон   100 – 200 км/ч`,value:i(e.to200)},{key:`Торможение   100 – 0 км/ч`,value:e.braking==null?`—`:e.braking.toFixed(1).replace(`.`,`,`)+` м`},{key:`Боковая перегрузка`,value:e.peakLateral.toFixed(2).replace(`.`,`,`)+` g`},{key:`Максимум`,value:Math.round(n.maxSpeed)+` км/ч`}];return n.finished?a.unshift({key:sl[n.reason],value:`Тренировка`}):n.active?a.push({...c,key:`Повторить тренировку`}):r.running||a.push({key:`Запустить двигатель`,value:`↵`,primary:!0,change:()=>{this.close(),this.engine()}}),a}return n.finished?[{key:sl[n.reason],value:n.score+` очк.`},{key:`Время   /   путь`,value:t(n.elapsed)+`    `+ul(n.distance)},{key:`Обгоны   /   опасные`,value:n.overtakes+`    /    `+n.nearMisses},{key:`Максимум`,value:Math.round(n.maxSpeed)+` км/ч`},{key:n.persisted?`Личный рекорд`:`Рекорд только в этой вкладке`,value:(n.records[0]?.score??n.score)+` очк.`}]:[{key:`Время   /   путь`,value:t(n.elapsed)+`    `+ul(n.distance)},{key:`Счёт   /   серия`,value:n.score+`    ×`+n.combo.toFixed(1)},{key:`Обгоны   /   опасные`,value:n.overtakes+`    /    `+n.nearMisses},{key:`Максимум`,value:Math.round(n.maxSpeed)+` км/ч`},r.running?{key:`Средняя скорость`,value:(n.elapsed>0?Math.round(n.distance*3.6/n.elapsed):0)+` км/ч`}:{key:`Запустить двигатель`,value:`↵`,primary:!0,change:()=>{this.close(),this.engine()}},...n.active?[c]:[]];case 1:return[{key:`Режим`,value:r.mode,change:a(`mode`)},{key:`M1`,value:e.m1,change:a(`m1`)},{key:`M2`,value:e.m2,change:a(`m2`)},{key:`Коробка`,value:r.manual?`Ручная`:`Автомат`,change:()=>r.toggleManual()},{key:`Руки на руле`,value:e.hands?`Видны`:`Скрыты`,change:i(`hands`)},{key:`Топливо`,value:r.fuel.toFixed(1)+` л     `+Math.round(r.fuel*10)+` км`}];case 2:return[{key:n.practice?`Поток на старте`:`Движение`,value:ol[y.indexOf(e.traffic)],change:t=>{e.traffic=y[rt(y.indexOf(e.traffic)+t,y.length)]}},{key:`Погода`,value:yi[e.weather],change:o(`weather`,yi)},{key:`Время суток`,value:bi[e.hour],change:o(`hour`,bi)},{key:`Место старта`,value:yt[e.origin].name,change:t=>{e.origin=_c(e.origin,t)}},{key:n.practice?`Начать с потоком`:`Начать отсюда`,value:ul(M.length-yt[e.origin].s)+`    ↵`,change:()=>this.restart(!1),primary:!0},{key:`Тренировка`,value:`Без попутных машин    ↵`,change:()=>this.restart(!0),button:!0}];case 3:return[{key:`Детализация`,value:_i[e.quality],change:o(`quality`,_i)},{key:`Частота кадров`,value:vi[e.power].name,change:o(`power`,vi)},{key:`Динамич. разрешение`,value:e.dynamic?`Вкл.`:`Выкл.`,change:i(`dynamic`)},{key:`Экспозиция`,value:(e.exposure>0?`+`:``)+e.exposure.toFixed(1)+` EV`,change:s(`exposure`,-1.5,1.5,.1),bar:(e.exposure+1.5)/3},{key:`Глубина теней`,value:ll(e.contrast),change:s(`contrast`,.5,1.5,.05),bar:e.contrast-.5},{key:`Яркость дисплея`,value:ll(e.brightness),change:s(`brightness`,.25,1.35,.05),bar:(e.brightness-.25)/1.1},{key:`Исходное освещение`,value:`↺`,change:()=>{e.contrast=1,e.exposure=0,e.brightness=1},primary:!0}];case 4:return this.detail===`keys`?[{key:`Пуск   /   ручник   /   селектор`,value:`E   /   Пробел   /   G`},{key:`Газ   /   тормоз   /   руль`,value:`W ↑   /   S ↓   /   A D ← →`},{key:`Передачи   /   автомат`,value:`Shift   Ctrl   /   M`},{key:`Фары   /   дальний   /   дворники`,value:`L   /   K   /   V`},{key:`Повороты   /   аварийка`,value:`Q   R   /   H`},{key:`Новый заезд после удара`,value:`Пробел`},{key:`Сбросить настройки управления`,value:`↺`,change:()=>{e.fov=Si.fov,e.reach=e.height=0,e.sensitivity=e.motion=e.steeringScale=1,e.centering=Si.centering,e.gapAssist=Si.gapAssist},button:!0},{key:`Вернуться`,value:`↵`,change:()=>{this.detail=null,this.index=-1},primary:!0}]:this.detail===`seat`?[{key:`Угол обзора`,value:e.fov+`°`,change:s(`fov`,43,76,1),bar:(e.fov-43)/33},{key:`Высота сиденья`,value:Math.round(e.height*1e3)+` мм`,change:s(`height`,-.055,.055,.005),bar:(e.height+.055)/.11},{key:`Сдвиг сиденья`,value:Math.round(e.reach*1e3)+` мм`,change:s(`reach`,-.085,.06,.005),bar:(e.reach+.085)/.145},{key:`Камера   /   F`,value:e.chase?`Сзади`:`Из салона`,change:i(`chase`)},{key:`Исходная посадка`,value:`↺`,change:()=>{e.fov=Si.fov,e.reach=e.height=0},button:!0},{key:`Вернуться`,value:`↵`,change:()=>{this.detail=null,this.index=-1},primary:!0}]:[{key:`Реакция руля`,value:ll(e.steeringScale),change:s(`steeringScale`,.75,1.15,.05),bar:(e.steeringScale-.75)/.4},{key:`Возврат к центру полосы`,value:e.centering?ll(e.centering):`Выкл.`,change:s(`centering`,0,1,.05),bar:e.centering},{key:`Помощь при перестроении`,value:e.gapAssist?`Вкл.`:`Выкл.`,change:i(`gapAssist`)},{key:`Движение камеры`,value:e.motion?ll(e.motion):`Выкл.`,change:s(`motion`,0,1.5,.1),bar:e.motion/1.5},{key:`Чувствительность мыши`,value:ll(e.sensitivity),change:s(`sensitivity`,.35,2.25,.1),bar:(e.sensitivity-.35)/1.9},{key:`Посадка и обзор`,value:`↵`,change:()=>{this.detail=`seat`,this.index=-1},button:!0},{key:`Руль и педали`,value:this.wheel.active?`Подключён    ›`:`Настроить    ›`,change:()=>{this.detail=`wheel`,this.wheelMenu.open()},button:!0},{key:`Клавиши и сброс`,value:`›`,change:()=>{this.detail=`keys`,this.index=-1},button:!0}];case 5:return[{key:`NIGHTSHIFT`,value:`Пулково • 23:17`},{key:`Воспроизведение`,value:e.music?`Пауза`:`Играть`,change:i(`music`),primary:!0},{key:`Громкость музыки`,value:ll(e.musicVolume),change:s(`musicVolume`,0,1,.05),bar:e.musicVolume},{key:`Общий звук`,value:ll(e.volume),change:s(`volume`,0,1,.05),bar:e.volume},{key:t(this.sound.musicTime),value:t(this.sound.musicDuration),bar:this.sound.musicTime/this.sound.musicDuration}];default:{let e=this.recordOffset,t=n.records.slice(e,e+5).map((t,n)=>({key:e+n+1+`    `+new Date(t.date).toLocaleDateString(`ru-RU`)+`    `+ol[y.indexOf(t.mode)],value:ul(t.distance)+`    `+t.score+` очк.`}));return t.length||t.push({key:`Заверши первый заезд`,value:``}),n.records.length>5&&t.push({key:e?`Предыдущие`:`Следующие`,value:`↵`,primary:!0,change:()=>{this.recordOffset=e?0:5,this.index=-1}}),t}}}draw(e,t){let n=this.car,r=this.run;if(!this.dirty){if(this.animating){if(Math.floor(this.last*60)===Math.floor(t*60))return}else if(this.welcoming&&(!this.active||this.choosing)){if(this.welcomeMinute===Math.floor(e/60))return}else if(t>=this.last&&t-this.last<(this.configuringWheel?.05:this.active?.24:n.speed>.3?.13:.5))return}this.dirty=!1,this.last=t,this.boxes.length=0;let{ctx:i,texture:a}=this.screen;this.welcoming&&(!this.active||this.choosing)?(this.welcomeMinute=Math.floor(e/60),this.choosing?yc(i,this.cursor,this.settings.origin,e):this.welcome.draw(i,e,t,this.carPhoto,this.settings.origin)):this.active?this.paint(i,e):Te(i,n.s,n.x,e,n.running,r.distance,r.score,n.mode,this.settings.music,!!r.practice,r.reason===`finish`),a.needsUpdate=!0}replay(e){let t=e.createLinearGradient(0,405,0,503);t.addColorStop(0,`#651014`),t.addColorStop(.68,`#9b1219`),t.addColorStop(1,`#c71d22`),e.fillStyle=t,e.fillRect(342,405,922,98),O(e,342,405,1264,405,`#b73539`,2),O(e,342,502,1264,502,`#ff5750`,3),e.save(),e.translate(403,454),e.lineWidth=4.5,e.lineCap=`round`,e.lineJoin=`round`,e.strokeStyle=f,e.beginPath(),e.arc(0,0,20,-Math.PI*.79,Math.PI*.94),e.stroke(),e.beginPath(),e.moveTo(-14,-26),e.lineTo(-16,-11),e.lineTo(-1,-10),e.stroke(),e.restore(),l(e,this.run.reason===`finish`?`Повторить`:`Новый заезд`,451,455,40,f,`left`,600),e.strokeStyle=`#ffe3e0`,e.lineWidth=2.5,e.beginPath(),e.roundRect(1023,427,204,54,9),e.stroke(),l(e,`Пробел`,1044,455,29,f,`left`,500),e.beginPath(),e.moveTo(1165,454),e.lineTo(1165,462),e.lineTo(1205,462),e.lineTo(1205,454),e.stroke(),this.boxes.push({x:342,y:405,w:922,h:98,click:()=>this.restart()})}paint(e,t){let n=this.run,r=this.resultPage&&n.reason===`finish`?n.practice?`Тренировка завершена`:`Маршрут пройден`:n.practice&&this.page===0?`Тренировка`:this.resultPage?`Итоги заезда`:this.paused||this.run.active&&!n.finished?`Пауза`:`Мой BMW`;fe(e,this.configuringWheel?`Руль и педали`:r,t,this.settings.music),this.boxes.push({x:0,y:0,w:95,h:67,click:()=>this.close()});let i=this.page===1,a=i?834:1264,o=e.createLinearGradient(0,0,320,0);o.addColorStop(0,`#1d1e20`),o.addColorStop(1,`#0c0d0e`),e.fillStyle=o,e.fillRect(0,72,329,440);for(let t=0;t<al.length;t++){let n=76+t*61.6,r=t===this.page;r&&me(e,0,n,329,61,this.index<0),e.save(),e.translate(30,n+18),e.scale(1.28,1.28),e.strokeStyle=r?f:`#b9bdc1`,e.lineWidth=1.48,e.stroke(cl[t]),e.restore(),l(e,al[t],80,n+31,29,r?f:`#c5c6c9`,`left`,400),this.boxes.push({x:0,y:n,w:329,h:61.6,click:()=>this.tab(t)})}let s=e.createLinearGradient(0,71,0,512);if(s.addColorStop(0,`#191a1c`),s.addColorStop(.48,`#bbbec2`),s.addColorStop(1,`#2c2e31`),e.fillStyle=s,e.fillRect(328,72,2,440),this.configuringWheel){this.wheelMenu.draw(e,this.boxes);return}if(i){let t=e.createRadialGradient(1058,287,8,1058,287,199);t.addColorStop(0,`#252933`),t.addColorStop(1,`#030406`),e.fillStyle=t,e.fillRect(841,75,438,360),this.carPhoto.naturalWidth&&e.drawImage(this.carPhoto,819,129,472,204),g(e,884,380,112),l(e,`Competition`,1015,382,30,`#d0d2d7`,`left`,500,!0)}let c=this.items(),u=(this.resultPage?312:369)/Math.max(5,c.length),d=c.length>7?26:29;for(let[t,n]of c.entries()){let r=82+t*u,o=r+u*.5,s=t===this.index;s||n.primary?me(e,342,r,a-342,u,s):ge(e,363,r+u-1,a-363),l(e,n.key,i?360:378,o,i?25.5:d,s?f:`#c9cbcf`,`left`,400);let c=n.change&&!n.primary&&!n.button,p=i?701:1040,m=i?117:178;if(c)for(let t of[-1,1]){let n=p+t*m;e.lineWidth=3.25,e.strokeStyle=s?f:`#aeb0b6`,e.beginPath(),e.moveTo(n-3*t,o-8.6),e.lineTo(n+5*t,o),e.lineTo(n-3*t,o+8.6),e.stroke()}l(e,n.value,c?p:a-24,o,i?26:d,n.change?f:`#c3c6cb`,c?`center`:`right`,400),n.bar!==void 0&&(O(e,903,r+u-9,1177,r+u-9,`#56575b`,2),O(e,903,r+u-9,903+274*n.bar,r+u-9,s?`#f7baba`:b,3)),n.change&&this.boxes.push({x:342,y:r,w:a-342,h:u,click:e=>{this.index=t,this.change(n,e<p?-1:1)}})}if(this.resultPage){this.replay(e);return}let p=n.finished?n.reason===`finish`||n.practice?`Повторить`:`Новый заезд`:this.welcoming?`К приветствию`:this.paused||n.active?`Продолжить`:`За руль`,m=this.page===4&&!this.detail&&(this.index===1||this.index===2)?this.car.mode===`2WD`?`2WD   /   Ручное руление`:this.index===1?`Только при ровном ходе у центра`:n.practice?`Работает в потоке`:`Малая поправка в тесном зазоре`:n.practice&&this.page===0?`Без записи в рекорды`:n.finished&&!n.persisted&&!n.practice?`Рекорд только в этой вкладке`:this.index>=0?`⌫   К разделам`:this.page===4?this.detail===`seat`?`Посадка и обзор`:this.car.mode===`2WD`?`2WD   /   Ручное руление`:`F   Камера      C   Взгляд вперёд`:`M4 Competition   /   `+this.car.mode;ge(e,342,455,930,!0),l(e,m,369,483,22,_,`left`,400),n.reason===`finish`?(me(e,959,456,307,55,!0),l(e,p,1112,483,29,f,`center`,400)):l(e,p+`    ›`,1235,483,28,`#dadbdd`,`right`,400),this.boxes.push({x:880,y:455,w:396,h:57,click:()=>{n.finished?this.restart():this.close()}})}},fl=100/3.6,pl=class{longitudinal=0;lateral=0;peakLateral=0;to100;to200;braking;speed=0;distance=0;clock=0;reached100=!1;split;brakingFrom;step(e,t){this.longitudinal=Se(this.longitudinal,t.ax/st,e,.075),this.lateral=Se(this.lateral,t.ay/st,e,.075),this.peakLateral=Math.max(this.peakLateral,Math.abs(this.lateral));let n=t.speed;if(n<=0)this.brakingFrom!=null&&(this.braking=t.distance-this.brakingFrom),this.brakingFrom=this.split=void 0,this.clock=0,this.reached100=!1;else{let r=n-this.speed;this.speed<fl&&n>=fl&&(this.split=this.clock+e*(fl-this.speed)/r,this.reached100||(this.to100=this.split),this.reached100=!0,this.to200=void 0),this.split!=null&&this.speed<2*fl&&n>=2*fl&&(this.to200=this.clock+e*(2*fl-this.speed)/r-this.split,this.split=void 0),this.speed>=fl&&n<fl&&t.brake>=.05&&(this.brakingFrom=nt(this.distance,t.distance,(fl-this.speed)/r)),t.brake<.05&&(this.brakingFrom=void 0),this.clock+=e}this.speed=Math.max(0,n),this.distance=t.distance}},ml=N.length/2,hl=N.width/2,gl=-200,_l=class{gap=0;halfSpan=0;side=0;ns=0;nx=0;depth=0;enter=0;leave=1;entryS=0;entryX=0;entryDepth=0;axis(e,t,n,r,i,a,o){let s=r*e+i*t,c=a*e+o*t,l=Math.abs(s)-n;l>this.gap&&(this.gap=l,this.ns=s<0?-e:e,this.nx=s<0?-t:t);let u=s-c;if(Math.abs(u)<1e-9){l>0&&(this.leave=-1/0);return}let d=(-n-c)/u,f=(n-c)/u,p=Math.min(d,f);if(this.leave=Math.min(this.leave,Math.max(d,f)),p>this.enter){this.enter=p;let r=u>0?-1:1;this.entryS=r*e,this.entryX=r*t,this.entryDepth=n-r*s}}traffic(e,t,n,r){let i=t.s-e.s,a=t.x-e.x,o=Math.cos(e.yaw),s=Math.sin(e.yaw),c=Math.cos(t.yaw),l=Math.sin(t.yaw),u=Math.abs(c*o+l*s),d=Math.abs(c*s-l*o),f=t.length/2,p=t.width/2;return this.halfSpan=ml*Math.abs(o)+hl*Math.abs(s)+f*Math.abs(c)+p*Math.abs(l),this.gap=this.enter=-1/0,this.leave=1,this.axis(o,s,ml+f*u+p*d,i,a,n,r),this.axis(-s,o,hl+p*u+f*d,i,a,n,r),this.axis(c,l,f+ml*u+hl*d,i,a,n,r),this.axis(-l,c,p+hl*u+ml*d,i,a,n,r),this.enter>=0&&this.enter<=this.leave?(this.ns=this.entryS,this.nx=this.entryX,this.depth=this.entryDepth,!0):(this.depth=-this.gap,this.gap<=0)}boundary(e){if(e.s<gl)return this.ns=-1,this.nx=0,this.depth=gl-e.s,`limit`;let t=ut(e.s,E.halfLength+N.length);if(t-e.s<E.halfLength+N.length){let n=ct(t);for(let r=0;r<=n;r++){let i=(r-2)*M.laneWidth+(r===0?-.57:r===n?1.1:0);if(Math.abs(i-e.x)>3.2)continue;let a={s:t,x:i,yaw:0,length:E.halfLength*2,width:E.islandWidth};if(this.traffic(e,a,t-e.s,i-e.x))return`barrier`}}let n=Math.cos(e.yaw),r=Math.sin(e.yaw);this.depth=0;for(let t=0;t<4;t++){let i=t&1?ml:-ml,a=t&2?hl:-hl,o=e.s+i*n-a*r,s=e.x+i*r+a*n,c=s-_e(o),l=M.left-s;if(l>this.depth&&(this.depth=l,this.ns=0,this.nx=-1),c>this.depth){let e=_e(o+.5)-_e(o-.5);this.nx=1/Math.sqrt(1+e*e),this.ns=-e*this.nx,this.depth=c*this.nx}}return this.depth>0?`barrier`:null}resolve(e,t,n=0){let r=Math.cos(e.yaw),i=Math.sin(e.yaw),a=r*this.ns+i*this.nx,o=r*this.nx-i*this.ns,s=t?t.s-e.s:0,c=t?t.x-e.x:0,l=c*r-s*i;this.side=Math.abs(o)>.5?o>0?1:-1:Math.abs(l)<.35?0:l>0?1:-1;let u=ml*x(a/.04,-1,1),d=hl*x(o/.04,-1,1);t&&(Math.abs(a)<=.7&&(u=x((s*r+c*i)/2,-ml,ml)),Math.abs(o)<=.7&&(d=x(l/2,-hl,hl)));let f=u*o-d*a,p=(t?.speed??0)*this.ns+n*this.nx,m=Math.max(0,e.speed*a+e.lateralSpeed*o+e.yawRate*f-p);if(m>0){let n=Math.min(1,(t?1.5:.58)*N.yawInertia/(N.mass*Math.max(.01,m*Math.abs(f)))),r=1.06*m/(1+N.mass*(f*n)**2/N.yawInertia);e.impact(-r*a,-r*o,n*u,n*d)}return e.s-=this.ns*(this.depth+.002),e.x-=this.nx*(this.depth+.002),m}},vl=`nightshift.records.1`;function yl(){try{return globalThis.localStorage??null}catch{return null}}function bl(e){if(!e||typeof e!=`object`)return!1;let t=e;return y.includes(t.mode)&&typeof t.date==`string`&&Number.isFinite(Date.parse(t.date))&&[t.elapsed,t.distance,t.maxSpeed].every(e=>Number.isFinite(e)&&e>=0)&&[t.overtakes,t.nearMisses,t.score].every(e=>Number.isSafeInteger(e)&&e>=0)&&t.nearMisses<=t.overtakes}function xl(e){return e.sort((e,t)=>t.score-e.score||t.overtakes-e.overtakes||t.distance-e.distance).slice(0,8)}function Sl(e){try{let t=JSON.parse(e?.getItem(vl)??`[]`);return Array.isArray(t)?xl(t.filter(bl)):[]}catch{return[]}}function Cl(e,t){if(!e)return!1;try{return e.setItem(vl,JSON.stringify(t)),!0}catch{return!1}}var wl=class{seen=0;ds=0;dx=0;x=0;armed=!1;passed=!1;protected=!1;closest=1/0;relative=0},Tl=class{practice;active=!1;crashed=!1;finished=!1;crashTime=0;finishTime=0;get finishing(){return this.reason===`finish`&&!this.finished}reason=null;impactSpeed=0;impactSide=0;score=0;combo=1;elapsed=0;distance=0;maxSpeed=0;overtakes=0;nearMisses=0;result=null;records;persisted=!1;contacts=new _l;passages=new Map;store;tick=0;startDistance=0;furthest=0;points=0;lastPass=0;constructor(e=yl()){this.store=e,this.records=Sl(e)}reset(e=!1){this.practice=e?new pl:void 0,this.active=this.crashed=this.finished=this.persisted=!1,this.reason=this.result=null,this.impactSide=this.impactSpeed=this.crashTime=this.finishTime=0,this.elapsed=this.distance=this.maxSpeed=this.overtakes=this.nearMisses=0,this.lastPass=this.score=this.points=this.tick=0,this.combo=1,this.passages.clear()}step(e,t,n,r){if(this.finished)return;this.finishing?(this.finishTime+=e,t.running&&this.finishTime+1e-8>=.25&&t.stop(),this.finished=this.finishTime+1e-8>=2.85):this.crashed||this.practice?.step(e,t);let i=t.speed*Math.cos(t.yaw)-t.lateralSpeed*Math.sin(t.yaw);if(!this.reason&&!this.active&&t.running&&Math.abs(t.speed)>.2&&(this.active=!0,this.startDistance=Math.max(0,t.distance-Math.abs(t.speed)*e),this.furthest=t.s-i*e),this.crashed)this.crashTime+=e,this.finished=this.crashTime+1e-8>=.5;else if(this.active){this.elapsed+=e,this.distance=Math.max(0,t.distance-this.startDistance),this.maxSpeed=Math.max(this.maxSpeed,Math.abs(t.speed)*3.6);let n=Math.max(0,t.s-this.furthest);this.furthest+=n,this.elapsed-this.lastPass>4&&(this.combo=Math.max(1,this.combo-.5*e)),this.points+=n*.2+(n>3*e?2*e:0),this.practice||(this.score=Math.floor(this.points))}this.tick++;for(let a of n)this.observe(t,a,i,e,r);for(let[e,t]of this.passages)t.seen!==this.tick&&this.passages.delete(e);let a=this.contacts.boundary(t);if(a){let e=this.contacts.resolve(t);this.active&&this.crash(a,e,r)}else this.active&&t.s>=M.length&&(this.active=!1,this.reason=`finish`,this.save(r))}observe(e,t,n,r,i){let a=t.s-e.s,o=t.x-e.x,s=this.passages.get(t.id);if(!s){if(Math.abs(a)>12)return;s=new wl,this.passages.set(t.id,s)}let c=s.seen?s.ds:a,l=s.seen?s.dx:o,u=s.seen?(t.x-s.x)/r:Math.tan(t.yaw)*Math.max(10,t.speed);if(s.seen=this.tick,s.ds=a,s.dx=o,s.x=t.x,Math.abs(a)>12)return;if(this.contacts.traffic(e,t,c,l)){if(a<-1&&n>=-.1&&t.speed>n&&(Math.abs(e.speed)<.7||this.elapsed<2&&this.distance<15)&&(s.protected=!0),n<-.1&&(s.protected=!1),!s.protected&&(this.active||this.crashed||this.finishing)){let n=this.contacts.resolve(e,t,u);s.ds=t.s-e.s,s.dx=t.x-e.x,this.active&&this.crash(`traffic`,n,i)}return}if(s.protected=!1,!this.active||s.passed)return;let d=this.contacts.halfSpan;a>=d?(s.armed=!0,s.closest=1/0,s.relative=0):s.armed&&(a>-d?(s.closest=Math.min(s.closest,this.contacts.gap),c>0&&a<=0&&(s.relative=n-t.speed)):(s.armed=!1,s.relative>0&&s.closest<=2.8&&n>0&&(this.award(s),s.passed=!0)))}award(e){this.overtakes++;let t=e.closest<.75;t&&this.nearMisses++;let n=(1-e.closest/2.8)**2,r=70+e.relative*3.6*1.2+125*n+(t?60:0);this.points+=Math.round(r*this.combo),this.score=Math.floor(this.points),this.combo=Math.min(5,this.combo+(t?.5:.25)),this.lastPass=this.elapsed}crash(e,t,n){this.active=!1,this.crashed=!0,this.reason=e,this.impactSpeed=t,this.impactSide=this.contacts.side,this.save(n)}save(e){this.result={mode:e,date:new Date().toISOString(),score:this.score,elapsed:this.elapsed,distance:this.distance,maxSpeed:this.maxSpeed,overtakes:this.overtakes,nearMisses:this.nearMisses},this.practice||(this.records=xl([this.result,...this.records]),this.persisted=Cl(this.store,this.records))}},El=class{edges=[];held=0;clear(){this.edges.length=0,this.held=0}record(e,t){let n=this.edges.at(-1);(n?.value??this.held)!==t&&(this.edges.length===64&&(this.held=this.edges.shift().value),this.edges.push({time:Math.max(n?.time??0,e),value:t}))}sample(e,t){if(!this.edges.length)return this.held;let n=e-t,r=0;for(;this.edges.length&&this.edges[0].time<=e;){let e=this.edges.shift(),t=Math.max(n,e.time);r+=(t-n)*this.held,this.held=e.value,n=t}let i=(r+(e-n)*this.held)/t;return Math.abs(i)<1e-9?0:Math.max(-1,Math.min(1,i))}};function eu(e=0){if(!Number.isFinite(e))return 0;let t=Math.min(1,Math.max(0,(Math.abs(e)-.095)/.905));return t?Math.sign(e)*t*(.58+.42*t):0}var tu=new Set(`KeyW.KeyS.KeyA.KeyD.Space.ShiftLeft.ShiftRight.ControlLeft.ControlRight.KeyM.KeyE.KeyL.KeyK.KeyQ.KeyR.KeyH.KeyV.KeyC.KeyF.KeyG.KeyP.Digit1.Digit2.Tab.Escape.F3.ArrowLeft.ArrowRight.ArrowUp.ArrowDown.Enter.NumpadEnter.Backspace.KeyB.KeyN`.split(`.`)),nu=[`KeyE`,`KeyB`,`KeyM`,`KeyV`,`ControlLeft`,`ShiftLeft`,``,``,`Tab`,`Escape`,`KeyC`,`KeyH`,`KeyK`,`KeyL`,`KeyQ`,`KeyR`,``],ru=[`KeyE`,`Backspace`,`Tab`,``,`ArrowLeft`,`ArrowRight`,``,``,`Tab`,`Escape`,`KeyC`,``,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,``],iu=[`Enter`,`Backspace`,`Tab`,``,`ArrowLeft`,`ArrowRight`,``,``,`Tab`,`Escape`,``,``,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`],au={ArrowUp:`KeyW`,ArrowDown:`KeyS`,ArrowLeft:`KeyA`,ArrowRight:`KeyD`},ou=(e=0)=>Math.sign(e)*x((Math.abs(e)-.13)/.87),su=class{driver;interaction;settings;send;wake;screen;wheel;pause;exterior;input={throttle:0,brake:0,steer:0,handbrake:!1,steeringScale:1};down=new Set;steering=new El;overlap=new El;opposingKeys=!1;gas=new El;brake=new El;hand=new El;stick=0;previous=[];capture=-1;location={x:0,y:0};moved=!1;active;suspended=!1;wheelCommand=e=>{this.wake(),this.send(e)};abort=new AbortController;constructor(e,t,n,r,i,a,o,s,c,l){this.driver=t,this.interaction=n,this.settings=r,this.send=i,this.wake=a,this.screen=o,this.wheel=s,this.pause=c,this.exterior=l;let u=this.abort.signal,d=e=>{let t=e.timeStamp>1e12?e.timeStamp-performance.timeOrigin:e.timeStamp;switch(au[e.code]??e.code){case`KeyA`:case`KeyD`:this.steering.record(t,this.keyboardSteer),this.overlap.record(t,Number(this.bothDown));break;case`KeyW`:this.gas.record(t,Number(this.throttleDown));break;case`KeyS`:this.brake.record(t,Number(this.brakeDown));break;case`Space`:this.hand.record(t,Number(this.down.has(`Space`)))}};addEventListener(`keydown`,e=>{!tu.has(e.code)||e.altKey||e.metaKey||e.isComposing||(e.preventDefault(),e.repeat||this.down.has(e.code)||(this.wake(),au[e.code]&&this.screen.focused?this.send(e.code):(this.down.add(e.code),d(e),this.send(au[e.code]??e.code))))},{signal:u}),addEventListener(`keyup`,e=>{this.down.delete(e.code)&&d(e)},{signal:u}),addEventListener(`blur`,()=>{this.suspended=!0,this.clear()},{signal:u}),addEventListener(`focus`,()=>{this.suspended=!1},{signal:u}),e.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:u}),e.addEventListener(`pointerdown`,t=>{this.capture!==-1||t.button>2||(this.wake(),this.location.x=t.clientX,this.location.y=t.clientY,this.moved=!1,this.capture=t.pointerId,e.setPointerCapture(t.pointerId))},{signal:u}),e.addEventListener(`pointermove`,t=>{if(this.capture===t.pointerId){let n=t.clientX-this.location.x,r=t.clientY-this.location.y;if(!this.moved&&n*n+r*r<14)return;this.moved=!0,this.screen.focused||(this.driver.dragging=!0,this.driver.drag(n,r,this.settings.sensitivity),e.style.cursor=`grabbing`),this.location.x=t.clientX,this.location.y=t.clientY}else this.hover(t)},{signal:u}),e.addEventListener(`pointerup`,e=>{if(e.pointerId===this.capture){if(!this.moved&&!e.button&&!this.exterior()){let t=this.interaction.pick(e.clientX,e.clientY);t&&this.send(t.control,t)}this.capture=-1,this.driver.dragging=!1,this.hover(e)}},{signal:u}),e.addEventListener(`pointercancel`,()=>this.clear(),{signal:u}),e.addEventListener(`wheel`,e=>{!this.screen.active||Math.abs(e.deltaY)<.1||(e.preventDefault(),this.send(e.deltaY>0?`ArrowDown`:`ArrowUp`))},{signal:u,passive:!1})}hover(e){let t=!this.exterior()&&this.interaction.pick(e.clientX,e.clientY),n=t&&(t.control===`mediaScreen`?this.screen.hover(t.u,t.v,e.type===`pointermove`):!this.screen.focused);e.currentTarget.style.cursor=n?`pointer`:this.screen.focused?`default`:`grab`}clear(){this.capture=-1,this.driver.dragging=!1,this.down.clear(),this.steering.clear(),this.overlap.clear(),this.opposingKeys=!1,this.gas.clear(),this.brake.clear(),this.hand.clear(),this.wheel.clear(),this.stick=0,this.active=void 0,this.driver.pad(0,0),Object.assign(this.input,{brake:0,throttle:0,steer:0,handbrake:!1})}get leftDown(){return this.down.has(`KeyA`)||this.down.has(`ArrowLeft`)}get rightDown(){return this.down.has(`KeyD`)||this.down.has(`ArrowRight`)}get throttleDown(){return this.down.has(`KeyW`)||this.down.has(`ArrowUp`)}get brakeDown(){return this.down.has(`KeyS`)||this.down.has(`ArrowDown`)}get bothDown(){return this.leftDown&&this.rightDown}get keyboardSteer(){return Number(this.rightDown)-Number(this.leftDown)}combine(e,t,n,r){let{input:i,active:a,wheel:o}=this;i.steer=x(e+this.stick+o.steer,-1,1),i.throttle=Math.max(t,o.throttle,a?.buttons[7]?.value||0),i.brake=Math.max(n,o.brake,a?.buttons[6]?.value||0),i.handbrake=r||!this.screen.focused&&(o.handbrake||!!a?.buttons[1]?.pressed)}sampleAt(e,t){this.opposingKeys=this.overlap.sample(e,t)>0,this.combine(this.steering.sample(e,t),this.gas.sample(e,t),this.brake.sample(e,t),this.hand.sample(e,t)>=.5)}poll(){if(this.suspended)return;let e;try{e=navigator.getGamepads?.()}catch{}let t=this.screen.configuringWheel,n=this.screen.capturingWheel,r=this.wheel.poll(e,t,this.wheelCommand);if(this.wheel.lost&&this.pause(),t&&this.screen.scanWheelButtons(),r){this.active=t?void 0:r;let e=this.screen.active?iu:this.screen.welcoming?ru:nu;for(let t=0;t<r.buttons.length;t++){let i=r.buttons[t].pressed;!n&&i&&!this.previous[t]&&(this.wake(),e[t]&&this.send(e[t])),this.previous[t]=i}this.stick=t?0:eu(r.axes[0]),t?this.driver.pad(0,0):this.driver.pad(ou(r.axes[2]),ou(r.axes[3]))}else this.stick=0,this.active=void 0,this.driver.pad(0,0),this.previous.length=0;this.input.steeringScale=this.settings.steeringScale,this.input.centering=this.settings.centering,this.opposingKeys=this.bothDown,this.combine(this.keyboardSteer,Number(this.throttleDown),Number(this.brakeDown),this.down.has(`Space`))}rumble(e){let t=this.active?.vibrationActuator;t?.playEffect&&t.playEffect(`dual-rumble`,{duration:265,weakMagnitude:.45*e,strongMagnitude:e}).catch(()=>{})}dispose(){this.abort.abort()}},cu=`nightshift.wheel.1`,lu=/wheel|pedals?|driving force|g(?:25|27|29|920|923)\b|thrustmaster (?:t\d|tmx|t-gt|ts-)|fanatec|moza|simagic|simucube|руль|педали/i,uu=12,du=[],fu=class{devices=[];profiles=[];asGamepad=[];current;previous={};armed=!1;supported=!0;persisted=!0;lost=!1;steer=0;throttle=0;brake=0;handbrake=!1;constructor(){try{let e=JSON.parse(localStorage.getItem(cu)??`{}`);Array.isArray(e?.profiles)&&(this.profiles=e.profiles.slice(0,uu).filter(Es)),Array.isArray(e?.pads)&&(this.asGamepad=e.pads.slice(0,uu).filter(e=>typeof e==`string`))}catch{}}save(){try{localStorage.setItem(cu,JSON.stringify({profiles:this.profiles,pads:this.asGamepad})),this.persisted=!0}catch{this.persisted=!1}this.clear()}profile(e){return this.profiles.find(t=>t.device===e)}find(e){return this.devices.find(t=>t.key===e)}get active(){return this.current}get suggested(){return this.devices.find(e=>this.profile(e.key)?.enabled)??this.devices.find(e=>!this.isPad(e))??this.devices[0]}nativePad(e){return e.pad.mapping!==``&&!lu.test(e.pad.id)}canChoosePad(e){return!this.nativePad(e)||!!this.profile(e.key)}isPad(e){return this.asGamepad.includes(e.key)?!0:!this.profiles.some(t=>t.device===e.key||t.throttle?.device===e.key||t.brake?.device===e.key)&&this.nativePad(e)}useAsPad(e,t){if(this.asGamepad=this.asGamepad.filter(t=>t!==e),t){this.asGamepad.unshift(e),this.asGamepad.length=Math.min(this.asGamepad.length,uu);for(let t of this.profiles)(t.device===e||t.brake?.device===e||t.throttle?.device===e)&&(t.enabled=!1)}this.save()}configure(e){return Es(e)?(this.profiles=[e,...this.profiles.filter(t=>t.device!==e.device)].slice(0,uu),this.asGamepad=this.asGamepad.filter(t=>e.device!==t&&e.throttle?.device!==t&&e.brake?.device!==t),this.save(),!0):!1}clear(){this.steer=this.throttle=this.brake=0,this.handbrake=this.armed=this.lost=!1,this.current=void 0,this.previous={}}scan(e){let t=0;for(let n of e){if(!n?.connected)continue;let e=this.devices[t],r=e?.pad;r&&r.index===n.index&&r.id===n.id&&r.mapping===n.mapping&&r.axes.length===n.axes.length&&r.buttons.length===n.buttons.length?e.pad=n:this.devices[t]={key:hs(n),pad:n},t++}this.devices.length=t}complete(e){let t=this.find(e.device)?.pad;if(!t||!Number.isFinite(t.axes[e.steering.axis]))return!1;for(let t of[e.throttle,e.brake]){if(!t)continue;let e=this.find(t.device)?.pad;if(!e||!(t.kind===`axis`?Number.isFinite(e.axes[t.index]):e.buttons[t.index]))return!1}return!0}poll(e,t,n){this.supported=e!==void 0,this.scan(e??du);let r=this.devices.length?this.profiles.find(e=>e.enabled&&this.complete(e)):void 0,i=this.current!==r;if(this.lost=i&&!!this.current&&!t,(i||t)&&(this.armed=!1,this.current=t?void 0:r),this.steer=this.throttle=this.brake=0,this.handbrake=!1,r&&!t){let e=this.find(r.device).pad,t=rc(r.throttle,this.devices),a=rc(r.brake,this.devices);!this.armed&&t===0&&a===0&&(this.armed=!0),this.armed&&(this.steer=tc(e.axes[r.steering.axis],r),this.throttle=t,this.brake=a);for(let t of _s){let a=r.buttons[t];if(a===void 0)continue;let o=!!e.buttons[a]?.pressed;t===`Space`&&(this.handbrake=o&&this.armed),o&&!this.previous[t]&&!i&&this.armed&&n(t),this.previous[t]=o}}for(let e of this.devices)if(this.isPad(e))return e.pad}},pu=class{speed=0;value=0;step(e,t,n){let r=this.value-e,i=this.speed+r*t,a=Math.exp(-n*t);return this.speed=(this.speed-t*i*n)*a,this.value=e+(r+i*n)*a}sample(e){return this.value-this.speed*e}reset(e=0){this.speed=0,this.value=e}},mu=class{world=new wt(50,1,.158,8900);local=new wt;chassis=new H;ground=new H;rotation=new sn(0,0,0,`YXZ`);inverse=new H;boom=new F;trail=new pu;gaze=new pu;load=new pu;bank=new pu;pace=new pu;slope=new pu;initial=!0;distance=0;offset=0;reset(){this.initial=!0}advance(t,n){let r=Math.abs(n.speed),i=A(2,15,n.speed),a=Math.atan2(n.lateralSpeed,Math.max(9,r))*i,o=x(n.yaw+a,-.32,.32),s=x(e(n.s+.22*r)*r*.23,-.042,.042)*i,c=.76*o+s,l=Math.tanh(n.ax*.185)*A(.1,3.8,r),u=x(n.ay/9.81,-1,1)*i,d=Math.atan(D(n.s,1)),f=x(Math.atan(D(n.s+r*.38,1))-d,-.04,.04);this.follow(this.trail,c,9.7,t),this.follow(this.gaze,c,17.4,t),this.follow(this.load,l,10.5,t),this.follow(this.bank,u,9,t),this.follow(this.pace,A(2,72,r),6.8,t),this.follow(this.slope,d+.46*f,12.5,t),this.initial=!1}follow(e,t,n,r){this.initial?e.reset(t):e.step(t,n,r)}update(e,t,n=0,r=1,i=0){this.initial&&this.advance(0,e);let a=k(e.s,e.x),o=Math.atan(a.grade);this.ground.makeRotationFromEuler(this.rotation.set(o,-a.yaw-e.yaw,0)).setPosition(a.x,a.y,a.z);let s=this.rotation.set(o+e.pitch,-a.yaw-e.yaw,-e.roll);this.chassis.makeRotationFromEuler(s).setPosition(a.x,a.y+e.heave,a.z);let c=this.pace.sample(i)*r,l=this.load.sample(i)*r,u=this.bank.sample(i)*r,d=this.trail.sample(i),f=x(this.gaze.sample(i)-d,-.024,.024)*r,p=this.slope.sample(i),m=x(1.38/t-1,0,1.3),h=5.78+1.85*m+.16*c+(l>0?.31:.176)*l,g=1.79+.092*c-.033*l,_=1;for(let t of M.tolls){let n=Math.abs(e.s-t-h*.5)-E.halfLength-h*.5;_=Math.min(_,A(0,32,n))}let v=x(d+n*.53,-.94,.94)*_;this.offset=x(e.x-Math.sin(v)*h,M.left+.55,_e(e.s-h)-.55)-e.x,this.distance=Math.sqrt(Math.max(1,h*h-this.offset*this.offset));let y=a.yaw-Math.atan2(this.offset,this.distance),b=this.world;this.boom.set(0,g+e.heave*.095*r,h).applyEuler(s.set(p,-y,0)),b.position.set(a.x,a.y,a.z).add(this.boom);let S=_*(f+.006*u)*(1-A(.25,1.1,Math.abs(n)));b.rotation.set(p-.104+.008*c+.008*l,-y-S,-.011*u,`YXZ`),b.aspect=t,b.fov=50+6.25*c+1.28*l+m*3,b.updateProjectionMatrix(),b.updateMatrixWorld(),this.local.matrix.multiplyMatrices(this.inverse.copy(this.chassis).invert(),b.matrixWorld),this.local.matrix.decompose(this.local.position,this.local.quaternion,this.local.scale),this.local.updateMatrixWorld()}};function hu(e,t,n,r,i){if(t>=-1.6||t+i*.5<-e.distance-.5)return 1;let a=-t-i*.5,o=n-e.offset*x(-t/e.distance),s=A(r*.5+.09,r*.5+.88,Math.abs(o));return Math.max(s,A(e.distance-.22,e.distance+.5,a))}var gu=class{canvas=document.createElement(`canvas`);c=this.canvas.getContext(`2d`);last=``;constructor(){let e=this.canvas;e.width=560,e.height=308,e.id=`drive-hud`,e.style.cssText=`position:fixed;right:1vw;bottom:1.6vh;pointer-events:none;width:clamp(174px,21vw,290px);height:auto`,this.c.scale(2,2)}hide(){this.canvas.isConnected&&this.canvas.remove()}show(){this.canvas.isConnected||document.body.append(this.canvas);let e=this.c;e.clearRect(0,0,280,154);let t=e.createRadialGradient(143,86,8,143,86,138);return t.addColorStop(0,`rgba(3,6,10,.64)`),t.addColorStop(1,`rgba(3,6,10,0)`),e.fillStyle=t,e.fillRect(0,0,280,154),e.shadowBlur=6,e.shadowColor=`rgba(0,0,0,.8)`,e.shadowOffsetY=2,e.fillStyle=`#fff`,e}message(e){if(this.last===e&&this.canvas.isConnected)return;this.last=e;let t=this.show();t.font=`500 16px system-ui`,t.textAlign=`center`,t.fillText(e,140,96)}draw(e,t,n,r){let i=Math.round(Math.abs(e.speed)*3.6),a=e.selector===`D`?(e.manual?`M`:`D`)+e.gear:e.selector,o=Math.min(1,Math.round(e.rpm/e.redline*180)/180),s=e.running?e.mode:`E   Завести`,c=t.score+(t.combo>1?`   ×`+t.combo.toFixed(2).replace(/0$/,``):` очк.`),l=i?t.practice?`Тренировка`:t.score?c:``:`F   В салон`,u=[i,a,o,s,l,n,r,e.limiter].join(`/`);if(u===this.last&&this.canvas.isConnected)return;this.last=u;let d=this.show();d.textAlign=`right`,d.font=`italic 600 65px system-ui`,d.fillText(String(i),162,87),d.textAlign=`left`,d.font=`italic 650 27px system-ui`,d.fillStyle=e.limiter?`#ff3b32`:`#fff`,d.fillText(a,182,65),d.font=`500 14px system-ui`,d.fillStyle=`#e3eaf3`,d.fillText(`км/ч`,182,86),d.font=`500 15px system-ui`,d.fillText(s,44,124),l&&(d.textAlign=`right`,d.fillStyle=`#d5dce5`,d.font=`500 13px system-ui`,d.fillText(l,225,124,94)),d.shadowBlur=0,d.shadowOffsetY=0,d.fillStyle=`#b8c5da55`,d.fillRect(44,98,180,3),d.fillStyle=e.limiter?`#ff3a26`:`#f3f5ff`,d.fillRect(44,98,180*o,3),d.fillStyle=`#ec3435`,d.fillRect(213,98,11,3),d.fillStyle=`#75ff94`;for(let e of[-1,1]){if(!(e<0?n:r))continue;let t=136+e*77;d.beginPath(),d.moveTo(t,29),d.lineTo(t-e*9,23),d.lineTo(t-e*9,35),d.closePath(),d.fill()}}};function _u(){this.array=null}function vu(e){e.computeBoundingSphere();for(let t of[...Object.values(e.attributes),e.index])t&&`onUpload`in t&&t.usage===35044&&t.onUpload(_u)}var yu=`
  uniform sampler2D uLeftBank,uRightBank;
  uniform mat4 uLeftScene,uRightScene;
  uniform vec3 uAcross;

  // Project a point on the world-space ray onto the last exposure on this
  // side of the road. Reduce the weight at the frustum edges. Broad glossy
  // lobes and high curvature sample progressively wider mips.
  vec3 roadScene(vec3 background,vec3 point,vec3 direction,float spread,float distanceHint) {
    if(uAcross.z<1.)return background;
    bool right=dot(uAcross.xy,direction.xz)>0.;
    vec4 hit=vec4(point+direction*distanceHint,1.);
    vec4 projected=right?uRightScene*hit:uLeftScene*hit;
    if(projected.w<=.1)return background;
    vec2 ndc=projected.xy/projected.w;
    float rim=max(abs(ndc.x),abs(ndc.y));
    if(rim>=1.)return background;
    vec2 uv=ndc*.5+.5;
    float level=log2(1.+uAcross.z*spread*.21);
    vec3 side=right?textureLod(uRightBank,uv,level).rgb:textureLod(uLeftBank,uv,level).rgb;
    // The local light model already includes the bright heads of street lamps.
    side=side/(1.+.38*side);
    return mix(background,side,1.-smoothstep(.76,1.,rim));
  }
  float sqCar(float x) { return x * x; }

  // Intersect the reflected ray with the street furniture first, then the
  // skyline. Sampling a roughness-dependent mip suppresses subpixel shimmer
  // on curved body panels, especially at motorway speeds.
  vec3 surroundings(vec3 p, vec3 ray, vec3 point, vec3 reflection, float rough, float footprint, float night, float tunnel, vec3 row, float entry) {
    float lateral = abs(ray.x);
    float right = step(0., ray.x);
    float outer = 8.44 + right * (.6 + 3.75 * entry);
    float hit = (outer - sign(ray.x)*p.x) / max(.105,lateral);
    float elevation = p.y + ray.y * hit;
    float across = p.z - ray.z * hit;
    float blur = .035 + hit * (.006 + .33*rough*rough + .63*footprint);
    float view = smoothstep(.08,.51,lateral);
    float above = smoothstep(.02,.85,ray.y);
    vec3 sky = mix(vec3(.26,.32,.44),vec3(.048,.072,.118),night)*(1.-.77*above);
    vec3 exterior = sky*(1.-tunnel);
    if(tunnel<1.) {
      vec3 reflected = roadScene(sky,point,reflection,.29*rough*rough+.63*footprint,83.);
      exterior=mix(sky,reflected*1.65,.91)*(1.-tunnel);
    }

    // The lines reflected along the doors sit at the rail and reflector heights.
    float rail = 1.-smoothstep(.0,.075+blur,abs(elevation-.61));
    float edge = 1.-smoothstep(.0,.047+blur,abs(elevation-.935));
    float marker = 1.-smoothstep(.0,.14+blur,abs(mod(across+6.,12.)-6.));
    float strip = .066/(.066+blur);
    vec3 wall = (row+vec3(.06,.08,.115)) * (.083 + (.38*rail + .87*edge)*strip);
    wall += marker*rail*strip*mix(vec3(1.6,.18,.04),vec3(1.24,1.52,1.8),right);
    if(tunnel > 0.) {
      float panel = 1.-smoothstep(0.,.04+blur,abs(mod(across+.6,1.2)-.6));
      float belt = 1.-smoothstep(.0,.083+blur,abs(elevation-3.1));
      float ceiling = smoothstep(4.6-blur,5.35+blur,elevation);
      vec3 tube = row * (.35*(1.-.64*panel*strip)+1.85*belt*strip)*(1.-.85*ceiling);
      vec3 local=roadScene(tube,point,reflection,.24*rough*rough+.52*footprint,hit);
      exterior+=mix(tube,local*1.17,.69*view)*tunnel;
      float tile=1.-smoothstep(.56-blur,.72+blur,abs(mod(across+2.94,4.)-2.));
      wall=mix(wall,row*(.29-.22*tile),.87*tunnel);
    }
    vec3 horizon = mix(vec3(.076,.092,.121),vec3(.21,.17,.13),tunnel);
    vec3 city = mix(mix(horizon,wall,view),exterior,smoothstep(.91-blur,.95+blur,elevation));
    float ground = p.y/max(.035,-ray.y);
    float x = p.x + ray.x*ground;
    float stripe = abs(mod(x+1.875,3.75)-1.875);
    float width = .042 + ground*(.32*rough*rough+.49*footprint);
    float paint = (1.-smoothstep(0.,width+.09,stripe))*.095/(.095+width);
    vec3 road = (.052+.31*paint) * (row+vec3(.14,.17,.22));
    return mix(road,city,smoothstep(-blur,blur,elevation));
  }

  // The rows inside the tube are continuous. Integrate diffuse energy
  // across each longitudinal strip, then intersect the clear-coat ray
  // with the lamp plane for the narrow specular image of the strip.
  vec3 tubeRows(vec3 p,vec3 n,vec3 r,vec3 base,float gloss,float rough,
                float footprint,float night,out vec3 row){
    vec2 pair=lampPair(0.,1.);
    vec3 tint=fixtureColor(p.z,1.);
    float rise=5.11-p.y;
    float opening=galleryLight(abs(p.z));
    float glow=.045+.53*(1.-night);
    vec3 sky=vec3(.39,.66,1.)*glow;
    row=sky*opening;
    vec3 sum=base*row*(.18+.28*max(0.,n.y));
    for(int i=0;i<2;++i){
      vec2 toLamp=vec2(pair[i]-p.x,rise);
      float distance2=dot(toLamp,toLamp);
      vec2 dir=toLamp*inversesqrt(distance2);
      float nl=max(0.,dot(n.xy,dir));
      vec3 energy=tint*(26./(5.1+distance2));
      row+=energy;
      float alignment=1.-clamp(dot(dir,r.xy)/max(.001,length(r.xy)),0.,1.);
      float lobe=.009+.069*rough*rough+.35*footprint*footprint;
      float halo=.23*sqCar(lobe/(lobe+alignment));
      sum+=energy*(base*(.312*nl+.052)+gloss*halo*smoothstep(.02,.29,nl));
    }
    if(r.y>.022){
      float t=rise/r.y;
      float x=p.x+t*r.x;
      float s=abs(p.z-r.z*t);
      float feather=.081+t*(.24*rough*rough+.58*footprint);
      float width=abs(abs(x-.3)-4.46);
      float hit=1.-smoothstep(.154-feather,.19+feather,width);
      float fade=1.-smoothstep(52.,130.,t);
      if(p.z>0.)fade*=smoothstep(16449.,16455.,s)*(1.-smoothstep(16743.,16749.,s));
      float ribbon=hit*.205/(.158+feather);
      float well=(1.-smoothstep(4.-feather,4.35+feather,abs(x-.3)))*galleryLight(s);
      sum+=gloss*fade*(ribbon*vec3(2.81,1.96,1.13)+well*sky*.59);
    }
    return sum;
  }

  // Two real pairs of finite-distance luminaires. Each row tapers to zero at
  // the next pair, including at a change of colour or a dark power circuit.
  vec3 lightRows(vec3 p, vec3 n, vec3 r, vec3 base, float gloss, float rough,
                 float footprint, float night, float tunnel, float entry, out vec3 row) {
    if(tunnel>.5)return tubeRows(p,n,r,base,gloss,rough,footprint,night,row);
    const float spacing = 36.;
    float start = floor(p.z / spacing) * spacing;
    const float height = 9.;
    float power = 98.*(.75+.25*night);
    float spread = .0023+.205*rough*rough*rough+.44*footprint*footprint;
    vec3 sum = vec3(0.);
    row = vec3(0.);
    for (int j=0; j<2; ++j) {
      float station = start + float(j)*spacing;
      float phase = p.z - station;
      float coverage = 1.-smoothstep(.52,1.,abs(phase)/spacing);
      vec3 tint = fixtureColor(station,tunnel)*coverage;
      vec2 pair = lampPair(entry,tunnel);
      for (int i=0; i<2; ++i) {
        vec3 light = vec3(pair[i] - p.x, height - p.y, phase);
        float inverse = inversesqrt(dot(light,light)+.0001);
        vec3 L = light*inverse;
        vec3 energy = tint*(power*inverse*inverse);
        row += energy;
        float nl = max(0.,dot(n,L));
        float delta = max(0.,1.-dot(L,r));
        float peak = sqCar(spread/(spread+delta));
        float halo = .115*sqCar(.066/(.066+delta));
        float glint = gloss*(peak*2.85+halo)*smoothstep(0.,.29,nl);
        sum += energy*(base*(.305*nl+.018)+glint);
      }
    }
    return sum;
  }
`,bu=`
  uniform vec4 uRear[12],uFront[12],uLens[12];
  uniform int uCount;

  vec3 reflectedBulbs(vec3 p,vec3 centre,vec3 n,vec3 ray,vec3 base,float polish,
                      float rough,float footprint,float night){
    vec3 sum=vec3(0.);
    float spread=.0018+.083*rough*rough+.56*footprint*footprint;
    for(int i=0;i<12;i++){
      if(i>=uCount)break;
      vec4 front=uFront[i];
      if(abs(p.z-front.y)>25.)continue;
      vec4 rear=uRear[i];
      vec2 delta=.5*(rear.xy+front.xy)-centre.xz;
      if(dot(delta,delta)<1.)continue;
      bool head=p.z>front.y-.68;
      vec2 source=head?front.xy:rear.xy;
      float ds=p.z-source.y;
      if((!head&&ds>.68)||ds< -11.)continue;
      vec4 lens=uLens[i];
      float dy=(head?lens.x:lens.y)-p.y;
      float width=head?front.w:rear.z;
      float x=p.x-source.x;
      float edge=(1.-smoothstep(head?14.:6.,head?25.:11.,abs(ds)))*lens.w;
      for(int j=0;j<2;j++){
        float side=j==0?-1.:1.;
        float dx=side*width-x;
        vec3 light=vec3(dx,dy,ds);
        float d2=dot(light,light);
        vec3 dir=light*inversesqrt(max(d2,.001));
        float incident=max(0.,dot(n,dir));
        if(incident<=0.)continue;
        float sector=smoothstep(-.68,.37,head?ds:-ds);
        float reach=sector/(1.+d2*.23);
        float angle=max(0.,1.-dot(dir,ray));
        float radius=spread+.009/(.12+d2);
        float spot=radius/(radius+angle);
        float spec=spot*spot*(.0038/radius)*polish*smoothstep(.0,.13,incident);
        vec3 tint;
        float diffuse;
        if(head){
          float axis=abs(dx+ds*front.z);
          float beam=1.-smoothstep(.42+ds*.10,1.39+ds*.36,axis);
          float cutoff=smoothstep(-.35-.024*ds,.03,dy);
          diffuse=.052+.17*beam+(1.15+.068*ds)*beam*cutoff;
          spec*=.45+.84*beam;
          tint=vec3(.69,.82,1.)*(.46+.54*night);
        }else{
          float turn=step(.5,side*lens.z);
          tint=vec3(1.,.008,.003)*rear.w+vec3(.96,.184,.004)*turn;
          diffuse=.115+.055*abs(dir.z);
          spec*=.76;
        }
        sum+=tint*edge*reach*((.024+base)*incident*diffuse+spec);
      }
    }
    return sum;
  }
`,xu=[`M23 5.5 C9 5.5 5.8 18 5.8 38 S9 70.5 23 70.5 S40.2 58 40.2 38 S37 5.5 23 5.5 Z`,`M5 33 L32 6 H35 V76`,`M6 22 C6 1 36 0 39 18 Q41 27 33 35 L6 64 V70.5 H45`,`M2 5.5 H38 V9 L21 32 V34 C49 35 46 70.5 23 70.5 Q8 70.5 5.5 54`,`M33 2 L6 43 V48 H39 M39 35 V76`,`M44 5.5 H9 V33 H23 C48 33 47 70.5 23 70.5 Q8 70.5 5.5 53`,`M33.5 2 Q7 30 5.8 52 M5.8 52 A17.3 18.3 0 1 0 40.4 52 A17.3 18.3 0 1 0 5.8 52`,`M2 5.5 H40 V10 L16.5 74.4`,`M7.4 20.7 A15.6 15.4 0 1 0 38.6 20.7 A15.6 15.4 0 1 0 7.4 20.7 M5.6 53.2 A17.4 17.4 0 1 0 40.4 53.2 A17.4 17.4 0 1 0 5.6 53.2`,`M12.5 74 Q39 46 40.2 24 M40.2 24 A17.3 18.3 0 1 0 5.6 24 A17.3 18.3 0 1 0 40.2 24`],Su={A:`M5 57 L20 4.5 H26 L41 57 M10 40 H36`,B:`M7 4.5 H26 C43 4.5 44 29 26 29 H7 Z M7 29 H27 C44 29 44 53.5 26 53.5 H7 Z`,E:`M42 4.5 H7 V53.5 H42 M7 29 H42`,K:`M7 0 V58 M8 32 L40 2.8 M21 21 L40 55.8`,M:`M4.6 58 V4.5 H5.4 L23 32 40.6 4.5 H41.4 V58`,H:`M7 0 V58 M39 0 V58 M7 29 H39`,O:`M23 4.5 C-.5 4.5 -.5 53.5 23 53.5 S46.5 4.5 23 4.5 Z`,P:`M7 58 V4.5 H26 C44 4.5 44 28.5 26 28.5 H7`,C:`M40 16 C33 -2 5 0 5 29 S32 60 40 43`,T:`M3 4.5 H43 M23 4.5 V58`,Y:`M6 2 L23 39 M39 2 L14 56`,X:`M5 2 L41 56 M5 56 L41 2`};function Cu(e,t,n,r,i=!1,a=1){e.save(),e.translate(n,r),e.scale(a,a),e.lineWidth=i?11:9,e.lineJoin=`round`,e.strokeStyle=`#f9fbfe`,e.translate(0,-1.15),e.stroke(t),e.strokeStyle=`#111216`,e.translate(0,1.15),e.stroke(t),e.restore()}function wu(){let e=document.createElement(`canvas`);e.width=2048,e.height=1792;let t=e.getContext(`2d`),n=Object.values(Su).map(e=>new Path2D(e)),r=[Su.M,Su.K,Su.A].map(e=>new Path2D(e)),i=xu.map(e=>new Path2D(e)),a=[`78`,`178`,`198`,`47`,`98`,`178`,`147`,`799`];for(let e=0;e<64;e++){t.save(),t.translate(e%4*512,Math.floor(e/4)*112),t.scale(512/520,1),t.fillStyle=`#d9dbdc`,t.fillRect(0,0,520,112),t.fillStyle=t.strokeStyle=`#131419`;let o=e===63,s=o?`178`:a[e%8],c=s.length===2,l=c?393:372;t.lineWidth=4;for(let[e,n]of[[5,l-5],[l,515-l]])t.beginPath(),t.roundRect(e,5,n,102,9),t.stroke();let u=o?`004`:String((e*733+436)%997+1).padStart(3,`0`),d=c?7:0;Cu(t,o?r[0]:n[(e*11+3)%12],29+d,35);for(let e=0;e<3;e++)Cu(t,i[+u[e]],88+d+e*(c?55:54),18,!0);Cu(t,o?r[1]:n[(e*7+4)%12],254+d*2,35),Cu(t,o?r[2]:n[(e*5+2)%12],310+d*2,35);for(let e=0;e<s.length;e++)Cu(t,i[+s[e]],(c?409:386)+e*(c?43:38),14,!0,58/76);let f=c?470:469;t.font=`bold 26px Arial, sans-serif`,t.fillText(`RUS`,f-65,97,57),t.fillRect(f-1,76,37,23);for(let[e,n]of[`#fbfbfb`,`#183b87`,`#b82037`].entries())t.fillStyle=n,t.fillRect(f,77+e*7,35,7);for(let e of[16,504])t.fillStyle=`#42454a`,t.beginPath(),t.arc(e,56,4.2,0,2*Math.PI),t.fill(),t.fillStyle=`#b2bdca`,t.fillRect(e-2,53,4,2);t.restore()}let o=new ir(e);return o.flipY=!1,o.colorSpace=ur,o.anisotropy=4,re(o)}function Tu(){let e=new Uint8Array(1048576),t=he(0xd09728),n=new Float32Array(262144);for(let[e,r,i]of[[4,4,.34],[14,9,.21],[52,17,.19],[131,57,.16],[336,288,.1]]){let a=Float32Array.from({length:e*r},t);for(let t=0;t<512;t++){let o=t*r/512,s=o|0,c=o-s,l=c*c*(3-2*c),u=s*e,d=(s+1)%r*e;for(let r=0;r<512;r++){let o=r*e/512,s=o|0,c=o-s,f=c*c*(3-2*c),p=(s+1)%e,m=(1-f)*a[u+s]+f*a[u+p],h=(1-f)*a[d+s]+f*a[d+p];n[t*512+r]+=i*((1-l)*m+l*h)}}}for(let r=0;r<n.length;r++)e[4*r]=e[4*r+1]=128,e[4*r+3]=255*x(.5+(n[r]-.5)*2.1+(t()-.5)*.24);function r(t,n,r,i){let a=i*r;for(let i=Math.floor(n-a);i<=n+a;i++){let o=(i-n)/a;for(let n=Math.floor(t-r);n<=t+r;n++){let a=(n-t)/r,s=a*a+o*o;if(s>=1)continue;let c=4*((i&511)*512+(n&511)),l=Math.min(1,(1-s)*3.1);e[c+2]>=l*255||(e[c]=128+125*a*l,e[c+1]=128+125*o*l,e[c+2]=255*l)}}}for(let e=0;e<4620;e++){let e=t()*512,n=t()*512,i=.55+2.55*t()**5;if(r(e,n,i,1+.75*t()),i>2.5&&t()<.16){r(e,n+9.4,i*.27,11);for(let a=0;a<4;a++)r(e+3.2*t()-1.6,n+t()*37,i*.38,1.3)}}let i=new ln(e,512,512);return i.name=`Traffic / water and road film`,i.wrapS=i.wrapT=gr,i.magFilter=xt,i.minFilter=_r,i.generateMipmaps=!0,i.needsUpdate=!0,i}var Eu=`
  uniform sampler2D uRoadFilm;
  // Project in car coordinates. Rear panels pick up the wake of both tyres
  // while sills show two separate fans thrown behind the axles.
  vec3 deposits(vec3 p,vec3 n,float lengthM,float id,float wet,float glass,
      float range,inout vec3 base,inout float rough,inout float metal){
    vec3 residue=vec3(0.);
    if(range>31.)return residue;
    float side=smoothstep(.35,.8,abs(n.x));
    float rear=smoothstep(.15,.83,abs(n.z))*smoothstep(.21,.41,p.z/lengthM);
    float detail=1.-smoothstep(15.,31.,range);
    vec2 shift=fract(vec2(.7452,.6213)*id);
    vec2 uv=vec2(p.x+.91*p.z,p.y+.066*p.z+.08*p.x);
    float drift=min(abs(p.z-.309*lengthM-.214),abs(p.z+.309*lengthM-.214));
    float fans=side*exp(-2.41*drift*drift);
    float splash=rear*.46+fans*.41;
    float rise=smoothstep(.1,.94,p.y-.17*fans);
    float depth=1.-min(1.,rise)+splash*(1.-smoothstep(.31,1.37,p.y));
    float broad=texture2D(uRoadFilm,uv*.442+shift).a;
    float grain=texture2D(uRoadFilm,uv*vec2(1.41,.76)-shift).a;
    float speck=texture2D(uRoadFilm,uv*vec2(9.1,7.3)).a;
    float traffic=.31+.69*fract(id*.619);
    float film=detail*traffic*(.095+.211*wet)*min(1.,depth)*(.16+.51*broad+.83*grain+.60*speck);
    film*=1.-glass*.9;
    base=mix(base,vec3(.11,.097,.083),film);
    rough=min(.89,rough+film*.41);
    metal*=1.-film*.85;
    if(wet>.01&&range<11.){
      // Smaller relief vanishes into the mips instead of flashing white as
      // the normal of a subpixel droplet crosses the reflected light vector.
      vec3 weights=n*n;
      weights*=weights;
      weights/=max(.001,weights.x+weights.y+weights.z);
      vec3 bead=texture2D(uRoadFilm,p.xy*2.32+shift).rgb*weights.z;
      bead+=texture2D(uRoadFilm,p.xz*2.32+shift).rgb*weights.y;
      // Airflow sweeps water up and back across the side windows.
      vec2 sideUV=vec2(p.z,p.y-.27*p.z);
      bead+=texture2D(uRoadFilm,sideUV*2.32+shift).rgb*weights.x;
      float amount=wet*wet*(1.-smoothstep(4.,11.,range))*(.22+.42*grain+.19*glass);
      residue.xy=(bead.rg-vec2(128./255.))*amount;
      residue.z=bead.b*amount;
    }
    return residue;
  }
`,ed=`
  varying vec3 vBodyPoint,vBodyNormal,vBodyEye;
  varying vec2 vDecal;
  varying float vOcclusion;
  flat varying float vPart;
`,td=`
  vec3 chassisPoint=position*uDecode.w+uDecode.xyz;
  float part=floor(color.r*255.+.5);
  vPart=part;
  vOcclusion=color.g;
  vDecal=uv;
  if(part>=32.&&part<=34.){
    bool front=chassisPoint.z<0.;
    bool left=chassisPoint.x<0.;
    vec3 hub=vec3((left?-1.:1.)*(front?.7895:.818),front?.363:.3715,front?-1.536:1.321);
    vec3 d=chassisPoint-hub;
    float angle=front?(left?uSpin.x:uSpin.y):(left?uSpin.z:uSpin.w);
    if(part!=32.){
      mat2 roll=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
      d.yz=roll*d.yz;
      objectNormal.yz=roll*objectNormal.yz;
    }
    if(front){
      float a=uSuspension.w;
      mat2 rack=mat2(cos(a),sin(a),-sin(a),cos(a));
      d.xz=rack*d.xz;objectNormal.xz=rack*objectNormal.xz;
    }
    // The sprung shell moves around the unsprung hubs.
    hub.y+=uSuspension.y*hub.z+uSuspension.z*hub.x-uSuspension.x;
    chassisPoint=hub+d;
  }
  vBodyPoint=chassisPoint;
  vBodyNormal=objectNormal;
  vBodyEye=transpose(mat3(modelMatrix))*(cameraPosition-modelMatrix[3].xyz)-chassisPoint;
`,nd=`
  float part=vPart;
  vec3 pos=vBodyPoint;
  float night=uWeather.x,cover=uWeather.z;
  float wet=uWeather.y*(1.-cover*.88);
  vec3 base=vec3(.012,.014,.018);
  float rough=.35,metal=.38;
  bool paint=part==6.||part==7.||part==28.;
  bool glass=part==25.;
  bool carbon=part==23.||part==24.;
  bool lamp=part==17.||(part==22.&&pos.z>0.);
  if(paint){
    base=vec3(.152,.163,.189);
    metal=.75;rough=.26-.079*wet;
  }else if(glass){
    base=vec3(.008,.015,.022);
    metal=.46;rough=.112;
  }else if(carbon){
    float twill=sin(690.*(pos.x+pos.y+.42*pos.z));
    base=vec3(.023,.026,.032)*(1.+.21*twill*(1.-smoothstep(.15,1.,fwidth(twill))));
    metal=.61;rough=.226;
  }else if(part==14.||part==26.){
    base=texture2D(uBadge,vDecal).rgb;
    rough=.23;metal=.45;
    totalEmissiveRadiance+=base*.164;
  }else if(part==33.){
    base=texture2D(uRim,vDecal).rgb*vec3(.67,.69,.76)+.026;
    metal=.84;rough=.29;
  }else if(part==34.){
    base=texture2D(uTire,vDecal).rgb*.56+.009;
    metal=0.;rough=.73-.2*wet;
  }else if(part==32.){
    base=vec3(.57,.011,.006);rough=.32;
  }else if(part==35.){
    base=texture2D(uPlates,(vDecal+vec2(3.,15.))/vec2(4.,16.)).rgb;
    rough=.54;metal=.045;
    vec2 cone=vec2(4.1*(abs(vDecal.x-.5)-.28),.38+.74*vDecal.y);
    totalEmissiveRadiance+=base*(.035+.14*step(.5,uDriver.w)*step(0.,pos.z)/(.44+dot(cone,cone)));
  }else if(lamp||part==29.){
    base=vec3(.115,.001,.001);metal=.28;rough=.19;
  }else if(part==4.){
    metal=.64;rough=.226;
  }
  vec3 bodyN=normalize(vBodyNormal)*(gl_FrontFacing?1.:-1.);
  vec3 bodyV=normalize(vBodyEye);
  float nv=max(dot(bodyV,bodyN),0.);
  vec3 residue=vec3(0.);
  if(paint||glass||carbon){
    residue=deposits(pos,bodyN,4.794,8.,wet,float(glass),length(vBodyEye),base,rough,metal);
  }
  diffuseColor.rgb=base;
`,rd=`
  float x=abs(pos.x);
  float brake=uSignals.x;
  float indicator=pos.x<0.?uSignals.y:uSignals.z;
  vec3 eyeRay=reflect(-bodyV,bodyN);
  float area=min(.45,length(fwidth(eyeRay))*.38);
  if(residue.z>.005){
    bodyN=normalize(bodyN+.18*vec3(residue.x,residue.y,residue.x));
    eyeRay=reflect(-bodyV,bodyN);
  }
  float shine=sqCar(1.-rough);
  float coat=(paint?1.32:glass?.84:.88)*shine;
  vec3 pigment=base*(1.-.52*metal);
  vec3 at=vec3(uDriver.y+pos.x,pos.y,uDriver.x-pos.z);
  float entry=edgeLanes(at.z);
  vec3 row=vec3(0.),energy;
  if(cover<1.){
    outgoingLight+=(1.-cover)*lightRows(at,bodyN,eyeRay,pigment,coat,rough,area,night,0.,entry,energy);
    row+=(1.-cover)*energy;
  }
  if(cover>0.){
    outgoingLight+=cover*lightRows(at,bodyN,eyeRay,pigment,coat,rough,area,night,1.,0.,energy);
    row+=cover*energy;
  }
  outgoingLight+=reflectedBulbs(at,vec3(uDriver.y,0.,uDriver.x),bodyN,eyeRay,pigment,coat,rough,area,night);
  vec3 surface=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
  vec3 reflection=reflect(normalize(surface-cameraPosition),transpose(mat3(viewMatrix))*normal);
  vec3 env=surroundings(at,eyeRay,surface,reflection,rough,area,night,cover,row,entry);
  float fresnel=(.065+.57*sqCar(sqCar(1.-nv)))*coat+.19*metal*shine;
  if(glass)outgoingLight*=.45;
  outgoingLight+=env*fresnel+reflectedLight.indirectSpecular*.47;
  outgoingLight+=residue.z*(vec3(.002,.003,.004)+.012*row);
  // On the G82 the brake circuit and the two tapered light guides sit
  // inside the same housing. The lamp cover catches a dimmer red wash.
  vec3 red=vec3(1.,.002,.0008),amber=vec3(1.,.156,.001);
  float lit=step(.5,uDriver.w);
  if(lamp){
    float pipe=float(part==17.);
    float strip=1.-smoothstep(.006,.016,abs(pos.y-.922+.036*max(0.,x-.51)));
    float prism=.85+.15*sin(pos.x*418.);
    outgoingLight*=vec3(1.,.12,.09);
    outgoingLight+=red*prism*(lit*(.049+pipe*1.17)+brake*(.48+pipe*1.1));
    outgoingLight+=amber*indicator*strip*2.35*step(.382,x);
    outgoingLight+=vec3(.77,.86,1.)*uSignals.w*step(x,.367)*2.1;
  }
  if(part==29.)outgoingLight+=red*.055;
  if(part==27.||part==22.&&pos.z<0.)outgoingLight+=vec3(.72,.86,1.)*lit*2.9;
  if(glass&&pos.z>.9){
    float strip=1.-smoothstep(.007,.018,abs(pos.y-1.305));
    outgoingLight+=red*brake*strip*(1.-smoothstep(.15,.16,x))*1.91;
    outgoingLight+=vec3(.009,.005,.003)*(1.-smoothstep(.018,.068+area,abs(fract(pos.y*38.)-.5)));
  }
  float ao=part==26.||part==35.?mix(.76,1.,vOcclusion):mix(.19,1.,vOcclusion);
  outgoingLight*=mix(.12,1.,smoothstep(.005,.36,pos.y))*ao;
`,id=class e{mesh;spin=new I;suspension=new I;signals=new I;static async load(t,n,r){let i=new et(t),a=`cockpit/exterior/`;try{let[t,...o]=await Promise.all([i.gltf.loadAsync(`./`+a+`body.glb`),...[`badge`,`rim`,`tire`].map(e=>i.texture(a+e+`.ktx2`))]),s=t.scene.getObjectByProperty(`isMesh`,!0);if(!(s instanceof z))throw Error(`Missing exterior mesh`);return new e(s,o,n,r)}finally{i.dispose()}}constructor(e,t,n,r){let i=new er({vertexColors:!0,metalness:1,roughness:1}),a=new I(e.position.x,e.position.y,e.position.z,e.scale.x);i.name=`G82 / Graphite`,i.onBeforeCompile=e=>{Object.assign(e.uniforms,n.uniforms,r.probe.uniforms,{uDecode:{value:a},uSpin:{value:this.spin},uSignals:{value:this.signals},uSuspension:{value:this.suspension},uBadge:{value:t[0]},uRim:{value:t[1]},uTire:{value:t[2]},uRoadFilm:{value:r.film},uPlates:{value:r.plates}}),e.vertexShader=`uniform vec4 uDecode,uSpin,uSuspension;
`+ed+e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
`+td).replace(`#include <begin_vertex>`,`vec3 transformed=chassisPoint;`),e.fragmentShader=m+yu+bu+Eu+`uniform vec4 uSignals,uDriver,uWeather; uniform sampler2D uBadge,uRim,uTire,uPlates;
`+ed+e.fragmentShader.replace(`#include <color_fragment>`,``).replace(`#include <map_fragment>`,nd).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=rough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=metal;`).replace(`#include <opaque_fragment>`,rd+`
#include <opaque_fragment>
gl_FragColor.a=24.;`)},this.mesh=new z(e.geometry,i),this.mesh.name=`BMW M4 Competition`,this.mesh.matrixAutoUpdate=!1,vu(e.geometry),e.geometry.boundingSphere=new sr(new F(0,.71,0),2.72),this.mesh.layers.enable(8)}update(e,t,n,r,i,a,o){this.mesh.matrix.copy(e),this.mesh.matrixWorldNeedsUpdate=!0;for(let e=0;e<4;e++){let t=this.spin.getComponent(e)-r*n.wheels[e].omega*N.wheelRadius/(e<2?.363:.3715);this.spin.setComponent(e,t%(2*Math.PI))}this.suspension.set(t.heave,t.pitch,t.roll,t.steeringWheel/N.steeringRatio),this.signals.set(+i,+a,+o,Number(n.selector===`R`))}},ad=class{r;air;settings;run;camera=new mu;body;loading=!1;errorUntil=0;hud;active=!1;constructor(e,t,n,r){this.r=e,this.air=t,this.settings=n,this.run=r}async load(){this.loading=!0;try{let e=await id.load(this.r.gpu,this.air,this.r.traffic);e.mesh.visible=!1,this.r.world.add(e.mesh),this.body=e}catch(e){console.warn(`Не удалось загрузить кузов M4`,e),this.settings.chase&&(this.settings.chase=!1,ta(this.settings),this.errorUntil=performance.now()+4500)}finally{this.loading=!1}}update(e,t,n,r,i,a,o,s){let{r:c,camera:l}=this;e&&!this.body&&!this.loading&&(this.hud??=new gu,this.load());let u=e&&!!this.body;if(this.active!==u&&(this.active=u,this.body.mesh.visible=u,l.reset(),c.post.reset(),c.glass.reset(),c.mirrors.reset()),!u)e?this.hud.message(`Загружаю кузов M4…`):this.errorUntil>performance.now()?this.hud?.message(`Камера недоступна   ·   F ещё раз`):this.hud?.hide();else return l.update(r,c.driver.world.aspect,c.driver.pan,this.settings.motion,t),this.body.update(l.chassis,r,i,n,a,o,s),this.hud.draw(i,this.run,o,s),l}},od=.707,sd=.713,cd=2.72;function ld(){let e=new Et(1,1,{depthTexture:new dn(1,1,rr),depthBuffer:!0,stencilBuffer:!1,format:Sn});return e.depthTexture.minFilter=e.depthTexture.magFilter=gn,e}var ud=class{maps=[ld(),ld()];lens=new wt(38,cd,.37,138);material=new fr({side:2,colorWrite:!1});vehicle=new H;body=new St;uniforms={uBeamView:{value:new H},uBeamProjection:{value:new I},uLeftShadow:{value:this.maps[0].depthTexture},uRightShadow:{value:this.maps[1].depthTexture},uBeamTexel:{value:new nr}};constructor(){let e=this.lens.projectionMatrix.elements;this.uniforms.uBeamProjection.value.set(.5*e[0],.5*e[5],.5-.5*e[10],.5*e[14]),this.lens.layers.set(7)}render(e,t,n,r,i,a){let o=this.uniforms;if(this.vehicle.multiplyMatrices(n.matrixWorld,r.matrixWorldInverse),o.uBeamView.value.copy(this.vehicle).invert(),i<2||!a){o.uBeamTexel.value.set(0,0);return}let s=e.getRenderTarget(),c=t.overrideMaterial,l=i===2?800:i===3?1056:1392,u=Math.round(l/cd);o.uBeamTexel.value.set(1/l,1/u),this.body.setFromRotationMatrix(this.vehicle);let d=this.lens;d.quaternion.copy(this.body),t.overrideMaterial=this.material;try{for(let n=0;n<2;n++){let r=this.maps[n];r.setSize(l,u),d.position.set(n?od:-.707,sd,-2.025).applyMatrix4(this.vehicle),e.setRenderTarget(r),e.render(t,d)}}finally{t.overrideMaterial=c,e.setRenderTarget(s)}}dispose(){for(let e of this.maps)e.dispose();this.material.dispose()}},dd=`
  uniform sampler2D uLeftShadow,uRightShadow;
  uniform vec4 uBeamProjection;
  uniform vec2 uBeamTexel;
  uniform mat4 uBeamView;
  const vec3 lampOrigin=vec3(${od},${sd},2.025);
  float depthVisibility(sampler2D source,vec2 uv,float z){
    float d=texture2D(source,uv).r;
    float depth=uBeamProjection.w/min(-.00001,d-uBeamProjection.z);
    return 1.-smoothstep(.056,.179+.018*z,z-depth);
  }
  float litFrom(sampler2D source,vec3 p,bool filterShadow){
    if(uBeamTexel.x==0.||p.z<.48)return 1.;
    vec2 uv=.5+p.xy*uBeamProjection.xy/p.z;
    if(any(greaterThan(abs(uv-.5),vec2(.497))))return 1.;
    float vis=depthVisibility(source,uv,p.z);
    if(!filterShadow)return vis;
    // A rotated cross, with a growing penumbra away from the headlamps.
    vec2 a=vec2(1.13,.53)*uBeamTexel, b=vec2(-.53,1.13)*uBeamTexel;
    float sum=depthVisibility(source,uv-a,p.z)+depthVisibility(source,uv+a,p.z);
    sum+=depthVisibility(source,uv-b,p.z)+depthVisibility(source,uv+b,p.z);
    return vis*.28+.18*sum;
  }
  // Forward is positive z here. The dipped cut-off has a step on the
  // passenger's side. The high beam has a separate, long-range hotspot.
  float pattern(vec3 pos,float high){
    vec2 angle=pos.xy/max(.78,pos.z);
    float right=smoothstep(.017,.19,angle.x);
    float cutoff=-.008+.032*right;
    float soften=.014+.043/(.5+pos.z);
    float low=1.-smoothstep(cutoff-soften,cutoff+soften,angle.y);
    float width=exp(-pow(abs(angle.x-.021)*3.66,2.));
    float flood=1.-smoothstep(.12,.73,abs(angle.x-.027));
    float base=(.57*flood+.62*width)*low*(.68+.32*smoothstep(-.32,-.07,angle.y));
    float spot=exp(-pow(abs(angle.x)*7.4,2.)-pow(abs(angle.y+.002)*15.8,2.));
    return base+high*(1.9*spot+.19*flood*(1.-smoothstep(.006,.126,angle.y)));
  }
  float beamLocal(vec3 pos,float high,bool detailed){
    vec3 q=vec3(pos.xy,-pos.z)-lampOrigin;
    if(q.z<.05||q.z>124.||abs(q.x)>.88*q.z+2.6)return 0.;
    vec3 left=q+vec3(2.*lampOrigin.x,0.,0.);
    float a=pattern(q,high),b=pattern(left,high);
    if(a+b<.001)return 0.;
    float lit=0.;
    if(a>.001)lit+=a*litFrom(uRightShadow,q,detailed);
    if(b>.001)lit+=b*litFrom(uLeftShadow,left,detailed);
    float range=mix(65.,123.,high);
    return lit*.5*smoothstep(.0,1.3,q.z)*(1.-smoothstep(range*.71,range,q.z));
  }
`,fd=class{value=0;rate=0;decay;frequency;stiffness;constructor(e,t){let n=2*Math.PI*e;this.decay=n*t,this.frequency=n*Math.sqrt(1-t*t),this.stiffness=n*n}advance(e,t){let n=Math.exp(-this.decay*t),r=n*Math.sin(this.frequency*t)/this.frequency,i=n*Math.cos(this.frequency*t),a=this.value-e;return this.value=e+i*a+r*(this.rate+this.decay*a),this.rate=i*this.rate-r*(this.stiffness*a+this.decay*this.rate),this.value}impulse(e,t){let n=e*Math.exp(-this.decay*t),r=n*Math.sin(this.frequency*t)/this.frequency;this.value+=r,this.rate+=n*Math.cos(this.frequency*t)-this.decay*r}reset(){this.value=this.rate=0}};function pd(e){let t=Math.floor(e),n=e-t,r=ye(t);return r+(ye(t+1)-r)*n*n*(3-2*n)}function md(e){return .69*pd(e/5.3)+.31*pd(e/2.7+1733)}var hd=class{x=0;y=0;z=0;pitch=0;roll=0;yaw=0;lean=new fd(1.95,.73);thrust=new fd(2.16,.71);nod=new fd(3.55,.61);bank=new fd(2.85,.7);look=new fd(2.08,.88);seat=new fd(3.3,.67);vertical=new fd(5.1,.48);tremor=new fd(6.7,.53);lateral=new fd(5.4,.65);joints=[NaN,NaN];enginePhase=0;grade=NaN;reset(){for(let e of[this.lean,this.thrust,this.nod,this.bank,this.look,this.seat,this.vertical,this.tremor,this.lateral])e.reset();this.joints.fill(NaN),this.x=this.y=this.z=this.pitch=this.roll=this.yaw=this.enginePhase=0,this.grade=NaN}impact(e,t){let n=x(e/17,.22,1);this.nod.rate=-3.6*n,this.bank.rate=2.3*n*t,this.thrust.rate=-1.24*n,this.lean.rate=t*.82*n}joint(e,t,n,r){let i=xe(this.joints[t],e);if(this.joints[t]=e,!i)return;let a=r*(1-i.phase),o=n*i.strength;this.vertical.impulse(-o*(t===0?.178:.138),a),this.tremor.impulse(o*(t===0?-.204:.156),a),this.lateral.impulse(o*ye(i.index+797)*.039,a)}advance(t,n,r=0){let i=Math.abs(n.speed),a=A(2,89,i)**.67,o=Math.cos(n.yaw),s=n.s+n.wheels[0].forward*o,c=n.s+n.wheels[2].forward*o,l=md(s),u=md(c),d=a*(.91+.28*pd(n.s/43)),f=pd(n.s/6.7+7831+.28*n.x);this.vertical.advance(-.0038*d*(.52*l+.48*u),t),this.tremor.advance(d*(.0028*(u-l)+85e-5*f),t),this.lateral.advance(d*.0026*f+.0027*r,t),this.joint(s,0,a,t),this.joint(c,1,a,t);let p=this.vertical.value,m=this.tremor.value,h=this.lateral.value,g=x(n.ax,-13,13),_=x(n.ay,-12,12),v=this.lean.advance(-.00355*_,t),y=this.thrust.advance(.0046*g,t),b=n.heave+.375*n.roll-.19*n.pitch,S=this.seat.advance(b,t)-b,C=D(n.s,1);Number.isFinite(this.grade)||(this.grade=C),this.grade+=(C-this.grade)*(1-Math.exp(-t*5.2));let w=this.nod.advance(.0031*g-.36*y-.61*n.pitch+.64*(this.grade-C),t),ee=this.bank.advance(.00275*_+.45*v+.61*n.roll+.00165*r,t),te=e(n.s+.35*i),ne=.285*i*te+.115*n.yawRate+.15*n.steerAngle,re=this.look.advance(x(ne,-.047,.047)*A(1,11,n.speed),t),ie=n.rpm;this.enginePhase=(this.enginePhase+t*Math.min(14,ie/60)*2*Math.PI)%(Math.PI*2);let ae=Math.sin(this.enginePhase)*235e-6*A(0,N.idle,ie)*(1-A(850,1850,ie));this.x=x(v+h,-.06,.06),this.y=x(S+p+ae,-.019,.019),this.z=x(y-.14*p,-.067,.056),this.roll=x(ee+.42*h,-.108,.108),this.pitch=x(w+m+.39*ae,-.118,.118),this.yaw=re-.31*h}},gd=class{local=new wt(57,1,.021,8);world=new wt(57,1,.158,8900);body=new St;attitude=new sn(0,0,0,`YXZ`);yaw=new pu;pitch=new pu;focus=new pu;cluster=new pu;opening=!1;motion=new hd;aimX=0;aimY=0;stay=0;padX=0;padY=0;dragging=!1;close=!1;get looking(){return this.dragging||this.stay>0||this.padX!==0||this.padY!==0}get pan(){return this.yaw.value}get look(){return-this.local.rotation.y}resize(e,t){this.local.aspect=this.world.aspect=e/t,this.local.updateProjectionMatrix(),this.world.updateProjectionMatrix()}centre(){this.stay=this.aimX=this.aimY=0,this.dragging=!1}focusDisplay(){this.centre(),this.focus.reset(),this.focus.value=1,this.opening=!0,this.close=!0}reset(){this.centre();for(let e of[this.yaw,this.pitch,this.focus,this.cluster])e.reset();this.motion.reset(),this.close=this.opening=!1}advance(e,t,n=0){this.motion.advance(e,t,n)}impact(e,t){this.motion.impact(e,t)}drag(e,t,n){this.aimX=x(this.aimX+e*.003*n,-1.69,1.69),this.aimY=x(this.aimY-t*.0027*n,-1.026,.6),this.stay=1.35}pad(e,t){this.padX=e,this.padY=t}update(e,t,n,r,i=this.motion,a=!1){this.stay-=e,!this.dragging&&this.stay<=0&&(this.aimX=this.aimY=0);let o=k(t.s,t.x),s=this.focus.step(+!!n,12.4,e),c=1-s,l=this.cluster.step(+!!a,6.6,e)*c,u=c-l,d=this.yaw.step(x(this.aimX+1.62*this.padX,-1.69,1.69)*u,this.dragging?32:8,e),f=this.pitch.step(x(this.aimY-this.padY*.98,-1.026,.6)*u,this.dragging?32:8,e),p=u*r.motion,m=i.yaw*p*(1-x(Math.abs(d)*1.6)),h=this.local.position;h.x=-.375+i.x*p+s*.24+Math.sin(d)*.078,h.y=1.157+r.height*u+i.y*p-s*.1,h.z=.19+r.reach*u+i.z*p+Math.abs(Math.sin(d))*.045-s*.224;let g=.014*u+d+m+.258*s,_=(-.099+f)*c-.244*s-.173*l;this.local.rotation.set(_,-g,0,`YXZ`);let v=this.body.setFromEuler(this.attitude.set(i.pitch*p,0,i.roll*p));this.local.quaternion.premultiply(v),s<.002&&(this.opening=!1);let y=this.opening?.161:.191,b=Math.max(this.opening?17.6:21,2*Math.atan(y/(.49*this.local.aspect))*180/Math.PI),S=r.fov*u+b*s+32*l;Math.abs(this.local.fov-S)>5e-4&&(this.world.fov=this.local.fov=S,this.local.updateProjectionMatrix(),this.world.updateProjectionMatrix()),this.close=s>.93,this.body.setFromEuler(this.attitude.set(Math.atan(o.grade)+t.pitch,-o.yaw-t.yaw,-t.roll)),this.world.quaternion.copy(this.body).multiply(this.local.quaternion),this.world.position.copy(h).applyQuaternion(this.body),this.world.position.x+=o.x,this.world.position.y+=o.y+t.heave,this.world.position.z+=o.z,this.local.updateMatrixWorld(),this.world.updateMatrixWorld()}},_d=class{tint=new V;points=Array.from({length:6},()=>new F);tones=Array.from({length:3},()=>new F);uniforms={uDropBulb:{value:this.points},uDropTone:{value:this.tones}};locate(e,t,n,r,i){let a=this.tint.setHex(u(n,r));if(this.tones[t].set(a.r*i,a.g*i,a.b*i),i)for(let i=0;i<2;i++){let a=k(n,ot(n,i*2-1,r));this.points[2*t+i].set(a.x,a.y+(r?5.11:9.05),a.z).applyMatrix4(e)}}update(e,t){let n=j(e,5),r=(1-n)*(1-de(e,2.4)),i=M.lampSpacing,a=Math.floor((e+12)/i)*i;for(let n=0;n<2;n++){let o=a+n*i,s=o-e,c=A(-12,-4,s)*(1-A(31,46,s));this.locate(t,n,o,!1,r*c*(1-de(o,2))*(1-j(o)))}this.locate(t,2,e+5.4,!0,n*.39)}},vd=.145,yd=576;function bd(e){return e-.115/2.7*Math.cos(2.7*e)-.081/9.1*Math.cos(9.1*e)}function xd(e){return 1+.115*Math.sin(2.7*e)+.081*Math.sin(9.1*e)}var Sd=class{rng=he(1758053);queue=[];start=0;primed=!1;fraction=0;count=0;recent=0;reset(){this.rng=he(1758053),this.start=this.count=this.recent=this.fraction=0,this.primed=!1}get(e){return this.queue[(yd+this.start+e)%yd]}add(e,t){let n=(this.start+this.count)%yd,r=this.queue[n]??={x:0,y:0,r:0,time:0,seed:0,life:0},i=this.rng()*.695-.036;r.y=i,r.x=(this.rng()-.5)*(1.417-.357*i),r.r=(94e-5+.00353*this.rng()**2.62)*t,r.seed=this.rng(),r.time=e,r.life=1.94+this.rng()*4.18,this.count++}update(e,t,n,r,i){if(n<=0){this.start=this.count=this.recent=this.fraction=0,this.primed=!1;return}let a=n*(457+r*10.15),o=e+vd,s=bd(o);for(this.fraction+=(s-bd(e-t+(this.primed?vd:0)))*a,this.primed=!0;this.recent&&e-this.get(-this.recent).time>.00612;)this.recent--;for(;this.fraction>=1;){if(this.fraction--,this.count===yd)continue;this.count+this.recent===yd&&this.recent--;let e=s-this.fraction/a,t=o-this.fraction/a;for(let n=0;n<2;n++)t+=(e-bd(t))/xd(t);this.add(t,hi(n))}for(;this.count&&this.get(0).time<=e;){let t=this.get(0);i(t,e-t.time),this.start=(this.start+1)%yd,this.count--,e-t.time<=.00612&&this.recent++}}},Cd=.39,wd=.0175,Td=class{parts=[];count=0;reset(){for(let e=0;e<this.count;e++)this.parts[e].tip.tail=void 0;this.count=0}trace(e,t,n,r,i){let a=Math.hypot(t,n);if(a<.006*i||a<1e-7)return;let o=t/a,s=n/a,c=e.x-t,l=e.y-n,u=0,d=e.tail;if(d){let e=d.u-d.x,t=d.v-d.y;(r-i-d.start>.095||(d.u-c)**2+(d.v-l)**2>1e-9||e*o+t*s<0||Math.abs(e*s-t*o)>.0011)&&(d=void 0)}for(;u<a;){if(!d){if(this.count>=9216)return;d=this.parts[this.count]??={x:c,y:l,u:c,v:l,pane:0,start:0,end:0,power:0,tip:e},this.count++,d.x=c,d.y=l,d.u=c,d.v=l,d.pane=e.pane,d.tip=e,e.tail=d,d.start=r-i*(1-u/a),d.power=Math.min(1,(e.r-.00192)*509)*(.72+.28*e.seed)}let t=wd-Math.hypot(d.u-d.x,d.v-d.y);t<5e-5||(u=Math.min(a,u+t),c=e.x+o*(u-a),l=e.y+s*(u-a),d.u=c,d.v=l,d.end=r-i*(1-u/a)),d=void 0}}update(e,t){for(let n=this.count-1;n>=0;n--){let r=this.parts[n];if(e-r.end<Cd){if(r.pane||!t)continue;let e=(r.x+r.u)*.5,n=(r.y+r.v)*.5;if(!t[0].contact(e,n,.004)&&!t[1].contact(e,n,.004))continue}r.tip.tail===r&&(r.tip.tail=void 0),this.parts[n]=this.parts[--this.count],this.parts[this.count]=r}}vertices(e,t){let n=0;for(let r=0;r<this.count;r++){let i=this.parts[r];e[n++]=i.x,e[n++]=i.y,e[n++]=i.u,e[n++]=i.v,e[n++]=1-(t-i.start)/Cd,e[n++]=1-(t-i.end)/Cd,e[n++]=i.power,e[n++]=i.pane}}},Ed=[{x:-.595,y:-.074,inner:.083,outer:.655,offset:.044,park:-.024,arc:1.459},{x:.014,y:-.079,inner:.111,outer:.64,offset:.039,park:.014,arc:1.766}],ef=class{blade;c=1;s=0;lastC=1;lastS=0;direction=0;reversal=!1;stroke=0;previous=0;progress=0;edge=new I(1,0,0,0);constructor(e){this.blade=e,this.set(0),this.set(0)}set(e,t=0){this.previous=this.progress,this.progress=e;let n=this.blade.park+e*this.blade.arc;this.lastC=this.c,this.lastS=this.s,this.c=Math.cos(n),this.s=Math.sin(n);let r=this.s*this.lastC-this.c*this.lastS;this.direction=Math.sign(r),this.reversal=this.direction<0&&this.stroke>0,this.direction&&(this.stroke=this.direction),e||(this.stroke=0);let i=e&&t?R.clamp(r/(t*1.52),-1,1):0;this.edge.set(this.c,this.s,i,e?this.edge.w*Math.exp(-t*5.4):0)}collect(e){this.edge.w=Math.min(1,this.edge.w+e**3*135e4)}contact(e,t,n,r=1){let i=this.blade;e-=i.x,t-=i.y;let a=t*this.c-e*this.s-i.offset,o=t*this.lastC-e*this.lastS-i.offset;if(o*a>0&&Math.abs(a)>=.003+n)return!1;let s=e*e+t*t-i.offset*i.offset;if(s<(i.inner-n)**2-1e-10||s>(i.outer+n)**2+1e-10||e*this.c+t*this.s<0&&e*this.lastC+t*this.lastS<0)return!1;if(Math.abs(a)<.003+n)return!0;if(r<1){let n=i.park+i.arc*(this.progress+(this.previous-this.progress)*r);o=t*Math.cos(n)-e*Math.sin(n)-i.offset}return o*a<=0}};function tf(e,t,n){n.fill(0);for(let r=0;r<t.length;r+=3){let i=3*t[r],a=3*t[r+1],o=3*t[r+2],s=e[o]-e[a],c=e[o+1]-e[a+1],l=e[o+2]-e[a+2],u=e[i]-e[a],d=e[i+1]-e[a+1],f=e[i+2]-e[a+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;n[i]+=p,n[i+1]+=m,n[i+2]+=h,n[a]+=p,n[a+1]+=m,n[a+2]+=h,n[o]+=p,n[o+1]+=m,n[o+2]+=h}for(let e=0;e<n.length;e+=3){let t=n[e],r=n[e+1],i=n[e+2],a=1/(Math.sqrt(t*t+r*r+i*i)||1);n[e]=t*a,n[e+1]=r*a,n[e+2]=i*a}}var nf=class{sweeps=Ed.map(e=>new ef(e));phase=0;rest=0;position=0;rate=0;mesh;profile=[];constructor(e){let t=[],n=[];for(let e=0;e<Ed.length;e++){let r=Ed[e],i=r.inner*.5+r.outer*.5;function a(r,i,...a){let o=new V(i),s=r.length/4;for(let[n,i,s,c,l]of a)for(let[a,u]of[[-.8,0],[.8,0],[1,.23],[1,.78],[.8,1],[-.8,1],[-1,.78],[-1,.23]])r.push(n,i+a*c*.5,s+u*l,e),t.push(o.r,o.g,o.b);let c=s+(a.length-1)*8;for(let e=s;e<c;e+=8)for(let t=0;t<8;t++){let r=e+t,i=e+(t+1)%8;n.push(r,r+8,i+8,r,i+8,i)}for(let e=1;e<7;e++)n.push(s,s+e,s+e+1,c,c+e+1,c+e)}let o=[],s=[],c=[];for(let e=0;e<=24;e++){let t=e/24,n=r.inner+(r.outer-r.inner)*t,i=Math.sin(t*Math.PI);o.push([n,r.offset,5e-4,.0039,.006]),s.push([n,r.offset,.006,.014,.0038]),c.push([n,r.offset-.002,.009,.012,.002+i*.0075])}a(this.profile,1053210,...o),a(this.profile,2961460,...s),a(this.profile,1514016,...c),a(this.profile,2369584,[i-.036,r.offset,.008,.019,.011],[i-.026,r.offset,.008,.022,.018],[i+.024,r.offset,.008,.022,.018],[i+.039,r.offset,.009,.019,.009]),a(this.profile,2171946,[0,0,.014,.041,.016],[.045,.002,.023,.032,.016],[.106,.005,.028,.025,.014],[.12,.008,.029,.021,.013]),a(this.profile,3422267,[.092,.005,.029,.019,.008],[.21,.016,.034,.014,.008],[i-.056,r.offset-.011,.025,.012,.008],[i,r.offset,.023,.011,.006]),a(this.profile,3488066,[-.021,0,.003,.022,.032],[-.012,0,.003,.041,.032],[.012,0,.003,.041,.032],[.021,0,.003,.022,.032]),a(this.profile,5593435,[i-.003,r.offset,.025,.008,.002],[i+.003,r.offset,.025,.008,.002])}let r=new bn;r.setAttribute(`position`,new mr(new Float32Array(t.length),3).setUsage(P)),r.setAttribute(`normal`,new mr(new Float32Array(t.length),3).setUsage(P)),r.setAttribute(`color`,new B(t,3)),r.setIndex(n);let i=new er({vertexColors:!0,metalness:.31,roughness:.34});i.onBeforeRender=(e,t)=>{i.envMap=t.environment,i.envMapIntensity=.42+t.environmentIntensity},this.mesh=new z(r,i),this.mesh.name=`Windscreen wipers`,this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}deform(){let e=this.mesh.geometry,t=e.attributes.position,n=this.profile;for(let e=0;e<n.length;e+=4){let r=this.sweeps[n[e+3]],i=r.blade,a=i.x+r.c*n[e]-r.s*n[e+1],o=.875*(i.y+r.s*n[e]+r.c*n[e+1])+.265*a*a,s=1.02+.614*o-.19*a*a-.11652*o*o,c=.38*a,l=-.614+.23304*o,u=n[e+2]/Math.sqrt(1+c*c+l*l);t.setXYZ(e/4,a+u*c,s+u,o-.9+u*l)}t.needsUpdate=!0;let r=e.attributes.normal;tf(t.array,e.index.array,r.array),r.needsUpdate=!0}reset(){this.phase=this.rest=this.position=this.rate=0;for(let e of this.sweeps)e.set(0),e.set(0);this.pose()}update(e,t,n,r=0){if(e<=0)return!1;let i=e;t?this.rest>0&&((n>.72||r>.0036)&&(this.rest=Math.min(this.rest,.11)),i=Math.max(0,e-this.rest),this.rest=Math.max(0,this.rest-e)):this.rest=0;let a=gi(n);if((this.phase>0||t)&&(this.phase+=i/a,this.phase>=1)){let e=(this.phase-1)*a;this.phase=0;let r=n>.085?3.5*Math.max(0,(.72-n)/.45)**2:0,i=Math.max(.035,.11-.18*Math.max(0,n-1))+.93*Math.max(0,1-n)**2;this.rest=t?Math.max(0,i+r-e):0}this.rate=Math.PI/a*Math.sin(this.phase*Math.PI*2);let o=.5-.5*Math.cos(this.phase*Math.PI*2);if(o===0&&this.position===0)return!1;for(let t of this.sweeps)t.set(o,e);return o!==this.position&&(this.position=o,!0)}pose(){this.mesh.castShadow=!1,this.mesh.visible=this.position>0,this.mesh.visible&&this.deform()}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},rf=240,af=rf/2,of=rf/1.5,sf=-.05,cf=-.75,lf=28800,uf=1024,df;function ff(e){let t=Array.from({length:1025},()=>[]);for(let n=0;n<af;n++)for(let r=0;r<rf;r++){let i=(r+.5)/of+cf-e.x,a=(n+.5)/of+sf-e.y,o=i*i+a*a-e.offset*e.offset;if(o<e.inner*e.inner||o>e.outer*e.outer)continue;let s=(Math.atan2(a,i)-Math.atan2(e.offset,Math.sqrt(o))-e.park)/e.arc;s>=0&&s<=1&&t[Math.round(s*uf)].push(n*rf+r)}return t}var pf=class{depth=new Float32Array(lf);next=new Float32Array(lf);clean=new Float64Array(lf);pixels=new Uint8Array(lf);texture=new ln(this.pixels,rf,af,Sn);flow=new F;time=0;dirty=!1;speed=0;remaining=0;constructor(){this.texture.name=`Windshield / fine spray`,this.texture.magFilter=this.texture.minFilter=xt,this.texture.needsUpdate=!0,this.clean.fill(-1)}reset(){this.flow.set(0,0,0),this.time=this.remaining=this.speed=0,this.depth.fill(0),this.clean.fill(-1),this.dirty=!0}clear(e,t,n){if(!e.direction)return;df??=Ed.map(ff);let r=df[t],i=Math.round(e.previous*uf),a=Math.round(e.progress*uf);for(let t=i;;t+=e.direction){let e=a===i?1:(t-i)/(a-i),o=this.time-n*(1-e);for(let e of r[t])this.depth[e]=0,this.clean[e]=Math.max(this.clean[e],o);if(t===a)break}}update(e,t,n,r){if(this.time+=e,this.speed=Math.min(1.75,Math.abs(t)/46),this.remaining>0&&(this.remaining=Math.max(0,this.remaining-e),this.remaining?this.drift(e,t,n):this.depth.fill(0),this.dirty=!0),r)for(let t=0;t<r.length;t++)this.clear(r[t],t,e)}drift(e,t,n){let r=this.depth,i=this.next,a=Math.min(3.55,t*t/990)*Math.sign(t),o=.012*n.x,s=.104*a,c=.118*a+.0108*(n.z+.536*n.y);this.flow.x+=o*.71*e,this.flow.y+=c*.71*e,this.flow.z+=(Math.max(0,a)/(1+Math.abs(a))-this.flow.z)*(1-Math.exp(-e*3.2));let l=(this.remaining<.82?this.remaining/(this.remaining+e):1)*Math.exp(-e*(.53+.093*this.speed));i.fill(0);let u=c*e*of;for(let t=0;t<af;t++){let n=t+u,a=Math.floor(n),c=n-a;for(let n=0;n<rf;n++){let u=t*rf+n,d=r[u];if(d<=.19){i[u]+=l*d;continue}let f=.71*(d-.19);i[u]+=l*(d-f);let p=n+(o*of+s*(n+.5-rf/2))*e,m=Math.floor(p),h=p-m;if(a<0||a>=119||m<0||m>=239)continue;let g=a*rf+m,_=l*f*(1-c),v=l*f*c;i[g]+=_*(1-h),i[g+1]+=_*h,i[g+rf]+=v*(1-h),i[g+rf+1]+=v*h}}this.depth=i,this.next=r}deposit(e,t,n,r){let i=Math.min(1,n/.0043),a=of*(.014+.021*i+.009*this.speed),o=(e-cf)*of-.5,s=(t-sf)*of-.5,c=1/(a*a),l=(.079+.42*i*i)*(1+.29*this.speed),u=Math.min(239,Math.floor(o+a)),d=Math.min(119,Math.floor(s+a)),f=Math.max(0,Math.ceil(o-a));for(let e=Math.max(0,Math.ceil(s-a));e<=d;e++){let t=1-(e-s)**2*c;for(let n=f;n<=u;n++){let i=t-(n-o)**2*c,a=e*rf+n;if(i<=0||this.time-r<this.clean[a])continue;let s=this.depth[a];this.depth[a]=Math.min(1.7,s+l*i*i*(1-s*.59))}}this.remaining=4.6,this.dirty=!0}upload(){if(this.dirty){for(let e=0;e<lf;e++)this.pixels[e]=Math.min(255,150*this.depth[e]+.5);this.texture.needsUpdate=!0,this.dirty=!1}}},mf=`(at-vec2(${cf},${sf}))/vec2(1.50,.75)`,hf=1.48,gf=.0029**3/1.28,_f=class{pixels;load=new Float32Array(352);runoff=new Float32Array(352);incoming=new Float32Array(56320);profile=new Uint8ClampedArray(1408);printed=new Float32Array(161);stamps=new Uint8Array(161);direction=0;stroke=0;ticks;start;last=0;drain=0;get wet(){return this.drain>0}time=0;blade;constructor(e,t){this.pixels=t,this.blade=Ed[e],this.ticks=351/(this.blade.outer-this.blade.inner),this.start=e*161*352*4,this.reset()}reset(){this.last=this.time=this.drain=this.stroke=this.direction=0,this.stamps.fill(0),this.load.fill(0),this.incoming.fill(0),this.printed.fill(-1/0)}collect(e,t,n=0){this.drain=1.18;let r=Math.round(n*159)*352,i=(e-this.blade.inner)*this.ticks,a=1.53+t*this.ticks*1.25,o=Math.max(0,Math.ceil(i-a)),s=Math.min(351,Math.floor(i+a)),c=0;for(let e=o;e<=s;e++)c+=1-((e-i)/a)**2;if(c<=0)return;let l=t**3/(gf*c);for(let e=o;e<=s;e++)this.incoming[r+e]+=l*(1-((e-i)/a)**2)}release(e){let t=0,n=0,r=0,i=0,a=0;for(let o=0;o<352;o++){let s=this.load[o];this.load[o]=s*.17,s>.004&&!t&&(i=o),t+=s,n+=o*s,r=Math.max(r,s);let c=s<a&&s<this.load[o+1]&&s<r*.75;if(a=s,o+1<352&&s>.004){let e=(o-i)/this.ticks;if(e<.009)continue;let t=this.load[Math.min(o+3,351)]>r*.38;if(!c&&(!t||e<.018+.008*Math.sin(o*.27+this.stroke*3.1)))continue}t>.11&&e(this.blade.inner+n/(t*this.ticks),t*.83*gf),t=n=r=0}}update(e,t,n,r){this.time+=e,this.drain=Math.max(0,this.drain-e),t?.direction?this.pass(e,t,n,r):this.last===0&&this.load.fill(0);for(let e=1;e<161;e++){let t=this.time-this.printed[e];if(!Number.isFinite(t))continue;let n=Math.round(255*Math.max(0,1-t/hf));n||(this.printed[e]=-1/0);let r=this.start+e*352*4,i=this.stamps[e];for(let e=r+3;e<r+1408;e+=4)this.pixels[e-1]=i,this.pixels[e]=n}}pass(e,t,n,r){let i=this.blade,a=t.progress*159,o=t.previous*159,s=(a-o)*i.arc/159/e,c=a>=o?1:-1;c!==this.direction&&(this.direction=c,this.stroke=1+this.stroke%251);let l=Math.round(a),u=0;for(let i=Math.round(o);;i+=c){let d=i===l?1:Math.min(1,(i+.5*c-o)/(a-o));if(this.flow(i*352,(d-u)*e,s,t.s,n,r),this.pixels.set(this.profile,this.start+(1+i)*352*4),this.printed[1+i]=this.time-e*(1-d),this.stamps[1+i]=this.stroke,i===l)break;u=d}this.pixels.set(this.profile,this.start),this.last=a}flow(e,t,n,r,i,a){let o=this.blade,s=Math.exp(-t*(2.85+.023*a)),{load:c,runoff:l,profile:u,incoming:d}=this,f=.066*i;for(let i=0;i<352;i++){let u=.016*(o.inner+i/this.ticks)*n*n-.053*r+51e-5*a,f=Math.min(351,Math.max(0,i-u*t*this.ticks)),p=Math.min(350,Math.floor(f)),m=c[p]+(f-p)*(c[p+1]-c[p]);l[i]=Math.min(3,s*m+d[e+i]),d[e+i]=0}let p=Math.min(.33,t*11);for(let e=0;e<352;e++){let t=l[Math.max(0,e-1)],r=l[Math.min(351,e+1)],i=c[e]=l[e]+p*(t+r-2*l[e]),a=f+i/(i+.42),s=Math.min(1,Math.abs(n)*(.26*(o.inner+e/this.ticks)+.062)),d=e*4;u[d]=a*(154+96*s),u[d+1]=128+178*(r-t)/(.38+i),u[d+2]=255*i/(i+.19),u[d+3]=255}}},vf=class{pixels=new Uint8Array(453376);texture=new ln(this.pixels,352,322);lips=Ed.map((e,t)=>new _f(t,this.pixels));remaining=0;get loaded(){return this.lips[0].wet||this.lips[1].wet}constructor(){this.texture.name=`Glass / water carried by the two wiper lips`,this.texture.magFilter=this.texture.minFilter=xt,this.texture.needsUpdate=!0}reset(){this.remaining=0,this.pixels.fill(0);for(let e of this.lips)e.reset();this.texture.needsUpdate=!0}update(e,t,n,r){if(t&&(this.remaining=hf),!(this.remaining<=0)){t||(this.remaining=Math.max(0,this.remaining-e));for(let i=0;i<2;i++)this.lips[i].update(e,t?.[i],n,r);this.texture.needsUpdate=!0}}},yf=80,bf=[[64,7],[54,75],[54,119]],xf=128,Sf=9216,Cf=(Sf+576)*8,wf=.462/yf,Tf=17,Ef=class{map=new Int16Array(20480);drops=[];surface=new pf;film=new vf;streams=new Td;incident=new Sd;force=new F;count=0;seed=0x5ab1961d;spawn=0;sprayCount=new Float32Array(4);cold=!0;time=0;cover=0;obscured=0;reset(){this.count=this.spawn=this.time=this.cover=this.obscured=0,this.incident.reset(),this.streams.reset(),this.surface.reset(),this.cold=!0,this.seed=0x5ab1961d,this.sprayCount.fill(0),this.film.reset()}random(){let e=this.seed;return e^=e<<13,e^=e>>>17,e^=e<<5,this.seed=e,(e>>>0)/4294967296}bead(e,t,n,r,i){if(this.count>=Sf)return;let a=this.drops[this.count]??={pane:e,x:t,y:n,r,life:i,fade:0,seed:0,carried:0,anchorX:t,anchorY:n,age:0,vx:0,vy:0,next:-1};return a.x=t,a.y=n,a.r=r,a.life=i,a.pane=e,a.fade=1/Math.min(.74,i*.42),a.seed=this.random(),a.tail=void 0,a.carried=0,a.age=this.cold?.1:0,a.vx=a.vy=0,a.anchorX=t,a.anchorY=n,this.count++,a}land=(e,t)=>{let n=this.bead(0,e.x,e.y,e.r,e.life);if(!n||(this.surface.deposit(e.x,e.y,e.r,t),n.seed=e.seed,n.age=t,e.r<.00235))return;let r=1+Math.floor((e.r-.00235)*1440+e.seed),i=e.r**3;for(let n=0;n<r;n++){let r=e.seed*23+n*2.39+this.random()*.93,a=e.r*(1.55+this.random()*1.97),o=e.r*(.135+.193*this.random()),s=e.x+a*Math.cos(r),c=e.y+a*(.32+Math.sin(r)),l=this.bead(0,s,c,o,Math.min(1.7,e.life*(.16+.25*this.random())));l&&(l.age=t,i-=o**3)}n.r=Math.cbrt(i)};sprinkle(e,t,n){for(this.incident.update(this.time,e,t,n,this.land),this.spawn+=t*(this.cold?860:e*(124+n*1.9));this.spawn>=1;){this.spawn--;let e=this.cold&&this.random()<.77?0:this.random()<.5?1:2,n=this.random()*(e?.425:.697)-.036,r=(this.random()-.5)*(e?1.12:1.425-.36*n),i=(.00108+this.random()**3*.00358)*(e?.82:1)*hi(t);this.bead(e,r,n,i,2.4+this.random()*4.6)}this.cold=!1}splash(e,t){for(let n=0;n<4;n++)if(!(t[n]<=0))for(this.sprayCount[n]+=e*t[n];this.sprayCount[n]>=1;){this.sprayCount[n]--;let t=n<2?0:n-1,r=this.random()**1.45*(t?.36:.574)+.006,i=t?this.random()**1.41*.83-.417:(n?1:-1)*this.random()*(.691-.19*r),a=83e-5+this.random()**3*.00221;t||this.surface.deposit(i,r,a,.5*e),this.bead(t,i,r,a,.68+this.random()*2.49)}}setLoad(e){if(!e){this.force.set(0,-9.81,0);return}let{pitch:t,roll:n}=e,r=-Math.max(-14,Math.min(14,e.ay)),i=Math.max(-14,Math.min(14,e.ax)),a=-9.81*Math.cos(t)+i*Math.sin(t);this.force.set(r*Math.cos(n)-a*Math.sin(n),r*Math.sin(n)+a*Math.cos(n),9.81*Math.sin(t)+i*Math.cos(t))}move(e,t,n,r,i,a){if(e.carried)return;let o=Math.min(1,Math.max(0,(e.r-r)*475))*(.55+.58*e.seed);if(!o&&!e.vx&&!e.vy)return;let s=Math.sin(e.x*61+e.seed*48+this.time*11)*.016+Math.sin(e.y*149+e.x*99+e.seed*105)*.019,c=this.force,l,u;if(e.pane){let t=((e.pane===2?1:-1)*c.x+.53*c.y-.0067*c.z)/(1+.53**2+.0067**2);l=o*(.246*n+s+.0105*(c.z+.0067*t)),u=o*(s+.0105*1.12*(c.y-.53*t))}else{let t=.38*e.x,r=.23304*(.875*e.y+.265*e.x*e.x)-.614,i=(t*c.x+c.y+r*c.z)/(1+t*t+r*r),a=c.x-t*i,d=(c.z-r*i-.53*e.x*a)/.875;l=o*(e.x*.217*n+s+.0155*a),u=o*(.223*n+.46*s+.0155*d)}let d=Math.min(e.age,t);d<t&&(i=1-Math.exp(-17*d));let f=(l-e.vx)*i,p=(u-e.vy)*i,m=d*l-f/Tf,h=d*u-p/Tf;if(e.vx+=f,e.vy+=p,e.x+=m,e.y+=h,e.r<.0026)return;a&&this.streams.trace(e,m,h,this.time,d);let g=(e.x-e.anchorX)**2+(e.y-e.anchorY)**2;if(e.life>1.6&&g>(.017+.017*e.seed)**2){let t=7e-4+71e-5*this.random();this.bead(e.pane,e.anchorX,e.anchorY,t,.58+this.random()*1.08),e.anchorX=e.x,e.anchorY=e.y,e.r=Math.cbrt(e.r**3-t**3)}}shed(e){for(let t=0;t<e.length;t++){let n=e[t];if(!n.reversal)continue;let r=n.blade;this.film.lips[t].release((e,t)=>{let i=t*(.24+.32*this.random());if(i<.00118**3)return;let a=Math.min(.0044,Math.cbrt(i)),o=Math.max(0,(a-.0012)/.0032),s=this.random(),c=r.offset+.007+a+.005*s,l=r.x+e*n.lastC-c*n.lastS,u=r.y+e*n.lastS+c*n.lastC,d=this.bead(0,l,u,a,1.08+this.random()*2.12);if(!d)return;d.age=.11;let f=(.075+e*r.arc*.41)*(.4+o*.7)*(.48+s);if(d.vx=-n.lastS*f,d.vy=n.lastC*f,a<.0026)return;let p=a**3;for(let e=0;e<1+Math.floor(o*2.7);e++){let e=(this.random()-.5)*.021,t=.005+.017*this.random(),r=a*(.21+.171*this.random()),i=this.bead(0,l+e*n.lastC-t*n.lastS,u+e*n.lastS+t*n.lastC,r,.52+this.random()*1.23);i&&(i.age=.11,p-=r**3)}d.r=Math.cbrt(p)})}}wipe(e,t,n){for(let r=0;r<t.length;r++){let i=t[r];if(!i.direction)continue;let a=i.direction*(r+1),o=i.blade,s=e.age>=n?1:e.age/n;if(!i.contact(e.x,e.y,e.r,s)&&e.carried!==a)continue;let c,l=n;if(e.carried===a)c=(e.x-o.x)*i.lastC+(e.y-o.y)*i.lastS;else{i.collect(e.r);let t=Math.sqrt(Math.max(0,(e.x-o.x)**2+(e.y-o.y)**2-o.offset**2)),a=Math.atan2(e.y-o.y,e.x-o.x)-Math.atan2(o.offset,t),u=Math.min(i.previous,i.progress),d=Math.max(i.previous,i.progress),f=Math.max(u,Math.min(d,(a-o.park)/o.arc)),p=e.r>=.00235&&e.seed<.47?.48+.74*e.seed:0;if(this.film.lips[r].collect(t,p?e.r*Math.cbrt(1-p):e.r,f),!p)return!0;let m=(a-(Math.atan2(o.offset+i.direction*(.003+e.r),t)-Math.atan2(o.offset,t))-o.park)/o.arc,h=(i.progress-m)/(i.progress-i.previous);l=n*Math.min(s,Math.max(0,h)),e.r*=Math.cbrt(p),c=t}let u=.13+e.seed;c+=l*u;let d=o.offset+i.direction*(.008+e.r);if(e.x=o.x+c*i.c-d*i.s,e.y=o.y+c*i.s+d*i.c,e.anchorX=e.x,e.anchorY=e.y,e.vx=e.vy=0,e.carried=c<o.outer?a:0,!e.carried){let t=.24*o.arc*(i.progress-i.previous)/n;e.vx=u*i.c-t*(e.y-o.y),e.vy=u*i.s+t*(e.x-o.x)}return!1}return e.carried=0,!1}coalesce(e,t){let n=bf[e.pane],r=e.x*yf+n[0],i=e.y*yf+n[1],a=(e.r+wf)*yf,o=Math.floor(r-a),s=Math.floor(r+a);for(let t=Math.floor(i-a);t<=i+a;t++)for(let n=o;n<=s;n++)for(let r=this.map[t*xf+n];r>=0;r=this.drops[r].next){let t=this.drops[r],n=e.x-t.x,i=e.y-t.y;if(n*n+i*i>=(e.r+t.r)**2)continue;let a=e.r**3,o=t.r**3+a,s=a/o;return t.x+=n*s,t.y+=i*s,t.vx+=(e.vx-t.vx)*s,t.vy+=(e.vy-t.vy)*s,t.r=Math.min(wf,Math.cbrt(o)),e.life>t.life&&(t.life=e.life,t.fade=e.fade),t.age=Math.max(t.age,e.age),t.carried||=e.carried,!0}let c=Math.floor(r)+Math.floor(i)*xf;return e.next=this.map[c],this.map[c]=t,!1}update(e,t,n,r,i=!0,a,o){if(e===0&&!this.cold)return;this.time+=e,this.cover+=(t-this.cover)*(this.cold?1:1-Math.exp(-e*(t>this.cover?3.5:1.16))),!t&&this.cover<.002&&(this.cover=0);let s=t>.085?t:0;if(this.setLoad(o),(s||this.dynamic||a?.[0]||a?.[1])&&this.surface.update(e,n,this.force,r),a&&this.splash(e,a),!s&&!this.dynamic){this.cold=!1;return}r&&this.shed(r);let c=this.count,l=Math.abs(n);this.sprinkle(e,s,l);for(let t=c;t<this.count;t++)this.drops[t].pane||(this.drops[t].age-=e);this.map.fill(-1);let u=Math.min(3.55,l*l/990),d=1-Math.exp(-e*Tf),f=n<0?-u:u,p=.00218-23e-5*u-11e-5*Math.min(1,Math.hypot(this.force.x,this.force.z)/9.81),m=0;for(let t=0;t<this.count;t++){let n=this.drops[t];n.life-=e,n.age+=e;let a=n.carried>0&&r?.[n.carried-1];if(a&&a.reversal){let e=a.blade.arc*(.06+.81*n.seed);n.vx=-e*(n.y-a.blade.y),n.vy=e*(n.x-a.blade.x),n.carried=0}this.move(n,e,f,p,d,i);let o=!n.pane&&r&&this.wipe(n,r,e);r||(n.carried=0),!(n.pane?n.y<-.062||n.y>.395||Math.abs(n.x)>.59:n.y<-.048||n.y>.696||Math.abs(n.x)>.735-.176*n.y)&&!o&&n.life>0&&!this.coalesce(n,t)?!n.carried&&!n.pane&&n.x>-.54&&n.x<-.125&&n.y>.12&&n.y<.35&&(m+=(n.r*Math.min(1,n.life*n.fade))**2):(this.drops[t]=this.drops[--this.count],this.drops[this.count]=n,t--)}this.obscured=m*Math.PI/.09545,this.streams.update(this.time,r),this.film.update(e,this.count||s||this.film.loaded?r:null,this.cover,l)}impacts(e){let t=0;for(let n=-this.incident.recent;n<this.incident.count;n++){let r=this.incident.get(n);e[t++]=r.x,e[t++]=r.y,e[t++]=r.r,e[t++]=r.seed,e[t++]=this.time-r.time,e[t++]=0,e[t++]=0,e[t++]=n<0?-1:0}for(let n=0;n<this.count&&t<e.length;n++){let r=this.drops[n];e[t++]=r.x,e[t++]=r.y,e[t++]=r.r*Math.min(1,r.life*r.fade),e[t++]=r.seed,e[t++]=r.carried?1:r.age,e[t++]=r.vx,e[t++]=r.vy,e[t++]=r.pane}return t/8}get dynamic(){return this.incident.count+this.incident.recent>0||this.count>0||this.film.remaining>0||this.streams.count>0||this.surface.remaining>0}get wet(){return this.dynamic||this.cover>0}},ep=`
  vec3 surfacePoint(vec2 p,float pane){
    if(pane>.5){
      float y=1.+p.y/1.12;
      return vec3((pane>1.5?1.:-1.)*(1.305-.53*y+.0067*p.x),y,p.x);
    }
    float t=.875*p.y+.265*p.x*p.x;
    return vec3(p.x,1.020+.614*t-.190*p.x*p.x-.11652*t*t,t-.900);
  }
`,tp=class{data=new mn(new Float32Array(73728),8);viewport=new nr;mesh;constructor(e){let t=new Ct;this.data.setUsage(P),t.setAttribute(`ends`,new hn(this.data,4,0)),t.setAttribute(`state`,new hn(this.data,4,4)),t.setAttribute(`position`,new B([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,2,3,0]);let n=new L({uniforms:{viewportSize:{value:this.viewport}},depthTest:!1,depthWrite:!1,transparent:!0,side:2,blending:5,blendSrc:201,blendDst:201,vertexShader:`
        attribute vec4 ends,state;
        uniform vec2 viewportSize;
        varying vec4 vLine;
        varying vec4 vLens;
        ${ep}
        vec4 projectPane(vec2 p){
          return projectionMatrix*viewMatrix*vec4(surfacePoint(p,state.w),1.);
        }
        void main(){
          vec4 a=projectPane(ends.xy),b=projectPane(ends.zw);
          if(min(a.w,b.w)<.03){gl_Position=vec4(0.,0.,2.,1.);return;}
          vec2 span=.5*viewportSize*(b.xy/b.w-a.xy/a.w);
          float extent=length(span);
          if(extent<.001){gl_Position=vec4(0.,0.,2.,1.);return;}
          vec2 along=span/extent,normal=vec2(-along.y,along.x);
          vec2 chord=normalize(ends.zw-ends.xy);
          vec2 offset=vec2(-chord.y,chord.x)*.001;
          vec4 c=projectPane(ends.xy+offset);
          float px=abs(dot(.5*viewportSize*(c.xy/c.w-a.xy/a.w),normal));
          float width=px*(.29+1.16*state.z);
          float blur=.61+.00034*viewportSize.y;
          float y=position.y*.5+.5;
          float x=position.x*(width+1.48*blur);
          vec4 clip=mix(a,b,y);
          // Complementary subpixel ramps hide cracks at adjoining endpoints.
          clip.xy+=2.*clip.w*(normal*x+along*(position.y*.5))/viewportSize;
          vLine=vec4(x,y*extent+position.y*.5,extent,width);
          vLens=vec4(normal,mix(state.x,state.y,y),blur);
          gl_Position=clip;
        }`,fragmentShader:`
        varying vec4 vLine;
        varying vec4 vLens;
        void main(){
          float strength=clamp(vLens.z,0.,1.);
          float width=vLine.w*(.28+.72*strength);
          float edge=min(vLine.y+.5,vLine.z-vLine.y+.5);
          float cover=clamp(min(vLine.z,edge),0.,1.);
          float blur=vLens.w;
          float crossSlope=clamp(vLine.x/(width+.32*blur),-1.,1.);
          float mask=1.-smoothstep(max(.0,width-blur),width+blur,abs(vLine.x));
          mask*=cover*strength*min(1.,width/blur);
          float sparkle=.037+.135*max(0.,vLens.y*crossSlope);
          gl_FragColor=vec4(-vLens.xy*(crossSlope*.0065),.26,sparkle)*mask;
        }`});n.forceSinglePass=!0,this.mesh=new z(t,n),this.mesh.frustumCulled=!1,e.add(this.mesh)}update(e,t,n,r,i){let a=i>0?e.count:0;return this.mesh.visible=a>0,a?(this.viewport.set(n,r),e.vertices(this.data.array,t),this.data.clearUpdateRanges(),this.data.addUpdateRange(0,a*8),this.data.needsUpdate=!0,this.mesh.geometry.instanceCount=a,!0):!1}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},np=class{target=new Et(1,1,{type:tn,depthBuffer:!1});geometry=new Ct;particles=new mn(new Float32Array(Cf),8);material;mesh;scene=new hr;threads=new tp(this.scene);uniforms={uStrikes:{value:this.target.texture},uStriking:{value:!1}};constructor(){let e=this.geometry;this.particles.setUsage(P),e.setAttribute(`landing`,new hn(this.particles,4,0)),e.setAttribute(`motion`,new hn(this.particles,4,4)),e.setAttribute(`position`,new B([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,2,3,0]),this.material=new L({uniforms:{uFlow:{value:new F},uSky:{value:new or},uDrift:{value:new nr}},depthTest:!1,depthWrite:!1,transparent:!0,side:2,blending:5,blendSrc:201,blendDst:201,vertexShader:`
        attribute vec4 landing;
        attribute vec4 motion;
        uniform vec3 uFlow;
        uniform mat3 uSky;
        uniform vec2 uDrift;
        varying vec4 vImpact;
        varying vec2 vUv;
        varying vec4 vBasis;
        varying vec2 vSlide;
        ${ep}
        vec4 projectLocal(vec3 p){
          return projectionMatrix*(viewMatrix*vec4(p,1.));
        }
        void main(){
          float t=.875*landing.y+.265*landing.x*landing.x;
          vec3 point=surfacePoint(landing.xy,motion.w);
          float size=clamp((landing.z-.0009)*287.,0.,1.);
          float seed=landing.w;
          float age=motion.x;
          vUv=position.xy;
          vImpact=vec4(age,size,seed,0.);
          vBasis=vec4(0.);
          vSlide=vec2(0.);
          if(age<0.||motion.w<-.5){
            // Wind and gravity are fixed to the city. Subtract the speed
            // of this patch of glass, including rotation about the car.
            vec3 fall=vec3(1.13+.84*seed,-5.2-3.7*size,-.74+.54*seed);
            vec3 velocity=uSky*fall+vec3(-uDrift.x,0.,uFlow.x);
            velocity.xz+=uDrift.y*vec2(point.z,-point.x);
            float dt=.0072+.0013*seed;
            if(age>=dt*.72){gl_Position=vec4(0.,0.,2.,1.);return;}
            vImpact.x=min(age,-.00001);
            vec3 first=point+velocity*(age-dt*.72);
            vec3 last=point+velocity*min(0.,age+dt*.28);
            vec4 a=projectLocal(first),b=projectLocal(last);
            if(a.w<.04||b.w<.04){gl_Position=vec4(0.,0.,2.,1.);return;}
            // Measure the shutter trace in square pixels. Only the
            // horizontal clip coordinate depends on the window aspect.
            vec2 align=vec2(uFlow.y,1.);
            vec2 motionUV=(b.xy/b.w-a.xy/a.w)*align;
            vec2 side=normalize(vec2(-motionUV.y,motionUV.x)+vec2(1e-7));
            float lengthPx=length(motionUV)*540.;
            float radius=max(1.15,uFlow.z*min(.0066,.0011+(.00084+size*.00284)/b.w));
            vec4 clip=mix(a,b,position.y*.5+.5);
            clip.xy+=side/align*position.x*radius*(2./uFlow.z)*clip.w;
            float fade=smoothstep(-${vd},-${vd}+.038,age)*(1.-smoothstep(1.6,4.2,b.w));
            fade*=clamp(.72-age/dt,0.,1.);
            vImpact.w=fade*(.135+.865*size)*min(1.26,57./(11.+lengthPx));
            gl_Position=clip;
            return;
          }
          // Tangents of the three panes. A bead stays attached to the same
          // patch even during a shoulder check or seat adjustment.
          vec3 tx=vec3(1.,-.38*point.x,0.);
          vec3 tv=vec3(0.,.614-.23304*t,1.);
          vec3 tangent=tx+tv*.53*point.x;
          vec3 up=tv*.875;
          if(motion.w>.5){
            float signX=motion.w>1.5?1.:-1.;
            tangent=vec3(signX*.0067,0.,1.);
            up=vec3(-signX*.53,1.,0.)/1.12;
          }
          vec4 centre=projectLocal(point);
          if(centre.w<.03){gl_Position=vec4(0.,0.,2.,1.);return;}
          vec4 h=projectLocal(point+tangent*.01);
          vec4 v=projectLocal(point+up*.01);
          vec2 origin=centre.xy/centre.w;
          vec2 align=vec2(uFlow.y,1.);
          vec2 dx=(h.xy/h.w-origin)*align,dy=(v.xy/v.w-origin)*align;
          vBasis=vec4(normalize(dx),normalize(dy));
          vSlide=motion.yz;
          // Carry a small out-of-focus footprint for the drop even when
          // the lens is subpixel. Keep the integrated intensity bounded.
          float pixel=max(.00008,.02/(max(.001,min(length(dx),length(dy)))*uFlow.z));
          float r=landing.z;
          float width=age<.087&&size>.17?4.1:2.29;
          float reach=width*r+1.26*pixel+.0027*length(vSlide);
          vec2 st=reach*position.xy;
          vUv=st/max(.00005,r);
          vImpact.w=clamp(pixel/max(.00005,r),.071,4.);
          gl_Position=projectLocal(point+tangent*st.x+up*st.y);
        }`,fragmentShader:`
        varying vec4 vImpact;
        varying vec2 vUv;
        varying vec4 vBasis;
        varying vec2 vSlide;
        void main(){
          float age=vImpact.x;
          if(age<0.){
            float line=exp(-3.55*vUv.x*vUv.x)*(.69+.31*vUv.y)*(1.-vUv.y*vUv.y);
            gl_FragColor=vec4(0.,0.,.061,.235)*line*vImpact.w;
            return;
          }
          float seed=vImpact.z;
          float pixel=vImpact.w;
          float size=vImpact.y;
          float phase=clamp(age/.086,0.,1.);
          float pulse=sin(phase*3.14159)*exp(-phase*3.9);
          float spread=.54+.62*smoothstep(0.,.14,phase)+pulse*1.37;
          vec2 flow=vSlide+vec2(.007*(seed-.5),-.001);
          vec2 along=normalize(flow);
          vec2 across=vec2(-along.y,along.x);
          // Gravity and air shear oppose the surface tension. A moving
          // cap stretches towards its tail, while pinned caps stay rounder.
          float speed=smoothstep(.011,.44,length(flow));
          float stretch=(.037+size*.22+.33*speed)*(.69+seed*.5);
          float u=dot(vUv,across)*(1.+stretch*.58);
          float v=dot(vUv,along)/(1.+stretch*.77);
          u*=1.-.19*clamp(v,-1.,1.)*smoothstep(.0,.32,stretch);
          vec2 pos=(across*(u+(seed-.5)*.24*v*v)+along*v)/spread;
          float angle=atan(pos.y,pos.x)+seed*31.;
          float shape=sin(angle*3.)+.66*sin(angle*5.)+.26*cos(angle*8.);
          float d=length(pos)*(1.+shape*(.049+.039*size+.18*pulse));
          float aa=min(1.66,.13+pixel*.85+.22*speed);
          float mask=(1.-smoothstep(1.-aa,1.+aa,d))/(1.+.32*pixel*pixel);
          vec2 slope=normalize(mat2(vBasis.xy,vBasis.zw)*pos+vec2(.0001));
          float edge=smoothstep(.44,1.03,d);
          float key=dot(slope,vec2(-.37,.929));
          float tip=1.-smoothstep(.04,.64,length(slope*d-vec2(-.26,.48)));
          float shade=.17+.35*edge;
          float sparkle=.016+edge*(.024+.166*max(0.,key)+.061*max(0.,-key))+.211*tip;
          vec2 deflection=-slope*min(1.,d)*(.005+size*.017);
          vec4 lens=vec4(deflection,shade,sparkle)*mask;
          if(phase<1.&&size>.17){
            // The first impact spreads a short, broken rim outside the
            // cap. Its separate satellites are persistent simulated beads.
            float crown=.72+2.07*(1.-exp(-phase*5.));
            vec2 p=vUv-vec2(seed-.5,.88)*.37*phase;
            float noise=sin(angle*5.)+.7*sin(angle*8.)+.5*cos(angle*13.);
            float width=.61-.31*phase+.21*pixel;
            float r=(length(p)*(1.+noise*.086)-crown)/width;
            float rim=(1.-smoothstep(.19,1.28,abs(r)))*(.61+.24*noise);
            float weight=smoothstep(.17,.8,size)*(1.-phase)*(1.-phase);
            vec2 bend=-slope*rim*clamp(r,-1.,1.)*.011;
            lens+=vec4(bend,.29*rim,.158*rim)*weight;
          }
          gl_FragColor=lens;
        }`}),this.material.forceSinglePass=!0,this.mesh=new z(e,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}flow(e,t,n){this.material.uniforms.uSky.value.setFromMatrix4(e),this.material.uniforms.uDrift.value.set(t,n)}render(e,t,n,r,i,a){let o=n.dynamic?n.impacts(this.particles.array):0,s=Math.min(a,[544,768,1080,1280,1620][i]),c=Math.round(s*t.aspect),l=this.threads.update(n.streams,n.time,c,s,i);if(this.uniforms.uStriking.value=o>0||l,!o&&!l)return;this.target.setSize(c,s),this.mesh.visible=o>0,this.geometry.instanceCount=o,this.particles.clearUpdateRanges(),o&&this.particles.addUpdateRange(0,o*8),this.particles.needsUpdate=o>0,this.material.uniforms.uFlow.value.set(r,t.aspect,s);let u=e.getRenderTarget();try{e.setRenderTarget(this.target),e.render(this.scene,t)}finally{e.setRenderTarget(u)}}dispose(){this.geometry.dispose(),this.material.dispose(),this.target.dispose(),this.threads.dispose()}};function rp(){let e=new Uint8Array(1048576),t=he(0xe4c19b2);function n(t,n,r,i){let a=4*((n&511)*512+(t&511))+r;e[a]=Math.max(e[a],Math.min(255,i*255))}for(let e=0;e<5420;e++){let e=t()*512,r=t()*512,i=.45+3.89*t()**6,a=(.19+.81*t()**1.8)/(1+.185*i),o=.75+.63*t();for(let t=Math.floor(r-i*o-1);t<r+i*o+1;t++)for(let s=Math.floor(e-i-1);s<e+i+1;s++){let c=Math.hypot((t-r)/o,s-e),l=Math.max(0,1-Math.abs(c-i)*.88),u=i<1.6?Math.max(0,1-c/(i+1)):.52*l+.43*Math.max(0,1-(c/i)**4);n(s,t,0,a*u)}}for(let e=0;e<370;e++){let r=t()*512,i=t()*512,a=11+t()**2*254,o=(.38+.62*t())**3;for(let s=0;s<a;s++){let c=r+.35*Math.sin(s*.06+e),l=Math.floor(c),u=o*Math.min(1,8*s/a,7*(1-s/a))*(.39+.61*t());n(l,i+s,1,u*(1-(c-l))),n(l+1,i+s,1,u*(c-l))}}let r=new Float32Array(262144);for(let e=0;e<21500;e++){let e=t()*512,n=t()*512,i=1.36+6*t()**3,a=1/(i*i),o=(.21+.79*t())*i;for(let t=Math.ceil(n-i);t<=n+i;t++){let s=1-(t-n)**2*a;for(let n=Math.ceil(e-i);n<=e+i;n++){let i=Math.max(0,s-(n-e)**2*a);r[(t&511)*512+(n&511)]+=o*i*i}}}for(let t=0;t<262144;t++){let n=t&511,i=Math.floor(t/512),a=r[i*512+(n+1&511)]-r[i*512+(n-1&511)],o=r[(i+1&511)*512+n]-r[(i-1&511)*512+n],s=76/Math.sqrt(1+.36*(a*a+o*o));e[t*4+2]=Math.round(128+s*a),e[t*4+3]=Math.round(128+s*o)}let i=new ln(e,512,512,nn);return i.name=`Laminated glass / dried beads and wiper marks`,i.wrapS=i.wrapT=gr,i.magFilter=xt,i.minFilter=_r,i.generateMipmaps=!0,i.needsUpdate=!0,i}var ip=class{blades;lighting=new _d;impact=new np;water=new Ef;pose=new or;eye=new F;rays=new or;glassView=new or;state=new I;sensing=!1;uniforms={...this.lighting.uniforms,...this.impact.uniforms,uGlassEye:{value:this.eye},uGlassRays:{value:this.rays},uGlassView:{value:this.glassView},uGlassState:{value:this.state},uGlaze:{value:rp()},uSurfaceFlow:{value:this.water.surface.flow},uSurfaceWater:{value:this.water.surface.texture},uWetSweep:{value:this.water.film.texture},uGlassDynamic:{value:!1},uBladeTravel:{value:0},uGlassTime:{value:0}};constructor(e){this.blades=new nf(e),this.uniforms.uBladeA={value:this.blades.sweeps[0].edge},this.uniforms.uBladeB={value:this.blades.sweeps[1].edge}}get wiper(){return this.blades.position}reset(){this.sensing=!1,this.blades.reset(),this.uniforms.uBladeTravel.value=0,this.impact.uniforms.uStriking.value=!1,this.water.reset(),this.state.x=0,this.uniforms.uGlassDynamic.value=!1,this.uniforms.uGlassTime.value=0}update(e,t,n,r,i,a,o,s){e=Math.max(0,Math.min(.2,e)),r=Math.min(pi,Math.max(0,r));let c=Math.max(-110,Math.min(110,a)),l=Math.max(1,Math.ceil(e*30)),u=!1,d=r>fi;this.sensing=i&&(this.sensing||d);for(let t=0;t<l;t++){let t=i&&(!this.sensing||d||this.water.cover>.43),a=this.blades.update(e/l,t,r,this.water.obscured);this.water.update(e/l,r,c,a?this.blades.sweeps:null,n>0,o,s),u||=a}u&&this.blades.pose(),this.uniforms.uBladeTravel.value=this.blades.rate*e,this.state.set(this.water.wet?this.water.cover+.001:0,c,n,1/t.aspect),this.uniforms.uGlassDynamic.value=this.water.dynamic,this.uniforms.uGlassTime.value=this.water.time,t.updateWorldMatrix(!0,!1);let f=t.projectionMatrix.elements;this.eye.setFromMatrixPosition(t.matrixWorld),this.pose.set(1/f[0],0,f[8]/f[0],0,1/f[5],f[9]/f[5],0,0,-1),this.rays.setFromMatrix4(t.matrixWorld).multiply(this.pose),this.glassView.copy(this.rays).invert()}illuminate(e,t,n,r){this.water.dynamic&&(this.state.z>0&&this.lighting.update(e,t),this.impact.flow(t,n,r))}expose(e,t,n){this.water.surface.upload(),this.impact.render(e,t,this.water,this.state.y,this.state.z,n)}dispose(){this.impact.dispose(),this.blades.dispose(),this.water.film.texture.dispose(),this.water.surface.texture.dispose(),this.uniforms.uGlaze.value.dispose()}},ap={blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201},op=24800,sp=Math.ceil(op*pi),cp=class{geo=new Ct;material;mesh;position=NaN;shelter=NaN;light=new V;rows=Array.from({length:6},()=>new F);colors=Array.from({length:3},()=>new F);uniforms={uDistribution:{value:new nr},uFlow:{value:new F},uRain:{value:new I},uPixelHeight:{value:0},uSource:{value:this.rows},uTone:{value:this.colors},uAlong:{value:new F},uCover:{value:new I}};constructor(e,t){let n=this.geo,r=he(379512),i=new Float32Array(sp*4);for(let e=0;e<i.length;e++)i[e]=r();n.setIndex([0,1,2,2,3,0]),n.setAttribute(`position`,new B([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setAttribute(`drop`,new U(i,4)),this.material=new L({uniforms:{...this.uniforms,...t.uniforms},transparent:!0,...ap,depthWrite:!1,side:2,vertexShader:dd+`
        attribute vec4 drop;
        uniform vec3 uFlow,uSource[6],uTone[3];
        uniform vec4 uRain,uCover;
        uniform vec3 uAlong;
        uniform float uPixelHeight;
        uniform vec2 uDistribution;
        varying vec3 vLight;
        centroid varying vec2 vUV;
        float exposed(vec2 interval,float s){
          return smoothstep(-.38,.38,max(interval.x-s,s-interval.y));
        }
        void main(){
          // Fade only the changing tail of the seeded population. A
          // shower gets denser without flickering or respawning the rest.
          float order=(float(gl_InstanceID)+.5)*uDistribution.x;
          float gate=order<1.?mix(.04,.96,order):order+.04;
          float live=smoothstep(-.04,.04,uRain.y-gate);
          float t=uRain.x, size=drop.w*drop.w*uDistribution.y;
          vec3 fall=vec3(1.13+.84*drop.x,-5.2-3.7*size,-.74+.54*drop.y);
          bool closeRange=gl_InstanceID%3==0;
          vec3 domain=closeRange?vec3(17.,8.,17.):vec3(45.,12.,45.);
          float edge=domain.x*.5;
          vec3 origin=vec3(edge,2.,edge);
          vec3 delta=mod(drop.xyz*domain+fall*t-cameraPosition+origin,domain)-origin;
          float d=length(delta);
          vec3 view=mat3(viewMatrix)*delta;
          float at=dot(delta.xz,uAlong.xy)+uAlong.z;
          float sky=exposed(uCover.xy,at)*exposed(uCover.zw,at);
          if(view.z>-.64||d>edge||d<1.12||sky<.001){gl_Position=vec4(0.,0.,2.,1.);return;}
          vec3 world=delta+cameraPosition;
          vec3 local=(uBeamView*vec4(world,1.)).xyz;
          if(local.y<.03){gl_Position=vec4(0.,0.,2.,1.);return;}
          vec3 shift=fall-uFlow;
          // Project motion over the exposure time. The direction also works
          // in a side window, in the mirrors and with the car at rest.
          float span=.007+.0043*drop.x;
          vec3 v=mat3(viewMatrix)*shift*span;
          vec2 offset=v.xy-v.z*view.xy/view.z;
          vec2 side=normalize(vec2(-offset.y,offset.x)+vec2(.0001));
          float pixel=abs(view.z)*uPixelHeight/projectionMatrix[1][1];
          float width=clamp(.00161+.00138*size,pixel*(.86+.25*size),pixel*1.69);
          vec3 p=view+position.y*v*.5;
          p.xy+=side*position.x*width;
          vec3 light=mix(vec3(.15,.18,.23),vec3(.026,.034,.049),uRain.z);
          if(uRain.w>.5)light+=vec3(.39,.48,.61)*beamLocal(local,step(1.5,uRain.w),false);
          for(int i=0;i<6;i++){
            vec3 q=uSource[i]-world;
            float radius=dot(q,q);
            light+=uTone[i/2]*16./(4.+radius)*smoothstep(-2.,2.,q.y)*(1.-smoothstep(612.,992.,radius));
          }
          float weight=sky*live*(1.-smoothstep(edge*.54,edge,d))*smoothstep(1.12,2.94,d);
          float exposure=clamp(.143/(.087+length(offset)),.21,1.12);
          vLight=min(vec3(.91),light*weight*exposure*(.58+2.71*size)/max(1.,pixel*108.));
          vUV=position.xy;
          gl_Position=projectionMatrix*vec4(p,1.);
        }`,fragmentShader:`
        centroid varying vec2 vUV;
        varying vec3 vLight;
        void main(){
          // A distant streak can cover just one MSAA sample. The pixel
          // centre may be outside it, beyond the zero of the light profile.
          float y=clamp(vUV.y,-1.,1.);
          float profile=exp(-3.4*vUV.x*vUV.x)*(1.-y*y)*(.9+.28*y);
          gl_FragColor=vec4(vLight*profile,1.);
        }`}),this.material.forceSinglePass=!0,this.mesh=new z(n,this.material),this.mesh.frustumCulled=!1,this.mesh.name=`Дождь`,this.mesh.renderOrder=7,e.add(this.mesh)}updateShelter(e){let t=Math.round(e/18)*18,n=this.uniforms;if(t!==this.shelter){this.shelter=t;let{yaw:e}=k(t,0);n.uAlong.value.set(Math.sin(e),-Math.cos(e),0);let r=n.uCover.value.set(80,80,80,80),i=!1,a=0;for(let e=-33;e<=34;e++){let n=e<34&&!!(j(t+e)||de(t+e));if(n!==i){if(r.setComponent(a++,e-.5),a===4)break;i=n}}}let r=e-t,i=n.uCover.value;return n.uAlong.value.z=r,(r-23<i.x||r+23>i.y)&&(r-23<i.z||r+23>i.w)}update(e,t,n,r,i,a,o,s,c,l=0){let d=this.uniforms;if(this.mesh.visible=t>.002&&r>0&&this.updateShelter(e),!this.mesh.visible)return;let f=r===1?8500:r===2?16400:op;this.geo.instanceCount=Math.min(sp,Math.ceil(f*(t<1?Math.min(1,t/.92):t))),d.uDistribution.value.set(1/f,hi(t)),d.uRain.value.set(d.uRain.value.x+c,t,n,o),d.uPixelHeight.value=2/i;let p=a.uniforms.uBeamView.value.elements;d.uFlow.value.set(p[0]*l-p[2]*s,p[4]*l-p[6]*s,p[8]*l-p[10]*s);let m=Math.round(e/36)*36;if(m!==this.position){this.position=m;for(let e=0;e<3;e++){let t=m+(e-1)*36,n=k(t,ot(t,-1)),r=k(t,ot(t,1));this.rows[e*2].set(n.x,n.y+9,n.z),this.rows[e*2+1].set(r.x,r.y+9,r.z),this.light.setHex(u(t,!1)),this.colors[e].set(this.light.r,this.light.g,this.light.b)}}}dispose(){this.mesh.removeFromParent(),this.geo.dispose(),this.material.dispose()}},lp=6,up=class{target=new Et(1,1,{type:tn,generateMipmaps:!0,minFilter:_r});previous=this.target.clone();projection=new H;preceding=new H;view={value:this.projection};oldView={value:this.preceding};texture={value:this.target.texture};oldTexture={value:this.previous.texture};blend=!1;lens=new wt;right=new F;up=new F;centre=new F;normal=new F;basis=new H;offset=new F;last=-1/0;sign=0;constructor(){this.lens.layers.set(lp)}draw(e,t,n,r,i,a){let{centre:o,normal:s,lens:c,right:l,up:u,offset:d,target:f}=this;if(r)s.set(r,.53,-.0067),o.set(r*.69444,1.152,0);else{let e=.32;s.set(0,1,.23304*e-.614),o.set(0,1.21648-.11652*e*e,-.5800000000000001)}s.normalize(),l.set(0,1,0).cross(s).normalize(),u.crossVectors(s,l),d.subVectors(o,n);let p=d.dot(s);if(p<.025)return;let m=r?.603:.843,h=r?.263:.455,g=l.dot(d),_=u.dot(d);c.position.copy(n).addScaledVector(s,2*p),c.quaternion.setFromRotationMatrix(this.basis.makeBasis(l,u,s)),c.projectionMatrix.makePerspective(g-m,g+m,_+h,_-h,p,3.8),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),c.updateMatrixWorld(),this.blend=r===this.sign&&a-this.last<.21&&f.width===i,this.preceding.copy(this.projection),this.projection.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),f.setSize(i,Math.round(i*h/m));let v=e.getRenderTarget();try{e.setRenderTarget(f),e.render(t,c),this.texture.value=f.texture,this.oldTexture.value=this.previous.texture,this.target=this.previous,this.previous=f,this.last=a,this.sign=r}finally{e.setRenderTarget(v)}}fraction(e,t){return this.blend?x((e-this.last)*t):1}dispose(){this.target.dispose(),this.previous.dispose()}},dp=class{front=new up;door=new up;weights=new nr;mix=new nr;uniforms={uFascia:this.front.texture,uWindow:this.door.texture,uFasciaView:this.front.view,uWindowView:this.door.view,uOldFascia:this.front.oldTexture,uOldWindow:this.door.oldTexture,uOldFasciaView:this.front.oldView,uOldWindowView:this.door.oldView,uReflection:{value:this.weights},uReflectionMix:{value:this.mix}};select(e){for(let t of e)t.traverse(e=>{e instanceof rn&&e.layers.enable(lp),e instanceof z&&(e.geometry.boundingSphere||e.geometry.computeBoundingSphere(),e.geometry.boundingSphere.radius>.061&&e.layers.enable(lp))})}reset(){this.front.last=this.door.last=-1/0}update(e,t,n,r,i,a){let{front:o,door:s,weights:c}=this;if(r<2||a){c.set(0,0);return}let l=-n.rotation.y,u=n.position,d=l>.344?1:-1,f=Math.atan(n.aspect*Math.tan(n.fov*Math.PI/360)),p=1-A(.62,.95,Math.abs(l)-f),m=A(.56,.94,f+d*l-(d>0?.55:0))*A(.006,.16,Math.abs(l-.344)),h=[0,0,320,416,512][r],g=i-o.last+1e-4,_=i-s.last+1e-4,v=r===4?30:r===3?20:15,y=m<.65?v*.5:v,b=m>.005&&(s.sign!==d||_>=1/y);p>.005&&g>=1/v&&(!b||g>=_)?o.draw(e,t,u,0,h,i):b&&s.draw(e,t,u,d,h,i),this.mix.set(o.fraction(i,v),s.fraction(i,y)),c.set(Number.isFinite(o.last)?p:0,s.sign===d&&Number.isFinite(s.last)?d*m:0)}dispose(){this.front.dispose(),this.door.dispose()}},[fp,pp]=Ed;function mp(e){return`vec2(${-Math.sin(e.park+e.arc)},${Math.cos(e.park+e.arc)})`}var hp=`
  uniform vec3 uGlassEye;
  uniform mat3 uGlassRays;
  uniform vec4 uGlassState;
  uniform sampler2D uGlaze;
  uniform bool uGlassDynamic,uStriking;
  uniform sampler2D uStrikes;
  uniform float uGlassTime;
  uniform vec4 uBladeA,uBladeB;
  uniform sampler2D uFascia,uWindow,uOldFascia,uOldWindow;
  uniform mat4 uFasciaView,uWindowView,uOldFasciaView,uOldWindowView;
  uniform vec2 uReflection,uReflectionMix;
  vec3 cabinReflection=vec3(0.);
  float glassTransmission=1.;
  // Amount of water suspended as a film, and local tangent to the wipe.
  vec3 residue=vec3(1.,.04,0.);
  float residualBlur=0.;
  float microBlur=0.;
  float wetLens=0.;
  vec2 aperture=vec2(0.);
  vec4 centreTap=vec4(0.);
  
  uniform vec3 uDropBulb[6],uDropTone[3];
  uniform mat3 uGlassView;
  vec3 dropLight=vec3(0.);
  vec3 dropRay=vec3(0.);
  vec3 catchLight(vec3 p,vec3 ray,vec3 n,vec4 field){
    // Trace backwards from the eye. A parallel laminate cancels out at
    // the flat boundary. The outer spherical cap bends the ray a second time.
    vec3 inside=refract(normalize(ray),-n,1./1.333);
    vec3 stepRay=uGlassRays[0]*(field.x*uGlassState.w)+uGlassRays[1]*field.y;
    vec3 tangent=ray*dot(stepRay,n)/max(.01,dot(ray,n))-stepRay;
    float bend=clamp(length(field.xy)*55.,0.,.952);
    vec3 cap=n*sqrt(1.-bend*bend)+tangent*(bend*inversesqrt(max(1.e-10,dot(tangent,tangent))));
    vec3 outRay=refract(inside,-cap,1.333);
    vec3 lens=uGlassView*outRay;
    vec2 sampleAt=.5+.5*lens.xy/max(.01,lens.z);
    vec2 margin=min(sampleAt,1.-sampleAt);
    float exposed=smoothstep(.0,.067,min(margin.x,margin.y))*smoothstep(.01,.24,lens.z);
    dropRay=vec3(sampleAt,exposed*smoothstep(.019,.37,field.z));
    float sheen=.004+.009*smoothstep(.06,.41,field.z);
    vec3 color=vec3(0.);
    for(int i=0;i<3;i++){
      if(uDropTone[i].g<=0.)continue;
      vec2 row=vec2(0.);
      for(int j=0;j<2;j++){
        vec3 delta=uDropBulb[i*2+j]-p;
        float d2=max(.01,dot(delta,delta));
        vec3 light=delta*inversesqrt(d2);
        // Vector Snell equation solved for the transmitting surface normal.
        vec3 h=normalize(1.333*inside-light);
        float diffuse=smoothstep(-.16,.52,dot(light,n));
        float transmission=smoothstep(.71,.81,dot(inside,light));
        float focus=exp2(-39.*max(0.,1.-dot(cap,h)));
        row+=vec2(diffuse,focus*transmission)*(84./(27.+d2));
      }
      color+=uDropTone[i]*(sheen*row.x+.877*row.y);
    }
    float visibility=smoothstep(.019,.22,field.z);
    return min(color,vec3(.69))*visibility;
  }

  vec4 wear=vec4(0.);

  vec2 glassProject(vec3 ray,vec3 grad,vec3 stepRay,float x,bool side){
    vec3 dp=stepRay-ray*dot(grad,stepRay);
    return side?vec2(dp.z,dp.y*1.12):vec2(dp.x,(dp.z-.53*x*dp.x)/.875);
  }

  vec2 glassUnit(vec2 v){
    return v*inversesqrt(max(.0000001,dot(v,v)));
  }

  // Pinned micro-beads. Each tiny patch has its own wetting rate. After
  // a wipe it must first collect enough water to form another lens.
  vec3 glassMist(vec2 at,float hit,float density,float rain,mat2 projection,float stroke,float film){
    if(density<.001)return vec3(0.);
    mat2 rotation=mat2(.91,.42,-.42,.91);
    vec2 st=rotation*at;
    vec2 grid=st*vec2(16.7,11.4);
    vec2 f=fract(grid);
    f=f*f*(3.-2.*f);
    vec2 k=floor(grid);
    vec4 n=fract(sin(dot(k,vec2(83.,41.))+vec4(0.,83.,41.,124.))*2911.84);
    float wax=mix(mix(n.x,n.y,f.x),mix(n.z,n.w,f.x),f.y);
    // The wax pattern belongs to the glass. The patch of newly
    // nucleated beads belongs to the most recent wipe at this point.
    vec2 cell=st*151.+fract(vec2(.5617,.3479)*stroke)*37.;
    vec3 hash=fract(floor(cell).xyx*vec3(.11369,.13787,.12987));
    hash+=dot(hash,hash.yzx+19.19);
    hash=fract((hash.xxy+hash.yzz)*hash.zyx);
    float r=.079+.256*hash.z*hash.z;
    float fill=smoothstep(.35,.91,fract(dot(hash,vec3(19.2,15.7,6.6)))+wax*.47-.22);
    float phase=fract(hash.y+uGlassTime*(.16+.42*hash.x));
    float cycle=smoothstep(.0,.08,phase)*(1.-smoothstep(.68,1.,phase));
    float growth=mix(1.,.32+.68*cycle,rain);
    float delay=.018+.53*hash.z*hash.z;
    growth*=smoothstep(delay,delay+.094,1.-film);
    if(growth<.01)return vec3(0.);
    r*=growth;
    vec2 d=(fract(cell)-(.31+.38*hash.xy))/r;
    d.y*=.82+.37*hash.x;
    d.x*=1.+.133*d.y*hash.y;
    float aa=clamp(.086*hit/r,.24,1.);
    float mask=(1.-smoothstep(1.-aa,1.+aa,length(d)))*density*growth*fill;
    vec2 slope=glassUnit(projection*(d*rotation));
    float pin=1.-smoothstep(.0,1.08,length(d-vec2(-.26,.34)));
    float shine=(.022+.194*pin+.049*max(0.,slope.y))*(.43+1.12*wax);
    glassTransmission*=1.-.26*mask;
    return vec3(-slope*vec2(uGlassState.w,1.)*.0038,shine)*mask;
  }

  uniform sampler2D uSurfaceWater;
  uniform vec3 uSurfaceFlow;
  vec2 sprayRay=vec2(0.);
  // A thin layer from the unresolved splash around each impact, advected
  // in glass coordinates. The two length scales bend the background
  // together. The smallest features also diffuse it over the pupil.
  vec3 surfaceRefraction(vec2 at,float hit,mat2 projection,vec2 screen){
    vec2 st=${mf};
    float depth=textureLod(uSurfaceWater,st,0.).x;
    if(depth<.006)return vec3(0.);
    vec2 d=1./vec2(textureSize(uSurfaceWater,0));
    vec2 slope=vec2(textureLod(uSurfaceWater,st+d.x*vec2(1.,0.),0.).x-
                    textureLod(uSurfaceWater,st-d.x*vec2(1.,0.),0.).x,
                    textureLod(uSurfaceWater,st+d.y*vec2(0.,1.),0.).x-
                    textureLod(uSurfaceWater,st-d.y*vec2(0.,1.),0.).x);
    float scale=inversesqrt(max(.002,.5*(dot(projection[0],projection[0])+dot(projection[1],projection[1]))));
    float lod=clamp(log2(1.13*hit/scale),.55,3.8);
    vec2 cap=textureLod(uGlaze,at*2.39+slope*.009,lod).ba-.502;
    // The streamlines spread towards the pillars. The coarse wet
    // pattern follows the integrated travel of the free water, while
    // small pinned droplets remain on the same patch of glass.
    float spread=uSurfaceFlow.z;
    vec2 shape=vec2(at.x*exp((.31-at.y)*spread),at.y);
    vec2 layerUV=(shape-uSurfaceFlow.xy)*vec2(.91,.55)+.011*slope;
    // Account for the distance this profile crosses in the shutter
    // while keeping the stationary capillary structure in focus.
    vec2 wave=textureLod(uGlaze,layerUV,.69+spread*.9).ba-.502;
    float layer=smoothstep(.019,.348,depth);
    float wet=layer*(.73+.27*smoothstep(.0,.45,length(wave)));
    vec2 gradient=slope*2.65+wave*1.01+cap*.43;
    vec2 bend=projection*gradient*scale;
    sprayRay=screen*bend;
    microBlur=.91*wet;
    residualBlur=max(residualBlur,microBlur);
    residue.z+=.25*wet;
    glassTransmission*=1.-.16*wet;
    return vec3(-sprayRay*wet*.0093,(.003+.049*dot(cap,cap))*wet);
  }

  uniform sampler2D uWetSweep;
  // R is the deposit left by water carried at THIS point on the edge.
  // B tracks the last local pass. A is the remaining drying time.
  float lipCoord(float r,vec3 limits){
    return (.5+351. * clamp((r-limits.x)/(limits.y-limits.x),0.,1.))/352.;
  }
  vec4 sampleSweep(vec2 p,vec3 limits,vec2 arc,float offset,out vec2 axis){
    float r=sqrt(max(.000001,dot(p,p)-limits.z*limits.z));
    float a=atan(p.y,p.x)-atan(limits.z,r);
    float v=(a-arc.x)/arc.y;
    axis=vec2(r*p.x+limits.z*p.y,r*p.y-limits.z*p.x)/max(.00001,dot(p,p));
    if(r<limits.x||r>limits.y||v<0.||v>1.)return vec4(0.);
    float y=(1.5+v*159.)/322.+offset;
    vec4 coating=textureLod(uWetSweep,vec2(lipCoord(r,limits),y),0.);
    coating.a*=smoothstep(limits.x,limits.x+.004,r)*(1.-smoothstep(limits.y-.003,limits.y,r));
    return coating;
  }

  // The actual stroke, including the offset of the rubber from the pivot.
  // In the small overlap the second pass replaces the first deposit.
  vec3 wipedFilm(vec2 left,vec2 right,mat2 projection,vec2 screen,out float film,out float stroke){
    vec2 l,r;
    vec4 a=sampleSweep(left,vec3(${fp.inner},${fp.outer},${fp.offset}),vec2(${fp.park},${fp.arc}),0.,l);
    vec4 b=sampleSweep(right,vec3(${pp.inner},${pp.outer},${pp.offset}),vec2(${pp.park},${pp.arc}),.5,r);
    bool second=b.a>a.a;
    vec4 track=second?b:a;
    film=track.a;
    stroke=floor(255.*track.b+.5);
    if(film<=0.)return vec3(0.);
    vec2 p=second?right:left;
    vec2 axis=second?r:l;
    vec2 normal=glassUnit(projection*p)*screen;
    vec2 tangent=glassUnit(projection*vec2(-axis.y,axis.x))*screen;
    float radius=length(p);
    // Fine circular striations from the rubber, with interrupted bands
    // where the moving lip left slightly more water at a local imperfection.
    vec2 arc=vec2(2.84*radius,.46*atan(axis.y,axis.x));
    float scratch=textureLod(uGlaze,arc,.57).g;
    float ridge=.39*sin(radius*884.)+.27*sin(radius*1518.)+.16*sin(radius*329.)+.18*sin(radius*2401.);
    float slope=(track.g-.502)*2.;
    float damp=smoothstep(.0,.32,max(uGlassState.x,track.r));
    float age=1.-film;
    float load=track.r;
    float thickness=(.119+load*.91)*exp2(-age*6.7);
    float haze=thickness*(.75+.29*ridge)+film*film*(.225*load+.22*scratch);
    float smear=thickness*(slope*.76+.36*ridge)+scratch*.103*film;
    haze*=damp;smear*=damp;
    residualBlur=min(1.,haze);
    residue.xy=tangent;
    residue.z+=haze*1.6;
    glassTransmission*=1.-.086*haze;
    return vec3(normal*smear*.0038,(.029+.014*ridge)*haze);
  }

  // A moving accumulation of water just beyond the rubber. The rim breaks
  // up towards the tip and crosses to the other side on the return stroke.
  vec3 bladeRidge(vec2 p,vec4 edge,vec3 limits,vec2 lift,mat2 projection,float offset){
    if(abs(edge.z)<.008)return vec3(0.);
    vec2 perp=vec2(-edge.y,edge.x);
    float r=dot(p,edge.xy);
    float v=(dot(p,perp)-limits.z)*sign(edge.z);
    if(v<.002||v>.067||r<limits.x||r>limits.y+.009)return vec3(0.);
    // At a shallow viewing angle the spoiler hides part of the contact line.
    // Project the curved blade height back onto the glass along the eye ray.
    float arch=sin(3.14159*clamp((r-limits.x)/(limits.y-limits.x),0.,1.));
    float occlusion=clamp(dot(lift,perp)*sign(edge.z),0.,3.)*(.009+.006*arch);
    float ripple=.5+.22*sin(r*167.-uGlassTime*28.)+.17*sin(312.*r-11.*uGlassTime)+.11*sin(782.*r);
    vec2 uv=vec2(lipCoord(r,limits),offset+.5/322.);
    float water=textureLod(uWetSweep,uv,0.).b;
    float load=min(1.,.12*edge.w+water*1.13);
    float w=(.003+.007*ripple*r+.004*water)*(.76+.41*load);
    float t=(v-.0075-occlusion-.003*ripple-.0039*load)/w;
    float cover=smoothstep(limits.x,limits.x+.064,r)*(1.-smoothstep(limits.y-.016,limits.y+.009,r));
    float mask=(1.-smoothstep(.41,1.18,abs(t)))*cover*abs(edge.z)*smoothstep(.052,.51,max(uGlassState.x,water));
    mask*=.21+.79*load;
    vec2 axis=glassUnit(projection*perp)*sign(edge.z);
    float crest=1.-smoothstep(.0,.56,abs(t-.27));
    glassTransmission*=1.-mask*(.19+.23*abs(t));
    residue.z+=mask*.92;
    residualBlur=max(residualBlur,mask*.73);
    return vec3(-axis*vec2(uGlassState.w,1.)*t*.024,.019+.145*crest+.083*ripple)*mask;
  }

  vec3 reflectedSample(sampler2D panel,mat4 view,vec3 point,float blur){
    vec4 projected=view*vec4(point,1.);
    vec2 st=projected.xy/max(.001,projected.w)*.5+.5;
    vec2 edge=min(st,1.-st);
    float attenuation=smoothstep(.002,.059,min(edge.x,edge.y));
    return min(textureLod(panel,st,blur).rgb,vec3(.62))*attenuation;
  }
  // Sample the cabin through the virtual eye in the glass. Reproject onto
  // the top of the dash to account for curvature away from the tangent.
  vec3 glassReturn(vec3 ray,vec3 p,vec3 n,bool side){
    float strength=side?max(0.,sign(ray.x)*uReflection.y):uReflection.x;
    if(strength<.001)return vec3(0.);
    vec3 surface=normalize(n),incident=normalize(ray);
    float facing=clamp(dot(surface,incident),0.,1.);
    vec3 bounced=reflect(incident,surface);
    float travel=side?.42:clamp((p.y-.995)/max(.001,-bounced.y),0.,.9);
    vec3 point=p+bounced*travel;
    vec3 color;
    // The projected point follows the current eye even while two successive
    // lighting samples blend. Never interpolate in screen space.
    if(side){
      color=reflectedSample(uWindow,uWindowView,point,.79);
      if(uReflectionMix.y<1.)
        color=mix(reflectedSample(uOldWindow,uOldWindowView,point,.79),color,uReflectionMix.y);
    }else{
      color=reflectedSample(uFascia,uFasciaView,point,.84);
      if(uReflectionMix.x<1.)
        color=mix(reflectedSample(uOldFascia,uOldFasciaView,point,.84),color,uReflectionMix.x);
    }
    float fresnel=(side?.082:.061)+.39*pow(1.-facing,5.);
    return color*strength*fresnel;
  }
  float frontGlass(vec3 ray,vec3 eye){
    // Intersect a ray with the same quadratic windshield used by the blades.
    float t0=eye.z+.900;
    float a=.190*ray.x*ray.x+.11652*ray.z*ray.z;
    float b=ray.y+.38*eye.x*ray.x+(.23304*t0-.614)*ray.z;
    float c=eye.y-1.020-.614*t0+.190*eye.x*eye.x+.11652*t0*t0;
    return -2.*c/max(.001,b+sqrt(max(0.,b*b-4.*a*c)));
  }
  vec3 wetGlass(vec2 uv){
    if(uGlassState.z<2.&&uGlassState.x<=0.&&uReflection.x+abs(uReflection.y)<.001)return vec3(0.);
    vec3 ray=uGlassRays*vec3(uv*2.-1.,1.);
    vec3 eye=uGlassEye;
    float hit=frontGlass(ray,eye);
    vec3 p=eye+ray*hit;
    vec2 at=vec2(p.x,(p.z+.900-.265*p.x*p.x)/.875);
    vec3 n=vec3(.38*p.x,1.,.23304*(p.z+.9)-.614);
    vec2 origin=vec2(${bf[0]});
    bool side=hit<=0.||at.y<-.042||at.y>.691||abs(at.x)>.71-.186*at.y;
    if(side){
      n=vec3(sign(ray.x),.53,-.0067);
      hit=(1.305-dot(eye,n))/max(.001,dot(ray,n));
      p=eye+ray*hit;
      if(p.z<-.538+max(0.,p.y-1.09)*1.9||p.z>.54||p.y<.965+.06*p.z||p.y>1.327)
        return vec3(0.);
      at=vec2(p.z,1.12*(p.y-1.));
      origin=ray.x<0.?vec2(${bf[1]}):vec2(${bf[2]});
    }

    cabinReflection=glassReturn(ray,p,n,side);
    vec2 left=at-vec2(${fp.x},${fp.y});
    vec2 right=at-vec2(${pp.x},${pp.y});
    float leftEdge=max(length(left)-${fp.outer},dot(left,${mp(fp)})-${fp.offset});
    float rightEdge=max(length(right)-${pp.outer},dot(right,${mp(pp)})-${pp.offset});
    float edge=smoothstep(.001,.036,min(leftEdge,rightEdge));
    float outer=max(smoothstep(.437,.598,at.y),smoothstep(.47,.67,abs(at.x)));
    float rain=smoothstep(.087,.84,uGlassState.x);
    float damp=smoothstep(.003,.060,uGlassState.x);
    vec2 screen=vec2(uGlassState.w,1.);
    vec3 grad=n/max(.001,dot(ray,n));
    // Ray differentials project the lens's local slope to the image even
    // when viewing the door glass at a grazing angle.
    vec2 dx=glassProject(ray,grad,uGlassRays[0]*screen.x,p.x,side);
    vec2 dy=glassProject(ray,grad,uGlassRays[1],p.x,side);
    mat2 projection=transpose(mat2(dx,dy));
    float pressure=min(3.55,uGlassState.y*uGlassState.y/990.);
    vec2 flow=side?vec2(.246*pressure,-.091):vec2(.217*at.x*pressure,.223*pressure-.074);
    vec2 blade=leftEdge<rightEdge?left:right;
    if(uGlassState.z>=2.){
      // Dust stays on the glass as the head moves. Finer marks from the
      // rubber lip are sampled in radius / arc coordinates for each sweep.
      vec2 tex=vec2(.314,.082)+at*2.39;
      float lod=clamp(log2(1.92*hit*max(length(dx),length(dy))),.56,4.2);
      float dirt=textureLod(uGlaze,tex,lod).r;
      // Dust settles unevenly. Break up the tile at scales larger than
      // an individual deposit, including across both side windows.
      dirt*=.76+.18*sin(22.*at.x+13.7*at.y)+.11*sin(41.*at.y-15.5*at.x);
      float scratch=0.;
      if(!side&&edge<1.){
        float r=length(blade);
        vec2 arc=vec2(2.84*r,.46*atan(blade.y,blade.x));
        scratch=textureLod(uGlaze,arc,lod).g*(1.-edge)*smoothstep(.007,.036,abs(leftEdge-rightEdge));
        wear.xy=glassUnit(projection*blade)*screen;
      }
      wear.z=dirt*(side?.89:.28+.69*edge)*mix(1.,.53,rain);
      wear.w=scratch*(.52+.48*damp);
      glassTransmission*=1.-.041*wear.z-.009*wear.w;
    }
    if(uGlassState.x<=0.)return vec3(0.);
    vec2 tangent=side?glassUnit(flow):glassUnit(vec2(-blade.y,blade.x));
    residue=vec3(tangent*screen,damp*(.13+.58*edge+.41*rain));
    float density=side?.42+.28*rain:edge*(.32+.61*outer);
    if(!uGlassDynamic)return glassMist(at+origin*.079,hit,density*damp,0.,projection,0.,0.);

    float film=0.,stroke=0.;
    vec3 wet=vec3(0.);
    if(!side&&uGlassState.z>0.){
      wet=wipedFilm(left,right,projection,screen,film,stroke);
      wet+=surfaceRefraction(at,hit,projection,screen);
      density+=.62*rain*(1.-edge);
    }
    if(uStriking){
      vec4 field=texture2D(uStrikes,uv);
      wet+=vec3(screen*field.xy,min(.54,field.w));
      wetLens=min(1.,field.z*2.35);
      if(field.z>.002&&uGlassState.z>=2.&&dot(field.xy,field.xy)>1.e-11){
        // A pupil focused on the road sees several neighbouring
        // normals through a single drop. The footprint is in metres.
        float radius=.00215/(2.*max(.19,hit)*length(uGlassRays[1]));
        aperture=screen*radius;
        centreTap=field;
      }else glassTransmission*=1.-min(.59,field.z);
      if(field.z>.019&&uGlassState.z>0.)dropLight=catchLight(p,ray,normalize(n),field);
    }
    wet+=glassMist(at+origin*.079,hit,density*damp,rain,projection,stroke,film);
    if(uGlassState.z>0.){
      if(!side){
        vec2 lift=glassProject(ray,grad,normalize(n),p.x,false);
        wet+=bladeRidge(left,uBladeA,vec3(${fp.inner},${fp.outer},${fp.offset}),lift,projection,0.);
        wet+=bladeRidge(right,uBladeB,vec3(${pp.inner},${pp.outer},${pp.offset}),lift,projection,.5);
      }
    }

    return wet;
  }
`;function gp(){let e=he(13871),t=new Uint8Array(48**3);for(let n=0;n<t.length;n++)t[n]=e()*256;let n=new xr(t,48,48,48);return n.format=Sn,n.wrapR=n.wrapS=n.wrapT=gr,n.magFilter=n.minFilter=xt,n.needsUpdate=!0,n}var _p=`
  uniform highp sampler3D uNoise;
  uniform float uTick,uDensity,uWet;
  float vapour(vec3 pos){
    vec3 stream=pos+uTick*vec3(-.69,.019,.27);
    float a=texture(uNoise,stream*vec3(.0021,.0059,.0026)).r;
    float b=texture(uNoise,stream*vec3(.0062,.017,.0078)+vec3(.2,.3,.1)).r;
    return .57+.86*(.73*a+.27*b);
  }
`,vp=_p+dd+`
  uniform sampler2D uDepth;
  uniform mat4 projectionMatrix;
  uniform mat3 uEye;
  uniform vec3 uSeat;
  uniform float uHigh,uShelter;
  varying vec2 uv0;
  varying vec3 vDir;
  void main(){
    vec3 ray=normalize(vDir);
    vec3 dir=uEye*ray;
    if(dir.z>-.54||dir.y>.51)discard;
    float z=texture2D(uDepth,uv0).r;
    float end=projectionMatrix[3][2]/(2.*z-1.+projectionMatrix[2][2])/max(.001,-ray.z);
    float limit=min(end,mix(55.,92.,uHigh));
    if(limit<2.)discard;
    vec3 world=transpose(mat3(viewMatrix))*ray;
    float scatter=0.;
    float previous=2.;
    // Quadratically spaced intervals spend most samples in front of the bonnet.
    for(int i=1;i<=8;i++){
      float stepSize=float(i)*.125;
      float farEnd=mix(2.,limit,stepSize*stepSize);
      float depth=(previous+farEnd)*.5;
      vec3 p=uSeat+dir*depth;
      float front=-p.z-1.97;
      if(front>.14){
        float incident=beamLocal(p,uHigh,false)*1.59*step(.0,p.y);
        float occlusion=1.-exp(-.43*front);
        float fog=vapour(cameraPosition+world*depth);
        scatter+=incident*occlusion*fog*(farEnd-previous)/(1.+.0082*front*front);
      }
      previous=farEnd;
    }
    vec3 l=vec3(.71,.83,1.)*scatter*.00162*(1.-.227*uHigh)*(.24+.76*uWet)*uDensity;
    gl_FragColor=vec4(l*(1.-.76*uShelter),1.);
  }`,yp=3;function bp(){return Array.from({length:yp},()=>new I)}var xp=class{inverse=new H;local=new H;point=new F;cars=[];next=new V;phase=0;uniforms={uEmitting:{value:0},uBulbs:{value:bp()},uBearing:{value:bp()},uCloud:{value:new F},uVapour:{value:gp()},uOverhead:{value:new V}};update(e,t,n,r,i,a,o){let s=this.uniforms;if(this.inverse.copy(e).invert(),this.cars.length=0,t)for(let e of t.poses.values())e.id%2||e.distance>66||(this.point.setFromMatrixPosition(e.model).applyMatrix4(this.inverse),this.point.z>e.length*.45+1&&Math.abs(this.point.x)<3.5+.52*this.point.z&&this.cars.push(e));this.cars.sort((e,t)=>e.distance-t.distance);let c=Math.min(64,this.cars[yp]?.distance??64);s.uEmitting.value=Math.min(yp,this.cars.length);for(let e=0;e<s.uEmitting.value;e++){let t=this.cars[e],n=t.anchors.head;this.local.multiplyMatrices(this.inverse,t.model);let r=this.point.set(0,n[1],n[2]).applyMatrix4(this.local);s.uBulbs.value[e].set(r.x,r.y,r.z,n[0]),r.setFromMatrixColumn(this.local,2).negate().normalize(),s.uBearing.value[e].set(r.x,r.y,r.z,1-R.smoothstep(t.distance,Math.min(27,c*.82),c))}let l=R.smoothstep(r,3,58);this.phase=rt(this.phase+o*(.036+.0021*Math.max(0,r)),1),s.uCloud.value.set(l*i*(.235+.553*a),this.phase,l);let d=n-7,f=!!j(d),p=f?12:36,m=Math.floor(d/p)*p;s.uOverhead.value.setHex(u(m,f)).lerp(this.next.setHex(u(m+p,f)),R.smoothstep((d-m)/p,.16,.84))}reset(){this.phase=0}dispose(){this.uniforms.uVapour.value.dispose()}},Sp=`
  uniform highp sampler3D uVapour;
  uniform vec3 uCloud,uOverhead;
  uniform int uEmitting;
  uniform vec4 uBulbs[${yp}],uBearing[${yp}];

  // Integrate the water lifted by the two rear tyres. The depth of the
  // reflected scene cuts the segment off at bodywork, asphalt and traffic.
  vec3 airBehind(vec3 base,vec3 ray,float distance){
    if(uCloud.x<.002||ray.z<.1||distance<2.1)return base;
    float start=(1.68-origin.z)/ray.z;
    float stepSize=min(19.,distance-start)/7.;
    if(stepSize<=.0)return base;
    float transmit=1.;
    vec3 incoming=vec3(0.);
    for(int k=0;k<7;k++){
      vec3 p=origin+ray*(start+(float(k)+.5)*stepSize);
      float z=p.z-1.6;
      float width=.174+.103*z;
      float height=.148+z*(.056+.031*uCloud.z);
      vec2 edge=vec2((abs(p.x)-${N.rearTrack*.5})/width,(p.y-.14-.026*z)/height);
      float radius=dot(edge,edge);
      if(radius>4.5)continue;
      float cloud=texture(uVapour,p*vec3(.027,.043,.013)-vec3(0.,0.,uCloud.y)).r;
      float medium=uCloud.x*exp(-radius-z*.094)*(.38+1.29*cloud);
      float incident=0.;
      for(int i=0;i<${yp};i++){
        if(i>=uEmitting)break;
        vec4 lamps=uBulbs[i],aim=uBearing[i];
        vec3 rel=p-lamps.xyz;
        float range=dot(aim.xyz,rel);
        if(range<=.0)continue;
        vec2 lateral=rel.xy-range*aim.xy;
        lateral.x=abs(lateral.x)-lamps.w;
        lateral.y+=.015*range;
        vec2 cone=lateral/(vec2(.31,.204)+vec2(.224,.083)*range);
        incident+=aim.w*exp(-dot(cone,cone))/(1.+.0145*range*range);
      }
      vec3 source=vec3(.049,.061,.082)+uOverhead*.114;
      source+=vec3(.364,.009,.002)*exp(-z*.56-1.6*edge.x*edge.x);
      source+=vec3(.58,.8,1.)*incident*.97;
      float extinction=1.-exp(-medium*.135*stepSize);
      incoming+=source*transmit*extinction;
      transmit*=1.-extinction;
    }
    return base*transmit+incoming;
  }
`,Cp=29,wp=[-220,0,240,460,660,820,980,1140,1320,1480,1610,1760,1880],Tp=[[625,915,915,911,906,901,911,934,942,945,941,936,905,874],[710,922,921,917,911,905,909,927,939,943,940,928,895,868],[760,917,920,918,911,905,906,919,933,940,936,914,886,862],[800,902,906,906,903,899,902,909,921,931,922,903,877,856],[837,885,890,893,889,886,888,896,906,914,906,890,867,847],[862,872,877,882,877,876,878,886,895,901,894,880,859,839],[900,848,855,858,858,857,862,870,879,883,876,864,845,813],[930,828,835,839,840,839,843,854,866,871,864,851,831,796],[957,809,817,821,822,820,821,828,840,848,843,831,811,790],[980,777,801,805,806,803,802,805,812,819,815,803,781,762],[1e3,769,772,788,792,789,785,785,787,790,786,773,752,733],[1020,762,765,763,760,775,771,766,763,761,755,745,722,701],[1045,752,755,754,752,743,739,745,742,733,721,708,685,655],[1100,728,731,731,728,721,712,701,688,697,680,657,506,320],[1190,678,684,685,683,677,669,659,662,638,509,200,0,0],[1290,626,620,622,621,624,622,601,482,220,0,0,0,0]];function Ep(){let e=[],t=[];for(let n of[-1,1]){for(let r=0;r<Tp.length;r++){let i=Tp[r];for(let a=0;a<wp.length;a++){let o=e.length/3,s=o-wp.length;e.push(i[a+1]*n/1e3,i[0]/1e3,wp[a]/1e3),r&&a&&t.push(s-1,s,o-1,o-1,s,o)}}for(let r=0;r<=12;r++){let i=r/12,a=.87+.041*Math.min(1,Math.sin(i*Math.PI)*1.94),o=.833+.009*i,s=.164+i*.183,c=.009+.004*Math.sin(i*Math.PI);for(let i=0;i<=12;i++){let l=e.length/3,u=l-12-1,d=i*Math.PI*2/12;e.push(n*a+c*Math.cos(d),o+c*Math.sin(d),s),r&&i&&t.push(u-1,u,l-1,l-1,u,l)}}}let n=new bn;return n.setAttribute(`position`,new B(e,3)),n.setIndex(t),n.computeVertexNormals(),n}var em=`
  uniform vec3 eye;
  uniform vec3 lamps[2],colors[2];
  uniform vec4 lights[2];
  uniform float day,wet;
  varying vec3 p,n;
  void main(){
    vec3 N=normalize(n);
    if(p.x*N.x<.0)N=-N;
    vec3 V=normalize(eye-p);
    float nov=clamp(dot(N,V),0.,1.);
    vec3 R=reflect(-V,N);
    float fresnel=.04+.96*pow(1.-nov,5.);
    float belt=p.y-.989-.032*smoothstep(.6,1.3,p.z);
    float chrome=1.-smoothstep(.001,.006,abs(belt));
    float liner=1.-smoothstep(.001,.004,abs(belt+.011));
    float crease=1.-smoothstep(0.,.012,abs(p.y-.881-.026*p.z));
    float glass=smoothstep(.008,.025,belt)*(1.-smoothstep(.87,1.19,p.z+2.*belt));
    float grip=smoothstep(.902,.916,abs(p.x))*(1.-smoothstep(.008,.028,abs(p.y-.837)));
    vec3 paint=vec3(.009,.015,.022)*(.26+.44*day+.31*crease+.57*grip);
    vec3 sky=vec3(.025,.051,.092)*(.57+2.6*day)*smoothstep(-.4,.74,R.y);
    float horizon=exp(-19.*abs(R.y-.15));
    vec3 color=paint*(1.-.78*glass)+(sky+vec3(.058,.071,.091)*chrome)*fresnel;
    color+=fresnel*vec3(.025,.038,.057)*horizon;
    color*=1.-liner*.81;
    for(int i=0;i<2;++i){
      vec3 delta=lamps[i]-p;
      vec3 L=normalize(delta);
      float spec=max(dot(R,L),.0);
      float edge=pow(spec,14.);
      float stripe=pow(spec,mix(74.,151.,wet));
      float att=124./(59.+dot(delta,delta));
      color+=colors[i]*att*(max(0.,dot(N,L))*paint*.67+
        (.036+fresnel)*(edge*.26+stripe*1.65)+chrome*.072+crease*.022);
      vec3 car=lights[i].xyz-p;
      float dotL=max(0.,dot(R,normalize(car)));
      float gleam=pow(dotL,485.)+.16*pow(dotL,70.);
      float intensity=lights[i].w*min(1.7,210./(21.+dot(car,car)));
      color+=vec3(.78,.89,1.)*intensity*(.052+fresnel)*(.053*gleam+.004*grip);
    }
    // Narrow panel gap behind the door runs into the shadowline.
    float gap=abs(p.z-.525+.51*max(.0,.91-p.y));
    color*=1.-.8*(1.-smoothstep(.001,.008,gap))*step(belt,.004);
    float cup=length(vec2((p.z-.25)*11.,(p.y-.837)*33.));
    color*=1.-.69*(1.-smoothstep(.64,1.08,cup))*(1.-grip);
    gl_FragColor=vec4(color,1.);
  }`,tm=`
  uniform float daylight;
  float rounded(vec2 xy,vec2 span,float r){
    vec2 d=abs(xy)-span+r;
    return min(max(d.x,d.y),0.)+length(max(d,0.))-r;
  }
  vec4 rearScreen(vec2 p){
    float x=abs(p.x);
    float sill=1.046+.047*x*x;
    float frame=rounded(vec2(x,p.y-sill-.152),vec2(.686-.274*(p.y-1.10),.152-.072*x*x),.077);
    float rest=rounded(vec2(x-.448,p.y-1.021),vec2(.102,.102),.047);
    float edge=max(frame,-rest);
    float aa=max(.0001,.6*fwidth(edge));
    float coverage=smoothstep(-aa,aa,edge);
    vec3 ink=vec3(.003,.004,.006);
    float seam=1.-smoothstep(.002,.007,abs(rest+.018));
    float rim=exp(-92.*abs(rest));
    float trim=exp(-97.*abs(frame));
    float shoulder=smoothstep(1.025,1.14,p.y)*(1.-smoothstep(-.016,.01,rest));
    vec3 color=ink*(.65+daylight+1.12*seam+3.4*rim+3.1*trim+1.2*shoulder);
    return vec4(color,coverage);
  }`;function nm(){let e=new L({side:2,uniforms:{eye:{value:new F},day:{value:0},wet:{value:0},lamps:{value:[new F,new F]},lights:{value:[new I,new I]},colors:{value:[new V,new V]}},vertexShader:`
      varying vec3 p,n;
      void main(){
        p=position;
        n=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:em}),t=new z(Ep(),e);return t.layers.set(Cp),t.matrixAutoUpdate=!1,t.frustumCulled=!1,t}var rm=class{side=nm();inverse=new H;point=new F;constructor(e){e.add(this.side)}prepare(e,t,n,r,i,a,o){if(!t.side)return;let s=this.side;e.layers.enable(Cp),s.matrix.copy(n),s.updateMatrixWorld(!0);let c=s.material.uniforms,l=!!j(r);c.day.value=(1-i)*(1-j(r,18)),this.inverse.copy(n).invert(),c.wet.value=a,c.eye.value.copy(t.origin);let d=c.lights.value;for(let e of d)e.set(0,0,0,0);for(let e of o){if(e.s>r-2||e.s<r-57)continue;let n=k(e.s,e.x),i=n.yaw+e.yaw,a=e.length*.475,o=e.height*.425;for(let r of[-.34,.34]){let s=e.width*r,c=this.point.set(n.x+s*Math.cos(i)+a*Math.sin(i),n.y+o+n.grade*a,n.z+s*Math.sin(i)-a*Math.cos(i)).applyMatrix4(this.inverse),l=R.smoothstep(t.side*c.x,.71,2.4)*(1-R.smoothstep(c.z,29,55))*(1-R.smoothstep(Math.abs(c.x),4,10));if(!l)continue;let u=d[0].w&&d[0].z<c.z?1:0;if(u===0)d[1].copy(d[0]);else if(d[1].w&&d[1].z<c.z)continue;d[u].set(c.x,c.y,c.z,l)}}let f=l?12:36,p=Math.floor(r/f)*f;for(let e=0;e<2;e++){let n=p+e*f,i=k(n,ot(n,t.side,l)),a=(1-R.smoothstep(Math.abs(n-r)/f,.49,1))*(1-de(n,3));c.lamps.value[e].set(i.x,i.y+(l?5.4:9.02),i.z).applyMatrix4(this.inverse),c.colors.value[e].setHex(u(n,l)).multiplyScalar(a)}}dispose(){this.side.removeFromParent(),this.side.geometry.dispose(),this.side.material.dispose()}},im={near:.11,far:470},am=4;function om(){return Array.from({length:am},()=>new I)}var sm=`
  uniform mat3 bodyFrame;
  uniform vec3 shift;
  uniform float lift,wetRoad,roof;
  uniform vec4 across;
  uniform sampler2D distanceMap;
  uniform int count;
  uniform vec4 footprint[${am}],source[${am}],delta[${am}];
  float invZ(vec2 uv){
    return mix(${(1/im.near).toFixed(9)},${(1/im.far).toFixed(9)},texture2D(distanceMap,uv).r);
  }
  // For a present ray (slope,-1), translating its origin by diff in the
  // capture frame adds this vector divided by the recorded positive depth.
  vec2 slopeDelta(vec3 diff,vec2 slope){
    return focal*(diff.xy+slope*diff.z);
  }
  vec2 reproject(vec3 outgoing,vec3 dir,vec2 st){
    if(lift==0.)return st;
    // The car is rigidly attached to the mirrors. Reprojection of the
    // outside world must not slide the fender over the glass.
    #if OUTSIDE
    vec3 rigid=bodyFrame*outgoing;
    vec2 fixedUV=.5+focal*rigid.xy/-rigid.z;
    if(invZ(fixedUV)>.365)return fixedUV;
    #endif
    vec2 slope=dir.xy/-dir.z;
    // Each neighbour has its own change in position relative to the lens.
    // Check recorded depth before moving pixels so a car cannot drag its
    // background with it. The closest projected vehicle wins at overlaps.
    float streak=0.;
    vec2 shine=st;
    for(int i=0;i<${am};++i){
      if(i>=count)break;
      vec2 uv=st-footprint[i].xy;
      vec2 q=abs(uv)*footprint[i].zw;
      float spec=(1.-smoothstep(.90,1.38,q.x))*smoothstep(.00,.38,-uv.y*footprint[i].w);
      if(spec>streak){
        shine=source[i].xy+uv*source[i].z;
        streak=spec;
      }
      if(max(q.x,q.y)<1.32){
        vec2 car=source[i].xy+uv*source[i].z;
        float z=1./invZ(car);
        if(z>source[i].w-1.42&&z<source[i].w+delta[i].w){
          vec2 pos=st+slopeDelta(delta[i].xyz,slope)/z;
          return clamp(mix(car,pos,.8),.01,.99);
        }
      }
    }
    // Keep motion within the padded capture. Prefer measured depth for
    // continuous surfaces, falling back to the local plane across silhouettes.
    vec2 flow=slopeDelta(shift,slope);
    float gain=.163/max(.01,length(shift));
    float close=max(0.,-outgoing.y)/(-dir.z*lift);
    float field=sqrt(.000296+close*close);
    float probe=invZ(st+flow*min(field,gain));
    float original=invZ(st);
    float agreement=1.-smoothstep(.15,.43,abs(probe-original)/max(.001,max(probe,original)));
    float distanceFactor=mix(field,mix(original,probe,.52),agreement);
    // A one-pixel wire has no neighbouring depth to fill its silhouette.
    // Use a continuous upper field at the level of lamps and tunnel ceiling.
    float slopeY=outgoing.y/-dir.z;
    float overhead=max(.011,slopeY*.123);
    distanceFactor=mix(distanceFactor,overhead,(1.-roof)*smoothstep(-.043,.021,slopeY));
    vec2 warped=st+flow*min(distanceFactor,gain);
    #if OUTSIDE
    if(invZ(warped)>.365)return fixedUV;
    #endif
    if(streak>.005&&wetRoad>.0){
      // Wet specular streaks follow their source across the road. Keep
      // paint stripes attached to the asphalt as the vehicle passes.
      vec2 reflected=vec2(shine.x,mix(st.y,shine.y,.62));
      float roadX=across.w+dot(outgoing,across.xyz)*lift/max(.012,-outgoing.y);
      float line=abs(mod(roadX+1.875,3.75)-1.875);
      warped=mix(warped,reflected,streak*wetRoad*smoothstep(.15,.55,line));
    }
    return clamp(warped,.01,.99);
  }`,cm=class{headlights=0;uniforms={bodyFrame:{value:new or},shift:{value:new F},lift:{value:0},count:{value:0},wetRoad:{value:0},footprint:{value:om()},source:{value:om()},delta:{value:om()},roof:{value:0},across:{value:new I}};carIds=new Int32Array(am);old=om();position=new F;tracked=0;front(e,t){let n=k(e.s,e.x),r=n.yaw+e.yaw,i=.43*e.length;return this.position.set(n.x+Math.sin(r)*i,n.y+e.height*.48+n.grade*i,n.z-Math.cos(r)*i).applyMatrix4(t.matrixWorldInverse)}capture(e,t,n,r,i){this.uniforms.lift.value=0,this.uniforms.bodyFrame.value.setFromMatrix4(r),this.tracked=0,this.headlights=0;for(let r of t){if(r.s>e-2||r.s<e-72)continue;let t=this.front(r,n),a=-t.z;if(a<1.6||Math.abs(t.x)>i.tangent.x*a+r.width)continue;let o=(Math.abs(t.x)-r.width*.34)/(i.tangent.x*a),s=Math.abs(t.y)/(i.tangent.y*a),c=(1-R.smoothstep(o,.5,.92))*(1-R.smoothstep(s,.65,.95));this.headlights+=(1-this.headlights)*c*168/(168+a*a);let l=this.tracked;for(;l&&this.old[l-1].z>a;)l<am&&(this.old[l].copy(this.old[l-1]),this.carIds[l]=this.carIds[l-1]),l--;l>=am||(this.old[l].set(t.x/a,t.y/a,a,r.s),this.carIds[l]=r.id,this.tracked<am&&this.tracked++)}}closePass(e,t){for(let n=0;n<this.tracked&&this.old[n].z<11;n++){let r=this.old[n],i=t.find(e=>e.id===this.carIds[n]);if(!i||Math.abs(i.s-r.w-e)>Math.max(.68,.12*r.z))return!0}return!1}warp(e,t,n,r,i,a,o){let s=this.uniforms,c=s.shift.value.copy(r.origin).applyMatrix4(n);s.lift.value=r.origin.y;let l=k(a),u=Math.cos(l.yaw),d=Math.sin(l.yaw),f=this.position.copy(r.origin).applyMatrix4(o),p=o.elements;s.across.value.set(u*p[0]+d*p[2],u*p[4]+d*p[6],u*p[8]+d*p[10],u*(f.x-l.x)+d*(f.z-l.z)),s.roof.value=Math.max(j(a,10),j(a-26,10),de(a-18,14));let m=0;for(let n=0;n<this.tracked;n++){let r=this.old[n],a=e.find(e=>e.id===this.carIds[n]);if(!a||Math.abs(a.s-r.w)>12)continue;let o=this.front(a,t).sub(c),l=-o.z;if(l<1.4)continue;let u=a.width*.56,d=a.height*.61;s.footprint.value[m].set(.5+i.x*o.x/l,.5+i.y*o.y/l,l/(i.x*u),l/(i.y*d)),s.source.value[m].set(.5+i.x*r.x,.5+i.y*r.y,l/r.z,r.z),s.delta.value[m].set(r.x*r.z-o.x,r.y*r.z-o.y,l-r.z,a.length),m++}s.count.value=m}},lm=new F(-.375,1.157,.19),um=new F(0,1,0);function dm(e,t){let n=new ar;e?(n.moveTo(-84.9,24),n.bezierCurveTo(-85.8,38,-81,40.7,-67,44.4),n.bezierCurveTo(-33,53.8,52,61.8,75.5,55.5),n.quadraticCurveTo(85.6,53.4,84.9,39),n.bezierCurveTo(83.8,16,79.9,-28,73.6,-40.7),n.quadraticCurveTo(65,-58.6,41,-57.5),n.bezierCurveTo(10,-56.3,-34.5,-51.4,-50,-46.6),n.bezierCurveTo(-66,-41.7,-76.7,-20.6,-84.9,24)):(n.moveTo(-123.6,-19.9),n.quadraticCurveTo(-121.4,1,-114.5,16.8),n.quadraticCurveTo(-111.2,22.8,-101,24.7),n.bezierCurveTo(-31,33.3,31,33.3,101,24.7),n.quadraticCurveTo(111.2,22.8,114.5,16.8),n.quadraticCurveTo(121.4,1,123.6,-19.9),n.quadraticCurveTo(124,-25.8,116.4,-26.2),n.bezierCurveTo(41,-32.9,-41,-32.9,-116.4,-26.2),n.quadraticCurveTo(-124,-25.8,-123.6,-19.9));let r=new yr(n,9);e?r.scale(-e*984e-6,98e-5,.001):r.scale(965e-6,94e-5,.001);let i=r.getAttribute(`position`),a=new mr(new Float32Array(i.count*2),2);for(let e=0;e<i.count;e++)a.setXY(e,i.getX(e),i.getY(e));return r.setAttribute(`film`,a),r.rotateX(e?-.0398:.0182),r.rotateY(-e*.3316),r.translate(t.x,t.y,t.z),r.computeBoundingBox(),r}var fm=class{side;center;glass;normal=new F;sight=new F;eye=new F;origin=new F;tangent=new nr;power;spread=1;axis;mount;work=new F;right=new F;vertical=new F;offset=new F;ray=new F;constructor(e){this.side=e,this.center=e?new F(e*.9443,1.0343,-.4745):new F(0,1.222,-.3549),this.glass=dm(e,this.center),this.axis=new F(e*.226,e?-.064:-.013,1).normalize(),this.mount=lm.clone().sub(this.center).normalize().add(this.axis).normalize(),this.power=e===0?.483:e<0?1.34:2.075,this.view(lm),this.fit()}view(e){this.eye.copy(e).sub(this.center);let t=this.eye.length();this.work.copy(this.eye).divideScalar(t),this.sight.copy(this.work).negate().reflect(this.mount).lerp(this.axis,this.side?.615:.875).normalize(),this.normal.addVectors(this.sight,this.work).normalize(),this.spread=1+2*t*this.power;let n=t/this.spread;this.origin.copy(this.center).addScaledVector(this.sight,-n)}reflected(e,t){return t.subVectors(e,this.eye).reflect(this.normal),t.multiplyScalar(this.spread/t.dot(this.sight)).addScaledVector(this.sight,1-this.spread).normalize()}fit(){let{right:e,vertical:t,offset:n,ray:r}=this;e.crossVectors(this.sight,um).normalize(),t.crossVectors(e,this.sight);let i=this.glass.getAttribute(`position`),a=0,o=0;for(let s=0;s<i.count;s++){n.fromBufferAttribute(i,s).sub(this.center),this.reflected(n,r);let c=r.dot(this.sight);a=Math.max(a,Math.abs(r.dot(e))/c),o=Math.max(o,Math.abs(r.dot(t))/c)}this.tangent.set(a*1.146,o*(this.side?1.286:1.168))}},pm=`
  vec3 bead(vec2 pos,float diameter,float density,float flow){
    vec2 grid=pos/diameter;
    grid.y+=flow*wind.y;
    vec3 k=fract(floor(grid).xyx*vec3(.11369,.13787,.12987));
    k+=dot(k,k.yzx+19.19);
    k=fract((k.xxy+k.yzz)*k.zyx);
    float radius=mix(.049,.124,k.x);
    vec2 d=(fract(grid)-(.22+.56*k.xy))/radius;
    d.x+=d.y*(.072*wind.x+flow*k.y*.15);
    d.y*=1.-.24*flow;
    d.x*=1.+.135*d.y;
    float r=length(d);
    float aa=clamp(length(fwidth(pos))/(radius*diameter),.07,1.55);
    float cover=smoothstep(.04,.44,density-k.z)*(1.-smoothstep(.88-aa,.96+aa,r));
    float spec=exp(-6.*dot(d-vec2(.14,.46),d-vec2(.14,.46)));
    float rim=exp(-15.*abs(.84-r));
    float value=.112*spec+.037*rim-.014*max(.0,-d.y);
    return vec3(-d*diameter*(.42+.4*r),value)*cover/(1.+aa*aa);
  }
  vec3 rainFilm(vec2 p,float edge){
    if(moisture<.004)return vec3(0.);
    float density=moisture*(.65+.54*edge);
    return bead(p,.011,density,.0)+bead(p+vec2(.041,.032),.006,density*.86,.0)
         +bead(p,.019,density*.87,1.);
  }`;function mm(e,t,n,r){let i=!!t.side;return new L({side:2,defines:{OUTSIDE:+!!i},uniforms:{...n.uniforms,...r.uniforms,reflection:{value:e.texture},distanceMap:{value:e.depthTexture},center:{value:t.center},eye:{value:t.eye},pole:{value:t.normal},sight:{value:t.sight},origin:{value:t.origin},spread:{value:t.spread},intoCamera:{value:new or},focal:{value:new nr},texel:{value:new nr},daylight:{value:0},adaptation:{value:0},moisture:{value:0},dimmer:{value:0},wind:{value:new F},tint:{value:i?new F(.748,.847,.895):new F(.802,.881,.895)}},vertexShader:`
      attribute vec2 film;
      uniform vec3 center;
      varying vec3 offset;
      varying vec2 pane;
      void main(){
        offset=position-center;
        pane=film;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D reflection;
      uniform mat3 intoCamera;
      uniform vec3 eye,pole,tint,sight,origin;
      uniform vec2 focal,texel;
      uniform vec3 wind;
      uniform float moisture,dimmer,spread,adaptation;
      varying vec3 offset;
      varying vec2 pane;
      ${pm}
      ${i?``:tm}
      ${Sp}
      ${sm}
      void main(){
        // Reflect the actual eye ray. Apply the convex optic in angular
        // space to maintain the same magnification in both meridians, even
        // at the steep angle of incidence on the passenger mirror.
        vec3 ray=reflect(offset-eye,pole);
        vec3 outgoing=ray*(spread/dot(ray,sight))+(1.-spread)*sight;
        vec3 dir=intoCamera*outgoing;
        vec2 st=reproject(outgoing,dir,.5+focal*dir.xy/-dir.z);
        vec2 q=abs(pane)*${i?`vec2(11.9,17.4)`:`vec2(8.32,34.2)`};
        float edge=smoothstep(.48,1.28,length(q));
        #if OUTSIDE
        vec3 water=rainFilm(pane+vec2(.093*wind.z,0.),edge);
        #else
        vec2 screen=origin.xy+outgoing.xy*(1.72-origin.z)/outgoing.z;
        vec2 glass=screen*vec2(1.,1.76);
        float film=moisture*(.65+.27*edge-.14*uCloud.z);
        vec3 water=bead(glass,.028,film,.0)+bead(glass+vec2(.19,.04),.049,.77*film,.82);
        water.xy*=.38;
        water.z*=1.4;
        #endif
        st+=water.xy*focal*1.6;
        vec3 image=texture2D(reflection,st).rgb;
        // Very small-angle scatter around highlights in the laminated pane.
        // Match the sampling radius to the capture, not the browser viewport.
        vec2 tap=texel*1.24;
        vec3 halo=texture2D(reflection,st+tap).rgb+texture2D(reflection,st-tap).rgb;
        tap.x=-tap.x;
        halo+=texture2D(reflection,st+tap).rgb+texture2D(reflection,st-tap).rgb;
        halo*=.25;
        float intensity=dot(halo,vec3(.2126,.7152,.0722));
        vec3 result=mix(image,halo,.052+.041*edge+.055*moisture);
        result+=max(halo-.18,0.)*(.055+.065*moisture);
        float depth=1./invZ(st);
        result=airBehind(result,normalize(outgoing),depth*length(dir)/max(.001,-dir.z));
        result+=water.z*(.23+min(2.,intensity*6.));
        ${i?``:`
        // Copper heating filaments on the rear screen. Their projected
        // width is well below a pixel in the normal driving view.
        float band=(screen.y-1.026)*34.;
        float width=clamp(fwidth(band),.012,.62);
        float thread=1.-smoothstep(.0,width,abs(fract(band)-.5));
        result*=1.-thread*min(.14,.009/width)*vec3(.75,.94,1.);
        // At night a bright headlamp picks out a few threads next to
        // its image. The streak stays on the rear screen as the eye moves.
        vec2 lateral=vec2(texel.x*4.,0.);
        vec3 span=texture2D(reflection,st+lateral).rgb+texture2D(reflection,st-lateral).rgb;
        span+=.47*(texture2D(reflection,st+2.*lateral).rgb+texture2D(reflection,st-2.*lateral).rgb);
        result+=max(span-.68,0.)*vec3(.015,.021,.023)*(.35+thread)*(.42+.75*moisture);
        vec4 cabin=rearScreen(screen);
        result=mix(result,cabin.rgb,cabin.a);
        `}
        // Smooth electrochromic response, plus local compression for the
        // bright lamp cores. Both operations precede the final tone mapping.
        result=max(result,vec3(0.))*(1.-adaptation*vec3(.143,.082,.107));
        result/=1.+dimmer*dot(result,vec3(.078,.262,.027));
        gl_FragColor=vec4((result+vec3(.0009,.0015,.0021))*tint*(1.-.153*edge),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}var hm=new F(0,1,0),gm=class{side;mesh;camera=new wt(20,1,im.near,im.far);target=new Et(1,1,{type:tn,colorSpace:pr,generateMipmaps:!1,depthTexture:new dn(1,1,rr)});lens;aspect;motion=new cm;view=new H;focus=new F;previousEye=new F;frame=0;adaptation=0;quality=-1;resolution=1;observed=!1;phase;last=-1/0;station=-1/0;constructor(e,t){this.side=e,this.lens=new fm(e),this.aspect=this.lens.tangent.x/this.lens.tangent.y,this.mesh=new z(this.lens.glass,mm(this.target,this.lens,this.motion,t)),this.mesh.name=e===0?`Rear view`:e<0?`Left mirror`:`Right mirror`,this.target.texture.name=this.mesh.name,this.mesh.visible=!1,this.phase=e===0?0:e<0?.5:.25}due(e){let{frustum:t,eye:n,forward:r,time:i,quality:a,scale:o,s,moving:c,paused:l,pose:u,changed:d}=e;if(!t.intersectsBox(this.mesh.geometry.boundingBox))return this.mesh.visible=!1,!1;let f=this.lens;f.view(n);let p=this.focus.subVectors(f.center,n).normalize().dot(r)>(this.observed?.92:.956),m=xi[a],h=m.hz*Math.sqrt(o)*(c?p?1.35:1:.73),g=i-this.last;this.last=i,!l&&Number.isFinite(g)&&(this.phase+=R.clamp(g,0,.2)*h);let _=a!==this.quality||o!==this.resolution||p!==this.observed;if(this.mesh.visible&&this.phase<1&&!_&&!d&&g>=0&&Math.abs(s-this.station)<9){let t=this.focus.copy(f.sight).transformDirection(u).transformDirection(this.camera.matrixWorldInverse);if(Math.abs(t.x)<f.tangent.x*.088&&Math.abs(t.y)<f.tangent.y*.113&&t.z<0&&this.previousEye.distanceToSquared(n)<729e-6&&!this.motion.closePass(s-this.station,e.cars))return!1}if(this.previousEye.copy(n),this.phase%=1,this.frame++,this.quality=a,this.resolution=o,this.observed=p,this.station=s,this.mesh.visible=!0,_){let e=this.side===0?1:this.side<0?.75:.6,t=p?this.side===0?1.1:1.34:1,n=Math.max(80,16*Math.round(m.mirror*o*e*t/16)),r=a>=2?2:0;this.target.samples!==r&&(this.target.dispose(),this.target.samples=r),this.target.setSize(n,Math.round(n/this.aspect)),this.mesh.material.uniforms.texel.value.set(1/n,1/this.target.height)}return!0}aimCamera(e,t){let n=this.lens,r=this.camera;n.fit();let{x:i,y:a}=n.tangent;r.aspect=i/a,r.fov=2*R.radToDeg(Math.atan(a)),r.updateProjectionMatrix(),r.position.copy(n.origin).applyMatrix4(e),r.up.copy(hm).transformDirection(e),r.lookAt(this.focus.copy(n.center).applyMatrix4(e)),r.updateMatrixWorld(),r.layers.mask=t,this.mesh.material.uniforms.focal.value.set(.5/i,.5/a)}develop(e,t){if(!this.mesh.visible)return;let{s:n,cars:r,pose:i,moisture:a,wetRoad:o,dark:s,wind:c,flow:l,paused:u}=t,d=this.mesh.material.uniforms;d.spread.value=this.lens.spread,d.intoCamera.value.setFromMatrix4(this.view.multiplyMatrices(this.camera.matrixWorldInverse,i)),e?this.motion.capture(n,r,this.camera,this.view,this.lens):u||this.motion.warp(r,this.camera,this.view,this.lens,d.focal.value,n,i);let f=this.motion.headlights*s;this.adaptation=t.reset?f:R.damp(this.adaptation,f,f>this.adaptation?3.9:1.1,t.dt),d.moisture.value=a,d.adaptation.value=this.adaptation,d.dimmer.value=s*(this.side?.53:.84)*(1+.93*this.adaptation),d.wind.value.set(c*this.side,l,this.side),d.wetRoad.value=o,this.side||(d.daylight.value=1-s)}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.target.dispose()}},_m=class{world;plume=new xp;panes=[new gm(0,this.plume),new gm(-1,this.plume),new gm(1,this.plume)];body;frustum=new cn;toWorld=new H;eye=new F;forward=new F;resolution=1;station=-1/0;moisture=0;flow=0;wet=-1;night=-1;paused=!1;constructor(e,t){this.world=t,this.body=new rm(t);for(let t of this.panes)e.add(t.mesh)}reset(){this.station=-1/0,this.moisture=this.flow=0,this.plume.reset()}update(e,t,n,r,i,a,o,s,c=0,l=0,u=[],d=1/60,f,p=0){this.frustum.setFromProjectionMatrix(this.toWorld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.eye.setFromMatrixPosition(t.matrixWorld),t.getWorldDirection(this.forward),this.toWorld.multiplyMatrices(n.matrixWorld,t.matrixWorldInverse);let m=R.clamp(Math.round(i),0,xi.length-1);Math.abs(a-this.resolution)>.085&&(this.resolution=R.clamp(Math.round(a*8)/8,.5,1));let h=d===0,g=Math.abs(c-this.station)>10,_=g||Math.abs(this.wet-o)>.05||Math.abs(this.night-s)>.05,v=R.smoothstep(Math.abs(l),0,66),y=(1-j(c,5))*(1-de(c,3)),b=Math.min(1,.26*o+.74*p*y),x=R.smoothstep(o,.025,.75)*(1-.82*j(c,12));this.moisture=g?b:R.damp(this.moisture,b,b>this.moisture?1.8:.37,d),this.flow+=d*p*y*(.062+.17*v),this.plume.update(this.toWorld,f,c,l,x,p*y,d),this.station=c,this.wet=o,this.night=s;let S={pose:this.toWorld,eye:this.eye,forward:this.forward,frustum:this.frustum,time:r,quality:m,scale:this.resolution,s:c,cars:u,paused:h,changed:_||this.paused!==h,moving:Math.abs(l)>11||u.some(e=>e.s<c&&e.s>c-42),dark:s+(1-s)*j(c,18),dt:d,reset:g,moisture:this.moisture,wetRoad:x,wind:v,flow:this.flow};this.paused=h;let C=e.getRenderTarget(),w=e.getActiveCubeFace(),ee=e.getActiveMipmapLevel(),te=e.autoClear,ne=e.shadowMap.autoUpdate,re=!1,ie;try{for(let t of this.panes){let r=t.due(S);r&&(re=!0,ie=t,t.aimCamera(this.toWorld,n.layers.mask),this.body.prepare(t.camera,t.lens,this.toWorld,c,s,o,u),e.autoClear=!0,e.shadowMap.autoUpdate=!1,e.setRenderTarget(t.target),e.render(this.world,t.camera),ie=void 0),t.develop(r,S)}}finally{ie&&(ie.mesh.visible=!1),re&&(e.setRenderTarget(C,w,ee),e.shadowMap.autoUpdate=ne,e.autoClear=te)}}dispose(){for(let e of this.panes)e.dispose();this.plume.dispose(),this.body.dispose()}},vm=384,ym=1024,bm=vm/24,xm=384/ym,Sm=`
  uniform sampler2D uTracks;
  vec2 displaced(vec2 road,float ds){
    vec2 uv=vec2((road.x+10.)/24.,road.y/384.);
    float track=texture2D(uTracks,uv).r;
    vec2 spread=vec2(.174/24.,0.);
    float edge=max(texture2D(uTracks,uv+spread).r,texture2D(uTracks,uv-spread).r);
    return vec2(track,edge*(1.-track))*(1.-smoothstep(68.,96.,abs(ds)));
  }
`,Cm=class{data=new Uint8Array(vm*ym);touched=new Uint32Array(vm*ym);count=0;fade=0;map=new ln(this.data,vm,ym,Sn);constructor(){let e=this.map;e.name=`Следы шин в воде`,e.wrapT=gr,e.magFilter=xt,e.minFilter=_r,e.generateMipmaps=!0,e.needsUpdate=!0}reset(){this.fade=0,this.count&&(this.count=0,this.data.fill(0),this.map.needsUpdate=!0)}update(e,t,n,r,i){if(t<.28){this.reset();return}if(e<=0)return;this.fade+=255*e/(1.68-.71*x((t-.79)/.21));let a=Math.floor(this.fade);this.fade-=a;let o=this.count,s=0;for(let e=0;e<o;e++){let t=this.touched[e],n=this.data[t]-a;n>0&&(this.touched[s++]=t),this.data[t]=Math.max(0,n)}this.count=s,this.stamp(n,N.wheelbase*N.frontWeight,N.rearTrack*.5,e);for(let t of r){let r=t.s-n.s;r>137||r<-46||this.stamp(t,i(t),t.width*.419,e)}(this.count||o)&&(this.map.needsUpdate=!0)}stamp(e,t,n,r){let i=Math.abs(e.speed);if(i<.6)return;let a=e.speed*Math.min(.1,r),o=255*(.32+.68*x(i/17)),s=Math.cos(e.yaw),c=Math.sin(e.yaw),l=Math.ceil(Math.abs(a)/(.72*xm));for(let r=-1;r<=1;r+=2){let i=n*r;for(let n=0;n<=l;n++){let r=t+n*a/l,u=e.s-r*s-i*c,d=e.x-r*c+i*s,f=(Math.floor(u/xm)&1023)*vm,p=(d+10)*bm-.5;for(let e=Math.max(0,Math.floor(p)-3);e<=Math.min(383,p+3);e++){let t=Math.round(o*x(2.98-Math.abs(e-p))),n=f+e;t<=this.data[n]||(this.data[n]||(this.touched[this.count++]=n),this.data[n]=t)}}}}},wm=8,Tm=.67,Em=class{camera=new wt;target=new Et(1,1,{type:tn,generateMipmaps:!0,minFilter:_r});tracks=new Cm;uniforms={uTracks:{value:this.tracks.map},uPavement:{value:this.target.texture},uPavementView:{value:new H},uPavementEye:{value:new I(0,0,0,0)}};origin=new F;heading=new F;normal=new F;direction=new F;constructor(){this.target.texture.name=`Мокрое полотно`,this.camera.layers.set(wm)}select(e,t){e.traverse(e=>{if(e!==t&&e.layers.isEnabled(0)){if(e instanceof z){let t=e.material;if(t instanceof L&&t.uniforms.uPavement){Object.assign(t.uniforms,this.uniforms);return}}e.layers.enable(wm)}})}aim(e,t){let n=this.camera,r=k(t),i=e.getWorldDirection(this.direction),a=i.x*Math.sin(r.yaw)-i.z*Math.cos(r.yaw),o=k(t+8*a),s=this.origin.set(o.x,o.y,o.z),c=this.normal.set(-o.grade*Math.sin(o.yaw),1,o.grade*Math.cos(o.yaw)).normalize(),l=c.dot(e.position)-c.dot(s);n.position.copy(e.position).addScaledVector(c,-2*l),n.up.copy(c),n.lookAt(this.heading.copy(i).projectOnPlane(c).add(n.position)),n.updateMatrixWorld();let u=.15,d=Math.max(1.02,e.aspect*Math.tan(e.fov*Math.PI/360)*1.12),f=n.projectionMatrix;f.makePerspective(-d*u,d*u,Tm*u,.002*u,u,380);let p=l-.045,m=2/(Tm-p/380);f.elements[6]=m,f.elements[10]=1,f.elements[14]=-m*p,n.projectionMatrixInverse.copy(f).invert(),this.uniforms.uPavementView.value.copy(n.matrixWorldInverse).setPosition(0,0,0).premultiply(f),this.uniforms.uPavementEye.value.set(n.position.x,n.position.y,n.position.z,1)}render(e,t,n,r,i,a,o){if(this.end(),a<2||i<.06||o<.76)return;this.aim(n,r),this.uniforms.uPavementEye.value.w=R.smoothstep(o,.72,.94);let s=a===2?640:a===3?896:1280;this.target.setSize(s,Math.round(s*.275));let c=e.getRenderTarget();try{e.setRenderTarget(this.target),e.render(t,this.camera)}finally{e.setRenderTarget(c)}}end(){this.uniforms.uPavementEye.value.w=0}dispose(){this.target.dispose(),this.tracks.map.dispose()}},eh=`
  uniform sampler2D uPavement,uBasins;
  float hollow(vec2 uv){
    vec2 p=fract(uv);
    return texture2D(uBasins,(floor(uv)+p*p*(3.-2.*p)+.5)/256.).r;
  }

  // Along the wheel paths, water fills shallow depressions before
  // spilling onto the crown. Sloping decks and sheltered areas drain first.
  float flood(vec2 st,float pores,float tracks,float rut,float wet,float wear,float grit,float grade){
    float level=.46*hollow(st*vec2(.617,.207))+.25*hollow(st*vec2(1.36,.63))+
                .18*hollow(st*vec2(3.21,1.827))+.11*hollow(st*vec2(11.57,6.21));
    level+=.073*tracks+.084*rut-.051*smoothstep(.014,.035,abs(grade));
    level+=(wet-.79)*.46+.039*grit+.035*wear+.086*(pores-.5);
    return smoothstep(.565,.722,level)*smoothstep(.38,.75,wet);
  }
  // One short travelling wave per impact. Centres and clocks are tied
  // to the asphalt so their phase also agrees in the rear-view cameras.
  vec2 ripple(vec2 st,float amount,float span){
    if(amount<.015||span>.145)return vec2(0.);
    vec2 p=st*3.4;
    vec3 hash=fract(floor(p).xyx*vec3(.1031,.11369,.13787));
    hash+=dot(hash,hash.yzx+19.19);
    vec3 seed=fract((hash.xxy+hash.yzz)*hash.zyx);
    float t=fract(uWeather.w*(1.9+.85*seed.y)+seed.z);
    vec2 d=(fract(p)-.5-(seed.xy-.5)*.24);
    float r=length(d);
    float at=(r-.312*t)*12.;
    float wave=at*exp(-at*at)*(1.-t);
    return d/max(.025,r)*wave*amount*(1.-smoothstep(.032,.145,span));
  }
  uniform mat4 uPavementView;
  uniform vec4 uPavementEye;

  vec3 wetSurface(vec3 base,vec3 world,vec2 grain,float wet,float film,float fres,float range){
    if(uPavementEye.w<.01||wet<.12||range>69.)return base;
    vec4 clip=uPavementView*vec4(world-uPavementEye.xyz,1.);
    vec2 uv=clip.xy/max(.01,clip.w)*.5+.5;
    float edge=max(abs(uv.x-.5),abs(uv.y-.5));
    float mask=(1.-smoothstep(.425,.5,edge))*(1.-smoothstep(27.,69.,range));
    if(mask<=.001)return base;
    float pond=film;
    uv+=grain*vec2(.011,.081)*(1.-.64*pond);
    float lod=log2(float(textureSize(uPavement,0).x)/640.)+mix(2.38,.22,pond);
    vec2 radius=vec2(0.,mix(.056,.006,pond));
    vec3 c=textureLod(uPavement,uv,lod).rgb*.46;
    c+=.27*(textureLod(uPavement,uv-radius,lod).rgb+textureLod(uPavement,uv+radius,lod).rgb);
    c=c/(1.+c*.83);
    float coverage=uPavementEye.w*mask*wet*(.28+.63*pond)*(.5+.5*fres);
    return mix(base,c+base*.29,coverage);
  }
`,th=()=>Array.from({length:6},()=>new H),nh=()=>[new F,new F],rh=class{uniforms={uCabinDisplay:{value:[new H,new H]},uToColumn:{value:new H},uMotionPose:{value:th()},uWrist:{value:nh()},uPalm:{value:nh()},uElbow:{value:nh()},uPreviousEye:{value:new H},uExposureTime:{value:0},uHasArms:{value:!1}};last=th();transform=new H;view=new H;inverse=new H;nodes=[];valid=!1;connect(e,t,n){this.nodes=[e.parent,e,t[0].grip,t[1].grip,t[0].fore,t[1].fore],ih(this.nodes[0],n,this.uniforms.uCabinDisplay.value),this.reset()}reset(){this.valid=!1,this.uniforms.uExposureTime.value=0}update(e,t,n,r){if(!this.nodes.length||!n||t<=0||t>.09){this.reset();return}let{view:i,inverse:a,transform:o,last:s,nodes:c,uniforms:l}=this,u=c[0].matrixWorld;l.uPreviousEye.value.copy(i),i.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.copy(u).invert(),l.uToColumn.value.multiplyMatrices(i,u).invert();for(let e=0;e<c.length;e++){let t=c[e].matrixWorld;if(o.multiplyMatrices(a,t),e>=2&&r){let t=e%2;e<4?l.uPalm.value[t].set(.187,.012,.026).applyMatrix4(o):(l.uWrist.value[t].setFromMatrixPosition(o),l.uElbow.value[t].set(0,0,.278).applyMatrix4(o))}l.uMotionPose.value[e].multiplyMatrices(s[e],o.invert()),s[e].multiplyMatrices(i,t)}l.uHasArms.value!==r&&(this.valid=!1),l.uHasArms.value=r,l.uExposureTime.value=this.valid?Math.min(.7,.006/t):0,this.valid=!0}};function ih(e,t,n){e.updateWorldMatrix(!0,!1);for(let[r,i]of t.entries()){i.updateWorldMatrix(!0,!1),i.geometry.boundingBox||i.geometry.computeBoundingBox();let t=i.geometry.boundingBox,a=t.getCenter(new F),o=t.getSize(new F).addScalar(.009);n[r].makeScale(2/o.x,2/o.y,2/o.z).multiply(new H().makeTranslation(a.negate())).multiply(i.matrixWorld.clone().invert()).multiply(e.matrixWorld)}}var[ah,oh]=Ed,sh=`
  uniform mat4 uToColumn,uMotionPose[6],uPreviousEye,uCabinDisplay[2];
  uniform vec3 uWrist[2],uElbow[2],uPalm[2];
  uniform float uExposureTime,uBladeTravel;
  uniform bool uHasArms;

  float alongBone(vec3 v,vec3 bone){
    return clamp(dot(v,bone)/max(.00001,dot(bone,bone)),0.,1.);
  }
  vec2 objectVelocity(vec2 uv,vec4 old){
    vec2 shift=uv-(old.xy/max(.001,old.w)*.5+.5);
    return shift*uExposureTime;
  }
  // Estimate ownership from metric distance to the column and the moving
  // wrist and forearm segments. A hand releasing the rim has its own velocity.
  vec2 interiorVelocity(vec2 uv,float depth){
    vec4 projected=uToColumn*vec4(uv*2.-1.,depth*2.-1.,1.);
    vec4 p=vec4(projected.xyz/projected.w,1.);
    if(p.z<-.078){
      for(int i=0;i<2;i++){
        vec3 panel=(uCabinDisplay[i]*p).xyz;
        if(all(lessThanEqual(abs(panel),vec3(1.))))return vec2(0.);
      }
    }
    bool rim=abs(p.z+.009)<.071 && dot(p.xy,p.xy)<.041;
    vec4 prev=rim?uMotionPose[1]*p:uMotionPose[0]*p;
    if(uHasArms && p.z>-.044 && p.z<.43 && abs(p.x)<.37){
      for(int i=0;i<2;i++){
        vec3 from=p.xyz-uWrist[i];
        vec3 fore=uElbow[i]-uWrist[i],hand=uPalm[i]-uWrist[i];
        float f=alongBone(from,fore);
        float sleeve=length(from-fore*f);
        float palm=length(from-hand*alongBone(from,hand));
        if(palm<.079||sleeve<.067+.028*f){
          float cuff=smoothstep(.013,.061,f*length(fore));
          prev=mix(uMotionPose[2+i]*p,uMotionPose[4+i]*p,cuff);
          break;
        }
      }
    }
    return objectVelocity(uv,prev);
  }
  vec4 exposeInterior(vec4 direct,vec2 uv,float z,vec2 shift){
    float px=length(shift/uCabinPixel);
    if(px<.79)return direct;
    shift*=min(1.,18./px);
    int taps=px<4.?4:uAO>4?10:6;
    vec3 rgb=direct.rgb;
    float sum=1.;
    for(int i=0;i<10;i++){
      if(i>=taps)break;
      float f=float(i<taps/2?i-taps/2:i+1-taps/2)/float(taps+1);
      vec2 st=uv+shift*f;
      float w=(1.-abs(f)*.11)*(1.-smoothstep(.030,.092,abs(eyeZ(st)-z)));
      rgb+=texture2D(uCabin,st).rgb*w;
      sum+=w;
    }
    return vec4(rgb/sum,direct.a);
  }

  // A blade crosses many pixels per frame. Integrate both sides of the
  // exposure, including transparent pixels just outside the current silhouette.
  vec2 bladeVelocity(vec2 uv,vec2 at,vec2 pin,vec2 axis,float radius,float arc){
    vec2 v=at-pin;
    float r=dot(v,axis);
    float h=dot(v,vec2(-axis.y,axis.x));
    if(r<-.082||r>radius+.084||h<-.087||h>.172)return vec2(0.);
    float a=arc*uBladeTravel;
    vec2 old=pin+mat2(cos(a),-sin(a),sin(a),cos(a))*v;
    float t=.875*old.y+.265*old.x*old.x;
    vec3 location=vec3(old.x,1.020+.614*t-.190*old.x*old.x-.11652*t*t,t-.900);
    return objectVelocity(uv,uPreviousEye*vec4(location,1.));
  }
  vec4 exposeBlade(vec4 direct,vec2 uv,vec2 shift,float z){
    float px=length(shift/uCabinPixel);
    if(px<.78)return direct;
    shift*=min(1.,33./px);
    int taps=px<6.?6:px<11.?10:uAO>4?16:12;
    vec4 sum=direct;
    float count=1.;
    for(int i=0;i<16;i++){
      if(i>=taps)break;
      float f=float(i<taps/2?i-taps/2:i+1-taps/2)/float(taps+1);
      vec2 st=uv+shift*f;
      vec4 c=texture2D(uCabin,st);
      // A closer interior edge, such as the mirror or A pillar, always
      // occludes the moving part. Do not pull its colour into the exposure.
      float w=step(z-.039,eyeZ(st));
      sum+=c*w;count+=w;
    }
    return sum/count;
  }

  vec4 cabinExposure(vec4 direct,vec2 uv){
    if(uExposureTime==0.)return direct;
    bool sweeping=abs(uBladeTravel)>.00025;
    if(!sweeping && direct.a<.999)return direct;
    float depth=texture2D(uCabinZ,uv).r;
    float z=.168/(8.-7.979*depth);
    if(sweeping){
      vec3 ray=uGlassRays*vec3(uv*2.-1.,1.);
      float hit=frontGlass(ray,uGlassEye);
      if(hit>.22 && hit<2.1 && z>hit-.006){
        vec3 p=uGlassEye+ray*hit;
        vec2 at=vec2(p.x,(p.z+.900-.265*p.x*p.x)/.875);
        vec2 a=bladeVelocity(uv,at,vec2(${ah.x},${ah.y}),uBladeA.xy,${ah.outer},${ah.arc});
        vec2 b=bladeVelocity(uv,at,vec2(${oh.x},${oh.y}),uBladeB.xy,${oh.outer},${oh.arc});
        return exposeBlade(direct,uv,dot(a,a)>dot(b,b)?a:b,hit);
      }
    }
    if(direct.a<.999||z>2.)return direct;
    return exposeInterior(direct,uv,z,interiorVelocity(uv,depth));
  }
`,ch=e=>A(3,43,e)**.62,lh=(e,t,n)=>e**3.35*t*(1-j(n,20));function uh(e,t,n,r){let i=5.1+9.1*r;if(t<=0||t>=i||Math.abs(e)>=2.1+r)return 0;let a=Math.abs(e),o=.061+(.088+.061*r)*t,s=(a-n-.045*t)/(.135+.136*t),c=(1.075-Math.min(.39,.65*o))/o,l=a/(n+.11*t),u=.645/(.36+.09*t),d=(1-A(.39*i,i,t))*(1-A(.76,1,a/(2.1+r)));return(Math.exp(-1.28*(s*s+c*c))+.28*Math.exp(-1.14*l*l-u*u))*d/(1+.17*t)}var dh=class{spray=new Float32Array(4);pressure=0;reset(){this.spray.fill(0),this.pressure=0}update(e,t,n){this.reset();let{x:r,s:i,speed:a}=e;if(a<2)return;let o=r+.65*Math.sin(e.yaw),s=A(2,38,a)**.56*(1+.25*A(38,70,a));for(let e of t){let t=e.s-i;if(t>19||t<-11)continue;let c=e.x-r;if(Math.abs(c)>5)continue;let l=Math.abs(c)-.5*(N.width+e.width),u=x(e.height*e.width/5.1,.42,1.18),d=Math.abs(a-e.speed);if(l>-.12&&l<2.6&&Math.abs(t)<11&&d>2){let n=t*2/(N.length+e.length),r=Math.exp(-8*(n+1)**2)+.55*Math.exp(-8*(n-1)**2)-.82*Math.exp(-3.1*n*n),i=A(2,36,d)*A(9,53,Math.max(a,e.speed));this.pressure+=Math.sign(c)*r*i*u*(1-A(.07,2.6,l))}if(n<.11||t<1||e.speed<5)continue;let f=ch(e.speed),p=t-e.length*.32;if(p>6+9.1*f)continue;let m=lh(n,f,e.s)*s*(.65+.54*u);if(m<.004)continue;let h=e.width*.417,g=o-e.x+Math.sin(e.yaw)*t;for(let e=0;e<2;e++){let t=e*2-1;this.spray[e]+=1120*m*uh(g+t*.322,p-.65,h,f),t*c>0&&(this.spray[e+2]+=605*m*uh(g+t*.705,p,h,f))}}this.pressure=x(this.pressure,-1,1)}},fh=`
  attribute vec4 spray, lens, light;
  varying vec4 vWake,vLamp,vLight;
  varying vec3 vBox,vEye,vExit,vBeam;
  void main(){
    vWake=spray;vLamp=lens;vLight=light;
    // The box bounds the wet wake, in metres relative to the rear axle.
    // Its back faces are visible even when the eye passes inside the mist.
    vBox=vec3(2.1+spray.x,1.3+.68*spray.x,5.1+9.1*spray.x);
    vec3 anchor=vec3(0.,0.,spray.y);
    vEye=transpose(mat3(instanceMatrix))*(cameraPosition-instanceMatrix[3].xyz)-anchor;
    vExit=(position+vec3(0.,1.,1.))*vBox*vec3(1.,.5,.5);
    vec4 point=instanceMatrix*vec4(vExit+anchor,1.);
    vBeam=(uBeamView*point).xyz;
    gl_Position=projectionMatrix*viewMatrix*point;
  }
`,ph=dd+`
  uniform mat4 projectionMatrix;
  uniform sampler2D uDepth;
  uniform highp sampler3D uNoise;
  uniform vec3 uCamera;
  uniform vec2 uSize;
  uniform float uLights,uTick,uNight;
  uniform int uSteps;
  varying vec4 vWake,vLamp,vLight;
  varying vec3 vBox,vEye,vExit,vBeam;
  void main(){
    vec3 delta=vExit-vEye;
    float farHit=length(delta);
    vec3 ray=delta/farHit;
    vec3 reciprocal=1./(ray+vec3(1.e-7));
    vec3 boundsA=(vec3(-vBox.x,0.,0.)-vEye)*reciprocal;
    vec3 boundsB=(vBox-vEye)*reciprocal;
    vec3 entry=min(boundsA,boundsB);
    float start=max(.15,max(entry.x,max(entry.y,entry.z)));
    // Clip the ray interval at the first road, guardrail or vehicle surface.
    float z=texture2D(uDepth,gl_FragCoord.xy/uSize).r;
    float depth=projectionMatrix[3][2]/(2.*z-1.+projectionMatrix[2][2]);
    float end=min(farHit,depth*gl_FragCoord.w*farHit);
    if(start>=end)discard;
    vec3 beamStep=(vBeam-uCamera)/farHit;
    float speed=vWake.x, axle=vWake.z;
    // Integrate with travelled distance. Time multiplied by instantaneous
    // speed would make the spray jump the moment a driver steps on the brake.
    float speedPhase=uTick*1.35+vLight.w;
    float seed=vLamp.y*.41;
    float opacity=0.;
    vec3 color=vec3(0.);
    float span=(end-start)/float(uSteps);
    vec3 base=vec3(.014,.019,.027)+(.102-.082*uNight)*vec3(.47,.67,1.)+vLight.rgb;
    for(int i=0;i<12;i++){
      if(i>=uSteps)break;
      float at=start+span*(float(i)+.5);
      vec3 p=vEye+at*ray;
      float z=p.z;
      float x=abs(p.x)-axle;
      float h=.061+(.088+.061*speed)*z;
      float radius=.135+.136*z;
      float rise=clamp(.65*h,.037,.39);
      vec3 q=vec3(p.x,p.y,z-.32*speedPhase);
      float turbulent=texture(uNoise,q*vec3(.025,.038,.016)+seed).r;
      float curl=turbulent-.5;
      float f=1./(1.+.17*z);
      float a=(x-.045*z+curl*.19*z)/radius;
      float b=(p.y-rise-.62*h*curl)/h;
      float shape=exp(-1.28*(a*a+b*b))*f;
      // Air curling back behind the tailgate carries a finer fraction towards
      // the centreline. Large drops keep a low, narrow trajectory by the tyre.
      float wall=(abs(p.x)+curl*.52)/(axle+.11*z);
      float y=(p.y-.43+.42*curl)/(.36+z*.09);
      shape+=.28*smoothstep(.57,2.,z)*exp(-1.14*wall*wall-y*y)*f;
      if(shape<.004)continue;
      vec3 flow=vec3(p.x,p.y-.096*speedPhase,p.z-speedPhase);
      float detail=texture(uNoise,flow*vec3(.132,.149,.046)+seed+curl*.024).r;
      float density=shape*mix(.15,1.79,detail)*(.09+1.77*turbulent);
      density*=smoothstep(.0,.32,z)*(1.-smoothstep(.39,1.,z/vBox.z));
      density*=smoothstep(.0,.077,p.y)*(1.-smoothstep(.67,1.,p.y/vBox.y));
      density*=1.-smoothstep(.76,1.,abs(p.x)/vBox.x);
      float alpha=1.-exp(-density*span*vWake.w);
      if(alpha<.0004)continue;
      vec3 scatter=base;
      if(uLights>.5){
        float beam=beamLocal(uCamera+beamStep*at,step(1.5,uLights),false);
        scatter+=vec3(.183,.216,.263)*beam/(1.+.0018*at*at);
      }
      vec3 offset=vec3(abs(p.x)-vLamp.x,p.y-vLamp.y,p.z-vLamp.z);
      float tail=(.038+.371*vLamp.w)/(1.+2.6*dot(offset,offset));
      scatter+=vec3(1.,.012,.003)*tail;
      color+=(1.-opacity)*alpha*scatter;
      opacity+=(1.-opacity)*alpha;
    }
    gl_FragColor=vec4(color,opacity);
  }
`,mh=()=>new U(new Float32Array(4*o.capacity),4).setUsage(P),hh=class{anchors;spray=mh();lens=mh();light=mh();matrix=new H;euler=new sn(0,0,0,`YXZ`);a=new V;b=new V;uniforms={uSize:{value:new nr},uCamera:{value:new F},uLights:{value:0},uSteps:{value:8},uNight:{value:1}};mesh;constructor(e){let t=new lr(2,2,2);t.setAttribute(`spray`,this.spray),t.setAttribute(`lens`,this.lens),t.setAttribute(`light`,this.light);let n=new L({uniforms:{...e,...this.uniforms},transparent:!0,premultipliedAlpha:!0,side:1,vertexShader:`uniform mat4 uBeamView;`+fh,fragmentShader:ph,depthWrite:!1,depthTest:!1}),r=this.mesh=new en(t,n,o.capacity);r.instanceMatrix.setUsage(P),r.count=0,r.renderOrder=2,r.frustumCulled=!1,r.name=`Tyre spray / volume`}update(e,t,n,r,i,a,o,s,c){let l=this.uniforms,d=this.mesh;if(d.count=0,d.visible=!1,!(s<1||a<.11||!this.anchors)){l.uSize.value.set(r,i),l.uCamera.value.copy(e.position).applyMatrix4(d.material.uniforms.uBeamView.value),l.uLights.value=c,l.uSteps.value=[0,5,8,10,12][s],l.uNight.value=o;for(let e of t){let t=e.s-n;if(t<-3||t>100||e.speed<5)continue;let r=ch(e.speed),i=lh(a,r,e.s)*(1-A(55,100,t));if(i<.005)continue;let o=this.anchors(e),s=Math.floor(e.s/36)*36,c=this.a.setHex(u(s,!1)).lerp(this.b.setHex(u(s+36,!1)),(e.s-s)/36),l=k(e.s,e.x),f=d.count++;this.euler.set(Math.atan(l.grade),-l.yaw-e.yaw,0),this.matrix.makeRotationFromEuler(this.euler).setPosition(l.x,l.y,l.z),d.setMatrixAt(f,this.matrix);let p=o.axles[1],m=o.tail;this.spray.setXYZW(f,r,p,e.width*.417,i*(e.height>2?.24:.175)),this.lens.setXYZW(f,m[0],m[1],m[2]-p,Number(e.brake)),this.light.setXYZW(f,c.r*.068,c.g*.068,c.b*.068,e.s*.307+e.id%31*1.937)}d.count&&(this.spray.needsUpdate=this.lens.needsUpdate=this.light.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,d.visible=!0)}}dispose(){this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},gh=class{pass=new Et(1,1,{depthBuffer:!1,type:tn});scene=new hr;origins=new U(new Float32Array(192),4);axes=new U(new Float32Array(144),3);colors=new U(new Float32Array(144),3);geometry=new Ct;tint=new V;id=NaN;shared={uDepth:{value:null},uDensity:{value:1},uTick:{value:0},uNoise:{value:gp()},uWet:{value:0}};wake=new hh(this.shared);cone=new z(new pn(2,2),new L({transparent:!0,...ap,depthWrite:!1,depthTest:!1,uniforms:{...this.shared,uHigh:{value:0},uShelter:{value:0},uSeat:{value:new F},uEye:{value:new or}},vertexShader:`
  varying vec2 uv0;
  varying vec3 vDir;
  void main(){
    uv0=uv;
    vDir=vec3((position.x+projectionMatrix[2][0])/projectionMatrix[0][0],
              (position.y+projectionMatrix[2][1])/projectionMatrix[1][1],-1.);
    gl_Position=vec4(position.xy,0.,1.);
  }`,fragmentShader:vp}));material=new L({transparent:!0,...ap,depthWrite:!1,depthTest:!1,uniforms:this.shared,vertexShader:`
      attribute vec4 origin;
      attribute vec3 tint,axis;
      varying vec3 vLamp,vTint,vRay,vUp;
      varying vec2 vUV;
      varying float vRadius,vVisibility;
      uniform sampler2D uDepth;
      // The LED is a long strip. A single depth value made a whole
      // volume flash off when a stay covered the middle of that strip.
      float visibility(vec3 centre){
        mat3 rotation=mat3(viewMatrix);
        vec3 a=rotation*axis;
        vec3 b=rotation*normalize(cross(axis,vec3(0.,1.,0.)))*(origin.w<10.?.155:.1);
        float sum=0.;
        for(int i=0;i<9;i++){
          float along=(float(i)+.5)/4.5-1.;
          float across=fract(float(i)*.618034+.5)*2.-1.;
          vec4 clip=projectionMatrix*vec4(centre+a*along+b*across,1.);
          vec2 uv=clip.xy/max(.05,clip.w)*.5+.5;
          float d=texture2D(uDepth,clamp(uv,.002,.998)).r;
          float obstacle=projectionMatrix[3][2]/(2.*d-1.+projectionMatrix[2][2]);
          sum+=smoothstep(-.4,.16,obstacle-clip.w+.67);
        }
        return sum/9.;
      }
      void main(){
        vec4 p=viewMatrix*vec4(origin.xyz,1.);
        vLamp=p.xyz;
        vUp=mat3(viewMatrix)*vec3(0.,1.,0.);
        float d=length(p.xyz);
        vRadius=origin.w;
        vTint=tint*(1.-smoothstep(102.,221.,d))*smoothstep(-2.,8.,-p.z);
        vVisibility=visibility(p.xyz);
        float extent=origin.w+min(d*.113,12.);
        p.z=min(p.z,-3.);
        p.xy+=position.xy*2.*extent;
        vRay=p.xyz;
        gl_Position=projectionMatrix*p;
        vUV=gl_Position.xy/gl_Position.w*.5+.5;
      }`,fragmentShader:_p+`
      uniform sampler2D uDepth;
      uniform mat4 projectionMatrix;

      varying vec3 vLamp,vTint,vRay,vUp;
      varying vec2 vUV;
      varying float vRadius,vVisibility;
      void main(){
        vec3 ray=normalize(vRay);
        float z=texture2D(uDepth,vUV).r;
        float distance=projectionMatrix[3][2]/(2.*z-1.+projectionMatrix[2][2])/max(.001,-ray.z);
        float t=dot(ray,vLamp);
        float R=vRadius;
        vec3 rel=ray*t-vLamp;
        float r=length(rel)/R;
        float height=dot(rel,vUp)/R;
        float through=smoothstep(-.8*R,.46*R,distance-t);
        float visible=through*(.37+.63*vVisibility);
        float limit=1.-smoothstep(.72,1.3,r);
        float mist=exp(-r*4.25)*limit;
        float amount=mist*.063*visible;
        // Intersect the actual cone of humid air and the ray in view
        // space. A nearby car occludes the part of the column behind it.
        float a=max(1.,t-R),b=min(t+R,distance);
        if(b>a&&r<1.){
          float dust=0.;
          float pitch=(b-a)/7.;
          vec3 world=transpose(mat3(viewMatrix))*ray;
          for(int i=0;i<7;i++){
            float at=a+(float(i)+.5)*pitch;
            vec3 q=(ray*at-vLamp)/R;
            float under=-dot(q,vUp);
            float h=clamp(under,0.,.9);
            float radius=.115+.93*h;
            float spread=exp(-3.1*max(0.,dot(q,q)-under*under)/(radius*radius));
            float flux=smoothstep(-.085,.06,under)*(1.-smoothstep(.495,.82,under));
            if(spread*flux>.002){
              float medium=vapour(cameraPosition+world*at);
              float loss=.2+.8/(1.+8.25*h*h);
              dust+=spread*flux*medium*loss;
            }
          }
          amount+=dust*pitch/R*(.118+.083*uWet)*(.65+.35*vVisibility);
        }
        float film=(.45+.55*min(1.,t/57.))*(1.-smoothstep(74.,170.,t));
        float flareR=max(.004,length(rel.xy)/max(10.,t));
        float optical=exp(-flareR*27.)*.041+exp(-flareR*94.)*.198;
        float star=.06*exp(-abs(rel.y)*336./max(18.,t)-abs(rel.x)*12./max(t,18.));
        amount+=(optical+star)*vVisibility*(1.-smoothstep(58.,127.,t))*(1.-smoothstep(.83,1.44,r));
        amount*=film;
        gl_FragColor=vec4(amount*uDensity*vTint,1.);
      }`});constructor(){let e=this.geometry;e.setIndex([0,1,2,2,3,0]),e.setAttribute(`position`,new B([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),e.setAttribute(`axis`,this.axes),e.setAttribute(`origin`,this.origins),e.setAttribute(`tint`,this.colors);let t=new z(e,this.material);t.frustumCulled=!1,this.cone.frustumCulled=!1,this.scene.add(t,this.cone,this.wake.mesh)}headlights(e){Object.assign(this.cone.material.uniforms,e),Object.assign(this.wake.mesh.material.uniforms,e)}locate(e){let t=Math.floor(e/12)*12-24;if(t===this.id)return;this.id=t;let n=0;for(let e=t;e<=t+252;e+=12){let t=j(e);if(t||!rt(e,36)&&!de(e,2)){this.tint.setHex(u(e,!!t));for(let r of[-1,1]){let i=k(e,ot(e,r,!!t)),a=t?.28:1;this.origins.setXYZW(n,i.x,i.y+(t?5.11:9.05),i.z,t?7:15);let o=Math.sin(i.yaw),s=Math.cos(i.yaw);t?this.axes.setXYZ(n,5.81*o,0,-5.81*s):this.axes.setXYZ(n,-r*.553*s,.167,-r*.553*o),this.colors.setXYZ(n,this.tint.r*a,this.tint.g*a,this.tint.b*a),n++}}}this.axes.needsUpdate=this.origins.needsUpdate=this.colors.needsUpdate=!0,this.geometry.instanceCount=n}render(e,t,n,r,i,a,o,s,c,l,u,d=0){this.locate(r),this.pass.setSize(Math.ceil(n.width*.34),Math.ceil(n.height*.34));let f=this.material.uniforms;f.uDepth.value=n.depthTexture,f.uTick.value=o,f.uDensity.value=(.18+.82*i)*(.46+Math.min(.8,a)*1.04+.208*d),f.uWet.value=a,this.cone.visible=!!c;let p=this.cone.material.uniforms;p.uSeat.value.copy(s.position),p.uEye.value.setFromMatrix4(s.matrixWorld),p.uHigh.value=Number(c===2),p.uShelter.value=j(r,18),this.wake.update(t,u,r,this.pass.width,this.pass.height,a,i,l,c),e.setRenderTarget(this.pass),e.render(this.scene,t)}dispose(){this.wake.dispose(),this.pass.dispose(),this.geometry.dispose(),this.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose(),this.shared.uNoise.value.dispose()}},_h=16,vh=class{previous=new H;sample=new nr;eye=new F;matrix=new H;direction=new F;inverse=new H;pos=new F;projected=new F;list=[];uniforms={uHistoryShift:{value:new nr},uTravel:{value:0},uToPrevious:{value:new H},uProjection:{value:new H},uUnproject:{value:new H},uUp:{value:new F},uMotionCount:{value:0},uBody:{value:Array.from({length:_h},()=>new I)},uBodyToPrevious:{value:Array.from({length:_h},()=>new H)},uWheel:{value:Array.from({length:_h},()=>new I)},uBounds:{value:Array.from({length:_h},()=>new I)}};update(e,t,n,r){let i=this.uniforms,a=e.projectionMatrix.elements,o=-a[8]*.5,s=-a[9]*.5;if(i.uHistoryShift.value.set(r?o-this.sample.x:0,r?s-this.sample.y:0),this.sample.set(o,s),this.pos.setFromMatrixPosition(e.matrixWorld),i.uTravel.value=r&&n>0?R.smoothstep(this.eye.distanceTo(this.pos),.035,.68):0,this.eye.copy(this.pos),this.matrix.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r||this.previous.copy(this.matrix),i.uToPrevious.value.multiplyMatrices(this.previous,e.matrixWorld),i.uProjection.value.copy(e.projectionMatrix),i.uUnproject.value.copy(e.projectionMatrixInverse),i.uUp.value.set(0,1,0).transformDirection(e.matrixWorldInverse),this.list.length=0,t)for(let e of t.poses.values())this.list.push(e);this.list.sort((e,t)=>e.distance-t.distance);let c=0;for(let a of this.list){let o=this.pos.setFromMatrixPosition(a.model).applyMatrix4(e.matrixWorldInverse);if(o.z>a.length*.55)continue;let s=this.projected.copy(o).applyMatrix4(e.projectionMatrix);if(Math.abs(s.x)>1+a.length/Math.max(.5,-o.z))continue;this.direction.setFromMatrixColumn(a.model,2).negate().transformDirection(e.matrixWorldInverse),i.uBounds.value[c].set(this.direction.x,this.direction.y,this.direction.z,a.length*.542),i.uBody.value[c].set(o.x,o.y,o.z,a.width*.57);let l=t?.previous.get(a.id),u=i.uBodyToPrevious.value[c],{axles:d,radius:f}=a.anchors,p=0;if(r&&n>0&&l?(this.inverse.copy(a.model).invert().multiply(e.matrixWorld),u.copy(this.previous).multiply(l.model).multiply(this.inverse),p=l.rotation-a.rotation):u.copy(i.uToPrevious.value),i.uWheel.value[c].set(d[0],d[1],f,p),++c>=_h)break}this.previous.copy(this.matrix),i.uMotionCount.value=c}},yh=`
  uniform sampler2D uScene,uDepth,uHistory,uOpaque;
  uniform mat4 uToPrevious,uProjection,uUnproject;
  uniform vec3 uUp;
  uniform vec2 uPixel,uHistoryShift;
  uniform float uHistoryWeight,uShutter,uPattern,uTravel;
  uniform int uSteps,uSamples,uMotionCount;
  uniform vec4 uBody[${_h}],uBounds[${_h}],uWheel[${_h}];
  uniform mat4 uBodyToPrevious[${_h}];
  varying vec2 vUv;
  float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
  float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
  float linearZ(float d){
    return uProjection[3][2]/(d*2.-1.+uProjection[2][2]);
  }
  vec3 point(vec2 uv,float z){
    vec4 p=uUnproject*vec4(uv*2.-1.,z*2.-1.,1.);
    return p.xyz/p.w;
  }
  vec2 wheelRadial=vec2(0.),wheelTangent=vec2(0.);
  float wheelArc=0.;
  // Project the wheel's radial and tangential axes into the image. Rotation
  // is evaluated about the moving hub, separately from the body's velocity.
  vec2 wheelAxis(vec3 v,vec3 p){
    vec4 projected=uProjection*vec4(v,0.);
    return (.5*projected.xy-(vUv-.5)*projected.w)/max(.1,-p.z);
  }
  void hub(vec3 p,vec3 forward,vec4 axle,vec4 body){
    vec3 up=normalize(uUp-dot(uUp,forward)*forward);
    vec3 right=cross(forward,up);
    // Evaluate the visible disc on a single plane. A gap between spokes
    // sees the hub or the brake rotor much deeper in the wheel well.
    float den=dot(right,p);
    if(abs(den)<.6||abs(axle.w)<.001)return;
    // Outer rim lies about 97 % of the way to the side of the car.
    float rim=body.w*(.485/.57);
    float plane=(dot(right,body.xyz)-sign(den)*rim)/den;
    if(abs(plane-1.)>.3)return;
    vec3 hit=p*plane-body.xyz;
    float z=-dot(hit,forward);
    vec2 polar=vec2(dot(up,hit)-axle.z,z-(z<0.?axle.x:axle.y));
    float size=length(polar)/axle.z;
    if(size>.99)return;
    wheelRadial=wheelAxis(polar.x*up-polar.y*forward,p*plane);
    wheelTangent=wheelAxis(-polar.y*up-polar.x*forward,p*plane);
    wheelArc=-axle.w*uShutter*(1.-smoothstep(.78,.99,size));
  }
  // HDR alpha above six marks the traffic layer, even at mixed MSAA
  // edges. Test it first to exclude wet asphalt beneath the bumper.
  vec4 lastClip(vec3 p,float tag){
    vec4 old=uToPrevious*vec4(p,1.);
    if(tag>6.&&p.z > -102.) {
      for(int i=0;i<${_h};i++){
        if(i>=uMotionCount)break;
        vec4 b=uBody[i], ext=uBounds[i];
        vec3 q=p-b.xyz;
        if(abs(q.z)>5.5)continue;
        if(abs(dot(q,ext.xyz))>ext.w)continue;
        if(abs(dot(q,cross(ext.xyz,uUp)))<=b.w && abs(dot(q,uUp)-1.2)<1.86){
          if(p.z> -34. && dot(q,uUp)<1.26)hub(p,ext.xyz,uWheel[i],b);
          return uBodyToPrevious[i]*vec4(p,1.);
        }
      }
    }
    return old;
  }
  // Compress narrow, subpixel emitters before filtering. The energy of
  // streetlights is already represented by a much broader lobe in the road.
  vec3 radianceAt(vec2 uv){
    vec4 c=texture2D(uScene,uv);
    float peak=max(c.r,max(c.g,c.b));
    return c.rgb*smoothstep(.53,.86,c.a)/(1.+peak*2.85);
  }
  // View-space ray marching. Analytic light streaks on the asphalt complement
  // reflected objects that leave the screen or disappear behind the dashboard.
  vec3 reflection(vec3 p,float wet,float rand){
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    if(dot(n,uUp)<.75)n=uUp;
    vec3 dir=reflect(normalize(p),n);
    if(dir.z>=-.05)return vec3(0.);
    vec3 start=p+n*.026;
    float previous=0.;
    float lengthLimit=min(72.,4.+length(p)*2.8);
    for(int i=0;i<22;i++) {
      if(i>=uSteps)break;
      float u=(float(i)+.5+.62*rand)/float(uSteps);
      float t=u*u*lengthLimit+.12;
      vec3 q=start+t*dir;
      vec4 clip=uProjection*vec4(q,1.);
      vec2 uv=clip.xy/clip.w*.5+.5;
      if(any(lessThan(uv,vec2(.001)))||any(greaterThan(uv,vec2(.999))))break;
      float gap=-q.z-linearZ(texture2D(uDepth,uv).r);
      if(gap>0. && gap<t-previous+.4){
        // One refinement materially reduces misses at tyres, columns and barriers.
        float middle=(previous+t)*.5;
        vec4 guess=uProjection*vec4(start+dir*middle,1.);
        vec2 st=.5+.5*guess.xy/guess.w;
        if(guess.w>linearZ(texture2D(uDepth,st).r))uv=st;
        vec2 radius=uPixel*vec2(1.15,2.1)*(1.36-.61*wet);
        uv+=radius*vec2(rand-.5,.2-rand);
        vec3 light=radianceAt(uv)*.32;
        light+=.17*(radianceAt(uv+radius*vec2(.82,.47))+
                    radianceAt(uv+radius*vec2(-.82,-.47))+
                    radianceAt(uv+radius*vec2(-.47,.82))+
                    radianceAt(uv+radius*vec2(.47,-.82)));
        float soft=smoothstep(.0,.08,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
        float fres=.065+.31*pow(1.-abs(dot(normalize(p),n)),4.);
        return light*soft*(1.-u)*wet*fres;
      }
      previous=t;
    }
    return vec3(0.);
  }
  void main(){
    vec4 center=texture2D(uScene,vUv);
    float z=texture2D(uDepth,vUv).r;
    vec3 p=point(vUv,z);
    // Keep the colour and depth used by bloom and metering. Hidden areas
    // of the road do not need an SSR ray or a long exposure behind the trim.
    if(texture2D(uOpaque,vUv).a>.9999){
      gl_FragColor=vec4(center.rgb,-p.z);
      return;
    }
    vec3 c=center.rgb;
    float rand=hash(gl_FragCoord.xy+vec2(uPattern,0.));

    vec4 last=lastClip(p,center.a);
    vec2 old=.5+.5*last.xy/max(.01,last.w)+uHistoryShift;
    vec2 movement=vUv-old;
    float len=length(movement);
    float pixels=length(movement/uPixel);
    // At rest history accumulates independent jitter samples. At speed
    // use the actual pixel centre as the weight of the previous image fades.
    vec2 shiftUV=-.5*uProjection[2].xy;
    vec2 baseUV=vUv+shiftUV*smoothstep(.15,1.58,pixels);
    if(uHistoryWeight>0.&&pixels>.15)c=texture2D(uScene,baseUV).rgb;
    float reach=uShutter*clamp(last.w/max(-p.z,.08),.53,1.56);
    float smear=pixels*reach;
    vec2 delta=movement*reach;
    float front=-p.z;
    // A stay or a post can cover the sky for just part of the shutter.
    // Probe on either side along the local epipolar line. The translational
    // part of image velocity is linear in inverse depth.
    if(uSamples>4&&uShutter>.0&&center.a<6.&&front>4.5){
      vec4 shift=uToPrevious[3];
      vec2 translation=uShutter*((vUv-uHistoryShift-.5)*shift.w-.5*shift.xy);
      if(length(translation/uPixel)>11.){
        vec2 ray=translation*.006;
        float z1=min(texture2D(uDepth,vUv+ray).r,texture2D(uDepth,vUv-ray).r);
        float z2=min(texture2D(uDepth,vUv+ray*4.4).r,texture2D(uDepth,vUv-ray*4.4).r);
        float nearZ=linearZ(min(z1,z2));
        if(nearZ<front*.83){
          front=max(1.,nearZ);
          delta+=translation*(1./front+1./p.z);
          smear=length(delta/uPixel);
        }
      }
    }
    float spinPixels=abs(wheelArc)*length(wheelTangent/uPixel);
    smear=max(smear,spinPixels);
    if(spinPixels>.25)baseUV=vUv+shiftUV;
    if(uSamples>1&&smear>.53){
      delta*=min(1.,.112/max(.0001,length(delta)));
      float weight=mix(.66,.09,smoothstep(.32,4.,smear));
      vec3 sum=c*weight;
      int count=min(20,uSamples+min(2*uSamples,int(smear*.46)));
      for(int i=0;i<20;i++){
        if(i>=count)break;
        float f=(float(i)+.5+.38*(rand-.5))/float(count)-.5;
        vec2 st=baseUV+delta*f;
        if(spinPixels>.25){
          float arc=f*wheelArc;
          st+=wheelRadial*(cos(arc)-1.)+wheelTangent*sin(arc);
        }
        float d=linearZ(texture2D(uDepth,st).r);
        vec4 tap=texture2D(uScene,st);
        float depthError=(d+p.z)/max(1.,-p.z);
        float w=1.-.57*smoothstep(.046,.22,-depthError);
        if(front< -p.z*.83){
          float coverage=1.-smoothstep(1.09,1.35,d/front);
          if(tap.a>6.)coverage*=.44;
          sum+=mix(c,tap.rgb,coverage);weight+=1.;
        }else{
          sum+=tap.rgb*w;weight+=w;
        }
      }
      c=sum/weight;
    }
    if(uSteps>0&&center.a>.071&&center.a<.5&&p.z> -43.)
      c+=reflection(p,(center.a-.055)*2.381,rand);
    if(uHistoryWeight>0.&&all(greaterThan(old,vec2(0.)))&&all(lessThan(old,vec2(1.)))){
      vec4 history=texture2D(uHistory,old);
      vec3 l=texture2D(uScene,vUv-vec2(uPixel.x,0.)).rgb;
      vec3 r=texture2D(uScene,vUv+vec2(uPixel.x,0.)).rgb;
      vec3 b=texture2D(uScene,vUv-vec2(0.,uPixel.y)).rgb;
      vec3 a=texture2D(uScene,vUv+vec2(0.,uPixel.y)).rgb;
      vec3 low=min(c,min(min(l,r),min(b,a))),hi=max(c,max(max(l,r),max(b,a)));
      float error=abs(history.a-last.w)/max(1.,last.w);
      float agree=1.-smoothstep(.012,.139,error);
      vec3 range=hi-low;
      bool road=center.a>.045&&center.a<.5;
      vec3 pad=vec3(.0019)+(road?min(vec3(.016),c*.19):min(vec3(.006),range*.05));
      vec3 oldRGB=clamp(history.rgb,low-pad,hi+pad);
      float travel=smoothstep(.003,.036,len);
      // Jitter can switch depth between a subpixel cable and the sky.
      // Keep coverage across subpixel motion, then tighten depth rejection
      // when a moving car exposes an unrelated part of the background.
      float stable=1.-smoothstep(.05,1.03,pixels);
      float silhouette=1.-smoothstep(.19,2.38,pixels);
      float share=max(agree,silhouette)*mix(uHistoryWeight,.955,stable)*(1.-.914*smoothstep(.095,1.98,pixels));
      float jump=abs(lum(c)-lum(history.rgb));
      share*=1.-.28*smoothstep(.13,.74,jump)*travel;
      if(uShutter>0.)share*=1.-.46*smoothstep(.34,2.,smear);
      share*=1.-.84*uTravel;
      if(road)share=max(share,agree*.34);
      share*=1.-smoothstep(.0,1.6,spinPixels);
      // Use a perceptual weighting for supersamples of high intensity signs.
      vec3 resolved=mix(sqrt(max(c,vec3(.0))),sqrt(max(oldRGB,vec3(.0))),share);
      c=mix(mix(c,oldRGB,share),resolved*resolved,.74);
    }
    gl_FragColor=vec4(c,-p.z);
  }
`,bh=[9,5],xh=`
  uniform sampler2D uImage,uCabin,uScatter;
  void main(){
    vec2 grid=vec2(${bh[0]}.,${bh[1]}.)*4.;
    vec2 tile=floor(gl_FragCoord.xy)*4.;
    vec3 sum=vec3(0.);
    for(int y=0;y<4;y++)for(int x=0;x<4;x++){
      vec2 cell=tile+vec2(float(x),float(y));
      vec2 jitter=fract(mat2(.32,.748,.731,.221)*cell)-.5;
      vec2 pos=(cell+.5+.79*jitter)/grid-.5;
      vec2 uv=vec2(.5,.573)+pos*vec2(.884,.638);
      vec4 air=texture2D(uScatter,uv);
      vec3 rgb=texture2D(uImage,uv).rgb*(1.-air.a)+air.rgb;
      float y709=dot(rgb,vec3(.2126,.7152,.0722));
      float cabin=texture2D(uCabin,uv).a;
      float centre=1./(1.+6.*dot(pos,pos));
      // Do not leak HDR emitters across a sub-pixel roof or pillar edge.
      float w=centre*(1.-step(.001,cabin));
      sum+=vec3(log(clamp(y709,.0045,.63))*w,w,centre);
    }
    gl_FragColor=vec4(sum,1.);
  }`,Sh=`
  uniform sampler2D uSpots,uOld;
  uniform float uDelta,uReset;
  void main(){
    vec3 total=vec3(0.);
    for(int y=0;y<${bh[1]};y++)for(int x=0;x<${bh[0]};x++)
      total+=texelFetch(uSpots,ivec2(x,y),0).rgb;
    float mean=exp(total.x/max(total.y,.001));
    float target=clamp(pow(.042/mean,.335),${le.minExposure},${le.maxExposure});
    vec2 saved=texture2D(uOld,vec2(.5)).rg;
    float old=uReset>.5?1.:saved.r+saved.g;
    float available=smoothstep(.058,.24,total.y/total.z);
    float rate=target>old?1.26:3.85;
    float exposure=mix(old,target,max(uReset,1.-exp(-uDelta*rate))*available);
    // Keep the remaining fraction in a second half-float. At 144 Hz the
    // last increments are often too small to change the rounded first value.
    float hi=floor(exposure*1024.+.5)/1024.;
    gl_FragColor=vec4(hi,exposure-hi,target,available);
  }`,Ch=`
  varying vec2 vUv;
  uniform sampler2D uImage,uCabin,uCabinZ,uGlow,uScatter,uExposure;
  uniform bool uChase;
  uniform float uEV,uLate,uShadows,uBloom,uFocus,uFrame;
  uniform vec2 uCabinPixel,uPixel;
  uniform int uAO;
  float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
  float eyeZ(vec2 uv){return .168/(8.-7.979*texture2D(uCabinZ,uv).r);}
  ${sh}
  float shadow(vec2 uv){
    if(uAO==0)return 1.;
    float z=eyeZ(uv);
    if(z>2.)return 1.;
    float phi=noise(gl_FragCoord.xy)*6.283;
    vec2 dir=vec2(cos(phi),sin(phi));
    float ao=0.;
    float r=.031/max(.24,z);
    for(int i=0;i<10;i++){
      if(i>=uAO)break;
      float f=(float(i)+1.)/float(uAO);
      vec2 sampleUV=uv+dir*vec2(uCabinPixel.x/uCabinPixel.y,1.)*r*f;
      float delta=z-eyeZ(sampleUV);
      ao+=smoothstep(.002+f*.004,.02+f*.015,delta)*(1.-smoothstep(.03,.143,delta));
      dir=mat2(-.737,-.676,.676,-.737)*dir;
    }
    return 1.-min(.46,ao*.94/float(uAO));
  }
  // Reconstruct details on road signs and exposed car edges without
  // sharpening droplet distortions or the independent instrument layer.
  vec3 optics(vec2 st){
    vec3 c=texture2D(uImage,st).rgb;
    if(uAO==0)return c;
    vec2 h=vec2(uPixel.x*.94,0.),v=vec2(0.,uPixel.y*.94);
    vec3 l=texture2D(uImage,st-h).rgb,r=texture2D(uImage,st+h).rgb;
    vec3 t=texture2D(uImage,st-v).rgb,b=texture2D(uImage,st+v).rgb;
    vec3 low=min(c,min(min(l,r),min(t,b)));
    vec3 high=max(c,max(max(l,r),max(t,b)));
    vec3 avg=(l+r+t+b)*.25;
    vec3 sharpened=c+(c-avg)*.255;
    float contrast=dot((high-low)/(high+.042),vec3(.2126,.7152,.0722));
    vec3 detail=clamp(sharpened,low,high);
    float edge=smoothstep(.215,.71,contrast);
    vec3 horizontal=l+r,vertical=t+b;
    float alongH=length(horizontal-2.*c),alongV=length(vertical-2.*c);
    vec3 closest=mix(horizontal,vertical,step(alongV,alongH))*.5;
    vec3 result=mix(detail,mix(mix(c,avg,.25),closest,.33),edge);
    // Lateral colour at steep angles. The lens centre and the instruments
    // are unaffected. Reuse the four samples of the reconstruction filter.
    vec2 d=st-.5;
    vec2 radius=d*dot(d,d)*1.46;
    vec3 red=abs(radius.x)*(radius.x>0.?r:l)+abs(radius.y)*(radius.y>0.?b:t);
    vec3 blue=abs(radius.x)*(radius.x>0.?l:r)+abs(radius.y)*(radius.y>0.?t:b);
    float amount=abs(radius.x)+abs(radius.y);
    result.rb=result.rb*(1.-amount)+vec2(red.r,blue.b);
    return result;
  }
  vec3 halo(vec2 uv){
    if(uBloom<.5)return vec3(0.);
    vec3 a=textureLod(uGlow,uv,1.0).rgb*.134;
    vec3 b=textureLod(uGlow,uv,2.15).rgb*.224;
    vec3 c=textureLod(uGlow,uv,3.8).rgb*.35;
    return (a+b+c)*(.58+uBloom*.13);
  }
  // Diffraction in the microscopic ridges left by the two rubber blades.
  // Brightness comes from the actual HDR image, including vehicle lamps.
  vec3 veil(vec2 uv,vec3 glow,float glint){
    if(uBloom<.5||residue.z<.002)return vec3(.26,.31,.36)*glint;
    vec2 a=uv+residue.xy*.016,b=uv-residue.xy*.016;
    vec3 smear=(textureLod(uGlow,a,1.4).rgb+textureLod(uGlow,b,1.4).rgb)*.5;
    vec3 broad=textureLod(uGlow,uv,4.65).rgb;
    float coat=min(1.,residue.z);
    vec3 colour=min(vec3(4.5),glow*6.4+smear*3.1+broad*10.8);
    vec3 light=vec3(.158,.191,.24)+colour;
    vec3 shine=vec3(0.);
    if(microBlur>.01){
      vec3 nearby=textureLod(uGlow,uv+sprayRay*.037,1.82).rgb;
      vec3 distant=textureLod(uGlow,uv-sprayRay*.068,2.73).rgb;
      vec3 energy=nearby*.66+distant*1.42;
      float peak=max(energy.r,max(energy.g,energy.b));
      shine=microBlur*energy/(1.+5.34*peak);
    }
    return light*glint+coat*(smear*.062+broad*.097)+shine;
  }
  // The curved rim catches sources outside the few pixels covered by
  // the drop. The colour and position come from the real HDR highlights.
  vec3 caustic(vec2 uv,vec2 offset){
    if(wetLens<.032||uBloom<.5)return vec3(0.);
    vec3 transmitted=vec3(0.);
    if(dropRay.z>.001){
      vec2 reach=dropRay.xy-uv;
      float spread=clamp(length(reach)*3.,0.,1.);
      vec3 sharp=textureLod(uGlow,dropRay.xy,3.55+1.34*spread).rgb;
      vec3 broad=textureLod(uGlow,uv+.55*reach,4.65+.78*spread).rgb;
      vec3 energy=sharp*1.14+broad*2.07;
      float peak=max(energy.r,max(energy.g,energy.b));
      transmitted=dropRay.z*energy/(1.+17.*peak);
    }
    vec3 caustics=textureLod(uGlow,uv+offset*4.92,2.1).rgb;
    caustics+=textureLod(uGlow,uv-offset*2.73,2.86).rgb*.72;
    return transmitted+min(vec3(.71),caustics)*wetLens*.61;
  }
  // Scattering across the fresh ridges widens the image of a traffic
  // light for a fraction of a second. Avoid sharpening through the film.
  vec3 throughGlass(vec2 st){
    if(residualBlur<.01)return optics(st);
    vec3 mainRay=texture2D(uImage,st).rgb;
    vec2 axis=vec2(residue.y*uGlassState.w,-residue.x/uGlassState.w);
    vec2 stepUV=axis*(.00085+.0047*residualBlur+.0016*microBlur);
    vec3 diffuse=texture2D(uImage,st+stepUV).rgb+texture2D(uImage,st-stepUV).rgb;
    vec2 across=vec2(-stepUV.y*uGlassState.w,stepUV.x/uGlassState.w);
    vec2 outer=mix(2.42*stepUV,across*1.14,smoothstep(.0,.34,microBlur));
    diffuse+=.49*(texture2D(uImage,st+outer).rgb+texture2D(uImage,st-outer).rgb);
    return mix(mainRay,min(vec3(2.),diffuse/2.98),residualBlur*.71);
  }
  // The lens is focused on the road. Integrate the image arriving
  // through the different surface normals seen across the entrance
  // pupil. A single UV lookup tears thin poles into the surrounding sky.
  vec3 pupil(vec2 uv,inout vec3 wet){
    vec2 st=uv+wet.xy;
    if(aperture.y<=0.)return throughGlass(st);
    vec2 scale=vec2(uGlassState.w,1.);
    vec2 direct=st-centreTap.xy*scale;
    vec3 sum=texture2D(uImage,st).rgb*(1.-min(.59,centreTap.z));
    vec3 reference=sum;
    vec4 field=centreTap;
    // High uses a centre sample and a ring. Higher presets split
    // the ring into two staggered radii to cover the disk more evenly.
    int n=uAO>4?8:4;
    vec2 ray=n>4?vec2(.536,.220):vec2(.630,.424);
    for(int i=0;i<8;i++){
      if(i>=n)break;
      if(i==4)ray=vec2(.312,.748);
      vec4 tap=texture2D(uStrikes,uv+aperture*ray);
      ray=vec2(-ray.y,ray.x);
      vec2 incident=direct+tap.xy*scale;
      sum+=texture2D(uImage,incident).rgb*(1.-min(.59,tap.z));
      field+=tap;
    }
    float weight=1./float(n+1);
    float covered=smoothstep(.002,.105,centreTap.z);
    field=mix(centreTap,field*weight,covered);
    wet.xy+=(field.xy-centreTap.xy)*scale;
    wet.z+=min(.54,field.w)-min(.54,centreTap.w);
    wetLens=min(1.,field.z*2.35);
    return mix(reference,sum*weight,covered);
  }
  // Faint scattering by fine scratches across a wiper stroke. Only
  // exposed emitters illuminate the marks, even with no rain falling.
  vec3 filmLight(vec2 uv,vec3 glow){
    if(wear.z+wear.w<.001)return vec3(0.);
    vec3 wide=textureLod(uGlow,uv,4.65).rgb;
    vec3 diffuse=glow*.24+wide*3.1;
    vec2 offset=wear.xy*.026;
    vec3 across=textureLod(uGlow,uv-offset,2.4).rgb+textureLod(uGlow,uv+offset,2.4).rgb;
    return min(vec3(.39),wear.z*diffuse*1.44+wear.w*(diffuse*.41+across*.46));
  }
  float grain(vec2 p){
    // Mostly luminance noise. Decorrelate adjacent pixels and leave some
    // persistent fixed-pattern noise without introducing visible columns.
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787)+vec3(.2,.07,.39)*mod(uFrame,73.));
    h+=dot(h,h.yzx+19.19);
    vec3 v=fract((h.xxy+h.yzz)*h.zyx);
    return dot(v-.5,vec3(.66,.32,.49))+.18*(noise(p)-.5);
  }
  void main(){
    vec2 uv=vUv;
    vec4 inside=uChase?vec4(0.):cabinExposure(texture2D(uCabin,uv),uv);
    float adapted=texture2D(uExposure,vec2(.5)).r;
    vec3 light=vec3(0.);
    if(uChase){
      vec4 air=texture2D(uScatter,uv);
      vec3 outside=(optics(uv)+halo(uv))*(1.-air.a)+air.rgb;
      light=outside*adapted*mix(vec3(1.),vec3(.724,.784,.872),uLate);
    }else if(inside.a<.9999){
      vec3 weather=wetGlass(uv);
      vec3 road=pupil(uv,weather);
      vec2 st=uv+weather.xy;
      vec4 air=texture2D(uScatter,st);
      vec3 outside=road*glassTransmission*(1.-air.a);
      vec3 glow=halo(st)*(1.-air.a)+air.rgb;
      outside+=veil(st,glow,weather.z)+filmLight(st,glow)+caustic(uv,weather.xy)+dropLight+glow;
      outside*=mix(vec3(1.),vec3(.724,.784,.872),uLate);
      outside+=cabinReflection*(1.-uFocus);
      light=outside*(1.-inside.a)*adapted;
    }
    if(inside.a>.0001){
      light+=inside.rgb*shadow(uv)*mix(1.,adapted,.37);
    }
    // Scatter and colour response are applied to the image as a whole, not to
    // individual textures. Black point control only influences dim surfaces.
    float falloff=dot(uv-.5,uv-.5);
    float y=dot(light,vec3(.2126,.7152,.0722));
    light=mix(vec3(y),light,.947);
    light*=vec3(1.015,1.,.992)*mix(vec3(.94,.985,1.063),vec3(1.),smoothstep(.005,.145,y));
    light*=exp2(uEV+(1.-uShadows)*1.78*(1.-smoothstep(.005,.18,y)));
    light*=1.-1.03*falloff*falloff-.22*falloff;
    light*=1.-.087*(1.-smoothstep(.004,.086,y))*(1.-.55*uFocus);
    gl_FragColor=vec4(max(light,vec3(0.)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float iso=.011+.012*smoothstep(.002,.06,y);
    iso*=1.-.67*smoothstep(.14,.81,y);
    gl_FragColor.rgb+=vec3(grain(gl_FragCoord.xy)*iso*(1.-.62*uFocus));
  }
`,wh=`
  varying vec2 vUv;
  void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function Th(e,t,n=!1){return new L({vertexShader:wh,fragmentShader:e,uniforms:t,depthWrite:!1,depthTest:!1,toneMapped:n})}function Eh(e=!1,t=!1){let n=new Et(1,1,{type:tn,depthBuffer:e,stencilBuffer:!1,minFilter:t?_r:xt,generateMipmaps:t});return e&&(n.depthTexture=new dn(1,1,rr)),n}var eg=class{shutter=new rh;world=Eh(!0);scatter=new gh;cabin=Eh(!0);history=[Eh(),Eh()];meters=[Eh(),Eh()];bright=Eh(!1,!0);index=0;valid=!1;meterValid=!1;motion=new vh;quad=new wr;resolve=Th(yh,{...this.motion.uniforms,uOpaque:{value:this.cabin.texture},uScene:{value:this.world.texture},uDepth:{value:this.world.depthTexture},uHistory:{value:null},uPixel:{value:new nr},uPattern:{value:0},uHistoryWeight:{value:0},uShutter:{value:0},uSteps:{value:0},uSamples:{value:0}});spots=Eh();photometry=Th(xh,{uImage:{value:null},uCabin:{value:this.cabin.texture},uScatter:{value:this.scatter.pass.texture}});meter=Th(Sh,{uSpots:{value:this.spots.texture},uOld:{value:null},uDelta:{value:0},uReset:{value:1}});threshold=Th(`
  varying vec2 vUv;
  uniform sampler2D uImage,uCabin;
  uniform vec2 uPixel;
  vec3 collect(vec2 ofs){
    vec2 uv=vUv+ofs*uPixel;
    vec3 rgb=texture2D(uImage,uv).rgb*(1.-texture2D(uCabin,uv).a);
    float l=max(rgb.g,max(rgb.r,rgb.b));
    return min(rgb,vec3(3.2))*smoothstep(.38,1.39,l);
  }
  void main(){
    vec3 color=collect(vec2(-1.,1.))+collect(vec2(1.,1.))+collect(vec2(-1.,-1.))+collect(vec2(1.,-1.));
    gl_FragColor=vec4(color*.25,1.);
  }`,{uImage:{value:null},uCabin:{value:this.cabin.texture},uPixel:this.resolve.uniforms.uPixel});final;constructor(e,t={}){this.spots.setSize(...bh),this.final=Th(e+Ch,{...t,...this.shutter.uniforms,uScatter:{value:this.scatter.pass.texture},uCabin:{value:this.cabin.texture},uCabinZ:{value:this.cabin.depthTexture},uImage:{value:null},uExposure:{value:null},uGlow:{value:this.bright.texture},uChase:{value:!1},uEV:{value:0},uLate:{value:0},uShadows:{value:1},uBloom:{value:0},uAO:{value:0},uFocus:{value:0},uFrame:{value:0},uPixel:this.resolve.uniforms.uPixel,uCabinPixel:{value:new nr}},!0)}resize(e,t,n,r,i){let a=xi[n].resolution*r,o=Math.round(e*a),s=Math.round(t*a),c=n<2?0:i===2||n>=3&&i!==0?4:2,l=n>=3||n===2&&r>=.92&&e*t<=24e5?c:0;this.world.samples!==l&&(this.world.dispose(),this.world.samples=l),this.world.setSize(o,s),this.cabin.samples!==c&&(this.cabin.dispose(),this.cabin.samples=c),this.cabin.setSize(e,t);for(let e of this.history)e.setSize(o,s);this.bright.setSize(Math.ceil(o/4),Math.ceil(s/4)),this.final.uniforms.uCabinPixel.value.set(1/e,1/t),this.resolve.uniforms.uPixel.value.set(1/o,1/s),this.valid=!1}reset(){this.valid=this.meterValid=!1,this.shutter.reset()}render(e,t,n,r,i,a,o,s=!1){let c=xi[n.quality],l=this.index,u=1-l;this.index=u;let d=this.history[u],f=(t,n)=>{this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)};this.motion.update(t,r,a,this.valid);let p=this.resolve.uniforms;p.uHistory.value=this.history[l].texture,p.uPattern.value=(p.uPattern.value+1.37)%32,p.uHistoryWeight.value=this.valid&&n.quality>0?.812:0,p.uShutter.value=this.valid&&a>0?Math.min(.68,.006/Math.max(.003,i)):0,p.uSteps.value=c.ssr,p.uSamples.value=c.blur,f(this.resolve,d),this.photometry.uniforms.uImage.value=d.texture,f(this.photometry,this.spots);let m=this.meter.uniforms;m.uOld.value=this.meters[l].texture,m.uDelta.value=i,m.uReset.value=+!this.meterValid,f(this.meter,this.meters[u]),c.bloom&&(this.threshold.uniforms.uImage.value=d.texture,f(this.threshold,this.bright));let h=this.final.uniforms;h.uChase.value=s,h.uExposure.value=this.meters[u].texture,h.uImage.value=d.texture,h.uLate.value+=(Number(n.hour===1)-h.uLate.value)*(1-Math.exp(-i*3)),h.uEV.value=n.exposure,h.uShadows.value=n.contrast,h.uBloom.value=c.bloom,h.uAO.value=c.ao,h.uFocus.value=Number(o),h.uFrame.value+=1,f(this.final,null),this.valid=this.meterValid=!0}dispose(){for(let e of[this.world,this.cabin,this.bright,this.spots,...this.history,...this.meters])e.dispose();for(let e of[this.resolve,this.photometry,this.meter,this.threshold,this.final])e.dispose();this.quad.dispose(),this.scatter.dispose()}},tg=[[0,-.1667],[-.25,.1667],[.25,-.3889],[-.375,-.0556],[.125,.2778],[-.125,-.2778],[.375,.0556],[-.4375,.3889]],ng=class{gpu=new cr({alpha:!1,antialias:!1});world=new hr;cabin=new hr;driver=new gd;headlights=new ud;rain=new cp(this.world,this.headlights);windshield=new ip(this.cabin);footwell=new z(new pn(1.43,1.32).rotateX(-Math.PI/2).translate(0,.89,-.08),new L({uniforms:{eye:this.windshield.uniforms.uGlassEye,lens:this.windshield.uniforms.uGlassView},colorWrite:!1,vertexShader:`
        uniform vec3 eye;
        uniform mat3 lens;
        void main(){
          vec3 clip=lens*(position-eye);
          gl_Position=vec4(clip.xy,-.98*clip.z,clip.z);
        }`,fragmentShader:`void main(){gl_FragColor=vec4(0.);}`}));mirrors=new _m(this.cabin,this.world);glass=new dp;pavement=new Em;traffic;screenGlass;post;scale=1;idle=!1;power=-1;quality=-1;jitter=0;sum=0;frames=0;delay=2;stable=0;width=0;height=0;constructor(){let e=this.gpu;if(!e.extensions.has(`EXT_color_buffer_float`))throw Error(`Для HDR потребуется WebGL 2 с расширением EXT_color_buffer_float.`);e.shadowMap.enabled=!0,e.shadowMap.type=1,e.toneMapping=4,e.toneMappingExposure=le.baseExposure,e.info.autoReset=!1,this.footwell.name=`Салон · отсечение под панелью`,this.footwell.visible=this.footwell.frustumCulled=!1,this.footwell.renderOrder=-1e3,this.world.add(this.footwell),this.world.matrixWorldAutoUpdate=!1,e.setClearColor(0,0),document.body.prepend(e.domElement),e.domElement.addEventListener(`webglcontextrestored`,()=>location.reload()),this.post=new eg(hp,{...this.windshield.uniforms,...this.glass.uniforms}),this.post.scatter.headlights(this.headlights.uniforms)}resize(e,t){let n=vi[t===1&&e>2?2:t].pixels,r=Math.min(1.7,devicePixelRatio,Math.sqrt(n/(innerWidth*innerHeight)));this.width=Math.max(2,Math.floor(innerWidth*r)),this.height=Math.max(2,Math.floor(innerHeight*r)),this.gpu.setSize(this.width,this.height,!1),this.driver.resize(this.width,this.height),this.post.resize(this.width,this.height,e,this.scale,t),this.power=t,this.quality=e}reset(){this.driver.reset(),this.windshield.reset(),this.post.reset(),this.glass.reset(),this.pavement.tracks.reset(),this.mirrors.reset(),this.traffic?.probe.reset(),this.delay=1}budget(e,t){if(t.quality!==this.quality||t.power!==this.power||!t.dynamic&&this.scale!==1){this.scale=1,this.sum=this.frames=this.stable=0,this.delay=1.5,this.resize(t.quality,t.power);return}if(!t.dynamic||this.idle||e>.12)return;if(this.delay>0){this.delay-=e;return}if(this.sum+=e,this.frames++,this.sum<1.6)return;let n=vi[t.power].fps||60,r=this.frames/this.sum*60/n,i=this.scale;r<53.7?(this.scale=Math.max(.56,this.scale-(r<42?.16:.08)),this.stable=0):r>=59.3&&++this.stable>=3?(this.scale=Math.min(1,this.scale+.04),this.stable=0):r<58.5&&(this.stable=0),this.frames=this.sum=0,i!==this.scale&&(this.scale=Math.round(this.scale*100)/100,this.post.resize(this.width,this.height,this.quality,this.scale,this.power),this.delay=.65)}jitterAmplitude(e){return 1.65*(1-(this.post.world.samples>1?.78:.4)*R.smoothstep(e,.1,.59))}render(e,t,n,r,i,a,o=[1,1,.48,.28][e.hour],s=di[e.weather].wet,c=1,l=n,u=mi(e.weather,i.s,l),d){let{s:f,speed:p,lateralSpeed:m,yawRate:h}=i;this.budget(t,e);let{gpu:g,post:_,driver:v}=this,{world:y,local:b}=d??v;g.info.reset(),this.world.updateMatrixWorld(),this.headlights.render(g,this.world,y,b,e.quality,c),this.rain.update(f,u,o,e.quality,_.world.height,this.headlights,c,p,r,m),this.traffic?.probe.update(g,this.world,f,l,p,e.quality,o),d||this.mirrors.update(g,b,y,n,e.quality,this.scale,s,o,f,p,a,r,this.traffic?.frames,u),d||this.screenGlass?.render(g,this.cabin,b,this.world,y,e.quality,n,v.close,t),this.pavement.render(g,this.world,y,f,s,e.quality,this.scale);let[x,S]=tg[this.jitter++%8];if(e.quality>0){let e=y.projectionMatrix.elements,t=this.jitterAmplitude(Math.abs(p)*r);e[8]=(x+.0546875)*t/_.world.width,e[9]=S*t/_.world.height,y.projectionMatrixInverse.copy(y.projectionMatrix).invert()}this.traffic?.occupants.project(g,y,_.world,e.quality);try{this.footwell.visible=!d,g.setRenderTarget(_.world),g.render(this.world,y)}finally{this.footwell.visible=!1,this.pavement.end(),this.traffic?.occupants.end()}_.scatter.render(g,y,_.world,f,o,s,l,b,c,e.quality,a,u),g.setRenderTarget(_.cabin),d?g.clear():g.render(this.cabin,b),g.setRenderTarget(null),d||(this.glass.update(g,this.cabin,b,e.quality,n,v.close),this.windshield.illuminate(f,this.headlights.uniforms.uBeamView.value,m,h),this.windshield.expose(g,b,_.cabin.height),_.shutter.update(b,r,e.quality>=2&&!v.close,e.hands)),_.render(g,y,e,this.traffic?.frames,t,r,v.close,!!d),e.quality>0&&y.updateProjectionMatrix()}},rg=96,ig=`
  uniform vec4 uWeather;
  uniform float uHaze;
  attribute vec4 front;
  attribute vec4 rear;
  attribute vec4 style;
  varying vec2 uvLight;
  varying vec3 tint;
  varying vec2 effect;

  void main() {
    // Each instance consists of four lenses, the cones on the road and
    // a contact shadow. They share the exact transform of the vehicle.
    float part = abs(position.z);
    vec3 eye = transpose(mat3(instanceMatrix)) * (cameraPosition - instanceMatrix[3].xyz);
    float d = max(.01, length(eye));
    float wet = uWeather.y;
    uvLight = position.xy;
    tint = mix(vec3(1.,.823,.614), vec3(.697,.847,1.), style.y);
    float intensity = style.x;
    vec4 view;
    if (part < 2.5) {
      bool stop = part > 1.5;
      vec3 bulb = stop ? rear.xyz : front.xyz;
      bulb.x *= sign(position.z);
      vec3 normal = normalize(vec3(.32*sign(position.z), .035, sign(bulb.z)));
      float facing = smoothstep(-.12,.84,dot(normal,eye/d));
      if (stop) tint = vec3(1.,.013,.003);
      intensity *= facing * style.z * (stop ? .73 + 1.8*style.w : 1.67) * (.54+.46*uWeather.x);
      intensity *= exp(-uHaze*d*1.52);
      float diameter = (stop ? 1.32 : 2.52) + min(4.4, d*.014);
      view = viewMatrix * (instanceMatrix * vec4(bulb,1.));
      view.xyz *= 1. - min(.22,.064+d*.004)/d;
      view.xy += position.xy * diameter * .5 * step(.001,intensity);
    } else {
      vec3 p;
      float z = .5 + .5 * position.y;
      if (part < 3.5) {
        // Headlight spill. A cut-off and a pair of diffuse lobes become
        // a wider double reflection on the wet surface.
        uvLight.y = z;
        p = vec3(position.x*(1.9+1.53*z),.056,front.z-z*14.);
        intensity *= (.55+wet*.45) * .26;
      } else if (part < 4.5) {
        p = vec3(position.x*front.w*.68, .029, -position.y*rear.w*.61);
        intensity *= .76;
      } else {
        p = vec3(position.x*1.54, .046, rear.z+.17+z*4.3);
        uvLight.y = z;
        tint = vec3(1.,.016,.005);
        intensity *= (.117+.14*style.w)*wet;
      }
      intensity *= 1.-smoothstep(68.,118.,d);
      view = viewMatrix * (instanceMatrix * vec4(p*step(.0001,intensity),1.));
    }
    effect = vec2(part,intensity);
    gl_Position = projectionMatrix * view;
  }
`,ag=`
  varying vec2 uvLight;
  varying vec3 tint;
  varying vec2 effect;
  void main() {
    vec2 p = uvLight;
    float part = effect.x;
    float intensity = effect.y;
    if (part < 2.5) {
      float rr = dot(p,p);
      float glow = .058*exp(-6.*rr) + .18*exp(-36.*rr) + .35*exp(-136.*rr);
      float star = .075*exp(-abs(p.y)*105.-p.x*p.x*5.);
      float lens = 1.45*exp(-p.x*p.x*174.-p.y*p.y*760.);
      gl_FragColor = vec4(tint*(glow+star+lens)*intensity,0.);
    } else if (part > 3.5 && part < 4.5) {
      vec2 edge = 1.-smoothstep(vec2(.38,.60),vec2(.98),abs(p));
      gl_FragColor = vec4(vec3(.001)*intensity,edge.x*edge.y*intensity);
    } else {
      float x = abs(p.x)-mix(.36,.22,p.y);
      float area = exp(-x*x*15.)*(1.-smoothstep(.42,.97,abs(p.x)));
      float falloff = exp(-2.2*p.y)*smoothstep(0.,.11,p.y)*(1.-smoothstep(.63,1.,p.y));
      gl_FragColor = vec4(tint*area*falloff*intensity,0.);
    }
  }
`;function og(e){return new U(new Float32Array(rg*e),e).setUsage(P)}var sg=class{head=og(4);tail=og(4);style=og(4);mesh;constructor(e){let t=new bn,n=[],r=[];for(let e of[4,3,5,-1,1,-2,2]){let t=n.length/3;n.push(-1,-1,e,1,-1,e,1,1,e,-1,1,e),r.push(t,t+1,t+2,t,t+2,t+3)}t.setAttribute(`position`,new B(n,3)),t.setIndex(r),t.setAttribute(`front`,this.head),t.setAttribute(`rear`,this.tail),t.setAttribute(`style`,this.style);let i=new L({vertexShader:ig,fragmentShader:ag,uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205});this.mesh=new en(t,i,rg),this.mesh.name=`Встречные фары`,this.mesh.renderOrder=2,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(P),this.mesh.count=0}add(e,t,n,r,i,a,o,s){let{head:c,tail:l}=t,u=this.mesh.count++;this.mesh.setMatrixAt(u,e),this.head.setXYZW(u,c[0],c[1],c[2],n),this.tail.setXYZW(u,l[0],l[1],l[2],r),this.style.setXYZW(u,i,a,o,s)}commit(){this.mesh.visible=this.mesh.count>0,this.mesh.visible&&(this.mesh.instanceMatrix.needsUpdate=this.head.needsUpdate=this.tail.needsUpdate=this.style.needsUpdate=!0)}dispose(){this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},cg=`

  // Rivets on both sides of the lap joint. The coordinates stay relative to
  // a six-metre length, retaining millimetre detail near the end of the road.
  vec3 railBolts(vec2 p,float d){
    float z=abs(p.x),y=p.y;
    float atPost=min(z,3.-z);
    vec2 strap=vec2(min(abs(z-2.925),abs(z-2.784)),abs(abs(y-.595)-.087));
    float radius=min(length(strap),length(vec2(atPost,y-.595)));
    float aa=.0005+.48*fwidth(radius);
    float edge=1.-smoothstep(.004,.023,aa);
    float top=(1.-smoothstep(.012-aa,.014+aa,radius))*edge;
    float rim=(1.-smoothstep(.016-aa,.021+aa,radius))*edge;
    float seam=(1.-smoothstep(.001,.009+aa,3.-z))*(1.-smoothstep(.0,.065,aa));
    return vec3(top,rim,seam)*(1.-smoothstep(8.,24.,d));
  }

  vec3 zinc(vec3 c,vec3 light,vec3 tint,float flux,vec3 L,vec3 N,vec3 V,
            float x,float s,float d,float dz){
    float y=vUV.y;
    float wet=uWeather.y;
    float z=vUV.x;
    float overlap=1.-smoothstep(.00,.09,3.-abs(z));
    float side=sign(x);
    float detail=1.-smoothstep(11.,42.,d);
    vec3 n=normalize(mix(vec3(-vRight.x*side,0.,-vRight.y*side),N,
                         .28+.72*(1.-smoothstep(18.,76.,d))));
    float p=dot(n,V);
    float spec=pow(sat(dot(normalize(V+L),n)),37.+52.*wet);
    float fres=pow(1.-sat(p),3.);
    float dim=1.-.44*exp(-sq((y-.596)*33.))-.16*exp(-sq((y-.43)*22.));
    float sky=sat(.49+1.05*n.y);
    float dirt=texture2D(uConcrete,vec2(s*.33,y*1.12)).r;
    float seam=1.;
    if(d<42.){
      vec3 rivet=railBolts(vUV,d);
      float stain=texture2D(uConcrete,vec2(s*.085,1.12*y)+.35).r;
      float scuff=texture2D(uConcrete,vec2(s*.78,7.71*y)).r;
      float streak=texture2D(uConcrete,vec2(s*.92,.17*y)).r;
      float runs=smoothstep(.15,.55,streak)*(.95-.6*sky);
      seam+=detail*((stain-.44)*.37+(scuff-.43)*.38-.23*runs+.098*overlap);
      seam+=1.46*rivet.x-.68*rivet.y-.58*rivet.z;
    }
    vec3 base=c*light*(.34+.63*sky)*(.68+.56*dirt)*dim*seam;
    float roll=exp(-abs(dz)*.12)*(.009+.016*sky);
    vec3 glint=tint*(min(.9,spec*flux*.86)+roll)*(.7+.43*dirt);
    glint+=vec3(.11,.155,.245)*(.08+.45*fres)*(.14+.72*sky);
    // Passing tail lights cast a moving red streak into the folds.
    if(d<42. && uCount>0){
      vec3 glow=vec3(0.);
      for(int i=0;i<12;i++){
        if(i>=uCount)break;
        vec4 back=uRear[i];
        if(abs(back.y-s)>12.)continue;
        vec4 front=uFront[i];
        bool ahead=s>front.y-.6;
        float offset=s-(ahead?front.y:back.y);
        float span=ahead?offset:-offset;
        if(span<-.6)continue;
        float width=abs(x-(ahead?front.x:back.x))-(ahead?front.w:back.z);
        vec4 lens=uLens[i];
        float dy=y-(ahead?lens.x:lens.y);
        float gain=smoothstep(-.6,.64,span)*(1.-smoothstep(4.,8.,span))*lens.w;
        gain/=1.+.42*width*width+.175*span*span;
        vec3 hue=ahead?vec3(.122,.153,.213):vec3(.41,.013,.005)*back.w;
        if(!ahead&&side*lens.z>.5)hue+=vec3(.37,.082,.002);
        glow+=hue*gain*(.24+.46*exp(-4.2*abs(dy)))*(.33+.67*dim);
      }
      glint+=detail*glow;
    }
    return base+glint*(.62+.51*wet)*dim;
  }
`;function lg(){let e=document.createElement(`canvas`);e.width=1024,e.height=512;let t=e.getContext(`2d`);function n(e,n,r,i){t.fillStyle=i,t.beginPath(),t.arc(e,n,r,0,Math.PI*2),t.fill()}function r(e,n){t.fillStyle=n,t.fill(new Path2D(e))}let i=`#3d4647`,a=`#171a1c`,o=`#eaf3ea`;t.fillStyle=a,t.fillRect(0,0,1024,512),t.fillStyle=`#ffcb0b`,t.fillRect(5,5,246,502),n(128,117,105,o),n(128,117,97,`#124999`),r(`M40 87H119V117H88L132 159L111 179L68 136V164H40V87Z`,o),r(`M138 87H216V164H188V136L145 179L124 159L168 117H138Z`,o),t.fillStyle=o,t.fillRect(66,239,124,247);for(let e of[0,77,154])t.save(),t.translate(0,e),r(`M66 288L128 240L190 288V330L128 282L66 330Z`,`#bd1917`),t.restore();t.translate(256,0),t.fillStyle=i,t.fillRect(10,6,236,500),t.fillStyle=a,t.fillRect(16,12,224,486);for(let e of[134,378]){n(128,e,105,`#070909`),n(128,e,88,e===134?`#45191b`:`#1cc988`);for(let t=-7;t<8;t++)for(let r=-7;r<8;r++)t*t+r*r<58&&n(128+11*t,e+11*r,3.8,e===134?`#76231e`:`#c3ffcf`);for(let t of[32,224])for(let r of[-1,1])n(t,e+98*r,5,`#73716b`)}t.translate(256,0),t.fillStyle=`#71828b`,t.fillRect(7,7,242,498),t.fillStyle=`#9aa8ad`,t.fillRect(17,14,222,481),t.fillStyle=`#263742`,t.fillRect(32,33,192,132),t.fillStyle=`#2dcc97`,t.fillRect(42,43,172,111),t.fillStyle=`#fff`,t.font=`bold 86px Arial`,t.textAlign=`center`,t.fillText(`T`,128,128),t.fillStyle=`#30373b`,t.fillRect(44,199,168,31),t.fillStyle=`#131b25`,t.fillRect(54,201,148,11);for(let e=0;e<9;e++)t.fillStyle=`#51636a`,t.fillRect(59,359+e*11,138,4),t.fillStyle=`#b8c5cb`,t.fillRect(59,363+e*11,138,2);for(let e of[30,226])for(let t of[24,480])n(e,t,5,i);t.translate(256,0),t.fillStyle=`#12161b`,t.fillRect(9,8,238,496),t.fillStyle=`#2f3536`;for(let e=0;e<32;e++)t.fillRect(16,15+e*15,224,4);t.save(),t.beginPath(),t.rect(11,28,234,451),t.clip();for(let e=-1;e<3;e++)t.save(),t.translate(0,e*181),r(`M0 200L128 8L256 200V282L128 90L0 282Z`,`#e7b226`),t.restore();t.restore();let s=new ir(e);return s.colorSpace=ur,s.anisotropy=4,s}var ug=`
  uniform sampler2D uCheckpoint;
  vec3 checkpoint(int kind,vec2 uv,float beam,vec3 light,float d){
    vec2 sampleUV=clamp(uv,.012,.988);
    vec3 surface=texture2D(uCheckpoint,vec2((sampleUV.x+float(kind-16))*.25,sampleUV.y)).rgb;
    float fillet=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
    vec3 c=surface*(.13+.69*light);
    if(kind==16||kind==19){
      float returnLight=1.-smoothstep(27.,92.,d);
      c=surface*(.22+.56*light+.76*min(beam,1.3)*returnLight);
    }else if(kind==17){
      c+=surface*vec3(1.,4.8,2.52)*smoothstep(.19,.62,surface.g);
    }else if(kind==18){
      c+=surface*.48*smoothstep(.03,.16,surface.g-surface.r);
    }
    return c*(.62+.38*smoothstep(0.,.039,fillet));
  }
`;function dg(){let e=document.createElement(`canvas`);e.width=512,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#058659`,t.fillRect(0,0,512,128),t.fillStyle=t.strokeStyle=`#e3ffe9`,t.lineWidth=5,t.strokeRect(4,4,504,120),t.fillRect(55,20,45,88),t.beginPath(),t.arc(117,31,9,0,Math.PI*2),t.fill(),t.lineWidth=11,t.lineCap=`round`,t.lineJoin=`round`;for(let e of[`M85 62 L100 43 L119 48 L130 65 L146 60`,`M108 45 L122 73 L152 98`,`M122 73 L98 80 L106 103`,`M372 66 H464 M399 40 L372 66 L399 92`])t.stroke(new Path2D(e));t.font=`bold 45px Arial`,t.textAlign=`center`,t.fillText(`ВЫХОД`,260,80);let n=new ir(e);return n.colorSpace=ur,n.anisotropy=4,n}var fg=`
  uniform vec4 uRear[12],uLens[12],uFront[12];
  uniform int uCount;
  uniform sampler2D uExit;

  vec3 lightWell(float x,float s,float altitude,vec3 N){
    // Blue light diffused through the cover at the top of a deep light well.
    vec3 overcast=mix(vec3(.74,1.14,1.56),vec3(.039,.071,.145),uWeather.x);
    float side=smoothstep(.04,.71,4.71-abs(x-.3));
    float inner=1.-.26*smoothstep(-.35,1.,galleryBeam(s));
    float haze=texture2D(uConcrete,vec2(s*.067,x*.118)).r;
    return overcast*inner*(.61+.39*side)*(.81+.24*haze)*(.24+.76*max(0.,-N.y));
  }

  // Pixel-integrated gaps between the individual lamps in a continuous row.
  float stripGap(float phase,float width){
    float blur=max(.002,fwidth(phase)*.61);
    float gap=1.-smoothstep(width-blur,width+blur,abs(fract(phase)-.5));
    return mix(gap,2.*width,smoothstep(.12,.48,blur));
  }
  vec3 lampRibbon(float s,float x,vec3 N,float d){
    float end=stripGap(s+.5,.095);
    float frame=stripGap(s*2.+.5,.016);
    float radius=abs(abs(x-.3)-4.46);
    float dim=1.-.44*smoothstep(.119,.186,radius);
    float rows=.88+.12*cos(132.*radius)*(1.-smoothstep(10.,48.,d));
    float cell=(1.-end)*(.96-.63*frame)*dim;
    vec3 glow=mix(vec3(1.,.51,.173),vec3(1.,.719,.382),cell);
    return vec3(.047,.036,.027)+glow*cell*rows*(.23+1.98*max(0.,-N.y));
  }
  vec3 kerbLight(float s,float y,vec3 N,vec3 light){
    float breakLine=grid(s/2.+.5,.005);
    float block=grid(s/4.+.235,.163);
    vec3 concrete=texture2D(uConcrete,vec2(s*.36,y*.94)).rgb;
    float layer=texture2D(uConcrete,vec2(s*.075,y*.29)).r;
    float grit=concrete.r*1.14+.33*layer;
    float paint=smoothstep(.18,.37,grit+.18*y);
    float dirty=.47+.42*smoothstep(.09,.69,y)+.21*grit;
    float soot=1.-.45*smoothstep(.69,.78,y);
    vec3 pigment=mix(vec3(.71,.71,.67),vec3(.066,.077,.089),block*paint);
    return pigment*dirty*soot*(.6+.5*grit)*(1.-.78*breakLine)*(light*.83+vec3(.062,.061,.061));
  }

  // Trace the mirrored lamp rows in the glossy wall. Each lamp lies at a
  // different transverse distance from the wall, so both the height and
  // longitudinal spacing vary with the observer's position and viewing angle.
  vec3 tubeHighlights(float s,float x,float y,float variation,float clear){
    vec2 lamps=lampPair(0.,1.);
    float gap=max(.02,abs(x-uDriver.y));
    float eye=clamp(cameraPosition.y-vWorld.y+y,.78,1.63);
    vec3 total=vec3(0.);
    for(int j=0;j<2;j++){
      float k=gap/(gap+abs(lamps[j]-x));
      float target=mix(eye,5.108,k)+variation*.021;
      float station=uDriver.x+(s-uDriver.x)/k;
      float blur=.02+fwidth(y)*.78+.092*k+.02*abs(variation);
      float dy=abs(y-target);
      float screen=1.-stripGap(station+.5,.124);
      float vis=1.-smoothstep(0.,.29,max(16452.-station,station-16746.));
      float spec=.026*exp(-dy*.83)+.089*exp(-dy*6.4)+.032*exp(-sq(dy/blur))*screen/blur;
      total+=vec3(1.,.669,.361)*spec*vis*(.58+.42*clear)*(.64+.62*k);
    }
    return total;
  }
  vec3 wallLight(vec3 light,vec3 L,vec3 V,vec3 N,float x,float y,float s,float dz,float d){
    float openSide=1.-smoothstep(6.,31.,min(abs(s-${M.tunnels[0][0]}.),abs(s-${M.tunnels[0][1]}.)));
    float panelS=s/1.2;
    float panelY=(y-.79)/2.13;
    float seam=grid(panelS+.5,.006);
    float division=grid(panelY+.5,.0048);
    float joints=max(seam,division);
    float reflectivity=pow(1.-sat(dot(V,N)),3.);
    float variation=noise1(floor(panelS)+52.*floor(panelY))-.5;
    float coat=texture2D(uConcrete,vec2(s*.127,y*.23)).r;
    float streak=texture2D(uConcrete,vec2(s*1.024,y*.104)).r;
    float edge=grid(panelS+.5,.064);
    float low=1.-smoothstep(.85,1.88,y-.22*streak);
    float stain=.32*low+.02+.071*edge+.37*smoothstep(4.69,5.36,y);
    float clear=1.-stain*(1.34-.72*streak);
    vec3 surface=vColor*(.97+.052*variation+.034*coat)*clear;
    surface*=1.-.56*joints;
    float sky=galleryLight(s);
    vec3 total=surface*(light*.74+vec3(.155,.109,.089));
    total+=openSide*surface*vec3(.094,.159,.252);
    total+=surface*sky*vec3(.52,.75,1.)*(.04+.48*(1.-uWeather.x))*(1.-.089*galleryBeam(s));
    total+=tubeHighlights(s,x,y,variation,clear)*(.79+.54*reflectivity)*(1.-.7*joints);
    total+=vec3(.061,.083,.093)*reflectivity;
    if(d<97.){
      // A stretched virtual image in the panels. The ray from the viewer to
      // the reflected lamp intersects the wall at a fraction f of its station.
      float ex=abs(x-uDriver.y);
      for(int i=0;i<8;i++){
        if(i>=uCount)break;
        vec4 car=uRear[i];
        float offset=abs(car.x-x)-car.z;
        float f=ex/max(.01,ex+offset);
        float ty=mix(1.13,uLens[i].y,f),ts=mix(uDriver.x,car.y,f);
        float smear=exp(-abs(s-ts)*.72-abs(y-ty)*5.45);
        total+=vec3(.57,.027,.014)*smear*car.w*exp(-offset*.138)*uLens[i].w;
      }
    }
    return total;
  }
  vec3 acoustic(vec3 surface,vec3 light,float s,float y,vec3 N,vec3 V,float angle){
    float slit=grid(y*13.85,.126);
    float rib=grid(y*13.85+.22,.106);
    float join=grid(vUV.x*2.+.5,.018);
    float horizontal=grid(y*1.52+.22,.027);
    float dirt=texture2D(uConcrete,vec2(s*.119,y*.511)).r;
    float tall=smoothstep(1.62,2.1,y);
    float tone=.84+.16*noise1(floor(s/3.));
    float spec=pow(1.-angle,3.)*.085;
    float gloss=1.-smoothstep(2.2,3.55,y);
    surface*=.47+.28*tall+.25*tone;
    surface*=1.-.29*slit+.107*rib-.26*horizontal-.41*join;
    surface*=1.-.3*gloss+.21*dirt;
    float gleam=exp(-abs(mod(s+15.,36.)-18.)*.185);
    vec3 shine=vec3(.21,.32,.49)*spec+vec3(1.,.759,.462)*gleam*(.017+.027*tall);
    return surface*light+shine*(.68+.21*dirt+.17*rib);
  }
`,pg=0x9accfa,mg=0xffce81,hg=[...ai.lamps,...ei].sort((e,t)=>e[0]-t[0]).map(([e,t,n,r=0,i=0])=>{let a=i===1?6.85:i===2?9.72:i===3?5.78:8.47,o=i===1?1.12:i===2?1.95:0,s=i?Math.sin(e*.01+i)+Math.sin(n*.038)>.53:(t-n)%7>=1,c=k(e);return{s:e,x:t,z:n,height:a,arm:o,angle:r,cool:s,glare:(c.x-t)**2+(c.z-n)**2<329**2&&(!!o||e%3==0),tint:s?pg:mg,east:t+o*Math.cos(r),south:n-o*Math.sin(r)}}),gg=(ti[`4853,72919`]?.[1]??[]).flatMap(([e,t,n,r],i)=>Array.from({length:5},(a,o)=>{let s=((o+.5)/5-.5)*n;return{east:e+s*Math.cos(r)+3.39*Math.sin(r),south:t-s*Math.sin(r)+3.39*Math.cos(r),cool:(o+i*5)%3==0}})),{width:_g,height:vg,step:yg,east:bg,south:xg}={width:1024,height:2048,step:12,east:-3400,south:-5200};function Sg(){let e=new Uint8ClampedArray(_g*vg*4);for(let t=2;t<e.length;t+=4)e[t]=e[t+1]=128;function t(t,n,r,i){let a=(t-bg)/yg-.5,o=(n-xg)/yg-.5,s=Math.max(0,Math.ceil(a-4)),c=Math.min(_g-1,Math.floor(a+4)),l=Math.max(0,Math.ceil(o-4)),u=Math.min(vg-1,Math.floor(o+4));for(let t=l;t<=u;t++)for(let n=s;n<=c;n++){let s=a-n,c=o-t,l=Math.hypot(s,c);if(l>4)continue;let u=(t*_g+n)*4,d=i*(1-.25*l)**1.39/(1+.16*l*l),f=d*117/Math.max(.5,l);e[u+ +!!r]+=d*236,e[u+2]+=s*f,e[u+3]+=c*f}}for(let e of hg)t(e.east,e.south,e.cool,e.height*.107);for(let e of gg)t(e.east,e.south,e.cool,.83);for(let[e,n]of ri[2])t(e,n,!1,.84);let n=new V;for(let e=0;e<3e4;e+=36)if(!de(e,2)){n.setHex(u(e,!1));for(let r of[-1,1]){let i=k(e,ot(e,r));i.y<1.6||i.y>18||t(i.x,i.z,n.b>n.r,.94*Math.max(n.b,n.r))}}let r=new ln(new Uint8Array(e.buffer),_g,vg);return r.magFilter=r.minFilter=xt,r.name=`Направление и яркость уличного света`,r.needsUpdate=!0,re(r)}var Cg=`
  uniform sampler2D uStreet;
  vec3 streetLight(vec3 world,vec3 normal){
    if(world.y>42.)return vec3(0.);
    vec2 uv=(world.xz-vec2(${bg}.,${xg}.))/vec2(${_g*yg}.,${vg*yg}.);
    if(any(lessThan(uv,vec2(.001)))||any(greaterThan(uv,vec2(.999))))return vec3(0.);
    vec4 lights=texture2D(uStreet,uv);
    vec2 flux=lights.ba-vec2(128./255.);
    float side=.24+.76*sat(.37+dot(flux,normal.xz)*3.4);
    float reach=1./(1.+sq((world.y-8.5)*.068));
    float top=1.-smoothstep(19.,42.,world.y);
    return (vec3(.39,.177,.059)*lights.r+vec3(.121,.223,.384)*lights.g)*reach*side*top;
  }
`,G=function(e){return e[e.Brick=0]=`Brick`,e[e.Balcony=1]=`Balcony`,e[e.Office=2]=`Office`,e[e.Stone=3]=`Stone`,e[e.Warehouse=4]=`Warehouse`,e[e.Trim=5]=`Trim`,e[e.Light=6]=`Light`,e[e.Beacon=7]=`Beacon`,e[e.Tree=8]=`Tree`,e[e.Louvre=9]=`Louvre`,e[e.Seam=10]=`Seam`,e[e.Mansard=11]=`Mansard`,e[e.Shop=12]=`Shop`,e[e.Turret=13]=`Turret`,e[e.Panel=14]=`Panel`,e[e.Loggia=15]=`Loggia`,e}({}),wg=`
  if(style.x==6.) {
    if(style.y<0.) {
      // Continuous fabric coordinates across the 96 sub-panels of a flag.
      float tag=-style.y;
      float flag=floor(tag*.001);
      float row=mod(floor(tag*.01),10.);
      vec2 st=(vec2(mod(tag,100.),row)+position.xy+.5)/vec2(24.,4.);
      float phi=st.x*13.4-3.04*uWeather.w+flag*1.72;
      float wave=sin(phi+st.y*1.39)+.33*sin(phi*1.67+st.y*2.7+.6);
      float ripple=sin(phi*2.71+st.y*2.62-uWeather.w);
      float size=flag>3.5?.5:1.;
      vec3 point=position;
      point.x-=st.x*st.x*(.47+.31*wave);
      point.y-=st.x*(.29-.13*wave+.044*ripple);
      point.z+=st.x*(3.92*wave+.524*ripple)*size/.031;
      p=instanceMatrix*vec4(point,1.);
      p.y-=(flag>3.5?75.:125.)*smoothstep(.921,.998,uWeather.y);
      vUV=st;
      vBlock=vec2(wave,flag);
    }else{
      float type=mod(style.y,16.);
      if(type==8.) {
        vec3 eye=cameraPosition-instanceMatrix[3].xyz;
        vec3 tangent=normalize(vec3(eye.z,0.,-eye.x));
        float w=length(instanceMatrix[0].xyz);
        // One camera-facing crown per trunk, rooted at the mapped position.
        float seed=fract(style.y*.977117);
        float wind=sin(instanceMatrix[3].x*.07+uWeather.w*1.41+seed*3.)*(.018+.016*uWeather.y);
        float lean=(seed-.5)*.24+wind;
        p.xyz=instanceMatrix[3].xyz+tangent*(w*(position.x+(position.y+.5)*lean));
        p.xyz+=instanceMatrix[1].xyz*position.y+normalize(eye)*position.z*.032;
        vNormal=normalize(eye);
        float side=seed<.5?-1.:1.;
        vUV=vec2(side*position.x,position.y)+.5;
        vBlock=vec2(side*dot(tangent,instanceMatrix[0].xyz)/w,
          length(instanceMatrix[2].xyz)*1000.-20.);
      }else{
        float span=length(instanceMatrix[abs(normal.x)>.5?2:0].xyz);
        // Courtyard wings are vertical prisms. The two sloping sides are
        // encoded by scripts/map/city.py as a pair of signed 12-bit deltas.
        if(interval.x<0.) {
          float encodedShape=-interval.x-1.;
          vStyle.z=mod(floor(instanceMatrix[3].x)+floor(instanceMatrix[3].z),121.);
          vec2 rise=(vec2(mod(encodedShape,4096.),floor(encodedShape/4096.))-2047.)/2047.;
          float at=position.x+.5;
          float lower=max(-rise.x,0.)+at*rise.x;
          float upper=1.-max(rise.y,0.)+at*rise.y;
          vec3 point=position;
          point.z=mix(lower,upper,position.z+.5)-.5;
          p=instanceMatrix*vec4(point,1.);
          if(abs(normal.x)>.5)span*=max(.0,upper-lower);
          if(abs(normal.z)>.5){
            vec3 along=instanceMatrix[0].xyz+
              instanceMatrix[2].xyz*(normal.z>0.?rise.y:rise.x);
            span=length(along);
            vNormal=normalize(cross(along,instanceMatrix[1].xyz))*normal.z;
          }
        }
        float pitch=type==2.?2.08:type==3.?3.44:type==15.?2.67:3.16;
        if((type==11.||type==13.)&&position.y>0.) {
          vec3 point=position;
          point.xz*=type==11.?.72:.064;
          p=instanceMatrix*vec4(point,1.);
        }
        bool bays=style.y>=128000.&&style.y<131200.;
        bool cargo=type==10.&&style.y>=148800.&&style.y<160000.;
        float storey=bays?3.:cargo?2.59:type==2.?3.9:type==3.?3.65:3.17;
        vBlock=max(vec2(1.),floor(vec2(span/pitch,length(instanceMatrix[1].xyz)/storey)+.5));
      }
    }
  } else if(style.x==9.) {
    float wing=mod(style.y,5.);
    float t=(floor(style.y/5.)+position.y+.5)/39.;
    float swell=.095*(1.-smoothstep(0.,.24,t));
    float taper=1.-pow(max(0.,(t-.23)/.77),2.36)-swell;
    float radius=.5*mix(taper,1.51*(1.-t),smoothstep(.87,.968,t));
    float angle=wing*1.25663706+t*1.57079633;
    float edge=position.z-position.x;
    float phase=angle+edge*.62831853;
    float r=radius*(1.-abs(edge)*.296)*step(0.,position.x+position.z);
    vec3 local=vec3(cos(phase)*r,position.y,sin(phase)*r);
    p=instanceMatrix*vec4(local,1.);
    float facet=angle+sign(normal.z-normal.x)*.77;
    vNormal=normalize(vec3(cos(facet),t*.24,sin(facet)));
    vUV=vec2(1.-abs(edge),t);
    vBlock=vec2(wing,normal.x);
  } else if(style.x==10.){
    vUV=vec2(position.z,abs(normal.x)>.5?position.y:position.x)+.5;
    vBlock=vec2(length(instanceMatrix[2].xyz),length(instanceMatrix[1].xyz));
  } else if(style.x==11.){
    float code=mod(style.y,1000.);
    vec3 local=position;
    local.x*=1.-code*.001*(.5-position.z);
    p=instanceMatrix*vec4(local,1.);
    vUV=position.xz+.5;
    vStyle.y=floor(style.y*.001+.0001);
    vBlock=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));
  }
`,Tg=Cg+`
  float hashCity(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));
    h+=dot(h,h.yzx+33.33);
    return fract((h.x+h.y)*h.z);
  }
  // Fade each thin grille toward its average coverage under minification.
  float panel(float t,float halfWidth){
    float aa=.56*fwidth(t)+.0001;
    float band=1.-smoothstep(halfWidth-aa,halfWidth+aa,abs(fract(t)-.5));
    return mix(band,halfWidth*2.,smoothstep(.27,.75,aa));
  }
  uniform sampler2D uCity;
  vec2 atlasCoord(float tile,vec2 uv){
    vec2 cell=vec2(mod(tile,4.),3.-floor(tile/4.));
    return (cell+clamp(uv,.002,.998))*.25;
  }
  vec3 crownColor(float id){
    vec4 leaf=texture2D(uCity,atlasCoord(8.+mod(id,8.),vUV));
    if(leaf.a<.313)discard;
    vec3 canopy=leaf.rgb/max(leaf.a,.682);
    float h=vUV.y;
    float night=uWeather.x;
    float tree=fract(id*.6471);
    float lit=step(8.,mod(id,16.));
    float face=sat(.49+1.33*vBlock.x*(vUV.x-.5));
    float pool=.29+1.27*face;
    float wash=1./(1.+sq((vWorld.y-vBlock.y+.92)*.146));
    float pine=step(5.,mod(id,8.));
    vec3 leafTint=mix(vec3(.69,.86,.96),vec3(1.13,.94,.72),tree);
    leafTint=mix(leafTint,vec3(.69,.86,.94),.52*pine);
    canopy*=leafTint;
    vec3 light=mix(vec3(.216,.242,.24),vec3(.014,.019,.036),night)*(.24+.94*h);
    light+=vColor*.326*pool*wash*night*(.71+.51*tree)*lit;
    if(lit>.5&&length(cameraPosition-vWorld)<108.)light+=vec3(.66,.79,1.)*beamAt(vWorld);
    light+=vec3(.051,.067,.111)*h*h*night*(.12+.32*tree);
    float dew=wash*sq(face)*h*uWeather.y;
    light+=vColor*.18*dew;
    return canopy*light;
  }
  float goldStroke(vec2 p,vec2 a,vec2 b,float w){
    vec2 d=b-a;
    vec2 diff=p-a-d*sat(dot(p-a,d)/dot(d,d));
    return 1.-smoothstep(w-.016,w+.016,length(diff));
  }
  vec3 fabric(){
    vec2 st=vUV;
    float flag=vBlock.y;
    vec3 white=vec3(.86,.87,.82);
    vec3 blue=vec3(.044,.276,.74);
    vec3 red=vec3(.74,.018,.012);
    vec3 gold=vec3(1.,.616,.031);
    vec3 ink;
    if(flag<1.5)ink=st.y>.6667?vec3(.018,.021,.027):st.y>.3333?gold:white;
    else if(flag<2.5){
      ink=red;
      vec2 p=(st-vec2(.198,.705))*vec2(6.7,4.47);
      if(max(abs(p.x),abs(p.y))<.8){
        float hammer=goldStroke(p,vec2(-.18,.19),vec2(.275,-.245),.046);
        hammer=max(hammer,goldStroke(p,vec2(-.26,.092),vec2(-.072,.26),.072));
        float sickle=(1.-smoothstep(.324,.351,length(p)))*smoothstep(.277,.3,length(p-vec2(-.054,.09)));
        sickle=max(sickle,goldStroke(p,vec2(-.354,-.347),vec2(-.145,-.143),.035));
        p.y-=.53;
        float a=atan(p.x,p.y);
        float star=1.-smoothstep(.031,.061,abs(length(p)-(.127+.047*cos(a*5.))));
        ink=mix(ink,gold,max(star,max(hammer,sickle)));
      }
    } else if(flag<3.5)ink=st.y>.6667?white:st.y>.3333?vec3(.021,.101,.57):red;
    else{
      float chevron=abs(st.x+.41*st.y-.735);
      ink=mix(vec3(.005,.162,.543),vec3(.058,.54,.86),st.y);
      ink=mix(ink,white,.78*(1.-smoothstep(.029,.053,chevron)));
      ink+=blue*(1.-smoothstep(.008,.025,abs(chevron-.103)));
    }
    float fold=.7+.17*vBlock.x+.11*sin(38.*st.x+3.*st.y-uWeather.w*9.);
    float light=.54+.5*sq(1.-st.x)*(.75+.25*st.y);
    return ink*fold*light+vec3(.022,.031,.042)*(.52+.3*fold);
  }
  vec3 facade(vec3 base,vec3 n,vec3 eye){
    if(vStyle.y<0.)return fabric();
    float tag=floor(vStyle.y+.5);
    int type=int(mod(tag,16.));
    float night=uWeather.x;
    float id=floor(tag*.0625);
    vec3 ambient=mix(vec3(.41,.5,.68),vec3(.032,.049,.093),night);
    vec3 wall=base*ambient*(.71+.20*n.x+.20*n.y);
    // Hide the strip transition before its geometry is recycled. The
    // permanent building footprints and the landmark batches use station 0.
    if(vStation>0.){
      float delta=vStation-uDriver.x;
      float range=smoothstep(-414.,-284.,delta)*(1.-smoothstep(664.,848.,delta));
      if(range<1.){
        float sampleAt=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(sampleAt>=range)discard;
      }
    }
    if(type==5)return wall;
    if(type==6){
      if(id==6400.){
        // Beyond the active strips, only the ground pools remain visible.
        float delta=vStation-uDriver.x;
        float range=smoothstep(-287.,-203.,delta)*(1.-smoothstep(631.,855.,delta));
        return base*mix(.19,2.1,night)*range;
      }
      return base*mix(.52,1.58,night);
    }
    if(type==7)return base*mix(1.7,5.9,night);
    if(type==8)return crownColor(id);
    if(abs(n.y)>.75){
      // Bitumen rolls and roof seams use world coordinates so neighbouring
      // pieces of one irregular roof never acquire mismatched colours.
      vec2 sheet=vWorld.xz*vec2(.124,.374);
      float weathering=hashCity(floor(sheet)+id);
      float joint=panel(sheet.y,.026);
      vec3 tar=mix(vec3(.048,.057,.068)*ambient,wall,.22);
      return tar*(.74+.35*weathering-.38*joint);
    }
    bool glass=type==2||type==12;
    vec2 st=vUV*vBlock;
    vec2 cell=floor(st);
    vec2 uv=fract(st);
    float tile=type==14?0.:type==15?1.:type==12?5.:type==9?6.:type>=10?7.:float(type);
    vec2 gridUV=(st+vec2(id,3.*id))*.25;
    vec2 dx=dFdx(st)*.0625,dy=dFdy(st)*.0625;
    vec3 mask=textureGrad(uCity,atlasCoord(tile,fract(gridUV)),dx,dy).rgb;

    // Model the street below, a neighbour's shadow across the wall, and the
    // recess under each projecting sill. Keep local light attached to the wall.
    float building=hashCity(vec2(id,39.7));
    float face=hashCity(vec2(id,round(16.*n.x+7.*n.z)));
    float zone=st.x*(.085+.04*building)+face*5.;
    float alley=sq(sat(.48+.52*cos(6.283185*zone)));
    float lift=(vWorld.y-5.3)*.087-.27*face;
    float lamp=1./(1.+lift*lift*1.6);
    float shadow=smoothstep(.04,.27,vUV.y+(vUV.x-.5)*.49-(face-.4)*.64);
    float shade=(.21+.79*shadow)*(.72+.38*face)*(.86+.14*n.z);
    float eave=1.-.44*smoothstep(.82,1.,uv.y);
    vec3 spill=mix(vec3(.321,.123,.031),vec3(.112,.182,.266),smoothstep(.55,.93,building));
    vec3 wash=streetLight(vWorld,n)+spill*(.034+.31*alley)*lamp*lamp*(.19+.81*face);
    vec3 litWall=(wall*mix(.89,shade,night)+base*wash*night)*eave;
    if(type==10&&id>=9000.&&id<10000.){
      // Working lights catch the transverse corrugations. ISO stacks are
      // split at 2.59 m intervals with a separate weathering mix per box.
      float tier=vUV.y*vBlock.y;
      float stripe=panel(st.x*14.,.209);
      float seam=panel(tier+.5,.039);
      vec3 cargo=base;
      if(id>=9300.){
        float key=hashCity(vec2(id,floor(tier)));
        cargo=mix(base,vec3(.34,.119,.052),.87*step(.76,key));
        if(key<.169)cargo=vec3(.44,.49,.5);
      }
      vec3 flood=mix(vec3(.423,.272,.154),vec3(.156,.24,.361),face);
      float shadow=.16+.84*smoothstep(1.35,11.3,vWorld.y);
      float side=.47+.38*n.z-.21*n.x;
      float lamp=night*side*(.29+.71*shadow);
      return cargo*(ambient*.79+flood*lamp)*(.72+.26*stripe-.51*seam);
    }
    if(type==10&&id>=10000.){
      // Low garage rows have metal double gates instead of lit windows.
      float key=hashCity(vec2(id,cell.x));
      vec3 enamel=mix(vec3(.39,.43,.47),vec3(.13,.21,.23),key);
      if(key>.87)enamel=vec3(.33,.156,.093);
      float door=panel(st.x,.442)*(1.-smoothstep(.77,.85,vUV.y));
      float seam=panel(st.x,.016);
      float lock=panel(st.x-.063,.021)*panel(vUV.y+.11,.026);
      vec3 facing=mix(base,enamel,door)*(.91-.48*seam+.72*lock);
      return facing*(ambient*.72+wash*night)*mask.r;
    }
    if(type==3){
      float beam=sat(1.-abs(vUV.y-.44)*1.62);
      float gap=min(uv.x,1.-uv.x);
      float pier=1.-smoothstep(.026,.11+.25*beam,gap);
      float power=sq(sat(.51+.49*cos((st.x+building)*2.12)));
      vec3 uplight=mix(vec3(.154,.127,.089),vec3(.247,.105,.032),building);
      litWall+=uplight*(.054+.94*pier+.27*beam)*(.38+.57*power)*night*(.23+1.23*building);
    }
    vec3 masonry=litWall*mask.r*1.72;
    if(type>=9&&type<=13&&type!=12)return masonry;
    if(type==14||type==15){
      // Vertical joints between precast bays, balcony rails and contrasting
      // entrance cores remain legible even when the brick texture minifies.
      float pier=panel(st.x+.5,.029);
      float ledge=panel(st.y+.5,.066);
      float panelNo=floor((st.x+mod(id,9.))*.224);
      float paint=hashCity(vec2(panelNo,id));
      vec3 enamel=mix(vec3(.58,.68,.78),vec3(1.33,1.08,.82),paint);
      masonry*=enamel*(1.-.56*pier)*(1.-.38*ledge);
      float glint=panel(st.y+.53,.018)*(.21+.79*shadow);
      masonry+=mix(vec3(.012,.019,.027),vec3(.049,.038,.03),paint)*glint;
      if(type==15)masonry+=vec3(.023,.037,.058)*mask.r*(.43+.64*face);
    }

    // Sample one occupancy per flat, with the occasional still-lit kitchen.
    // Neighbouring faces and stair cores use different seeds. An office can
    // light a whole floor, a meeting room, or be empty except for one suite.
    float seed=id+floor(face*51.);
    if(vStation<0.)seed+=floor(vStyle.z+.5);
    float row=hashCity(vec2(seed,cell.y));
    float groupId=floor(cell.x*(glass ? .3 : .46));
    float apartment=hashCity(vec2(groupId+seed,cell.y+id));
    float pane=hashCity(cell+seed);
    float bulb=hashCity(vec2(groupId,cell.y*23.)+seed*17.);
    float late=hashCity(vec2(231.2,id));
    float occupancy=glass ? .58*row+.42*apartment : .74*apartment+.26*pane;
    float section=hashCity(vec2(seed,floor(cell.x*.114)));
    float occupancyBias=.32*(late-.54)+.09*(face-.5)+.154*(section-.51);
    float lit=smoothstep(.586,.767,occupancy+occupancyBias);
    float intensity=lit*(.063+1.24*sq(.67*pane+.33*bulb))*(.36+.64*night);
    vec3 temperature=mix(vec3(1.,.314,.078),vec3(1.,.773,.478),bulb);
    temperature=mix(temperature,vec3(.495,.695,.94),smoothstep(.724,.89,bulb+.13*pane+(glass ? .105 : -.026)));
    bool bays=id>=8000.&&id<8200.;
    if(type==3)temperature*=vec3(1.,.818,.62);
    else if(type==4)intensity*=.57;
    else if(type==1||type==15)intensity*=.74;
    else if(type==12){
      intensity=.18+.49*pane;
      temperature=mix(vec3(1.,.679,.376),vec3(.63,.77,1.),step(.64,apartment));
    }
    if(id>=9000.&&id<9300.&&type==2){
      float frame=panel(st.y+.5,.31);
      float room=panel(st.x,.36)*(1.-frame);
      float lamp=.24+.66*step(.38,pane);
      if(id==9055.)lamp*=.46;
      return base*vec3(.28,.26,.23)*(1.-room)+room*(temperature*lamp*mask.g+vec3(.014,.025,.051));
    }
    if(bays){
      if(type==2){
        float slab=panel(st.y+.5,.09);
        float landing=hashCity(vec2(id,cell.y));
        intensity=(.047+.24*landing)*(.14+.86*step(.29,landing))*(1.-slab);
        temperature=mix(vec3(.58,.73,.96),vec3(.99,.74,.5),late);
        masonry+=vec3(.021,.029,.035)*slab;
      }else if(type==12){
        float shop=hashCity(vec2(id,floor(cell.x*.17)));
        intensity*=.03+.54*step(.47,shop);
      }else if(type==14){
        float line=panel(st.x*3.+.5,.018)+panel(st.y*3.+.5,.019);
        masonry*=1.-.33*line;
      }
    }
    float edge=pow(1.-sat(dot(n,eye)),3.);
    vec3 reflection=mix(vec3(.129,.197,.286),vec3(.006,.013,.027),night);
    reflection*=(.53+.31*row+.25*exp(-abs(eye.y)*5.)+.63*edge)*(.46+.54*shadow);
    float glazing=.37+.32*pane+.25*sq(sin(id+cell.x*.7));
    if(glass){
      // A broken reflection of the opposite skyline travels across the panes.
      vec3 ray=reflect(-eye,n);
      vec3 hit=vWorld+ray*84.;
      vec2 reflected=vec2(dot(hit.xz,vec2(.93,.73)),hit.y)*vec2(.417,.374);
      reflected+=vec2(.083,.066)*sin(st*6.283);
      vec2 room=floor(reflected);
      float office=smoothstep(.35,1.,hashCity(room));
      float roofline=hashCity(vec2(floor(room.x*.124),26.));
      float city=(1.-smoothstep(.22,.85,fwidth(reflected.x)))*step(room.y,5.+roofline*11.);
      city*=panel(reflected.x,.227)*panel(reflected.y,.256);
      reflection+=vec3(.117,.067,.039)*city*sq(office)*(.18+night*.53);
      float lampFalloff=sq(sat(1.-abs(hit.y)*.092));
      reflection+=vec3(.40,.178,.063)*lampFalloff*panel(reflected.x*.097,.022);
    }
    float transmitted=mask.g;
    if(transmitted>.07&&lit>.01){
      // Shift a second layer behind the static mullions and curtains.
      vec2 across=vec2(dot(eye.xz,vec2(n.z,-n.x)),eye.y);
      vec2 inner=fract(gridUV+across*.065+vec2(.25,.5));
      float layer=textureGrad(uCity,atlasCoord(2.,inner),dx,dy).g;
      transmitted*=.59+.69*layer;
    }
    vec3 interior=transmitted*temperature*intensity;
    return masonry+mask.b*reflection*glazing+interior;
  }

  vec3 spire(vec3 normal,vec3 eye){
    float t=vUV.y;
    float floorNo=t*(87./.815);
    float level=floor(floorNo);
    float x=vUV.x;
    float wing=vBlock.x;
    float edge=sat(dot(normal,eye));
    float row=hashCity(vec2(wing+3.,level));
    float face=wing*2.+step(.5,abs(vBlock.y));
    float office=hashCity(vec2(face*11.+floor(x*5.),level));
    float pane=hashCity(vec2(face*23.+floor(x*19.),level+24.));
    float cloud=.61+.39*sq(.5+.5*cos(t*31.+4.71*face+x*.65));
    vec3 glass=vec3(.008,.028,.064)*(.51+.42*row+edge)*cloud;
    glass+=vec3(.015,.028,.051)*pow(1.-edge,2.);
    float occupancy=smoothstep(.35,.68,row+.24*office);
    float power=occupancy*(.09+.62*office)*(.48+.62*pane);
    float floorLine=panel(floorNo,.36);
    float mullion=panel(x*19.+.5,.081);
    vec3 led=mix(vec3(.48,.694,.93),vec3(1.,.693,.384),smoothstep(.76,.97,office));
    float trim=panel(floorNo*.125+.5,.039);
    vec3 interior=led*(.007+power)*floorLine*(1.-.7*mullion)*(.58+.42*edge);
    // The top floors give way to a dark steel lattice beneath the illuminated
    // tip. Façade strips stick to each of the five curving creases.
    float ridge=smoothstep(.917,.987,x);
    float crown=smoothstep(.786,.866,t);
    float spine=panel(x*5.,.061);
    float brace=panel(x*2.+t*40.,.041)+panel(x*2.-t*40.,.041);
    vec3 cold=vec3(.218,.59,1.);
    vec3 facade=glass+interior*(1.-crown)+cold*(.092*trim+1.36*ridge);
    facade+=cold*crown*(.029+1.93*ridge+.36*spine+.25*brace+.52*smoothstep(.884,.999,t));
    return facade*(.74+.26*uWeather.x);
  }
  vec3 landmark(int type,vec3 base,vec3 n,vec3 eye){
    float night=uWeather.x;
    float fresnel=pow(1.-sat(dot(n,eye)),3.);
    vec2 uv=vUV;
    vec2 st=uv*vBlock;
    vec3 reflection=vec3(.066,.099,.16)*fresnel;
    if(type==10){
      // Harbour floodlights hit each steel flange from below.
      vec3 sky=mix(vec3(.71,.81,1.),vec3(.22,.225,.31),night);
      float lit=.64+.25*n.y+.2*n.z;
      float lamp=night*(.15+.46*exp(-abs(vWorld.y-19.)*.124));
      float seam=panel(st.x*.25+.5,.011);
      float flange=smoothstep(.39,.5,abs(uv.y-.5));
      vec3 color=base*(sky*lit+vec3(1.,.51,.18)*lamp*(.6-.4*n.y));
      return color*(.79+.41*flange-.31*seam)+reflection;
    }

    // The eight roof pylons, fluted outer skin, glass corridor and lit eave
    // have different exposure and a shared, cool architectural illumination.
    float mode=floor(vStyle.y*.01);
    float index=mod(vStyle.y,100.);
    float bay=uv.x+index;
    float zone=hashCity(vec2(index,1.53));
    vec3 cold=vec3(.087,.441,1.);
    vec3 daylight=mix(vec3(.53,.61,.71),vec3(.026,.044,.077),night);
    vec3 ambient=base*daylight*(.67+.27*n.y+.16*n.z);
    if(mode<.5){
      float beacon=smoothstep(50.,110.,vWorld.y);
      return ambient+base*(.051+.16*night)*(.37+.63*abs(n.y))+
        cold*(.06+.39*beacon)*(.71+.33*n.z)*night;
    }
    // Sector x runs clockwise. Keeping arc continuous makes the cones
    // overlap at panel boundaries instead of restarting in every section.
    float arc=index+1.-uv.x;
    float broad=.5+.5*cos(arc*.392699+uv.y*.75);
    if(mode<1.5){
      float y=sat((vWorld.y-2.3)*.07);
      float stripe=sin(arc*6.283185*1.25);
      float flood=.25+.75*sq(sat(.48+.52*stripe));
      float terrace=panel(uv.y*8.,.019);
      float lawn=.63+.12*cos(arc*11.781+uv.y)+.16*sq(cos(arc*4.32+uv.y*5.72));
      return ambient*lawn+vec3(.041,.059,.046)*sq(y)*(.31+.69*flood)+.004*terrace;
    }
    if(mode<2.5){
      float bracket=panel(arc*4.,.089);
      float wash=.061+.21*sq(uv.y);
      return ambient*1.13+cold*night*wash*(.65+.37*broad)*(.94-.49*bracket);
    }
    if(mode<3.5){
      float rib=panel(arc*15.,.218);
      float top=sq(uv.y);
      float d=abs(fract(arc*2.)-.5);
      float cone=1./(1.+sq(d/(.072+.47*uv.y)));
      float down=1./(1.+sq((.5-d)/(.058+.47*(1.-uv.y))));
      float wash=.063+(.67*cone+.047)*(1.-uv.y)+(.61*down+.023)*top;
      float joint=panel(arc+.5,.048);
      float rail=panel(uv.y*4.+.5,.018);
      float power=(.55+.53*broad)*(.84+.21*zone);
      vec3 blue=mix(vec3(.036,.223,.702),vec3(.149,.574,1.),broad);
      vec3 slats=blue*power*wash*(.38+.72*rib);
      float lamp=hashCity(vec2(floor(arc*3.),floor(uv.y*4.)));
      float opening=panel(arc*8.,.399)*panel(uv.y*4.,.294);
      vec3 through=vec3(.077,.059,.038)*step(.82,lamp)*opening*(1.-rib);
      return ambient*(.68+.46*rib)+(slats+through)*night*(1.-joint*.79)*(1.-.49*rail)+reflection;
    }
    if(mode<4.5||mode==7.){
      // A concourse lights whole bays. Mullions, stair landings, balustrades
      // and the ceiling are visible through the glazing from the viaduct.
      vec2 panes=vec2(arc*8.,uv.y*(mode==7.?1.:2.));
      float zone=hashCity(vec2(floor(arc*1.65),floor(panes.y)+mode));
      float pane=hashCity(floor(panes));
      float light=smoothstep(.33,.86,zone)*(.32+.68*pane);
      float slab=panel(panes.y+.5,.073);
      float frame=panel(panes.x+.5,.063);
      float ceiling=panel(panes.y-.26,.047);
      float railing=panel(panes.y+.21,.023);
      float inside=(1.-slab)*(1.-frame)*(1.-.62*railing);
      vec3 lobby=mix(vec3(.965,.621,.326),vec3(.48,.719,.925),smoothstep(.67,.904,zone));
      vec3 room=lobby*light*(.21+.53*ceiling)*(.27+.73*night);
      vec3 glass=ambient*.61+cold*(.015+.054*pane)*(.36+.67*broad);
      return mix(ambient*.49,glass+room,inside)+reflection*(.51+.39*pane);
    }
    if(mode<5.5){
      float seam=panel(uv.x*9.,.439);
      float high=smoothstep(48.,53.,vWorld.y);
      vec3 tint=mix(vec3(.21,.473,.861),vec3(.484,.767,1.),sq(uv.y));
      float strength=.109+.502*high+.23*sq(1.-uv.y);
      return ambient+tint*strength*(.56+.61*seam)*night*(.78+.21*broad);
    }
    if(mode<6.5){
      float rib=panel(uv.x*17.,.084);
      float joint=panel(uv.y*6.+.5,.017);
      float flood=.026+.039*zone+.079*pow(uv.y,5.);
      float vane=panel(arc+.5,.081);
      float spot=.034+.31*sq(.5+.5*cos(arc*.785398))*vane;
      return ambient*(.85+.22*rib-.31*joint)+vec3(.194,.373,.712)*(flood+spot)*(.64+.44*night)+reflection*.47;
    }
    if(mode==10.){
      // The boot stripe is fixed to the waterline, even in pitched views.
      float y=vWorld.y;
      float joint=panel(y*.61+.5,.023);
      float boot=1.-smoothstep(1.36,1.49,y);
      float rail=smoothstep(9.56,9.82,y);
      vec3 paint=mix(base,vec3(.28,.068,.023),boot);
      paint=mix(paint,vec3(.28,.315,.32),rail*.52);
      return paint*(daylight+vec3(.14,.081,.065))*(1.-joint*.31)+reflection*.23;
    }
    if(mode==9.){
      // Painted steel storage tanks, welded courses and weathered upper rim.
      float level=vWorld.y-2.3;
      float ring=panel(level*.52+.5,.045);
      float warmth=exp(-abs(level-9.)*.17)*(.32+.68*sq(.5+.5*cos(bay*1.42)));
      vec3 metal=ambient*(1.17+.42*n.x)+base*vec3(.183,.092,.041)*warmth;
      return metal*(.96-.43*ring)+reflection*.35;
    }
    // The timber dome has translucent triangular cells above the clear base.
    float h=sat((vWorld.y-2.3)/45.);
    float domeAngle=clamp(dot(n,eye),0.,1.);
    float seam=panel(uv.x*2.+.5,.041);
    float truss=panel(2.*uv.y+.5,.052);
    float brace=panel(uv.y*2.+uv.x*2.+.5,.031);
    float bayNo=floor(index+uv.x);
    float lamp=sq(.5+.5*cos(.91*bay+.23*h));
    float warmShell=sq(sat(.4+.56*cos(.39*bayNo)));
    vec3 cyan=vec3(.047,.154,.259);
    vec3 amber=vec3(.38,.151,.033);
    vec3 lining=mix(cyan,amber,.14+.68*warmShell);
    float through=(.16+1.23*sq(1.-h)+.27*lamp)*(.39+.61*domeAngle);
    float frame=max(max(.67*truss,.83*seam),.68*brace);
    vec3 translucent=lining*through*(1.-frame)*(.22+.78*night);
    return ambient*.46+translucent+reflection*.36;
  }

  vec3 cityMist(vec3 rgb,vec3 eye,float d){
    float above=smoothstep(25.,156.,vWorld.y);
    float damp=smoothstep(.806,1.,uWeather.y);
    float distanceFade=1.-smoothstep(6940.,8530.,d);
    float falloff=.00049+uHaze*.065+.00018*damp;
    if(vStyle.x==9.)falloff*=.52;
    if(vStyle.x==11.)falloff*=.72;
    float optical=d*falloff*(1.-.25*above);
    float visibility=exp(-optical)*distanceFade;
    float sea=exp(-abs(eye.y)*15.);
    vec3 haze=uMist*(.86+.25*sea);
    vec3 amber=vec3(.028,.014,.006)*citySector(-eye)*sea;
    haze+=amber*(.31+.67*smoothstep(1100.,4600.,d));
    if(vStyle.x==6.&&vStyle.y>0.&&mod(vStyle.y,16.)==8.){
      visibility*=1.-smoothstep(536.,874.,d);
      haze=uMist;
    }
    return mix(haze,rgb,visibility);
  }
`,Eg=`
  float citySector(vec3 ray) {
    float station=uDriver.x;
    float gulf=smoothstep(7400.,11200.,station)*(1.-smoothstep(20300.,24800.,station));
    float inland=smoothstep(-.61,.62,ray.x+.14*ray.z);
    return (1.-smoothstep(25400.,31500.,station))*mix(1.,inland,gulf);
  }
  vec3 citySkyline(vec3 sky,vec3 ray){
    if(abs(ray.y)>.13)return sky;
    float city=citySector(ray);
    float h=ray.y+(cameraPosition.y-2.3)*.000156;
    float extension=exp(-abs(h-.006)*39.)*(1.-smoothstep(.067,.126,abs(h)));
    float halo=.74+.19*cos(11.*ray.z+7.*ray.x)+.07*sin(29.*ray.x);
    vec3 glow=vec3(.024,.012,.004)*halo*extension*city*(.3+.7*uWeather.x);
    float coast=exp(-abs(h)*524.)*city;
    return sky+glow+vec3(.025,.013,.008)*coast;
  }
`;function e_(){let e=new Uint8Array(65536),t=he(0xccf219);for(let n=0;n<e.length;n++)e[n]=Math.round(255*t());let n=new ln(e,256,256,Sn);return n.wrapS=n.wrapT=gr,n.generateMipmaps=!0,n.minFilter=Cn,n.magFilter=xt,n.needsUpdate=!0,n}var t_=`
  uniform sampler2D uClouds,panorama;
  uniform vec3 uSun;
  float noiseTile(vec2 p){
    vec2 k=floor(p),u=fract(p);
    vec2 st=(k+u*u*(3.-2.*u)+.5)/256.;
    return texture2D(uClouds,st).r;
  }
  float stratus(vec3 d,vec2 world){
    vec2 wind=vec2(-.0084,.0021)*uWeather.w;
    vec2 uv=world*.0029+d.xz*(1.18/(.093+max(.0,d.y)))+wind;
    mat2 octave=mat2(1.71,1.257,-1.257,1.71);
    float h=.46*noiseTile(uv);
    uv=octave*uv+wind*.13;
    h+=.275*noiseTile(uv);
    uv=octave*uv;
    h+=.161*noiseTile(uv);
    uv=octave*uv;
    h+=.078*noiseTile(uv);
    h+=.038*noiseTile(octave*uv);
    return smoothstep(.267,.735,h);
  }
  vec3 horizon(vec3 d){
    float angle=atan(d.z,d.x);
    float h=asin(clamp(d.y,-1.,1.));
    float high=smoothstep(-.012,.47,h);
    float night=uWeather.x;
    float rain=smoothstep(.804,.99,uWeather.y);
    // Only the sky of this CC0 panorama contributes. Buildings are generated
    // at their own world locations and the angular horizon is evaluated last.
    // sky.jpg holds just the rows above the skyline, see scripts/sky.py.
    vec2 uv=vec2(angle*.159155+.731,.0724638+max(h,-.038)*.7086377);
    vec3 photo=texture2D(panorama,uv).rgb;
    float gray=dot(photo,vec3(.29,.57,.14));
    vec3 cloud=mix(photo,vec3(gray),.61);
    float cover=stratus(d,cameraPosition.xz);
    float cityLight=citySector(d);
    float urban=clamp(.5+.29*cos(angle*8.+2.77)+.22*sin(angle*13.),.06,1.);
    float halo=exp(-abs(h-.015)*6.8);
    float lit=clamp(dot(d,uSun),0.,1.);
    float blue=smoothstep(.09,.77,h);
    vec3 twilight=mix(vec3(.29,.255,.30),vec3(.042,.083,.167),high);
    twilight=mix(twilight,vec3(.023,.042,.087),blue);
    vec3 rim=vec3(1.,.424,.169)*(1.-rain*.79)*(.37*pow(lit,8.)+.89*pow(lit,42.))*halo;
    twilight+=rim*(1.-cover*.54);
    twilight*=1.-cover*(.18+.31*high);
    vec3 dark=mix(vec3(.0046,.011,.029),vec3(.0009,.0025,.0067),high);
    vec3 sky=mix(twilight,dark,night);
    sky+=cloud*vec3(.61,.74,1.)*(.041+.124*smoothstep(.076,.48,gray))*(1.+3.*(1.-night));
    sky+=vec3(.012,.017,.024)*cover*(.48+.92*rain)*(.32+.68*cityLight);
    vec3 city=vec3(.035,.015,.006)*urban+vec3(.012,.006,.003);
    // Looking inland from the north, the city is a distant dome to the south.
    float distant=smoothstep(24500.,32100.,uDriver.x)*pow(max(.0,d.z),4.);
    sky+=city*(.49+cover*1.63+.67*rain)*halo*(.071+.94*cityLight+.29*distant);
    sky*=1.-night*(1.-cityLight)*.275;
    sky=mix(sky,vec3(.72,.79,.92)*dot(sky,vec3(.3,.57,.13)),rain*.43);
    return mix(uMist,sky,smoothstep(-.058,.039,h));
  }
`,n_=m+dd+`
  uniform vec4 uDriver; // s, x, steering heading relative to the road, beam
  uniform float uRainRate;
  uniform vec4 uWeather; // night, wet surface, cover, time
  uniform vec3 uMist;
  uniform float uHaze;
  float sat(float x){return clamp(x,0.,1.);}
  float sq(float x){return x*x;}
  float noise1(float x){return fract(sin(x*13.47)*3123.71);}
  float beamAt(vec3 world){
    if(uDriver.w<.5)return 0.;
    vec3 pos=(uBeamView*vec4(world,1.)).xyz;
    float high=step(1.5,uDriver.w);
    return beamLocal(pos,high,true)*1.57/(1.+.00145*pos.z*pos.z);
  }
  vec3 fogged(vec3 rgb,float d) {
    float extinction=uHaze*d;
    float visibility=exp(-extinction*(.28+.58*extinction));
    visibility*=1.-smoothstep(530.,812.,d);
    return mix(uMist,rgb,visibility);
  }
  float tube(float s){
    return step(${M.tunnels[0][0]}.,s)-step(${M.tunnels[0][1]}.,s);
  }
`,r_=new V(le.daySky),i_=class{scene;uniforms={uSun:{value:new F(-.861,0,-.508)},uDriver:{value:new I},uWeather:{value:new I},uRainRate:{value:0},uMist:{value:new V},uHaze:{value:.0023},uLens:{value:Array.from({length:12},()=>new I)},uFront:{value:Array.from({length:12},()=>new I)},uRear:{value:Array.from({length:12},()=>new I)},uCount:{value:0}};fog=new on(le.nightSky,.0023);sky;lamps;nearby=[];constructor(e,t){this.scene=e,Object.assign(this.uniforms,t.uniforms),e.fog=this.fog}async load(e){let[t,n]=await Promise.all([new Sr().loadAsync(`./world/sky.jpg`),e.environment()]);t.wrapS=gr,t.colorSpace=ur,this.scene.environment=n,this.sky=new z(new En(1050,48,20),new L({depthWrite:!1,side:1,uniforms:{...this.uniforms,panorama:{value:t},uClouds:{value:e_()}},vertexShader:`
        varying vec3 vDir;
        void main(){
          vDir=position;
          vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
          gl_Position=p.xyww;
        }`,fragmentShader:n_+Eg+t_+`
        varying vec3 vDir;
        void main(){
          vec3 d=normalize(vDir);
          vec3 sky=horizon(d);
          sky=citySkyline(sky,d);
          gl_FragColor=vec4(sky,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-990,this.scene.add(this.sky)}playerLights(e,t){let n=this.uniforms,{x:r,y:i,z:a,w:o}=n.uDriver.value,s=Math.min(n.uCount.value,n.uRear.value.length-1);n.uCount.value=s+1,n.uRear.value[s].set(i-a*2.24,r-2.24,.665,e?1:o?.39:0),n.uFront.value[s].set(i+a*2.066,r+2.066,a,.707),n.uLens.value[s].set(.675,.88,t,1)}update(e,t,n,r,i,a,o,s,c,l=0){let u=this.uniforms,d=j(e,12);u.uSun.value.x=c===2?.861:-.861,u.uDriver.value.set(e,t,n,r),u.uWeather.value.set(a,o,d,i),u.uRainRate.value=l,u.uHaze.value=this.fog.density=R.lerp(le.fogDay,le.fogNight,a)*(.76+o*.4+.288*l)*(1-d*.43),this.scene.environmentIntensity=R.lerp(le.environmentEvening,le.environmentNight,a)*(1-d*.7),this.fog.color.set(le.nightSky).lerp(r_,x(1-a)*.45),u.uMist.value.copy(this.fog.color),this.nearby.length=0;for(let t of s)t.s>e-86&&t.s<e+128&&this.nearby.push(t);let f=t=>Math.abs(t.s-e)*(t.s<e?1.46:1);this.nearby.sort((e,t)=>f(e)-f(t));let p=u.uCount.value=Math.min(this.nearby.length,u.uRear.value.length),m=this.nearby.length>p?Math.min(126,f(this.nearby[p])):126;for(let e=0;e<p;e++){let t=this.nearby[e],n=this.lamps?.(t),r=n?.tail[2]??t.length*.49,i=n?.head[2]??-t.length*.49;u.uRear.value[e].set(t.x-t.yaw*r,t.s-r,n?.tail[0]??t.width*.365,t.brake?1:.39);let a=1-R.smoothstep(f(t),m*.72,m);u.uLens.value[e].set(n?.head[1]??.69,n?.tail[1]??.81,t.blink?t.indicator:0,a),u.uFront.value[e].set(t.x-t.yaw*i,t.s-i,t.yaw,n?.head[0]??t.width*.36)}}},K=function(e){return e[e.Concrete=0]=`Concrete`,e[e.Steel=1]=`Steel`,e[e.Lamp=2]=`Lamp`,e[e.Barrier=3]=`Barrier`,e[e.Reflector=4]=`Reflector`,e[e.Panel=5]=`Panel`,e[e.Window=6]=`Window`,e[e.Wire=7]=`Wire`,e[e.LightGuide=8]=`LightGuide`,e[e.Spire=9]=`Spire`,e[e.Port=10]=`Port`,e[e.Stadium=11]=`Stadium`,e[e.Lining=12]=`Lining`,e[e.Exit=13]=`Exit`,e[e.Rail=14]=`Rail`,e[e.Sail=15]=`Sail`,e[e.Diverter=16]=`Diverter`,e[e.Signal=17]=`Signal`,e[e.Reader=18]=`Reader`,e[e.Cushion=19]=`Cushion`,e[e.Guard=20]=`Guard`,e[e.LightWell=21]=`LightWell`,e[e.TubeBand=22]=`TubeBand`,e[e.Kerb=23]=`Kerb`,e}({});function a_(e,t){return new L({uniforms:{...e.uniforms,uConcrete:{value:t},uExit:{value:dg()},uCheckpoint:{value:lg()}},vertexShader:`
      attribute vec3 style;
      attribute vec4 interval;
      uniform vec4 uWeather;
      centroid varying vec3 vWorld,vNormal,vColor,vStyle;
      centroid varying float vStation;
      centroid varying vec2 vUV,vBlock,vRight;
      void main(){
        vec4 p=instanceMatrix*vec4(position,1.);
        vNormal=normalize(mat3(instanceMatrix)*normal);
        vColor=instanceColor;vStyle=style;vUV=uv;
        vStation=interval.x+position.z*interval.y;
        vRight=normalize(interval.zw);
        if(style.x==0.||style.x==1.||style.x==3.||style.x==14.||style.x==12.||style.x>=21.){
          vec3 local=p.xyz-instanceMatrix[3].xyz;
          vStyle.y+=dot(local.xz,vRight);
          vStyle.z+=local.y;
        }
        if(style.x==20.){
          vStyle.y-=sign(style.y)*position.x;
          vStyle.z=position.y;
        }
        // Project across the stay in the camera plane. Sharing one transverse
        // coordinate across adjacent faces keeps a single cylindrical highlight.
        if(style.x==7.){
          vStyle.z=style.z*2.*(position.z+.5);
          vec3 across=cross(instanceMatrix[2].xyz,cameraPosition-instanceMatrix[3].xyz);
          vec2 basis=vec2(dot(across,instanceMatrix[0].xyz),dot(across,instanceMatrix[1].xyz));
          vUV=vec2(dot(basis,position.xy)/max(.001,abs(basis.x)+abs(basis.y)),position.z+.5);
        }
        vBlock=vec2(0.);
        if(style.x<12.){${wg}}
        if(style.x==5.||style.x==15.)vStyle.z+=position.y*length(instanceMatrix[1].xyz);
        vWorld=p.xyz;
        vec4 eye=viewMatrix*p;
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:n_+Eg+`
      uniform sampler2D uConcrete;
      centroid varying vec3 vWorld,vNormal,vColor,vStyle;
      centroid varying float vStation;
      centroid varying vec2 vUV,vBlock,vRight;
      float grid(float x,float edge) {
        float aa=fwidth(x)*.66+.0001;
        return (1.-smoothstep(edge-aa,edge+aa,abs(fract(x)-.5)))*(1.-smoothstep(.2,.8,aa));
      }
      ${Tg}
      ${fg}
      ${cg}
      ${ug}
      void main(){
        int kind=int(vStyle.x+.5);
        vec3 V=cameraPosition-vWorld;
        float d=length(V);
        V=normalize(V);
        vec3 N=normalize(vNormal);
        float s=vStation;
        float night=uWeather.x;
        float tunnel=tube(s);
        vec3 c=vColor;
        float x=vStyle.y;
        float y=vStyle.z;
        float angle=max(0.,dot(N,V));
        if(kind==6||(kind>=9&&kind<=11)){
          if(kind==6)c=facade(c,N,V);
          else if(kind==9)c=spire(N,V);
          else c=landmark(kind,c,N,V);
          c=cityMist(c,V,d);
        } else if(kind==13){
          c=fogged(texture2D(uExit,vUV).rgb*1.12,d);
        }else if(kind==21){
          c=fogged(lightWell(x,s,vWorld.y,N),d);
        }else if(kind==22){
          c=fogged(lampRibbon(s,x,N,d),d);
        }else if (kind==2||kind==8) {
          c=fogged(c*(kind==2?7.2:.81)*(.81+.19*night),d);
        } else {
          float stepS=mix(36.,12.,tunnel);
          float dz=mod(s+stepS*.5,stepS)-stepS*.5;
          vec2 row=lampPair(edgeLanes(s),tunnel);
          float lens=2.*x<row.x+row.y?row.x:row.y;
          vec3 toBulb=vec3(lens-x,mix(9.,5.2,tunnel)-y,dz);
          vec3 tint=fixtureBlend(s,tunnel);
          float intensity=(tunnel>.5?20.:66.)/(16.+dot(toBulb,toBulb));
          if(tunnel>.5){
            // A strip integrates many overlapping bulbs. Keep its weight
            // and direction continuous as the nearest circuit changes.
            float a=6.2831853*s/12.;
            toBulb.z=.49*sin(a);
            intensity=19.*(1.+.054*cos(a))/(24.+dot(toBulb,toBulb));
          }
          toBulb.xz=mat2(vRight,vec2(-vRight.y,vRight.x))*toBulb.xz;
          vec3 L=normalize(toBulb);
          vec3 light=vec3(.062,.092,.146)+vec3(.68,.75,.86)*(1.-night);
          float beam=beamAt(vWorld);
          light=light*(.68+.21*N.y)+tint*intensity*(.26+.74*sat(dot(N,L)))+vec3(.81,.9,1.)*beam*.83;
          if(tunnel>.5)light+=galleryLight(s)*(.041+.42*(1.-night))*vec3(.51,.73,1.);
          float roof=1.-smoothstep(10.,17.,min(abs(s-${M.tolls[0]}.),min(abs(s-${M.tolls[1]}.),abs(s-${M.tolls[2]}.))));
          if(roof>0.){
            light+=vec3(.32,.43,.58)*roof*(.53+.47*N.y);
            intensity+=.61*roof;
            tint=mix(tint,vec3(.76,.87,1.),roof);
          }
          vec2 tc=vec2(dot(vWorld.xz,vec2(.78,.55))+N.y*vWorld.y,vWorld.y+N.y*vWorld.z);
          if(kind==0||kind==3){
            vec3 concrete=texture2D(uConcrete,tc*vec2(.28,.39)).rgb;
            vec3 tintConcrete=mix(vec3(.48),concrete,kind==0?.33:.38);
            c*=tintConcrete;
            float joint=grid(vUV.x+.5,.004)+grid(vUV.y+.5,.008);
            c*=1.-.33*joint;
            if(kind==3){
              float dust=.81+.18*smoothstep(.03,.93,vUV.y);
              float scuff=texture2D(uConcrete,vec2(s*.052,tc.y*.87)).r;
              c*=dust*(.84+.23*scuff)*(.83+.17*step(.13,y));
            }
          }
          if(kind==23){
            c=kerbLight(s,y,N,light);
          }else if(kind==20){
            c=zinc(c,light,tint,intensity,L,N,V,x,s,d,dz);
          }else if(kind>=16){
            c=checkpoint(kind,vUV,beam,light,d);
          }else if(kind==1||kind==14){
            float rough=texture2D(uConcrete,tc*vec2(.26,.65)).r;
            vec3 normal=N;
            if(kind==14&&abs(N.y)<.2){
              // Profile of the two lobes in a corrugated beam. Filter out
              // the narrow ridges once their separation is sub-pixel.
              float detail=1.-smoothstep(.15,.55,fwidth(vUV.y));
              float slope=sin(vUV.y*12.56637-1.57)*detail;
              normal=normalize(N+vec3(0.,slope*.82,0.));
              float lap=grid(s/6.+.5,.008);
              float ly=abs(vUV.y-.5);
              float bolt=max(grid(s/3.+.5,.006),grid((s-.12)/6.+.5,.003));
              float head=bolt*(1.-smoothstep(.026,.092,abs(ly-.24)));
              float dirt=texture2D(uConcrete,vec2(s*.242,y*1.6)).r;
              c*=(.73+.26*slope-.24*lap+.25*dirt+.42*head)*(.72+.28*smoothstep(.02,.85,vUV.y));
              c+=vec3(.132,.157,.17)*head;
            }
            float spec=pow(sat(dot(normalize(V+L),normal)),25.)*intensity;
            float fres=pow(1.-angle,3.)*.063;
            float sky=sat(.53+normal.y*.76);
            vec3 metal=vec3(.255,.363,.529)*fres*(.22+.78*sky);
            metal+=tint*(spec*.96+exp(-abs(dz)*.26)*(.009+.024*sky));
            float polished=smoothstep(.006,.21,max(c.r,max(c.g,c.b)));
            c=c*light*(.58+.31*sky)+metal*(.73+.43*rough)*(.06+.94*polished);
          }else if(kind==5||kind==15){
            c=acoustic(c,light,s,y,N,V,angle);
            if(kind==15){
              float tail=max(0.,1.-abs(dz)/10.);
              float lip=3.90+1.436*tail*tail*tail-y;
              if(lip<0.)discard;
              c*=.81+.38*(1.-smoothstep(0.,.06,lip));
              c+=vec3(.114,.129,.15)*(1.-smoothstep(.03,.094,lip));
            }
          }else if(kind==12){
            c=wallLight(light,L,V,N,x,y,s,dz,d);
          }else if(kind==4){
            c=c*(.37+3.*beam+intensity*1.5);
          }else if(kind==7){
            float profile=sqrt(sat(1.-sq(vUV.x*2.)));
            float highlight=pow(sat(1.-sq((vUV.x-.12)*2.6)),4.);
            float closeUp=1.-smoothstep(.22,.74,fwidth(vUV.x));
            float wash=.15+.64*exp(-vUV.y*5.6)+.25*smoothstep(.76,1.,vUV.y);
            wash+=.32*exp(-.009*sq(y-9.)-.012*sq(dz));
            float crossSection=mix(1.17,.22+.77*profile+.65*highlight,closeUp);
            c*=(vec3(.22,.31,.432)+.21*light)*crossSection*wash;
          }else c*=light;
          if(y>7.&&kind==0)c+=vec3(.037,.067,.112)*(.36+.64*abs(N.z));
          c=fogged(c,d);
        }
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function o_(e){return new L({uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,...ap,vertexShader:`
      attribute vec4 lamp;
      attribute float reach;
      varying vec3 vColor;
      varying vec2 vUv;
      void main(){
        vec4 eye=viewMatrix*vec4(instanceMatrix[3].xyz,1.);
        float d=length(eye.xyz);
        eye.xyz*=max(.9,1.-.34/max(d,.01));
        eye.xy+=position.xy*lamp.w*(1.+d*.012);
        vColor=lamp.xyz*(1.-smoothstep(.483*reach,reach,d));vUv=uv;
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec3 vColor; varying vec2 vUv;
      void main(){
        vec2 p=vUv-.5;float r=length(p);
        float rad=.105*exp(-r*10.)+.27*exp(-r*37.)+.64*exp(-r*95.);
        float streak=.04*exp(-abs(p.y)*230.-abs(p.x)*10.);
        gl_FragColor=vec4(vColor*(rad+streak),1.);
      }`})}function s_(e,t,n,r,i,a=!1){let o=0xb3bdc6,s=5989486,c=r;e.box(c(0,.42),.46,.92,.58,K.Concrete,9607069),e.box(c(0,.89),.492,.071,.63,K.Steel,s),e.box(c(0,1.04),.297,.325,.431,K.Steel,o),e.arch(c(0,0),c(i+.61,0),o),a||(e.box(c(0,1.25),.292,.059,.419,K.Steel,s),e.box(c(.118,1.642),.042,.449,.185,K.Steel,8687256));let l=u(t,!1),d=(e,t)=>c(i+e,t+e*.302),f=-.294*n;if(e.box(d(0,9.188),1.326,.115,.314,K.Steel,s,0,0,f),e.box(d(0,9.112),1.285,.056,.282,K.Steel,3423561,0,0,f),a)e.box(d(0,9.072),1.087,.034,.211,K.Lamp,l,0,0,f);else{for(let t of[-.383,0,.383])e.box(d(t,9.066),.364,.036,.201,K.Lamp,l,0,0,f);e.box(d(.645,9.129),.05,.208,.303,K.Steel,s,0,0,f),e.box(d(-.67,9.148),.06,.186,.317,K.Steel,o,0,0,f)}e.flare(d(0,8.967),l,a?7.2:8.36,a?.97:1.13)}function c_(e,t,n,r){let i=n+r*.52;s_(e,t,r,(e,n)=>[i-r*e,n,t],r*(i-ot(t,r)))}var l_=new Int16Array([-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-218,-220,-221,-222,-220,-216,-213,-209,-206,-204,-202,-202,-203,-198,-197,-205,-210,-208,-203,-204,-207,-208,-202,-194,-186,-182,-181,-181,-181,-182,-190,-198,-205,-213,-221,-225,-226,-225,-226,-228,-227,-219,-214,-213,-201,-183,-172,-167,-164,-161,-159,-158,-159,-160,-158,-158,-158,-159,-162,-161,-158,-158,-160,-161,-160,-159,-158,-161,-166,-172,-184,-204,-228,-251,-274,-297,-320,-342,-361,-382,-406,-407,-394,-379,-367,-357,-348,-339,-326,-301,-272,-251,-237,-228,-220,-214,-215,-226,-245,-266,-293,-331,-372,-402,-415,-417,-416,-421,-430,-434,-428,-421,-418,-413,-407,-395,-378,-360,-334,-295,-258,-224,-201,-194,-198,-205,-207,-205,-202,-199,-198,-196,-195,-200,-210,-216,-217,-216,-212,-209,-205,-204,-211,-230,-242,-250,-253,-250,-252,-251,-244,-239,-236,-232,-226,-216,-207,-209,-224,-244,-268,-295,-332,-376,-420,-460,-490,-510,-518,-520,-518,-514,-511,-508,-504,-500,-496,-491,-486,-481,-476,-469,-453,-432,-410,-388,-364,-338,-311,-284,-264,-262,-268,-267,-251,-228,-204,-178,-147,-114,-87,-78,-77,-79,-81,-83,-84,-81,-79,-78,-74,-72,-71,-71,-70,-70,-70,-69,-67,-65,-66,-70,-75,-81,-81,-73,-66,-70,-79,-87,-88,-89,-88,-87,-86,-85,-86,-89,-93,-98,-98,-94,-93,-93,-93,-94,-95,-96,-97,-98,-98,-97,-93,-89,-86,-82,-79,-80,-84,-89,-93,-93,-92,-92,-94,-98,-102,-104,-105,-105,-101,-92,-82,-73,-64,-61,-61,-62,-63,-64,-66,-68,-69,-70,-70,-71,-72,-75,-81,-87,-97,-113,-130,-140,-143,-144,-145,-150,-162,-170,-167,-159,-161,-171,-182,-189,-196,-205,-218,-228,-233,-237,-237,-233,-229,-226,-223,-219,-213,-206,-201,-204,-212,-216,-214,-210,-206,-202,-199,-196,-196,-198,-201,-207,-215,-223,-229,-230,-228,-226,-225,-223,-221,-219,-218,-215,-212,-208,-205,-201,-199,-197,-196,-198,-201,-204,-208,-214,-220,-221,-218,-217,-221,-224,-223,-220,-221,-226,-232,-233,-228,-221,-213,-208,-206,-206,-210,-214,-218,-219,-220,-220,-220,-221,-223,-225,-226,-225,-227,-234,-242,-243,-237,-236,-239,-233,-225,-218,-212,-207,-206,-207,-209,-212,-216,-221,-226,-230,-235,-240,-246,-252,-258,-264,-269,-267,-259,-253,-250,-255,-259,-255,-246,-235,-221,-206,-198,-196,-196,-198,-199,-201,-213,-231,-239,-238,-236,-233,-231,-229,-227,-225,-224,-222,-221,-219,-218,-218,-220,-222,-223,-225,-226,-228,-230,-231,-227,-216,-201,-188,-180,-179,-180,-185,-183,-176,-185,-198,-204,-204,-201,-201,-202,-203,-206,-210,-222,-232,-223,-216,-221,-228,-233,-236,-234,-230,-222,-210,-202,-197,-195,-196,-197,-198,-200,-201,-202,-204,-206,-208,-210,-213,-218,-226,-228,-223,-220,-220,-218,-215,-218,-220,-219,-223,-228,-232,-237,-240,-242,-244,-247,-246,-238,-231,-226,-224,-229,-236,-237,-222,-207,-205,-214,-216,-211,-211,-215,-217,-214,-209,-207,-206,-201,-196,-198,-206,-217,-223,-220,-221,-220,-218,-218,-213,-212,-218,-225,-230,-231,-230,-230,-234,-240,-239,-233,-230,-228,-226,-224,-223,-221,-220,-218,-217,-216,-215,-212,-207,-207,-212,-218,-223,-230,-236,-239,-241,-241,-239,-237,-235,-231,-227,-224,-220,-220,-219,-216,-210,-206,-208,-206,-200,-196,-194,-192,-190,-188,-186,-184,-182,-180,-178,-177,-176,-174,-173,-174,-179,-188,-197,-206,-214,-219,-220,-220,-219,-218,-218,-217,-217,-216,-215,-215,-218,-226,-238,-237,-227,-216,-212,-218,-225,-229,-223,-215,-216,-219,-222,-224,-224,-221,-217,-214,-211,-212,-214,-217,-220,-224,-230,-238,-244,-239,-222,-212,-209,-206,-204,-201,-199,-197,-198,-206,-216,-227,-237,-247,-258,-268,-278,-284,-280,-276,-277,-274,-262,-248,-239,-232,-227,-225,-224,-223,-222,-222,-220,-219,-217,-215,-214,-212,-210,-209,-207,-206,-204,-203,-202,-201,-200,-199,-197,-195,-193,-190,-188,-185,-183,-181,-182,-183,-185,-187,-188,-190,-192,-194,-195,-196,-198,-199,-200,-201,-202,-203,-204,-205,-207,-208,-209,-210,-212,-213,-215,-216,-214,-209,-203,-200,-198,-197,-196,-192,-188,-186,-186,-186,-185,-183,-181,-180,-182,-185,-189,-193,-194,-189,-185,-186,-190,-192,-193,-193,-192,-189,-181,-173,-172,-174,-175,-175,-175,-176,-181,-190,-203,-217,-223,-222,-222,-225,-231,-235,-237,-236,-234,-235,-238,-239,-237,-228,-216,-202,-192,-186,-179,-172,-166,-161,-156,-154,-155,-155,-156,-156,-157,-157,-158,-158,-158,-153,-124,-98,-94,-93,-91,-87,-90,-97,-100,-99,-103,-130,-154,-158,-157,-157,-156,-156,-157,-160,-165,-170,-175,-179,-183,-183,-172,-153,-136,-129,-129,-131,-135,-140,-146,-152,-161,-168,-168,-167,-165,-163,-161,-159,-157,-155,-156,-159,-163,-167,-171,-175,-179,-183,-187,-190,-192,-192,-187,-179,-174,-170,-167,-164,-161,-157,-157,-159,-165,-172,-172,-167,-165,-165,-161,-158,-160,-165,-173,-180,-184,-186,-187,-188,-187,-188,-189,-192,-194,-192,-189,-186,-188,-192,-194,-191,-184,-180,-180,-182,-185,-189,-194,-197,-199,-197,-194,-192,-193,-194,-195,-195,-196,-198,-200,-204,-207,-210,-211,-209,-208,-206,-204,-203,-202,-202,-202,-203,-203,-205,-207,-211,-214,-215,-213,-210,-207,-206,-208,-211,-215,-218,-217,-213,-209,-205,-202,-200,-197,-196,-196,-196,-196,-197,-197,-195,-192,-189,-187,-186,-184,-184,-183,-182,-182,-182,-183,-183,-183,-183,-183,-183,-183,-184,-184,-186,-189,-192,-193,-194,-195,-197,-198,-199,-200,-199,-198,-196,-196,-196,-196,-197,-197,-198,-198,-199,-199,-200,-200,-201,-201,-202,-202,-202,-201,-199,-196,-192,-189,-186,-182,-179,-175,-172,-169,-166,-164,-165,-169,-172,-176,-179,-183,-186,-189,-192,-193,-190,-187,-183,-179,-175,-171,-167,-165,-164,-165,-168,-167,-162,-160,-161,-168,-183,-200,-214,-219,-221,-222,-221,-219,-216,-214,-214,-215,-216,-217,-215,-210,-204,-199,-196,-194,-192,-191,-190,-189,-188,-187,-186,-185,-185,-184,-183,-182,-181,-180,-179,-178,-177,-176,-176,-180,-189,-205,-229,-254,-279,-296,-295,-284,-268,-250,-236,-226,-217,-206,-195,-185,-177,-169,-161,-153,-141,-128,-128,-128,-122,-123,-123,-120,-121,-126,-122,-104,-94,-100,-118,-130,-133,-136,-139,-137,-139,-139,-139,-139,-139,-138,-138,-138,-138,-138,-138,-137,-137,-137,-136,-136,-135,-134,-134,-133,-133,-132,-132,-131,-131,-131,-131,-131,-131,-131,-131,-131,-131,-132,-132,-132,-132,-132,-132,-132,-132,-132,-132,-131,-131,-131,-130,-130,-129,-129,-129,-130,-131,-131,-132,-133,-134,-134,-135,-134,-133,-134,-135,-135,-131,-128,-125,-123,-122,-122,-123,-125,-126,-125,-123,-121,-120,-120,-121,-124,-125,-127,-130,-133,-135,-135,-133,-131,-124,-121,-119,-118,-120,-121,-123,-123,-123,-123,-123,-123]),u_=new vr(ci.map(([e,t])=>new F(e,0,t))),d_=new F,f_=new F;function p_(e,t){let n=x((708-e)/366);u_.getPointAt(n,d_),u_.getTangentAt(n,f_);let r=D(e)-.035-A(.2,1,n)*(D(e)-2.61);return{x:d_.x+t*f_.z,y:r,z:d_.z-t*f_.x}}function m_(e,t,n){for(let r=Math.max(342,Math.ceil(t/6)*6);r<Math.min(n,708);r+=6){let t=(e,t,n=0)=>{let i=p_(r+n,e);return[i.x,i.y+t,i.z]},n=(n,i,a,o,s,c)=>e.worldLink(t(n,i),t(n,i,6),a,o,s,c,a>1?.78:.083,r);if(n(-.3,-.48,10.51,.79,K.Concrete,8358292),n(-.3,-1.02,6.84,.81,K.Concrete,0x9ca5ae),r%60==0&&r<636){let n=t(0,-1.37);e.worldLink(n,[n[0],-2,n[2]],2.45,2.48,K.Concrete,9542564,.08,r),e.worldLink(t(-3.76,-1.84),t(3.76,-1.84),2.41,1.12,K.Concrete,0xa2abb5,.08,r)}for(let i of[-5.33,4.73])i>0&&r>=636||(n(i,.12,.43,.49,K.Barrier,0x999eaa),n(i,.5,.14,.26,K.Rail,8620433),n(i,.92,.13,.091,K.Steel,9608618),e.worldLink(t(i,.32),t(i,.91),.13,.14,K.Steel,6976130,.01,r));if(r%36==0&&(e.worldLink(t(-5.4,.31),t(-5.4,8.83),.14,.14,K.Steel,8622500,.03,r),e.worldLink(t(-5.4,8.8),t(-2.87,9.18),.12,.14,K.Steel,8622500,.03,r),e.worldLink(t(-3.48,9.08),t(-2.46,9.08),.41,.138,K.Lamp,u(-r,!1),.01,r),e.worldFlare(t(-2.96,9),u(-r,!1),6.4,.86)),r===636){let n=t(5.33,.51);e.worldBox(...n,.95,.96,.91,K.Barrier,8884635,0,-.3,0,0,r),e.worldBox(...t(5.33,.91),.94,.17,.92,K.Reflector,0xffc460,0,-.3,0,0,r)}}}var h_=[4454.5,30431.6,40662],g_=E.halfLength+4,__=g_+216;function v_(e){for(let t of h_){let n=e-t;if(n>g_&&n<__)return A(g_,g_+6,n)*(1-A(__-14,__,n))}return 0}var y_=45864,b_=6,x_=[-1,1];function S_(e){let t=x(e/36,0,l_.length-4),n=Math.floor(t),r=t-n,i=l_[n],a=l_[n+1],o=l_[n+2],s=l_[n+3],c=-i+3*(a-o)+s,l=3*(i-2*a+o),u=3*(o-i);return(((c*r+l)*r+u)*r+i+4*a+o)/60}function C_(e,t,n,r){return A(t-r,t,e)*(1-A(n,n+r,e))}function w_(e){return(2+2*A(588,732,e)-C_(e,2280,3372,168)-A(22272,22464,e)-A(40956,41148,e))*(M.laneWidth*.5)}var T_=e=>-10.2*A(7188,7608,e)*(1-A(11448,11904,e));function E_(e){let t=S_(e),n=Ce(e)-w_(e)-2.48,r=t+tt(e),i=.5*(r+n-Math.hypot(r-n,.47));if(e<837){let t=Math.max(0,360-e),n=-15.85-1.48*A(426,600,e)-4.77*A(584,774,e)-t*t*t*1155e-8;return n+(i-n)*A(720,837,e)}return i+=(-19.6-i)*C_(e,12640,13263,180),i+=(-22.4-i)*C_(e,18145,18726,168),i+=(-22.4-i)*C_(e,16452,16746,114),e>45237&&(i+=1.04*A(45237,45428,e)),i*(1-C_(e,7872,11196,252))}function e1(e,t){let n=e<360,r=k(e,E_(e)+(n?0:t));if(n){let n=k(e-1,E_(e-1)),i=k(e+1,E_(e+1));r.yaw=Math.atan2(i.x-n.x,n.z-i.z),r.x+=t*Math.cos(r.yaw),r.z+=t*Math.sin(r.yaw)}return r.y+=T_(e),r}function t1(e,t,n){if(e>=360)return[t,n,e];let r=e1(e,t-E_(e)),i=e;for(let e=0;e<7;++e){let e=k(i);i+=(r.x-e.x)*Math.sin(e.yaw)-(r.z-e.z)*Math.cos(e.yaw)}let a=k(i);return[(r.x-a.x)*Math.cos(a.yaw)+(r.z-a.z)*Math.sin(a.yaw),r.y+n-a.y,i]}function n1(e,t,n,r){if(t>=7800&&t<11600||M.bridges.some(([e,n])=>t>=e&&t<=n)||D(t)+r<7.6)return;let i=w_(t)*1.65,a=0xa2acb4;e.box([n,r-2.42,t],i,1.32,2.83,K.Concrete,a);for(let o of[-1,1]){let s=n+o*i*.31;e.box([s,r-1.65,t],1.52,.47,1.88,K.Steel,4673889),e.link([s,r-2.95,t],[s,-D(t)-2,t],2.05,2.22,K.Concrete,a),e.link([s,r-5.42,t],[s+o*i*.13,r-2.89,t],1.86,1.52,K.Concrete,a)}}function r1(e,t,n,r,i){let a=4.77-.335*(7.5-w_(t));s_(e,-t,i,(e,a)=>t1(t,n-i*e,r+a),a,!0)}function i1(e,t,n,r){let i=M.cutCrossings.find(([e,r,i])=>Math.abs(t-e-n*i)<r*.5+1.24);if(!i&&t!==5220&&t!==17604)return!1;let a=i?D(i[0])+5.67:t===5220?17.17:11.77,o=i?t:t===5220?5224:17596,s=[n-r*2.43,a-D(o),o];return e.box(s,.41,.15,2.13,K.Lamp,0xffd7a3),e.flare(s,0xffd7a3,4.3,.56),!0}function a1(e,t){let n=E_(t)-.3,r=w_(t)+2.45,i=(e,r,i=0)=>[n+e,r,t+i];e.box(i(0,7.16),r*2,.99,24,K.Steel,6516347);for(let t of[-1,1]){e.box(i(0,7.03,t*12),r*2,.64,.25,K.Steel,556418),e.box(i(0,6.72,t*12),r*2,.073,.26,K.LightGuide,0xb8e6ff);for(let n of[-1,1])e.box(i(t*(r-.58),3.34,n*6),.59,6.66,.72,K.Concrete,9936814)}for(let n=-w_(t)+1.875;n<w_(t);n+=3.75){let t=n+.3;for(let n of[-7,0,7])e.box(i(t,6.6,n),.28,.14,1.7,K.Lamp,0xc3e6ff);e.box(i(t,6.41,11.87),.11,.83,.11,K.Steel,9938093),e.box(i(t,5.94,11.87),1.24,.93,.26,K.Steel,2371388),e.box(i(t,5.96,12.03),.08,.51,.07,K.Lamp,4849537);for(let n of x_)e.link(i(t+n*.26,5.96,12.03),i(t,5.69,12.03),.072,.077,K.Lamp,4849537);e.flare(i(t,5.9,12.14),4849537,2.12,.74)}}function o1(e,t,n){m_(e,t,n);for(let r of h_)r>=t&&r<n&&a1(e,r);let r=Math.max(168,Math.ceil(t/b_)*b_);for(let t=r;t<n&&t<45864;t+=b_){let n=t+b_,r=E_(t),i=E_(n),a=T_(t),o=T_(n),s=w_(t),c=w_(n),l=j(t+3),d=a<-7.5&&r>-20,f=(s,c,l,u,d,f,p,m=.058)=>e.link(t1(t,r+s,a+l),t1(n,i+c,o+l),u,d,f,p,m);f(-.3,-.3,-.49,s+c+3.04,.81,K.Concrete,7634052,.64),f(-.3,-.3,-1.11,(s+c)*.79,.85,K.Concrete,8885152,.48),(t%72==0&&t!==31536&&t!==44640||t===31506||t===44658)&&n1(e,t,r,a),l&&f(-.3,-.3,5.97,s+c+4.71,.86,K.Concrete,0x9ca6b7,.52);for(let n of x_){if(n<0&&t>=636&&t<708)continue;let i=n*(s+(n<0?1.58:.98)),o=n*(c+(n<0?1.58:.98)),p=(e,t,r,a,s,c)=>f(i+n*e,o+n*e,t,r,a,s,c);p(.17,.071,.48,.54,K.Barrier,0x9aa3ae),p(.11,.466,.139,.265,K.Rail,8685969),p(.12,.91,.126,.088,K.Steel,9608618);for(let r of[0,.5]){let a=t+r*b_;e.box(t1(a,E_(a)+i+r*(o-i)+n*.17,T_(a)+.61),.096,.65,.115,K.Steel,6911107)}if(t%18==0&&e.box(t1(t,r+i,a+.69),.091,.105,.146,K.Reflector,0xffc7a6),l&&p(.6,2.78,.65,5.63,K.Concrete,0xb9c0c6),(l||d)&&t%12==0&&t!==7740){let o=[r+i-n*2.42,a+(l?5.36:6.8),t];if(l||o[0]>-9.45){let n=l?5.62:-.62;e.box([o[0],(n+o[1])/2,t],.103,n-o[1],.112,K.Steel,8226969)}else{let s=r+i+n*.42;e.box([s,a+3.65,t],.132,6.62,.13,K.Steel,8292503),e.link([s,a+6.88,t],[o[0],a+6.92,t],.113,.106,K.Steel,8292503)}e.box(o,.41,.15,2.5,K.Lamp,u(-t,!0)),e.flare(o,u(-t,!0),4.7,.83)}if(!l&&!d&&t%36==0&&!h_.some(e=>Math.abs(e-t)<14)){let o=r+i+n*.45;i1(e,t,o,n)||r1(e,t,o,a,n)}}}}var s1=3,c1=366/s1,l1=class{mesh;constructor(e){let t=(y_-168)/s1+c1,n=new Float32Array((t+2)*6),r=new Float32Array((t+2)*8),i=new Uint16Array(t*6);for(let e=0;e<=t+1;++e){let a=e<=c1,o=a?342+s1*e:168+s1*(e-c1-1),s=E_(o),c=a?3.75:w_(o),l=T_(o),u=j(o)||s>-20&&l<-7.5;for(let t=0;t<2;++t){let i=t?c+1.16:-c-1.76,s=a?p_(o,i):e1(o,i),l=e*2+t;n.set([s.x,s.y,s.z],l*3),r.set([i,o,c,a?-1:Number(u)],l*4)}let d=2*e;e!==c1&&e<=t&&i.set([d,d+1,d+3,d,d+3,d+2],6*(a?e:e-1))}let a=new bn;a.setAttribute(`position`,new mr(n,3)),a.setAttribute(`section`,new mr(r,4)),a.setIndex(new mr(i,1));let o=new L({uniforms:{...e.uniforms},vertexShader:`
        attribute vec4 section;
        varying vec4 vRoad;
        varying float vRange;
        void main(){
          vRoad = section;
          vec4 eye = viewMatrix * vec4(position,1.);
          vRange = length(eye.xyz);
          gl_Position = projectionMatrix * eye;
        }
      `,fragmentShader:n_+`
        varying vec4 vRoad;
        varying float vRange;
        void main(){
          float x = vRoad.x, s = vRoad.y, halfRoad = vRoad.z;
          float roof = max(0.,vRoad.w);
          float wet = uWeather.y * (1.-.84*roof);
          float aa = max(.013,.65*fwidth(x));
          float edge = abs(abs(x)-halfRoad);
          float stripe = abs(mod(halfRoad-x+1.875,3.75)-1.875);
          if (vRoad.w >= 0. && s > 588. && s < 708.) {
            // Mark the gore between the two outgoing pairs of lanes. The
            // apron at their shared end has no solid shoulder across it.
            if (s < 671.) edge = abs(abs(x-halfRoad+3.75)-3.75);
            else if (x < 0.) edge = 2.;
          }
          float dash = 1.-smoothstep(1.7,2.1,abs(mod(s+6.,12.)-6.));
          float paint = max(1.-smoothstep(.085-aa,.085+aa,edge),
            dash*(1.-smoothstep(.07-aa,.07+aa,stripe))*step(abs(x),halfRoad-.52));
          paint *= 1.-smoothstep(.16,.67,aa);
          float run = mod(s+18.,36.)-18.;
          float shift = abs(x+.3)-halfRoad+.7;
          float station = s - run;
          float grain = sin(s*6.3+x*21.2)*sin(s*1.3-x*26.);
          float patchGain = .86+.11*sin(.4*s-.93*x)+.07*grain*(1.-smoothstep(.03,.16,aa));
          vec3 albedo = mix(vec3(.045,.054,.067)*patchGain*(1.-wet*.4),vec3(.58,.58,.54),paint);
          vec3 colour = fixtureBlend(-s,roof);
          float dist = mix(run,mod(s+6.,12.)-6.,roof);
          float light = 48./(78.+dist*dist+shift*shift);
          vec3 sky = vec3(.064,.091,.149)+vec3(.6,.65,.7)*(1.-uWeather.x)*(1.-roof);
          vec3 c = albedo*(sky+colour*light);
          float ray = (x+.3)/(halfRoad-.7);
          float sheen = exp(-12.*sq(abs(ray)-1.))*(.12+.64*exp(-abs(run)*.42));
          c += fixtureColor(-station,0.)*(wet*.12*patchGain*sheen*(1.-roof));
          gl_FragColor = vec4(fogged(c, vRange),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});this.mesh=new z(a,o),this.mesh.name=`Встречное полотно · ЗСД`,this.mesh.frustumCulled=!1}update(e){let t=Math.floor(e/M.segment)*M.segment,n=Math.max(168,t+M.minSegment*M.segment),r=Math.min(y_,t+(M.maxSegment+1)*M.segment);this.mesh.visible=r>n;let i=n<708?0:(n-168)/s1+c1,a=(r-168)/s1+c1;this.mesh.geometry.setDrawRange(i*6,Math.max(0,a-i)*6)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},u1=[0,1,2,3].map(e=>te.flatMap(t=>{let n=t.kind===`van`||t.kind===`truck`,r=t.kind===`sport`,i=n?[0,.38,1.3,2.1][e]:r?[1.7,1,.4,0][e]:1;return Array(Math.round(t.weight*i)).fill(t)})),d1=he(2247687),f1=Array.from({length:512},(e,t)=>({spacing:(d1()-.5)*.56,lateral:(d1()-.5)*.32,model:u1[t%4][Math.floor(d1()*u1[t%4].length)],paint:d1(),occupancy:d1(),warmth:d1()**.61,power:.74+d1()*.52})),p1=[45.7,51.3,55.8,63.1],m1=[31.4,28.5,25.7,22.3].map(function(e){let t=(e*e-E.speed**2)/432,n=g_/E.speed,r=e*(n+432/(e+E.speed)),i=r-__;return{speed:e,clock:function(n){let r=0;for(let a of h_){let o=n-a;if(o<-__)break;if(o<=__){let n=Math.max(0,Math.abs(o)-g_),s=Math.sqrt(E.speed**2+2*t*n),c=Math.min(g_,Math.abs(o))/E.speed+2*n/(s+E.speed);return a+r+i+Math.sign(o)*c*e}r+=2*i}return n+r},station:function(a){let o=0;for(let s of h_){let c=a-s-o-i;if(c<-r)break;if(c<=r){let r=Math.abs(c)/e,i=Math.max(0,r-n);return s+Math.sign(c)*(r*E.speed+t*i*i*.5)}o+=2*i}return a-o},speedAt:function(n){for(let e of h_){let r=Math.abs(n-e);if(r<=__)return Math.sqrt(E.speed**2+2*t*Math.max(0,r-g_))}return e}}}),h1=e=>e>=2?342:168,g1=(e,t,n)=>t>=2&&e<708?p_(e,11.25+n):e1(e,w_(e)+n),_1=new F(0,1,0),v1={"Free Ride":.4,"Light Traffic":.69,"Heavy Traffic":1,Adaptive:.91},y1=class{traffic;group=new Tt;car={id:0,model:te[0].key,kind:te[0].kind,paint:0,length:0,width:0,height:0,s:0,x:0,speed:0,indicator:0,blink:!1,brake:0};lights;surface;matrix=new H;front=new F;rear=new F;constructor(e,t,n){this.traffic=n,this.lights=new sg(t),this.surface=new l1(t),this.group.add(this.surface.mesh),this.group.name=`Встречное направление · ЗСД`,this.group.add(this.lights.mesh),e.add(this.group)}update(e,t,n){let{s:r}=e,i=k(r,e.x),a=this.car;this.lights.mesh.count=0,this.surface.update(r);let o=328+n*37,s=136+n*18,c=v1[this.traffic.mode];for(let e=0;e<p1.length;e++){let l=p1[e],u=h1(e),d=m1[e],f=t*d.speed,p=Math.floor((d.clock(r-s)+f)/l),m=Math.ceil((d.clock(r+o)+f)/l);for(let t=p;t<=m;t++){let p=t*p1.length+e,m=f1[rt(p,f1.length)];if(m.occupancy>c)continue;let h=d.station((t+m.spacing)*l-f);if(h<u||h>45864)continue;let g=w_(h),_=h<780?1:A(.82,1,g/1.875-e);if(_<=0)continue;let v=h-r,y=Math.abs(v),b=v>0?o:s;if(y>=b)continue;let x=m.lateral-(e+.5)*3.75,S=e>=2&&h<708?11.25+x:g+x,C=g1(h,e,x),w=g1(h-2,e,x),ee=g1(h+2,e,x),te=_*A(u,u+72,h)*(1-A(y_-72,y_,h))*(1-A(b-54,b,y)),{model:ne}=m;a.model=ne.key;let re=this.traffic.graphics.anchors(a),ie=v_(h);this.front.set(w.x,w.y,w.z),this.rear.set(ee.x,ee.y,ee.z),this.matrix.lookAt(this.rear,this.front,_1).setPosition(C.x,C.y,C.z);let ae=(101+n*13)*(v>0?1:.66);if(y<ae){let e=te*(1-A(ae-37,ae,y)),t=Math.hypot(C.x-i.x,C.y-i.y,C.z-i.z),n=j(h)>0||T_(h)<-7.5&&E_(h)>-20;a.id=rt(p,f1.length),a.x=-(S+.3+Math.sign(S)*(7.5-g)),a.s=-h,a.speed=d.speedAt(h),a.paint=m.paint,a.brake=ie,a.kind=ne.kind,a.width=ne.width,a.height=ne.height,a.length=ne.length,this.traffic.graphics.oncoming(a,this.matrix,t,v,e,n)}this.lights.add(this.matrix,re,ne.width,ne.length,te,m.warmth,m.power,ie)}}this.lights.commit()}dispose(){this.group.removeFromParent(),this.lights.dispose(),this.surface.dispose(),this.group.clear()}},b1=[void 0,void 0,{s:M.laneDrops[1],speed:0,length:0},{s:M.laneDrops[0],speed:0,length:0}];function x1(e){return Math.sqrt(E.speed**2+5.2*Math.max(0,e-41))}var S1=(e,t)=>e.s-t.s-(e.length+t.length)*.5,C1=class e{id=0;lane=0;targetLane=0;s=0;x=0;yaw=0;speed=0;acceleration=0;length=0;width=0;height=0;kind=`sedan`;model=te[0].key;paint=0;brake=!1;indicator=0;blink=!1;brakeHold=0;maxAccel=0;desired=0;politeness=0;reaction=0;changeTime=0;changeDuration=0;nextDecision=0;offset=0;coast=0;emergencyLimit=1/0;spawn(e,t,n,r,i){this.id=e,this.s=t,this.lane=this.targetLane=n,this.offset=(i.random()-.5)*.34,this.x=c[n]+this.offset,this.yaw=this.acceleration=this.changeTime=this.brakeHold=0,this.emergencyLimit=1/0,this.brake=this.blink=!1,this.indicator=0,this.width=r.width,this.height=r.height,this.length=r.length,this.kind=r.kind,this.model=r.key,this.paint=i.random();let a=this.kind===`truck`||this.kind===`van`,o=i.random();this.maxAccel=(a?1:1.65)+o*1.2,this.politeness=.47-o*.35,this.reaction=i.headway*(1.3-o*.5)+(a?.27:0),this.desired=Math.min(a?25:42,i.desiredSpeed(n)+(this.kind===`sport`?3:0));let s=this.desired*(.84+i.random()*.15),l=ut(t,260)-t;return this.speed=Math.min(s,l<-18?Math.sqrt(E.speed**2+2*this.maxAccel*(-l-18)):x1(l)),this.coast=this.kind===`sport`?0:a?.52:.26,this.nextDecision=.5+i.random()*5,this.changeDuration=3.9-o*1.15+(a?.65:0),this}follow(e){let t=1-(this.speed/this.desired)**4;if(!e)return this.maxAccel*t;let n=this.speed-e.speed,r=2.4+Math.max(0,this.speed*this.reaction+this.speed*n/(2*Math.sqrt(this.maxAccel*2.8)));return Math.max(-8.2,this.maxAccel*(t-(r/Math.max(.1,S1(e,this)))**2))}think(e,t,n){let r=w1(t[this.lane],this);this.acceleration=this.follow(r);let i=ut(this.s,E.halfLength+3)-this.s;if(i<E.approach){let e=x1(i);this.acceleration=Math.min(this.acceleration,Math.max(-4.6,(e-this.speed)*2.8))}if(this.emergencyLimit=r?r.s-(r.length+this.length)*.5-.5:1/0,this.lane!==this.targetLane){let e=w1(t[this.targetLane],this);this.acceleration=Math.min(this.acceleration,this.follow(e)),e&&(this.emergencyLimit=Math.min(this.emergencyLimit,e.s-(e.length+this.length)*.5-.5));return}if(i<E.stayInLane)return;let a=b1[this.lane],o=a&&a.s-this.s<420;if(o&&(this.acceleration=Math.min(this.acceleration,this.follow(a)),this.emergencyLimit=Math.min(this.emergencyLimit,a.s-this.length*.5-1)),this.nextDecision-=e,this.nextDecision>(o?.2:0))return;this.nextDecision=o?.52:.7+1.6*n.random();let s=o?-1/0:n.incentive,c=this.lane;for(let e of[this.lane-1,this.lane+1]){if(!t[e]||e>=ct(this.s+560)||!o&&e<2&&this.kind===`truck`)continue;let n=this.gain(t[e],e);n>s&&(s=n,c=e)}this.lane!==c&&(this.targetLane=c,this.indicator=c<this.lane?-1:1,this.changeTime=-.65-n.random()*.38,t[c].push(this))}gain(t,n){let r,i;for(let e of t)e.s>=this.s?(!r||e.s<r.s)&&(r=e):(!i||e.s>i.s)&&(i=e);if(r&&S1(r,this)<7+this.speed*.52+Math.max(0,this.speed-r.speed)*2.8||i&&S1(this,i)<6+i.speed*.53+Math.max(0,i.speed-this.speed)*(i instanceof e?3:4.5))return-1/0;let a=this.follow(r);if(a<-1.7)return-1/0;let o=0;if(i instanceof e){let e=i.follow(this);if(e<-2.6)return-1/0;o=Math.max(0,i.follow(r)-e)}let s=n>this.lane?this.coast:-.06;return a-this.acceleration-this.politeness*o+s}lateralAt(e){if(this.lane===this.targetLane)return this.x;let t=Math.min(1,Math.max(0,(this.changeTime+e)/this.changeDuration)),n=c[this.targetLane]-c[this.lane];return c[this.lane]+this.offset+n*t*t*(3-2*t)}move(e){let t=Math.max(0,this.speed+this.acceleration*e),n=this.s+(this.speed+t)*e*.5;if(this.s=Math.max(this.s,Math.min(this.emergencyLimit,n)),this.speed=n>this.emergencyLimit?0:t,this.brakeHold=this.acceleration<-.85?.48:this.brakeHold-e,this.brake=this.brakeHold>0||this.speed<.5,!this.indicator)return;this.changeTime+=e,this.blink=(this.changeTime+1.1)%.76<.39;let r=Math.min(1,Math.max(0,this.changeTime/this.changeDuration)),i=c[this.targetLane]-c[this.lane];this.x=this.lateralAt(0),this.yaw=Math.atan2(i*6*r*(1-r)/this.changeDuration,Math.max(10,this.speed)),r===1&&(this.lane=this.targetLane,this.nextDecision=4.5,this.indicator=0,this.blink=!1)}};function w1(e,t){let n;for(let r of e)r.s<=t.s||n&&n.s<=r.s||!(r instanceof C1)&&r.speed>t.speed+3.5||(n=r);return n}function T1(e){let t=e.seconds*Math.PI/42,n=.65+.26*Math.sin(t)+.08*Math.sin(t*2.7),r=e.clearLanes===0||e.nearestGap<10?.2:0;return n+Math.min(.06,e.speed/1100)-r}var E1=class{policy;mode=`Adaptive`;pressure=o.pressure.Adaptive;state=o.seed;laneCount=4;constructor(e=T1){this.policy=e}reset(e,t,n=0){this.laneCount=ct(n),this.state=t||o.seed,this.mode=e,this.pressure=o.pressure[e]}random(){let e=this.state|0;return e^=e<<13,e^=e>>>17,e^=e<<5,this.state=e,(e>>>0)/4294967296}update(e,t,n=0){this.laneCount=ct(n);let r=this.mode===`Adaptive`?this.policy(t):o.pressure[this.mode],i=Number.isFinite(r)?Math.min(1,Math.max(0,r)):.5;this.pressure+=(i-this.pressure)*(1-Math.exp(-e/5))}get target(){return Math.round((8+this.pressure*42)*this.laneCount/4)}get minGap(){return 64-this.pressure*32}get headway(){return 1.5-this.pressure*.63}get incentive(){return .68-this.pressure*.49}desiredSpeed(e){return o.speeds[e]+(this.random()-.5)*(6+8*this.pressure)}canSpawn(e,t,n){let r=ct(e+440);if(t>=r)return!1;let i=0;for(let r of n){let n=Math.abs(r.s-e);if(n<this.minGap&&(t===r.lane||t===r.targetLane))return!1;n<17&&(i|=1<<r.lane|1<<r.targetLane)}let a=i|1<<t,o=(1<<r)-1;return(a&o)===o?!1:!i||this.random()<.25+.75*this.pressure}},e0=[[3,24,1],[1,49,0],[2,11,6],[0,77,11],[2,89,7],[3,125,8],[1,-28,4],[3,-96,5]],t0=te.flatMap(e=>Array(e.weight).fill(e)),n0=t0.filter(e=>e.kind!==`truck`&&e.kind!==`van`),r0=class{cars=[];director;pool=[];queues=c.map(()=>[]);obstacle={speed:0,s:0,length:N.length};sample={seconds:0,speed:0,nearestGap:1/0,clearLanes:4};id=0;countdown=0;spawnDelay=0;empty=!1;constructor(e){this.director=new E1(e)}get mode(){return this.director.mode}get time(){return this.sample.seconds}setMode(e){this.director.mode=e}reset(e,t=this.mode,n=o.seed,r=!1){let i=this.director;if(i.reset(t,n,e.s),this.pool.push(...this.cars),this.cars.length=0,this.sample.seconds=this.countdown=this.spawnDelay=0,this.empty=r,r)return;let a=t===`Free Ride`?2:t===`Light Traffic`?5:e0.length;for(let t=0;t<a;++t){let[n,r,i]=e0[t];n>=ct(e.s+r+440)||(Math.abs(e.x-c[n])>2.4||Math.abs(r)>40)&&this.add(e.s+r,n,te[i])}for(let t=0;t<1200&&this.cars.length<i.target;++t){let t=i.random()*(o.ahead+o.behind)-o.behind,n=Math.floor(i.random()*4);Math.abs(t)<55||n===ct(e.s)-1&&Math.abs(t)<95||i.canSpawn(e.s+t,n,this.cars)&&this.add(e.s+t,n)}}step(e,t){if(this.sample.seconds+=e,!this.empty){this.countdown-=e,this.countdown<=0&&(this.think(t),this.countdown+=1/o.driversHz);for(let n=this.cars.length-1;n>=0;--n){let r=this.cars[n];r.move(e);let i=r.s-t.s;if(i>o.ahead||i<-o.behind){this.pool.push(r);let e=this.cars.pop();n<this.cars.length&&(this.cars[n]=e)}}}}think(e){let t=this.director,n=1/o.driversHz;this.spawnDelay-=n,this.spawnDelay<=0&&this.cars.length<t.target&&this.replenish(e);let r=this.sample;r.speed=Math.abs(e.speed),r.nearestGap=1/0,r.clearLanes=ct(e.s);for(let e of this.queues)e.length=0;for(let e of this.cars)this.queues[e.lane].push(e),e.lane!==e.targetLane&&this.queues[e.targetLane].push(e);this.obstacle.speed=e.speed*Math.cos(e.yaw),this.obstacle.s=e.s;let i=(N.width+N.length*Math.abs(Math.sin(e.yaw)))*.5;for(let t=0;t<c.length;++t){let n=!0;for(let i of this.queues[t]){let t=i.s-e.s;t>-6&&t<12+Math.max(0,r.speed-i.speed)*1.7&&(n=!1),t>0&&(r.nearestGap=Math.min(t,r.nearestGap))}!n&&t<ct(e.s)&&r.clearLanes--,Math.abs(e.x-c[t])<1.4+i&&this.queues[t].push(this.obstacle)}t.update(n,r,e.s);for(let e of this.cars)e.think(n,this.queues,t)}replenish(e){let t=this.director;for(let n=0;n<10;++n){let n=Math.floor(t.random()*4),r=e.speed>o.speeds[n]+8*(t.random()-.5)?o.ahead-t.random()*32:-o.behind+t.random()*28;if(t.canSpawn(e.s+r,n,this.cars)){this.add(e.s+r,n),this.spawnDelay=.09+.06*t.random();break}}}add(e,t,n){let r=this.director;if(!n){let e=t<2?n0:t0;n=e[Math.floor(r.random()*e.length)]}let i=this.pool.pop()??new C1;this.cars.push(i.spawn(++this.id,e,t,n,r))}};function i0(e,t){if(e!==`sprinter`)return;let n=t.attributes.position,r=t.attributes._style;for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e),o=Math.round(r.getZ(e)*255);a<2.96||Math.abs(i-.927)>.069||o!==10&&(o!==0||Math.abs(Math.abs(t)-.273)>5e-4)||n.setXYZ(e,t-.38,i-.219,2.953+t*.068+(o===10?.003:0))}t.computeBoundingSphere()}var a0=4,o0=640,s0=800;function c0(){let e=document.createElement(`canvas`);e.width=a0*o0,e.height=s0*Math.ceil(te.length/a0);let t=e.getContext(`2d`),n=`#131519`,r=`#292b2e`,i=`#acb0b3`,a=`#e6e9eb`,o=`rgba(16,18,21,.78)`;function s(e,n,r){t.lineWidth=n,t.strokeStyle=r,t.stroke(new Path2D(e))}function c(e,n=6){t.save(),t.translate(0,-4),s(e,n+1,`rgba(222,224,225,.42)`),t.restore(),s(e,n+4,`rgba(24,22,22,.24)`),s(e,n,o)}function l(e,n,r,i,a,o){t.beginPath(),t.roundRect(e,n,r,i,a),t.fillStyle=o,t.fill()}function u(e,n,r,i,a){t.beginPath(),t.ellipse(e,n,r,i,0,0,Math.PI*2),t.fillStyle=a,t.fill()}function d(e,r,i,o,s=30){t.save(),t.translate(r,i),t.scale(1,-1),t.font=`italic 600 `+s+`px Arial, sans-serif`,t.scale(o/t.measureText(e).width,1),t.fillStyle=n,t.fillText(e,1,3),t.fillStyle=a,t.fillText(e,0,0),t.restore()}function f(e,t,n=127,r=22){for(let i of[-1,1])l(e*i-n*.5-5,t-4,n+10,r+8,8,o),l(e*i-n*.5,t,n,r,6,`#a3060c`),l(e*i-n*.5+4,t+r-8,n-8,5,2,`#ee3834`)}function p(){c(`M-815 554 L-815 1450 L-756 2280 Q-750 2330 -676 2335 L-30 2351 Q0 2350 0 2320 Q3 2350 38 2351 L680 2335 Q747 2332 755 2280 L815 1450 V555`,7),l(-21,1313,42,836,3,`#16171a`),l(-154,1310,308,156,32,`#18191d`);for(let e of[-1,1]){t.save(),t.scale(e,1);for(let[e,t]of[[807,1775],[820,598]]){l(e-48,t-37,96,75,8,o),l(e-43,t-27,86,52,6,i),l(e+2,t-31,20,68,5,`#505256`);for(let n of[-1,1])u(e-24,t+12*n,5,5,r)}s(`M880 1124 L936 1124 M879 1075 L933 1075`,34,`#cecbba`),s(`M871 1097 L939 1097`,14,`#5b1616`),u(523,1230,21,21,n),t.restore()}l(-741,793,724,55,6,r),l(-732,792,700,34,4,n),l(-686,788,604,9,3,`#666664`),c(`M-670 783 L-659 619 H-101 L-90 783`,5),d(`Sprinter`,-742,1065,206,42),d(`316 CDI`,521,1065,180,31),l(30,1166,232,64,28,`rgba(32,32,33,.38)`),c(`M0 2353 V544`,9),u(0,1419,69,69,`#080b0f`),u(0,1419,61,61,a),u(0,1419,53,53,r),s(`M0 1474 L0 1419 L-49 1391 M0 1419 L49 1391`,8,a),u(0,1419,9,9,i)}function m(){for(let e of[-1,1]){t.save(),t.scale(e,1);for(let e of[854,2490]){l(242,e,676,46,3,`#864027`),l(247,e+5,666,36,3,`#c7ae61`);for(let t=259;t<903;t+=89)l(t,e+5,4,36,1,`#cec9ac`)}for(let e=52;e<940;e+=119)for(let t of[805,2596])u(e,t,6,6,`#53575b`);for(let e=881;e<2560;e+=119)u(960,e,6,6,`#53575b`);for(let e of[1853,2360])l(118,e,48,37,5,r),l(125,e+6,34,25,2,i);l(788,514,129,20,4,`#840e14`),t.restore()}u(-696,1032,43,43,`#c51519`),u(-696,1032,33,33,`#f1f0eb`),t.save(),t.translate(-696,1032),t.scale(1,-1),t.fillStyle=`#222328`,t.textAlign=`center`,t.font=`bold 34px Arial`,t.fillText(`90`,0,12),t.restore()}function h(){c(`M-570 1250 L-616 1035 Q-604 991 -508 949 L-525 823 L-487 733 H487 L525 823 L508 949 Q604 991 616 1035 L570 1250`),c(`M-715 458 Q0 437 715 458`),l(-269,891,538,13,5,o),u(0,933,84,35,`#c4cbd0`),u(0,933,76,28,`#102552`),d(`Ford`,-51,922,98,34),d(`Focus`,-470,781,127,35),s(`M-54 1060 L98 1074 L401 1085`,13,`#24262b`),s(`M44 1085 L491 1096`,9,n),u(-54,1062,23,22,n),f(614,441,147,19)}function g(e,r,a,o){t.save(),t.scale(1,-1),t.textAlign=`center`,t.font=`bold `+o+`px Arial`;for(let[o,s]of[...e].entries()){let c=(o-(e.length-1)*.5)*a;t.fillStyle=n,t.fillText(s,c+1,-r+4),t.fillStyle=i,t.fillText(s,c,-r)}t.restore()}for(let[e,n]of te.entries()){switch(t.save(),t.translate(e%a0*o0,Math.floor(e/a0)*s0),t.beginPath(),t.rect(0,0,o0,s0),t.clip(),t.translate(o0/2,s0),t.scale(o0/2240,-800/2800),t.lineJoin=t.lineCap=`round`,n.key){case`sprinter`:p();break;case`lct`:m();break;case`focus`:h();break;case`evoque`:g(`RANGE ROVER`,1132,75,46),d(`EVOQUE`,-673,859,142,24),u(596,884,64,30,i),u(596,884,55,24,`#163326`),d(`LAND`,565,887,56,17),d(`ROVER`,565,872,64,17);break;case`passat`:u(0,949,49,49,i),u(0,949,43,43,r),s(`M-17 986 L0 954 L17 986 M-40 960 L-17 918 L0 947 L17 918 L40 960`,9,a),d(`1.8 T`,358,858,95,28),c(`M-809 564 H809`),f(653,435,96,14);break;case`w212`:d(`E 200`,-506,945,128,31),f(601,471,127,19);break;case`q7`:d(`Q7`,-746,936,77,32),d(`quattro`,577,938,141,23),f(666,671,196,23);break;case`s90`:f(636,484,178,15);break;case`avant`:d(`A4`,-451,859,71,29);break;case`model3`:f(563,409,131,23)}t.restore()}let _=new ir(e);return _.flipY=!1,_.colorSpace=ur,_.anisotropy=4,_.name=`Traffic / rear fittings`,re(_)}var l0=`
  uniform sampler2D uFittings;
  vec4 rearFittings(vec3 local,vec2 dimensions,vec3 n,float distanceToEye){
    if(distanceToEye>32. || local.z<dimensions.y*.5-.82 || abs(n.z)<.125)return vec4(0.);
    vec2 cell=vec2(mod(dimensions.x,${a0}.),floor(dimensions.x/${a0}.));
    vec2 st=(cell+vec2(.5+local.x/2.24,1.-local.y/2.8))/vec2(${a0}.,${Math.ceil(te.length/a0)}.);
    vec4 trim=texture2D(uFittings,st);
    trim.a*=smoothstep(.125,.42,abs(n.z))*(1.-smoothstep(20.,32.,distanceToEye));
    return trim;
  }
`;function u0(){let e=[],t=[],n=[],r=[],i=new V,a=3684928,o=3356222,s=1579292,c=0x997362,l=2432538,u=0;function d(t,a,o){e.push(t,a,o),n.push(i.r,i.g,i.b),r.push(u)}function f(n,r,a=0,o=0,s=0){let c=e.length/3,l=n.getAttribute(`position`);i.setHex(r);for(let e=0;e<l.count;e++)d(a+l.getX(e),o+l.getY(e),s+l.getZ(e));let u=n.getIndex();if(u)for(let e=0;e<u.count;e++)t.push(c+u.getX(e));else for(let e=0;e<l.count;e++)t.push(c+e);n.dispose()}function p(e,t,n,r,i){f(new En(1,12,8).scale(t,n,r),i,...e)}function m(e,t,n,r,i){let a=new F(...t).sub(new F(...e)),o=new vn(r,n,a.length(),10);o.applyQuaternion(new St().setFromUnitVectors(new F(0,1,0),a.normalize())),f(o,i,(e[0]+t[0])*.5,(e[1]+t[1])*.5,(e[2]+t[2])*.5)}function h(n,r,a,o,s,c=1){let l=e.length/3;i.setHex(s);let u=e=>Math.sign(e)*Math.abs(e)**c;for(let[e,[i,s,c,f]]of o.entries())for(let o=0;o<20;o++){let p=o*Math.PI*2/20;if(d(n+s*u(Math.sin(p)),r+i,a+(c+f)*.5+(f-c)*.5*u(Math.cos(p))),e>0){let n=l+(e-1)*20+o,r=l+(e-1)*20+(o+1)%20;t.push(n,r,n+20,r,r+20,n+20)}}let f=l+20*(o.length-1);for(let e=1;e<19;e++)t.push(l,l+e+1,l+e,f,f+e,f+e+1)}for(let e of[.205,1.08])for(let t of[-.369,.369]){u=e>1?2:0;let n=e>1?-.056:0;h(t,n,e,[[-.62,.251,-.231,-.056],[-.34,.235,-.165,.028],[-.2,.212,-.128,.058],[-.158,.187,-.104,.061],[-.137,.14,-.08,.046]],a,.58);for(let r of[-1,1])m([t+r*.069,n-.149,e],[t+r*.069,n-.083,e],.007,.007,7567228);h(t,n,e,[[-.11,.106,-.076,.042],[-.093,.138,-.084,.062],[.032,.128,-.071,.074],[.056,.109,-.061,.061],[.066,.084,-.038,.047]],a,.52)}u=1;let g=-.369;m([g,-.263,.043],[g,-.041,.035],.088,.055,c),h(g,0,0,[[-.103,.026,-.09,-.015],[-.095,.055,-.099,.04],[-.063,.068,-.104,.077],[-.021,.078,-.099,.1],[.012,.077,-.092,.105],[.029,.078,-.098,.105],[.067,.074,-.091,.089],[.104,.054,-.057,.059],[.118,.021,-.021,.025]],c),h(g,0,0,[[-.036,.013,-.106,-.095],[-.031,.019,-.123,-.079],[-.023,.014,-.128,-.075],[.021,.009,-.098,-.066]],c),h(g,0,0,[[-.064,.054,.03,.096],[-.026,.082,.008,.113],[.049,.082,-.087,.106],[.082,.079,-.096,.1],[.105,.068,-.077,.083],[.129,.042,-.043,.044],[.133,.008,-.011,.016]],l);for(let e of[-1,1])p([g+.075*e,-.012,.018],.013,.028,.019,c),p([g+.035*e,.012,-.084],.025,.006,.008,l);h(g,0,0,[[-.623,.166,-.163,.052],[-.339,.191,-.152,.113],[-.247,.202,-.113,.121],[-.193,.151,-.087,.102],[-.145,.077,-.055,.084]],o),p([g,-.197,.084],.148,.091,.069,2369073);for(let e of[-1,1]){let t=[g+e*.169,-.261,.008],n=[g+e*.221,-.462,-.178],r=[g+e*.159,-.311,-.415],i=[g+e*.161,-.274,-.478];p(t,.072,.077,.081,o),m(t,n,.072,.054,o),p(n,.055,.057,.058,o),m(n,r,.056,.043,o),m(r,i,.034,.028,c),p(i,.035,.058,.039,c)}m([-.5409999999999999,-.153,.048],[-.227,-.562,-.16],.017,.017,s),f(new un(.171,.018,7,30).rotateX(-.36),s,g,-.304,-.485),m([g,-.304,-.486],[g,-.4,-.758],.071,.044,s),m([-.533,-.291,-.486],[-.205,-.291,-.486],.024,.024,s),h(0,0,0,[[-.53,.712,-.853,-.48],[-.266,.715,-.905,-.604],[-.231,.671,-.82,-.683]],s,.48),p([0,.063,-.504],.124,.037,.026,s),m([0,.069,-.505],[0,.167,-.56],.011,.011,s);let _=new bn;return _.setAttribute(`position`,new B(e,3)),_.setAttribute(`dye`,new B(n,3)),_.setAttribute(`part`,new fn(r,1)),_.setIndex(t),_.computeVertexNormals(),_}var d0=class{target=new Et(1,1,{magFilter:gn,minFilter:gn});uniforms={uInterior:{value:this.target.texture},uInteriorPixel:{value:new nr}};scene=new hr;seat=new U(new Float32Array(o.capacity*4),4);key=new U(new Float32Array(o.capacity*3),3);mesh=new en(u0(),new L({side:2,vertexShader:`
  attribute vec4 seat;
  attribute vec3 keyLight;
  attribute vec3 dye;
  attribute float part;
  varying vec3 vPaint;
  varying float vTag;
  void main(){
    bool van=seat.w>2.;
    if (part>1.5 && (van || seat.w<1.3)){
      gl_Position=vec4(3.,3.,3.,1.);
      return;
    }
    vec3 p=position;
    vec3 n=normal;
    float id=seat.z;
    vec3 albedo=dye;
    if(part==1.) {
      float upper=smoothstep(-.216,-.032,p.y)*(1.-smoothstep(.107,.233,abs(p.z)));
      p.y+=.023*sin(id*3.)*upper;
      p.z+=.023*sin(id)*upper;
      float angle=upper*.115*sin(id*.74);
      mat2 head=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
      p.xz=head*(p.xz+vec2(.369,0.))-vec2(.369,0.);
      n.xz=head*n.xz;
      albedo*=dye.r>dye.b ? vec3(.83+.38*cos(id*1.17)) : vec3(.91,.97,.98)+vec3(.31,.28,.22)*sin(id*.87);
    }
    p.x*=van?1.15:1.;
    p.yz+=seat.xy;
    float diffuse=max(0.,dot(n,normalize(keyLight)));
    float edge=max(0.,dot(n,normalize(vec3(-.85,.54,.5))));
    // Light off the instruments reaches the chin and hands from below.
    float dash=max(0.,dot(n,normalize(vec3(-.05,-.56,-.88))))*(1.-smoothstep(-.4,.15,position.y));
    vPaint=sqrt(albedo*(.12+.78*diffuse+.28*edge*edge+vec3(.29,.48,.66)*dash));
    vTag=(id+1.)/65.;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
  }
`,fragmentShader:`
      varying vec3 vPaint;
      varying float vTag;
      void main(){ gl_FragColor=vec4(vPaint,vTag); }
    `}),o.capacity);constructor(){this.target.texture.name=`Traffic / interior`,this.mesh.geometry.setAttribute(`keyLight`,this.key.setUsage(P)),this.mesh.geometry.setAttribute(`seat`,this.seat.setUsage(P)),this.mesh.instanceMatrix.setUsage(P),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.begin()}begin(){this.mesh.count=0}add(e,t,n){let r=this.mesh.count++,i=e.height,a=i>2.66?1.67:i>2?1.795:i-.269,o=i>2.66?-2.155:i>2?-1.113:i<1.3?-.047:-.16,s=n>.5?12:36,c=e.s%s/s,l=e.s<0?0:(ot(e.s,-1,n>.5)+ot(e.s,1,n>.5))*.5;this.key.setXYZ(r,(l-e.x)*.69,1.98,Math.sin(c*Math.PI*2)*s*.155),this.seat.setXYZW(r,a,o,e.id%64,i),this.mesh.setMatrixAt(r,t)}project(e,t,n,r){if(r<2||!this.mesh.count)return;let i=r>2?1:.68;this.target.setSize(Math.ceil(n.width*i),Math.ceil(n.height*i)),this.mesh.instanceMatrix.needsUpdate=this.key.needsUpdate=this.seat.needsUpdate=!0,e.setRenderTarget(this.target),e.render(this.scene,t),this.uniforms.uInteriorPixel.value.set(1/n.width,1/n.height)}end(){this.uniforms.uInteriorPixel.value.set(0,0)}dispose(){this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.target.dispose()}},f0=`
  float clearanceLamp(vec2 spot,float size,inout float backing){
    vec2 p=abs(spot)/size;
    float r=length(max(p-vec2(.036,.004),vec2(0.)));
    float aa=clamp(fwidth(r)*.52,.0005,.04);
    backing=1.-smoothstep(.021-aa,.024+aa,r);
    float lens=1.-smoothstep(.014-aa,.016+aa,r);
    float core=1.-smoothstep(.001-aa,.008+aa,r);
    float cell=fract(spot.x/(.016*size))-.5;
    float led=mix(.7+.43*(1.-smoothstep(.06,.36,abs(cell))),1.,smoothstep(.001,.006,aa));
    return (.53*lens+.82*core*led)*min(1.,.017/aa)+.033*exp(-16.*r);
  }
  vec3 truckMarker(vec3 p,float night,float weight,inout vec3 base){
    vec2 spot;
    bool rear=p.z>2.86 && p.y>2.34;
    if(rear)spot=vec2(abs(p.x)-.983,p.y-2.567);
    else if(abs(p.x)>1.071 && p.z> -1.29 && p.y>.78 && p.y<1.02){
      float z=clamp(floor((p.z+.974)/1.828+.5),0.,2.);
      spot=vec2(p.z-(z*1.828-.974),p.y-.854);
    }else return vec3(0.);
    float backing;
    float bulb=clearanceLamp(spot,1.,backing);
    base=mix(base,vec3(.008,.008,.01),weight*backing);
    return bulb*(.5+.62*night)*(rear?vec3(1.,.002,.0008):vec3(1.,.221,.009));
  }

  float tailPrism(vec3 p){
    vec2 s=vec2(abs(p.x)*.83-p.z*.47,p.y)*vec2(97.,160.);
    vec2 a=fract(s);
    vec2 rib=(.5-abs(a-.5))*2.;
    float fade=1.-smoothstep(.18,.65,max(fwidth(s.x),fwidth(s.y)));
    return 1.+fade*(.46*(rib.y-.5)+.2*(rib.x-.5)+.25*(rib.x*rib.y-.25));
  }

  vec3 lampSpill(vec3 p,vec4 shape,float h,vec3 pigment,bool indicator,float brake,float night){
    vec2 d=vec2(abs(p.x),p.y)-shape.zw;
    if(h>2.46 && h<2.66)d.y=abs(d.y-.08)*.55;
    d*=vec2(4.6,7.8);
    float fade=max(0.,shape.y*.5-p.z-.211);
    float spot=exp(-dot(d,d)-fade*fade*17.);
    vec3 spill=vec3(1.,.009,.003)*(.045+.144*brake)*(.46+.54*night);
    if(indicator)spill+=vec3(.16,.031,.001);
    return spill*spot*(.218+pigment);
  }
`,p0=`
  uniform sampler2D uInterior;
  uniform vec2 uInteriorPixel;
  // Local -Z is forward. Reconstruct the opposite window aperture behind
  // the mesh. Mirrors, distant cars and Low/Medium use simple seat shapes.
  vec3 glazing(vec3 p, vec3 eye, float height, float night, float tunnel, vec3 row, float id, float range, vec3 point, vec3 incident) {
    bool van=height>2., truck=height>2.66;
    if(van&&p.z>(truck?-1.57:-.40))return vec3(0.);
    float lift=truck?1.67:van?1.795:height-.269;
    float fore=truck?-2.155:van?-1.113:height<1.3?-.047:-.16;
    float halfWidth=van?.91:.785;
    // Origin at head level of the front row, halfway between the seats.
    vec3 o=p-vec3(0.,lift,fore);
    if(o.y<-.387 || o.y>.216 || abs(o.x)>halfWidth+.051 || o.z< -1.21) return vec3(0.);
    vec3 reach=(o*sign(eye)+vec3(halfWidth,1.,eye.z<0.?(van?.55:1.55):.884))/max(abs(eye),vec3(.001));
    vec3 farSide=o-eye*min(reach.x,reach.z);
    float open=smoothstep(-.28,-.19,farSide.y)*(1.-smoothstep(.073,.166,farSide.y));
    float pillar=1.-smoothstep(.056,.097,abs(farSide.z-.343));
    open*=1.-pillar*smoothstep(.57,.74,abs(farSide.x));
    if(van)open*=1.-smoothstep(.34,.55,farSide.z);
    else open*=1.-.7*smoothstep(.72,1.46,farSide.z);
    bool detailed=uInteriorPixel.x>0. && range<15.;
    float shoulder=van?.423:.369;
    float seatLight=1.;
    if(!detailed||range>10.)for(int i=0;i<4;i++){
      if(i==2&&(van||height<1.3))break;
      vec3 seat=vec3(i%2==0?-shoulder:shoulder,-.028,i<2?.205:1.077);
      vec3 d=o-eye*clamp(dot(o-seat,eye),.01,2.95)-seat;
      float back=max(max(abs(d.x)-.232,abs(d.z+.041)-.105),d.y+.084);
      vec3 corner=abs(d)-vec3(.091,.085,.044);
      float head=length(max(corner,vec3(0.)))-.038;
      seatLight*=smoothstep(-.009,.036,min(head,back));
    }
    vec3 outside=mix(vec3(.073,.085,.103),vec3(.017,.023,.032),night);
    vec3 fill=outside+row*(.019+.012*tunnel);
    if(tunnel<1.){
      // Two panes of tinted glass and the opposite window opening.
      vec3 bank=roadScene(outside*4.,point,incident,.013,112.);
      fill=mix(fill,bank*.25+row*.0038,.86*(1.-tunnel));
    }
    vec3 shade=fill*(.054+.98*open*seatLight);
    if(detailed){
      vec4 texel=texture2D(uInterior,gl_FragCoord.xy*uInteriorPixel);
      float owner=1.-step(.003,abs(texel.a-(id+1.)/65.));
      vec3 ambient=vec3(.013,.019,.036)+row*.034+.081*(1.-night);
      vec3 interior=texel.rgb*texel.rgb*ambient+fill*.038;
      // Occlusion fades out to the seat approximation at distance.
      vec3 through=mix(fill*(.054+.98*open),interior,owner);
      shade=mix(shade,through,1.-smoothstep(10.,15.,range));
    }
    return shade*(1.-.49*smoothstep(.29,.91,o.z));
  }
`,m0=[0xc3c5c7,3619392,1581101,8225676,0xd5d3ce,1579549,6951188,3685446,0xbfc4c9,2965073,9674665,0xd9d8d1,2435115,4540236,1523811,6838614].map(e=>new V(e));function h0(e,t){return t&&e<.69?m0[4]:m0[Math.floor(e*m0.length)]}var g0=`
  varying vec4 vShape;
  varying vec4 vStyle;
  flat varying vec4 vTraffic;
  varying vec3 vPaint;
  varying vec3 vLocal;
  varying vec3 vLamp;
  varying vec3 vVehicle;
  varying vec3 vCarEye;
  varying vec3 vCarNormal;
  // Sample baked occlusion inside the covered triangle. At the pixel
  // centre a subpixel bevel could otherwise extrapolate it below zero.
  centroid varying vec4 vFinish;
`,_0=`
  uniform mat4 uBeamView;
  attribute vec4 shape;
  attribute vec4 _style;
  attribute vec4 _coat;
  attribute vec2 _axle;
  attribute vec4 motion;
  attribute vec4 finish;
  attribute vec4 road;
`,v0=`
  float spin = _axle.x > 0.0 ? motion.x : 0.0;
  mat2 wheel = mat2(cos(spin), sin(spin), -sin(spin), cos(spin));
  objectNormal.yz = wheel * objectNormal.yz;
`,y0=`
  transformed.yz = _axle + wheel * (transformed.yz - _axle);
  vShape = shape;
  vLocal = transformed;
  vStyle = vec4(_style.rg, floor(_style.b * 255.0 + 0.5), _style.a);
  vTraffic = vec4(motion.yzw, road.z);
  vPaint = vStyle.b == 1.0 ? finish.rgb : _coat.rgb * _coat.rgb;
  mat4 worldCar = modelMatrix * instanceMatrix;
  vVehicle = (uBeamView * (worldCar * vec4(transformed,1.))).xyz;
  vCarEye = transpose(mat3(worldCar)) * (cameraPosition - worldCar[3].xyz) - transformed;
  vCarNormal = objectNormal;
  vFinish = vec4(road.w, step(.05, _axle.x), _coat.a, finish.w);
  vLamp = vec3(road.x + transformed.x, transformed.y, road.y - transformed.z);
`,b0=`
  if (abs(vTraffic.w) < 1.) {
    float pixel = fract(dot(gl_FragCoord.xy, vec2(.75488,.56984)));
    if (vTraffic.w >= 0. ? pixel >= vTraffic.w : pixel < 1. + vTraffic.w) discard;
  }
  float role = floor(vStyle.b + 0.5);
  float brake = vTraffic.x;
  bool indicate = vTraffic.y * vLocal.x > 0.0;
  float night = conditions.x;
  float tunnel = max(0.,vFinish.x);
  float rainy = conditions.z * (1.-.84*tunnel);
  float plate = float(role==10.);
  float glass = float(role==2.);
  float coated = max(float(role==1.),vStyle.a*(1.-vFinish.y));
  float rough = vStyle.r * (1.-.13*rainy*coated);
  // A truck box is powder-coated sheet metal, not bodywork clear coat.
  if(vFinish.w>2.66&&vLocal.z> -1.52&&vLocal.y>.73&&coated>.5)
    rough=max(rough,.67-.049*rainy);
  float metal = vStyle.g;
  vec3 base = vPaint;
  if (vStyle.a > 0.5) base *= texture2D(map, vMapUv).rgb;
  if(role <= 2. && vFinish.y<.5) {
    vec4 trim=rearFittings(vLocal,vShape.xy,vCarNormal,length(vCarEye));
    if(trim.a>.005){
      base=mix(base,trim.rgb,trim.a);
      float chrome=smoothstep(.03,.34,trim.g);
      metal=mix(metal,.09+.74*chrome,trim.a);
      rough=mix(rough,.425-.182*chrome,trim.a);
      if(trim.a>.46)glass=coated=0.;
    }
  }
  vec3 residue=vec3(0.);
  if(conditions.y>=1.5 && role<=6. && vFinish.y<.5 && rough<.69){
    residue=deposits(vLocal,normalize(vCarNormal),vShape.y,vTraffic.z,conditions.z,
      glass,length(vCarEye),base,rough,metal);
  }
  if (role == 10.0) {
    vec2 cell = vec2(mod(vTraffic.z, 4.0), floor(vTraffic.z / 4.0));
    base = texture2D(plates, (cell + vMapUv) / vec2(4.0, 16.0)).rgb;
    float falloff = smoothstep(7.,18.,length(vCarEye));
    vec2 side=vec2(4.1*(abs(vMapUv.x-.5)-.28),.29+.79*vMapUv.y);
    float bulbs=vLocal.z>0.?.247/(.28+dot(side,side)):0.;
    float plateLight = mix(.054+(.032+bulbs)*night, .22+.18*night, falloff);
    totalEmissiveRadiance += base * plateLight;
  }
  // Diffuse lenses are dimmer than the LED strips in the headlamp housings.
  vec3 red = vec3(1.0, 0.002, 0.0007);
  vec3 white = vec3(0.82, 0.9, 1.0);
  vec3 amber = vec3(1.0, 0.19, 0.006);
  bool tailLens = role==4. || (role==3. && vLocal.z > 0.);
  if (tailLens) {
    float fill = .047+.067*smoothstep(7.,23.,length(vCarEye));
    totalEmissiveRadiance += red * (fill + .34 * brake) * (.65 + .35*night) * tailPrism(vLocal);
  } else if(role<3. && vFinish.y<.5 && length(vCarEye)<66.){
    float attenuation=1.-smoothstep(41.,66.,length(vCarEye));
    if(vFinish.w>2.66)totalEmissiveRadiance+=attenuation*truckMarker(vLocal,night,attenuation,base);
    if(vLocal.z>vShape.y*.5-.85 && vLocal.y>.25)
      totalEmissiveRadiance+=attenuation*lampSpill(vLocal,vShape,vFinish.w,base,indicate,brake,night);
  }
  if (role == 5.0 || (role == 3.0 && vLocal.z < 0.0)) {
    totalEmissiveRadiance += white * (0.03 + 0.18 * night);
  }
  if (role == 6.0 && indicate) totalEmissiveRadiance += amber * 1.23;
  if (role == 7. || role == 8. || role == 9. || role == 11.) {
    // The light pipe has a hot centre, moulded edges and individual emitters.
    // Integrate into one line once the cell pitch falls below two pixels.
    float width = abs(vMapUv.y*2.-1.);
    float pitch = vMapUv.x * 104.;
    float core = 1.-smoothstep(.026,.55,width);
    float rim = 1.-smoothstep(.62,1.,width);
    float scatter = .18+.60*rim+1.12*core;
    float cell = 1.-smoothstep(.16,.42,abs(fract(pitch)-.5));
    scatter *= mix(.75+.42*cell,1.,smoothstep(.16,.51,fwidth(pitch)));
    scatter = mix(scatter,1.,smoothstep(.18,.62,fwidth(vMapUv.y)));
    if (vMapUv.x == 0. && vMapUv.y == 0.) scatter = 1.;
    if (role == 7.) totalEmissiveRadiance += red * scatter * (.9 + 1.75 * brake + .52*smoothstep(8.,22.,length(vCarEye)));
    if (role == 8.) totalEmissiveRadiance += white * scatter * (.64 + 2.64 * night);
    if (role == 9. && indicate) totalEmissiveRadiance += amber * scatter * 3.65;
    if (role == 11.) totalEmissiveRadiance += red * scatter * (.009 + 2.04 * brake);
  }
  diffuseColor.rgb = base;
`,x0=`
  vec3 carN = normalize(vCarNormal)*faceDirection;
  vec3 carV = normalize(vCarEye);
  vec3 reflected = reflect(-carV, carN);
  float nv = clamp(dot(carN, carV),0.,1.);
  float area = min(.45, length(fwidth(reflected))*.43);
  if(residue.z>.005){
    vec3 u=normalize(vec3(1.,.04,.92));
    vec3 slope=u*residue.x+vec3(0.,1.,.17)*residue.y;
    carN=normalize(carN+.21*slope);
    reflected=reflect(-carV,carN);
  }
  float range = length(vCarEye);
  float entry = vFinish.x<0. ? 0. : edgeLanes(vLamp.z);
  float polish = sqCar(1.-rough);
  if (role < 7.) {
    outgoingLight*=1.-.24*residue.z;
    if(glass>.5)outgoingLight*=.45+.38*sqCar(1.-nv);
    float varnish = (1.+.45*coated+.09*rainy)*polish;
    if(glass>.5)varnish*=.29+.68*sqCar(1.-nv);
    vec3 row = vec3(0.), energy;
    vec3 pigment = diffuseColor.rgb*(1.-metal*.46);
    if(tunnel < 1.) {
      outgoingLight += (1.-tunnel)*lightRows(vLamp,carN,reflected,pigment,varnish,rough,area,night,0.,entry,energy);
      row += (1.-tunnel)*energy;
    }
    if(tunnel > 0.) {
      outgoingLight += tunnel*lightRows(vLamp,carN,reflected,pigment,varnish,rough,area,night,1.,0.,energy);
      row += tunnel*energy;
    }
    if(vLamp.z>=0. && conditions.y>1.5 && range<31.){
      vec3 centre=vLamp+vec3(-vLocal.x,0.,vLocal.z);
      float fade=1.-smoothstep(19.,31.,range);
      outgoingLight+=fade*reflectedBulbs(vLamp,centre,carN,reflected,pigment,varnish,rough,area,night);
    }
    outgoingLight+=residue.z*(vec3(.003,.004,.005)+.012*row);
    float limit = conditions.y < 1.5 ? 35. : 69.;
    if (range < limit && rough < .58) {
      float weight = 1.-smoothstep(limit*.60,limit,range);
      float edge = sqCar(sqCar(1.-nv));
      float fresnel = (.052+.076*glass+.013*coated+.51*edge)*varnish;
      fresnel += .25*metal*metal*polish;
      vec3 surface = cameraPosition - transpose(mat3(viewMatrix))*vViewPosition;
      vec3 incident = normalize(surface - cameraPosition);
      vec3 reflection = reflect(incident,transpose(mat3(viewMatrix))*normal);
      vec3 environment = surroundings(vLamp,reflected,surface,reflection,rough,area,night,tunnel,row,entry);
      outgoingLight += weight*(environment*fresnel + reflectedLight.indirectSpecular*.68);
      if(glass>.5 && range<22.) {
        float near = 1.-smoothstep(9.,22.,range);
        outgoingLight += near*glazing(vLocal,carV,vFinish.w,night,tunnel,row,vTraffic.z,range,surface,incident)
          *smoothstep(.14,.66,nv);
        if(vLocal.z>.7 && carN.z>.22){
          float line = abs(fract(vLocal.y * 28.)-.5);
          float heater = 1.-smoothstep(.0,.042+area,line);
          outgoingLight += vec3(.022,.012,.007)*heater*weight*(1.-smoothstep(4.,12.,range));
        }
      }
    }
  }
  // Dipped lights illuminate the rear and lower quarter of the preceding
  // vehicle. The upper cut-off rises on high beam. Reflective plates return
  // a narrow lobe to the driver, while the paint scatters a broader one.
  float along=-vVehicle.z;
  if(vLamp.z>=0. && uDriver.w>.5 && along>1.3 && along<125.){
    float high=step(1.5,uDriver.w);
    float brightness=beamLocal(vVehicle,high,true);
    brightness=(.49*brightness+.066*(1.-smoothstep(3.,24.,along)))*max(dot(carN,carV),0.)/(1.+.0017*along*along);
    float albedo = plate>.5 ? mix(1.55,2.1,smoothstep(7.,18.,range)) : .56;
    outgoingLight+=vec3(.76,.87,1.)*brightness*(diffuseColor.rgb*albedo+.012);
  }
  if(tailLens) outgoingLight *= vec3(1.,.19,.18);
  float contact = mix(.13,1.,smoothstep(.0,.42,vLocal.y));
  outgoingLight *= contact*vFinish.z;
`;function S0({atlas:e,plates:t,trim:n,film:r},i,a,o,s){let c=new er({map:e,roughness:1,metalness:1});return c.name=`Traffic / PBR`,c.onBeforeCompile=e=>{Object.assign(e.uniforms,o.uniforms,s.uniforms,i.uniforms),e.uniforms.conditions={value:a},e.uniforms.uRoadFilm={value:r},e.uniforms.uFittings={value:n},e.uniforms.plates={value:t},e.vertexShader=_0+g0+e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
`+v0).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+y0),e.fragmentShader=m+dd+yu+p0+l0+Eu+f0+bu+`uniform vec4 uDriver; uniform vec3 conditions; uniform sampler2D plates;
`+g0+e.fragmentShader.replace(`#include <map_fragment>`,b0).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = rough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = metal;`).replace(`#include <opaque_fragment>`,x0+`
#include <opaque_fragment>
gl_FragColor.a=24.;`)},c}var C0=5;function w0(){return new Et(1,1,{type:tn,minFilter:_r,generateMipmaps:!0})}var T0=class{camera=new wt(83,2.55,3.8,8900);maps=[w0(),w0()];views=[new H,new H];times=[-1/0,-1/0];positions=[-1/0,-1/0];lastNight=-1;uniforms={uLeftBank:{value:this.maps[0].texture},uRightBank:{value:this.maps[1].texture},uLeftScene:{value:this.views[0]},uRightScene:{value:this.views[1]},uAcross:{value:new F}};constructor(){this.camera.layers.set(C0)}select(e,t,n){for(let r of e.children)r!==t&&r!==n&&r.traverse(e=>{e.layers.isEnabled(0)&&e.layers.enable(C0)})}reset(){this.uniforms.uAcross.value.z=0}update(e,t,n,r,i,a,o){let s=this.uniforms;if(a<2){this.reset();return}let c=a===2?320:a===3?448:640,l=n+6,u=k(l),d=s.uAcross.value.z!==c||r<Math.max(...this.times)||Math.abs(o-this.lastNight)>.11||Math.abs(l-this.positions[0])>12;s.uAcross.value.set(Math.cos(u.yaw),Math.sin(u.yaw),c);let f=1/(i>1?a===2?12:20:3),p=this.times[0]<=this.times[1]?0:1;if(!d&&r-this.times[p]<f&&Math.abs(l-this.positions[p])<3.65)return;let{camera:m}=this,h=e.getRenderTarget();try{m.position.set(u.x,u.y+1.23,u.z);for(let n=0;n<(d?2:1);n++){let i=n?1-p:p,a=this.maps[i];a.setSize(c,Math.round(c/m.aspect)),m.rotation.y=-u.yaw+(i?-.5:.5)*Math.PI,m.updateMatrixWorld(),this.views[i].multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),e.setRenderTarget(a),e.render(t,m),this.times[i]=r,this.positions[i]=l}this.lastNight=o}finally{e.setRenderTarget(h)}}dispose(){for(let e of this.maps)e.dispose()}},E0=128;function ev(){let e=he(1912),t=[],n=[],r=[];for(let i=0;i<512;i++){let a=e(),o=e(),s=e(),c=e();for(let e=0;e<4;e++)t.push(e===0||e===3?-.5:.5,e<2?-.5:.5,i%4),n.push(a,o,s,c);let l=i*4;r.push(l,l+1,l+2,l+2,l+3,l)}let i=new bn;return i.setIndex(r),i.setAttribute(`position`,new B(t,3)),i.setAttribute(`variation`,new B(n,4)),i}var tv=dd+`
  attribute vec4 variation;
  attribute vec4 wheels;
  attribute vec4 road;
  attribute vec4 tint;
  uniform float beam;
  varying vec2 uvDrop;
  varying vec4 vColor;

  void main(){
    float rear=step(1.5,position.z);
    float side=mod(position.z,2.)*2.-1.;
    float phase=fract(variation.z+(road.x+road.w)*(.126+.063*variation.w));
    float lifetime=.142+.112*variation.x;
    float age=lifetime*phase;
    float k=road.y;
    float fan=variation.x*variation.x;
    float reach=.53+fan*3.22;
    float lift=(.70+variation.y*2.30)*(.47+.62*k);
    float slip=(9.2+variation.w*10.)*k;
    float t=.123+age*slip;
    float x=(.14*variation.z-.067)+reach*k*age;
    float y=lift*age-4.905*age*age;
    vec3 drop=vec3(side*(wheels.x+x),.024+y,mix(wheels.y,wheels.z,rear)+t);
    vec3 rate=vec3(side*reach*k,lift-9.81*age,slip);
    vec4 world=instanceMatrix*vec4(drop,1.);
    vec4 p=viewMatrix*world;
    vec3 speed=mat3(viewMatrix)*mat3(instanceMatrix)*rate;
    // Stretch each droplet along the projected trajectory for a short
    // exposure. Even at a grazing angle it covers roughly one pixel.
    vec2 motion=speed.xy-speed.z*(p.xy/min(-.1,p.z));
    vec2 axis=normalize(motion+vec2(.0001));
    float width=.0015+.0033*variation.w+max(.0,-p.z)*.00086;
    vec2 lateral=vec2(axis.y,-axis.x);
    p.xy+=position.x*lateral*width+position.y*(motion*.0052+width*axis);
    gl_Position=projectionMatrix*p;
    uvDrop=position.xy*2.;
    float heavy=.58+.42*rear;
    float strength=road.z*heavy*(.35+.65*variation.y)*smoothstep(.0,.046,phase)
       *(1.-smoothstep(.13,1.,phase))*smoothstep(-.012,.035,y);
    vec3 light=tint.rgb;
    if(beam>.5){
      float direct=beamLocal((uBeamView*world).xyz,step(1.5,beam),false);
      light+=vec3(.45,.59,.78)*min(1.48,direct);
    }
    light+=vec3(.117,.006,.003)*rear*(.28+1.23*tint.w)*(1.-phase);
    vColor=vec4(light,strength);
  }
`;function nv(){return new U(new Float32Array(4*(o.capacity+1)),4).setUsage(P)}var rv=class{wheels=nv();road=nv();tint=nv();a=new V;b=new V;material=new L({transparent:!0,depthWrite:!1,uniforms:{beam:{value:0}},vertexShader:tv,fragmentShader:`
  varying vec2 uvDrop;
  varying vec4 vColor;
  void main(){
    float a=1.-smoothstep(.08,1.,dot(uvDrop,uvDrop));
    gl_FragColor=vec4(vColor.rgb,vColor.a*a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`});mesh=new en(ev(),this.material,o.capacity+1);quality=0;constructor(e){let t=this.mesh;t.name=`Traffic / tread spray`,t.renderOrder=2,t.count=0,t.frustumCulled=!1,t.instanceMatrix.setUsage(P),t.geometry.setAttribute(`road`,this.road),t.geometry.setAttribute(`wheels`,this.wheels),t.geometry.setAttribute(`tint`,this.tint),e.add(t)}headlights(e){Object.assign(this.material.uniforms,e.uniforms)}begin(e,t){this.quality=e,this.mesh.count=0,this.material.uniforms.beam.value=t;let n=[0,24,64,96,E0][e];this.mesh.geometry.setDrawRange(0,n*24)}add(e,t,n,r,i,a,o){if(!this.quality||this.mesh.count>=this.mesh.instanceMatrix.count||r>43||i<.22||e.speed<4||o>.995)return;let s=A(2,39,e.speed)**.56,c=i**3*s*(1-o)*(1-A(14,43,r));if(c<.004)return;let l=this.mesh.count++,d=Math.floor(e.s/36)*36;this.mesh.setMatrixAt(l,t);let f=this.a.setHex(u(d,!1)).lerp(this.b.setHex(u(d+36,!1)),(e.s-d)/36),p=.08+.2*(1-a);this.tint.setXYZW(l,f.r*.23+p,f.g*.23+p*1.14,f.b*.23+p*1.44,Number(e.brake)),this.wheels.setXYZW(l,e.width*.428,n.axles[0],n.axles[1],0),this.road.setXYZW(l,e.s,s,c*(this.quality<3?.35:.26),e.id%49)}finish(){this.mesh.visible=this.mesh.count>0,this.mesh.visible&&(this.mesh.instanceMatrix.needsUpdate=this.wheels.needsUpdate=this.tint.needsUpdate=this.road.needsUpdate=!0)}dispose(){this.mesh.dispose(),this.mesh.geometry.dispose(),this.material.dispose()}};function iv(e,t,n,r=!1){let i=r?.67:1,a=e*(1+.65*A(0,14,-t))/i,o=8+7*n,s=35+17*n;return a<s?A(o,o*1.48,a):1+A(s,s*1.31,a)}function av(e,t,n,r){return t.set(Math.atan(n.grade),-(n.yaw+r.yaw),-r.yaw*.045,`YXZ`),e.makeRotationFromEuler(t).setPosition(n.x,n.y,n.z)}var ov=class{pool=[];entries=new Map;add(e,t,n,r,i,a,o){let s=this.entries.size,c=this.pool[s]??={id:e,model:new H,distance:n,width:r,length:i,rotation:a,anchors:o};c.id=e,c.model.copy(t),c.distance=n,c.length=i,c.width=r,c.rotation=a,c.anchors=o,this.entries.set(e,c)}},sv=class{current=new ov;before=new ov;get poses(){return this.current.entries}get previous(){return this.before.entries}begin(){let e=this.before;e.entries.clear(),this.before=this.current,this.current=e}add(e,t,n,r,i,a,o=!1){if(n>102)return;let s=e*2+Number(o),c=(o?a:-a)/i.radius;this.current.add(s,t,n,r.width,r.length,c,i)}};function cv(e,t,n,r){let i=new en(new pn,new L({vertexShader:t,fragmentShader:n,transparent:!0,depthWrite:!1}),r*(o.capacity+1));return i.name=e,i.count=0,i.frustumCulled=!1,i.instanceMatrix.setUsage(P),i}function lv(e,t){let n=new U(new Float32Array(e.instanceMatrix.count*4),4);return n.setUsage(P),e.geometry.setAttribute(t,n),n}var uv=class{shade=cv(`Traffic / contact`,`
  attribute vec4 bounds;
  attribute vec4 castShadow;
  varying vec2 offset;
  varying vec4 size;
  varying vec4 coverage;
  void main() {
    size = bounds;
    coverage = castShadow;
    // Position XY is a screen quad. Its Y axis must point forward (-Z) on
    // the road, otherwise the upward-facing contact patch is back-face culled.
    offset = position.xy * bounds.xy * vec2(2., -1.72);
    vec4 p = modelViewMatrix * (instanceMatrix * vec4(offset.x, .011, offset.y, 1.0));
    gl_Position = projectionMatrix * p;
  }
`,`
  varying vec2 offset;
  varying vec4 size;
  varying vec4 coverage;
  void main() {
    vec2 dist = abs(offset) / size.xy;
    vec2 edge = 1.0 - smoothstep(vec2(.325,.326), vec2(.732,.62), dist);
    vec2 outline = abs(offset-coverage.xy) / size.xy;
    vec2 shadow = 1.-smoothstep(vec2(.365,.375),vec2(.595,.575),outline);
    float tyre = min(abs(offset.y - size.z), abs(offset.y - size.w));
    float contact = exp(-16.*tyre*tyre-93.*pow(abs(dist.x-.43),2.));
    float shade = min(.993, .94*edge.x*edge.y+.65*contact);
    shade += (1.-shade)*shadow.x*shadow.y*coverage.z;
    gl_FragColor = vec4(.0004,.0006,.001,shade*coverage.w);
  }
`,1);halo=cv(`Traffic / lamp halos`,`
  attribute vec4 bulb;
  attribute vec4 effect;
  varying vec2 offset;
  varying vec4 light;
  void main() {
    mat4 transform = modelMatrix * instanceMatrix;
    vec3 localView = transpose(mat3(transform)) * (cameraPosition - transform[3].xyz);
    vec3 outDir = normalize(vec3(0.31 * sign(bulb.x), 0.0, sign(bulb.z)));
    float facing = smoothstep(0.03, 0.80, dot(normalize(localView), outDir));
    vec4 center = viewMatrix * (transform * vec4(bulb.xyz, 1.0));
    float d = -center.z;
    float tail = step(0.0, bulb.z);
    float brake = effect.x * tail;
    float blink = step(0.5, effect.y * sign(bulb.x));
    float intensity = (0.32 + 0.68 * effect.z) * effect.w;
    float far = smoothstep(5.,21.,d);
    float radius = mix(1.28, .81+.105*far, tail) + brake * .16 + min(1.9,d*.011);
    intensity *= mix(mix(.43,.205,tail),1.+.39*tail,far);
    offset = position.xy * 2.0;
    // Move the card along the view ray, without parallax off the lens.
    center.xyz *= 1.0 - min(0.16, 0.025 + d * 0.004) / max(0.4, d);
    center.xy += radius * position.xy;
    light = vec4(tail, brake, blink, intensity * facing * exp(-0.0054 * max(0.0, d - 35.0)));
    gl_Position = projectionMatrix * center;
  }
`,`
  varying vec2 offset;
  varying vec4 light;
  void main() {
    float r2 = dot(offset, offset);
    float radial = exp(-5.4 * r2);
    float lens = 0.136 * radial + 0.38 * exp(-27.0 * r2) + 0.58 * exp(-110.0 * r2);
    float streak = 0.11 * exp(-9.0 * offset.x * offset.x - 93.0 * abs(offset.y));
    vec3 red = vec3(1.0, 0.0015, 0.0007) * (0.75 + 0.95 * light.y);
    vec3 col = mix(vec3(0.81, 0.91, 1.0) * 1.25, red, light.x);
    col = mix(col, vec3(1.0, 0.25, 0.012), light.z * 0.83);
    gl_FragColor = vec4(col * (lens + streak) * light.w, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,4);mist=cv(`Traffic / tyre mist`,`
  attribute vec4 plume;
  attribute vec4 spray;
  varying vec2 offset;
  varying vec4 haze;
  varying float clearance;
  void main() {
    vec4 center = modelViewMatrix * (instanceMatrix * vec4(plume.xyz, 1.0));
    // Seen from a side window, the fan hugs the ground and opens towards
    // the rear of the moving vehicle. Avoid a round cloud below the axle.
    vec3 travel=mat3(modelViewMatrix)*mat3(instanceMatrix)*vec3(0.,0.,1.);
    vec2 origin=center.xy;
    float along=travel.x;
    float side=along*along;
    center.x += position.x * (.97+side*.89) * plume.w;
    center.y += position.y * (.56-.22*side+.32*along*position.x) * plume.w;
    center.x += (sign(plume.x)*position.y*.136*(1.-side)+.45*along)*plume.w;
    offset = position.xy * 2.0;
    // Fade as the billboard crosses the deck, before depth testing
    // exposes a hard horizontal seam behind the rear tyres.
    vec3 up=mat3(modelViewMatrix)*mat3(instanceMatrix)*vec3(0.,1.,0.);
    clearance=plume.y+dot(center.xy-origin,up.xy);
    haze = spray;
    haze.x *= 1.-.56*side;
    gl_Position = projectionMatrix * center;
  }
`,`
  uniform float seconds;
  varying vec2 offset;
  varying vec4 haze;
  varying float clearance;
  float noise(vec2 p) {
    vec2 cell = floor(p);
    vec2 t = smoothstep(0.0, 1.0, fract(p));
    vec4 u = vec4(0.0, 12.987, 71.753, 84.74) + dot(cell, vec2(12.987, 71.753));
    vec4 a = fract(sin(u) * 4175.714);
    return mix(mix(a.x, a.y, t.x), mix(a.z, a.w, t.x), t.y);
  }
  void main() {
    vec2 p = vec2(offset.x*2.7+haze.z,offset.y*1.7-seconds*2.3);
    float flow = noise(p);
    float density = .07+.64*flow+.58*noise(p*vec2(4.2,2.1)+flow);
    float edge = 1.-smoothstep(.0,.97,dot(offset,offset));
    float alpha = density * edge * haze.x * smoothstep(.005,.135,clearance);
    vec3 mist = vec3(.24,.325,.425)*(1.-haze.w*.57);
    mist += vec3(.037+haze.y*.11,.003,.001)*smoothstep(-.8,.56,offset.y);
    gl_FragColor = vec4(mist, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,8);bounds=lv(this.shade,`bounds`);cast=lv(this.shade,`castShadow`);bulb=lv(this.halo,`bulb`);effect=lv(this.halo,`effect`);plume=lv(this.mist,`plume`);spray=lv(this.mist,`spray`);layers=[this.shade,this.mist,this.halo];seconds={value:0};constructor(e){Object.assign(this.halo.material,ap),this.mist.material.uniforms.seconds=this.seconds,this.shade.renderOrder=1,this.mist.renderOrder=2,this.halo.renderOrder=3,e.add(...this.layers)}begin(e){this.seconds.value=e;for(let e of this.layers)e.count=0}add(e,t,n,r,i,a,o,s){let c=+!!e.brake,l=e.blink?e.indicator:0;if(r<135){let i=this.shade.count++;this.shade.setMatrixAt(i,t),this.bounds.setXYZW(i,e.width,e.length,n.axles[0],n.axles[1]);let a=s>.5?12:36,o=Math.round(e.s/a)*a,c=e.s-o,l=ot(o,-1,s>.5),d=ot(o,1,s>.5),f=l+(d-l)*A(-1.8,1.8,e.x-(d+l)*.5),p=(u(o,s>.5)>>16)/255,m=1-A(.15,.5,Math.abs(c)/a),h=e.height*(.067+.021*s);this.cast.setXYZW(i,x((e.x-f)*h,-.66,.66),x(-c*h,-1.13,1.13),.56*m*p*p,1-A(88,135,r))}let d=x((e.speed-4)/31),f=d*a*a*(1-.98*s)*(1-A(26,73,r));for(let r=-1;r<=1;r+=2){for(let e=0;e<2;++e){let a=this.halo.count++,u=e?n.tail:n.head;this.halo.setMatrixAt(a,t),this.bulb.setXYZW(a,r*u[0],u[1],u[2],0),this.effect.setXYZW(a,c,l,Math.max(s,o),i)}if(!(f<=.01))for(let i=-1;i<3;i++){let a=this.mist.count++;this.mist.setMatrixAt(a,t);let s=e.id*.71+i*2.11+r*1.91,l=i<0?.61:.71+i*(.27+.23*d),u=i<=0?n.axles[i+1]+.52:e.length*.5+.15+(i-1)*1.32,p=Math.sin(this.seconds.value*2.59+s)*.046*i;this.plume.setXYZW(a,r*(.46+.031*Math.abs(i))*e.width+p,(i<1?.137:.213)*l,u+p,l),this.spray.setXYZW(a,f*(i<0?.31:i===0?.57:i===1?.22:.068),c,e.id%91+i*13+r*4,o)}}}finish(){for(let e of this.layers)e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0);this.bounds.needsUpdate=this.cast.needsUpdate=!0,this.bulb.needsUpdate=this.effect.needsUpdate=!0,this.plume.needsUpdate=this.spray.needsUpdate=!0}dispose(){for(let e of this.layers)e.dispose(),e.geometry.dispose(),e.material.dispose()}},dv={axles:[-1.536,1.321],radius:.37,tail:[.665,.88,2.24],head:[.707,.675,-2.066]},fv=o.capacity*2;function pv(e,t,n){let{itemSize:r,array:i}=e;t*=r,n*=r;for(let e=0;e<r;++e){let r=i[t+e];i[t+e]=i[n+e],i[n+e]=r}}var mv=class{total=0;bounds=new sr;instance=new H;full;reflected;mesh;data;motion=new U(new Float32Array(fv*4),4);finish=new U(new Float32Array(fv*4),4);road=new U(new Float32Array(fv*4),4);constructor(e,t,n){let r=this.full=e.geometry;i0(n.key,r),vu(r),this.data=e.userData;let[i,a]=this.data.tail,o=new Float32Array([te.indexOf(n),n.length,i,a]);r.setAttribute(`shape`,new U(o,4,!1,fv)),r.setAttribute(`motion`,this.motion.setUsage(P)),r.setAttribute(`finish`,this.finish.setUsage(P)),r.setAttribute(`road`,this.road.setUsage(P)),this.mesh=new en(r,t,fv),this.mesh.layers.enable(7),this.mesh.name=e.name,this.mesh.instanceMatrix.setUsage(P),this.mesh.count=0}reflectWith(e){let t=this.reflected=new bn;t.setIndex(e.full.index);for(let[n,r]of Object.entries(this.full.attributes))t.setAttribute(n,r instanceof U?r:e.full.getAttribute(n))}add(e,t,n,r){let i=this.mesh.count++;this.mesh.setMatrixAt(i,t);let a=-e.s/this.data.radius%(2*Math.PI);this.motion.setXYZW(i,a,Number(e.brake),e.blink?e.indicator:0,e.id%63);let o=h0(e.paint,e.kind===`van`||e.kind===`truck`);this.finish.setXYZW(i,o.r,o.g,o.b,e.height),this.road.setXYZW(i,e.x,e.s,n,r)}select(e,t,n){if(!this.total)return;let r=this.mesh;r.geometry=n&&this.reflected?this.reflected:this.full;let i=0,a=!1;for(let n=0;n<this.total;++n){if(t){let e=this.road.getZ(n);if(this.road.getY(n)<0||e>=-.5&&e<.5)continue}r.getMatrixAt(n,this.instance),this.bounds.copy(this.full.boundingSphere).applyMatrix4(this.instance),this.bounds.radius+=.08,e.intersectsSphere(this.bounds)&&(i!==n&&(pv(r.instanceMatrix,i,n),pv(this.motion,i,n),pv(this.finish,i,n),pv(this.road,i,n),a=!0),i++)}r.count=i,r.visible=i>0,a&&this.upload()}upload(){this.mesh.instanceMatrix.needsUpdate=!0,this.motion.needsUpdate=this.finish.needsUpdate=this.road.needsUpdate=!0}commit(){this.mesh.geometry=this.full,this.total=this.mesh.count,this.mesh.visible=this.mesh.count>0,this.mesh.visible&&(this.upload(),this.mesh.computeBoundingSphere())}dispose(){this.mesh.dispose(),this.reflected?.dispose(),this.full.dispose()}},hv=class{project;plates;film;group=new Tt;occupants=new d0;probe=new T0;frames=new sv;weather=new F(1,0,1);resources=[];matrix=new H;euler=new sn(0,0,0,`YXZ`);batches=[];byModel=new Map;effects;spray=new rv(this.group);constructor(e,t){this.project=t,this.group.name=`Traffic`,this.effects=new uv(this.group),e.add(this.group)}async load(e,t,n){this.spray.headlights(e);let[r,i]=await Promise.all([new Er().setMeshoptDecoder(Tr).loadAsync(`./traffic/fleet.glb`),n.texture(`traffic/fleet.ktx2`)]);i.wrapS=i.wrapT=wn,i.anisotropy=4;let a={atlas:i,plates:wu(),trim:c0(),film:Tu()};this.plates=a.plates,this.film=a.film;let o=()=>S0(a,this.probe,this.weather,t,this.occupants),s=o(),c=o();c.side=2,this.resources.push(s,c,...Object.values(a));for(let e of te){let t=e.key===`sprinter`||e.key===`focus`?c:s,n=[];for(let i=0;i<3;++i){let a=e.key+`_`+i,o=r.scene.getObjectByName(a);if(!(o instanceof z))throw Error(`Missing traffic model `+a);let s=new mv(o,t,e);this.batches.push(s),n.push(s),this.group.add(s.mesh)}n[0].reflectWith(n[1]),n[1].reflectWith(n[2]),this.byModel.set(e.key,n)}}select(e,t,n=!1){for(let r of this.batches)r.select(e,t,n)}anchors(e){let t=this.byModel.get(e.model)?.[0];if(!t)throw Error(`Traffic lamps requested before fleet loading`);return t.data}draw(e,t,n,r,i,a){let o=Math.floor(t),s=t-o,c=o===1?-1:1;e[o].add(n,r,c*(1-s)*i,a),s&&e[o+1].add(n,r,-c*s*i,a)}oncoming(e,t,n,r,i,a){let o=this.byModel.get(e.model),{x:s,y:c,z:l}=this.weather,u=Number(a);this.draw(o,iv(n,r,c,!0),e,t,i,a?1:-1),this.frames.add(e.id,t,n,e,o[0].data,-e.s,!0),c>=2&&n<19&&this.occupants.add(e,t,u),this.spray.add(e,t,o[0].data,n,l*i,s,u)}render(e,t,n,r,i){let{wetness:a,night:s,quality:c}=n;this.weather.set(s,c,a);for(let e of this.batches)e.mesh.count=0;this.frames.begin(),this.occupants.begin(),this.effects.begin(r),this.spray.begin(c,n.beams??1);for(let r of e){let e=r.s-t.s,i=Math.abs(e),l=n.chase?hu(n.chase,e,r.x-t.x,r.width,r.length):1;if(l<=0)continue;let u=l*Math.min(1,Math.max(0,((e>0?o.ahead:o.behind)-i)/o.fade)),d=Math.hypot(e,r.x-t.x),f=this.byModel.get(r.model);if(!f)continue;let p=this.project(r.s,r.x);av(this.matrix,this.euler,p,r);let m=j(r.s,12);this.draw(f,iv(d,e,c),r,this.matrix,u,m),this.frames.add(r.id,this.matrix,i,r,f[0].data,r.s),c>=2&&i<19&&l>.5&&this.occupants.add(r,this.matrix,m),this.spray.add(r,this.matrix,f[0].data,i,a*l,s,m),this.effects.add(r,this.matrix,f[0].data,i,u,a,s,m)}if(n.chase){let e={id:-1,s:t.s,x:t.x,speed:t.speed,width:N.width,length:N.length,height:N.height,brake:!!n.brake,blink:!1,indicator:0},r=n.chase.chassis;this.frames.add(e.id,r,0,e,dv,t.s),this.effects.add(e,n.chase.ground,dv,0,1,a,s,n.tunnel??0),this.spray.add(e,n.chase.ground,dv,0,a,s,n.tunnel??0)}i?.();for(let e of this.batches)e.commit();this.effects.finish(),this.spray.finish()}dispose(){this.group.removeFromParent(),this.probe.dispose(),this.occupants.dispose(),this.effects.dispose(),this.spray.dispose();for(let e of this.batches)e.dispose();for(let e of this.resources)e.dispose();this.byModel.clear(),this.batches.length=this.resources.length=0,this.group.clear()}},gv=class extends r0{graphics;loading;constructor(e,t,n){super(n),this.graphics=new hv(e,t)}load(e,t,n){return this.loading??=this.graphics.load(e,t,n)}lamps(e){return this.graphics.anchors(e)}render(e,t,n=this.cars,r=this.time,i){this.graphics.render(n,e,t,r,i)}dispose(){this.graphics.dispose(),this.cars.length=0}},_v=1/120,vv=class{due=0;rate=-1;take(e,t){if(t!==this.rate&&(this.rate=t,this.due=e),!t)return!0;let n=e-this.due;if(n<-.75)return!1;let r=1e3/t;if(n>=r)this.due=e;else if(Math.abs(n)<.43){let e=r*.0016;this.due+=Math.min(e,Math.max(-e,n))}return this.due+=r,!0}reset(){this.rate=-1}},yv=class{step;paint;read;frequency;timer=0;last=0;remainder=0;elapsed=0;duration=0;cost=0;requested=!1;hidden=!1;pacer=new vv;constructor(e,t,n,r){this.step=e,this.paint=t,this.read=n,this.frequency=r}frame=e=>{let t=Math.max(.001,Math.min(.1,(e-this.last)*.001));this.last=e,this.advance(t,e,!0),this.requested&&!this.hidden&&(this.timer=requestAnimationFrame(this.frame))};advance(e,t,n=!1){this.read(),this.elapsed+=e,this.remainder+=e;let r=performance.now();for(;this.remainder+1e-10>=_v;)this.remainder-=_v,this.step(_v,t===void 0?void 0:t-this.remainder*1e3);if(this.cost+=performance.now()-r,this.duration+=e,n&&t!==void 0&&!this.pacer.take(t,this.frequency?.(t)??0))return!1;let i=Math.max(0,this.remainder/_v);return this.paint(this.duration,this.elapsed,this.duration,this.cost,i),this.cost=this.duration=0,!0}schedule(){cancelAnimationFrame(this.timer),this.timer=this.duration=this.cost=0,this.pacer.reset(),this.requested&&!this.hidden&&(this.last=performance.now(),this.timer=requestAnimationFrame(this.frame))}setHidden(e){e!==this.hidden&&(this.hidden=e,this.schedule())}start(){this.requested=!0,this.schedule()}stop(){this.requested=!1,this.schedule()}},bv=M.laneWidth,xv=Math.round(1.05/_v),Sv=Math.round(1.7/_v),Cv=Math.round(.085/_v),wv=.16,Tv=.68,Ev=E.halfLength+N.length,ey=class{s=new Float64Array(Sv+1);x=new Float64Array(Sv+1);width=new Float64Array(Sv+1);length=new Float64Array(Sv+1);speed=new Float64Array(Sv+1);trim=0;from=0;held=0;duration=0;sign=0;cursor=0;steps=0;active=0;get direction(){return this.active}reset(){this.active=this.trim=this.duration=this.held=this.sign=this.steps=this.cursor=0}update(e,t,n,r){if(this.active=0,!n.length||!e.running||e.selector!==`D`||e.mode===`2WD`||e.speed<60/3.6||t.handbrake||t.brake>.02||e.brake>.09||e.esp)return this.reset(),t;let i=Math.sign(t.steer);if(i)return i!==this.sign&&(this.reset(),this.sign=i,this.from=e.crossingSpeed*i<-.65?NaN:e.x),this.duration+=_v,this.held+=Math.abs(t.steer)*_v,t;if(this.sign){let i=this.sign,a=this.held>=.38&&this.held>this.duration*.84&&e.crossingSpeed*i>1.3;if(this.reset(),!a||!this.nearTraffic(e,n,i))return t;if(!this.plan(e,t,n,r,i))return this.reset(),t}if(this.cursor>=this.steps)return t;if(this.clearance(e,n,!0)<wv)return this.reset(),t;let a=this.command(this.cursor++);return this.active=Math.sign(a),{...t,steer:a}}nearTraffic(e,t,n){let r=e.s+e.speed*Sv*_v+10;return!Number.isFinite(this.from)||ut(e.s,Ev)<=r+Ev||r>=M.length?!1:t.some(t=>t.s-e.s>-24&&t.s-e.s<26+e.speed*.88&&(t.x-e.x)*n>-2.6&&(t.x-e.x)*n<6.3)}command(e){return this.trim*(1-lt(this.steps-5,this.steps,e))}plan(e,t,n,r,i){let a=this.preview(e,t,r);if(!a||(a.x-this.from)*i<bv*.64||Math.abs(a.crossingSpeed)>.78)return!1;let o=(Math.floor(a.x/bv)+.5)*bv,s=(o-a.x)*i;if(o<c[0]||o>c[ct(a.s+8)-1]||s<.2||s>1.34)return!1;let l=this.clearance(e,n,!1,xv);if(l>=.85)return!1;this.steps=Math.min(Cv,Math.round(4.5+6*s)),this.trim=i;let u=this.preview(e,t,r);if(!u)return!1;let d=(u.x-a.x)*i;return d>.08&&d<s+.08&&Math.abs(u.crossingSpeed)<.83&&this.clearance(e,n)>=Math.max(wv,l+.08)}preview(e,t,n){let r=e.fork(),i={...t};for(let e=0;e<=Sv;++e){let{s:t,x:a,yaw:o,speed:s}=r,c=Math.abs(Math.cos(o)),l=Math.abs(Math.sin(o)),u=.5*(N.width*c+N.length*l);if(a+u>_e(t)-.24||a-u<M.left+.24||this.steps&&Math.abs(a-this.x[e])>Tv)return;if(this.s[e]=t,this.x[e]=a,this.width[e]=u,this.length[e]=.5*(N.length*c+N.width*l),this.speed[e]=s,e===Sv)break;i.steer=e<this.steps?this.command(e):0,r.step(_v,i,at(t,a,n*(1-.88*j(t,12))))}return r}clearance(e,t,n=!1,r=Sv){let i=this.cursor,a=e.s-this.s[i],o=e.x-this.x[i],s=e.speed-this.speed[i];if(Math.abs(o)>.12||Math.abs(a)>1.5)return 0;let l=n?wv:1;for(let u of t){if(u.s-e.s>165||u.s-e.s<-95)continue;let t=u.lane!==u.targetLane,d=t?c[u.targetLane]:u.x,f=Math.abs(Math.cos(u.yaw)),p=Math.abs(Math.sin(u.yaw)),m=(u.width*f+u.length*p)*.5+(n&&t?.19:0),h=Math.min(d,u.x)-m,g=Math.max(d,u.x)+m,_=(u.length*f+u.width*p)*.5,v=ue(u.acceleration,-8.2,3);for(let e=i;e<=r;++e){let r=this.x[e]+o,c=Math.max(h-r,r-g)-this.width[e];if(c>=l)continue;let d=(e-i)*_v,f=v<0?Math.min(d,-u.speed/v):d,p=u.s+f*(u.speed+.5*v*f),y=Math.abs(p-(this.s[e]+a+s*d))-_-this.length[e];if(!n){let n=t&&u.lateralAt?Math.abs(r-u.lateralAt(d))-m-this.width[e]:c;l=Math.min(l,Math.max(n,y,0));continue}let b=Math.abs(u.speed+v*f-this.speed[e]-s);if(y<1.1+.85*d*d+b*.06){if(i&&t&&u.lateralAt){let t=u.lateralAt(d+.25);if(r+this.width[e]<Math.min(u.x,t)-m-l||r-this.width[e]>Math.max(u.x,t)+m+l)continue}return 0}}}return l}},ty=0x9accfa,ny=0xffce81,q=2.3,J=class{g;x;z;angle;id;base;station;cos;sin;constructor(e,t,n,r=0,i=0,a=q,o=0){this.g=e,this.x=t,this.z=n,this.angle=r,this.id=i,this.base=a,this.station=o,this.cos=Math.cos(r),this.sin=Math.sin(r)}at(e,t,n=0){return[this.x+e*this.cos-n*this.sin,this.base+t,this.z-e*this.sin-n*this.cos]}box(e,t,n,r,i,a,o,s=G.Trim,c=0){this.g.worldBox(...this.at(e,t,n),r,i,a,K.Window,o,0,this.angle,0,16*(this.id+c)+s,this.station)}light(e,t,n,r=ny,i=3,a=445,o=.87,s=.36){let c=this.at(e,t,n);this.g.worldBox(...c,s,s*.84,s,K.Window,r,0,0,0,G.Beacon,this.station),this.g.worldFlare(c,r,i,o,this.station?Math.min(a,388):a)}strip(e,t,n,r){let i=t[0]-e[0],a=t[1]-e[1],o=t[2]-e[2],s=Math.hypot(i,a,o);this.g.worldBox((e[0]+t[0])*.5,(e[1]+t[1])*.5,(e[2]+t[2])*.5,n,n,s+.03,K.Window,r,-Math.asin(a/s),Math.atan2(i,o),0,G.Light,this.station)}},ry=[[1295,3010,1347,3013],[1291,3047,1343,3055],[1203,3153,1230,3207],[1221,3146,1260,3193],[1252,3124,1308,3161],[1071,3141,1027,3194],[1044,3120,988,3154],[1245,2890,1291,2858],[1209,2869,1245,2821],[1174,2859,1192,2801],[1140,2857,1137,2791],[1105,2864,1081,2804],[1060,2886,1017,2847],[1273,2920,1333,2899]];function iy(e){let[t,n]=T.arena;for(let[r,i,a,o]of ry){let s=Math.hypot(a-r,o-i),c=new J(e,r,i,Math.atan2(a-r,o-i)),l=10.4;for(let e=0;e<16;e++){let t=l*(1-(e+.5)/16);c.box(0,t-.49,-s*(e+.5)/16,11.67,1.28,s/16+.02,0xcabda9)}let u=c.at(0,l,0),d=Math.atan2(i-n,r-t),f=Math.hypot(r-t,i-n);e.worldBox(t+Math.cos(d)*(f+131)*.5,q+l,n+Math.sin(d)*(f+131)*.5,12.64,.72,f-131,K.Window,0xc2b7a3,0,Math.PI*.5-d,0,G.Trim);for(let t of[-1,1]){let n=t*5.84,r=c.at(n,11.3),i=c.at(n,.84,-s);e.worldLink(r,i,.58,.98,K.Port,6910588),r[1]+=.55,i[1]+=.55,c.strip(r,i,.21,0xf5c684)}e.worldFlare([u[0],u[1]+.9,u[2]],ny,4.67,.66,1420),c.box(0,1.51,-s,1.71,3.02,1.24,4416642),c.box(0,2.38,-s,1.85,.35,1.55,ty,G.Light)}for(let[t,n]of ri[2]){let r=new J(e,t,n);r.box(0,3.7,0,.2,7.4,.2,0xa7aeb4),r.box(0,7.52,0,.79,.57,.79,ny,G.Light),(t>=500||(t+n)%4==0)&&e.worldFlare(r.at(0,7.52),ny,5.4,.91,2300)}for(let[t,n]of[[665.2,3184.9],[667.7,3058.7]]){let r=new J(e,t,n,1.548,1382);r.box(0,3.14,-12.91,36.98,5.38,.36,4744836,G.Shop),r.box(0,6.11,0,39.83,.77,28.67,7899287),r.box(0,5.72,0,40,.23,28.73,ty,G.Light);for(let e=-5;e<=5;e++)r.box(e*3.67,3.08,-13.18,.27,5.87,.59,6975604);r.light(0,6.72,-12.12,ty,5.4,1590)}}function ay(e){e.fillStyle=`#000`,e.fillRect(0,0,1024,1024),e.setTransform(.5,0,0,.5,32,-845),e.lineCap=e.lineJoin=`round`;for(let t=0;t<2;t++){e.strokeStyle=t?`#ef0000`:`#b10000`,e.lineWidth=t?7.4:3.37;for(let n of ri[t]){e.beginPath(),e.moveTo(n[0],n[1]);for(let t=2;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);e.stroke()}}e.globalCompositeOperation=`lighter`;function t(t,n,r,i){let a=e.createRadialGradient(t,n,0,t,n,r);a.addColorStop(0,i?`#0000ea`:`#00ed00`),a.addColorStop(.4,i?`#00004c`:`#004b00`),a.addColorStop(1,`#000`),e.fillStyle=a,e.fillRect(t-r,n-r,r*2,r*2)}for(let[e,n]of ri[2])t(e,n,19,!1);for(let[e,n,r,i]of ry)t(e,n,32,!0),t(r,i,23,!1);for(let e=0;e<37;e++){let n=Math.PI*2*e/37;t(T.arena[0]+208*Math.cos(n),T.arena[1]+208*Math.sin(n),36,e%3!=0)}for(let[e,n]of[[665,3185],[668,3059],[753,3267],[591,2147]])t(e,n,79,!0)}var oy=function(){let e=[];for(let t of Object.keys(ii)){let n=t===`port`,r=t===`islands`,i=r?67:n?78:39,a=0;for(let o of ii[t]){let s=i*.48;for(let c=1;c<o.length;c++){let[l,u]=o[c-1],[d,f]=o[c],p=Math.hypot(d-l,f-u);if(!(p<.1)){for(;s<p;){let o=n?10.6:r?4.4:5.6,c=n?ny:r?0xffba70:a%27<18?0xffdbac:ty;e.push({id:t,x:l+(d-l)*s/p,z:u+(f-u)*s/p,y:o,color:c,flare:a%4==0}),a++,s+=i}s-=p}}}}return e}();function sy(e,t){let n=t===`port`||t===`islands`;for(let r of ii[t])for(let t=1;t<r.length;t++){let[i,a]=r[t-1],[o,s]=r[t],c=Math.hypot(o-i,s-a);if(c<.1)continue;let l=new J(e,(i+o)*.5,(a+s)*.5,Math.atan2(o-i,s-a));l.box(0,-q*.5,0,1.9,q+.61,c+.87,5857645),l.box(0,.37,0,2.1,.26,c+.4,0xa8a5a1),n||l.box(0,.81,0,.62,.68,c+.18,8224647)}for(let n of oy){if(n.id!==t)continue;let{x:r,z:i,y:a,color:o,flare:s}=n,c=new J(e,r,i);c.box(0,a*.5,0,.17,a,.17,5463662),c.box(0,a,0,.83,.5,.75,o,G.Light),s&&e.worldFlare(c.at(0,a,0),o,4.35,.61,2810)}}var cy=[...hg,...gg],ly=[{x:0,z:10950,u:1,v:0},{x:-1450,z:2930,u:0,v:1},{x:-3200,z:-5080,u:1,v:1}];function uy(e){e.save();let[t,n,r]=C;e.translate(t,n),e.rotate(-r),e.scale(1,-1),e.fillStyle=`#9f0000`,e.fillRect(-94,-296,105,601),e.fillStyle=`#4b0000`;for(let t of[-10.3,10.3])e.fillRect(t-1.6,-305,3.2,610);e.globalCompositeOperation=`lighter`;for(let t of _t){let n=e.createRadialGradient(-44,t,2,-44,t,81);n.addColorStop(0,t>-100?`#0000cf`:`#00e200`),n.addColorStop(.59,t>-100?`#00004b`:`#004a00`),n.addColorStop(1,`#000000`),e.fillStyle=n,e.fillRect(-126,t-82,164,164)}e.globalCompositeOperation=`source-over`,e.fillStyle=`#1f0402`;for(let t of[-29,-51,-73])for(let n of[-282,-181,-79,23])e.fillRect(t-11,n,15,n>0?24:88);e.restore()}function dy(e,t,n){for(let r of oy){let{x:i,z:a,color:o}=r;if(!(i<t-26||i>t+8218||a<n-26||a>n+8218)){e.globalCompositeOperation=`lighter`,e.fillStyle=o===0x9accfa?`#00004b`:`#004c00`,e.beginPath(),e.arc(i,a,13,0,Math.PI*2),e.fill(),e.globalCompositeOperation=`destination-out`;for(let t of[10.8,5.6])e.fillStyle=t>7?`rgba(0,0,0,.26)`:`rgba(0,0,0,.85)`,e.beginPath(),e.arc(i,a,t,0,Math.PI*2),e.fill()}}e.globalCompositeOperation=`source-over`}function fy(e,t){let{x:n,z:r,u:i,v:a}=t;e.save(),e.setTransform(.125,0,0,.125,i*1024-n*.125,a*1024-r*.125),e.beginPath(),e.rect(n,r,8192,8192),e.clip(),e.fillStyle=`#400000`,e.fillRect(n,r,8192,8192),e.lineCap=e.lineJoin=`round`;let o=new Path2D,s=new Path2D;for(let e=0;e<2;e++){let t=e?s:o;for(let i of ai.lanes[e])if(!(i[0]<n-1024||i[0]>n+9216||i[1]<r-1024||i[1]>r+9216)){t.moveTo(i[0],i[1]);for(let e=2;e<i.length;e+=2)t.lineTo(i[e],i[e+1])}}e.lineWidth=11,e.strokeStyle=`#a80000`,e.stroke(o),e.lineWidth=8,e.strokeStyle=`#210000`,e.stroke(s),e.lineWidth=3.5,e.strokeStyle=`#8c0000`,e.stroke(s),e.setLineDash([6,48]),e.lineWidth=14,e.strokeStyle=`#ab2108`,e.stroke(o),e.setLineDash([]),e.globalCompositeOperation=`lighter`;for(let t of cy){let{east:i,south:a,cool:o}=t;if(!(i<n-26||i>n+8218||a<r-26||a>r+8218))for(let t of[18,9])e.fillStyle=o?t===18?`#00001c`:`#000043`:t===18?`#001d00`:`#004800`,e.beginPath(),e.arc(i,a,t,0,Math.PI*2),e.fill()}e.globalCompositeOperation=`source-over`;let c=Array.from({length:6},()=>new Path2D);for(let e of li){let[,t,i,a]=e;if(i<n-860||i>n+9052||a<r-860||a>r+9052)continue;let o=Math.abs(i*3+a*7)%41<13,s=c[(t-1)*2+ +!!o];s.moveTo(i,a);for(let t=4;t<e.length;t+=2)s.lineTo(e[t],e[t+1])}for(let[t,n]of c.entries()){let r=[8.5,14,21][t>>1];e.lineWidth=r+7,e.strokeStyle=`#7c0000`,e.stroke(n),e.lineWidth=r,e.strokeStyle=`#ea0000`,e.stroke(n)}e.globalCompositeOperation=`lighter`;for(let[t,n]of c.entries()){let r=t>>1,i=t%2==1;e.lineWidth=34+r*7,e.strokeStyle=i?`#000010`:`#001100`,e.stroke(n),e.setLineDash([6+r*4,51-5*r]),e.lineWidth=19+r*3,e.strokeStyle=i?`#000036`:`#003d00`,e.stroke(n),e.lineWidth=8,e.strokeStyle=i?`#00003c`:`#003700`,e.stroke(n),e.setLineDash([])}e.globalCompositeOperation=`source-over`;let l=new Path2D;for(let[,t,i,a,o,s,,c]of ht){if(t<n-120||t>n+8312||i<r-120||i>r+8312)continue;let u=Math.cos(s),d=Math.sin(s),f=.5*a+3,p=.5*o+3;if(l.moveTo(t-f*u-p*d,i+f*d-p*u),l.lineTo(t+f*u-p*d,i-f*d-p*u),l.lineTo(t+f*u+p*d,i-f*d+p*u),l.lineTo(t-f*u+p*d,i+f*d+p*u),l.closePath(),Math.abs(t*3+i*7)%3>1||a<15)continue;let m=p+9;e.fillStyle=c===3?`#780043`:`#704100`,e.beginPath(),e.arc(t+m*d,i+m*u,12,0,Math.PI*2),e.fill()}e.fillStyle=`#180000`,e.fill(l),r>9e3&&uy(e),dy(e,n,r),e.restore()}function py(){let e=document.createElement(`canvas`);e.width=e.height=2048;let t=e.getContext(`2d`);t.save(),t.beginPath(),t.rect(0,0,1024,1024),t.clip(),ay(t),t.restore();for(let e of ly)fy(t,e);let n=new ir(e);return n.flipY=!1,n.anisotropy=4,n.name=`Улицы Петербурга и освещение Крестовского острова`,re(n)}function my(e){let t=ly[e];return`origin=vec2(${t.x}.,${t.z}.);tile=vec2(${t.u}.,${t.v}.);`}var hy=`
  uniform sampler2D uWalks;
  vec3 groundUV(vec2 pos){
    vec2 origin,tile;
    if(pos.y>11036.){${my(0)}}
    else if(pos.y>3021.){${my(1)}}
    else{${my(2)}}
    vec2 q=(pos-origin)/8192.;
    vec2 edge=min(q,1.-q);
    return vec3((tile+clamp(q,.005,.995))*.5,min(edge.x,edge.y));
  }
  vec3 quaySpill(vec2 pos){
    vec3 address=groundUV(pos);
    if(address.z<.004)return vec3(0.);
    vec4 lights=texture2D(uWalks,address.xy);
    vec3 lamp=lights.g*vec3(.632,.368,.141)+lights.b*vec3(.238,.411,.791);
    return lamp*(1.-lights.a);
  }
  vec3 landSurface(vec2 pos){
    float night=uWeather.x;
    float shade=noiseWave(pos*.083);
    float grain=noiseWave(pos*.588);
    float g=.58+.22*shade+.14*grain;
    vec3 surface=mix(vec3(.067,.093,.069),vec3(.0081,.013,.017),night)*g;
    vec3 paving=mix(vec3(.127,.143,.152),vec3(.028,.035,.046),night)*(.86+.21*grain);

    vec3 address=groundUV(pos);
    float margin=address.z;
    if(margin>0.){
      vec3 streets=texture2D(uWalks,address.xy).rgb;
      float shade=sat(streets.r*4.);
      float asphalt=sat((streets.r-.25)*1.33333);
      vec3 road=mix(surface,paving*.86,asphalt)*(.21+.79*shade);
      vec3 lamps=streets.g*vec3(.108,.047,.015)+streets.b*vec3(.044,.075,.117);
      road+=lamps*night*(.66+.48*asphalt+.18*grain);
      surface=mix(surface,road,smoothstep(.002,.01,margin));
    }

    vec2 uv=(pos-vec2(-64.,1690.))/2048.;
    if(all(greaterThan(uv,vec2(.004)))&&all(lessThan(uv,vec2(.996)))){
      vec3 mask=texture2D(uWalks,uv*.5).rgb;
      surface=mix(surface,paving,mask.r);
      vec3 spill=mask.g*vec3(.243,.133,.05)+mask.b*vec3(.061,.139,.243);
      surface+=spill*night*(.66+.23*shade+.47*mask.r);
    }
    return surface;
  }
`;function gy(e){return`vec2(`+e[0].toFixed(2)+`,`+e[1].toFixed(2)+`)`}var _y=Array.from({length:4},(e,t)=>{let n=r(vt[0],576,4,t);return`reflected(`+gy(be(vt,4,n-4))+`,3.4,19.3,13.,dir,range,wind)`}).join(`+`),vy=`
  uniform sampler2D uSurface;
  vec3 quaySpill(vec2 pos);
  float noiseWave(vec2 uv){return texture2D(uSurface,uv/256.).r*2.-1.;}
  float reflected(vec2 source,float footprint,float height,float spread,
    vec2 dir,float range,vec2 wind){
    vec2 delta=source-cameraPosition.xz;
    float reach=length(delta);
    float along=dot(delta,dir);
    float width=footprint+reach*(.0028+.009*wind.x*wind.x);
    float across=dot(delta,vec2(-dir.y,dir.x))+.53*wind.y*width;
    float v=max(0.,cameraPosition.y)*(along/range-1.);
    float strip=1./(1.+sq(across/width));
    float lobe=1./(1.+sq((v-height)/spread));
    float gate=smoothstep(.03,.33,(along-range)/max(reach,.01));
    return strip*lobe*gate*(1.-smoothstep(2300.,5400.,reach));
  }

  vec3 gulf(vec3 world,vec3 ray,float distanceToEye){
    vec2 dir=normalize(ray.xz);
    float range=max(1.,length(world.xz-cameraPosition.xz));
    float night=uWeather.x;
    float clock=uWeather.w;
    float rain=uRainRate;
    // Four different wavelengths share a mipmapped, tileable noise field.
    // Wind and capillary waves shear across the swell at different speeds.
    vec2 uv=world.xz;
    float swell=noiseWave(uv*vec2(.036,.103)+clock*vec2(.053,-.093));
    vec2 rotated=mat2(.826,.563,-.563,.826)*uv;
    float a=noiseWave(rotated*vec2(.087,.38)+clock*vec2(.038,-.215)+swell*.77);
    float b=noiseWave(uv*vec2(.33,1.52)+clock*vec2(.24,-.99)+.64*swell);
    float c=noiseWave(rotated.yx*vec2(2.94,1.32)+clock*vec2(-1.6,.41));
    vec2 wind=vec2(dot(vec3(a,b,c),vec3(.69,.85,.67)),swell*.81+b*.75);
    float reflection=pow(sat(.47+wind.x*.44+.21*swell),2.);
    float rough=.26+reflection*2.39;
    float grazing=pow(1.-abs(ray.y),4.);
    vec3 sky=mix(vec3(.18,.22,.295),vec3(.018,.021,.044),night);
    vec3 water=mix(vec3(.016,.039,.065),vec3(.002,.005,.012),night);
    water+=sky*grazing*(.32+.41*reflection+.05*swell);
    water+=vec3(.006,.009,.017)*rain*reflection;
    float station=uDriver.x;
    vec3 lamps=vec3(0.);
    if(station>11100.&&station<24500.){
      float tower=reflected(${gy(T.lakhta)},21.,163.,221.,dir,range,wind);
      float tip=reflected(${gy(T.lakhta)},5.,420.,67.,dir,range,wind);
      float stadium=reflected(${gy(T.arena)},103.,47.,42.,dir,range,wind);
      float dome=reflected(${gy(T.piterland)},34.,16.,18.,dir,range,wind);
      float tricolour=reflected(${gy(T.russia)},11.,149.,73.,dir,range,wind);
      float flag=reflected(${gy(T.zenit)},6.,87.,34.,dir,range,wind);
      float scarlet=reflected(${gy(T.soviet)},7.,154.,47.,dir,range,wind);
      float amber=reflected(${gy(T.empire)},8.,154.,63.,dir,range,wind);
      lamps+=vec3(.134,.229,.356)*tower+vec3(.173,.243,.41)*tip;
      lamps+=vec3(.041,.136,.277)*stadium+vec3(.144,.093,.058)*dome;
      lamps+=vec3(.176,.091,.119)*tricolour+vec3(.026,.13,.22)*flag;
      lamps+=vec3(.184,.009,.003)*scarlet+vec3(.159,.102,.024)*amber;
    }
    if(station>6880.&&station<15200.){
      float loaders=reflected(${gy(Ee(11,-231))},5.,37.,19.,dir,range,wind);
      float ship=reflected(${gy(Ee(ce[0],ce[1]-71))},9.,28.,14.,dir,range,wind);
      float boom=reflected(${gy(Ee(11,ce[1]+50))},4.,36.,17.,dir,range,wind);
      float terminals=reflected(vec2(1399.,10818.),44.,21.,19.,dir,range,wind);
      lamps+=vec3(.201,.117,.058)*(loaders+boom)+vec3(.174,.183,.239)*ship;
      lamps+=vec3(.034,.061,.113)*terminals;
      if(station>8370.&&station<12000.){
        float opposite=${_y};
        lamps+=vec3(.162,.11,.067)*opposite;
      }
    }
    // Project the specular ray up to the elevation of the quay lamps. The
    // alpha channel of the street atlas stores their surveyed shore positions.
    float inland=citySector(ray);
    if(station>6650.&&station<24500.&&range<2600.&&cameraPosition.y>1.){
      float height=12.9-5.8*smoothstep(10500.,12700.,station);
      float reach=range*height/cameraPosition.y;
      vec2 crossing=world.xz+dir*reach*(1.+.23*wind.x);
      crossing+=vec2(dir.y,-dir.x)*wind.y*(1.9+.0084*range);
      float fade=1.-smoothstep(1300.,2600.,range);
      lamps+=quaySpill(crossing)*fade*(.22+.78*reflection);
    }
    water+=lamps*rough*(.22+.78*night);
    float visibility=exp(-distanceToEye*(.00031+.125*uHaze));
    vec3 haze=uMist*(.86+.25*grazing)+vec3(.022,.011,.004)*inland;
    return mix(haze,water,visibility);
  }
`;function yy(e,t){let n=[],r=[],i=[];for(let e of[0,2]){let[t,a,o]=ve[e];for(let s=0;s<38;s++){let c=n.length/3;for(let[i,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(t,o+q+.33,a),r.push(i,c,(s+e*.27)/38,e*13.7+s);i.push(c,c+1,c+2,c,c+2,c+3)}}let a=new bn;a.setAttribute(`position`,new B(n,3)),a.setAttribute(`local`,new B(r,4)),a.setIndex(i),a.computeBoundingSphere(),a.boundingSphere.radius+=275;let o=new z(a,new L({uniforms:{uWeather:e.uniforms.uWeather,uMist:e.uniforms.uMist,uHaze:e.uniforms.uHaze,uSurface:{value:t}},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 local;
      uniform vec4 uWeather;
      uniform float uHaze;
      varying vec2 vUV,vNoise;
      varying float vAlpha,vAge;
      void main(){
        float time=uWeather.w;
        float rate=.019+.001*fract(position.z*.71);
        float age=fract(local.z+time*rate);
        float seed=local.w*17.562;
        float spread=1.-exp(-3.2*age);
        float lift=39.*spread+33.*age;
        float drift=age*age*117.+age*58.;
        float curl=4.2*sin(12.1*age-.163*time+position.z);
        vec3 shift=vec3(drift,lift,-.371*drift);
        shift+=spread*vec3(3.21*cos(seed),curl+5.7*sin(seed),11.7*cos(seed*.76));
        vec3 centre=position+shift;
        float radius=3.1+(17.6*spread+23.*age)*(.78+.29*cos(seed*.46));
        vec4 eye=viewMatrix*vec4(centre,1.);
        eye.xy+=radius*local.xy;
        gl_Position=projectionMatrix*eye;
        vUV=local.xy;
        vAge=age;
        vNoise=vec2(4.63*seed,age*9.31)+local.xy*(2.9+age*4.2);
        float d=length(cameraPosition-centre);
        float range=exp(-d*(.00036+.11*uHaze))*(1.-smoothstep(1410.,2650.,d));
        float decay=(1.-smoothstep(.22,1.,age))/(1.+5.*age);
        vAlpha=smoothstep(.0,.051,age)*decay*range*(.21+.18*uWeather.y);
      }`,fragmentShader:`
      uniform sampler2D uSurface;
      uniform vec4 uWeather;
      uniform vec3 uMist;
      varying vec2 vUV,vNoise;
      varying float vAlpha,vAge;
      float grain(vec2 p){return texture2D(uSurface,p/256.).r;}
      void main(){
        float eddy=.58*grain(vNoise)+.29*grain(vNoise*2.15)+.13*grain(vNoise*5.61);
        float mask=1.-smoothstep(.03,.91,dot(vUV,vUV)+.56*(.5-eddy));
        vec3 grey=mix(vec3(.32,.33,.365),vec3(.049,.041,.045),uWeather.x);
        vec3 lit=mix(grey,uMist,.44*vAge)*(.78+.36*eddy-.13*vUV.y);
        gl_FragColor=vec4(lit,vAlpha*mask*(.28+1.23*eddy));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return o.name=`Автово · пар над ТЭЦ`,o.renderOrder=1,o}function by(){let e=[],t=[],n=new Map;for(let[r,i]of[[si.land,2.3],[si.water,0]])for(let a of r){let r=e.length/3,o=a.map(e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(new nr(e[n],e[n+1]));return t}),s=xn.triangulateShape(o[0],o.slice(1));for(let r of o){let a=e.length/3;for(let o=0;o<r.length;o++){let s=(o+1)%r.length,c=r[o],l=r[s];e.push(c.x,i,c.y);let u=c.x+65536*c.y,d=l.x+65536*l.y,f=u<d?u+`,`+d:d+`,`+u,p=a+(u<d?o:s),m=a+(u<d?s:o);if(i)n.set(f,[p,m]);else{let e=n.get(f);e&&t.push(e[0],e[1],p,p,e[1],m)}}}for(let[e,n,i]of s)t.push(r+i,r+n,r+e)}let r=new xy;return r.setAttribute(`position`,new B(e,3)),r.partition(t),r}var xy=class extends bn{bands=[];partition(e){let t=this.getAttribute(`position`),n=new F,r=new Map;for(let n=0;n<e.length;n+=3){let i=Math.floor(t.getZ(e[n])/2100),a=r.get(i);a||(a=[],r.set(i,a)),a.push(e[n],e[n+1],e[n+2])}let i=[];for(let e of[...r.keys()].sort((e,t)=>t-e)){let a=i.length,o=new _n;for(let a of r.get(e))i.push(a),o.expandByPoint(n.fromBufferAttribute(t,a));this.bands.push({box:o.expandByScalar(.1),start:a,end:i.length})}this.setIndex(i)}select(e){let t=this.index.count,n=0;for(let r of this.bands)e.intersectsBox(r.box)&&(t=Math.min(t,r.start),n=r.end);this.setDrawRange(t,Math.max(0,n-t))}},Sy=class{ground;steam;lights=new an(0xb7d3ff,5460835,.24);constructor(e,t){this.ground=new z(by(),new L({uniforms:{...t.uniforms,uSurface:{value:e_()},uWalks:{value:py()}},side:2,vertexShader:`
        varying vec3 vWorld;
        void main(){
          vWorld=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:n_+Eg+vy+hy+`
        varying vec3 vWorld;
        void main(){
          vec3 from=vWorld-cameraPosition;
          float d=length(from);
          vec3 ray=normalize(from);
          vec3 c;
          if(vWorld.y>.001){
            if(vWorld.y>=2.299)c=landSurface(vWorld.xz);
            else{
              float dry=smoothstep(.22,2.1,vWorld.y);
              float cut=noiseWave(vWorld.xz*.19+vWorld.y*.37);
              vec3 bank=mix(vec3(.084,.079,.068),vec3(.014,.019,.027),uWeather.x);
              c=bank*(.43+.58*dry+.25*cut);
            }
            float visibility=exp(-d*(.00087+.16*uHaze));
            c=mix(uMist,c,visibility);
          }else c=gulf(vWorld,ray,d);
          gl_FragColor=vec4(c,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.ground.name=`Невская губа · береговая линия`,this.steam=yy(t,this.ground.material.uniforms.uSurface.value),e.add(this.ground,this.lights,this.steam)}dispose(){this.steam.removeFromParent(),this.steam.geometry.dispose(),this.steam.material.dispose(),this.ground.removeFromParent(),this.lights.removeFromParent(),this.ground.geometry.dispose();let{material:e}=this.ground;e.uniforms.uSurface.value.dispose(),e.uniforms.uWalks.value.dispose(),e.dispose(),this.lights.dispose()}select(e){this.ground.geometry.select(e)}update(e,t,n){this.steam.visible=e>1140&&e<7650,this.lights.intensity=(.135+(1-t)*.72)*(1-n*.55)}},Cy=`
  uniform vec4 uRear[12],uFront[12],uLens[12];
  uniform int uCount;

  // Each pair of lights has an image below the tangent plane of the road.
  // Compute where the eye-to-image ray meets the wet patch. Mirror cameras
  // have their own virtual eye, often a metre or more from the driver's.
  vec3 trafficLight(vec2 road,vec2 warp,float eye,vec3 diffuse,float sheen){
    if(uCount==0)return vec3(0.);
    float x=road.x,s=road.y;
    vec3 local=(uBeamView*vec4(cameraPosition,1.)).xyz;
    float c=cos(uDriver.z),r=sin(uDriver.z);
    vec2 origin=uDriver.yx+mat2(c,-r,r,c)*vec2(local.x,-local.z);
    vec2 offset=road-origin;
    vec3 sum=vec3(0.);
    for(int i=0;i<12;i++){
      if(i>=uCount)break;
      vec4 front=uFront[i],lens=uLens[i];
      float advance=s-front.y;
      if(advance>0. && advance<36.){
        float aim=abs(x-front.x-advance*front.z);
        float side=abs(aim-front.w);
        float power=smoothstep(.35,4.,advance)*(1.-smoothstep(6.,36.,advance));
        power*=1.-smoothstep(.27+advance*.075,1.18+advance*.29,side);
        sum+=diffuse*vec3(.49,.58,.72)*power*lens.w;
      }
      if(sheen<.001)continue;
      vec4 rear=uRear[i];
      bool behind=front.y<origin.y;
      vec2 source=behind?front.xy:rear.xy;
      float lengthToLight=source.y-origin.y;
      float travel=(source.y-s)*(behind?-1.:1.);
      if(travel<=0.||travel>58.||abs(lengthToLight)<.4)continue;
      float q=offset.y/lengthToLight;
      if(q<=.0||q>=1.)continue;
      float clearance=abs(lengthToLight);
      float y=behind?lens.x:lens.y;
      float radius=(behind?front.w:rear.z)*q;
      float across=offset.x-(source.x-origin.x)*q+warp.x*(.048+.0025*clearance);
      float d=abs(abs(across)-radius);
      float spread=.078+.0032*clearance;
      float streak=.19*exp(-d/(spread+.25))+.49*exp(-d/spread);
      float error=abs(eye-q*(eye+y)+warp.y*.051);
      float image=.26*exp(-travel*.082)+.61*exp(-error*1.72)+.34*exp(-error*6.7);
      float weight=smoothstep(.0,.48,travel)*(1.-smoothstep(20.,58.,travel));
      weight*=smoothstep(.0,.24,q)*lens.w;
      vec3 color=vec3(1.,.012,.003)*rear.w;
      if(behind){
        color=vec3(.56,.71,.88);
      }else if(lens.z*across>0.){
        color=mix(color,vec3(1.,.234,.014),.78);
      }
      sum+=color*image*streak*sheen*weight;
    }
    return sum;
  }
`,wy=19.8,Ty=91.6;function Ey(){let e=1024,t=2048,n=wy/e,r=Ty/t,i=new Uint8Array(e*t),a=he(0xb194a3);function o(t,a,o,s,c,l){let u=Math.sin(o)*s,d=Math.cos(o)*s,f=Math.floor((t+Math.min(u,0)-c)/n)-1,p=Math.ceil((t+Math.max(u,0)+c)/n)+1,m=Math.floor((a+Math.min(d,0)-c)/r)-1,h=Math.ceil((a+Math.max(d,0)+c)/r)+1,g=.53*(n*Math.abs(d)+r*Math.abs(u))/s;for(let o=m;o<=h;o++)for(let m=f;m<=p;m++){let f=(m+.5)*n-t,p=(o+.5)*r-a,h=x((f*u+p*d)/(s*s)),_=Math.sqrt((f-u*h)**2+(p-d*h)**2),v=x(.5+(c-_)/(2*g))*Math.min(1,c/g),y=(o&2047)*e+(m&1023);i[y]=Math.max(i[y],l*v*255)}}function s(e,t,n,r,i,c=!1){let l=0,u=.67+a()*.32;for(;r>0;){l=l*.74+(a()-.5)*.32;let d=n+l+(a()-.5)*.54,f=.071+.28*a();o(e,t,d,f,i*(.74+a()*.58),u),!c&&a()<.045&&s(e,t,d+(a()>.5?1:-1)*(.44+a()),.56+a()*1.32,i*.59,!0),e+=Math.sin(d)*f,t+=Math.cos(d)*f,r-=f}}for(let e=0;e<32;e++){let t=(a()-.5)*.64+(e%5==0?1.5:0);s(a()*wy,a()*Ty,t,1.32+a()*6.7,.014+.016*a())}let c=new ln(i,e,t,Sn);return c.name=`Asphalt joint sealant`,c.wrapS=c.wrapT=gr,c.magFilter=xt,c.minFilter=_r,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}var e2=`
  uniform sampler2D uSealant;

  float tollOffset(float s){
    return s-(s<18500.?${M.tolls[0]}.:s<37000.?${M.tolls[1]}.:${M.tolls[2]}.);
  }
  float shadeUnderDeck(float s) {
    float cover=0.;
    ${[...M.cutCrossings,[5228,10],[17593,8]].map(([e,t])=>`cover=max(cover,1.-smoothstep(`+(t*.41).toFixed(2)+`,`+(t*.59+2).toFixed(2)+`,abs(s-`+e+`.)));`).join(`
    `)}
    return cover;
  }
  // Tyres bring a thin film of water into the first metres of each tunnel.
  float portalDistance(float s) {
    float t = s;
    float distanceInside = -4096.;
    ${M.tunnels.map(([e,t])=>`distanceInside = max(distanceInside, min(t - ${e}., ${t}. - t));`).join(`
    `)}
    return distanceInside;
  }

  // At a pole the neighbouring row has zero weight and zero derivative.
  // Between poles evaluate both sources at their individual ranges. This
  // preserves dark lamp spans without snapping between two colour temperatures.
  vec3 roadLighting(float x, float s, float spacing, float h, float entry, float roof) {
    float a = floor(s / spacing) * spacing;
    float b = a + spacing;
    float u = (s - a) / spacing;
    vec2 lateral = abs(x - lampPair(entry,roof));
    float side = min(lateral.x, lateral.y);
    if(roof>.5){
      float returnSky=galleryLight(s);
      vec3 sky=vec3(.38,.57,.97)*(.06+.55*(1.-uWeather.x));
      vec2 spread=vec2(29.)+lateral*lateral;
      float intensity=25.*(1./spread.x+1./spread.y);
      return fixtureColor(s,roof)*intensity+sky*returnSky*(1.-.085*galleryBeam(s));
    }
    vec2 dz = vec2(s - a, b - s);
    vec2 r2 = dz*dz + side*side + h*h;
    vec2 light = ((95. - roof*67.)*h)/(r2*sqrt(r2)) + .086;
    return mix(fixtureColor(a, roof)*light.x, fixtureColor(b, roof)*light.y, smoothstep(.21, .79, u));
  }

  float stripe(float x, float width, float aa) {
    float w = max(width, aa);
    return (width / w) * (1. - smoothstep(w - aa, w + aa, abs(x)));
  }

  // Marking 1.19, mirrored left, dimensions in metres (GOST R 51256-2018,
  // fig. B.6). Repeat the arrow before the end of each merge and lane drop.
  float mergeArrow(float x, float s, float aa, float ay, vec4 band, float outer) {
    float ahead=band.z-s;
    x -= outer+1.875;
    bool valid=band.w-band.z>=120. && s>=band.y;
    float drop=s<${M.laneDrops[0]}.?${M.laneDrops[0]}.-s:${M.laneDrops[1]}.-s;
    if(drop>=0. && drop<163.){
      x+=3.75;
      ahead=drop;
      valid=true;
    }
    if(!valid || ahead<30. || ahead>163. || abs(x)>1.16)return 0.;
    float y=(ahead>128.?160.:ahead>75.?100.:ahead>47.?60.:40.)-ahead;
    float t = clamp((y - .86) / 4.52, 0., 1.);
    float shaft = .427 - t*t*(.155 + .318*t*t);
    float slope = t*(.069 + .282*t*t);
    float stem = stripe(x - shaft, .149, aa + ay*slope) * stripe(y - 2.69, 2.69, ay);
    float side = -.264 - .108*(y - 4.59);
    float edge = min(.293 + .503*(y - 5.69), .293 - .480*(y - 5.69));
    float inner = smoothstep(-aa-.108*ay, aa+.108*ay, x-side);
    float outerEdge = 1.-smoothstep(-aa-.484*ay, aa+.484*ay, x-edge);
    return max(stem, inner*outerEdge);
  }

  float repairs(vec2 st, float distanceToEye) {
    vec2 uv = (st+vec2(.186*sin(st.y*.054), .21*st.x))/vec2(${wy}, ${Ty});
    return texture2D(uSealant, uv).r*(1.-smoothstep(27., 64., distanceToEye));
  }
`;async function t2(e,t){let[n,r,i]=await Promise.all([`tarmac`,`tarmac-n`,`wear`].map(t=>e.texture(`world/`+t+`.ktx2`))),a={value:NaN},o=new Float32Array(61),s=Array.from({length:61},()=>new I),c=new L({uniforms:{...t.uniforms,uBase:{value:n},uNormal:{value:r},uWear:{value:i},uBasins:{value:e_()},uPavement:{value:null},uPavementEye:{value:new I(0,0,0,0)},uPavementView:{value:new H},uPoles:{value:s},uElevations:{value:o},uFirstPole:a,uSealant:{value:Ey()}},vertexShader:`
      attribute vec3 surface;
      varying vec3 vWorld,vRoad;
      void main(){
        vRoad=surface;
        vWorld=position;
        vec4 eye=viewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:n_+e2+Cy+Sm+eh+`
      uniform sampler2D uBase, uNormal, uWear;
      uniform vec4 uPoles[61];
      uniform float uElevations[61];
      uniform float uFirstPole;
      varying vec3 vWorld,vRoad;
      // The relevant fixture is several times farther away than the wet
      // patch in front of the driver. Look it up on its own row, so a real
      // tunnel lamp can reflect in the road outside its portal and vice versa.
      vec3 reflectedRow(float ds,float eye,vec2 across,float warp,float spacing,float lh,float roof){
        float origin=vRoad.y-ds;
        float lightS=ds*(1.+lh/eye);
        if(abs(lightS)>=360.+2.*spacing)return vec3(0.);
        float inside=portalDistance(origin+lightS);
        if((roof<.5?inside:-inside)>=2.*spacing)return vec3(0.);
        vec3 result=vec3(0.);
        float pole=(origin+lightS)/spacing;
        float nearest=floor(pole);
        for(int i=-1;i<=2;i++) {
          float slot=nearest+float(i);
          float station=slot*spacing;
          float source=(station-origin)*sign(ds);
          if(source<=abs(ds)+.1 || source>360.)continue;
          if(abs(inside)<2.*spacing && tube(station)!=roof)continue;
          float q=abs(ds)/source;
          float footprint=.125+source*.0047;
          int index=clamp(int((station-uFirstPole)/12.+.5),0,60);
          // A lamp above a roof cannot shine through it. Evaluate height
          // relative to the tangent plane of the patch (a crest may hide it).
          float above=uElevations[index]-vWorld.y-vRoad.z*(station-vRoad.y)+lh;
          if(above<.2)continue;
          vec4 row=uPoles[index]-cameraPosition.xzxz;
          vec2 path=vec2(dot(row.xy,across),dot(row.zw,across));
          path+=warp/max(q,.04);
          float lateral=min(abs(path.x),abs(path.y));
          float core=exp(-sq(lateral/(footprint*1.27+.25)));
          float penumbra=exp(-abs(lateral)/(.58+footprint)*.9);
          float along=exp(-abs((q*(above+eye)-eye)*1.44));
          // Fade each contribution to zero before its pole leaves the sample
          // window. Both value and slope agree on consecutive intervals.
          float weight=1.-smoothstep(.62,2.,abs(slot-pole));
          float glimmer=(core*.74+penumbra*.28)*along*weight;
          result+=fixtureColor(station,roof)*glimmer*(1.-smoothstep(65.,360.,source));
        }
        return result;
      }

      void main(){
        vec3 localEye=(uBeamView*vec4(cameraPosition,1.)).xyz;
        float eyeStation=uDriver.x-dot(localEye.xz,vec2(sin(uDriver.z),cos(uDriver.z)));
        float x=vRoad.x,s=vRoad.y,ds=s-eyeStation;
        float range=length(vWorld-cameraPosition);
        float portal=portalDistance(s);
        float tunnel=smoothstep(-5.,7.,portal), night=uWeather.x;
        float cover=uWeather.y*(1.-smoothstep(0.,18.,portal)*.88);
        float aa=min(fwidth(x)*.68,.38)+.001;
        float ay=min(fwidth(s)*.66,1.3)+.0001;
        vec4 band=slipInterval(s);
        float entry=apronWidth(s,band)-narrowing(s);
        float booth=tollOffset(s);
        float apron=1.-smoothstep(27.,64.,abs(booth));
        float boothRoof=1.-smoothstep(9.2,15.,abs(booth));
        float deck=shadeUnderDeck(s);
        cover*=1.-.39*boothRoof;
        float outer=7.5-3.75*(step(${M.laneDrops[0]}.,s)+step(${M.laneDrops[1]}.,s));
        float right=7.72+3.75*entry;
        vec2 st=vec2(x,s);
        // Different scales keep the aggregate, shallow surface ripples and
        // patchy water film independent. All are filtered in road coordinates.
        vec3 base=texture2D(uBase,st*.26).rgb;
        float grit=clamp((dot(base,vec3(.21,.72,.07))-.059)*18.,-.47,.62);
        vec2 bumps=texture2D(uNormal,st*.142,.38).xy*2.-1.;
        float worn=texture2D(uWear,vec2(.124,.033)*st).r;
        float wear=clamp((worn-.931)*31.,-.86,.68);
        float puddle=texture2D(uBase,vec2(x*.047+s*.0014,s*.027)).r;
        float asphalt=smoothstep(.042,.080,puddle+bumps.x*.018+.002*wear);
        float seal=repairs(st,range);
        float rut=abs(mod(x+.036*sin(s*.164+x*.47)+.019*wear,3.75)-1.875);
        float tracks=exp(-sq((rut-.818)*3.74));
        float channels=exp(-sq((rut-.818)*7.18));
        float wet=sat(cover*(.49+.43*asphalt+.162*tracks+.108*channels+.06*wear+.15*seal));
        float depth=flood(st,asphalt,tracks,channels,cover,wear,grit,vRoad.z);
        vec2 recent=displaced(st+vec2(.023*grit+.015*wear,0.),ds);
        float trail=recent.x;
        depth=mix(depth,1.,recent.y*.28*cover)*(1.-.9*trail);
        wet=mix(wet,min(1.,cover*1.36),depth)*(1.-.32*trail);
        vec2 ring=ripple(st,depth*smoothstep(.815,.995,cover),max(aa,ay));
        bumps+=ring*1.72;
        float roughness=mix(.71,.106,wet);
        vec3 N=normalize(vec3(bumps.x*roughness*.28,1.,bumps.y*roughness*.28));
        vec3 V=normalize(cameraPosition-vWorld);
        float nv=sat(dot(V,N));
        float F=.037+.963*pow(1.-nv,5.);
        float edgeNoise=.008*grit-.005*wear+.016*bumps.x;
        float dline=mod(x+1.875,3.75)-1.875;
        float segmented=1.-smoothstep(2.65-ay,2.65+ay,abs(mod(s+5.,15.)-7.5));
        segmented=mix(segmented,1.,apron);
        float lines=stripe(dline+edgeNoise,.082,aa)*segmented*step(-4.,x)*step(x,outer-.71)*step(x,right-.52);
        float rampLine=stripe(x-outer+edgeNoise,.106,aa)*smoothstep(.49,2.1,right-outer);
        rampLine*=1.-smoothstep(1.5-ay,1.5+ay,abs(mod(s,4.5)-2.25));
        lines=max(lines,max(rampLine,max(stripe(x+7.61+edgeNoise,.085,aa),stripe(x-right+edgeNoise,.09,aa))));
        lines=max(lines,mergeArrow(x+edgeNoise,s,aa,ay,band,outer));
        if(abs(booth)<49. && x>-7.21 && x<outer-.35){
          // The centre divider ends where the hatched island opens. Drawing
          // both at once makes a ladder pattern down the middle.
          float taper=smoothstep(-48.,-15.,-abs(booth));
          float island=abs(dline+edgeNoise)-.53*taper;
          float chevron=abs(mod(abs(booth)+abs(dline)*1.75,2.4)-1.2);
          float filling=stripe(chevron,.308,ay+aa*1.75)*(1.-smoothstep(-.05,.05,island));
          lines=max(lines*(1.-smoothstep(.0,.32,taper)),max(stripe(island,.077,aa),filling));
          lines*=.75+.16*grit;
        }
        float reflectors=stripe(dline,.065,aa)*step(-7.6,x)*step(x,right)*stripe(mod(s+5.,15.)-3.7,.074,ay);
        float shoulder=step(x,-7.72)+step(right+.12,x);
        // Same 27 + 54n metre expansion joints as the suspension in Road.bump.
        float slotDistance=abs(mod(s,54.)-27.);
        float joint=.28*stripe(slotDistance,.092,ay)+.43*stripe(slotDistance,.032,ay);
        float lip=stripe(abs(slotDistance-.084),.011,ay);
        vec3 bitumen=base*vec3(.646,.708,.786)*(.85+.215*asphalt+.091*wear+.37*grit);
        vec3 diffuse=bitumen*(1.-.213*tracks-.081*channels)*(1.-.47*wet)*(1.-shoulder*.27);
        diffuse*=1.-.33*depth-.33*trail;
        float paint=clamp(.895+grit*.45+.19*wear-.18*tracks,.45,1.);
        diffuse=mix(diffuse,vec3(.56,.584,.559)*paint,lines*(1.-.36*wet));
        diffuse*=1.-.52*seal;
        diffuse=diffuse*(1.-joint)+vec3(.036,.039,.043)*lip;
        vec3 lighting=mix(vec3(.68,.76,.97),vec3(.12,.145,.2),night)*(1.-tunnel*.68);
        if(tunnel<1.)lighting+=roadLighting(x,s,36.,9.,entry,0.)*(1.-tunnel);
        if(tunnel>0.)lighting+=roadLighting(x,s,12.,5.2,entry,1.)*tunnel;
        lighting*=1.-.47*deck;
        lighting+=vec3(.39,.326,.255)*deck*(.41+abs(cos(x*1.1)));
        float laneDistance=abs(dline)-1.875;
        vec3 cashier=vec3(.67,.79,.96)*(.41+.72*exp(-sq(laneDistance*.92)));
        lighting=mix(lighting,cashier,boothRoof);
        float beam=beamAt(vWorld);
        lighting+=vec3(.73,.88,1.)*beam*1.52;
        vec3 rgb=diffuse*lighting;
        rgb+=reflectors*vec3(.84,.9,1.)*(.22+beam*3.);
        // The wet surface reflects both rows of lights, including in the mirrors.
        float eye=clamp(cameraPosition.y-vWorld.y+vRoad.z*ds,.55,2.45);
        float scatter=clamp(.695+.39*asphalt+bumps.y*.76+.094*wear+.121*grit+.18*seal,.41,1.42);
        scatter*=(1.-joint*.79)*(1.+ring.y*.52+.145*recent.y-.093*trail);
        float sheen=wet*F;
        vec3 environment=mix(vec3(.107,.145,.21),vec3(.022,.035,.063),night);
        rgb+=environment*sheen*scatter*(1.-tunnel*.76);
        if(abs(booth)<58.){
          float contact=(1.-smoothstep(.41,1.22,abs(dline)))*(1.-smoothstep(14.,16.,abs(booth)));
          rgb*=1.-.67*contact;
          vec3 shine=vec3(.61,.8,1.)*exp(-abs(laneDistance+.13*bumps.x)*3.1)*boothRoof;
          shine+=vec3(.09,.8,.42)*exp(-abs(laneDistance)*2.4-abs(booth+16.)*.16);
          shine+=vec3(1.,.51,.06)*exp(-abs(dline)*2.7-abs(booth+15.)*.33);
          rgb+=shine*scatter*sheen*.54;
        }
        if(abs(ds)>.1 && wet>.015){
          vec2 ray=vWorld.xz-cameraPosition.xz;
          vec2 across=vec2(-ray.y,ray.x)/max(.01,length(ray));
          float warp=.216*bumps.x+.011*wear;
          vec3 reflected=reflectedRow(ds,eye,across,warp,36.,9.,0.);
          reflected+=reflectedRow(ds,eye,across,warp,12.,5.2,1.);
          rgb+=reflected*wet*scatter*smoothstep(.1,.84,abs(ds))*(.2+.65*F)*(1.-.86*boothRoof)*(1.-.45*deck);
        }
        if(abs(ds)<144.){
          rgb+=trafficLight(st,bumps,eye,diffuse,scatter*wet*(1.12+.85*F))*(1.-smoothstep(116.,144.,abs(ds)));
        }
        rgb=wetSurface(rgb,vWorld,bumps,wet,depth,F,range);
        // Alpha is material metadata in the world target, never screen transparency.
        gl_FragColor=vec4(fogged(rgb,range),.055+.42*wet);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});return c.onBeforeRender=()=>{let e=Math.floor(t.uniforms.uDriver.value.x/12)*12-360;if(a.value!==e){a.value=e;for(let t=0;t<s.length;t++){let n=e+t*12,r=!!j(n),i=k(n,ot(n,-1,r)),a=k(n,ot(n,1,r));s[t].set(i.x,i.z,a.x,a.z),o[t]=de(n,2)?-320:i.y}}},c}var n2=M.segment/3;function r2(){let e=[],t=[],n=[],r=[];function i(i){for(let a=0;a<i.length;a++){let o=e.length/3,[s,c]=i[a],[l,u]=i[Math.max(0,a-1)],[d,f]=i[Math.min(i.length-1,a+1)],p=Math.hypot(f-u,l-d);for(let r of[-3.009,3.009])e.push(s,c,r),t.push((f-u)/p,(l-d)/p,0),n.push(r,c);a&&r.push(o-2,o,o-1,o-1,o,o+1)}}i([[-.005,.418],[.002,.409],[.011,.409],[.036,.423],[.091,.461],[.109,.476],[.114,.484],[.115,.495],[.115,.519],[.111,.531],[.101,.538],[.043,.568],[.033,.576],[.029,.584],[.029,.604],[.033,.614],[.043,.622],[.101,.653],[.111,.661],[.115,.673],[.115,.699],[.112,.711],[.103,.719],[.023,.775],[.011,.781],[.002,.779],[-.005,.769]]),i([[-.064,.913],[-.053,.903],[.062,.903],[.071,.906],[.075,.916],[.075,.983],[.071,.991],[.061,.994],[-.056,.994],[-.066,.991],[-.07,.982],[-.07,.916],[-.064,.913]]);let a=new bn;return a.setAttribute(`position`,new B(e,3)),a.setAttribute(`normal`,new B(t,3)),a.setAttribute(`uv`,new B(n,2)),a.setIndex(r),a.computeBoundingBox(),a}var i2=new H,a2=new V,o2=new F(0,1,0),s2=new F,c2=new F,l2=new F,u2=new F,d2=class{mesh;tags=new U(new Float32Array(n2*3),3);stations=new U(new Float32Array(n2*4),4);constructor(e,t){let n=r2();n.setAttribute(`style`,this.tags),n.setAttribute(`interval`,this.stations),this.mesh=new en(n,t,n2),this.mesh.name=`ЗСД · барьерное ограждение`,this.mesh.count=0,e.add(this.mesh)}add(e,t,n,r){let i=this.mesh.count++;if(i>=n2)throw Error(`Guard rail capacity exceeded near `+r);let a=Math.sign(n);l2.subVectors(t,e).multiplyScalar(a/6),s2.crossVectors(o2,l2).normalize(),c2.crossVectors(l2,s2).normalize(),u2.lerpVectors(e,t,.5),i2.makeBasis(s2,c2,l2).setPosition(u2),this.mesh.setMatrixAt(i,i2),this.mesh.setColorAt(i,a2.setHex(0x9ca5ad)),this.tags.setXYZ(i,K.Guard,n,0),this.stations.setXYZW(i,r,a,pe(r,1),se(r,1))}finish(){this.mesh.visible=this.mesh.count>0,this.mesh.visible&&(this.mesh.instanceMatrix.needsUpdate=this.mesh.instanceColor.needsUpdate=!0,this.tags.needsUpdate=this.stations.needsUpdate=!0,this.mesh.computeBoundingSphere())}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.dispose()}},f2=9015705,p2=9672087,m2=3488066,h2=(e,t)=>t===1?_e(e):M.left;function g2(e,t,n,r){let i=h2(t,n),a=h2(t+6,n),o=(r,o,s,c,l,u)=>{e.link([i+n*r,o,t],[a+n*r,o,t+6],s,c,l,u,.024)};if(o(.13,-.31,.86,.75,K.Barrier,6580849),o(.125,.155,.26,.23,K.Barrier,p2),r)o(.16,.493,.305,.624,K.Kerb,0xf1eddf),o(.149,.768,.328,.048,K.Steel,5593175),o(.174,.813,.361,.042,K.Barrier,0xa8a5a1),o(.059,.851,.082,.054,K.Steel,6710627);else{o(.121,.285,.34,.078,K.Barrier,9673119),e.rail([i+n*.16,0,t],[a+n*.16,0,t+6]);for(let r of[0,3]){let i=h2(t+r,n);e.box([i+n*.234,.615,t+r],.123,.734,.124,K.Steel,f2),e.box([i+n*.193,.597,t+r],.118,.22,.186,K.Steel,6318452),e.box([i+n*.221,.359,t+r],.235,.06,.244,K.Steel,m2)}}if(rt(t,12)===0){let a=r?.715:.682;e.box([i-n*.008,a,t],.054,.126,.173,K.Steel,m2,0,n*.62),e.box([i-n*.043,a,t-.009],.023,.063,.112,K.Reflector,n<0?0xff4924:0xd9e4ed,0,n*.62)}}var _2=5.5,v2=24,y2=new Cr(new F(0,1.02,0),new F(-.413,6.494,0),new F(.916,8.096,0),new F(_2,9.389,0));function b2(){let e=[],t=[],n=[],r=[];for(let i=0;i<=28;i++){let a=i/28,o=y2.getPoint(a),s=y2.getTangent(a),c=.162-.094*a;for(let l=0;l<8;l++){let u=Math.PI*2*(l+.5)/8,d=Math.cos(u)*s.y,f=-Math.cos(u)*s.x,p=Math.sin(u);if(e.push(o.x+d*c,o.y+f*c,p*c*1.14),t.push(d,f,p/1.14),n.push(l/8,a),i<28){let e=i*8+l,t=i*8+(l+1)%8;r.push(e,e+8,t,t,e+8,t+8)}}}let i=new bn;return i.setIndex(r),i.setAttribute(`position`,new B(e,3)),i.setAttribute(`normal`,new B(t,3)),i.setAttribute(`uv`,new B(n,2)),i}var x2=new F,S2=new F,C2=new F(0,1,0),w2=new H,T2=new V,E2=class{mesh;tags=new U(new Float32Array(72),3);stations=new U(new Float32Array(96),4);constructor(e,t){let n=b2();n.setAttribute(`style`,this.tags),n.setAttribute(`interval`,this.stations),this.mesh=new en(n,t,v2),this.mesh.name=`ЗСД · опоры освещения`,this.mesh.count=0,e.add(this.mesh)}add(e,t,n,r){let i=this.mesh.count++;if(i>=v2)throw Error(`Mast capacity exceeded near `+n[2]);x2.subVectors(t,e).multiplyScalar(1/_2),S2.crossVectors(x2,C2).normalize(),w2.makeBasis(x2,C2,S2).setPosition(e),this.mesh.setMatrixAt(i,w2),this.mesh.setColorAt(i,T2.setHex(r));let[a,o,s]=n;this.tags.setXYZ(i,K.Steel,a,o),this.stations.setXYZW(i,s,0,pe(s,1),se(s,1))}finish(){this.mesh.visible=this.mesh.count>0,this.mesh.visible&&(this.mesh.instanceMatrix.needsUpdate=this.mesh.instanceColor.needsUpdate=!0,this.tags.needsUpdate=this.stations.needsUpdate=!0,this.mesh.computeBoundingSphere())}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.dispose()}},e4=new F,t4=new F,n4=new F,r4=new H,i4=new V,a4=new F(0,1,0),o4=new F,s4=new St,c4=new sn,l4=new F,u4=new F;function d4([e,t,n],r=new F){let i=k(n,e);return r.set(i.x,i.y+t,i.z)}var f4=class{masts;guard;boxes;lamps;tags;stations;aura;reach;constructor(e,t,n,r=1100,i=160){this.tags=new U(new Float32Array(r*3),3),this.stations=new U(new Float32Array(r*4),4);let a=new lr;a.setAttribute(`style`,this.tags),a.setAttribute(`interval`,this.stations),this.boxes=new en(a,t,r),this.boxes.setColorAt(0,new V),this.boxes.name=`Дорога · сооружения`;let o=new pn;this.aura=new U(new Float32Array(i*4),4),o.setAttribute(`lamp`,this.aura),this.reach=new U(new Float32Array(i),1),o.setAttribute(`reach`,this.reach),this.lamps=new en(o,n,i),this.lamps.name=`Ореолы`,this.lamps.renderOrder=4,e.add(this.boxes,this.lamps),this.clear()}arch(e,t,n){this.masts??=new E2(this.boxes.parent,this.boxes.material),this.masts.add(d4(e,l4),d4(t,u4),e,n)}rail(e,t){this.guard??=new d2(this.boxes.parent,this.boxes.material),this.guard.add(d4(e,l4),d4(t,u4),(e[0]+t[0])*.5,(e[2]+t[2])*.5)}clear(){this.guard&&(this.guard.mesh.count=0),this.boxes.count=this.lamps.count=0,this.masts&&(this.masts.mesh.count=0)}finish(){this.masts?.finish(),this.guard?.finish(),this.boxes.instanceMatrix.needsUpdate=this.boxes.instanceColor.needsUpdate=!0,this.stations.needsUpdate=this.lamps.instanceMatrix.needsUpdate=this.tags.needsUpdate=this.aura.needsUpdate=this.reach.needsUpdate=!0,this.boxes.computeBoundingSphere(),this.boxes.computeBoundingBox(),this.boxes.boundingBox.expandByScalar(16),this.lamps.computeBoundingSphere(),this.boxes.visible=this.boxes.count>0,this.lamps.visible=this.lamps.count>0}put(e,t,n,r,i,a){let o=this.boxes.count++;if(o>=this.tags.count)throw Error(`Segment structure capacity exceeded at `+i);this.boxes.setMatrixAt(o,r4),this.boxes.setColorAt(o,i4.setHex(t)),this.tags.setXYZ(o,e,n,r),this.stations.setXYZW(o,i,a,i?pe(i,1):1,i?se(i,1):0)}box(e,t,n,r,i,a,o=0,s=0,c=0,l){let[u,d,f]=e,p=k(f,u);s4.setFromEuler(c4.set(o,-p.yaw+s,c,`YXZ`)),r4.compose(e4.set(p.x,p.y+d,p.z),s4,o4.set(t,n,r)),this.put(i,a,l??u,l===void 0?d:n*.155,f,-r*Math.cos(s))}worldBox(e,t,n,r,i,a,o,s,c=0,l=0,u=0,d=0,f=0){s4.setFromEuler(c4.set(c,l,u,`YXZ`)),r4.compose(e4.set(e,t,n),s4,o4.set(r,i,a)),this.put(o,s,d,i*.155,f,0)}link(e,t,n,r,i,a,o=.016){d4(e,l4),d4(t,u4),this.join(n,r,i,a,o,(e[0]+t[0])*.5,(e[1]+t[1])*.5,(e[2]+t[2])*.5,t[2]-e[2])}worldLink(e,t,n,r,i,a,o=.016,s=0){l4.fromArray(e),u4.fromArray(t),this.join(n,r,i,a,o,0,(e[1]+t[1])*.5,s,0)}join(e,t,n,r,i,a,o,s,c){n4.subVectors(u4,l4);let l=n4.length();l<1e-5||(n4.normalize(),Math.abs(n4.y)>.99999?e4.set(1,0,0):e4.crossVectors(a4,n4).normalize(),t4.crossVectors(n4,e4).normalize(),r4.makeBasis(e4,t4,n4).scale(o4.set(e,t,l+i)),r4.setPosition(l4.lerp(u4,.5)),this.put(n,r,a,o,s,c))}flare(e,t,n=8,r=1){this.glow(d4(e,l4),t,n,r)}worldFlare(e,t,n=8,r=1,i=445){this.glow(l4.fromArray(e),t,n,r,i)}glow(e,t,n,r,i=445){let a=this.lamps.count++;if(a>=this.aura.count)throw Error(`Segment light capacity exceeded`);r4.makeTranslation(e),this.lamps.setMatrixAt(a,r4),i4.setHex(t).multiplyScalar(r),this.aura.setXYZW(a,i4.r,i4.g,i4.b,n),this.reach.setX(a,i)}dispose(){this.masts?.dispose(),this.guard?.dispose();for(let e of[this.boxes,this.lamps])e.removeFromParent(),e.geometry.dispose(),e.dispose()}},p4=0xc2c9cf,m4=8359583,h4=3621716,g4=0xe7eef4,_4=0xffdfae,v4=9159935,y4=[-1,1],b4=Math.PI/180,x4=[{centre:12951.7,half:160,side:151,petrovsky:!1},{centre:18435.5,half:120,side:170,petrovsky:!0}];function S4(e){let t=E_(e)*.5,n=k(e,t),r=Math.sin(n.yaw),i=Math.cos(n.yaw);return{s:e,x:t,at:(e,t,a=0)=>[n.x+e*i+a*r,t,n.z+e*r-a*i],spin:-n.yaw,deck:n.y}}function C4(e,t,n,r){e.worldBox(...t,.31,.29,.31,K.Lamp,0xff2515,0,r.spin,0,r.x,r.s),e.worldFlare(t,0xff2a1b,n,2.32,805)}function w4(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function T4(e,t,n,r,i){let a=1/Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2]),o=(i,a,o,s,c)=>e.worldLink(w4(t,n,i),w4(t,n,a),o,o,s,c,.006,r);o(0,1,2*i,K.Wire,0xf9fcff),o(0,3.19*a,i*3.5,K.Steel,9806770),o(2.77*a,2.88*a,i*3.95,K.Steel,h4),o(3.08*a,3.23*a,i*3.9,K.Steel,g4),o(1-1.15*a,1,i*4.15,K.Steel,8490654)}function E4(e,t,n,r,i=0,a=0){let o=r-e.deck;return e.at(n*(22.36-o*Math.tan(b4)+i),r,t*o*Math.tan(12*b4)+a)}function e3(e,t,n){let r=[66.4,79.1,91.8,104.5],i=-n*12*b4,a=Math.atan(Math.tan(b4)*Math.cos(i)),o=1/(Math.cos(i)*Math.cos(a));for(let r of y4){let s=(e,i=0,a=0)=>E4(t,n,r,e,i,a),c=(n,o,s,c,l,u,d=!1)=>e.worldBox(...n,o,s,c,l,u,d?i:0,t.spin,d?r*a:0,t.x,t.s);c(s(-1),12,4.25,16,K.Concrete,7635341),c(s(.93),10.77,.87,15.18,K.Concrete,p4);for(let e=0;e<16;++e){let t=.84+e*7.72,n=t+7.72,r=(t+n)*.5,i=3.23+Math.max(0,1-r/60)*2.61,a=4.2+Math.max(0,1-r/112)*3.13,l=(e,i,a,l,u,d)=>c(s(r,e,i),a,(n-t)*o+.09,l,u,d,!0);l(0,0,i,a-.53,K.Concrete,p4),l(0,0,i-.57,a,K.Concrete,0xe5e8e8),l(i/2,0,.079,a*.57,K.Steel,m4),c(s(r,i/2+.03),.085,.087,a*.57,K.Steel,h4,!0);for(let e of y4)l(0,e*a*.5,i*.26,.12,K.Steel,m4),r>46&&l(-i*.27,e*(a/2+.05),.31,.094,K.LightGuide,0xe7d3b1);r>50&&l(-i*.5,0,.062,a*.41,K.LightGuide,9272934)}for(let t of[65.6,93.3,119.5])c(s(t,-1.78),.64,.18,1.24,K.Steel,m4),c(s(t+.12,-1.86),.42,.11,.93,K.Lamp,_4),e.worldFlare(s(t+.23,-1.93),_4,5.2,.8,586);c(s(124.31),3.57,.41,4.35,K.Steel,m4),c(s(124.59),3.36,.12,4.29,K.LightGuide,_4);for(let n of y4)C4(e,s(125,1.3,n*1.6),6.2,t),C4(e,s(70.2,1.36,n*2.75),3.4,t)}for(let i=0;i<r.length;++i){let a=r[i],o=E4(t,n,-1,a),s=E4(t,n,1,a),c=(n,r,i,c)=>e.worldLink([o[0],a+n,o[2]],[s[0],a+n,s[2]],i,r,K.Steel,c,.08,t.s);if(c(0,1.35,1.53,0xa2adb5),c(.7,.15,1.75,g4),c(-.7,.14,1.75,h4),i===0)continue;let l=r[i-1];for(let r of y4){let i=E4(t,n,r,a,-1.53);e.worldLink(E4(t,n,0,l),i,.52,.58,K.Steel,0x98a0a9,.18,t.s),e.worldLink(E4(t,n,0,l,0,.4),E4(t,n,r,a,-1.53,.4),.13,.52,K.Steel,m4,.08,t.s)}}}function t3(e,t,n){let{at:r,spin:i,s:a,x:o}=t,s=(t,n,r,s,c,l,u=0)=>e.worldBox(...t,n,r,s,c,l,u,i,0,o,a);s(r(0,-.77),84.4,3.75,12.6,K.Concrete,6977927),s(r(0,.99),83.3,.71,11.6,K.Concrete,p4),s(r(0,13),6.09,24.9,6.2,K.Concrete,p4),s(r(0,13),5.47,24.9,6.72,K.Concrete,g4),s(r(0,69.5),4,89.2,4.33,K.Concrete,p4),s(r(0,69.5),3.55,89.2,4.865,K.Concrete,g4);for(let n of y4){s(r(n*2,69.4),.081,89.1,1.33,K.Steel,8885671),s(r(0,69.5,n*2.45),.79,89.1,.092,K.Concrete,0xc7d1db),s(r(0,79,n*2.51),1.24,54,.048,K.LightGuide,5864610),s(r(0,79,n*2.55),.56,54,.049,K.LightGuide,7378111),s(r(0,109.9,n*2.49),.66,8.19,.053,K.LightGuide,9483479);for(let i of y4)s(r(n*2,71.2,i*1.76),.067,84.9,.1,K.LightGuide,7775961),s(r(n*1.53,70.7,i*2.44),.24,86.4,.12,K.LightGuide,8431570),C4(e,r(n*1.88,65.12,i*2.39),3.6,t);for(let e=55;e<=109;e+=3)s(r(n*2.04,e,.03),.12,.48,.44,K.Steel,5070453);s(r(n*2.13,30.4),.51,.22,2.24,K.Lamp,v4),e.worldFlare(r(n*2.21,30.6),v4,4.8,.83),s(r(n*38.6,3.27),5.44,5.52,8.53,K.Concrete,p4),s(r(n*38.6,6.11),4.22,.58,7.56,K.Steel,m4);for(let t=-1;t<=1;++t)T4(e,r(n*38.6,6.32,t*2.23),r(n*1.95,81.7,t*1.31),a,.135)}for(let e=0;e<12;++e){let t=n*(e+.5)*.117;s(r(0,114.38+e*.855,-t),3.89,.904,4.83-Math.abs(t)*2,K.Concrete,g4)}s(r(0,118.75,n*1.1),.88,9.83,.14,K.Steel,5464952,n*.268),s(r(0,118.75,n*1.18),.48,9.33,.084,K.LightGuide,7447004,n*.268),s(r(0,118.75,-n*2.44),.74,9.26,.084,K.LightGuide,9159935),e.worldFlare(r(0,114,-n*2.55),v4,6.14,.52,630),s(r(0,124.46,-n*1.39),4.21,.22,2.39,K.Steel,m4),s(r(0,124.66,-n*1.39),4.13,.13,2.25,K.LightGuide,v4);for(let i of y4)C4(e,r(i*1.82,125,-n*1.39),6.3,t)}function n3(e,t,n,r,i,a){if(T4(e,function(e,t,n){let r=k(e,t);return[r.x,r.y+n,r.z]}(t,n,1.15),r,t,i===0?.114:.127),e.box([n,.38,t],1.08,1.39,1.65,K.Concrete,p4),e.box([n,1.03,t],1.16,.21,1.74,K.Steel,m4),i===0)return;let o=[n-i*.36,1.21,t+.56];e.box(o,.32,.139,.24,K.Lamp,a),e.flare(o,a,2.66,.64)}function r3(e,t,n,r,i,a){let o=e=>e>=i&&e<a;o(t.s)&&(r.petrovsky?t3(e,t,n):e3(e,t,n));for(let i of y4)if(r.petrovsky)for(let r=0;r<9;++r){let a=12+r*(n===i?12:11.5),s=t.s+i*a;if(o(s)){n3(e,s,t.x,t.at(0,54+3.14*r,i*2.46),0,v4);for(let n of y4){let a=t.at(n*1.74,100.5-r*2.62,i*2.18);n3(e,s,t.x+n*23.82,a,n,v4)}}}else{let r=n===i?9:8;for(let a=0;a<r;++a){let s=t.s+i*((n===i?9:17)+18*a);if(o(s))for(let o of y4){let c=E4(t,n,o,64.15+51.26*a/(r-1),0,i*2.06);n3(e,s,t.x+o*20.86,c,o,_4)}}}}function i3(e,t,n,r){let i=-D(t)-2;e.box([n,-3.49,t],2*r+1.52,1.94,4.12,K.Concrete,p4);for(let a of y4){let o=n+a*r*.57;e.box([o,-2.35,t],3.73,.62,2.84,K.Steel,h4),e.link([o,-3.9,t],[o,i,t],3.82,4.16,K.Concrete,p4);for(let n of y4)e.link([o,-10.65,t],[o+n*4.3,-4.15,t],3.53,2.44,K.Concrete,0xa2adb9);e.box([o,.25-D(t),t],9.84,1.26,8.53,K.Concrete,7700367)}}function a3(e,t,n,r){let i=E_(t)*.5,a=r.petrovsky?25:21.49,o=r.petrovsky?20.29:19,s=r.petrovsky?4820202:0xb5b0a7,c=(r,a,o,s,c,l)=>e.link([i+r,a,t],[i+r,a,n],o,s,c,l,.079);c(0,-.67,a*2,1.18,K.Concrete,8885667),c(0,-.042,r.petrovsky?5.34:2.49,.24,K.Steel,h4);for(let r of y4){c(r*(a-.24),-.13,.52,.69,K.Steel,m4),c(r*(a+.02),-.21,.08,.159,K.LightGuide,s),c(r*(a-3.4),-1.65,1.93,1.34,K.Steel,6649484),c(r*5.53,-1.65,1.38,1.26,K.Steel,h4),c(r*o,1.23,.102,.076,K.Steel,m4),c(r*(o-.053),1.208,.047,.057,K.LightGuide,s);for(let a=t;a<n-.1;a+=4)e.box([i+r*o,.58,a],.084,1.29,.094,K.Steel,m4)}e.box([i,-1.48,t],a*2-1.4,.74,.33,K.Steel,m4)}function o3(e,t,n,r){let i=t.centre-t.half,a=t.centre+t.half,o=i-t.side,s=a+t.side;if(!(r<=o||n>=s)){for(let o of y4){let s=o===1?i:a;r3(e,S4(s),o,t,n,r);let c=s-t.side*o;if(c>=n&&c<r&&i3(e,c,E_(c)/2,18.4),t.petrovsky){let t=s-110*o;t>=n&&t<r&&i3(e,t,E_(t)/2,19.9)}}for(let i=o;i<s;i+=12)i>=n&&i<r&&a3(e,i,Math.min(s,i+12),t)}}var s3=[144,120,156,168,144,144,144],c3=9962.5,l3=c3+s3.reduce((e,t)=>e+t),u3=7872,d3=11196;function f3(e,t){let n=E_(t),r=T_(t),i=-D(t);e.box([n,r-3.13,t],23.62,2.44,5.12,K.Concrete,p4);for(let a of y4){let o=n+a*5.43;e.box([n+a*10.2,r-1.77,t],2.68,.68,3.53,K.Steel,h4),e.link([o,r-4.23,t],[o,i-1.6,t],3.62,4.33,K.Concrete,p4),e.link([o,r-9.28,t],[n+a*9.19,r-3.76,t],3.65,2.32,K.Concrete,0x9ea9b7),t>c3&&t<l3&&(e.box([o,r-8.6,t],4.37,.33,5.1,K.Steel,m4),e.box([o,i,t],10.42,2.23,11.84,K.Concrete,7635341))}}function p3(e,t,n,r){let i=t>=c3&&t<l3,a=i?9215144:8227736,o=-.94,s=-11.18;for(let c of y4){let l=c*10.2,u=(r,i,a,o,s)=>e.link([l,r,t],[l,r,n],i,a,o,s,.062);for(let e of[o,s])u(e,.82,1.17,K.Steel,a),u(e+.585,1.06,.117,K.Steel,m4),u(e-.585,1.06,.117,K.Steel,h4);let d=(r,i,o)=>{e.link([l+c*o,r,t],[l+c*o,i,n],.36,.55,K.Steel,a),e.link([l+c*(o+.19),r,t],[l+c*(o+.19),i,n],.053,.31,K.Steel,m4)};d(o,s,-.19),d(s,o,.19),e.box([l,o,t],1.01,1.55,1.42,K.Steel,8819619),e.box([l,s,t],1.04,1.47,1.55,K.Steel,8557475),r&&e.box([l,-6.06,t],.84,10.24,.85,K.Steel,m4),i&&(c<0||Math.max(_e(t),_e(n))<9.55)&&(u(-.28,.53,.12,K.LightGuide,6128813),e.box([l,.31,t],.14,1.15,.12,K.Steel,m4),u(.84,.114,.087,K.Steel,m4))}e.box([0,o,t],20.25,1.16,.55,K.Steel,m4),e.box([0,s,t],20.25,1.11,.52,K.Steel,h4)}function m3(e,t,n,r,i){if(t>=i||n<=r)return;t>=r&&f3(e,t);let a=Math.round((n-t)/12);for(let o=0;o<a;++o){let s=t+(n-t)*o/a;s>=r&&s<i&&p3(e,s,t+(n-t)*(o+1)/a,o%2==0)}}function h3(e,t,n){if(n<=7800||t>=11600)return;for(let r=Math.max(7800,Math.ceil(t/6)*6);r<Math.min(11600,n);r+=6){let t=Math.min(11600,r+6),n=_e(r),i=_e(t);if(e.link([(n-9.8)*.5,-.43,r],[(i-9.8)*.5,-.43,t],10.59+(n+i)*.5,.76,K.Concrete,9674663,.54),r>=u3&&r<d3)continue;for(let n of[-5.5,5.5])e.link([n,-1.32,r],[n,-1.32,t],2.07,1.39,K.Steel,m4,.17);if(r%72!=0)continue;f3(e,r);let a=Math.max(5.68,E_(r)+10.77);e.box([1.37,-2.61,r],22.54,1.32,3.04,K.Concrete,p4),e.link([a,-3,r],[a,-D(r)-2,r],3.03,3.14,K.Concrete,p4),e.link([a,-4.13,r],[-3.61,-2.71,r],2.51,1.36,K.Concrete,0xa2adb9)}let r=(r,i,a)=>{for(let o=0;o<a;++o)m3(e,r+(i-r)*o/a,r+(i-r)*(o+1)/a,t,n)};r(u3,c3,18);let i=c3;for(let r of s3)m3(e,i,i+r,t,n),i+=r;r(l3,d3,2),d3>=t&&d3<n&&f3(e,d3)}function g3(e,t,n){for(let r of x4)o3(e,r,t,n);h3(e,t,n)}var _3=512,v3=typeof Image<`u`?new Image:void 0;v3&&(v3.src=new URL(new URL(`trees-D3I6pIL1.webp`,import.meta.url).href,``+import.meta.url).href);function y3(e,t,n){let r=e=>Math.floor(n()*e),i=(e,t=0,n=0)=>`rgb(`+e+`,`+t+`,`+n+`)`,a=(t,n,r,a,o,s=0,c=0)=>{e.fillStyle=i(o,s,c),e.fillRect(t,n,r,a)};function o(e,t,n,r,i){a(e+1,t+2,n,r,34),a(e,t,n,r,i),a(e,t,n,1,218),a(e+n-2,t,2,r,55),a(e,t+r-2,n,2,47)}function s(o,s,c,l,u,d=!1){e.save(),e.beginPath(),e.rect(o,s,c,l),e.clip();let f=t===2||d,p=144+r(93),m=e.createLinearGradient(0,s,0,s+l);m.addColorStop(0,i(1,p*.51,190)),m.addColorStop(.26,i(4,p,232)),m.addColorStop(1,i(5,p*.47,135)),e.fillStyle=m,e.fillRect(o,s,c,l);let h=r(3);if(f){for(let e=0;e<3;e++)a(o+r(12),s+9+4*e,c*.35+r(18),1.6,4,236+r(19),165);if(a(o+c*(.15+.6*n()),s+9,4+r(7),l-9,3,44,198),d)for(let e=0;e<8;e++)a(o+r(c),s+l-26-r(12),2+r(5),25,2,r(152),176)}else{let e=h===1?r(l*.56):0;if(e>3){a(o,s,c,e,9,65,161);for(let t=0;t<e;t+=3)a(o,s+t,c,1,6,97,181)}else{let e=r(c*.4);for(let t of[o,o+c-e]){a(t,s,e,l,11,67+r(37),182);for(let n=1;n<e;n+=4)a(t+n,s,1.8,l,10,42,157)}}}let g=3+r(4);for(let e=0;e<g;e++){let e=o+r(c),t=4+r(l*.31);a(e,s+l-t,4+r(c*.25),t,3,r(93),154),n()>.74&&a(e+1,s+l-t-5,6,4,2,92,236)}f||a(o,s+l*.28,c,2,68);for(let e=1;e<u;e++)a(o+e*c/u-1.6,s,3.2,l,f?28:106);e.restore()}for(let i=0;i<4;i++)for(let c=0;c<4;c++){if(e.save(),e.translate(c*128,i*128),a(0,0,128,128,145+r(26)),t===0){for(let e=0;e<128;e+=4)for(let t=-(e%8);t<128;t+=10)a(t,e,9.3,3.5,102+r(62));for(let e=0;e<20;e++)a(19+r(90),98,1+r(5),5+r(22),88+r(44));if(o(21,19,86,82,66),o(27,22,75,77,153),s(31,25,67,70,n()>.52?2:3),o(19,15,91,6,157),o(18,96,92,7,179),n()>.68){o(78,106,28,17,180);for(let e=0;e<4;e++)a(81,108+e*3,21,1.5,58)}}else if(t===1){a(2,1,125,124,91),o(3,3,122,116,124),s(8,7,112,85,4),a(5,7,117,6,11,12,17);let e=82+r(10);if(n()>.39)for(let t=0;t<4;t++)o(5+29.5*t,e,28.5,117-e,122+r(41));else{s(6,e,115,117-e,6);for(let t=1;t<11;t++)a(4+t*10,e,1.7,117-e,36)}o(0,e-2,128,5,148),o(0,117,128,11,155)}else if(t===2||t===5){let e=t===5;a(0,0,128,128,48),s(3,3,122,125,2,e);let n=e?10:17+r(4);a(1,0,126,n,14,4,97),a(0,n,128,3,41),a(0,n,128,1,100),a(1,0,1.7,128,82),e&&o(0,115,128,13,72)}else if(t===3){for(let e=0;e<128;e+=16)a(0,e,128,2,101),a(0,e+2,128,1,211),a(e%32?13:93,e,1,16,104);o(25,17,78,91,159),o(29,20,70,83,194),o(32,23,64,78,72),s(36,26,56,71,2),o(20,14,88,7,173),o(26,10,76,5,220),o(56,9,16,14,174),o(18,101,92,7,220),o(26,108,11,10,162),o(91,108,11,10,162),o(0,119,128,9,187),c%2==0&&(a(0,0,8,119,181),a(6,0,2,119,53),o(0,0,11,11,189))}else if(t===4){for(let e=0;e<16;e++)a(e*8,0,3,128,67),a(e*8+3,0,1.5,128,154);o(2,17,124,56,82),s(6,19,116,51,5),a(6,42,116,3,44);for(let e=0;e<6;e++)a(3+r(113),76,1+r(3),13+r(35),79);a(0,123,128,5,48)}else if(t===6){a(0,0,128,128,78),o(3,2,122,120,115);for(let e=0;e<16;e++)o(9,8+e*7,110,6,74+r(30));a(61,2,6,119,140)}else{for(let e=0;e<4;e++)a(e*32,0,32,128,119+r(46)),a(e*32,0,3,128,46),a(e*32+3,0,1,128,198);a(0,125,128,3,88)}e.restore()}}var b3=Array.from({length:256},(e,t)=>`rgb(`+Math.round(t*.72)+`,`+t+`,`+Math.round(t*.49)+`)`);function x3(e,t,n){let r=t>=6,i=[.81,.78,.85,.67,.91,.79,.78,.88][t],a=[];e.lineCap=`round`;function o(t,r,s,c,l,u){let d=Math.sin(c)*s*i,f=-Math.cos(c)*s,p=(n()-.5)*s*.19,m=t+d,h=r+f;if(e.strokeStyle=l>2?`#694b36`:`#564736`,e.lineWidth=u,e.beginPath(),e.moveTo(t,r),e.quadraticCurveTo(t+d*.5+p,r+f*.5,m,h),e.stroke(),l>0){let e=l<2?3:2;for(let t=0;t<e;t++){let r=c*.62+(t-.5*(e-1))*(.52+n()*.71)+n()*.36-.18;o(m,h,s*(.55+n()*.27),r,l-1,u*.64)}}else a.push([m,h,21+n()*24,57+n()*58])}if(r){e.fillStyle=`#755542`,e.fillRect(251,45,10,467);for(let e=0;e<62;e++){let t=49+e*5.8,r=256+Math.sin(t*.045)*5,i=(e%2?-1:1)*(.39*t+9)*(.69+n()*.63);for(let e=0;e<5;e++)a.push([r+e*i*.24,t+Math.abs(i)*e*.08,11+n()*18,38+n()*41])}}else{e.fillStyle=`#6b513c`,e.fillRect(247,383,18,129);for(let e=0;e<4;e++)o(256,439-n()*46,86+n()*21,(e-1.5)*.51+n()*.2,5,10)}for(let[t,r,i,o]of a)e.fillStyle=`rgb(`+o*.52+`,`+o*.74+`,`+o*.49+`)`,e.beginPath(),e.ellipse(t,r,i*.67,i*.53,n()*2,0,Math.PI*2),e.fill();for(let[t,r,i,o]of a)for(let a=0;a<28;a++){let a=n()*6.283,s=(.26+n()*.91)*i,c=Math.sin(a)*s,l=Math.cos(a)*s*.82,u=o*(.67+n()*.78-l*.009);e.fillStyle=b3[Math.min(255,Math.round(u))];let d=t+c,f=r+l;e.fillRect(d,f,3+6*n(),2+5*n()),e.fillRect(d+3,f-2,3+4*n(),1+5*n()),e.fillRect(d-4,f+5,4,3)}}function S3(){let e=document.createElement(`canvas`);e.width=e.height=4*_3;let t=e.getContext(`2d`),n=he(0xd0c7ca);for(let e=0;e<16;e++)t.save(),t.translate(e%4*_3,Math.floor(e/4)*_3),t.beginPath(),t.rect(0,0,_3,_3),t.clip(),e<8?y3(t,e,n):v3?.naturalWidth||(t.translate(_3*.032,_3*.042),t.scale(.936,.958),x3(t,e-8,n)),t.restore();let r=new ir(e);if(r.name=`Набережная · рельеф, остекление и кроны`,r.anisotropy=2,v3){let e=()=>{t.clearRect(0,2*_3,4*_3,2*_3),t.drawImage(v3,0,2*_3,4*_3,2*_3),r.needsUpdate=!0,re(r)};v3.naturalWidth?e():v3.complete||(v3.addEventListener(`load`,e,{once:!0}),r.addEventListener(`dispose`,()=>v3.removeEventListener(`load`,e)))}return r}function C3(e){if(typeof document>`u`)return;let t=e.boxes.material;t.uniforms.uCity||(t.uniforms.uCity={value:S3()},t.uniforms.uStreet={value:Sg()})}var w3=6648442,T3=4213844,E3=[7622980,8413272,4086625,5595207,7176057,0x9a6f4a];function e6(e){let[t,n,r]=e;return t<5200&&ai.tanks.some(([e,t])=>Math.abs(e-n)<1.8&&Math.abs(t-r)<1.8)}function t6(e){for(let[t,n,r]of ai.tanks){let i=new J(e,t,n),a=r>20?17.2:13.6,o=2*r*Math.tan(Math.PI/20)+.042;for(let i=0;i<20;i++){let s=2*Math.PI*i/20,c=Math.cos(s),l=Math.sin(s);e.worldBox(t+c*r*.5,q+a*.5,n+l*r*.5,o,a,r+.02,K.Stadium,0xabadab,0,Math.PI*.5-s,0,900999+i*1e3),e.worldBox(t+c*r,q+a+.18,n+l*r,o,.53,.44,K.Window,6648444,0,Math.PI*.5-s,0,G.Trim)}i.box(0,a+.5,0,2.1,1.3,1.84,5727346),i.box(r+.3,a*.5,0,.78,a,1.36,6781065,G.Louvre),i.box(r,a+.35,0,3.8,.29,2.9,4543326),i.light(r,a+1.5,0,ny,5.1,1700,.7,.54)}}function n6(e,t){let[n,r,i,a]=t;return new J(e,r,i,a,0,q,n)}function r6(e,t){let n=n6(e,t),r=t[4],i=r*.092,a=(e,t)=>{let a=2*Math.PI*e/4+Math.PI*.25,o=i*(1-.727*t/4);return n.at(Math.cos(a)*o,t*.219*r,Math.sin(a)*o)};for(let t=0;t<4;t++){e.worldLink(a(t,0),a(t,4),.27,.26,K.Port,w3);for(let n=0;n<4;n++){let r=(t+n)%2;e.worldLink(a(t,n+r),a(t+1,n+1-r),.18,.16,K.Port,w3)}}for(let t=0;t<3;t++){let i=r*(.68+.107*t),a=r*(.158-t*.022);n.box(0,i,0,a*2,.46,.54,w3);for(let t of[-1,1])e.worldLink(n.at(0,i+2.17),n.at(a*t,i),.16,.19,K.Port,w3),n.box(a*t,i-.73,0,.26,1.51,.26,T3)}n.box(0,r*.912,0,.62,r*.176,.62,w3)}function i6(e,t,n){let r=n6(e,t),i=n6(e,n),a=Math.min(9.2,Math.hypot(r.x-i.x,r.z-i.z)*.028);for(let o=0;o<3;o++){let s=(o%2==0?1:-1)*(.158-o*.022),c=.68+.107*o,l=r.at(s*t[4],c*t[4]-1.51),u=i.at(s*n[4],c*n[4]-1.51),d=l;for(let t=1;t<=6;t++){let n=t/6,r=[l[0]+n*(u[0]-l[0]),l[1]+n*(u[1]-l[1])-4*a*n*(1-n),l[2]+n*(u[2]-l[2])];e.worldLink(d,r,.094,.094,K.Port,T3),d=r}}}function a6(e,t){let n=n6(e,t),r=t[4],i=14.6*r;n.box(0,.15,0,i+6,.31,3.54,6118229);for(let e of[-1,1])n.box(0,.31,e*.76,i+6,.24,.14,w3);for(let e=0;e<r;e++){let r=(e+.5)*14.6-i*.5,a=E3[(e+t[0])%E3.length];if(n.box(r,.97,0,13.89,1.31,2.52,2238770),n.box(r,2.78,0,13.08,2.61,2.91,a,G.Seam,e),n.box(r,4.14,0,13.28,.19,3.13,w3),e%4==0){let t=e%8==0;n.box(r,5.25,4.21,.23,10.5,.23,T3),n.box(r,10.47,4.21,.82,.59,.79,t?ty:ny,G.Light)}}}function o6(e,t,n,r){for(let r of ai.pylons)r[0]>=t&&r[0]<n&&r6(e,r);for(let[r,i,a]of ai.spans)r>=t&&r<n&&i6(e,ai.pylons[i],ai.pylons[a]);for(let r of ai.freight)r[0]>=t&&r[0]<n&&a6(e,r);let i=0,a=hg.length;for(;i<a;){let e=i+a>>1;hg[e].s<t?i=e+1:a=e}for(let t=i;t<hg.length&&hg[t].s<n;t++){let{s:n,x:i,z:a,arm:o,height:s,angle:c,tint:l,east:u,south:d,glare:f}=hg[t],p=new J(e,i,a,c,0,q,n);p.box(0,s*.5,0,.18,s,.18,w3),o&&p.box(o*.5,s-.05,0,o,.16,.17,w3),e.worldBox(u,q+s,d,1.08,.46,.61,K.Window,l,0,c,0,G.Light+102400,n),r>0&&f&&(e.worldFlare([u,q+s,d],l,4.18,.72,387),r--)}}var s6=0xc4c9d0,c6=3165287,l6=5929106,u6=6714240,d6=9014933,f6=4412265,p6=0x9ca5af;function m6(e,t,n){let r=n-4,i=4+r*.5;for(let[a,[o,s,c,l]]of t.entries()){let t=c/5,u=new J(e,o,s,l,8e3+a*100);u.box(0,1.66,-.48,c,3.32,1.1,f6,G.Shop),u.box(0,3.68,-.58,c,.73,1.34,c6),u.box(0,.27,-.54,c,.54,1.12,u6),u.box(0,n+.28,2.1,c,.67,5.75,u6);for(let o=0;o<5;o++){let s=o+a*5,l=(o+.5)*t-c*.5,d=o*16,f=s%3==0?0xafc5d5:0xf0ca94,p=s<2||s>7,m=p?c6:l6,h=s===2||s===7?l6:s6;u.box(l,i,-.49,t-.05,r,1.21,h,G.Panel,d+1),u.box(l,i,-1.28,5.68,r,1.03,m,G.Seam,d+2),u.box(l,i,-1.83,3.66,r,.28,f6,G.Office,d+3),u.box(l,i,-2,.17,r,.23,p6),u.box(l,n+.51,-.84,5.91,1.06,2.87,u6),u.box(l,n+1.55,3.86,7,3.12,6.45,d6,G.Louvre,d+4),u.box(l,n+3.16,3.86,7.36,.27,6.71,u6),u.box(l,1.81,-1.17,5.4,3.62,.76,f6,G.Shop,d+5),u.box(l,3.42,-1.85,6.77,.52,3.8,u6),u.box(l,3.12,-3.39,4.87,.11,.31,f,G.Light),e.worldFlare(u.at(l,3.12,-3.39),f,3.4,.51,635),p||u.box(l+7.61,n+.78,4.25,2.41,1.53,3.41,f6,G.Louvre,d+6);let g=p?s6:m;for(let e of[-1,1]){let a=l+e*9.39,o=e===1?8:9,c=p?5.39:6.16,f=s===1||s===5||s===8?1.5:0;u.box(a,i-f,-1.66,c,r-2*f,1.94,f6,G.Loggia,d+o),u.box(a,n-2*f+.14,-1.72,c+.56,.34,2.33,u6);for(let e of[-1,1])u.box(a+e*c*.5,i-f,-1.83,.24,r-2*f,2.03,g);for(let e of p?[5,9,13]:[3,8,15])u.box(a,4+3*e,-1.94,c+.42,.36,1.87,g);u.box(l+e*(t*.5-.3),i,-1.16,.54,r,1.12,g),u.box(l+e*2.52,1.65,-3.2,.27,3.31,.31,u6),u.box(l+e*2.69,i,-1.89,.32,r,.53,s6)}}}}var h6=new Set(ai.garages),g6=ti,_6=[9661266,0xa7aeb3,8735028,0xbca889,0xa1795a,0xb6b9b9,7502979],v6=[5727609,4085616,6714761,4473690],y6=[0xd4b689,0xac9285,0xe2cdaa,0xbaa99b,8698292,0xdfa98e,0xd4b279],b6=[4610404,4745062,6441793,6975096],x6=0x9ca5b0,S6=3753296;function C6(e,t){return t[Math.floor(e()*t.length)]}var w6=class extends J{edge;front;rng;h;w;d;skin;tint;distance;spin;plan;garage;magellan;constructor(e,t,n=!1){let[r,i,a,o,s,c,l,u]=t,d=he(Math.round(611*i+727*a)),f=k(r),p=f.x-i,m=f.z-a,h=c+(p*Math.sin(c)+m*Math.cos(c)<0?Math.PI:0);super(e,i,a,h,Math.floor(d()*5716),q,n?Math.max(.01,r):0),this.spin=c;let g=Math.round(10*i)+`,`+Math.round(10*a);this.plan=g6[g],this.garage=h6.has(g),this.magellan=g===mt,this.w=o,this.d=s,this.rng=d,this.distance=Math.hypot(p,m)-.5*Math.hypot(o,s),this.edge=(p*Math.cos(h)-m*Math.sin(h)>0?1:-1)*o*.5,this.front=-s*.5;let _=u===3||u===0&&r>3780&&r<13500,v=r>3e4||o*s<227;this.h=l>0?l:this.garage?3.12+d()*.83:v?4+3*d():_?6+7.5*d():u===1?10+10*d():6+5*d();let y=r>5100&&r<8200&&this.h>=11&&this.h<22&&u!==3&&d()>.57;this.skin=y?G.Stone:_?G.Warehouse:u===2?G.Office:u===1&&l>20&&d()>.54?G.Panel:G.Brick,this.tint=C6(d,y?y6:_?[8747625,0xb6b8bf,9856326,0x9ea0aa]:u===2?v6:_6)}building(){if(!this.plan)this.garage?this.box(0,this.h*.5,0,this.w,this.h,this.d,this.tint,G.Seam,1e4):this.box(0,this.h*.5,0,this.w,this.h,this.d,this.tint,this.skin);else{this.magellan&&m6(this.g,this.plan[1],this.h);for(let[e,t,n,r,i]of this.plan[0])this.g.worldBox(e,q+this.h*.5,t,n,this.h,r,K.Window,this.tint,0,this.spin,0,16*this.id+this.skin,-i)}}};function T6(e){let{h:t,w:n,d:r,rng:i}=e,a=(i()-.5)*n*.41,o=(i()-.5)*r*.36,s=t+1.6+i()*2.9;e.box(a,(s+t)*.5,o,n*.45,s-t,r*.38,0x9a9ca0,G.Louvre),e.box(a,s+.12,o,n*.45+.37,.24,r*.38+.37,S6);let c=1+Math.floor(i()*3);for(let a=0;a<c;a++){let o=1.1+i()*1.7;e.box(n*(a*.15-.18),t+o*.5,r*.34,1.58,o,1.61,x6,G.Seam,a)}if(t>40&&i()>.28){let t=2.7+6.6*i();e.box(a,s+t*.5,o,.19,t,.19,x6),e.box(a,s+t*.64,o,1.72,.13,.14,x6),e.light(a,s+t,o,0xff351f,5.25)}}function E6(e){let{w:t,h:n,d:r,rng:i,edge:a,front:o}=e,s=e.tint,c=C6(i,b6);e.box(0,n+1.42,0,t+.3,3.54,r+.3,c,G.Mansard),e.box(0,n-.23,0,t+.76,.48,r+.76,0xb4a999),e.box(0,n-1,0,t+.36,.24,r+.36,0xe4c49b),e.box(0,n*.37,0,t+.32,.37,r+.32,s);let l=Math.sign(a),u=a+l*.52;if(e.box(u,n*.52,0,2.1,n*.95,r*.29,0xcbb293,G.Stone,19),e.box(u,n+1.28,0,2.45,3.22,r*.31,c,G.Mansard),e.id%3==0){e.box(0,n-.58,0,t+.57,.17,r+.56,0xefbc70,G.Light),e.box(u+l*1.04,n*.37,0,.79,.53,r*.33,0xe8c8a9);for(let t=0;t<4;t++){let i=(t-1.5)*r*.086;e.box(u+l*1.08,n*.64,i,.46,n*.54,.64,0xdabd97),e.box(u+l*1.08,n*.9,i,.61,.41,.83,0xceb79e)}}for(let r=0;r<4;r++){let i=(r-1.5)*t*.202;e.box(i,n+1.08,o+1.13,1.64,1.92,1.74,0xa8a3a0,G.Brick,r),e.box(i,n+2.32,o+1.13,1.89,.86,1.86,c,G.Mansard)}for(let i of[-.32*r,.32*r])e.box(t*.228,n+3.16,i,.85,3.31,1.39,9527892,G.Seam),e.light(a+l*.18,n*.51,i,ny,3.34);i()>.55&&(e.box(a*.68,n+1.5,o*.81,4.7,5.8,4.7,s,G.Stone,37),e.box(a*.68,n+6.07,o*.81,5.07,4.06,5.07,c,G.Turret),e.box(a*.68,n+8.8,o*.81,.093,2.08,.093,0xd3a157))}function eb(e,t,n,r){let i=Math.max(1,Math.min(10,Math.round(t/18))),a=t/i,o=e.id%4==0,s=C6(r,[9733751,6912392,5333876,8420729,0xc0ad96]);e.box(0,n-.32,-.17,t,.76,.62,S6),n>31&&r()>.72&&e.box(0,n-1.42,-.31,t,.16,.49,o?7638687:0xab8b77,G.Light);for(let r=0;r<i;r++){let i=(r+.5)*a-t*.5,o=(e.id+r)%5,c=o===3,l=n-(o===2?3.16:0),u=c?3.16:Math.min(6.38,a*.36),d=c?5465465:s,f=o%2?.17:-.17;if(e.box(i+a*f,l*.5,-.51,u,l,1.72,d,c?G.Office:G.Loggia,11+r),e.box(i+a*f,l+.24,-.54,u+.47,.56,1.88,S6),r>0&&e.box(i-a*.5,l*.47,-.28,1.26,l*.94,.95,6911875,G.Seam,r),n>=24&&r%3==0){let t=i-a*f;e.box(t,n+1.49,4.7,Math.min(7.5,a*.67),3.12,6.4,S6,G.Louvre),e.box(t,n+3.1,4.7,Math.min(7.91,a*.68),.31,6.82,x6)}}n>=18&&e.id%3==1&&(e.box(0,2.4,-1.49,t,4.8,2.11,S6,G.Shop,137),e.box(0,4.95,-1.58,t+.17,.52,3.01,6647418))}function tb(e,t){let{w:n,h:r,d:i,rng:a,edge:o,front:s}=e;if(n>54){let[t,,c]=e.at(0,0,s);eb(new J(e.g,t,c,e.angle,e.id,q,e.station),n,r,a),e.box(o,r*.5,0,2.72,r,Math.min(6.58,i*.42),7175569,G.Loggia,49);return}let c=t?5137274:9015706,l=t?.715:1;e.box(0,r,0,n+.53,.59,i+.51,S6);for(let a of[-1,1]){let u=a*i*.279;e.box(o,r*l*.5,u,3.12,r*l,i*.212,c,G.Balcony,a+9),e.box(o,r*l,u,3.45,.42,i*.23,x6),t&&(e.box(a*n*.29,r*.505,s,3.87,r*.97,2.61,c,G.Balcony,a+14),e.box(a*n*.29,r,s,4.11,.45,2.88,S6))}if(e.box(0,r*.52,s,3.67,r*1.04,1.39,0xa09a93,G.Brick,23),r>36&&a()>.35&&e.box(0,r-1.51,0,n+.34,.23,i+.36,a()>.5?0xaca288:7702167,G.Light),e.id%3==0){let t=Math.sign(o);e.box(o,4.76,0,5.31,9.52,i*.87,4410719,G.Shop,12),e.box(o,9.67,0,6.12,.47,i*.91,S6),e.box(o+t*3.01,9.46,0,.19,.28,i*.91,0xf5c383,G.Light)}T6(e)}function nb(e){let{w:t,h:n,d:r,rng:i,edge:a,front:o}=e,s=C6(i,[ty,0xffe6c6,0xc9d3e2,8628416]),c=n*(.25+.34*i());if(e.box(0,c*.5,0,t+.54,c,r+.53,3491928,G.Office,1),e.box(0,n-.84,0,t+.44,1.76,r+.47,6649483,G.Louvre),e.box(0,c+.14,0,t+.27,.5,r+.27,S6),e.box(0,c-.18,0,t+.66,.19,r+.63,s,G.Light),e.distance<160){let i=Math.min(11.6,t*.6);e.box(0,1.8,o-.91,i,3.55,1.86,4809594,G.Shop,47),e.box(0,3.69,o-1.11,i+.56,.35,3.16,S6),e.box(0,3.52,o-2.67,i+.18,.13,.21,s,G.Light);for(let t of[-1,1])e.box(i*.452*t,1.83,o-2.34,.29,3.69,.29,x6),e.box(a*.95*t,n*.49,o-.19,.43,n*.98,.62,x6),e.box(a,n*.513,r*.413*t,.97,n*1.03,.47,x6)}i()>.47&&e.box(0,n+.1,0,t+.76,.28,r+.79,s,G.Light);let l=a;for(let t of[-1,0,1])e.box(l,n*.49,r*t*.29,.61,n,.45,8622497);let u=o;e.box(l,n*.5,u,1.4,n,1.4,S6),e.box(l,n*.5,u-.69,.58,n,.16,8230061,G.Light),e.box(l+.71*Math.sign(a),n*.5,u,.16,n,.61,8230061,G.Light),e.light(l,c,o-.24,s,3.48),T6(e)}function rb(e){let{w:t,d:n,h:r,front:i}=e;e.box(0,r+.047,0,t+.57,.36,n+.62,6911354,G.Trim),e.box(0,.32,0,t+.12,.62,n+.14,S6),e.id%3==0&&(e.box(0,r-.19,i-.32,.91,.29,.45,ny,G.Light),e.box(.68,r*.55,i-.17,.13,r*.91,.15,S6))}function ib(e){let{w:t,h:n,d:r,rng:i,front:a}=e;e.box(0,n+.64,0,t+.56,1.86,r+.42,S6,G.Mansard);let o=Math.min(5,Math.round(t/14));for(let s=0;s<o;s++){let c=((s+.5)/o-.5)*t;e.box(c,n+1.75,0,2.93,2.03,r*.69,8488578,G.Louvre),e.box(c,n*.32,a-.05,Math.min(t/o*.78,6),n*.64,.21,S6,G.Louvre,s),i()>.63&&e.light(c,n*.71,a-.41,s%2?ty:ny,4.1)}}var ab=3e4;function ob(e,t,n){for(let r of[ht,ni])for(let i of r)i[0]<t||i[0]>=n||e6(i)||new w6(e,i).building()}function sb(e,t,n){let r=e.boxes.count,i=e.lamps.count,a=0,o=ht.length;for(;a<o;){let e=a+o>>1;ht[e][0]<t?a=e+1:o=e}for(let t=a;t<ht.length&&ht[t][0]<n;t++){if(e6(ht[t]))continue;let n=new w6(e,ht[t],!0);if(ht[t][0]>=ab&&n.building(),n.plan){if(n.magellan)continue;for(let[t,i,a,o]of n.plan[1]){if(e.boxes.count-r>680)break;eb(new J(e,t,i,o,n.id,q,n.station),a,n.h,n.rng)}}else if(!(n.distance>390)){if(n.garage)rb(n);else if(n.distance>216||n.d<10||n.h<8||n.w<12||e.boxes.count-r>680||e.lamps.count-i>29){let e=n.h<10||n.skin===G.Stone;n.box(0,n.h+(e?.85:.22),0,n.w+.31,e?2.3:.52,n.d+.31,b6[n.id%b6.length],e?G.Mansard:G.Trim),!e&&n.h>19&&n.box(n.w*.12,n.h+1.7,0,n.w*.38,3.54,n.d*.41,S6,G.Louvre)}else n.skin===G.Warehouse?ib(n):n.skin===G.Stone?E6(n):n.skin===G.Office?nb(n):tb(n,n.skin===G.Panel)}}}var cb=[.485,.568,.719,.338,.654,.489,.521,.599];function lb(e,t){let n=0,r=e.length;for(;n<r;){let i=n+r>>1;e[i][0]<t?n=i+1:r=i}return n}function ub(e,t){let n=[],r=e.lamps.instanceMatrix.array,i=e.lamps.geometry.getAttribute(`lamp`);for(let t=0;t<e.lamps.count;t++){let e=t*16,a=i.getW(t),o=i.getX(t),s=i.getY(t),c=i.getZ(t);a<4||s<.024||n.push({x:r[e+12],y:r[e+13],z:r[e+14],r:o,g:s,b:c,power:Math.max(o,s,c)})}if(!de(t,2)){let e=new V(u(t,!1));for(let r of[-1,1]){let{x:i,y:a,z:o}=k(t,ot(t,r));n.push({x:i,y:a+9.066,z:o,r:e.r,g:e.g,b:e.b,power:Math.max(e.r,e.g,e.b)})}}return n}function db(e,t,n){let{transects:r,individuals:i}=oi,a=ub(e,n),o=new V;function s(t,n,r,i,s,c,l){let u=s?5+Math.floor(r()*3):Math.floor(r()*5),d=i*cb[u]*(.85+.3*r()),f=u+(l?8:0)+16*Math.floor(r()*47),p=0,m=0,h=0;if(l){let e=.044,r=0,i;for(let o of a){let a=o.x-t,s=o.z-n,c=1/(1+(a*a+s*s)*.00115),l=c*o.power;l>e&&(i=o,r=c,e=l)}if(i){let e=i;m=e.y,p=Math.atan2(n-e.z,e.x-t),h=o.setRGB(e.r,e.g,e.b).multiplyScalar(r).getHex()}}e.worldBox(t,q+i*.5-.24,n,d,i,.02+.001*m,K.Window,h,0,p,0,G.Tree+16*f,c)}for(let e=lb(i,t);e<i.length&&i[e][0]<n;e++){let[t,n,r]=i[e],a=he(n*15+r*79+t);s(n,r,a,9+a()*12,!1,t,!0)}for(let e=lb(r,t);e<r.length&&r[e][0]<n;e++){let[t,n,i,a,o,c,l]=r[e],u=a-n,d=o-i,f=Math.hypot(u,d);if(f<1)continue;let p=he(n*67+i*139+t),m=t>28e3?.47+.31*Math.cos(t*.0037):.097,h=c===3,g=c===2;for(let e=Math.min(f*.67,2+4*p());e<f;){let r=Math.abs(l+e),a=r<82,o=!g&&!h&&p()<m,c=(p()-.5)*Math.min(f,16),_=g?3.5+5*p():o?15+13*p():9+14*p(),v=n+(u*e-d*c)/f,y=i+(d*e+u*c)/f;s(v,y,p,_,o,t+c,h||a),a&&!g&&p()>.39&&s(v+2*p(),y+1.6*p(),p,3+6*p(),!1,t+c,!0),e+=(a?4.6:r<162?7.4:15.5)*(h?1.5:1)*(.68+.64*p())}}}var fb=6055537,pb=0xe6e5d7,mb=1915986,hb=3163481,gb=[9194039,9846827,0xaaa79a,5860467,3429744,4223080,4214620,9334860],_b=(e,t,n,r,i,a)=>{let o=2.59*i;e.box(t,n+o*.5,r,2.44,o,12.19,gb[a%gb.length],G.Seam,300+a%600)};function vb(e){let t=[[-91,23],[-84,28],[-70,29],[55,29],[68,27],[80,21],[88,12],[93,.43]];for(let n=1;n<t.length;n++){let[r,i]=t[n-1],[a,o]=t[n],s=Math.max(i,o),c=e.angle+(o>i?Math.PI:0),l=Math.round(1e3*(1-Math.min(i,o)/s));e.g.worldBox(...e.at(0,3.8,(r+a)*.5),s,12.4,a-r+.015,K.Stadium,mb,0,c,0,1e6+1e3*n+l);let u=n>4?1.86:.86;e.g.worldBox(...e.at(0,10+u*.5,(r+a)*.5),s+.21,u,a-r+.02,K.Stadium,hb,0,c,0,1e6+1e3*n+l)}for(let t of[-1,1]){e.box(t*14.64,10.3,-7,.16,.66,124.83,pb,G.Seam,4),e.box(t*14.64,10.87,-7,.13,.11,124.9,fb);for(let n=0;n<5;n++){let r=-57+26*n;e.box(t*14.33,12.14,r,.25,3.72,.27,fb),e.box(t*14.26,14.05,r,.6,.35,.37,ny,G.Light)}}e.box(0,16.9,82,.35,11.73,.35,pb,G.Seam),e.box(0,20.87,82,5.75,.24,.31,fb),e.box(0,15.77,82,.77,7.83,.77,fb),e.light(0,22.94,82,pb,3.66,1740,.65,.31)}function yb(e){e.box(0,19,-71,14.84,18.3,14.24,pb,G.Office,27);for(let t=0;t<=6;t++)e.box(0,10.44+t*3,-71,16.19,.25,15.37,pb,G.Seam);e.box(0,30.1,-70.45,18.8,3.34,13.43,pb,G.Office,32),e.box(0,31.78,-67.82,28.22,.31,8.35,pb,G.Seam),e.box(0,33.42,-67.54,25.9,3.23,7.58,mb,G.Office,55),e.box(0,35.13,-67.55,26.67,.43,8.02,pb,G.Seam),e.box(0,35.58,-68.47,7.5,.58,4.27,fb);for(let t of[-1,1]){e.box(t*13.85,32.87,-67.58,1.98,2.21,6.51,pb,G.Seam),e.box(t*10.51,32.31,-67.58,.34,1.4,8.08,fb),e.box(t*8.01,20.32,-71,.17,18.8,1.45,pb,G.Seam),e.box(t*8.86,16.27,-71,2.42,2.58,7.77,0xc35325,G.Seam);for(let n of[-3.23,3.23])e.box(t*8.66,16.21,-71+n,1.82,5.51,.25,pb,G.Seam);e.light(t*12.7,35.49,-64.54,ty,5.6,1970,.81,.45),e.light(t*7.95,21.82,-78.57,ny,5.2,1870,.68,.44)}e.box(0,21.22,-83.3,5.23,22.01,5.49,7946037,G.Seam),e.box(0,32.33,-83.3,5.62,1.63,5.64,fb);for(let t of[-1.17,.23,1.37])e.box(t,33.2,-83.2,.73,1.4,.84,4278609);e.box(0,40.13,-68.6,.52,9.3,.52,pb,G.Seam);for(let t of[38.6,42.39])e.box(0,t,-68.6,6.42,.21,.33,pb,G.Seam),e.box(1.37,t+.33,-68.6,.82,.59,.78,pb,G.Seam);e.light(0,44.98,-68.6,0xff3d1c,3.87,2100,.69,.32)}function bb(e){let[t,n]=Ee(...ce),r=new J(e,t,n,C[2],9e3,0),i=he(3174);vb(r),yb(r);for(let[t,n]of[[-89,-10.48],[77,-10.81]]){let i=r.at(n,10.68,t);for(let n of[-16,16]){let[r,a]=Ee(12.16,ce[1]+t+n);e.worldBox(r,q+.61,a,.6,.81,.62,K.Port,fb,0,C[2]),e.worldLink(i,[r,q+.97,a],.16,.16,K.Port,9671041)}}for(let e=0;e<10;e++){let t=-54.85+e*12.44,n=e===9?9:11,a=e>7?3:e===3?4:5;r.box(0,10.67,t,n*2.47+.24,1.37,12.41,fb);for(let e=0;e<n;e++){let o=Math.floor(i()*600),s=a-Math.floor(i()*2.6);_b(r,2.47*(e-n*.5+.5),11.36,t,s,o)}}}function xb(e){bb(e);let[t,n,r]=C,i=new J(e,t,n,r,9e3,q),a=he(1471);for(let e=0;e<3;e++)for(let t=0;t<26;t++){if(t%8==7||a()<.13)continue;let n=-29-22*e,r=-276+12.71*t;for(let e=0;e<4;e++)_b(i,n-e*2.52,0,r,1+Math.floor(a()*4),Math.floor(a()*600))}for(let t of _t){let n=-44.21,r=t>-100?ty:ny,a=i.at(n,24.35,t);i.box(n,12.1,t,.52,24.2,.52,fb),i.box(n,23.77,t,4.15,.42,3.44,pb,G.Seam);for(let e of[-1,1])i.box(n+e*1.76,24.28,t,.87,.94,2.03,r,G.Light);e.worldFlare(a,r,7.31,.91,2140)}}var Sb=0xe0ded4,Cb=4740456,wb=0xf5bd77,Tb=0xff2914;function Eb(e,t,n,r){let i=new J(e,t,n),a=r*.071,o=r>=100?11:7;for(let e=0;e<o;e++){let t=a*(1.17-.61*e/o),n=e<o-5?9340023:e%2?0xd4cbbc:0xb14732;i.box(0,r*(e+.5)/o,0,t,r/o+.02,t,n,G.Seam,e),(e===o-2||r>96&&e===4)&&(i.box(0,r*e/o,0,t+1.6,.41,t+1.6,Cb),i.light(0,r*e/o+.39,-t*.54,Tb,4.7,3100,.7,.54))}i.box(0,r,0,a*.76,.69,a*.76,Cb),i.light(0,r+.47,0,Tb,6.9,5600,1.1,.78)}function e8(e){let t=[...ve,[4277,16841,47],[4558,13002,54],[4743,12921,45],[4728,12915,45],[4015,13126,56],[3766,12514,58],[3537,12920,55],[3527,12941,56],[3519,12958,56],[3499,12994,55],[3466,12918,44],[3458,12934,43],[3308,12916,59],[3026,12989,65],[2912,12026,48],[2558,11934,51],[2573,11993,47],[2578,12012,47],[2584,12033,47],[2593,12067,47]];for(let[n,r,i]of t)Eb(e,n,r,i)}function t8(e,t,n=!1){let r=t?0xd77536:0xbb5636,i=t?78:70,a=t?.87:.034,o=14+54*Math.cos(a),s=e=>37+Math.max(0,e-14)*Math.tan(a),c=t?9:35,l=n?27.7:18.8,u=e.at.bind(e),d=(t,n,i,a=r,o=i)=>e.g.worldLink(t,n,i,o,K.Port,a);for(let t of[-1,1]){let n=t*7.7;for(let t of[-10.3,10.3])e.box(t,2,n,4,4,8.5,Cb),d(u(t,3,n),u(t*.76,37,n),2.3),d(u(t*.88,11,n),u(0,29,n),1.01,Sb),d(u(t*.76,37,n),u(0,i,n),1.39);d(u(-10,12,n),u(10,12,n),1.48),d(u(-40,37,n),u(14,37,n),1.5,r,2.2),d(u(14,37,n),u(o,s(o),n),1.44,r,1.91),d(u(0,i,n),u(-40,37,n),.31,ty),d(u(0,i,n),u(o,s(o),n),.32,ty),d(u(0,i-3,n),u(o*.6,s(o*.6),n),.24,Sb);for(let e=0;e<7;e++){let t=14+e*(o-14)/7,r=14+(e+1)*(o-14)/7;d(u(t,s(t)+1.61,n),u(r,s(r)+1.61,n),.16,Sb),d(u(t,s(t),n),u(t,s(t)+1.6,n),.14,Sb),e%2==0&&d(u(t,s(t),n),u(r,s(r),-n),.28)}d(u(c,s(c),n*.52),u(c,l,n*.52),.17,Cb),e.light(11,35,n,ny,6.7,3090,1.2,.73),e.light(-37,35,n,ty,6.7,3090,1,.65)}e.light(0,i+.73,0,Tb,6.1,4200,1,.88),e.light(o,s(o)+1,0,Tb,5.45,4200,1,.81),d(u(o,s(o),-8),u(o,s(o),8),1.23),d(u(c,s(c),-8),u(c,s(c),8),1.51,Cb),e.box(-25,41,0,18,6.6,17,Sb),e.box(-25,42,0,18.3,.77,17.4,ny,G.Light),e.box(c,l,0,4,1.17,10,r),d(u(0,i,-8),u(0,i,8),1.43),d(u(-39,37,0),u(14,37,0),15.4,Cb,.68),e.box(12,34.7,0,6.5,4.2,9.3,0x9fa9ae,G.Office,71),e.box(12,34,0,6.63,.69,9.6,ty,G.Light)}function n8(e,t){let n=t>0?8230556:0xb36a44,r=e.at.bind(e),i=(t,r,i,a=n)=>e.g.worldLink(t,r,i,i,K.Port,a),a=14+t,o=41-t*.55,s=a+19,c=o-7;for(let t of[-1,1]){let n=t*3.2;for(let t of[-1,1]){let a=t*4.9;e.box(a,1,n,1.52,2,4.53,Cb),i(r(a,1,n),r(a*.35,12,n*.7),1.23)}i(r(-4.7,7,n),r(4.7,7,n),.79),i(r(-4,15,n),r(-7,o-5,n*.52),.89),i(r(3,14,n),r(a,o,n*.45),.92),i(r(-7,o-5,n*.52),r(a,o,n*.45),.52),i(r(-7,o-5,n*.52),r(a-7,o+3,n*.31),.31),i(r(a-7,o+3,n*.31),r(s,c,n*.18),.75),i(r(a,o-2,n*.45),r(s,c,n*.18),.34),i(r(s,c,n*.18),r(s,14,n*.18),.12,Cb);for(let e=0;e<6;e++)i(r(3+(a-3)*e/6,14+(o-14)*e/6,n*(1-.55*e/6)),r(3+(a-3)*(e+1)/6,14+(o-14)*(e+1)/6,-n*(1-.55*(e+1)/6)),.27)}e.box(0,12,0,10.5,3.8,7.2,8817551),e.box(-6.3,16,0,11.4,4.3,7.9,n),e.box(-6.9,18.35,0,11.8,.57,8.2,Sb),e.box(2.4,16,0,4.4,4.5,7.1,7702686,G.Office),e.box(-9.5,28.5,0,7.3,3.4,4.1,Cb),i(r(-10,27),r(-4,15),1.3),e.box(s,13.7,0,1.52,1.78,1.62,wb),e.light(4,17,-4,ny,6.2,2700,1.3,.61),e.light(-9,18.8,-2,ty,5,2200,1,.52),e.light(a-7,o+3,0,Tb,5.5,3510,1,.68)}function r8(e){let t=[[1220.7,12415.7,2.553,330,3,1],[...C,610,4,1],[1910.9,12229.1,2.558,548,4,0],[...vt,576,4,0],[1399.1,10818.3,2.557,418,4,0],[637.6,11969.1,2.557,520,3,0],[1327.7,10282.5,2.622,206,2,0],[1489.2,10055.8,2.496,187,2,0],[1592.1,9808.7,2.97,196,2,0],[1713.6,9629.4,1.505,149,1,0]];for(let[n,i,a,o,s,c]of t){let t=new J(e,n,i,a),l=c?11.2:6.9;t.box(l,-1.23,0,2.8,3.11,o,9145227),t.box(l,.38,0,3.16,.19,o,9867914);for(let e of[-1,1])t.box(e*(c?10.3:4.9),.15,0,.32,.28,o,Cb);for(let i=0;i<s;i++){let l=r(n,o,s,i),u=n===C[0]&&i===1,[d,,f]=t.at(0,0,u?ce[1]+50:l),p=new J(e,d,f,a,i+47);c?t8(p,i%3==0,u):n8(p,5*Math.sin(i*1.72+n))}}for(let[t,n]of[[1390.5,9913.2],[1458.6,9857.5]])n8(new J(e,t,n,2.351),3);Eb(e,2730,11218,62),xb(e),sy(e,`port`)}var i8=0xe1e7eb,a8=0x9caab5,o8=6606591,s8=0xff2b13,c8=Math.PI;function l8(e,t,n,r){let i=c8/r;return(r,a,o,s,c,l,u,d)=>{let f=(2*r+1)*i,p=(a+s)*.5,m=Math.min(999,Math.round((1-a/s)*1e3)),h=d*1e5+r*1e3+m,g=2*s*Math.tan(i)+.025,_=-Math.atan2(c-o,s-a);e.worldBox(t+Math.cos(f)*p,q+(o+c)*.5,n+Math.sin(f)*p,g,l,Math.hypot(s-a,c-o)+.045,K.Stadium,u,_,c8*.5-f,0,h)}}function u8(e,t,n,r){let i=r===3,a=i?105:179.5,o=i?30:60,s=new J(e,t,n,-.207),c=i?1.57:2.63;for(let e=0;e<13;e++){let t=c*(1-.65*e/13);s.box(0,(e+.5)*a/13,0,t,a/13+.1,t,0xc3d1db);for(let n of[-1,1])s.box(0,(e+.5)*a/13,n*t*.5,.47,a/13,.18,8493481,G.Light)}for(let t=0;t<24;t++)for(let n=0;n<4;n++){let i=o/24,c=o/6,l=-(1e3*(r+1)+100*n+t),u=s.at((t+.5)*i+.37,a-1.6-(3.5-n)*c);e.worldBox(...u,i,c,.031,K.Window,i8,0,s.angle,0,l)}s.light(0,a+.25,0,s8,6.8,5400,1.4,.74),s.box(0,1.18,0,8.2,3.8,8.2,a8),s.box(0,2.77,0,8.41,.2,8.41,ty,G.Light);for(let e of[-1,1])for(let t of[-1,1])s.box(4.5*e,.91,4.5*t,.8,1.8,.8,a8),s.light(4.5*e,1.93,4.5*t,i8,6,1900,.75,.66)}function d8(e,t,n,r){let i=new J(e,t,n);i.box(0,-.16,0,6.1,5.1,6.1,5397349);for(let e=0;e<5;e++){let t=2.93-e*.23;i.box(0,1+(e+.5)*(r-2)/5,0,t,(r-2)/5+.01,t,e%2?i8:0xb65740)}i.box(0,r-.9,0,3.7,.45,3.7,6386562),i.box(0,r+.4,0,2.29,.43,2.29,6827818),i.light(0,r,0,ny,6.3,1720,1.4,.91)}function f8(e){let[t,n]=T.arena,r=new J(e,t,n,-.096),i=l8(e,t,n,64),a=(e,r,i)=>[t+Math.cos(e)*r,q+i,n+Math.sin(e)*r],o=(t,n,r,i=a8)=>e.worldLink(t,n,r,r,K.Stadium,i,.12);for(let t=0;t<64;t++){i(t,129,13,181,-.52,1.77,4608577,1),i(t,125,2,125,20,8.5,6976128,7),i(t,125,13.4,136,13.4,1.37,a8,1),i(t,124,14,126,22,1.6,5793395,7),i(t,125,21.8,134,21.8,1.26,i8,5),i(t,126,22,134,41.8,2.27,0x9ba6af,3),i(t,132,41.8,135,41.8,.8,i8,5),i(t,132,41.5,132,49,1.7,5269369,4),i(t,131,48.8,143,50,1.5,5994384,2),i(t,142,49.6,143,52.8,1.24,i8,5),i(t,118,61.8,143,52.8,1.62,9740979,6),i(t,93,69.9,118,61.8,1.6,a8,6),i(t,58,75,93,69.9,1.6,9017768,6),i(t,0,78.2,58,75,1.4,0xc0cbd3,6);let n=2*c8*t/64;o(a(n,143,53.35),a(n,118,62.59),.34),o(a(n,118,62.59),a(n,93,70.82),.31),o(a(n,133,22.2),a(n,135.2,41.6),.83,7967143),o(a(n,132.9,42),a(n,132.9,49),.46),o(a(n,127.6,22.15),a(n,135.52,41.51),.32,3490644),o(a(n,133.02,45.21),a(n+2*c8/64,133.02,45.21),.34,5464691),o(a(n,132.98,47.73),a(n,142.54,49.57),.47,5464691);for(let e of[-1,1])o(a(n,131.7,13.7),a(n+e*.028,131.7,21.4),.69),o(a(n+e*.024,133,49),a(n,142,49.6),.39);r.strip(a(n,143.82,50.4),a(n+2*c8/64,143.82,50.4),.34,o8),t%2==0&&(e.worldFlare(a(n,144.6,51.3),o8,8.1,.64,2850),e.worldFlare(a(n,132.3,20.2),ny,5.8,.41,1720))}for(let[i,s]of[[1205.5,3096.9],[1249.3,2986.3],[1076.5,3087.3],[1045,3033.6],[1049.6,2971.5],[1088.8,2923],[1217.8,2932.6],[1244.7,3048.4]]){let c=Math.atan2(s-n,i-t),l=Math.hypot(i-t,s-n),u=e=>a(c,l+(68-e)*.565,e);for(let e=0;e<7;e++){let t=44+9.34*e;o(u(t),u(t+9.34),4.63-e*.46,0xdbe4ea)}let d=u(107);for(let e of[-1,1]){o(d,a(c+e*.109,140,54.4),.25,i8),o(u(103),a(c+e*.195,111,64),.25,i8),o(u(101),a(c+e*.129,60,75),.18,i8),o(u(87),a(c+e*.085,126,59.7),.26,i8);let t=Math.cos(c)*e,n=Math.sin(c)*e,i=u(66),s=u(107);r.strip([i[0]+t*1.73,i[1],i[2]+n*1.73],[s[0]+t*1.01,s[1],s[2]+n*1.01],.53,o8)}let f=u(70),p=new J(e,f[0],f[2],c8*.5-c),m=69.9-(Math.hypot(f[0]-t,f[2]-n)-93)*8.1/25;e.worldBox(...p.at(0,m+.36,0),9.82,3.54,7.6,K.Stadium,8886955,0,p.angle);for(let e of[-1,1])p.box(e*3.46,m+2.73,0,1.77,1.34,1.64,i8),p.box(e*3.46,m+3.46,0,1.47,.16,1.44,ty,G.Light);let h=u(110);e.worldBox(...h,.86,.68,.86,K.Window,s8,0,0,0,G.Beacon),e.worldFlare(h,s8,5.4,1.5,4650),e.worldFlare(u(104),ty,7.3,.96,3190)}r.box(0,13,142,70,26,27,5400186,G.Office,381);for(let e of[-1,1])r.box(155,12,e*33,43,23,26,7635860,G.Office,91+e),r.box(154,23.5,e*33,49,.46,28,i8,G.Light);d8(e,1088.5,3341.2,14),d8(e,1419.8,3188.3,18),d8(e,803.4,3477.3,13),u8(e,...T.zenit,3),sy(e,`krestovsky`),iy(e)}function p8(e){let t=new J(e,567,2044,-.247,2080);t.box(-11,10,19,116,20,185,4938869,G.Office),t.box(-15,20,22,117,1.2,188,0xc6cdc8),t.box(46,8,-11,53,16,131,6846866,G.Shop);let n=l8(e,...T.piterland,32),[r,i]=T.piterland,a=(e,t,n=.17)=>{let a=t*c8/14,o=(45+n)*Math.sin(a);return[r+o*Math.cos(e),q+(45+n)*Math.cos(a),i+o*Math.sin(e)]},o=new J(e,r,i);o.box(0,44.71,0,7.4,1.32,7.4,5464689),o.box(0,45.21,0,7.52,.23,7.52,0xc3cbce,G.Light);for(let r=0;r<32;r++){let i=2*c8*r/32,o=2*c8*(r+1)/32;n(r,44.6,.4,44.6,8.5,1.7,4478326,4),n(r,44.2,9.3,46,9.3,.81,0xd4bfab,2),t.strip(a(i,6.11,.94),a(o,6.11,.94),.34,0xfbca83),t.strip(a(i,6.93,1.27),a(o,6.93,1.27),.29,0x9fe0ff),r%4==0&&e.worldFlare(a(i,6.14,1.06),ny,4.96,.68,2860);for(let t=0;t<6;t++){let s=c8*.5*t/7,c=c8*.5*(t+1)/7;n(r,45*Math.sin(s),45*Math.cos(s),45*Math.sin(c),45*Math.cos(c),.65,8689575,8);let l=a(i,t+1);e.worldLink(a(i,t),l,.54,.73,K.Port,7033921),(t===2||t===4)&&e.worldLink(l,a(o,t+1),.43,.57,K.Port,7427902)}}}var m8=0x99a5b2,h8=0xe0e2e4,g8=3164518,_8=6583425,v8=0xffddb4,y8=0xf5bd77;function b8(e){let[t,n]=T.lakhta,r=462/39;for(let i=0;i<39;i++)for(let a=0;a<5;a++)e.worldBox(t,q+(i+.5)*r,n,70,r,70,K.Spire,ty,0,0,0,i*5+a);let i=new J(e,t,n);i.light(0,462,0,0xff402d,6.8,8500,1.35,1.27);for(let e of[313,367,400,429]){let t=e===313?26:e===367?18:e===400?12:5.6;for(let n=0;n<5;n++){let r=n*2*Math.PI/5+Math.PI*.5*e/462;i.light(Math.cos(r)*t,e,-Math.sin(r)*t,0xff4331,3.8,5900,.63,.79)}}for(let r of[398,422,441])e.worldFlare([t,q+r,n],ty,13,.4,8200);function a(t,n,r,i,a,o,s){let c=new J(e,t,n,r,Math.floor(n)),l=Math.ceil(i/14);for(let e=0;e<l;e++){let t=o+(s-o)*(e+.5)/l,n=i*((e+.5)/l-.5);c.box(n,t*.5,0,i/l+.07,t,a,4216948,G.Office,e),c.box(n,t+.25,0,i/l+.17,.86,a+.42,0x9ccbdc,G.Light),e%3==0&&c.box(n,t*.5,-a*.5,.31,t,.78,6072270,G.Light)}}a(-1389,1444,.02,106,77,27,45),a(-1298,1401,1.055,139,66,45,24),a(-1620,1412,.058,232,72,29,44),a(-1700,1456,1.573,119,119,39,45),u8(e,...T.empire,0),u8(e,...T.soviet,1),u8(e,...T.russia,2),sy(e,`shore`)}function x8(e,t,n,r){let i=new J(e,t,n);i.box(0,r*.5,0,1.06,r,1.06,m8);for(let e=0;e<3;e++){let t=2*Math.PI*e/3;i.box(Math.cos(t)*.94,r-2,Math.sin(t)*.94,.76,4.23,.76,h8)}i.box(0,r*.8,0,3.8,.47,3.8,_8),i.light(0,r+.84,0,0xff2713,4.5,2800)}function S8(e){sy(e,`islands`),x8(e,886.8,4505.8,30),x8(e,1641.2,4359.4,28),x8(e,1698.4,4934.8,33);for(let[t,n]of[[-1020,6189],[-704,6283],[-482,6370],[-463,6215],[-380,5935],[-373,5855],[-336,5793],[-285,5590],[-230,5635],[-249,5517],[-365,5389],[-513,5322],[-484,5377],[-793,5247],[-888,5261],[-601,6300]]){let r=new J(e,t,n);r.box(0,11.4,0,.49,22.8,.49,_8),r.box(0,21.8,0,3.8,.67,3.8,m8);for(let t of[-1,1])r.box(t*1.72,21.67,0,.55,.88,2.93,v8,G.Light),e.worldFlare(r.at(t*1.98,21.64),ny,8.43,.95,3150)}}function C8(e){p8(e),w8(new J(e,...T.wheel,1.552,285)),Eb(e,2336.9,582.5,180),Eb(e,2470.4,1553,48),Eb(e,2751.6,847.7,47)}function w8(e){let t=24.6,n=29.2,r=(t,r,i=0)=>{let a=2*Math.PI*t/24;return e.at(Math.cos(a)*r,n+Math.sin(a)*r,i)},i=(t,n,r,i,a=!1)=>a?e.strip(t,n,r,i):e.g.worldLink(t,n,r,r,K.Port,i,.08);e.box(0,2.3,0,29,4.63,17.4,g8,G.Shop),e.box(0,4.65,0,29.4,.43,17.5,h8);for(let t of[-1,1]){let r=t*3.94,a=e.at(0,n,r);for(let o of[-15,15])e.box(o,1.24,r*2,4.43,2.76,3.9,_8),i(a,e.at(o,2,r*2),1.37,h8),i(e.at(0,n,r+t*.66),e.at(o,2,r*2+t*.66),.18,v8,!0);e.box(0,n,r,3.83,3.72,1.94,h8),e.light(0,n,r+t*1.25,v8,8,3250)}i(e.at(0,n,-4),e.at(0,n,4),2.6,h8);for(let a=0;a<24;a++){let o=a%4==0?y8:0xa1d2ff;i(r(a,t),r(a+1,t),.71,o,!0),i(r(a,22),r(a+1,22),.24,h8),i(r(a,t),r(a+1,22),.15,h8),i(r(a,0),r(a,t),.24,a%2?h8:ty,a%3==0);let s=2*Math.PI*a/24,c=Math.cos(s)*t,l=n+Math.sin(s)*t;e.box(c,l-.88,0,2.41,2.08,2.61,g8,G.Shop,a),e.box(c,l+.24,0,2.65,.41,2.75,o,G.Light),e.box(c,l-2.02,0,2.23,.42,2.37,_8),a%3==0&&e.g.worldFlare(r(a,t,-1.5),o,3.8,.72,3360)}}var T8=[`industrial`,`port`,`islands`,`stadium`,`park`,`lakhta`];function E8(e,t){switch(C3(e),t){case`industrial`:ob(e,0,8800),e8(e),t6(e);break;case`port`:ob(e,8800,13400),r8(e);break;case`islands`:ob(e,13400,18300),S8(e);break;case`stadium`:f8(e);break;case`park`:ob(e,18300,22600),C8(e);break;case`lakhta`:ob(e,22600,3e4),b8(e)}}function ex(e,t,n){C3(e);let r=e.lamps.count;sb(e,t,n),o6(e,t,n,34+r-e.lamps.count),db(e,t,n)}var tx=[[750,2280],[2520,3132],[3204,4032],[5220,5832],[5904,8748],[8928,9108],[10332,11232],[17352,17712],[18864,21240],[21456,22248],[22644,23400],[23544,24444],[24624,25488],[25704,27432],[27936,30024],[35316,36252],[37080,38628],[39024,39924],[41616,42192],[42804,43524],[43848,44604]],nx=[[792,2124],[2196,3780],[5580,7188],[7236,9216],[10116,11340],[17568,17928],[19620,21924],[22320,23004],[23076,25128],[25776,30168],[32472,33768],[34488,35964],[36720,38232],[38952,40140],[41580,42408]],rx=0x9ca5b0,ix=2436151;function ax(e,t){return t>0?_e(e)+.74:e>=7236&&e<=11448?M.left-.74:E_(e)-w_(e)-2.34}var ox=`
  attribute vec3 panel;
  varying vec3 vPanel,vWorld;
  void main(){
    vPanel=panel; vWorld=position;
    gl_Position=projectionMatrix*(viewMatrix*vec4(position,1.));
  }`,sx=n_+`
  varying vec3 vPanel,vWorld;
  uniform vec4 uRear[12];
  uniform int uCount;
  uniform sampler2D uSurface;
  void main(){
    float x=vPanel.x, y=vPanel.y, s=vPanel.z;
    vec3 dir=cameraPosition-vWorld;
    float dist=length(dir);
    float gap=abs(x-uDriver.y);
    float cosine=clamp(gap/dist,.0,1.);
    float edge=pow(1.-cosine,4.);
    float salt=texture2D(uSurface,vec2(s*.31,y*.13),.44).r;
    float rim=1.-smoothstep(.0,.32,min(y-1.10,2.29-y));
    float haze=clamp(.124+.246*salt+.167*rim+.4*edge,.19,.81);
    float wet=uWeather.y;
    float tx=fract(s/3.);
    float warp=sin(tx*6.283)*.016;
    vec3 col=vec3(.039,.071,.104)*(1.79-1.21*uWeather.x);
    col+=vec3(.29,.34,.42)*(salt*.24+.024)*(.53+.81*rim);
    // Virtual images of the opposite and near masts. For a virtual light
    // displaced by gap + off, the pane clips the reflected ray at fraction f.
    float extra=edgeLanes(s);
    vec2 lamps=lampPair(extra,.0);
    for(int j=0;j<2;j++){
      float f=gap/max(.1,gap+abs(lamps[j]-x));
      float pos=uDriver.x+(s-uDriver.x)/max(.07,f);
      float pole=36.*floor(pos/36.+.5);
      float dz=(pos-pole)*f+warp;
      float ht=1.16+f*7.84;
      float spread=sq(dz/(.36+.7*wet))+sq((ht-y)/1.93);
      col+=fixtureColor(pole,.0)*.39*exp(-spread);
    }
    if(dist<95.){
      for(int i=0;i<6;i++){
        if(i>=uCount)break;
        vec4 car=uRear[i];
        float f=gap/max(.1,gap+abs(car.x-x)-car.z);
        vec2 delta=vec2(s-mix(uDriver.x,car.y,f)+warp, y-mix(1.19,.87,f));
        float smear=exp(-abs(delta.x)*1.31-sq(delta.y*3.5));
        col+=vec3(.72,.04,.012)*smear*car.w;
      }
    }
    col+=vec3(.21,.25,.29)*beamAt(vWorld)*(.41+.73*rim);
    gl_FragColor=vec4(fogged(col,dist),haze);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function cx(e,t){return new L({uniforms:{...e.uniforms,uSurface:{value:t}},transparent:!0,depthWrite:!1,forceSinglePass:!0,side:2,vertexShader:ox,fragmentShader:sx})}var lx=class{geo=new bn;mesh;count=0;vertices=new mr(new Float32Array(M.segment/6*2*12),3);panel=new mr(new Float32Array(this.vertices.count*3),3);constructor(e,t){this.geo.setAttribute(`position`,this.vertices),this.geo.setAttribute(`panel`,this.panel);let n=[];for(let e=0;e<this.vertices.count;e+=4)n.push(e,e+1,e+3,e,e+3,e+2);this.geo.setIndex(n),this.mesh=new z(this.geo,t),this.mesh.renderOrder=1,this.mesh.name=`Остекление · шумозащита`,e.add(this.mesh)}write(e,t,n){this.count=0;for(let r of[-1,1])for(let[i,a]of r>0?tx:nx)if(!(t>=a||n<=i))for(let o=Math.max(i,t);o<Math.min(a,n);o+=6){let t=ax(o,r),n=ax(o+6,r),i=o>=18864&&o<20628?.285:0,a=(i,a,s,c,l,u)=>{e.link([t+a*r,i,o],[n+a*r,i,o+6],s,c,l,u,.029)};a(.44,.03,.24,1.32,K.Panel,9016478),a(.27,.01,.46,.38,K.Concrete,8751498),a(1.066,-.018,.315,.119,K.Steel,rx),a(1.139,-.043,.152,.036,K.Steel,ix),a(2.245+i,.114,.199,.073,K.Steel,ix),a(2.306+i,.118,.254,.105,K.Steel,rx),a(3.836+i*.5,.131,.154,3.019-i,K.Sail,0xabb2b7);for(let t of[0,3]){let n=ax(o+t,r);e.link([n-.037*r,1.075,o+t],[n+.104*r,2.316+i,o+t],.101,.103,K.Steel,ix),e.box([n+.116*r,3.08,o+t],.203,1.61,.086,K.Steel,rx),(o+t)%36==0&&(e.link([n+.04*r,2.16,o+t],[n-.041*r,4.01,o+t],.285,.31,K.Steel,rx),e.link([n-.041*r,4.01,o+t],[n-.49*r,5.46,o+t],.259,.245,K.Steel,rx),e.link([n+.132*r,5.23,o+t],[n-.477*r,5.384,o+t],.235,.197,K.Steel,rx),e.link([n+.115*r,4.023,o+t],[n+.115*r,5.3,o+t],.178,.252,K.Steel,rx),e.link([n+.067*r,4.211,o+t],[n-.335*r,5.218,o+t],.167,.279,K.Steel,8884891))}for(let e of[o,o+6])for(let[t,n]of[[1.1,-.027],[2.28+i,.116]]){let i=ax(e,r)+n*r,a=k(e,i);this.vertices.setXYZ(this.count,a.x,a.y+t,a.z),this.panel.setXYZ(this.count++,i,t,e)}}if(this.mesh.visible=this.count!==0,!this.count)return;this.geo.setDrawRange(0,this.count/4*6);let r=new _n,i=new F;for(let e=0;e<this.count;e++)r.expandByPoint(i.fromBufferAttribute(this.vertices,e));this.geo.boundingSphere=r.getBoundingSphere(this.geo.boundingSphere??new sr),this.vertices.needsUpdate=this.panel.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.geo.dispose()}},ux=6119781,dx=9870756,fx=3356736,px=8948368,mx=[-1,1];function hx(e,t){let[n,r]=M.tunnels[0],i=(n,r,i,a,o,s)=>{e.link([n,r,t],[n,r,t+6],i,a,o,s,.027)},a=p.find(e=>t>=e.from&&t<e.to);if(a){i(oe,5.97,9.43,.13,K.LightWell,9019324);let n=(a.to-a.from)/a.bays;for(let r=0;r<a.bays;r++){let i=a.from+r*n;if(!(i<t||i>=t+6)){e.box([oe,5.82,i],9.64,.35,1.14,K.Concrete,0xa9a6a2),e.box([oe,5.668,i],9.61,.12,1.16,K.Steel,8748918);for(let t of mx)e.box([oe+t*4.68,5.523,i],.294,.345,.62,K.Steel,fx)}}for(let n of[a.from,a.to])(n===t||n===t+6&&n===a.to)&&e.box([oe,5.85,n],9.65,.53,.46,K.Concrete,8816263)}else i(oe,5.993,18.75,.65,K.Concrete,5724251),e.box([oe,5.56,t+3],17.7,.191,.174,K.Steel,4407625);for(let o of mx){let s=o<0?M.left:M.right,c=oe+o*ae;a&&(i(oe+o*7.04,5.99,4.76,.66,K.Concrete,7171441),i(oe+o*4.91,7.5,.5,4.13,K.Concrete,0xb6b8bf),i(oe+o*4.68,5.549,.146,.204,K.Steel,5723989)),i(s+o*.53,2.9,.45,5.84,K.Lining,0xcacccd),i(s+o*.265,5.32,.19,.33,K.Steel,ux),i(s+o*.189,5.126,.04,.034,K.Steel,4011574),i(c,5.389,.62,.279,K.Steel,fx),i(c,5.28,.549,.094,K.Steel,dx),i(c,5.191,.482,.127,K.Steel,2433831),i(c,5.118,.37,.025,K.TubeBand,u(t,!0)),i(oe+7.86*o,5.37,.46,.184,K.Steel,ux),i(oe+7.29*o,5.454,.144,.146,K.Steel,dx),i(oe+5.46*o,5.512,.62,.18,K.Steel,ux),i(oe+5.16*o,5.449,.061,.084,K.Steel,fx);for(let n of[1.5,4.5])e.box([oe+6.84*o,5.568,t+n],4.21,.098,.095,K.Steel,dx),e.box([oe+7.03*o,5.427,t+n],.081,.278,.068,K.Steel,ux),e.box([c,5.37,t+n],.666,.24,.086,K.Steel,ux),e.flare([c,5.09,t+n],u(t,!0),3.1,.207);if(rt(t,24)===0&&t>n&&t<r-6){e.box([s+o*.277,3,t],.102,4.37,.16,K.Steel,1513241);for(let n of[-.085,.085])e.box([s+o*.221,3,t+n],.024,4.37,.031,K.Steel,dx)}rt(t,72)===24&&t>n+30&&t<r-24&&(e.box([s+o*.223,1.955,t],.23,2.34,1.65,K.Steel,dx),e.box([s+o*.104,1.943,t],.048,2.217,1.512,K.Steel,2309444),e.box([s+o*.054,1.789,t],.054,.043,1.31,K.Steel,dx),e.box([s+o*.081,3.319,t],.31,.416,1.59,K.Steel,fx),e.box([s-o*.09,3.31,t],.035,.345,1.494,K.Exit,2338426),e.flare([s-o*.16,3.28,t],4325298,2.2,.19),e.box([s+o*.145,1.65,t+1.6],.266,1.26,.864,K.Steel,0x9e3529),e.box([s-o*.004,1.67,t+1.6],.05,.894,.61,K.Steel,5519931),e.box([s-o*.032,1.695,t+1.6],.015,.579,.316,K.Steel,0xce422b),e.box([s-o*.027,2.169,t+1.6],.043,.056,.572,K.LightGuide,0xf84a28))}if(t===n||t===r-6){let r=t+(t===n?0:6);e.box([-12.7,8.52,r],84,5.9,1.49,K.Concrete,px),e.box([-12.7,11.49,r],85,.27,1.68,K.Steel,5857384),e.box([.3,5.77,r],18.8,.088,1.67,K.LightGuide,0xffca91),e.box([.3,7.77,r],31,.152,1.77,K.Steel,7173758),e.box([-42.7,3.56,r],21.8,8.85,1.47,K.Concrete,8882572),e.box([-22.4,5.77,r],19.2,.088,1.67,K.LightGuide,0xffca91);for(let t of mx){let n=t<0?M.left:M.right,i=t<0?4.25:20.3;e.box([n+t*(i*.5+.16),3.56,r],i,8.85,1.47,K.Concrete,8882572),e.box([n+t*.49,3,r],.67,6,1.69,K.Steel,3224634);for(let i=0;i<7;i++)e.box([n+t*.49,i*.8+.36,r],.62,.37,1.73,K.Reflector,0xffa021)}}}function gx(e,t){if(t<14370||t>=17754)return;let n=D(t+3),[r,i]=M.tunnels[0];if(t>=r&&t<i)return;let a=Math.max(.08,2.38-n);e.link([-12.9,-.24,t],[-12.9,-.24,t+6],88,.31,K.Concrete,5461844,.65);let o=(e,t)=>t<0?-52-2.2*Math.cos(e*.003):26.4+1.3*Math.sin(e*.005);for(let r of mx){let i=o(t,r),s=o(t+6,r),c=(n,a,o,c,l,u)=>{e.link([i+n*r,a,t],[s+n*r,a,t+6],o,c,l,u,.058)},l=Math.min(1,a);for(let e=0;e<5;e++)c(-(e+.5)*2.86,a*(.146-.035*e)-.24,3,.51,K.Concrete,6054744);if(!(n>2.31)){c(.2,a*.5,.84,a+.32,K.Concrete,9802892),c(-.18,a*.62,.094,a*.74,K.Panel,7698820),c(-.29,a,.75,.32,K.Concrete,0x999da6),c(-.34,a+.18,.78,.073,K.Steel,8883864),c(-.27,a+l*1.17,.113,.1,K.Steel,dx),c(-.27,a+l*.69,.086,.07,K.Steel,ux);for(let n of[0,3])e.box([i-.31*r,a+.56,t+n],.126,1.26,.136,K.Steel,dx),e.box([i-.26*r,a*.58,t+n],.155,a*.85,.111,K.Steel,ux);rt(t,24)===0&&(e.box([i-.37*r,a-.39,t],.34,.32,.49,K.Steel,fx),e.box([i-.54*r,a-.42,t],.064,.132,.36,K.LightGuide,0xf5c181))}}}var _x=0xa9b3ba,vx=556418,yx=7765381,bx=2370100,xx=0xe6f3ff,Sx=0xffb515,Cx=[-1,1],wx=M.laneWidth;function Tx(e,t,n,r){let i=(e,r=0,i=0)=>[t+i,e,n+r],a=E.islandWidth,o=E.halfLength;e.link(i(.14,-o),i(.14,o),a,.33,K.Concrete,0xb7b9b6),e.link(i(.34,-o+.25),i(.34,o-.25),a-.08,.138,K.Steel,6579557);for(let t of Cx){let n=(a-.03)*.5*t;for(let t=0;t<14;t++){let r=2*t-13;e.link(i(.215,r-.996,n),i(.215,r+.996,n),.048,.153,K.Concrete,t%2?0xd4d8cf:3159612)}}for(let t of Cx){let n=t*(o-.78);e.box(i(.56,n-.074*t),a-.068,.684,1.44,K.Steel,0xbb7812),e.box(i(.922,n-.041*t),a-.016,.117,1.48,K.Steel,bx),e.box(i(.53,n+.711*t),a-.097,.664,.12,K.Cushion,Sx);for(let r of[-.58,-.26,.06,.38])e.box(i(.599,n+r*t),a-.007,.57,.155,K.Steel,bx),e.box(i(.856,n+r*t),a,.046,.16,K.Reflector,0xffcb25);e.box(i(1.63,t*11.51),.107,2.63,.138,K.Steel,_x),e.box(i(1.88,t*11.72),.755,1.82,.106,K.Steel,4212039),e.box(i(1.88,t*11.788),.749,1.811,.034,K.Diverter,Sx);for(let n of Cx){let r=n*.324;e.link(i(.37,t*11.24,r),i(.884,t*10.91,r),.074,.095,K.Steel,_x),e.link(i(.884,t*10.91,r),i(.884,t*8.14,r),.067,.091,K.Steel,_x),e.box(i(.612,t*9.41,r),.066,.56,.07,K.Steel,_x)}e.box(i(2.84,t*8),.169,5,.186,K.Steel,_x),e.box(i(3.28,t*8),.4,.89,.34,K.Steel,bx),e.box(i(3.28,t*8.189),.382,.838,.059,K.Signal,bx);for(let n of[3.69,3.27]){e.box(i(n,t*8.29),.412,.041,.3,K.Steel,1974820);for(let r of Cx)e.box(i(n-.059,t*8.277,.19*r),.042,.149,.27,K.Steel,bx)}t<0&&!r&&e.flare(i(3.076,t*8.34),5373846,1.031,.28),e.box(i(3.83,t*8.11),.47,.094,.54,K.Steel,_x),e.box(i(4.64,t*8),.37,.249,.732,K.Steel,0xb9c2c7,.19),e.box(i(4.57,t*8.38),.287,.161,.074,K.Steel,bx),e.box(i(4.73,t*8.192),.416,.048,.727,K.Steel,yx),e.box(i(4.585,t*8.441),.132,.124,.068,K.Steel,395541),e.box(i(4.602,t*8.479),.056,.063,.029,K.LightGuide,4808062);for(let n of Cx)e.box(i(1.16,t*3.54,.317*n),.04,1.164,.588,K.Reader,yx);e.box(i(1.026,t*3.877),.48,1.037,.053,K.Reader,yx),e.box(i(.53,t*3.54),.675,.274,.767,K.Steel,yx),e.box(i(1.94,t*3.54),.722,.054,.78,K.Steel,_x),e.box(i(1.18,t*3.54),.62,1.79,.65,K.Steel,vx),e.box(i(1.77,t*3.54),.656,.367,.71,K.Steel,bx),e.box(i(1.72,t*3.54,t*.339),.041,.131,.32,K.LightGuide,8965854)}e.box(i(3.31),.44,6.69,.67,K.Steel,_x),e.box(i(1.11),.63,1.8,1.16,K.Steel,vx),e.box(i(4.056,0),.507,.97,.813,K.Steel,3556945);for(let t of Cx){e.link(i(5.71),i(6.7,t*2.15),.17,.23,K.Steel,yx),e.box(i(3.261,t*.329),.322,4.7,.117,K.Steel,yx);for(let n of[2.28,5.08])e.box(i(n,t*.206),.508,.131,.412,K.Steel,3753549);r||e.box(i(1.23,t*.601),.519,1.103,.069,K.Reader,yx)}if(r){e.box(i(1.09),1.69,1.48,3.8,K.Steel,0xb5c0c5),e.box(i(2.2),1.66,1.24,3.65,K.Steel,2639962),e.box(i(2.85),1.85,.19,4,K.Steel,vx);for(let t of Cx)for(let n of[-1.76,-.22,1.76])e.box(i(2.21,n,.81*t),.088,1.24,.088,K.Steel,_x)}}function Ex(e,t){let n=ct(t),r=t===M.tolls[0]?6:t===M.tolls[1]?4:3,i=-7.5,a=i+wx*n,o=a+r*4.68+1.4,s=o-i+2.42,l=(o+i-2.42)*.5;e.box([l,7.23,t],s,.97,2*E.roof,K.Steel,6385015);for(let n of Cx){e.box([l,7.39,t+12*n],s,.59,.22,K.Steel,9740963),e.box([l,7.762,t+12*n],s+.085,.114,.346,K.Steel,_x),e.box([l,7.59,t+12.13*n],s,.086,.084,K.Steel,yx);for(let r=0;r<=s;r+=2.35)e.box([l-s*.5+r,7.35,t+12.12*n],.059,.733,.072,K.Steel,_x);e.box([l,6.96,t+12*n],s,.38,.28,K.Steel,vx),e.box([l,6.74,t+12*n],s,.079,.32,K.LightGuide,0xd1f2ff);for(let r of[4,9])e.box([l,6.57,t+n*r],s,.33,.41,K.Steel,yx)}let u=o-a;for(let n=-9;n<9;n++){let r=t+12*n,i=r+12;e.link([a+1.69+u*.5,-.35,r],[a+1.69+u*.5,-.35,i],u,.61,K.Concrete,6318449,.62)}for(let n of[-8.07,a+1.1])Tx(e,n,t,!1);for(let r=1;r<n;r++)Tx(e,i+r*wx,t,!1);for(let n=1;n<=r;n++)Tx(e,a+1.1+4.68*n,t,!0);for(let i=0;i<n+r;i++){let r=i<n?c[i]:a+1.1+4.68*(i-n+.5);for(let n of[-8,-2,4,9.5]){e.box([r,6.64,t+n],.58,.17,2.37,K.Steel,yx);for(let i of[-.124,.124])e.box([r+i,6.53,t+n],.138,.086,2.29,K.Lamp,xx);e.flare([r,6.46,t+n],xx,4.6,.47)}let o=(e,n,i=-12.26)=>[r+e,n,t+i];for(let t of Cx)e.box(o(t*.473,6.1,-11.9),.088,1.21,.104,K.Steel,_x),e.box(o(t*1.319,6.34,-10.72),.34,.283,.08,K.Steel,bx,.54),e.box(o(t*1.319,6.39,-10.68),.434,.316,.14,K.Steel,_x,.54),e.box(o(t*1.319,6.23,-10.856),.166,.109,.081,K.Steel,1316374,.54),e.box(o(t*.914,6.68,0),.052,.137,23.7,K.Steel,3556172);if(e.box(o(0,5.74,-12.188),1.351,.072,.497,K.Steel,1514275),e.box(o(0,5.28,-12.06),1.23,.92,.3,K.Steel,bx),e.box(o(0,5.28,-12.18),1.14,.826,.091,K.Steel,593169),i<n){for(let t of Cx)e.link(o(t*.29,5.35),o(0,5.06),.068,.078,K.Lamp,2748025);e.box(o(0,5.31),.08,.462,.066,K.Lamp,2748025),e.flare(o(0,5.26,-12.335),3735422,2.94,.76)}else{for(let t of Cx)e.link(o(.23,t*.23+5.28),o(-.23,-t*.23+5.28),.061,.075,K.Lamp,0xff2928);e.flare(o(0,5.26,-12.35),0xff3021,2.4,.75)}}}function e5(e,t,n){for(let r of M.tolls)r>=t&&r<n&&Ex(e,r)}var t5=new Map,n5=0x9ca5ac,r5=4804182;function i5(e,t,n){let r=e[0][0],i=r>8750&&r<9800?14:2.55,a=D(r),o,s=0;for(let c=0;c<e.length;c++){let[l,u]=e[c],d=c*11,f=u+tt(l),p=n;if(p===void 0){if(d<33)continue;let n=_e(l)+.8+t*.5;f=Math.max(f,n);let o=A(47,Math.min(390,e.length*11),d);p=D(l)+(i-D(l))*o,r>8800&&r<9900&&(p=a+(i-a)*o)}let m=k(l,f),h=[m.x,p,m.z];if(o){let e=(s+l)*.5,r=Math.floor(e/M.segment),i=t5.get(r);i||t5.set(r,i=[]);let a=f>_e(l)+t*.5+3||f<-45,u=a&&c%5==0&&p>4,d=a&&c%4==0;i.push({a:o,b:h,station:e,width:t,pier:u,light:d,rail:p>3.1||n===void 0})}o=h,s=l}}for(let[,e,t]of ui.ramps)i5(t,e*3.6+1.85);for(let[,e,t,n]of ui.crossings)i5(n,e,t);function a5(e,{a:t,b:n,station:r,width:i,pier:a,light:o,rail:s}){let c=n[0]-t[0],l=n[2]-t[2],u=Math.hypot(c,l);if(u<.2)return;let d=(e,t,n)=>[e[0]-l*t/u,e[1]+n,e[2]+c*t/u],f=(i,a,o,s,c,l,u=.23)=>{e.worldLink(d(t,i,a),d(n,i,a),o,s,c,l,u,r)};f(0,-.52,i,.94,K.Concrete,n5,.66),f(0,-.02,i-.32,.1,K.Concrete,5462368,.5);for(let e of[-1,1]){let t=(i*.5-.16)*e;f(t-e*.56,.048,.12,.021,K.Reflector,0xe6e1d5),s&&(f(t,.31,.32,.72,K.Barrier,0xb7babe),f(t,.89,.126,.154,K.Rail,n5),f(t-e*.81,-1.12,1.1,.64,K.Steel,6714240))}if(a){let n=t[1]-1.47;e.worldBox(t[0],n*.5,t[2],2.65,n+1.3,2.4,K.Concrete,n5,0,0,0,0,r),e.worldLink(d(t,-i*.44,-1.91),d(t,i*.44,-1.91),1.79,1,K.Concrete,n5,.03,r)}if(o){let n=i*.5-.24;e.worldLink(d(t,n,.49),d(t,n,7.88),.12,.12,K.Steel,n5,.015,r),e.worldLink(d(t,n,7.83),d(t,n-2.6,8.35),.11,.1,K.Steel,n5,.015,r),e.worldLink(d(t,n-1.82,8.25),d(t,n-2.99,8.27),.43,.14,K.Lamp,0xffd5a1,.01,r),e.worldFlare(d(t,n-2.34,8.14),0xffcf98,7,.82)}}function o5(e,t,n,r){let i=D(t)+6.52,a=(e,n,a=0)=>{let o=t+a+e*r;return[e,i+n-D(o),o]},o=(t,n,r,i,o,s)=>{e.link(a(-56,n,t),a(31,n,t),r,i,o,s)};o(0,.1,n,1.17,K.Concrete,0xa9aeb5);for(let e=-n*.5+.76;e<n*.5;e+=1.55)o(e,-.58,.65,.38,K.Steel,6385015);for(let t of[-1,1]){let r=t*n*.5;o(r,.86,.33,.41,K.Concrete,n5),o(r,.19,.157,.18,K.Steel,r5),o(r,-.3,.148,.073,K.LightGuide,0xe6cf9e);for(let e of[1.37,1.85])o(r,e,.11,.08,K.Steel,n5);for(let t=-54;t<30;t+=2)e.link(a(t,.98,r),a(t,1.87,r),.075,.075,K.Steel,n5)}for(let r of[-40.5,E_(t)*.5-.16,20.5]){let o=i-D(t);e.box(a(r,-o*.5-.8),1.42,o+.4,n*.77,K.Concrete,n5),e.link(a(r,-1.1,-n*.49),a(r,-1.1,n*.49),2.32,1.11,K.Concrete,n5)}for(let t=-n*.5+1.6;t<n*.5;t+=7)for(let n of[-6.5,6.5])e.link(a(n,-.85,t-.94),a(n,-.85,t+.94),.29,.076,K.Lamp,0xffd7a3),e.flare(a(n,-.94,t),0xffd9a8,3.8,.4)}function s5(e,t){if(t>=7800&&t<11600||t>=12636&&t<13272||t>=18144&&t<18732)return;let n=_e(t)-M.left,r=M.left+n/2,i=D(t);if(e.link([r,-.55,t],[r,-.55,t+12],n+.56,.93,K.Concrete,8883864,.43),i<5.6||t%60||t>=14640&&t<17580||t>19575&&t<19652)return;let a=t>=7640&&t<7800?5.8:r;e.box([a,-i*.5-1.6,t],3.7,i,3.1,K.Concrete,n5),e.box([r,-2.16,t],n-.39,1.47,3.1,K.Concrete,n5);for(let i of[-1,1])e.link([a,-4.98,t],[r+i*.37*n,-2.38,t],2.96,1.67,K.Concrete,n5),e.box([r+i*.32*n,-1.25,t],2.21,.61,2.35,K.Steel,r5)}function c5(e,t,n){let r=t5.get(t/M.segment);if(r)for(let t of r)a5(e,t);for(let[r,i,a]of M.cutCrossings)r>=t&&r<n&&o5(e,r,i,a);for(let r=t;r<n;r+=12)s5(e,r)}var l5={city:[`ВАСИЛЬЕВСКИЙ о-в`,`КАД-СЕВЕР`],port:[`наб. ОБВОДНОГО кан.`,`ВАСИЛЬЕВСКИЙ о-в`],island:[`наб. МАКАРОВА`,`КАД-СЕВЕР`],north:[`БОГАТЫРСКИЙ пр.`,`КАД-СЕВЕР`],ring:[`КАД-СЕВЕР`,`СКАНДИНАВИЯ`],forest:[`СКАНДИНАВИЯ`,`БЕЛООСТРОВ`],finish:[`СКАНДИНАВИЯ`,`ВЫБОРГ`]},Y={port:{at:2422,to:[`АВТОМОБИЛЬНАЯ ул.`,`3-й и 4-й р-ны ПОРТА`],ahead:`port`,distances:[1e3,250],bend:`loop`},blago:{at:4512,to:[`БЛАГОДАТНАЯ ул.`,`КУБИНСКАЯ ул.`],ahead:`port`,distances:[1e3,250]},vitebsk:{at:5114,to:[`ШМСД`,`ВИТЕБСКИЙ пр.`],ahead:`port`,distances:[500,100]},obvodny:{at:8860,to:[`наб. р. ЕКАТЕРИНГОФКИ`,`наб. ОБВОДНОГО кан.`],ahead:`city`,distances:[1e3,300]},skipper:{at:14305,to:[`ШКИПЕРСКИЙ проток`,`пр. КРУЗЕНШТЕРНА`],ahead:`island`,distances:[900,250],bend:`loop`},makarov:{at:17296,to:[`наб. МАКАРОВА`,`МОРСКАЯ наб.`],ahead:`north`,distances:[1800,500,150]},bogatyr:{at:M.laneDrops[0],to:[`БОГАТЫРСКИЙ пр.`,`ПЛАНЕРНАЯ ул.`],ahead:`ring`,distances:[1500,600,250]},shuvalov:{at:24510,to:[`ШУВАЛОВСКИЙ пр.`,`КАМЫШОВАЯ ул.`],ahead:`ring`,distances:[800,200]},east:{at:31051,to:[`КОМЕНДАНТСКИЙ пр.`,`ВЫБОРГСКОЕ ш.`],ahead:`forest`,distances:[1200,150],kad:!0},west:{at:31563,to:[`ЛЕВАШОВСКОЕ ш.`,`ПРИМОРСКОЕ ш.`],ahead:`forest`,distances:[400,150],bend:`loop`,kad:!0},newRoad:{at:M.laneDrops[1],to:[`НОВОЕ ш.`,`БЕЛООСТРОВСКОЕ ш.`],ahead:`finish`,distances:[1e3,150]},beloostrov:{at:Math.round(M.length),to:[`БЕЛООСТРОВ`,`ЗЕЛЕНОГОРСК`],ahead:`finish`,distances:[1500,250],bend:`fork`}},u5=Object.entries(Y),d5=(e,t)=>`exit-${e}-${t}`,f5={port:[Y.port.to[0],Y.port.at],obvodny:[Y.obvodny.to[1],Y.obvodny.at],skipper:[Y.skipper.to[0],Y.skipper.at],ring:[`КАД-СЕВЕР`,Y.east.at],bogatyr:[Y.bogatyr.to[0],Y.bogatyr.at],newRoad:[Y.newRoad.to[0],Y.newRoad.at],coast:[Y.beloostrov.to[0],Y.beloostrov.at],scandinavia:[l5.finish[0],Y.beloostrov.at]},p5=[[59,f5.port,f5.obvodny,f5.ring],[6356,f5.obvodny,f5.skipper,f5.ring],[20145,f5.bogatyr,f5.ring,f5.scandinavia],[26300,f5.ring,f5.newRoad,f5.scandinavia],[33711,f5.newRoad,f5.coast,f5.scandinavia]],m5=[696,1605,2540,3461,4675,5672,6685,7668,8671],h5=[35601,36598,37601,38603,39600,40603],g5=Array.from({length:45},(e,t)=>m5[t]??h5[t-35]??(t>40?40603+(t-40)*1e3:Math.round(8671+26930*(t-8)/27))),_5={" ":[4.1,``],".":[2.4,`M1.2 11.7V14`],"-":[6.8,`M.4 7H6.4`],0:[9.4,`M1.1 4.7V9.3Q1.1 13 4.7 13Q8.3 13 8.3 9.3V4.7Q8.3 1 4.7 1Q1.1 1 1.1 4.7Z`],1:[6.2,`M.8 4.6L4.8 1V14`],2:[9.6,`M1.1 4.8Q1.1 1 4.9 1Q8.4 1 8.4 4.1Q8.4 5.8 6.4 7.5L1 12.9H9.2`],3:[9.6,`M1.3 4Q1.6 1 4.8 1Q8.1 1 8.1 3.9Q8.1 6.7 5.1 6.7H3.5M5 6.7Q8.5 6.7 8.5 9.7Q8.5 13 4.8 13Q1.6 13 1 9.9`],4:[10.1,`M7.4 14V.8L1 9.9H10`],5:[9.7,`M8.8 1.1H2.1L1.7 6.6Q3 5.4 5.1 5.4Q8.5 5.4 8.5 9.2Q8.5 13 4.7 13Q1.8 13 1 10.2`],6:[9.8,`M8.2 3.4Q7.5 1 5.3 1Q1.2 1 1.2 7.8V9Q1.2 13 4.9 13Q8.6 13 8.6 9Q8.6 5.5 5.1 5.5Q1.2 5.5 1.2 9.2`],7:[9.4,`M.2 1.1H8.5L3.1 13.8`],8:[9.7,`M4.85 6.7C.6 6.7.6 1 4.85 1C9.1 1 9.1 6.7 4.85 6.7C0 6.7 0 13 4.85 13C9.7 13 9.7 6.7 4.85 6.7Z`],9:[9.8,`M1.6 10.6Q2.3 13 4.5 13Q8.6 13 8.6 6.2V5Q8.6 1 4.9 1Q1.2 1 1.2 5Q1.2 8.5 4.7 8.5Q8.6 8.5 8.6 4.8`],A:[10.8,`M1.1 14L5.1 1H5.7L9.7 14M2.4 9.6H8.4`],B:[9.8,`M1.2 7H5.2Q8.2 7 8.2 4Q8.2 1.1 5.2 1.1H1.2V12.9H5.5Q8.7 12.9 8.7 10Q8.7 7 5.2 7`],C:[10.2,`M9.1 4.9Q8.7 1 5.3 1Q1.1 1 1.1 6V8Q1.1 13 5.3 13Q8.9 13 9.1 9.2`],D:[10.2,`M1.2 12.9V1.1H4.4Q9 1.1 9 6V8Q9 12.9 4.4 12.9Z`],E:[9,`M8.7 1.1H1.2V12.9H8.9M1.2 6.8H7.8`],F:[9,`M8.8 1.1H1.2V14M1.2 6.9H7.8`],G:[10.4,`M9.1 4.5Q8.5 1 5.3 1Q1.1 1 1.1 6V8Q1.1 13 5.2 13Q9.1 13 9.1 9V7.4H5.2`],H:[10.3,`M1.2 0V14M9.1 0V14M1.2 6.8H9.1`],I:[2.5,`M1.25 0V14`],J:[8.9,`M7.6 0V9.6Q7.6 13 4.5 13Q1.1 13 1.1 9.3`],K:[10,`M1.2 0V14M1.3 8L9.1 .4M4.5 5L9.3 13.7`],L:[8.5,`M1.2 0V12.9H8.3`],M:[12.7,`M1.2 14V1L6.35 10.4L11.5 1V14`],N:[10.5,`M1.2 14V1L9.3 13V0`],O:[10.7,`M1.1 6V8Q1.1 13 5.35 13Q9.6 13 9.6 8V6Q9.6 1 5.35 1Q1.1 1 1.1 6Z`],P:[9.6,`M1.2 14V1.1H5Q8.5 1.1 8.5 4.6Q8.5 8.1 5 8.1H1.2`],R:[10,`M1.2 14V1.1H5.1Q8.7 1.1 8.7 4.6Q8.7 8 5.1 8H1.2M5 8L9 13.6`],S:[9.6,`M8.4 4.3Q8.1 1 4.7 1Q1.3 1 1.3 4C1.3 8 8.5 5.9 8.5 10Q8.5 13 4.9 13Q1.3 13 1.1 9.4`],T:[9.8,`M0 1.1H9.8M4.9 1.1V14`],U:[10.3,`M1.2 0V9Q1.2 13 5.15 13Q9.1 13 9.1 9V0`],V:[10.4,`M1.1 0L5.2 13L9.3 0`],W:[15,`M1.1 0L3.9 13L7.5 2L11.1 13L13.9 0`],X:[10.3,`M1 .5L9.3 13.5M1 13.5L9.3 .5`],Y:[10.1,`M1 .4L5.05 7.4L9.1 .4M5.05 7.4V14`],Z:[9.8,`M.8 1.1H8.7L1 12.9H9.2`],Б:[9.6,`M8.5 1.1H1.2V12.9H5Q8.5 12.9 8.5 9.4Q8.5 5.9 5 5.9H1.2`],Г:[8.5,`M1.2 14V1.1H8.5`],Д:[12.5,`M1.1 16.3V12.9H11.4V16.3M2.1 12.9Q3.8 8.2 3.8 1.1H9.4V12.9`],Ё:[9,`M8.7 1.1H1.2V12.9H8.9M1.2 6.8H7.8M2.2 -1.6V-3.6M7 -1.6V-3.6`],Ж:[15.6,`M1 .4L5.5 6.8L1 13.6M14.6 .4L10.1 6.8L14.6 13.6M5.5 6.8H10.1M7.8 0V14`],И:[10.5,`M1.2 0V13L9.3 1V14`],Й:[10.5,`M1.2 0V13L9.3 1V14M2.6 -3.4Q5.25 -.6 7.9 -3.4`],Л:[11.1,`M.1 13Q3.6 13 3.6 1.1H9.9V14`],П:[10.3,`M1.2 14V1.1H9.1V14`],У:[10.3,`M1 .4L5.45 9.1M9.3 .3L4.6 11Q3.5 13.8 1 12.9`],Ф:[14.5,`M7.25 0V14M7.25 2.7C-1 2.7 -1 11.3 7.25 11.3C15.5 11.3 15.5 2.7 7.25 2.7Z`],Ц:[12,`M1.2 0V12.9H10.9V16.3M9 0V12.9`],Ч:[10.2,`M1.2 0V4.3Q1.2 9.6 9 6.6M9 0V14`],Ш:[14.3,`M1.2 0V12.9H13.1V0M7.15 0V12.9`],Ы:[13.6,`M1.2 0V12.9H5Q8.5 12.9 8.5 9.4Q8.5 5.9 5 5.9H1.2M12.4 0V14`],Ь:[9.6,`M1.2 0V12.9H5Q8.5 12.9 8.5 9.4Q8.5 5.9 5 5.9H1.2`],Ю:[15.6,`M1.2 0V14M1.2 6.9H5.8M5.8 6V8Q5.8 13 10.1 13Q14.5 13 14.5 8V6Q14.5 1 10.1 1Q5.8 1 5.8 6Z`],Я:[10,`M8.8 14V1.1H4.9Q1.3 1.1 1.3 4.6Q1.3 8 4.9 8H8.8M5.5 8L1.1 13.6`]},v5={А:`A`,В:`B`,Е:`E`,З:`3`,К:`K`,М:`M`,Н:`H`,О:`O`,Р:`P`,С:`C`,Т:`T`,Х:`X`};function X(e,t,n,r,i,a,o,s=2.15,c=2.23,l=`center`){let u=Array.from(t,e=>{let t=e.toUpperCase(),[n,r]=_5[v5[t]??t],i=e===t?1:.73;return{width:n*i,d:r,size:i}}),d=u.reduce((e,t)=>e+t.width+s,-s),f=Math.min(a/14,o/d);e.save(),e.translate(r-d*f*(l===`left`?0:l===`right`?1:.5),i-a*.5),e.scale(f,a/14),e.lineWidth=c,e.lineJoin=`round`,e.strokeStyle=n;for(let{d:t,size:n,width:r}of u)e.save(),e.translate(0,14*(1-n)),e.scale(n,n),e.stroke(new Path2D(t)),e.restore(),e.translate(r+s,0);e.restore()}var y5=`#00764e`,b5=`#104fa5`,Z=`#f6f7ee`,x5=`#0c1318`,S5=`#ed2824`,C5=`#ffac2d`,w5=`#0b1014`;function T5(e,t,n,r,i,a,o,s,c=3){e.beginPath(),e.roundRect(t,n,r,i,a),e.fillStyle=o,e.fill(),s&&(e.strokeStyle=s,e.lineWidth=c,e.stroke())}function E5(e,t,n){e.fillStyle=n,e.fill(new Path2D(t))}function e7(e,t,n,r=y5){T5(e,0,0,t,n,7,`#a4a9a4`),T5(e,2,2,t-4,n-4,9,r),T5(e,8,8,t-16,n-16,15,r,Z,5.6)}function t7(e,t,n,r,i=Z,a=0){e.save(),e.translate(t,n),e.rotate(a),e.scale(r/100,r/100),E5(e,`M-6 50V-17L-23 -7V-19L0 -50L23 -19V-7L6 -17V50Z`,i),e.restore()}function n7(e,t,n,r,i=b5){T5(e,t-64,n-32,128,64,7,i,Z,3),X(e,r,Z,t,n,40,107,1.9)}function r7(e,t){let[n,r]=l5[t];e7(e,720,240),t7(e,70,120,164);let i=t===`city`||t===`north`||t===`island`||t===`port`,a=t===`ring`?`А-118`:i?``:`Е18`,o=i&&t!==`port`?`А-118`:t===`ring`?`Е18`:``;a&&n7(e,193,71,a,a===`Е18`?y5:b5),o&&n7(e,193,172,o,o===`Е18`?y5:b5);let s=a?277:133,c=o?277:133;X(e,n,Z,(s+682)/2,72,65,682-s),X(e,r,Z,(c+682)/2,172,57,682-c)}function i7(e,t,n){let r=Y[t],[i,a]=r.to,o=`kad`in r,s=n<=300,c=`bend`in r&&r.bend===`loop`?430:452,l=24+c/2;e7(e,616,240),o?(n7(e,99,62,`А-118`),X(e,`КАД`,Z,244,62,54,132),X(e,n+` м`,Z,392,62,36,117),t===`west`&&T5(e,27,105,c-2,49,6,b5,Z,2),X(e,i,Z,l,130,39,c-30,2,2.1),X(e,a,Z,l,190,41,c-22)):(s&&t!==`vitebsk`&&t!==`beloostrov`?X(e,i,Z,l,87,i.length>16?54:64,c-3,1.97,2.41):(X(e,i,Z,l,58,51,c-4,2.06,2.31),X(e,a,Z,l,127,43,c-8,2.06)),X(e,n+` м`,Z,l,193,44,248)),function(e,t){t===`loop`?E5(e,`M526 207V113Q526 67 560 67Q596 67 596 104Q596 142 554 142H503L517 158H505L473 133L505 108H517L503 123H554Q577 123 577 104Q577 86 560 86Q544 86 544 113V207Z`,Z):t===`fork`?t7(e,542,119,150,Z,.54):E5(e,`M499 205V158Q499 124 526 97L544 79L514 81L529 65L587 44L567 103L549 121L552 94L539 109Q519 130 519 159V205Z`,Z)}(e,`bend`in r?r.bend:void 0)}function a7(e,t,n){T5(e,0,0,768,168,4,`#59636a`),T5(e,4,4,760,160,1,`#0c1012`,`#232b2e`,5),X(e,t,C5,384,50,45,710,2.7,2.05),X(e,n,C5,384,117,47,710,2.7,2.05)}function o7(e,t,n=!1){n&&T5(e,0,0,192,192,7,w5,`#414b52`,6);function r(t,n){e.beginPath(),e.arc(96,96,t,0,Math.PI*2),e.fillStyle=n,e.fill()}n||r(96,`#aab3b4`),r(n?87:93,S5),r(n?73:76,n?w5:Z),X(e,``+t,n?Z:x5,96,96,n?83:78,t>99?127:115,n?2.16:1.75,n?2.06:2.35)}function s7(e,t=!1){T5(e,0,0,192,192,7,`#091112`,`#444950`,6),t?E5(e,`M164 14H135L46 104V52L16 82V176H110L140 146H88L178 57V14Z`,`#ffe339`):E5(e,`M80 32H112V116L159 83V122L96 163L33 122V83L80 116Z`,`#4ffe48`)}function c7(e,t){return[448,130,n=>{e7(n,448,130,b5),X(n,e,Z,224,43,38,406),X(n,t,Z,224,94,31,406)}]}function l7(e,t){e7(e,160,114,b5),X(e,``+t,Z,80,57,65,112)}function u7(e,t){e7(e,616,240);let[n,...r]=p5[t];for(let[t,[i,a]]of r.entries()){let r=55+t*65;X(e,i,Z,32,r,42,452,2,2.2,`left`),X(e,String(Math.round((a-n)/1e3)),Z,581,r,42,73,2,2.2,`right`)}}var d7={interchange:[1e3,390,function(e){e7(e,1e3,390),E5(e,`M482 367V107L464 121V106L491 68L518 106V121L500 107V367ZM499 299Q500 242 572 242V224L618 251L572 278V260Q516 260 500 322Z`,Z),E5(e,`M499 162Q513 97 559 97C629 97 629 200 559 200H442V220L392 190L442 162V182H559C604 182 604 115 559 115Q518 115 500 179Z`,Z),n7(e,376,53,`Е18`,y5),X(e,`СКАНДИНАВИЯ`,Z,732,53,43,398),T5(e,26,92,345,53,4,b5,Z,2),X(e,`ЛЕВАШОВСКОЕ ш.`,Z,199,119,34,315),X(e,`КАД`,Z,198,193,52,170),X(e,`ПРИМОРСКОЕ ш.`,Z,198,253,38,330),X(e,`КАД`,Z,794,181,52,159),X(e,`КОМЕНДАНТСКИЙ пр.`,Z,796,246,39,340),X(e,`ВЫБОРГСКОЕ ш.`,Z,796,307,37,335),X(e,`300 м`,Z,390,339,39,135)}],dipped:[768,168,e=>a7(e,`ТОННЕЛЬ  200 м`,`БЛИЖНИЙ СВЕТ`)],spacing:[768,168,e=>a7(e,`СОБЛЮДАЙТЕ`,`ДИСТАНЦИЮ`)],rain:[768,168,e=>a7(e,`ВНИМАНИЕ`,`МОКРАЯ ДОРОГА`)],payment:[768,168,e=>a7(e,`ПУНКТ ОПЛАТЫ`,`500 м`)],speed40:[192,192,e=>o7(e,40)],speed60:[192,192,e=>o7(e,60)],speed80:[192,192,e=>o7(e,80)],speed90:[192,192,e=>o7(e,90)],speed100:[192,192,e=>o7(e,100)],speed110:[192,192,e=>o7(e,110)],led90:[192,192,e=>o7(e,90,!0)],led110:[192,192,e=>o7(e,110,!0)],open:[192,192,e=>s7(e)],taper:[192,192,e=>s7(e,!0)],down:[192,90,function(e){T5(e,0,0,192,90,4,Z,x5,4),E5(e,`M80 4H112V47L169 20V43L96 85L23 43V20L80 47Z`,x5)}],straight:[192,192,e=>{e7(e,192,192,b5),t7(e,96,96,132)}],fork:[192,192,e=>{e7(e,192,192,b5),E5(e,`M44 162V115Q44 90 61 74L90 47L66 48L85 30L148 23L130 80L109 96L113 69L83 97Q73 106 73 120V162Z`,Z)}],merge:[192,192,function(e){e7(e,192,192,b5),t7(e,55,96,125),E5(e,`M141 159V133Q141 120 132 112L99 80V98L87 86L86 49L123 57L136 70L113 67L145 101Q157 112 157 133V159Z`,Z)}],tunnel:[192,192,function(e){e7(e,192,192,b5),T5(e,21,21,150,150,2,Z),E5(e,`M31 146V98A65 65 0 0 1 161 98V146H144V98A48 48 0 0 0 48 98V146Z`,x5),E5(e,`M55 146V99A41 41 0 0 1 137 99V146H118L105 105H100L106 146H86L92 105H87L74 146Z`,x5)}],motorway:[160,240,function(e){e7(e,160,240),E5(e,`M23 214L63 26H70L56 214ZM137 214L97 26H90L104 214ZM16 102H144V120H16ZM23 120H31V145H23ZM129 120H137V145H129Z`,Z),e.fillStyle=y5,e.fillRect(38,120,84,5)}],transponder:[240,200,function(e){T5(e,0,0,240,200,7,`#029f86`,x5,9),E5(e,`M44 145V118L54 105L41 99V91H61L73 76Q82 68 119 68Q145 68 153 76L166 91H185V99L172 105L182 118V145H174V171Q174 179 158 179H152V151H73V171Q73 179 56 179H51V145Z`,x5),E5(e,`M68 104L82 82Q113 73 145 82L157 104ZM56 114Q76 115 79 127H59ZM170 114Q150 115 147 127H167ZM88 141H138V151H88Z`,`#06ad94`),e.lineWidth=7,e.strokeStyle=x5;for(let t of[26,44,62])e.beginPath(),e.arc(146,81,t,-Math.PI*.5,-.05),e.stroke()}],cash:[294,200,function(e){T5(e,0,0,294,200,7,`#ffb515`,x5,9),E5(e,`M20 32H68V94H20ZM74 32H129Q139 32 148 45L165 69L147 81L140 69Q143 96 129 98L109 72L103 74L115 91L102 100L87 77Q76 68 74 61Z`,x5),E5(e,`M76 78L133 51L210 121L158 175ZM108 80L154 158L183 129L130 65Z`,x5),e.save(),e.translate(142,111),e.rotate(-.64),T5(e,-29,-51,58,102,2,`#ffb515`,x5,5),e.strokeStyle=x5,e.lineWidth=5,e.beginPath(),e.arc(0,0,15,0,Math.PI*2),e.stroke(),e.restore(),e.fillStyle=x5;for(let[t,n,r]of[[52,156,.22],[68,134,.35]])e.beginPath(),e.ellipse(t,n,36,19,r,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(t,n-4,29,12,r,0,Math.PI*2),e.fillStyle=`#ffb515`,e.fill(),e.fillStyle=x5;t7(e,240,96,83,x5,.74)}],ekaterin:[448,130,e=>{e7(e,448,130,b5),X(e,`р. ЕКАТЕРИНГОФКА`,Z,224,65,52,401)}],ship:c7(`КОРАБЕЛЬНЫЙ`,`ФАРВАТЕР`),petro:c7(`ПЕТРОВСКИЙ`,`ФАРВАТЕР`),smolenka:c7(`р. СМОЛЕНКА`,`SMOLENKA`),kamenka:c7(`р. КАМЕНКА`,`KAMENKA`),black:c7(`р. ЧЁРНАЯ`,`CHYORNAYA`),sestra:c7(`р. СЕСТРА`,`SESTRA`)};function f7(){let e=2048,t=[];function n(e,[n,r,i],a){t.push({name:e,w:Math.ceil(n*a),h:Math.ceil(r*a),draw:i,scale:a})}for(let e of Object.keys(d7))n(e,d7[e],.68);for(let e of Object.keys(l5))n(e,[720,240,t=>r7(t,e)],.65);for(let[e,t]of u5)for(let r of t.distances)n(d5(e,r),[616,240,t=>i7(t,e,r)],.65);for(let e of g5.keys())n(`km${e}`,[160,114,t=>l7(t,e)],.43);for(let e of p5.keys())n(`list${e}`,[616,240,t=>u7(t,e)],.52);t.sort((e,t)=>t.h-e.h||t.w-e.w);let r=document.createElement(`canvas`);r.width=r.height=e;let i=r.getContext(`2d`,{alpha:!1});i.fillStyle=`#19242a`,i.fillRect(0,0,e,e);let a={},o=[],s=0;for(let{name:n,w:r,h:c,draw:l,scale:u}of t){let t=o.find(t=>c<=t.h&&t.x+r+8<=e);if(!t&&(t={x:0,y:s,h:c},o.push(t),(s+=c+8)>e))throw Error(`Sign atlas overflow at `+n);let d=t.x+4,f=t.y+4;t.x+=r+8,i.save(),i.translate(d,f),i.scale(u,u),l(i),i.restore(),a[n]=new I((d+.5)/e,1-(f+c-.5)/e,(r-1)/e,(c-1)/e)}let c=new ir(r);return c.name=`ЗСД · дорожные указатели`,c.colorSpace=ur,c.anisotropy=4,{texture:re(c),rects:a}}var p7=function(e){return e[e.Zinc=0]=`Zinc`,e[e.Concrete=1]=`Concrete`,e[e.Lamp=2]=`Lamp`,e}({}),m7=function(e){return e[e.Reflective=0]=`Reflective`,e[e.Circle=1]=`Circle`,e[e.Illuminated=2]=`Illuminated`,e[e.Matrix=3]=`Matrix`,e[e.Signal=4]=`Signal`,e}({}),h7=`
  attribute vec4 info; // road station, cross-section X, height and surface type
  varying vec3 vWorld,vNormal;
  varying vec4 vInfo;
  varying vec2 vUV;
  varying vec2 vRight;
  void projectSign(){
    vec4 p=instanceMatrix*vec4(position,1.);
    vWorld=p.xyz;
    vNormal=normalize(mat3(instanceMatrix)*normal);
    vInfo=info;
    vec2 back=normalize(instanceMatrix[2].xz);
    vRight=vec2(back.y,-back.x);
    vec3 local=p.xyz-instanceMatrix[3].xyz;
    vInfo.xyz+=vec3(-dot(local.xz,back),dot(local.xz,vRight),local.y);
    vUV=uv;
    // Keep view and projection transforms separate for depth precision on long runs.
    gl_Position=projectionMatrix*(viewMatrix*p);
  }
`,g7=n_+`
  varying vec3 vWorld,vNormal;
  varying vec4 vInfo;
  varying vec2 vUV;
  varying vec2 vRight;
  vec3 illumination(vec3 base,vec3 normal,float gloss){
    float tunnel=tube(vInfo.x);
    float spacing=mix(36.,12.,tunnel);
    float dz=mod(vInfo.x+spacing*.5,spacing)-spacing*.5;
    vec2 pair=lampPair(edgeLanes(vInfo.x),tunnel);
    float x=mix(pair.x,pair.y,step(.5*(pair.x+pair.y),vInfo.y));
    vec3 lamp=vec3(x-vInfo.y,mix(9.,5.2,tunnel)-vInfo.z,dz);
    float power=mix(62.,17.,tunnel)/(16.+dot(lamp,lamp));
    lamp.xz=mat2(vRight,vec2(-vRight.y,vRight.x))*lamp.xz;
    vec3 L=normalize(lamp);
    vec3 V=normalize(cameraPosition-vWorld);
    float beam=beamAt(vWorld);
    vec3 fill=(vec3(.11,.16,.25)+vec3(.78,.89,1.)*(1.-uWeather.x))*(1.-.73*tunnel);
    vec3 diffuse=fill*(.72+.28*normal.y)+vec3(.85,.91,1.)*beam;
    vec3 tint=fixtureBlend(vInfo.x,tunnel);
    diffuse+=tint*power*(.35+.65*sat(dot(normal,L)));
    float spec=pow(sat(dot(normal,normalize(L+V))),32.)*power;
    float fres=pow(1.-sat(dot(V,normal)),3.);
    vec3 reflections=tint*spec*.67+vec3(.069,.085,.101)*fres;
    return base*diffuse+reflections*gloss;
  }
`,_7=`
  gl_FragColor=vec4(fogged(rgb,length(cameraPosition-vWorld)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function v7(e){return new L({uniforms:{...e.uniforms},vertexShader:h7+`
      varying vec3 tint;
      void main(){projectSign();tint=instanceColor;}`,fragmentShader:g7+`
      varying vec3 tint;
      void main(){
        vec3 rgb;
        if(vInfo.w>1.5)rgb=tint*mix(1.7,4.2,uWeather.x);
        else {
          rgb=illumination(tint,vNormal,vInfo.w<.5?1.:.09);
          float seam=min(min(vUV.x,1.-vUV.x),min(vUV.y,1.-vUV.y));
          rgb*=.86+.14*smoothstep(0.,.05,seam);
          if(vInfo.w>.5)rgb*=.63+.37*vUV.y;
        }
        ${_7}
      }`})}function y7(e,t){return new L({side:2,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-1,uniforms:{...e.uniforms,atlas:{value:t}},vertexShader:h7+`
      attribute vec4 sheet;
      varying vec4 vSheet;
      void main(){projectSign();vSheet=sheet;}`,fragmentShader:g7+`
      uniform sampler2D atlas;
      varying vec4 vSheet;
      // Suppress LED moiré when the projected pitch approaches one pixel.
      float led(vec2 cells){
        vec2 st=vUV*cells;
        float aa=length(fwidth(st));
        float r=length(fract(st)-.5);
        float mask=1.-smoothstep(.31-aa*.28,.42+aa*.28,r);
        return mix(1.54*mask+.20,1.,smoothstep(.27,.97,aa));
      }
      void main(){
        int film=int(vInfo.w+.5);
        if(film==1 && distance(vUV,vec2(.5))>.5)discard;
        vec3 ink=texture2D(atlas,vSheet.xy+vUV*vSheet.zw,-.46).rgb;
        vec3 rgb;
        if(!gl_FrontFacing){
          rgb=illumination(vec3(.29,.335,.37),-vNormal,.74);
        } else if(film>=3){
          vec2 cells=film==3?vec2(166.,36.):vec2(26.,26.);
          // Keep the white digits open after bloom at 720p. Their red ring
          // and the coloured arrows can sustain a stronger LED response.
          float gain=film==3?1.65:mix(2.37,1.14,smoothstep(.15,.80,ink.b));
          float bright=smoothstep(.04,.18,max(ink.r,ink.g));
          float glass=.008+.017*vUV.y*vUV.y;
          rgb=ink*mix(.63,gain*led(cells),bright)+vec3(.69,.85,1.)*glass;
        } else {
          float beam=beamAt(vWorld);
          float night=uWeather.x;
          float d=distance(vWorld,cameraPosition);
          float facing=sat(dot(normalize(cameraPosition-vWorld),vNormal));
          // Glass beads mainly return light towards the source.
          float retro=smoothstep(.33,.96,facing)*step(.5,uDriver.w)/(1.+.00024*d*d);
          vec3 level=mix(vec3(.94,.99,1.03),vec3(.24,.30,.39),night);
          level+=vec3(.85,.91,1.)*(.39*retro+1.44*beam);
          if(film==2) {
            // Fixed light bars mounted in pairs, above the sign on short outriggers.
            float dy=1.05-vUV.y;
            float dx=abs(fract(vUV.x*2.)-.5);
            float light=.95/(1.+dy*dy*3.1+dx*dx*9.2);
            level+=vec3(1.,.959,.86)*light*(.55+.45*night);
            level*=1.-night*.21;
            float line=abs(fract(vUV.y*5.+.5)-.5);
            float edge=fwidth(vUV.y)*5.;
            level*=1.-.16*(1.-smoothstep(0.,.004+edge,line))*(1.-smoothstep(.02,.09,edge));
            level*=.97+.052*noise1(floor(vUV.y*5.+.5)+vInfo.y);
          }
          rgb=ink*level;
        }
        ${_7}
      }`})}var b7=0x9ca7ad,x7=0xb9c2c8,Q=7897994,S7=4410709,C7=1280,w7=48,T7=new F(0,0,1),E7=e=>new U(new Float32Array(e*4),4).setUsage(P),e9=class{group=new Tt;atlas=f7();boxes;signs;boxesInfo=E7(C7);signsInfo=E7(w7);uvRect=E7(w7);basis=new H;matrix=new H;point=new F;scale=new F;rotation=new St;euler=new sn;color=new V;s=0;left=0;right=0;lanes=4;constructor(e){this.group.name=`ЗСД · порталы и знаки`;let t=new lr;t.setAttribute(`info`,this.boxesInfo),this.boxes=new en(t,v7(e),C7),this.boxes.setColorAt(0,this.color),this.boxes.instanceColor.setUsage(P),this.boxes.name=`Опоры и фермы`;let n=new pn;n.setAttribute(`info`,this.signsInfo),n.setAttribute(`sheet`,this.uvRect),this.signs=new en(n,y7(e,this.atlas.texture),w7),this.signs.name=`Лицевые панели`;for(let e of[this.boxes,this.signs])e.instanceMatrix.setUsage(P),e.count=0,this.group.add(e)}clear(){this.signs.count=this.boxes.count=0}finish(){for(let e of[this.boxes,this.signs])e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere();this.boxes.instanceColor.needsUpdate=!0,this.boxesInfo.needsUpdate=this.signsInfo.needsUpdate=this.uvRect.needsUpdate=!0}dispose(){this.group.removeFromParent();for(let e of[this.boxes,this.signs])e.dispose(),e.geometry.dispose(),e.material.dispose();this.atlas.texture.dispose()}station(e){let t=k(e);this.basis.makeRotationY(-t.yaw).setPosition(t.x,t.y,t.z),this.s=e,this.left=Ce(e)-.5,this.right=_e(e)+.5,this.lanes=ct(e)}box(e,t,n,r,i,a,o=b7,s=0,c=0,l=p7.Zinc){let u=this.boxes.count++;if(u>=C7)throw Error(`Road sign structure capacity exceeded`);c?this.rotation.setFromEuler(this.euler.set(c,0,s)):this.rotation.setFromAxisAngle(T7,s),this.matrix.compose(this.point.set(e,t,n),this.rotation,this.scale.set(r,i,a)),this.boxes.setMatrixAt(u,this.matrix.premultiply(this.basis)),this.boxes.setColorAt(u,this.color.setHex(o)),this.boxesInfo.setXYZW(u,this.s,e,t,l)}face(e,t,n,r,i,a,o){let s=this.signs.count++;if(s>=w7)throw Error(`Road sign panel capacity exceeded`);this.matrix.makeScale(i,a,1).setPosition(t,n,r),this.signs.setMatrixAt(s,this.matrix.premultiply(this.basis)),this.signsInfo.setXYZW(s,this.s,t,n,o);let c=this.atlas.rects[e];this.uvRect.setXYZW(s,c.x,c.y,c.z,c.w)}pier(e,t){this.box(e,.65,0,.7,1.3,1.46,0xa39e94,0,0,p7.Concrete),this.box(e,1.32,0,.66,.08,1.39,S7);for(let n of[-.42,.42]){this.box(e,1.4,n,.47,.12,.49,Q),this.box(e,(t+1.45)/2,n,.24,t-1.45,.24,x7);for(let t of[-.18,.18])this.box(e+t,1.48,n,.055,.09,.072,S7)}let n=(t-1.52)/4;for(let t=0;t<4;t++){let r=1.5+n*t;this.box(e,r,0,.153,.12,.85,Q),this.box(e,r+n*.5,0,.105,Math.hypot(n,.82),.083,b7,0,(t%2?1:-1)*Math.atan2(.82,n))}this.box(e,t,0,.3,.108,1.16,Q)}truss(e,t=!1,n=!1){let r=e+(n?.87:1.28),i=this.right,a=t?i-8.28:this.left;t||this.pier(a,r),this.pier(i,r);let o=Math.ceil((i-a)/1.57),s=(i-a)/o,c=Math.hypot(r-e,s),l=Math.atan2(r-e,s);for(let t of[-.42,.42]){this.box((a+i)*.5,e,t,i-a+.34,.15,.15,Q),this.box((a+i)*.5,r,t,i-a+.34,.13,.14,x7);for(let n=0;n<o;n++)this.box(a+s*(n+.5),(e+r)*.5,t,c,.09,.09,b7,(n%2?-1:1)*l),n>0&&n%2==0&&this.box(a+s*n,(e+r)*.5,t,.076,r-e,.089,Q)}for(let t=0;t<=o;t+=2){let n=a+s*t;this.box(n,r,0,.1,.118,.89,b7),this.box(n,e,0,.1,.116,.89,Q)}if(t&&this.box(a,(r+e)*.5,0,.11,r-e,1.01,Q),!n){for(let t of[-.26,.26])this.box(i+.24,(e+2.55)/2,t,.046,e-.5,.055,b7);for(let t=1.86;t<e+.7;t+=.32)this.box(i+.23,t,0,.043,.031,.54,x7);for(let t of[2.4,e-.13])this.box(i+.174,t,0,.2,.08,.8,Q);this.box((a+i)*.5,e-.03,-.33,i-a,.095,1.01,S7),this.box((a+i)*.5,e+.05,-.86,i-a,.185,.054,Q);for(let t of[.58,1.1])this.box((a+i)*.5,e+t,-.86,i-a,.042,.042,x7);for(let t=0;t<=o;t+=2)this.box(a+s*t,e+.57,-.86,.047,1.14,.047,b7)}}board(e,t,n,r){let i=5.47+r*.5;this.box(t,i,.682,n,r,.115,Q),this.face(e,t,i,.754,n,r,m7.Illuminated);for(let e=1;e<=4;e++)this.box(t,i+r*(e*.2-.5),.604,n-.14,.052,.075,x7);for(let e of[-.42,-.25,.25,.42]){let a=t+e*n;if(this.box(a,i,.55,.09,r-.08,.11,b7),Math.abs(e)>.3)continue;let o=i+r*.5;this.box(a,o,.55,.09,.19,.09,Q),this.box(a,o+.077,1.06,.067,.067,1.09,S7),this.box(a,o-.026,1.59,1.02,.185,.28,Q,0,-.28),this.box(a,o-.116,1.617,.91,.022,.2,0xfff4e3,0,-.28,p7.Lamp)}}portal(e,t){this.truss(5.85);let n=this.right-this.left,r=Math.min(n*.5-.42,10.05),i=(this.left+this.right)*.5,a=Math.max(6.32,r),o=i+(this.lanes>2?-.12:-.29),s=this.lanes>2?3.21:2.6;this.board(e,(i-a+o-.13)/2,a+o-i-.13,s),this.board(t,(i+a+o+.13)/2,a+i-o-.13,s)}cantilever(e){this.truss(5.82,!0),this.board(e,this.right-4.33,7.86,2.88)}interchange(){this.truss(5.89),this.board(`interchange`,(this.left+this.right)/2,11.44,4.45)}display(e,t,n,r,i,a){this.box(t,n,r-.172,i+.064,a+.064,.32,S7),this.box(t,n+a*.5+.013,r+.094,i+.14,.051,.23,Q),this.face(e,t,n,r,i,a,a<i*.51?m7.Matrix:m7.Signal)}message(e,t=!1){this.truss(6.17);let n=(this.left+this.right)/2;this.display(e,n,6.91,.854,9.12,2);for(let e of[-3.6,-1.2,1.2,3.6])this.box(n+e,6.91,.51,.15,2.02,.12,Q);if(t)for(let e of[-1,1])this.display(`led90`,n+6.25*e,6.91,.854,1.64,1.64)}tunnel(e){e?this.box(.3,5.62,0,17.92,.17,.23,Q):this.truss(5.85,!1,!0);for(let t of c)e?(this.box(t,5.52,0,.96,.16,.41,Q),this.display(`open`,t,5.09,.164,.76,.76)):this.display(`open`,t,6.26,.854,1.3,1.3)}speeds(e,t=!1){let n=this.right-this.left,r=(this.left+this.right)/2,i=5.55,a=7.95;for(let e of[-1,1]){let t=r+e*n/2;this.pier(t,a);for(let n of[-.42,.42])this.box(t-e*.95,6.75,n,Math.hypot(1.9,2.4000000000000004),.155,.155,x7,-e*Math.atan2(2.4000000000000004,1.9));this.box(t-e*1.35,6.63,-.21,.86,1.6,.6,Q),this.box(t-e*1.35,6.63,.105,.76,1.47,.07,x7)}for(let e of[-.42,.42])this.box(r,i,e,n+.27,.192,.197,b7),this.box(r,a,e,n+.27,.159,.178,x7);this.box(r,5.52,-.52,n,.08,1.23,Q);for(let e of[.55,1.1])this.box(r,i+e,-1.1,n,.061,.061,b7);let o=this.lanes+Number(pt(this.s)>.95);for(let n=0;n<o;n++){let r=c[0]+n*M.laneWidth;for(let e of[-.82,.82])this.box(r+e,6.77,.41,.095,2.43,.1,x7),this.box(r+e,6.13,-1.1,.052,1.15,.052,b7),this.box(r+e,a,0,.1,.132,.87,Q);t&&n>=this.lanes-1?this.display(`taper`,r,6.76,.827,1.44,1.44):(this.display(e===90?`led90`:`led110`,r,7.05,.827,1.47,1.47),this.box(r,5.953,.673,1.24,.586,.09,Q),this.face(`down`,r,5.953,.735,1.22,.57,m7.Reflective))}this.camera(this.left+1.12,8.290000000000001,.2)}camera(e,t,n){this.box(e,t-.205,n,.087,.374,.076,S7),this.box(e,t,n,.39,.272,.62,x7,0,.2),this.box(e,t+.122,n+.074,.41,.04,.77,b7,0,.2),this.box(e,t-.058,n+.31,.34,.19,.037,1383207,0,.2),this.box(e-.061,t-.07,n+.34,.131,.126,.039,3556441,0,.2),this.box(e-.061,t-.073,n+.367,.097,.097,.016,593171,0,.2)}directions(){this.truss(5.85,!1,!0);let e=this.lanes+Number(pt(this.s)>.95);for(let t=0;t<e;t++){let n=c[0]+t*M.laneWidth;this.box(n,6.42,.545,1.49,1.49,.084,Q),this.face(t===e-1?`fork`:`straight`,n,6.42,.61,1.48,1.48,m7.Reflective)}}reader(){this.truss(5.84,!1,!0);let e=(this.left+this.right)*.5;this.box(e,5.99,-.48,this.right-this.left,.08,.72,S7),this.box(e,6.24,.533,this.right-this.left,.13,.125,Q);for(let e=0;e<this.lanes;e++){let t=c[e];this.box(t,6.57,.79,.087,.091,.65,b7),this.box(t,6.455,1.025,.56,.37,.11,S7,0,.62),this.box(t,6.402,1.102,.503,.31,.095,0xf4f3e7,0,.62),this.camera(t-.79,6.069,.895),this.box(t-.79,5.836,.733,.383,.098,.64,b7),this.box(t+.74,6.113,.822,.381,.46,.54,x7,0,.23),this.box(t+.74,6.052,1.094,.316,.38,.045,2758682,0,.23),this.box(t+.74,5.835,.8,.39,.091,.62,Q)}this.box(this.right-.72,6.31,.26,.81,1.3,.793,b7),this.box(this.right-.72,6.31,.69,.74,1.195,.089,x7),this.box(this.right-.47,6.31,.757,.052,.224,.042,S7)}payment(e=!1){e||this.truss(5.87,!1,!0);let t=e?6.7:6.55,n=e?0:.727,r=e?1.76:2.118;for(let i=0;i<this.lanes;i++){let a=c[i],o=!e&&i===this.lanes-1,s=e?2.13:o?3.098:2.538;if(!e)for(let e of[-1,1])this.box(a+e*.57,t,.552,.1,2.08,.1,Q);this.box(a,t,n-.077,s+.042,r+.042,.11,S7),this.face(o?`cash`:`transponder`,a,t,n,s,r,m7.Reflective)}if(e){let e=c[this.lanes-1]+M.laneWidth*.5+1.1,i=this.s<1e4?6:this.s<36e3?4:3;for(let a=0;a<i;a++){let i=e+4.68*(a+.5);this.box(i,t,n-.077,2.7,r+.042,.11,S7),this.face(`cash`,i,t,n,2.65,r,m7.Reflective)}}}roadside(e,t=1){let n=e.startsWith(`speed`),r=e.startsWith(`km`),i=e===`motorway`,a=!(n||r||i||e===`merge`||e===`tunnel`),o=e===`ship`||e===`petro`,s=o?3.63:a?3.49:r?.78:n?1.26:1.38,c=o?1.32:a?1.01:r?.56:i?2.07:s,l=(t<0?this.left:this.right)-t*(o?.09:.245),u=a?3.48:r?2.24:i?3.28:3.01,d=u+c*.25;this.box(l,d*.5,0,.098,d,.099,x7),this.box(l,.65,0,.195,1.3,.19,Q);for(let e of[-.225,.225])this.box(l,u+c*e,.075,s*.73,.055,.062,Q);n||this.box(l,u,.129,s,c,.04,Q),this.face(e,l,u,.164,s,c,n?m7.Circle:m7.Reflective)}restriction(e){this.roadside(e,-1),this.roadside(e,1)}},[t9,n9]=M.tunnels[0],r9=[[205,e=>e.roadside(`merge`)],[741,e=>e.roadside(`motorway`)],[844,e=>e.restriction(`speed110`)],[1343,e=>e.roadside(`merge`)],[1526,e=>e.reader()],[3409,e=>e.roadside(`merge`)],[3804,e=>e.restriction(`speed100`)],[3915,e=>e.restriction(`speed80`)],[4011,e=>e.restriction(`speed60`)],[4116,e=>e.restriction(`speed40`)],[5280,e=>e.roadside(`motorway`)],[5985,e=>e.roadside(`merge`)],[6099,e=>e.restriction(`speed110`)],[7141,(e,t)=>e.message(t?`rain`:`spacing`)],[8906,e=>e.restriction(`speed90`)],[8960,e=>e.roadside(`ekaterin`)],[9880,e=>e.roadside(`merge`)],[10303,e=>e.speeds(90)],[11508,(e,t)=>e.message(t?`rain`:`spacing`)],[12574,e=>e.roadside(`ship`)],[Y.skipper.at-64,e=>e.directions()],[14784,e=>e.roadside(`merge`)],[15743,e=>e.speeds(90)],[t9-200,e=>e.message(`dipped`,!0)],[t9-127,e=>e.roadside(`smolenka`)],[t9-64,e=>e.roadside(`tunnel`)],[t9-23,e=>e.tunnel(!1)],[t9+66,e=>e.tunnel(!0)],[t9+162,e=>e.tunnel(!0)],[n9-36,e=>e.tunnel(!0)],[Y.makarov.at-76,e=>e.directions()],[M.launch+28,e=>e.roadside(`petro`)],[18045,e=>e.roadside(`merge`)],[19027,e=>e.speeds(90)],[21325,e=>e.restriction(`speed110`)],[21429,e=>e.roadside(`merge`)],[22204,e=>e.speeds(110,!0)],[23569,e=>e.roadside(`merge`)],[Y.shuvalov.at-84,e=>e.directions()],[25880,e=>e.roadside(`merge`)],[27435,e=>e.speeds(110)],[27715,e=>e.roadside(`kamenka`)],[28824,(e,t)=>e.message(t?`rain`:`spacing`)],[29995,e=>e.restriction(`speed100`)],[30083,e=>e.restriction(`speed80`)],[30165,e=>e.restriction(`speed60`)],[30224,e=>e.restriction(`speed40`)],[30649,e=>e.roadside(`motorway`)],[Y.east.at-300,e=>e.interchange()],[32574,e=>e.roadside(`merge`)],[33070,e=>e.speeds(110)],[34942,(e,t)=>e.message(t?`rain`:`spacing`)],[36797,e=>e.roadside(`merge`)],[37523,e=>e.speeds(110)],[37982,e=>e.roadside(`black`)],[40146,e=>e.restriction(`speed100`)],[40236,e=>e.restriction(`speed80`)],[40348,e=>e.restriction(`speed60`)],[40450,e=>e.restriction(`speed40`)],[Y.newRoad.at-83,e=>e.directions()],[40883,e=>e.roadside(`motorway`)],[41671,e=>e.restriction(`speed110`)],[44684,e=>e.roadside(`sestra`)],[Y.beloostrov.at-85,e=>e.directions()]];for(let[e,t]of u5)for(let n of t.distances){let r=d5(e,n),i=n===t.distances[0]||e===`beloostrov`;r9.push([t.at-n,e=>i?e.portal(t.ahead,r):e.cantilever(r)])}for(let e of M.tolls)r9.push([e-500,e=>e.message(`payment`)],[e-151,e=>e.payment()],[e-12.5,e=>e.payment(!0)]);for(let[e,t]of g5.entries())r9.push([t,t=>t.roadside(`km${e}`,-1)]);for(let[e,[t]]of p5.entries())r9.push([t,t=>t.cantilever(`list${e}`)]);var i9=class{air;rig;lower=0;upper=0;wet=!1;constructor(e,t){this.air=t,this.rig=new e9(t),e.add(this.rig.group)}update(e){let t=this.air.uniforms.uWeather.value.y>.36;if(!(e>=this.lower&&e<this.upper&&t===this.wet)){this.wet=t,this.lower=-1/0,this.upper=1/0,this.rig.clear();for(let[n,r]of r9){let i=n-812,a=n+390;e<i?this.upper=Math.min(this.upper,i):e>=a?this.lower=Math.max(this.lower,a):(this.lower=Math.max(this.lower,i),this.upper=Math.min(this.upper,a),this.rig.station(n),r(this.rig,t))}this.rig.finish()}}dispose(){this.rig.dispose()}},a9=(e,t)=>t===1?_e(e):M.left,o9=[-1,1],s9=M.segment/3,c9=class{geo=new bn;vertices=new mr(new Float32Array((s9+1)*6),3);coords=new mr(new Float32Array((s9+1)*6),3);mesh;metal;screens;id=NaN;constructor(e,t,n,r,i){this.screens=new lx(e,i);let a=[];for(let e=0;e<s9;e++){let t=e*2;a.push(t,t+1,t+3,t,t+3,t+2)}this.geo.setAttribute(`position`,this.vertices),this.geo.setAttribute(`surface`,this.coords),this.geo.setIndex(a),this.mesh=new z(this.geo,t),this.mesh.name=`Полотно`,e.add(this.mesh),this.metal=new f4(e,n,r,5400,350)}write(e){if(e===this.id)return;this.id=e;let t=e*M.segment,n=t+M.segment,r=this.metal;for(let e=0;e<=s9;e++){let n=t+e*3;for(let t=0;t<2;t++){let r=t?_e(n)+.11:M.left-.11,i=k(n,r);this.vertices.setXYZ(e*2+t,i.x,i.y,i.z),this.coords.setXYZ(e*2+t,r,n,i.grade)}}this.vertices.needsUpdate=this.coords.needsUpdate=!0,this.geo.computeBoundingSphere(),r.clear();for(let e=t;e<n;e+=6){let t=j(e+3);t?hx(r,e):gx(r,e);for(let n of o9)g2(r,e,n,!!t),!t&&rt(e,M.lampSpacing)===0&&!de(e,2)&&c_(r,e,a9(e,n),n)}this.screens.write(r,t,n),g3(r,t,n),c5(r,t,n),e5(r,t,n),o1(r,t,n),ex(r,t,n),r.finish()}dispose(){this.geo.dispose(),this.metal.dispose(),this.screens.dispose()}},l9=class{air;strips=[];districts=[];parent=new Tt;signs;panes;count=M.maxSegment-M.minSegment+1;constructor(e,t){this.air=t,this.signs=new i9(e,t),e.add(this.parent)}async load(e){let[t,n]=await Promise.all([t2(e,this.air),e.texture(`world/concrete.ktx2`)]),r=a_(this.air,n),i=o_(this.air);this.panes=cx(this.air,n);for(let e=0;e<this.count;e++)this.strips.push(new c9(this.parent,t,r,i,this.panes));for(let e of T8){let t=new f4(this.parent,r,i,4200,214);E8(t,e),t.finish(),t.boxes.name=`Петербург · `+e,this.districts.push(t)}this.update(M.launch)}select(e){for(let t of this.districts)this.selectBuildings(t,e);for(let t of this.strips)this.selectBuildings(t.metal,e)}selectBuildings({boxes:e},t){e.visible=e.count>0&&t.intersectsBox(e.boundingBox)}update(e){let t=Math.floor(e/M.segment)+M.minSegment;for(let e=t;e<t+this.count;e++)this.strips[rt(e,this.count)].write(e);this.signs.update(e)}dispose(){this.signs.dispose(),this.panes?.dispose();for(let e of this.districts)e.dispose();for(let e of this.strips)e.dispose();let e=this.strips[0];if(e){let t=[e.mesh.material,e.metal.boxes.material,e.metal.lamps.material];for(let e of t){for(let t of Object.values(e.uniforms))t.value instanceof yn&&t.value.dispose();e.dispose()}}this.parent.removeFromParent()}},u9=()=>({s:0,x:0,yaw:0,speed:0,ax:0,ay:0,lateralSpeed:0,yawRate:0,heave:0,pitch:0,roll:0,steeringWheel:0}),d9=()=>({x:0,y:0,z:0,pitch:0,roll:0,yaw:0}),$=(e,t,n)=>e+(t-e)*n,f9=class{body=u9();head=d9();carBefore=u9();eyeBefore=d9();history=new WeakMap;cars=[];capture(e,t,n){let r=this.carBefore,i=this.eyeBefore;r.s=e.s,r.x=e.x,r.yaw=e.yaw,r.speed=e.speed,r.ax=e.ax,r.ay=e.ay,r.lateralSpeed=e.lateralSpeed,r.yawRate=e.yawRate,r.heave=e.heave,r.pitch=e.pitch,r.roll=e.roll,r.steeringWheel=e.steeringWheel,i.x=t.x,i.y=t.y,i.z=t.z,i.pitch=t.pitch,i.roll=t.roll,i.yaw=t.yaw;for(let e of n){let t=this.history.get(e);!t||t.view.id!==e.id?this.history.set(e,{view:{...e},s:e.s,x:e.x,yaw:e.yaw}):(t.s=e.s,t.x=e.x,t.yaw=e.yaw)}}sample(e,t,n,r){let i=this.carBefore,a=this.eyeBefore,o=this.body,s=this.head;o.s=$(i.s,e.s,r),o.x=$(i.x,e.x,r),o.yaw=$(i.yaw,e.yaw,r),o.speed=$(i.speed,e.speed,r),o.ax=$(i.ax,e.ax,r),o.ay=$(i.ay,e.ay,r),o.lateralSpeed=$(i.lateralSpeed,e.lateralSpeed,r),o.yawRate=$(i.yawRate,e.yawRate,r),o.heave=$(i.heave,e.heave,r),o.pitch=$(i.pitch,e.pitch,r),o.roll=$(i.roll,e.roll,r),o.steeringWheel=$(i.steeringWheel,e.steeringWheel,r),s.x=$(a.x,t.x,r),s.y=$(a.y,t.y,r),s.z=$(a.z,t.z,r),s.pitch=$(a.pitch,t.pitch,r),s.roll=$(a.roll,t.roll,r),s.yaw=$(a.yaw,t.yaw,r),this.cars.length=n.length;for(let e=0;e<n.length;e++){let t=n[e],i=this.history.get(t);if(!i||i.view.id!==t.id){this.cars[e]=t;continue}let a=i.view;a.s=$(i.s,t.s,r),a.x=$(i.x,t.x,r),a.yaw=$(i.yaw,t.yaw,r),a.speed=t.speed,a.brake=t.brake,a.blink=t.blink,a.indicator=t.indicator,a.acceleration=t.acceleration,a.lane=t.lane,a.targetLane=t.targetLane,this.cars[e]=a}return this}},p9={throttle:0,brake:1,steer:0,handbrake:!1},m9={throttle:0,brake:.32,steer:0,handbrake:!1},h9=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),g9=[`KeyQ`,`KeyR`],_9=class{settings=ea(location.search);cockpit=new ms;renderer=new ng;air=new i_(this.renderer.world,this.renderer.headlights);environment=new Sy(this.renderer.world,this.air);road=new l9(this.renderer.world,this.air);traffic=new gv(this.renderer.world,k);counterflow;car=new dt;laneChange=new ey;slipstream=new dh;sound=new io;run=new Tl;chase=new ad(this.renderer,this.air,this.settings,this.run);wheel=new fu;screen=new dl(this.cockpit.media,this.settings,this.car,this.run,this.sound,this.wheel,e=>this.restart(e,!0),()=>this.command(`engine`));debug=new na;loop=new yv((e,t)=>{t!==void 0&&this.input.sampleAt(t,e*1e3),this.step(e)},(...e)=>this.paint(...e),()=>this.input.poll(),e=>this.frequency(e));lastAction=0;background=!1;input;lamps=!0;high=!1;turn=0;hazard=!1;parkingBrake=!1;wipers=di[this.settings.weather].rate>0;night=[1,1,.48,.28][this.settings.hour];wetness=di[this.settings.weather].wet;weather=this.settings.weather;clock=0;signal=0;distance=0;rearAxle=e=>this.traffic.lamps(e).axles[1];view=new f9;phase=1;async load(e){let{renderer:t,settings:n}=this,r=new et(t.gpu);e(.08,`Подготовка BMW M4 Competition`),t.resize(n.quality,n.power);let i=.08,a=(t,n)=>()=>e(i+=t,n),[o]=await Promise.all([r.cabin(),this.road.load(r).then(a(.19,`Разметка и освещение`)),this.air.load(r).then(a(.16,`Панорама города`)),this.traffic.load(t.headlights,this.air,r).then(a(.17,`Дорожный поток`)),this.screen.load(),this.sound.preload().then(a(.12,`Звук салона`))]);e(.81,`Настройка приборов`),t.traffic=this.traffic.graphics;let s=new cn,c=new H;t.world.onBeforeRender=(e,r,i)=>{s.setFromProjectionMatrix(c.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse));let a=!!r.overrideMaterial;a||(this.road.select(s),this.environment.select(s));let o=this.traffic.graphics,l=n.power===0||n.power===1&&n.quality<=2;(a||o.group.layers.test(i.layers))&&o.select(s,a,l&&i!==t.driver.world&&i!==this.chase.camera.world)},t.traffic.probe.select(t.world,t.traffic.group,t.rain.mesh),this.air.lamps=t.post.scatter.wake.anchors=e=>this.traffic.lamps(e),this.counterflow=new y1(t.world,this.air,this.traffic),t.pavement.select(t.world,t.rain.mesh);let l=t.cabin.children.length;this.cockpit.assemble(t,o),await this.cockpit.arms.ready,t.cabin.traverse(e=>{let t=e;t.isMesh&&!t.customDepthMaterial&&(`isSkinnedMesh`in t||t.geometry.morphAttributes.position)&&(t.customDepthMaterial=new fr)}),t.glass.select(t.cabin.children.slice(l)),r.dispose(),addEventListener(`resize`,()=>t.resize(n.quality,n.power));let u=()=>{this.laneChange.reset(),this.run.active&&!this.screen.active&&(t.driver.centre(),this.screen.open(0,!0))};this.input=new su(t.gpu.domElement,t.driver,this.cockpit.interact,n,(e,t)=>this.command(e,t),()=>void this.sound.unlock(),this.screen,this.wheel,u,()=>this.chase.active),addEventListener(`blur`,()=>{this.background=!0,u()}),addEventListener(`focus`,()=>{this.background=!1,this.lastAction=performance.now()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&(this.input.clear(),u()),this.lastAction=performance.now(),this.loop.setHidden(document.hidden)}),this.loop.setHidden(document.hidden),this.restart(new URLSearchParams(location.search).get(`traffic`)===`practice`,!0),e(.93,`Выезд на ЗСД`),await new Promise(requestAnimationFrame),this.paint(1/60,0,0,0),e(1,`Санкт-Петербург   /   ЗСД`)}frequency(e){let t=this.renderer;if(this.background)return t.idle=!0,10;let n=this.screen.active||this.run.finished,r=this.car,i=this.input.input,a=!(Math.abs(r.speed)<.1&&(!r.running||r.selector===`P`))||i.throttle||i.brake||i.steer;return(this.screen.animating||t.driver.looking||!n&&a)&&(this.lastAction=e),t.idle=e-this.lastAction>1600,t.idle?n?10:r.running?30:15:vi[this.settings.power].fps}get paused(){return this.run.finished||this.screen.paused||this.screen.configuringWheel||this.screen.active&&this.run.active}get time(){return Number(bi[this.settings.hour].slice(0,2))*3600+this.clock}restart(e=!!this.run.practice,t=!1){this.lastAction=performance.now(),this.distance+=this.car.distance;let n=yt[this.settings.origin];this.car.reset(n.s,n.x),this.car.setMode(this.settings.mode),this.laneChange.reset(),this.run.reset(e),this.slipstream.reset(),this.traffic.reset(this.car,this.settings.traffic,void 0,e),this.renderer.reset(),this.chase.camera.reset(),this.view.capture(this.car,this.renderer.driver.motion,this.traffic.cars),this.phase=1,this.input.clear(),this.screen.reset(t),t&&this.renderer.driver.focusDisplay(),this.turn=0,this.hazard=this.high=this.parkingBrake=!1,this.lamps=!0,this.clock=0,this.signal=0,this.weather=this.settings.weather,this.wetness=di[this.weather].wet,this.wipers=di[this.weather].rate>0}command(e,t){this.lastAction=performance.now();let{screen:n,car:r,settings:i,run:a,renderer:o,cockpit:s}=this;if(e===`F3`){this.debug.toggle();return}if(a.finishing)return;if(e===`KeyF`&&!n.active&&!a.crashed&&!a.finished){i.chase=!i.chase,ta(i),n.leaveWelcome(),o.driver.centre();return}if(e===`KeyC`){n.welcoming&&n.active&&n.close(),n.leaveWelcome(),o.driver.centre();return}if(e===`KeyN`&&a.finished){this.restart(void 0,!0);return}if(e===`mediaScreen`&&t){this.sound.click(),n.tap(t.u,t.v);return}if(e===`Tab`||e===`Escape`){this.sound.click(),o.driver.centre(),n.choosing&&e===`Tab`?n.open():n.active?n.close():n.open(0,e===`Escape`);return}if(n.welcoming){if(!n.active&&(e.startsWith(`Arrow`)||e===`Enter`||e===`NumpadEnter`)){this.sound.click(),n.key(e);return}n.active&&e===`KeyE`&&n.close(!0)}if(n.active){if(n.resultPage&&(e===`Space`||e===`Enter`||e===`NumpadEnter`)){this.sound.click(),this.restart(void 0,!0);return}(e.startsWith(`Arrow`)||e===`Backspace`||e===`Enter`||e===`NumpadEnter`)&&(this.sound.click(),n.key(e));return}if(a.crashed||[`KeyA`,`KeyS`,`KeyW`,`KeyD`,`Space`,`KeyB`].includes(e))return;let c={KeyE:`engine`,KeyG:`selector`,KeyP:`park`,KeyH:`hazard`,Digit1:`M1`,Digit2:`M2`,ShiftLeft:`up`,ShiftRight:`up`,ControlLeft:`down`,ControlRight:`down`}[e]??e;switch(s.interact.press(c),c){case`engine`:r.running?r.stop():(r.start(),r.running&&(n.leaveWelcome(),o.driver.centre()));break;case`park`:r.select(`P`);break;case`selector`:r.cycleSelector();break;case`KeyM`:r.toggleManual();break;case`up`:case`down`:r.shift(c===`up`?1:-1);break;case`mode`:r.cycleMode(),Ci(i,r.mode),ta(i);break;case`M1`:case`M2`:r.setMode(Ci(i,c)),ta(i);break;case`handbrake`:this.parkingBrake=!this.parkingBrake;break;case`controller`:case`setup`:o.driver.centre(),n.open(+(c===`setup`));break;case`KeyL`:this.lamps=!this.lamps,this.lamps||(this.high=!1);break;case`KeyK`:this.high=!this.high,this.high&&(this.lamps=!0);break;case`KeyV`:this.wipers=!this.wipers;break;case`hazard`:this.hazard=!this.hazard,this.turn=0,this.signal=0;break;case`KeyQ`:case`KeyR`:{let e=g9.indexOf(c)*2-1;this.turn=this.turn===e?0:e,this.hazard=!1,this.signal=0;break}default:return}this.sound.click()}step(e){if(this.paused){this.laneChange.reset();return}this.clock+=e,this.signal+=e;let{car:t,traffic:n,run:r,input:i}=this,a=r.crashed,o=r.finishing,s=i.input;s.handbrake||=this.parkingBrake;let c=di[this.settings.weather].wet;this.wetness=h9(this.wetness,c,e,c<this.wetness?.36:1.9);let l=this.wetness*(1-.88*j(t.s,12));this.view.capture(t,this.renderer.driver.motion,n.cars);let u=this.settings.gapAssist&&!a&&!o&&!r.practice&&!i.opposingKeys;u||this.laneChange.reset();let d=u?this.laneChange.update(t,s,n.cars,this.wetness):s;t.step(e,a?p9:o?m9:d,at(t.s,t.x,l)),n.step(e,t),this.slipstream.update(t,n.cars,this.wetness),this.renderer.driver.advance(e,t,this.slipstream.pressure),this.chase.active&&this.chase.camera.advance(e,t),r.step(e,t,n.cars,n.mode),r.finishing&&!o&&(this.input.clear(),this.laneChange.reset(),this.renderer.driver.centre()),r.crashed&&!a&&(this.laneChange.reset(),this.sound.crash(r.impactSpeed),this.input.rumble(Math.min(1,.33+r.impactSpeed*.08)),this.renderer.driver.impact(r.impactSpeed,r.impactSide),this.hazard=!0,this.turn=0,this.signal=0),r.finished&&(this.renderer.driver.centre(),this.screen.open())}paint(e,t,n,r,i=1){let{car:a,run:o,renderer:s,cockpit:c,settings:l,traffic:u}=this;this.paused?n=0:this.phase=i;let d=(1-this.phase)*_v,f=Math.max(0,this.clock-d),{body:p,head:m,cars:h}=this.view.sample(a,s.driver.motion,u.cars,this.phase),g=j(p.s,12),_=di[l.weather];this.weather!==l.weather&&(this.wipers=_.rate>0,this.weather=l.weather),this.night=h9(this.night,[1,1,.48,.28][l.hour],e,2.8);let v=this.wetness,y=this.night,b=mi(l.weather,p.s,f),x=b*(1-g)*(1-de(p.s,3));u.mode!==l.traffic&&(o.practice||o.active||o.finished?u.setMode(l.traffic):(u.reset(a,l.traffic),this.view.sample(a,s.driver.motion,u.cars,this.phase))),a.running&&this.screen.welcoming&&this.screen.leaveWelcome();let S=this.signal%.745<.38,C=this.hazard&&S,w=o.reason===`finish`,ee=Number(a.running||w),te=C||S&&this.turn===-1,ne=C||S&&this.turn===1,re=a.brake>.03||this.input.input.handbrake||this.parkingBrake,ie=this.high?2:+this.lamps;this.chase.active&&this.screen.focused&&s.driver.focusDisplay(),s.driver.update(e,p,this.screen.focused,l,m,o.finishing);let ae=this.chase.update(l.chase&&!this.screen.focused&&!o.finishing,d,n,p,a,re,te,ne);this.air.update(p.s,p.x,p.yaw,ie,f,y,v,h,l.hour,b),ae&&this.air.playerLights(re,Number(ne)-Number(te)),this.road.update(p.s),this.environment.update(p.s,y,g),s.pavement.tracks.update(n,l.quality>0?v:0,p,h,this.rearAxle),u.render(p,{quality:l.quality,night:y,wetness:v,tunnel:g,beams:ie,chase:ae,brake:re},h,Math.max(0,u.time-d),()=>this.counterflow.update(p,f,l.quality)),s.windshield.update(n,s.driver.local,l.quality,l.weather===1?.06*(1-g):x,this.wipers,p.speed,this.slipstream.spray,p),ae||(c.dash.draw(a,{left:te,right:ne,lamps:this.lamps,high:this.high,handbrake:this.input.input.handbrake||this.parkingBrake,engineWarning:w,laneChange:this.laneChange.direction,practice:o.practice,score:o.score,combo:o.combo,time:this.time,odometer:this.distance,ambient:[13.5,10,9,16.5][l.hour]-_.cooling}),this.screen.draw(this.time,t),c.fitDriver(l.height,l.reach),c.wheel.update(p.steeringWheel,ee,e),c.arms.update(-c.wheel.wheel.rotation.z,e,l.hands,a.ax,a.ay,s.driver.local),c.lights.spill.update(s.driver.local,s.driver.world,u.graphics.frames,h,v,y),c.lights.set(s.cabin,p.s,p.x,y,g,ee,!1,l.quality,c.arms.shadowPose,l.hands),c.media.cover.light(c.lights.lamp,y,s.driver.close,l.brightness),c.trim.update(ee,C,a.selector,e));let{pressure:oe,spray:se}=this.slipstream;this.sound.update({s:p.s,x:p.x,yaw:s.driver.look,bodyYaw:p.yaw,speed:p.speed,rpm:a.rpm,running:a.running,throttle:a.throttle,brake:a.brake,gear:a.gear,traffic:h,boost:a.boost,mode:a.mode,shifting:a.shifting,limiter:a.limiter,pressure:oe,sprayLeft:se[0]+se[2],sprayRight:se[1]+se[3],abs:a.abs,slip:a.slip,wetness:v,rain:x,tunnel:g,wiper:s.windshield.wiper,indicator:C||this.turn!==0&&S,greeting:t>=.34||!this.screen.animating,engineWarning:w,paused:this.paused,music:l.music,volume:l.volume,musicVolume:l.musicVolume}),s.render(l,e,t,n,p,h,y,v,ie,f,b,ae),this.debug.update(s,a,l.quality,u.cars.length,e,r)}},v9=document.querySelector(`#start`),y9=document.querySelector(`#caption`),b9=document.querySelector(`#bar div`);(async function(){let e=new _9,t=document.querySelector(`#audio`),n=new AbortController,r=()=>{t.hidden=!0,e.sound.unlock()};e.sound.prepare(),t.hidden=!e.sound.waitingForInput;for(let e of[`pointerdown`,`keydown`,`click`])addEventListener(e,r,{once:!0,signal:n.signal});await e.load((e,t)=>{b9.style.transform=`scaleX(`+e+`)`,y9.textContent=t}),n.abort(),t.hidden=!0,e.loop.start(),v9.style.opacity=`0`,setTimeout(()=>v9.remove(),600),new URLSearchParams(location.search).has(`inspect`)&&Object.assign(window,{nightshift:e}),Object.assign(window,{ready:!0})})().catch(e=>{console.error(e),y9.textContent=`Не удалось открыть заезд. `+e.message,b9.style.background=`#ea3023`});