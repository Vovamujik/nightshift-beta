const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./MBUX-NyZaySZm.js","./Vehicle-C4VCDarM.js","./rolldown-runtime-P3Pd_6ND.js","./preload-helper-HXDrnPRK.js","./three-6JSebUeA.js","./loaders-6TchCYMj.js","./Surfaces-_NszsW9f.js","./model-wqFi1wKS.js","./vehicle-BkpSemMy.js","./zsd-BvyBmSxn.js","./Interior-DHZ_Bdeq.js","./Menu-BgeVW0GD.js","./Guide-B-QazDIH.js","./Interior-C-apR4Wx.js","./Interior-DZ1ZQb8R.js","./Duels-DDJWMzqv.js","./game-2QmX1xFA.js","./game-DvzvKrgT.css","./Duels-CpkI7fPS.css"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,o as r,r as i,s as a,t as o}from"./model-wqFi1wKS.js";import{S as s,_ as c,b as l,c as u,f as d,g as f,n as p,p as m,t as h,v as g,x as _,y as v}from"./vehicle-BkpSemMy.js";import{A as y,An as b,Bn as x,C as S,D as C,Dn as w,Dt as ee,En as te,F as ne,H as re,I as ie,In as ae,K as oe,L as se,Ln as T,Mt as ce,N as E,Pn as le,R as ue,Rn as D,Rt as de,S as fe,Tn as pe,Tt as me,U as he,V as O,W as ge,X as _e,_n as ve,_t as ye,a as be,at as xe,c as Se,d as Ce,dn as k,dt as we,f as Te,fn as Ee,ft as A,gn as et,hn as tt,ht as nt,k as rt,kn as it,l as at,ln as ot,m as j,mn as st,mt as ct,nn as lt,nt as ut,o as dt,p as ft,pn as pt,pt as mt,r as ht,rn as gt,rt as _t,s as vt,tt as yt,u as bt,un as xt,ut as M,vn as St,w as Ct,x as wt,yt as Tt,z as Et}from"./three-6JSebUeA.js";import{$ as en,$t as tn,A as nn,An as rn,B as an,Bn as on,Bt as sn,Cn as cn,Ct as ln,D as un,Dt as dn,E as fn,En as pn,Et as N,Fn as mn,Ft as hn,G as gn,Gn as _n,Gt as vn,H as yn,Hn as P,Ht as bn,In as xn,It as Sn,J as Cn,Jn as wn,Jt as Tn,K as En,Kn as er,Kt as tr,L as nr,Ln as rr,Lt as ir,M as ar,Mt as or,Nt as sr,Ot as F,Pn as cr,Pt as lr,Q as ur,Qn as dr,Qt as fr,Rn as pr,Rt as mr,Sn as I,St as L,Tn as hr,Tt as gr,U as _r,Ut as R,Vt as vr,W as yr,Wn as br,X as xr,Xn as Sr,Xt as Cr,Y as wr,Yt as Tr,Z as Er,Zt as ei,a as ti,an as z,at as ni,b as ri,bn as ii,bt as ai,cn as oi,ct as si,dn as B,dt as ci,en as V,et as li,ft as ui,gn as di,gt as fi,h as pi,ht as mi,i as hi,in as gi,it as _i,j as vi,jt as yi,k as bi,l as xi,ln as H,lt as Si,m as Ci,mn as wi,mt as Ti,n as Ei,nn as ea,nt as ta,o as na,on as ra,ot as ia,p as aa,pn as oa,pt as sa,qn as U,qt as ca,r as la,rn as ua,rt as da,s as fa,sn as pa,st as ma,t as ha,tn as ga,tt as _a,u as va,un as ya,vt as W,wn as ba,wt as xa,xn as G,xt as K,y as Sa,yt as Ca,z as wa,zn as Ta,zt as Ea}from"./Vehicle-C4VCDarM.js";import{a as eo,t as to,u as no}from"./Sound-DSGiG2Rk.js";import{a as ro,c as io,l as ao,n as oo,o as so,r as co,s as lo,t as uo,u as fo}from"./Interior-DHZ_Bdeq.js";import{a as po,i as mo,n as ho,o as go,r as _o,s as vo,t as yo}from"./Lighting-CG_9-CaG.js";import{o as bo,r as xo,t as So}from"./loaders-6TchCYMj.js";import{a as Co,n as wo,o as To,r as Eo,t as es}from"./Surfaces-_NszsW9f.js";import{t as ts}from"./game-2QmX1xFA.js";import{_ as ns,b as rs,f as is,g as as,h as os,m as ss,p as cs,r as q,t as ls,v as us}from"./preload-helper-HXDrnPRK.js";import{t as ds}from"./Finishes-CWy4kLXA.js";import{a as fs,i as ps,n as ms,o as hs,r as gs,s as _s,t as vs}from"./petersburg-BOTsqhpH.js";import{a as ys,n as bs,r as xs,t as Ss}from"./zsd-BvyBmSxn.js";var Cs=/^[0-9a-f]{24}$/,ws=[`start`,`join`,`pause`,`resume`,`pass`,`near`,`contact`,`restart`,`leave`,`traffic`,`barrier`,`limit`,`finish`],Ts=ws.indexOf(`restart`),Es=[0,10368e3],ec=[-1e5,6e6],tc=[-3e4,3e4],nc=[-15e3,15e3],rc=[-1e3,1e3],ic=[0,1e3],ac={tick:Es,window_ticks:[1,12],s_cm:ec,x_mm:tc,speed_cms:nc,side_cms:nc,yaw_1e4:[-1e5,1e5],yaw_rate_1e4:[-15e4,15e4],ax_cms2:[-3e4,3e4],ay_cms2:[-3e4,3e4],steer_1e3:rc,gas_1e3:ic,brake_1e3:ic,mean_steer_1e3:rc,mean_gas_1e3:ic,mean_brake_1e3:ic,command_1e3:rc,rack_1e4:[-1e4,1e4],rpm:[0,15e3],gear:[-1,9],source:[0,7],flags:[0,65535],mode:[0,6],weather:[0,5],hour:[0,3],traffic:[0,3],wet_1e3:ic,curvature_1e6:[-1e5,1e5],grade_1e4:[-5e3,5e3],lanes:[2,4],lane:[0,3],offset_mm:[-2e4,2e4],scale_1e3:[750,1150],centering_1e3:ic,assist:[-1,1],score:[0,999999999],combo_100:[100,500],distance_cm:[0,999999999],passes:[0,999999],near:[0,999999]},oc={slot:[0,5],id:[0,99999999],ds_cm:[-15e3,15e3],dx_mm:tc,dv_cms:nc,yaw_1e4:[-5e4,5e4],model:[0,11],signal:[-1,1],braking:[0,1]},sc={tick:Es,kind:[0,ws.length-1],s_cm:ec,x_mm:tc,speed_cms:nc,value:[0,99999999],side:[-1,1]},cc=Object.values(ac),lc=Object.values(oc),uc=Object.values(sc),dc=Object.keys(ac).indexOf(`gear`),fc=Object.keys(ac).indexOf(`mode`),pc=(e,t,n)=>Number.isInteger(e)&&e>=t&&e<=n;function mc(e,t,n=0){return t.every(([t,r],i)=>pc(e[i+n],t,r))}function hc(e){if(!e||typeof e!=`object`)return!1;let t=e,n=Object.hasOwn(t,`car`);if(Object.keys(t).length!==(n?9:8)||n&&t.car!==`e63`&&t.car!==`e60`&&t.car!==`c219`)return!1;let r=n?t.car===`e63`?9:7:8,i=n?t.car===`e63`?6:t.car===`e60`?2:1:4;if(t.v!==1||t.build!==1||typeof t.ride!=`string`||!Cs.test(t.ride)||!pc(t.part,0,65535)||!pc(t.test,0,1)||!pc(t.origin,0,8)||!Array.isArray(t.frames)||t.frames.length>80||!Array.isArray(t.events)||t.events.length>32||!t.frames.length&&!t.events.length)return!1;let a=-1,o=1/0;for(let e of t.frames){if(!Array.isArray(e)||e.length<cc.length||e.length>cc.length+6*lc.length||!mc(e,cc)||e[dc]>r||e[fc]>i||e[0]<=a)return!1;o=Math.min(o,e[0]),a=e[0];let t=-1;for(let n=cc.length;n<e.length;n+=lc.length){if(!mc(e,lc,n)||e[n]<=t)return!1;t=e[n]}}let s=-1;for(let e of t.events){if(!Array.isArray(e)||e.length!==uc.length||!mc(e,uc)||e[0]<s||e[1]>=Ts&&(e!==t.events.at(-1)||e[0]<a))return!1;s=e[0],o=Math.min(o,e[0])}return Math.max(a,s)-o<=960}var gc=`https://nightshift.vbcore.ru`;function _c(){return location.origin===`https://vovamujik.github.io`&&location.pathname.startsWith(`/nightshift-beta/`)}var vc=`nightshift.telemetry.2`,yc=`nightshift.telemetry.1`,bc=`nightshift.pending.1.`,xc=16,Sc=864e5;function Cc(){return Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>e.toString(16).padStart(2,`0`)).join(``)}function wc(){try{let e=localStorage.getItem(vc);return e===`yes`||e===`no`?e:localStorage.getItem(`nightshift.telemetry.1`)===`no`?`no`:null}catch{return null}}async function Tc(e,t,n){let r=new AbortController,i=()=>r.abort();n.addEventListener(`abort`,i,{once:!0});let a=window.setTimeout(i,1e4);try{if(n.aborted)throw Error(`disabled`);let i=await fetch(`https://nightshift.vbcore.ru/v1/`+e,{method:`POST`,mode:`cors`,credentials:`omit`,redirect:`error`,referrerPolicy:`no-referrer`,cache:`no-store`,keepalive:!0,headers:{"Content-Type":`text/plain;charset=UTF-8`},signal:r.signal,body:t});return{code:i.status,ticket:e===`session`&&i.ok?(await i.json()).ticket:``}}finally{window.clearTimeout(a),n.removeEventListener(`abort`,i)}}var Ec=class{queue=[];controller=new AbortController;active=!1;retry=0;timer;grant;enabled=!1;get waiting(){return this.retry>0||this.queue.length>=2}get pending(){return this.queue.length}setEnabled(e){this.enabled=e,e||(this.controller.abort(),this.controller=new AbortController,this.queue=[],this.grant=void 0,this.retry=0,this.active=!1,window.clearTimeout(this.timer),this.timer=void 0);try{let t=Object.keys(localStorage).filter(e=>e.startsWith(bc)).sort(),n=Date.now();for(let[r,i]of t.entries()){let a=Number(i.slice(21).split(`.`)[0]);if(!e||r<t.length-xc||!Number.isFinite(a)||a<n-Sc||a>n+6e4)localStorage.removeItem(i);else if(!this.queue.some(e=>e.key===i))try{let e=localStorage.getItem(i)??``,t=e.length<=49152&&JSON.parse(e);if(!hc(t))throw Error(`invalid pending packet`);this.queue.push({key:i,ride:t.ride,body:e,at:a})}catch{localStorage.removeItem(i)}}}catch{}e&&this.retryNow()}prepare(e){if(!this.enabled||this.grant?.ride===e||navigator.onLine===!1)return;let t=Tc(`session`,e,this.controller.signal).then(e=>e.ticket).catch(()=>``);this.grant={ride:e,ticket:t}}put(e){if(!this.enabled||!hc(e))return;let t=JSON.stringify(e),n=Date.now();if(t.length>49152)return;let r=bc+n+`.`+e.ride+`.`+e.part;this.queue.push({key:r,body:t,at:n,ride:e.ride}),this.queue.length>xc&&this.remove(this.queue[0]);try{localStorage.setItem(r,t)}catch{}this.drain()}remove(e){let t=this.queue.indexOf(e);t>=0&&this.queue.splice(t,1);try{localStorage.removeItem(e.key)}catch{}}retryNow(){window.clearTimeout(this.timer),this.timer=void 0,this.drain()}async drain(){if(!this.enabled||this.timer!==void 0||this.active||!this.queue.length||navigator.onLine===!1)return;let{signal:e}=this.controller;this.active=!0;try{for(;!e.aborted&&this.queue.length;){let t=this.queue[0];if(Date.now()-t.at>Sc){this.remove(t);continue}this.prepare(t.ride);let n=await this.grant?.ticket;if(e.aborted)return;if(!n){this.grant=void 0;break}if(this.queue[0]!==t)continue;let{code:r}=await Tc(`rides`,n+`
`+t.body,e);if(e.aborted)return;if(r===401&&(this.grant=void 0),r!==204&&![400,413,415,422].includes(r))break;this.remove(t),this.retry=0}}catch{}finally{if(!e.aborted&&(this.active=!1,this.queue.length)){let e=Math.min(12e4,2e3*2**Math.min(6,this.retry++));this.timer=window.setTimeout(()=>this.retryNow(),e)}}}},el=[`nightshift.visitor.1`,`nightshift.visitor.test.1`],tl=2592e6;function nl(){try{for(let e of el)localStorage.removeItem(e)}catch{}}function rl(e,t){let n=el[+e],r=()=>{if(!(t.aborted||wc()!==`yes`))try{let e=Date.now(),[t,r]=(localStorage.getItem(n)??``).split(`.`),i=e-Number(r),a=Cs.test(t)&&i>=0&&i<tl?t:Cc();return localStorage.setItem(n,a+`.`+e),a}catch{}};return navigator.locks?.request(n,r).catch(r)??Promise.resolve(r())}var il=class{trial;id=Cc();cancel=new AbortController;timer;grant;until=0;revision=0;driving=0;startedAt=0;starts=0;inRun=!1;visible=!1;active=!1;visitor;constructor(e){this.trial=e,this.visitor=rl(e,this.cancel.signal)}setVisible(e){e!==this.visible&&(this.visible=e,e||this.closeSpan(),this.send())}play(){this.visible&&!this.active&&(this.active=!0,this.startedAt=performance.now(),this.inRun||(this.inRun=!0,this.starts++),this.send())}pause(e=!1){e&&(this.inRun=!1),this.active&&(this.closeSpan(),this.send())}closeSpan(){this.active&&(this.driving+=performance.now()-this.startedAt),this.active=!1}stop(){this.cancel.abort(),window.clearTimeout(this.timer)}send(){if(window.clearTimeout(this.timer),this.visible&&(this.timer=window.setTimeout(()=>this.send(),2e4)),navigator.onLine===!1)return;let e=this.driving+(this.active?performance.now()-this.startedAt:0),t=[this.id,+this.trial,++this.revision,Math.min(864e5,Math.round(e)),this.starts,this.active?2:+this.visible],{signal:n}=this.cancel;(!this.grant||Date.now()>=this.until)&&(this.until=Date.now()+15e5,this.grant=Tc(`session`,this.id,n).then(e=>e.ticket).catch(()=>``));let r=this.grant;r.then(async e=>{if(!e){this.grant===r&&(this.grant=void 0);return}let i=await this.visitor;if(n.aborted||t[2]!==this.revision)return;i&&t.push(i);let{code:a}=await Tc(`visit`,e+`
`+JSON.stringify(t),n);a===401&&this.grant===r&&(this.grant=void 0)}).catch(()=>{})}},al=e=>Math.round(e*100),ol=e=>Math.round(e*1e3),sl=e=>Math.round(Math.atan2(Math.sin(e),Math.cos(e))*1e4),cl=e=>Math.round(R((e-G[0])/3.75,0,G.length-1)),ll=new Map(ii.map((e,t)=>[e.key,t]));function ul(e,t,n,r){let i=[];for(let e of n){let n=e.s-t.s,a=cl(e.x)-r;if(Math.abs(n)>150||Math.abs(a)>1)continue;let o=(a+1)*2+Number(n<0),s=i[o];(!s||Math.abs(n)<Math.abs(s.s-t.s))&&(i[o]=e)}i.forEach((n,r)=>{n&&e.push(r,n.id,al(n.s-t.s),ol(n.x-t.x),al(n.speed-t.speed),sl(n.yaw),ll.get(n.model),n.indicator,Number(n.brake))})}var dl=class{sink;context;packet;tick=0;frames=0;steer=0;gas=0;brake=0;source=0;passes;near;paused=!1;constructor(e,t,n,i,a){this.sink=i,this.context=a,this.packet={v:1,build:1,ride:e,part:0,test:Number(n),origin:t,frames:[],events:[]},r!==`m4`&&(this.packet.car=r);let{run:o}=a,s=o.elapsed>1/120+1e-8;this.passes=s?o.overtakes:0,this.near=s?o.nearMisses:0,this.event(s?`join`:`start`)}event(e,t=0,n=0){let r=this.context.car;this.packet.events.length>=32&&this.flush(),this.packet.events.push([this.tick,ws.indexOf(e),al(r.s),ol(r.x),al(r.speed),t,n])}flush(){let e=this.packet;(e.frames.length||e.events.length)&&(this.packet={...e,part:e.part+1,frames:[],events:[]},this.sink(e))}pause(){this.paused||(this.paused=!0,this.event(`pause`),this.flush())}finish(e){this.event(e),this.flush()}step(e,t){this.paused&&(this.paused=!1,this.event(`resume`));let{input:n,run:r,car:i,traffic:a,settings:o,laneChange:s,chase:c,high:l}=this.context,u=n.input;this.tick++,this.frames++,this.steer+=u.steer,this.gas+=u.throttle,this.brake+=u.brake,this.source|=n.sourceMask,r.contact&&this.event(`contact`,al(r.impactSpeed),r.impactSide),r.overtakes>this.passes&&(this.event(r.nearMisses>this.near?`near`:`pass`,r.overtakes-this.passes),this.passes=r.overtakes,this.near=r.nearMisses);let d=r.reason;if(this.frames<12&&!d&&this.tick!==1)return;let f=+u.handbrake|i.abs<<1|i.tc<<2|i.esp<<3|o.gapAssist<<4|c.active<<5|!!r.practice<<6|o.continueOnImpact<<7|i.manual<<8|i.running<<9|l<<10|i.absEnabled<<11|i.tcsEnabled<<12|i.dscEnabled<<13|i.steeringEnabled<<14|!!this.context.flashing<<15,m=cl(i.x),h=[this.tick,this.frames,al(i.s),ol(i.x),al(i.speed),al(i.lateralSpeed),sl(i.yaw),Math.round(i.yawRate*1e4),al(i.ax),al(i.ay),ol(u.steer),ol(u.throttle),ol(u.brake),ol(this.steer/this.frames),ol(this.gas/this.frames),ol(this.brake/this.frames),ol(t.steer),sl(i.steerAngle),Math.round(i.rpm),i.gear,this.source,f,p.indexOf(i.mode),o.weather,o.hour,cn.indexOf(a.mode),ol(e.wetness),Math.round(e.curvature*1e6),Math.round(e.grade*1e4),Tn(i.s),m,ol(i.x-G[m]),ol(o.steeringScale),ol(o.centering),s.direction,r.score,al(r.combo),al(r.distance),r.overtakes,r.nearMisses];ul(h,i,a.cars,m),this.packet.frames.push(h),this.frames=this.steer=this.gas=this.brake=this.source=0,d&&this.event(d,al(r.impactSpeed),r.impactSide),(d||this.packet.frames.length>=80)&&this.flush()}},fl=class{available=_c();trial=new URLSearchParams(location.search).has(`inspect`);delivery=new Ec;recorder;visit;panel;invited=!1;choosing=!1;origin=0;selected=0;decision=null;get enabled(){return this.delivery.enabled}get label(){return this.enabled?this.delivery.waiting?`В очереди`:`Вкл.`:`Выкл.`}init(e){if(!this.available)return;let t=this.panel=document.createElement(`aside`);t.id=`ride-choice`,t.hidden=!0,t.setAttribute(`aria-labelledby`,`ride-title`),t.innerHTML=`<div><strong id="ride-title">Поделиться данными заездов?</strong>
      <p>Случайный номер браузера помогает считать повторные визиты. Время в игре и заезды нужны для статистики, настройки физики и обучения игровых моделей.
      <a target="_blank" rel="noopener noreferrer" href="${gc}/">Подробнее</a></p></div>
      <div class="ride-actions"><button type="button">Не отправлять</button><button type="button">Разрешить</button></div>`,document.body.append(t);let n=t=>{this.decision=t,t===`yes`?(this.visit??=new il(this.trial),this.visit.setVisible(!document.hidden&&document.hasFocus())):(this.visit?.stop(),this.visit=void 0,nl(),this.recorder=void 0),this.delivery.setEnabled(t===`yes`),this.hide(),e()},r=e=>{let t=e?`yes`:`no`;try{localStorage.setItem(vc,t),localStorage.removeItem(yc)}catch{}n(t)};t.querySelectorAll(`button`).forEach((e,t)=>e.onclick=()=>r(t===1)),addEventListener(`storage`,e=>{e.key===null||e.key===`nightshift.telemetry.2`?n(wc()):e.key===`nightshift.telemetry.1`&&e.newValue===`no`&&r(!1)}),addEventListener(`online`,()=>this.delivery.retryNow());let i=()=>this.visit?.setVisible(!document.hidden&&document.hasFocus());document.addEventListener(`visibilitychange`,i),addEventListener(`focus`,i),addEventListener(`blur`,()=>this.visit?.setVisible(!1)),addEventListener(`pagehide`,e=>{this.visit?.setVisible(!1),e.persisted?this.pause():this.finish(`leave`)}),addEventListener(`pageshow`,e=>{e.persisted&&n(wc())}),n(wc())}hide(){this.choosing=!1,this.panel&&(this.panel.hidden=!0)}invite(e){!this.panel||this.choosing||this.decision||(e?this.invited||(this.panel.hidden=!1):this.panel.hidden||(this.hide(),this.invited=!0))}configure(){if(!this.panel)return;this.choosing=!0,this.selected=Number(this.enabled),this.panel.hidden=!1,this.panel.dataset.menu=`true`,this.panel.querySelector(`strong`).textContent=this.enabled?`Отправка данных включена`:`Поделиться данными заездов?`;let e=this.panel.querySelectorAll(`button`);e[0].textContent=this.enabled?`Отключить`:`Не отправлять`,e[1].textContent=this.enabled?`Оставить`:`Разрешить`,e[this.selected].focus({preventScroll:!0})}command(e){if(!this.choosing||!this.panel)return!1;let t=this.panel.querySelectorAll(`button`);return e===`Enter`||e===`NumpadEnter`?t[this.selected].click():e===`Escape`||e===`Tab`||e===`Backspace`?(this.invited=!0,this.hide()):e.startsWith(`Arrow`)&&(this.selected=1-this.selected,t[this.selected].focus({preventScroll:!0})),!0}reset(e){this.finish(`restart`),this.origin=e}pause(){this.visit?.pause(),this.recorder?.pause()}finish(e){this.visit?.pause(!0),this.recorder?.finish(e),this.recorder=void 0}step(e,t,n){let{run:r}=e;if(this.enabled){if(r.active?this.visit?.play():r.reason&&this.visit?.pause(!0),!this.recorder){if(!r.active)return;let t=Cc();this.delivery.prepare(t),this.recorder=new dl(t,this.origin,this.trial,e=>this.delivery.put(e),e)}this.recorder.step(t,n),r.reason&&(this.recorder=void 0)}}},pl=class{seconds=0;frames=0;physics=0;calls=0;tris=0;panel=document.createElement(`pre`);constructor(){this.panel.id=`telemetry`,this.panel.hidden=!0,document.body.appendChild(this.panel)}reset(){this.frames=this.seconds=this.physics=this.calls=this.tris=0}toggle(){this.reset(),this.panel.hidden=!this.panel.hidden}update(e,t,n,r,i,a,o){let s=e.gpu.info.render;if(this.seconds+=i,this.frames++,this.physics+=a,this.calls+=s.calls,this.tris+=s.triangles,this.seconds<.45)return;let c=this.frames;this.panel.hidden||(this.panel.textContent=[`NIGHTSHIFT     /     `+li[n],(c/this.seconds).toFixed(1)+` fps   `+(1e3*this.seconds/c).toFixed(2)+` ms`,e.width+`×`+e.height+`   Мир `+e.post.world.width+`×`+e.post.world.height,Math.round(this.calls/c)+` вызовов   `+Math.round(this.tris/c/1e3)+` тыс. треугольников`,`Физика 120 Гц   `+(this.physics/c).toFixed(2)+` мс`,`Машин `+r+`   `+(t.s/1e3).toFixed(3)+` км`,(t.speed*3.6).toFixed(1)+` км/ч   `+Math.round(t.rpm)+` об/мин`,...o?[`FFB   `+o.status,...o.readings.map(e=>e.join(`    `))]:[]].join(`
`)),this.reset()}};function ml(e){if(matchMedia(`(prefers-reduced-motion: reduce)`).matches||!Element.prototype.animate){e?.();return}let t=document.getElementById(`road-fade`);if(t&&!e)return;t?.remove();let n=document.createElement(`div`);n.id=`road-fade`,n.style.cssText=`position:fixed;inset:0;pointer-events:none;z-index:2;background:#02050a;opacity:0`,document.body.append(n);let r=e?.38:.16,i=n.animate([{opacity:0},{opacity:r}],{duration:e?82:55,easing:`ease-in-out`,fill:`forwards`});i.onfinish=()=>{if(!n.isConnected)return;e?.();let t=n.animate([{opacity:r},{opacity:0}],{duration:e?156:120,easing:`ease-out`,fill:`forwards`});t.onfinish=t.oncancel=()=>n.remove()},i.oncancel=()=>n.remove()}var hl=46,gl=2*Math.PI,_l=e=>Math.exp(-e*e),vl=[[55,2.2,2.1,2,1,-1.3],[65,3.8,4,6,-3,2],[77,4.4,4.3,4,-10,-1],[89,3.4,3.6,-6,-10,2],[108,4,3.4,-12,6,2],[124,4,3.8,-19,8,-2],[157,5,4,17,-23,2],[184,5,3.6,22,-16,1],[202,5.5,4.9,17,5,-2],[228,6.6,6,-14,9,2],[256,6.1,6.6,-8,6,-1],[273,5,5.5,11,8,-1.2],[293,7,6,-9,-18,1.7],[311,7,6,-10,12,-2],[347,8,7,-23,18,1],[376,8.5,6.1,-19,12,-1.23],[402,9,4.7,22,-14,-2.36],[440,10,5.1,14,-28,-1.76],[472,8.4,4.9,21,-24,.66],[487,10.4,3.8,25,-35,-.65],[520,11,3.4,-12,24,-2.69],[545,8,3.9,-6,9,-1.38],[565,6.6,3.6,21,-24,.49],[585,7,3.8,14,-32,-1.7],[607,5,3.7,14,-11,.27],[627,6,3.2,-28,17,.83]];function yl(e){let t=[],n=[],r=[],i=[],a=[],o=[],s=new j,c=0;function l(l,u,d,f,p=!1,m=!1){s.setHex(f);let h=M.smoothstep(l,2,80),g=M.smoothstep(l,209,279),_=M.smoothstep(l,278,352),v=M.smoothstep(l,433,580),y=Math.min(Math.PI*.5,Math.max(0,(l-500)/89));for(let f=0;f<=hl;f++){let b=f*gl/hl,x=Math.cos(b),S=Math.sin(b),C=0,w=1;if(p){let t=b+.006*l+e*.17,n=.72*Math.sin(5*t+.019*l)+.83*Math.sin(4*t-.009*l);C+=n+1.6*Math.cos(3*b-.017*l);for(let[t,r,i,a,o,s]of vl){let c=(l-t-a*x-o*S-2.3*Math.sin(2*b+s)-n-e*2.7*Math.sin(t*.16+b*2))/r,u=.52+.48*Math.cos(b+s);C+=u*i*(.83*_l((c+1.07)*.69)-_l(c*1.16)+.45*_l((c-1.42)*.78)),w*=1-.42*u*_l(c*.94)}w*=.94+.06*Math.sin(4*t)*Math.cos(.08*l)}else m&&(C+=.3*Math.cos(23*b),w*=.87+.13*Math.cos(23*b));l>=-2&&l<17&&(C+=1.3*M.smoothstep(b,.29,.45)*(1-M.smoothstep(b,2.4,2.57)));let ee=(Math.cos(b+.43)*1.3+e*.65*Math.sin(2*b))*(1-M.smoothstep(l,51,87));if(y>0){let e=y+.091*Math.sin(y*2)*x,n=Math.max(0,l-500-89*Math.PI*.5),r=(u+C)*x,i=M.smoothstep(l,498,641);t.push(((97+r)*Math.cos(e)-97-n)*.001,((d+C)*S-18*i)*.001,(500+(74+r)*Math.sin(e)-7*i)*.001),w*=1-.13*i-.045*_l((l-589)/4)}else t.push((u+C)*x*.001,(d+C)*S*.001,(l+ee)*.001);if(n.push(s.r*w,s.g*w,s.b*w),r.push(f/hl,(l-.35*Math.max(0,l-500))*.0025),a.push(v>0?4:0,1,2,3),o.push(1-h+v,h-g,g-_,_-v),c&&f<hl){let e=(c-1)*47+f,t=e+hl+1;i.push(e,e+1,t,t,e+1,t+1)}}c++}l(-7,21,28,1052692),l(-5,24,32,1315864),l(-3.7,25,33,2829104),l(-2.2,25,33,2237224),l(-1.6,24.7,32.7,1579035),l(-1,25,33,2171689),l(11,26,34,2566446),l(16.2,26.8,34.4,2368810),l(16.7,26.7,34.3,1315864),l(17,26.9,34.6,4145737),l(17.7,26.9,34.6,3685441),l(18,26.9,34.6,1908259),l(20,27,34.6,2697776),l(21,26.7,34.2,1710880),l(21.3,25.9,33.6,855568),l(22,27,34.3,1381913),l(24,28,35.6,1973793,!1,!0),l(26,29,36.3,2303274,!1,!0),l(32,29.3,36.9,2698033,!1,!0),l(42,30,37.4,2434864,!1,!0),l(48,31,37.7,1118742,!1,!0),l(49,31,37.7,657932),l(47,35,41,1118741),l(46,37,43,2698291),l(46.4,38,44,3158842,!0);for(let e=48;e<=500;e+=e<124?2.45:e<340?4:6){let t=M.smoothstep(e,48,214),n=_l((e-274)/36),r=39+15*t-3*n+5*M.smoothstep(e,302,431);l(e,r,r+6+n,2698033,!0)}for(let e=502;e<=586;e+=4){let t=M.smoothstep(e,523,594);l(e,59-4*t,65-14*t,2698033,!0)}l(587,55.3,51.4,2698291,!0),l(589,54.1,49.8,2171689,!0),l(590.5,54.3,50.2,1842722,!0),l(592,55,51,2829619,!0);for(let e=594;e<=650;e+=4){let t=M.smoothstep(e,589,654);l(e,55-17*t,51-15*t,2698033,!0)}l(657,31,26,2434860,!0),l(663,18,16,2237482),l(664,0,0,1381913);let u=new at;u.setAttribute(`position`,new E(t,3)),u.setAttribute(`color`,new E(n,3)),u.setAttribute(`uv`,new E(r,2)),u.setAttribute(`skinIndex`,new it(a,4)),u.setAttribute(`skinWeight`,new E(o,4)),u.setIndex(i),u.computeVertexNormals();let d=u.getAttribute(`normal`),f=new T,p=new T;for(let e=0;e<c;e++){let t=e*47;f.fromBufferAttribute(d,t).add(p.fromBufferAttribute(d,t+hl)).normalize(),d.setXYZ(t,f.x,f.y,f.z),d.setXYZ(t+hl,f.x,f.y,f.z)}for(let e=0;e<=hl;e++)d.setXYZ((c-1)*47+e,-1,0,0);return u}function bl(){let{texture:e}=es(512,1024,e=>{e.scale(1,1.6),e.translate(0,10),e.fillStyle=`#9d9d9d`,e.fillRect(0,-10,512,640);function t(t,n,r,i,a,o){e.setLineDash([a*.69,a*.31]),e.strokeStyle=o,e.lineWidth=1.18,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke(),e.setLineDash([])}e.fillStyle=`#69696a`,e.fillRect(0,48,512,1.4),e.fillRect(108,50,4,577),t(0,51,512,51,6.4,`#c4c5c6`),t(106,51,106,628,3.8,`#b3b3b3`),t(115,51,115,628,3.8,`#bcbcbc`),e.fillStyle=`#78787b`,e.fillRect(0,398,512,1.6),t(0,401,512,401,5.5,`#b3b3b4`),t(0,559,512,559,5.8,`#bfbfc0`);for(let t=0;t<512;t+=4)e.fillStyle=`#626266`,e.fillRect(t,22,1.6,26),e.fillStyle=`#b8b8b8`,e.fillRect(t+2,22,1.2,26);e.fillStyle=`#52545b`,e.fillRect(0,-4,512,25),e.fillStyle=`#87888b`,e.fillRect(0,-2,512,21),t(0,-1,512,-1,8,`#d7d6cf`),t(0,17,512,17,8,`#e1e0df`),e.fillStyle=`#4b4d51`,e.beginPath(),e.roundRect(25,-2,188,20,5),e.fill(),e.fillStyle=`#a1a1a1`,e.beginPath(),e.roundRect(24,-2,180,19,4),e.fill(),e.strokeStyle=`#e2e0db`,e.lineWidth=1.15,e.setLineDash([5.6,2.4]),e.beginPath(),e.roundRect(28,.25,169,14.4,3),e.stroke(),e.setLineDash([]),e.fillStyle=`#c5292e`,e.fillRect(175,-1.2,7,17.4),e.fillStyle=`#781a23`,e.fillRect(182,-1.2,2,17.4);for(let t=0;t<7;t++)e.fillStyle=`#68696c`,e.fillRect(130+t*5,3.5,2,8);let n=e.getImageData(0,0,512,1024),r=3187;for(let e=0;e<n.data.length;e+=4){r=Math.imul(r,1664525)+0x3c6ef35f|0;let t=((e/4+Math.floor(e/2048))%4<2?6:-6)+(r>>27);for(let r=0;r<3;r++)n.data[e+r]+=t}e.putImageData(n,0,0)});return e.flipY=!1,e.repeat.y=.625,e.offset.y=10/640,e}var xl=Math.PI/180,Sl=120*xl,Cl=116*xl,wl=h.steeringLimit*h.steeringRatio;function Tl(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function El(e){let t=Math.max(0,Math.min(1,(e-.054)/.892)),n=.16;return t<n?t*t/(2*n*.84):t>.84?1-(1-t)*(1-t)/(2*n*.84):(t-n*.5)/.84}var eu=class{side;rotation=0;open=0;lift=0;previous=0;motion=0;constructor(e){this.side=e}update(e,t){let n=-Math.sign(e)*this.side,r=Math.abs(e),i=(n<0?80:136)*xl,a=t>0?Math.abs(e-this.previous)/t:0;if(this.previous=e,this.rotation=-e*this.side,this.lift=this.open=0,r<=i){this.motion=1;return}let o=Math.floor((r-i)/Cl),s=i+o*Cl,c=Math.min(s+46*xl,wl-.012),l=Math.min(1,(r-s)/(c-s)),u=El(l);this.rotation=n*(r-Sl*(o+u)),this.motion=t?Math.max(0,Math.min(1,this.motion+t*(a>.18?11:-4.6))):0,this.open=Tl(l/.18)*Tl((1-l)/.18)*(.93+.07*Tl(this.motion)),this.lift=this.open*Math.sin(u*Math.PI)}},{sin:tu,cos:nu,PI:ru}=Math,iu=M.smoothstep,au=e=>Math.exp(-e*e),ou=2698033,su=2302758,cu=class{p=[];uv=[];color=[];index=[];tint=new j;grid(e,t,n){let r=this.p.length/3,i=t+1;for(let a=0;a<=e;a++)for(let o=0;o<=t;o++)if(n(a/e,o/t),a<e&&o<t){let e=r+a*i+o;this.index.push(e,e+i,e+1,e+1,e+i,e+i+1)}}add(e,t,n,r,i,a,o){this.p.push(e*.001,(t-540)*.001,(n-80)*.001),this.uv.push(.24+.75*a,.147+o*1.35),this.tint.setHex(r).multiplyScalar(i),this.color.push(this.tint.r,this.tint.g,this.tint.b)}finish(e){let t=new at;t.setAttribute(`position`,new E(this.p,3)),t.setAttribute(`uv`,new E(this.uv,2)),t.setAttribute(`color`,new E(this.color,3)),t.setIndex(this.index),t.computeVertexNormals();let n=new mt(t,e);return n.position.set(-.375,.54,.08),n.receiveShadow=!0,n}};function lu(e){return 1.18-(e-552)*.00425}function uu(e,t){let n=nu(t),r=tu(t),i=153+30*iu(e,680,903)-7*iu(e,955,987),a=-20+.27*(e-540)+81*iu(e,740,1005),o=(161+159*iu(e,502,909)-a)*.5,s=e+17*tu(2*t+.73)+23*r,c=e=>au((s-e)*.081)-.66*au((s-e-12)*.146),l=5.8*c(594)+4.8*c(639)+6.4*c(672)+4.5*c(740)+3.6*au((t-.74-.26*tu(e*.02))/.13)-3.4*au((t+.76+.14*tu(e*.016))/.15)+.92*tu(e*.097+9*r)*tu(e*.036+4*t),u=2.2*au(t/.034)-1.4*au((Math.abs(t)-.06)/.018),d=a+o*(1-n)-l-u;return{x:(i+l)*r,y:e,z:d}}function du(e){let t=new cu;t.grid(72,70,(e,n)=>{let r=522+460*e,i=(n-.5)*2*ru,a=uu(r,i),o=au((i-lu(r))/.222)+au((r-573)/25),s=.64+.34*iu(r,568,750),c=.5*au((Math.abs(i)-1.21)/.045);t.add(a.x,a.y,a.z,ou,s*(1-c)*Math.max(.3,1-.6*o),n,e)}),t.grid(15,70,(e,n)=>{let r=uu(982,(n-.5)*2*ru),i=nu(e*ru*.5),a=r.x*i,o=249+(r.z-249)*i,s=r.y+24*tu(e*ru*.5)+7*au((i-.61)/.09);t.add(a,s,o,i<.68?1513500:ou,.84-.48*e,.5+a*.0025,(o-182)*.005)}),t.grid(114,6,(e,n)=>{let r=uu(574+e*408,(n-.5)*.064),i=Math.abs(n-.5),a=i<.11&&Math.round(114*e)%2==0,o=i<.11?a?7961470:3553081:1382169;t.add(r.x,r.y,r.z-1.6-1.4*au(i/.17),o,.8-.36*au((r.x-850*(.801-e))/35),.37+n*.025,e)});function n(e){t.grid(e?86:54,16,(n,r)=>{let i=(r-.5)*2,a=e?550+432*n:575+(n-.5)*19+i*22,o=e?lu(a)+i*.163:(n-.5)*2.65,s=uu(a,o),c=au((Math.abs(i)-.84)/.09),l=(e?7.4:5.7)+c*.94,u=Math.abs(i)>.95?1710877:2698029,d=.87+.12*nu(r*60)+.21*c;t.add(s.x+l*tu(o),s.y,s.z-l*nu(o),u,d,r*.18+.36,n)})}n(!0),n(!1);let r=new Ce([new T(-112,982,190),new T(-113,1006,193),new T(-118,1020,220),new T(-135,1028,259),new T(-218,1031,334),new T(-291,1028,445)]);t.grid(32,16,(e,n)=>{let i=n*2-1,a=lu(982)+i*.163,o=uu(982,a),s=au((Math.abs(i)-.84)/.09),c=7.4+s*.94,l=r.getPoint(e),u=iu(e,0,.42),d=l.x+(1-u)*(o.x+c*tu(a)+112)+u*i*20,f=l.y+s*.94*u,p=l.z+(1-u)*(o.z-c*nu(a)-190)+u*i*9;t.add(d,f,p,Math.abs(i)>.95?1447705:2500651,.87+.12*nu(n*60)+.21*s,.36+.18*n,e)});let i=t.finish(e);return i.castShadow=!0,i}function fu(e){let t=new cu;for(let e of[-1,1]){let n=e>0?105:125,r=new Ce([new T(74,492,132),new T(78,496,50),new T(90,519,-51),new T(106,551,-151),new T(116,584,-252),new T(121,600,-326),new T(122,603,-403),new T(122,586,-455),new T(123,536,-494),new T(117,473,-536),new T(n+3,398,-592),new T(n,358,-639)]).getSpacedPoints(88),i=new T;t.grid(88,34,(n,a)=>{let o=Math.round(n*88),s=r[o];i.subVectors(r[Math.min(o+1,88)],r[Math.max(0,o-1)]).normalize();let c=(a-.5)*2*ru+ru*.5,l=nu(c),u=tu(c),d=n*830,f=iu(n,.36,.723),p=iu(n,.78,1),m=l*e,h=.96+.04*tu(d*.022+e),g=d+21*m+7*tu(2*c+e*2)-4*e,_=1.6*tu(c*4+.018*d)+.85*tu(c*8-.012*d),v=.8+.23*u;for(let e of[100,129,161,201,245,323,406,470,500,539,664,718,754]){let t=(g-e+17*tu(c+e*.08))*.107;_+=(au(t-1.3)*2.9-au(t)*3.25)*h,v*=1-.29*au(t)}let y=au((m-.785)/.033),b=s.x*e+l*(83-22*f-13*p+_-y),x=80-17*f-12*p+4*au((n-.22)*7)+_,S=s.y-u*i.z*x,C=s.z+u*i.y*x,w=.32+.68*iu(n,.13,.29);t.add(b,S,C,su,v*w*(1-.47*y),a,n)}),t.grid(26,18,(r,i)=>{let a=i*ru,o=nu(a),s=tu(a),c=42+5*au((r-.72)/.18),l=Math.sqrt(Math.max(0,1-Math.max(1-7*r,5*r-4,0)**2)),u=42*au((r-.23)/.25),d=r>.25&&r<.65&&Math.abs(o)<.51&&Math.round(26*r)%2==0,f=e*n-6*r+c*o*l,p=309+(e>0?99:33)*r**1.7+(61+u)*l*s**.78,m=-582-275*r,h=s<.25?2697771:d?3684669:1381913;t.add(f,p,m,h,.47+.15*s,i,r)})}return t.finish(e)}function pu(e,t){let n=e.geometry.getAttribute(`position`),r=new T,i=new Map;for(let e=0;e<n.count;e++){r.fromBufferAttribute(n,e);let a=Math.floor(r[t]*10);i.has(a)||i.set(a,new dt),i.get(a).expandByPoint(r)}return Array.from(i.values(),e=>e.expandByScalar(.009))}var mu=class{coat;legs;bounds;frustum=new ie;clip=new A;constructor(e){this.coat=du(e),this.legs=fu(e),this.bounds=[pu(this.coat,`y`),pu(this.legs,`z`)]}fit(e,t){this.coat.position.set(-.375,.54+e,.08+t),this.legs.position.copy(this.coat.position)}update(e,t,n){this.coat.rotation.set(t/.45,0,-e/.45);for(let e=0;e<2;e++){let t=e?this.legs:this.coat;if(t.visible=!0,n){t.updateMatrix(),this.clip.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(t.matrix),this.frustum.setFromProjectionMatrix(this.clip),t.visible=!1;for(let n of this.bounds[e])if(this.frustum.intersectsBox(n)){t.visible=!0;break}}}}dispose(){this.coat.geometry.dispose(),this.legs.geometry.dispose()}},hu=.278,gu=.308,_u=new T(.189,-.0308,.08),vu=new ce().setFromAxisAngle(new T(1,0,0),.638),yu=new T(0,0,1),bu=new T(1,0,0),xu=new T(.186,-.127,.562),Su=class{side;root=new se;grip=new se;hold;sleeve;wrist=new be;fore=new be;crease=new be;upper=new be;shoulder=new be;base=new T;dir=new T;elbow=new T;axis=new T;bend=new ce;fingers=[];constructor(e,t){this.side=e,this.hold=new eu(e),this.root.scale.x=e,this.sleeve=new et(yl(e),t);let n=[this.wrist,this.fore,this.crease,this.upper,this.shoulder];this.sleeve.add(...n),this.sleeve.bind(new tt(n)),this.sleeve.frustumCulled=!1,this.sleeve.castShadow=this.sleeve.receiveShadow=!0,this.root.add(this.grip,this.sleeve)}wear(e){this.grip.add(e),e.traverse(e=>{e instanceof mt&&e.morphTargetInfluences&&this.fingers.push(e.morphTargetInfluences)})}update(e,t,n,r,i,a){let{wrist:o,fore:s,crease:c,upper:l,grip:u,base:d,dir:f,elbow:p,axis:m,bend:h}=this,g=this.hold;g.update(e,t);let _=this.side>0?i:0,v=Math.max(g.open,Math.sin(Math.PI*_));u.rotation.z=M.lerp(g.rotation,-.59+.09*g.rotation,_);for(let e of this.fingers)e[0]=v,e[1]=v**1.22;u.position.set(.006*v+.008*g.lift,0,.002*g.lift).applyQuaternion(u.quaternion),o.position.copy(_u).applyQuaternion(u.quaternion).add(u.position),o.quaternion.copy(u.quaternion).multiply(vu),d.copy(a),d.x+=n*this.side,d.y-=.376*r,d.z+=.927*r,f.subVectors(o.position,d);let y=f.length(),b=.043,x=.541,S=y<x?y:x-b*Math.expm1((x-y)/b);f.multiplyScalar(1/y),d.addScaledVector(f,y-S);let C=(gu*gu-hu*hu+S*S)/(2*S),w=Math.sqrt(Math.max(0,gu*gu-C*C));m.set(.29-.68*_,-1,-.28),m.addScaledVector(f,-m.dot(f)).normalize(),p.copy(d).addScaledVector(f,C).addScaledVector(m,w),f.subVectors(p,o.position).normalize(),m.set(0,0,1).applyQuaternion(o.quaternion),s.position.copy(o.position),s.quaternion.copy(h.setFromUnitVectors(m,f)).multiply(o.quaternion),o.quaternion.slerp(s.quaternion,.16),m.subVectors(d,p).normalize(),l.quaternion.copy(h.setFromUnitVectors(f,m)).multiply(s.quaternion),l.quaternion.slerp(h.setFromUnitVectors(yu,m),.63),l.position.copy(p).addScaledVector(m,-.278),this.shoulder.rotation.x=-.308,this.shoulder.position.copy(yu).applyQuaternion(this.shoulder.quaternion).multiplyScalar(-.5860000000000001).add(d),c.quaternion.copy(s.quaternion).slerp(l.quaternion,.5),c.position.set(0,0,-.278).applyQuaternion(c.quaternion).add(p)}},Cu=class{ready;shadowPose=0;root=new se;rack=new se;neutral=xu.clone();origin=xu.clone();arms;body;cloth;fabric;leather;threads=new ye({vertexColors:!0,roughness:.83});glove=[];disposed=!1;lean=0;thrust=0;tuck=0;constructor(e,t,n){if(this.cloth=n.alcantara.clone(),this.cloth.vertexColors=!0,this.cloth.color.setScalar(3.6),this.cloth.map=bl(),this.cloth.roughness=.81,this.cloth.normalScale.setScalar(.29),this.fabric=this.cloth.clone(),this.leather=n.rim.clone(),this.leather.onBeforeCompile=n.rim.onBeforeCompile,this.leather.vertexColors=!0,this.leather.color.setScalar(1/18),this.leather.normalScale.setScalar(.42),this.leather.roughness=.69,e.environment)for(let t of[this.leather,this.threads,this.cloth,this.fabric])t.envMap=e.environment,t.onBeforeRender=(e,n)=>{let r=n.environmentIntensity;t.envMapIntensity=r+.32*(1-M.smoothstep(r,.24,.85))};this.arms=[-1,1].map(e=>new Su(e,this.cloth)),this.root.visible=!1,this.body=new mu(this.fabric);let r=this.rack;this.neutral.applyQuaternion(t.pivot.quaternion).add(t.pivot.position),r.position.copy(t.pivot.position),r.quaternion.copy(t.pivot.quaternion),r.add(...this.arms.map(e=>e.root)),this.root.add(r,this.body.coat,this.body.legs),e.add(this.root),this.ready=this.load()}async load(){let e=await new bo().setMeshoptDecoder(xo).loadAsync(`./cockpit/arms/glove.glb`);if(e.scene.traverse(e=>{if(!(e instanceof mt))return;let t=e.material.name===`Sewing`;e.material.dispose(),this.disposed?e.geometry.dispose():(this.glove.push(e.geometry),e.material=t?this.threads:this.leather,e.castShadow=e.receiveShadow=!0)}),!this.disposed)for(let t of this.arms)t.wear(e.scene.clone())}fit(e,t,n){this.rack.position.copy(e.position),this.rack.quaternion.copy(e.quaternion),this.body.fit(t,n),this.origin.copy(this.neutral),this.origin.y+=t,this.origin.z+=n,this.origin.sub(e.position).applyAxisAngle(bu,-e.rotation.x)}update(e,t,n,r=0,i=0,a){if(this.shadowPose=e,(!this.root.visible||t>.15)&&(t=0),this.root.visible=n&&this.glove.length>0&&!this.disposed,!this.root.visible)return;let o=t>0?1-Math.exp(-t*11):1;this.lean=M.lerp(this.lean,M.clamp(-.0016*i,-.016,.016),o),this.thrust=M.lerp(this.thrust,M.clamp(.0019*r,-.027,.011),o);let s=a?M.smoothstep(-a.rotation.y,.12,.49)*M.smoothstep(-a.rotation.x,.36,.78):0,c=a?M.smoothstep(a.position.x,-.322,-.241)*(1-M.smoothstep(a.position.z,.114,.194)):0,l=Math.max(s,c);this.tuck=Math.max(c,M.lerp(this.tuck,l,t>0?1-Math.exp(-t*12):1)),this.shadowPose+=.7*this.tuck+this.lean+this.thrust,this.body.update(this.lean,this.thrust,a);for(let n of this.arms)n.update(e,t,this.lean,this.thrust,this.tuck,this.origin),this.shadowPose+=.18*n.hold.open+.13*n.hold.rotation}dispose(){this.disposed=!0,this.root.removeFromParent();for(let e of this.arms)e.sleeve.skeleton.dispose(),e.sleeve.geometry.dispose();this.body.dispose(),this.cloth.map?.dispose();for(let e of this.glove)e.dispose();this.threads.dispose(),this.cloth.dispose(),this.fabric.dispose(),this.leather.dispose()}},wu=class{dash=new _o;media=xn(`media`);wheel;trim;arms;lights;interact;seat;fitDriver(e,t){this.seat.fit(e,t)&&(this.arms.fit(this.wheel.pivot,e,t),this.lights.invalidate())}assemble(e,t,r){let i=e.cabin;e.screenGlass=this.media.cover;let a=r?.(t),o=n&&!a?co(t):null,s=a?.s??o?.s??Eo(t);a?(this.wheel=a.wheel,this.trim=a.trim,i.add(t.body)):o?(this.wheel=new oo(t.body,o.legend),this.trim=new uo(t.body,this.wheel.pivot,o.ambient),i.add(t.body)):(this.wheel=new mn(s),this.trim=new cr(s),i.add(wo(t,s))),i.add(this.wheel.pivot,this.trim.root,this.dash.screen.holder,this.media.holder),this.seat=new Sr(t.body,this.wheel.pivot),i.environment=ho(e.gpu).texture,this.lights=new yo(i,!0),this.arms=new Cu(i,this.wheel,s),e.post.shutter.connect(this.wheel.wheel,this.arms.arms,[this.dash.screen.face,this.media.face]),this.interact=new Ei(e.gpu.domElement,e.driver.local,this.wheel,this.trim,this.media.face)}},Tu={m4:{name:`M4 Competition`,short:`BMW M4`,brand:`BMW M`,body:`G82`,type:`Купе`,engine:`S58 · 3,0 л R6`,time:`3,5 с`,drive:`M xDrive`,paint:`#8ba2b6`,accent:`#ff4439`},e63:{name:`E 63 S`,short:`AMG E 63 S`,brand:`Mercedes-AMG`,body:`W213`,type:`Седан`,engine:`M177 · 4,0 л V8`,time:`3,4 с`,drive:`4MATIC+`,paint:`#131821`,accent:`#87ddff`},e60:{name:`M5`,short:`BMW M5`,brand:`BMW M`,body:`E60`,type:`Седан`,engine:`S85 · 5,0 л V10`,time:`4,7 с`,drive:`Задний`,paint:`#39578d`,accent:`#ff6842`},c219:{name:`CLS 63 AMG`,short:`CLS 63 AMG`,brand:`Mercedes-Benz`,body:`C219`,type:`Купе`,engine:`M156 · 6,2 л V8`,time:`4,5 с`,drive:`Задний`,paint:`#a1a8b0`,accent:`#efc65e`}},Eu=e=>rs[e],ed=[`Мощность`,`Крутящий момент`,`0–100 км/ч`,`Привод`],td=`nightshift.garage.favourites`;function nd(e){let t=m[e];return[Math.round(t.maxPower*1.35962)+` л. с.`,t.maxTorque+` Н·м`,Tu[e].time,Tu[e].drive]}function rd(e,n,r){let i=ss(n),a=r?640:405;if(t)F(e,0,64,1280,448,`#100f0d`,`#040303`),Ca(e,a,304,r?820:478,193,`#65503a79`),Ca(e,a,322,r?855:546,2,`#d7ad6e55`);else if(F(e,0,64,1280,448,i?`#020819`:`#090c11`,i?`#030a1c`:`#020305`),i)Ca(e,a,285,r?915:691,230,`#074777`),Ca(e,a,297,r?785:458,2,`#83deff80`),Ca(e,a,377,413,58,`#0473b752`);else if(F(e,0,64,a*2,373,`#13171c`,`#0c0f13`,!0),Ca(e,a,374,a*1.5,162,`#27334570`),!r)for(let[t,n]of[`#1988ce`,`#134ea8`,`#c31728`].entries()){let r=535+71*t,i=e.createLinearGradient(0,64,0,245);i.addColorStop(0,n+`00`),i.addColorStop(.63,n+`3f`),i.addColorStop(1,n+`00`),e.fillStyle=i,e.beginPath(),e.moveTo(r,64),e.lineTo(r+70,64),e.lineTo(r-35,245),e.lineTo(r-105,245),e.fill()}}function id(e,t){let{p:n}=e,r=n.c;F(r,0,0,1280,65,`#010611`,`#04203b`),Ca(r,637,74,598,61,`#00558691`);for(let[e,t,n]of[[0,106,!1],[86,203,!1],[1175,106,!0]])r.save(),r.translate(n?e+t:e,0),n&&r.scale(-1,1),r.beginPath(),r.moveTo(0,0),r.lineTo(t,0),r.lineTo(t-24,42),r.quadraticCurveTo(t-35,60,t-51,60),r.lineTo(0,60),r.strokeStyle=`#407fab`,r.lineWidth=1.6,r.stroke(),r.clip(),F(r,0,0,t,60,`#010814`,`#062d51`),Ca(r,37,55,66,33,`#1685cf91`),r.restore();N(r,`home`,42,31,30),N(r,`back`,144,31,29),L(r,`Назад`,171,32,25),L(r,e.title,640,34,30,K,`center`,516),fi(r,929,31,142,!0),L(r,Ta(t),1125,32,26,K,`center`),N(r,`apps`,1238,31,31),n.add(`@home`,0,0,91,64,()=>e.home()),n.add(`@back`,92,0,190,64,()=>e.back()),n.add(`@apps`,1187,0,93,64,()=>e.go(`apps`))}var ad=class{preview=o;photos=new Map;decoded=new Set;failed=new Set;favourites=new Set;constructor(){try{let e=JSON.parse(localStorage.getItem(td)??`[]`);if(Array.isArray(e))for(let t of as)e.includes(t)&&this.favourites.add(t)}catch{}}open(e){this.preview=o,e.sound.prepareDoor(this.preview);for(let t of as){if(t===r||this.photos.has(t)&&!this.failed.has(t))continue;this.failed.delete(t);let n=new Image;this.photos.set(t,n),n.src=`./cockpit/`+ns[t]+`.webp`,n.decode().then(()=>{this.decoded.add(t),e.refresh()},()=>{this.failed.add(t),e.refresh()})}}drawCar(e,t,n,i,a){t!==r&&!this.decoded.has(t)?L(e,this.failed.has(t)?Eu(t):`Загрузка…`,n,i,25,W,`center`,a):gr(e,n,i,a,this.photos.get(t))}select(e,t){this.preview!==t&&(this.preview=t,t!==r&&e.sound.prepareDoor(t),e.p.motion.fade(),e.p.focus=e.p.hovered=``),e.page!==`garage`&&e.go(`garage`),e.refresh()}turn(e,t=1){this.select(e,as[(as.indexOf(this.preview)+t+as.length)%as.length])}star(e,t,n,r){let i=this.favourites.has(t);N(e.p.c,`star`,n,r,43,i?`#ffcd62`:W,1.4,i),e.p.add(`star-`+t,n-42,r-39,84,78,()=>{i?this.favourites.delete(t):this.favourites.add(t);try{localStorage.setItem(td,JSON.stringify([...this.favourites]))}catch{}e.refresh()})}button(e,n,r,i,a,o,s,c,l,u=!1){let{p:d}=e,f=d.c,p=ss(this.preview);if(t)return d.button(n,r,i,a,o,s,c,l,u);u&&(F(f,i,a,o,s,p?`#062139`:`#4a0b0f`,p?`#0875ba`:`#941e24`),p&&Ca(f,i+o/2,a+s,o*.8,9,`#41dfffad`),P(f,i,a+s-2,i+o,a+s-2,Tu[this.preview].accent,4)),f.strokeStyle=u?p?`#a1ebff`:`#be3c41`:p?`#4883b4`:`#82909e`,f.lineWidth=1,f.strokeRect(i+.5,a+.5,o-1,s-1);let m=u?q?31:27:24;f.font=`400 `+m+`px Drive, Arial, sans-serif`;let h=Math.min(f.measureText(r).width,o-56),g=i+(o-h-38)/2;N(f,l,g+13,a+s/2,27),L(f,r,g+37,a+s/2+1,m,K,`left`,h+2),d.add(n,i,a,o,s,c)}action(e,t=810){let n=this.preview===r,i=n?`Вернуться в авто`:`Пересесть в `+Tu[this.preview].short;this.button(e,`confirmCar`,i,t,437,1280-t,75,()=>{n?e.home():e.inDrive?e.go(`replaceCar`):e.transfer(this.preview)},n?`check`:`car`,!0)}stage(e){let{p:n}=e,i=n.c,a=this.preview,o=Tu[a],s=ss(a);fi(i,32,103,s?141:81,s),L(i,o.name,s?191:132,104,36),L(i,o.body,(s?191:132)+i.measureText(o.name).width*(r===`c219`?1.25:1)+18,104,22,W),this.star(e,a,758,103),this.drawCar(i,a,405,286,s?628:610);for(let t of[-1,1]){let r=t<0?0:728;i.fillStyle=`#ffffff08`,i.fillRect(r+3,186,79,148),N(i,t<0?`back`:`next`,r+42,260,41,W),n.add(t<0?`gprev`:`gnext`,r,153,82,239,()=>this.turn(e,t))}n.add(`hero`,84,145,640,282,()=>this.turn(e));let c=cs(a)?[`e60`,`c219`]:[`m4`,`e63`];for(let[r,l]of c.entries()){let c=a===l,u=r?998:831,d=r?258:167;c&&t?nr(i,u,65,d,70):c?(F(i,u,65,d,70,s?`#02213b`:`#0a0a0e`,s?`#0777ba`:`#35141b`),P(i,u,133,u+d,133,o.accent,4)):P(i,u,135,u+d,135,`#ffffff3d`),L(i,Tu[l].brand,u+d/2,101,25,c?K:W,`center`),n.add(r?`gAMG`:`gBMW`,u,65,d,71,()=>this.select(e,l))}let l=nd(a);for(let[e,t]of ed.entries()){let n=e%2?1052:831,r=159+Math.floor(e/2)*85;L(i,t,n,r,q?23:21,W,`left`,205),L(i,l[e],n,r+34,q?30:27,K,`left`,205),P(i,n,r+60,n+204,r+60,`#ffffff29`)}L(i,`Характеристики`,836,335,25,K,`left`,a===r?213:314),a===r&&L(i,`За рулём`,1207,334,21,`#8fe7c5`,`right`,127),N(i,`next`,1239,334,24,t?ar:s?`#75ddff`:W),n.add(`spec`,831,305,425,60,()=>e.go(`spec`)),this.button(e,`carList`,`Каталог`,831,369,208,56,()=>e.go(`carList`),`apps`),this.button(e,`compare`,`Сравнить`,1048,369,208,56,()=>e.go(`compare`),`bars`);let u=810/as.length;for(let[c,l]of as.entries()){let d=c*u,f=a===l;t?nr(i,d,437,u-2,75,f):F(i,d,437,u-2,75,f?s?`#030b1d`:`#1a1d24`:s?`#041024`:`#20262f`,f?s?`#0465a1`:`#290f15`:s?`#041024`:`#20262f`),f&&P(i,d,510,d+u-2,510,t?wa:o.accent,4),l===r?N(i,`check`,d+20,475,20,`#8fe7c5`):(i.fillStyle=Tu[l].paint,i.strokeStyle=`#e2ecfeac`,i.lineWidth=1.5,i.beginPath(),i.arc(d+19,475,6.5,0,Math.PI*2),i.fill(),i.stroke()),L(i,Tu[l].short,d+u/2+10,476,25,f?K:W,`center`,u-46),n.add(`pick-`+l,d,437,u,75,()=>this.select(e,l))}this.action(e)}browse(e,n){let{p:i}=e,a=i.c;if(n)L(a,`СРАВНЕНИЕ`,640,139,20,W,`center`,220,600),this.button(e,`back`,`В гараж`,534,164,212,56,()=>e.back(),`back`),ed.forEach((e,t)=>{let n=254+t*46;P(a,24,n,1256,n,`#ffffff2b`),L(a,e,640,n+24,22,W,`center`)}),[this.preview,this.preview===r?o:r].forEach((t,n)=>{let o=n?1007:273,s=Tu[t],c=()=>this.select(e,t);nd(t).forEach((e,t)=>L(a,e,o,278+t*46,26,K,`center`)),i.add(`view-`+t,o-213,72,426,177,c),L(a,s.short+`   ·   `+s.body,o,96,31,K,`center`,445),this.drawCar(a,t,o,184,298),this.button(e,`show-`+t,`К `+s.short,n*644,437,636,75,c,n?`next`:`back`,t!==r)});else{let n=[...as].sort((e,t)=>+this.favourites.has(t)-this.favourites.has(e));for(let[o,s]of n.entries()){let n=Tu[s],c=o%2*640,l=64+Math.floor(o/2)*224,u=()=>this.select(e,s);t?nr(a,c+2,l+2,636,220,s===this.preview):F(a,c+2,l+2,636,220,s===this.preview?`#223044`:`#151c25`,`#070b12`,!0),P(a,c+2,l+222,c+638,l+222,s===this.preview?t?wa:n.accent:`#ffffff23`,2),this.drawCar(a,s,c+144,l+115,285),L(a,n.short,c+296,l+50,30,K,`left`,245),L(a,n.body+`   ·   `+n.type,c+296,l+98,24,W,`left`,312),L(a,n.engine,c+296,l+134,23,W,`left`,312),L(a,s===r?`За рулём`:`Посмотреть`,c+296,l+183,24,s===r?`#8fe7c5`:K),N(a,`next`,c+581,l+183,24,W),this.star(e,s,c+585,l+48),i.add(`view-`+s,c+2,l+2,283,217,u),i.add(`show-`+s,c+287,l+2,350,217,u)}}}details(e){let{p:t}=e,n=t.c,r=this.preview,i=Tu[r],a=m[r];L(n,Eu(r),352,116,34,K,`center`,600),this.drawCar(n,r,350,259,586),L(n,i.body+`   ·   `+i.type+`   ·   `+i.engine,352,399,25,W,`center`);let o=r===`e60`?`7-ст. SMG III`:r===`c219`?`7-ст. SPEEDSHIFT`:a.gears.length-1+`-ст. АКПП`,s=[...nd(r),o,a.mass.toLocaleString(`ru-RU`)+` кг`,a.tank+` л`];[...ed,`Коробка передач`,`Масса`,`Бак`].forEach((e,t)=>{let r=93+t*51;L(n,e,721,r,25,W,`left`,225),L(n,s[t],1240,r,27,K,`right`,280),P(n,721,r+25,1240,r+25,`#ffffff26`)}),this.button(e,`back`,`В гараж`,0,437,637,75,()=>e.back(),`back`),this.action(e,643)}confirm(e){let{p:t,run:n}=e,r=t.c;this.drawCar(r,this.preview,640,178,415),L(r,`Пересесть в `+Tu[this.preview].short+`?`,640,302,37,K,`center`);let i=e.ranked&&n.score?`Набранные очки пойдут в зачёт.`:`Новый заезд начнётся с нуля.`;L(r,`Текущий заезд завершится. `+i,640,363,26,W,`center`,1180),this.button(e,`cancel`,`Остаться`,0,437,637,75,()=>e.back(),`back`),this.button(e,`confirm`,`Завершить и пересесть`,643,437,637,75,()=>e.transfer(this.preview),`car`,!0)}draw(e,t){let n=e.p.c;switch(rd(n,this.preview,e.page!==`garage`),e.page){case`garage`:this.stage(e);break;case`carList`:case`compare`:this.browse(e,e.page===`compare`);break;case`spec`:this.details(e);break;case`replaceCar`:this.confirm(e)}n.save(),n.resetTransform(),e.period?e.period.header(e,t,e.title):ss(this.preview)?id(e,t):Cn(e,t,e.title,!1),n.restore()}},od=`https://github.com/Vovamujik/nightshift-beta/releases/download/wheel-v0.2.2/NIGHTSHIFT-Wheel-Windows-x64.zip`;function sd(e){return JSON.stringify([e.id,e.mapping,e.axes.length,e.buttons.length])}var cd={ShiftLeft:`Передача вверх`,ControlLeft:`Передача вниз`,KeyE:`Пуск двигателя`,KeyG:`Селектор`,KeyM:`Автомат / ручной`,Space:`Ручник`,Digit1:`M1`,Digit2:`M2`,KeyP:`Парковка`,KeyV:`Дворники`,KeyL:`Свет`,KeyK:`Дальний свет`,KeyQ:`Левый поворот`,KeyR:`Правый поворот`,KeyH:`Аварийка`,Tab:`Меню`,ArrowUp:`Вверх`,ArrowDown:`Вниз`,ArrowLeft:`Влево`,ArrowRight:`Вправо`,Enter:`Выбрать`,Backspace:`Назад`,KeyN:`Повторить заезд`,KeyC:`Взгляд вперёд`,KeyF:`Сменить камеру`,CapsLock:`Дальний при удержании`,Reverse:`Задний ход / D`},ld=Object.keys(cd),ud=(e,t=-1,n=1)=>Number.isFinite(e)&&e>=t&&e<=n,dd=e=>Number.isInteger(e)&&ud(e,0,255),fd=e=>typeof e==`string`&&e.length>0&&e.length<2048,pd=.065,md=.18;function hd(e){if(e===null)return!0;if(!e||!fd(e.device)||!dd(e.index)||e.kind!==`button`&&e.kind!==`axis`)return!1;let t=e.kind===`button`?0:-1;return ud(e.rest,t)&&ud(e.full,t)&&Math.abs(e.full-e.rest)>=md}function gd(e,t){let n=n=>n?.device===e.device&&n.kind===`button`&&n.index===t;return n(e.throttle)||n(e.brake)}function _d(e,t){return!e||!t||e.device!==t.device||e.kind!==t.kind||e.index!==t.index?!1:e.kind!==`axis`||e.rest!==t.rest||(e.full-e.rest)*(t.full-t.rest)>=0}function vd(e){if(!e||!fd(e.device)||typeof e.enabled!=`boolean`||!ud(e.deadzone,0,.15)||!ud(e.range,.2,1)||e.ffbStrength!==void 0&&(!Number.isInteger(e.ffbStrength)||!ud(e.ffbStrength,5,30))||e.ffbInvert!==void 0&&typeof e.ffbInvert!=`boolean`)return!1;let t=e.steering;if(!t||!dd(t.axis)||!ud(t.centre)||!ud(t.left)||!ud(t.right)||(t.left-t.centre)*(t.right-t.centre)>=0||Math.min(Math.abs(t.left-t.centre),Math.abs(t.right-t.centre))<pd)return!1;for(let n of[e.throttle,e.brake])if(!hd(n)||n?.device===e.device&&n.kind===`axis`&&n.index===t.axis)return!1;if(_d(e.throttle,e.brake)||!e.buttons||typeof e.buttons!=`object`||Array.isArray(e.buttons))return!1;let n=new Set;for(let[t,r]of Object.entries(e.buttons)){if(!Object.hasOwn(cd,t)||!dd(r)||n.has(r)||gd(e,r))return!1;n.add(r)}return!0}function yd(e,t){return R((e-t)/(1-t))}function bd(e,t){if(!Number.isFinite(e))return 0;let{centre:n,left:r,right:i}=t.steering,a=e-n,o=a*(i-n)>0,s=a/((o?i:r)-n)/t.range;return s<=t.deadzone?0:yd(s,t.deadzone)*(o?1:-1)}function xd(e){return Number.isFinite(e?.value)?e.value:Number(!!e?.pressed)}function Sd(e,t){if(!e)return 0;let n=t.find(t=>t.key===e.device)?.pad;if(!n)return 0;let r=e.kind===`axis`?n.axes[e.index]:xd(n.buttons[e.index]);return Number.isFinite(r)?yd((r-e.rest)/(e.full-e.rest)/.98,.025):0}var Cd=class{device;neutral=new Map;steering;throttle=null;brake=null;constructor(e){this.device=e}centre(e){this.neutral.clear();for(let{pad:t,key:n}of e)this.neutral.set(n,{axes:Array.from(t.axes),buttons:t.buttons.map(xd)});this.steering=void 0,this.throttle=this.brake=null}turn(e,t){let n=this.neutral.get(this.device)?.axes;if(!n)return!1;if(t){let t=-1,r=pd;if(e.axes.forEach((e,i)=>{let a=Math.abs(e-n[i]);ud(e)&&a>=r&&(t=i,r=a)}),t<0)return!1;this.steering={axis:t,centre:n[t],left:e.axes[t],right:n[t]}}else{let t=this.steering;if(!t)return!1;let n=e.axes[t.axis];if(!ud(n)||Math.abs(n-t.centre)<pd||(n-t.centre)*(t.left-t.centre)>=0)return!1;t.right=n}return!0}movement(e,t){let n=null,r=t?md:pd;for(let{key:i,pad:a}of e){let e=this.neutral.get(i);if(!e||!t&&i!==this.device)continue;let o=(e,a,o,s)=>{if(t&&e===`axis`&&i===this.device&&this.steering?.axis===a)return;let c=Math.abs(o-s);ud(o)&&c>=r&&(n={device:i,kind:e,index:a,rest:s,full:o},r=c)};t&&a.buttons.forEach((t,n)=>o(`button`,n,xd(t),e.buttons[n])),a.axes.forEach((t,n)=>o(`axis`,n,t,e.axes[n]))}return n}pedal(e,t){return e===`brake`&&_d(this.throttle,t)?!1:(this[e]=t,!0)}finish(e){if(!this.steering)return;let t={device:this.device,steering:{...this.steering},throttle:this.throttle,brake:this.brake,range:1,deadzone:e?.deadzone??.015,buttons:{...e?.buttons},enabled:!0};e?.ffbStrength!==void 0&&(t.ffbStrength=e.ffbStrength),e?.ffbInvert!==void 0&&(t.ffbInvert=e.ffbInvert);for(let e of ld){let n=t.buttons[e];n!==void 0&&gd(t,n)&&delete t.buttons[e]}return vd(t)?t:void 0}};function wd(e,t,n,r,i,a,o=wn,s=`left`,c=400){e.font=c+` `+a+`px Drive, Arial, sans-serif`,e.textBaseline=`middle`,e.textAlign=s,e.fillStyle=o,e.fillText(t,n,r,i)}function Td(e,t,n,r,i,a,o,s,c=!1){c?yn(e,n,r,i,a,!0):(e.fillStyle=`#252930`,e.fillRect(n,r,i,a),P(e,n,r+a-1,n+i,r+a-1,`#697079`,2)),wd(e,o,n+i/2,r+a/2,i-36,30,wn,`center`,500),t.push({x:n,y:r,w:i,h:a,click:s})}function Ed(e,t,n,r=26){e.font=`400 `+r+`px Arial, sans-serif`;let i=(t||`USB-контроллер`).replace(/\s*\((?:standard gamepad|vendor:).*\)$/i,``).trim();if(e.measureText(i).width<=n)return i;let a=Math.min(80,i.length);for(;a&&e.measureText(i.slice(0,a)+`…`).width>n;)a--;return i.slice(0,a)+`…`}function ef(e,t,n,r){let i=bd((t.find(n.device)?.pad)?.axes[n.steering.axis]??n.steering.centre,n),a=(t,n,i,a=!1,o=!1)=>{let s=o?n===`Газ`?`W`:`S`:(a&&i?i<0?`←  `:`→  `:``)+Math.round(Math.abs(i)*100)+` %`;U(e,n,t,r,25,br,`left`,400),U(e,s,t+247,r,25,wn,`right`,400);let c=t+123.5;P(e,t,r+29,t+247,r+29,`#474b52`,6),a&&P(e,c,r+17,c,r+40,`#d7dbe2`,2);let l=a?c:t;i&&P(e,l,r+29,l+i*(a?123.5:247),r+29,_n,7)};a(379,`Руль`,i,!0),a(681,`Газ`,Sd(n.throttle,t.devices),!1,!n.throttle),a(979,`Тормоз`,Sd(n.brake,t.devices),!1,!n.brake)}function tf(e,t,n,r){e.save(),e.translate(t,n),e.rotate(r*1.03);let i=(t,n,r)=>{e.strokeStyle=n,e.lineWidth=r,e.beginPath(),e.arc(0,0,t,0,Math.PI*2),e.stroke()};for(let t of[-1,1])P(e,15*t,0,59*t,-4,`#adb5c2`,10),P(e,t*9,13,t*5,59,`#adb5c2`,6);i(19,`#d7dbe2`,5),i(61,`#d7dbe2`,10),P(e,0,-68,0,-53,_n,10),e.restore(),r&&(e.save(),e.translate(t,n),e.scale(r,1),e.strokeStyle=_n,e.lineWidth=5,e.beginPath(),e.arc(0,0,82,-1.45,-.33),e.stroke(),P(e,61,-34,78,-25,_n,5),P(e,78,-25,85,-43,_n,5),e.restore())}function nf(e,t,n,r){for(let i of[!1,!0]){let a=r===i,o=i?t+22:t-68,s=i?42:66,c=i?n-47:n-28,l=i?107:63;P(e,o+s/2,n-69,o+s/2,c,a?_n:br,8),e.strokeStyle=a?_n:br,e.lineWidth=5,e.beginPath(),e.roundRect(o,c,s,l,7),e.stroke();for(let t=c+14;t<c+l-7;t+=13)P(e,o+8,t,o+s-8,t,a?_n:br,3)}}var rf=[[`Поставьте руль прямо`,`Нажмите и отпустите обе педали.`,`Оставьте руль по центру, снимите ноги с педалей.`],[`Поверните руль влево`,`Выберите удобный предел поворота.`,`Удерживайте руль и нажмите «Далее».`],[`Поверните руль вправо`,`Поверните на такой же угол вправо.`,`Удерживайте руль и нажмите «Далее».`],[`Нажмите газ до упора`,`Верните руль в центр. Держите только газ.`,`Если нет педали газа, оставьте её на W.`],[`Нажмите тормоз до упора`,`Отпустите газ. Держите только тормоз.`,`Если нет педали тормоза, оставьте его на S.`]],af=5,of=typeof location<`u`&&location.origin===`https://vovamujik.github.io`&&location.pathname.startsWith(`/nightshift-beta/`),sf=()=>window.open(od,`_blank`,`noopener,noreferrer`),cf=class{wheel;leave;selected=``;cursor=1;calibration;step=0;review;feedback=!1;offer=!1;diagnostics=!1;buttons=!1;listening=!1;held=[];note=``;constructor(e,t){this.wheel=e,this.leave=t}open(){this.selected=this.wheel.suggested?.key??``,this.home()}home(e=``){this.offer=this.diagnostics=this.feedback=this.buttons=this.listening=!1,this.calibration=this.review=void 0,this.step=0,this.cursor=1,this.note=e}get device(){let e=this.wheel.find(this.selected);if(e)return e;this.selected&&this.home(`Устройство отключено`);let t=this.wheel.suggested;return this.selected=t?.key??``,t}back(){this.offer?this.home():this.diagnostics?this.diagnostics=!1:this.listening?(this.listening=!1,this.note=``):this.calibration&&this.step>0?(this.step--,this.review=void 0,this.note=``,this.cursor=0):this.feedback?(this.home(),this.cursor=6):this.calibration||this.buttons?this.home():this.leave()}confirmOffer(e,t){let n=this.wheel,r=n.profile(e.key),i=n.bridge;i&&r&&(t?i.possible?(this.note=i.unavailable(r),this.note||(i.enable(r),this.offer=!1,this.feedback=!0,this.cursor=1)):(i.rescan(),this.note=`Проверяю драйвер…`):(i.disable(),this.home(`Калибровка сохранена   ·   Отдача выключена`)))}setupRows(e){let t=this.wheel,n=t.profile(e.key),r=[{name:`Устройство`,value:e.pad.id,adjust:!0,set:n=>{let r=t.devices.indexOf(e);this.selected=t.devices[ei(r+n,t.devices.length)]?.key??``,this.note=``}},{name:n?`Калибровка`:`Настроить руль и педали`,value:n?`Повторить    ›`:`Начать    ›`,set:()=>{t.bridge?.pad===e.pad&&t.bridge.disable(),this.calibration=new Cd(e.key),this.step=0,this.cursor=0,this.note=``}}],i=t.bridge;return n&&i?.pad===e.pad&&this.feedback?[r[0],{name:`Силовая отдача`,value:i.enabled?`Вкл.`:i.waiting?`Ожидание…`:i.possible?`Выкл.`:`Проверить снова    ›`,set:()=>{i.enabled||i.waiting?i.disable():i.possible?(this.note=i.unavailable(n),this.note||i.enable(n)):i.rescan()}},{name:`Сила`,value:(n.ffbStrength??10)+` %`,adjust:!0,set:e=>t.configure({...n,ffbStrength:R((n.ffbStrength??10)+e*5,5,30)})},{name:`Направление`,value:n.ffbInvert?`Обратное`:`Обычное`,adjust:!0,set:()=>{i.disable(),t.configure({...n,ffbInvert:!n.ffbInvert}),this.note=`Проверьте направление на малой скорости`}},{name:`Диагностика DirectInput`,value:`Команды и статус    ›`,set:()=>{this.diagnostics=!0}},{name:`Вернуться к настройкам руля`,value:`‹`,set:()=>this.back()}]:(n&&r.push({name:`Лепестки и кнопки`,value:Object.keys(n.buttons).length+` назначено    ›`,set:()=>{this.buttons=!0,this.cursor=0,this.note=``}},{name:`Мёртвая зона руля`,value:+(n.deadzone*100).toFixed(1)+` %`,adjust:!0,set:e=>t.configure({...n,deadzone:R(Math.round(n.deadzone*200)+e,0,30)/200})},{name:`Полный поворот`,value:Math.round(n.range*100)+` % хода`,adjust:!0,set:e=>t.configure({...n,range:R(Math.round(n.range*20)+e,4,20)/20})},{name:`Управление рулём`,value:n.enabled?`Вкл.`:`Выкл.`,adjust:!0,set:()=>t.configure({...n,enabled:!n.enabled})}),n&&i?.pad===e.pad&&r.push({name:`Силовая отдача`,value:(i.enabled?`Вкл.`:i.possible?`Выкл.`:`Недоступна`)+`    ›`,set:()=>{this.feedback=!0,this.cursor=1,this.note=``}}),!n?.enabled&&t.canChoosePad(e)&&r.push({name:`Использовать как геймпад`,value:t.isPad(e)?`Вкл.`:`Выкл.`,adjust:!0,set:()=>t.useAsPad(e.key,!t.isPad(e))}),r)}next(e,t=!1){let n=this.calibration,r=this.wheel.devices,i=e=>{this.note=e};if(this.note=``,this.step===0)n.centre(r);else if(this.step<=2){if(!n.turn(e.pad,this.step===1))return i(this.step===1?`Поверните руль чуть сильнее`:`Нужен поворот в другую сторону`)}else if(this.step<=4){let a=t?null:n.movement(r,!0);if(!t&&!a)return i(`Педаль не сработала. Удерживайте её до нажатия «Далее».`);if(!n.pedal(this.step===3?`throttle`:`brake`,a))return i(`Это газ. Отпустите его и нажмите только тормоз.`);if(this.step===4&&(this.review=n.finish(this.wheel.profile(e.key)),!this.review))return i(`Не удалось определить оси. Начните заново.`)}else{let t=this.review;if(!this.wheel.complete(t))return i(`Подключите педали или повторите настройку`);if(Sd(t.throttle,r)||Sd(t.brake,r))return i(`Для сохранения отпустите обе педали`);if(Math.abs(bd(e.pad.axes[t.steering.axis],t))>.08)return i(`Для сохранения верните руль в центр`);let n=!this.wheel.profile(e.key);this.wheel.configure(t)&&(this.home(`Калибровка завершена`),n&&this.wheel.bridge?.pad===e.pad&&(this.offer=!0,this.cursor=0,this.note=``));return}this.cursor=0,this.step++}listen(e,t){this.cursor=t,this.held=e.pad.buttons.map(e=>e.pressed),this.listening=!0,this.note=``}bind(e,t){let n=ld[this.cursor],r={...e.buttons};if(t===void 0)delete r[n];else{if(gd(e,t)){this.note=`Эта кнопка уже работает как педаль`;return}for(let e of ld)r[e]===t&&delete r[e];r[n]=t}this.wheel.configure({...e,buttons:r}),this.listening=!1,this.note=t===void 0?`Назначение снято`:cd[n]+`   ·   Кнопка `+(t+1)}get capturing(){return this.listening||!!this.calibration}scanButtons(){if(!this.listening)return!1;let e=this.device;if(!e||!this.listening)return!1;let t=this.wheel.profile(e.key);for(let n=0;n<e.pad.buttons.length;n++){let r=e.pad.buttons[n].pressed,i=r&&!this.held[n];if(this.held[n]=r,i)return this.bind(t,n),!0}return!1}key(e){if(e===`Backspace`){this.back();return}let t=this.device,n=e===`Enter`||e===`NumpadEnter`;if(!t){n&&this.wheel.bridge?.rescan(),n&&of&&sf();return}if(this.diagnostics){(n||e===`ArrowLeft`)&&this.back();return}let r=e===`ArrowDown`||e===`ArrowUp`,i=e===`ArrowLeft`||e===`ArrowUp`?-1:1;if(this.note=``,this.offer)n?this.confirmOffer(t,this.cursor===1):this.cursor=1-this.cursor;else if(this.calibration)n?this.next(t,this.cursor===1):(this.step===3||this.step===4)&&(this.cursor=1-this.cursor);else if(this.buttons){if(this.listening)n&&this.bind(this.wheel.profile(t.key));else if(n)this.listen(t,this.cursor);else if(r)this.cursor=ei(this.cursor+i,ld.length);else{let e=ei(Math.floor(this.cursor/af)+i,Math.ceil(ld.length/af));this.cursor=Math.min(ld.length-1,e*af+this.cursor%af)}}else{let e=this.setupRows(t);this.cursor>=e.length&&(this.cursor=1),r?this.cursor=ei(this.cursor+i,e.length):n||e[this.cursor].adjust?e[this.cursor].set(i):i<0?this.back():this.feedback&&this.cursor===1||e[this.cursor].set(i)}}draw(e,t){let n=this.device,r=(n,r,i,a,o,s,c)=>{yn(e,n,r,i,a,s),U(e,o,n+i/2,r+a/2,29,wn,`center`,400),t.push({x:n,y:r,w:i,h:a,click:c})},i=this.wheel,a=n&&i.profile(n.key),o=this.note;if(!n){tf(e,484,252,0),U(e,i.supported?`Подключите руль`:`Браузер не видит контроллеры`,620,177,34,wn,`left`);let t=i.bridge?`ARDOR Silverstone и Silverstone V2`:i.supported?`Нажмите кнопку на руле, чтобы`:`Откройте игру по HTTPS в браузере`,n=i.bridge?`Выберите режим D-Input на руле.`:i.supported?`браузер увидел устройство.`:`с поддержкой Gamepad API.`;U(e,t,620,242,28,br,`left`,400),U(e,n,620,281,28,br,`left`,400),i.bridge?(wd(e,i.bridge.status,620,337,600,24,br),r(617,375,614,66,`Проверить снова`,!0,()=>i.bridge?.rescan())):of?r(354,371,905,72,`Скачать для Windows с силовой отдачей     ↓`,!0,sf):i.supported&&U(e,`Если руль не появился, проверьте его в системе.`,621,345,24,br,`left`,400)}else if(this.offer&&i.bridge&&a){let t=i.bridge;wd(e,Ed(e,n.pad.id,632),375,108,635,27,br),U(e,`Калибровка сохранена`,1232,108,23,wn,`right`),ef(e,i,a,162),U(e,`Проверить силовую отдачу?`,375,244,34,wn,`left`),U(e,`На месте усилия нет. На малой скорости проверь возврат к центру.`,375,292,25,br,`left`),U(e,`Если тянет в сторону, сразу нажми F8 и остановись.`,375,330,25,wn,`left`),r(350,370,506,75,`Продолжить без отдачи`,this.cursor===0,()=>this.confirmOffer(n,!1)),r(865,370,391,75,t.possible?`Включить на 10 %`:`Проверить снова`,this.cursor===1,()=>this.confirmOffer(n,!0)),o=t.unavailable(a)||t.status}else if(this.diagnostics&&i.bridge){let t=i.bridge.readings;U(e,`DirectInput   /   Последняя команда в движении`,374,109,30,wn,`left`),t.forEach(([t,n],r)=>{let i=170+r*50;_r(e,372,i+24,865),U(e,t,378,i,25,br,`left`),wd(e,n,1227,i,468,26,wn,`right`)}),t.length||wd(e,i.bridge.status,374,213,800,26),wd(e,`Проценты команды драйверу. Фактическое усилие руль не измеряет.`,373,425,866,23,br),o=`F3    Показать во время езды     ·     F8    Отключить`}else if(this.calibration){let t=this.step,a=t===3||t===4;U(e,Ed(e,n.pad.id,633),374,110,26,br,`left`,400),U(e,t<5?`Шаг `+(t+1)+` из 5`:`Проверка`,1228,110,25,wn,`right`,400);for(let n=0;n<5;n++)e.fillStyle=n<=t?_n:`#414449`,e.fillRect(372+n*173,140,164,4);if(this.review)U(e,`Проверьте руль и педали`,376,196,35,wn,`left`),ef(e,i,this.review,268),o=this.note||`Верните руль в центр и отпустите педали`;else{let[r,s,c]=rf[t];a?nf(e,477,254,t===3):tf(e,477,254,t===0?0:t===1?-1:1),U(e,r,603,202,34,wn,`left`),U(e,s,605,259,26,`#d7dbe2`,`left`,400),U(e,c,605,299,25,br,`left`,400);let l=t>0&&this.calibration.movement(i.devices,a);if(l&&(!this.note||t===1)){t===1&&(this.note=``);let r=i.find(l.device);o=(r&&l.device!==n.key?Ed(e,r.pad.id,385,23)+`   ·   `:``)+(l.kind===`axis`?`Ось `:`Кнопка `)+(l.index+1)+`   ·   Сигнал есть`}}a?r(354,371,386,72,t===3?`Оставить W`:`Оставить S`,this.cursor===1,()=>this.next(n,!0)):r(354,371,386,72,`Отмена`,!1,()=>this.home()),r(750,371,509,72,(this.review?`Сохранить`:`Далее`)+`     ↵`,this.cursor===0,()=>this.next(n))}else if(this.buttons&&a){let i=Math.floor(this.cursor/af)*af;if(this.listening){let t=ld[this.cursor];U(e,cd[t],382,170,39,wn,`left`),U(e,`Нажмите кнопку или лепесток на руле`,383,236,30,br,`left`,400),U(e,`Назначение сохранится автоматически.`,384,285,26,br,`left`,400),r(354,367,438,72,`Отмена`,!1,()=>this.back()),r(803,367,456,72,`Снять назначение    ↵`,!1,()=>this.bind(a))}else{U(e,`Лепестки и кнопки`,375,112,29,wn,`left`,400),U(e,`‹      `+(1+i/af)+` / `+Math.ceil(ld.length/af)+`      ›`,1111,111,28,wn,`center`,400),t.push({x:935,y:79,w:325,h:60,click:e=>this.key(e<1111?`ArrowLeft`:`ArrowRight`)});let r=305/af;for(let o=i;o<Math.min(ld.length,i+af);o++){let s=145+r*(o-i),c=ld[o],l=a.buttons[c];o===this.cursor?yn(e,348,s,914,r):_r(e,369,s+r-2,874),U(e,cd[c],378,s+r/2,27,wn,`left`,400),U(e,l===void 0?`Назначить    ›`:`Кнопка `+(l+1),1220,s+r/2,26,l===void 0?br:wn,`right`,400),t.push({x:348,y:s,w:914,h:r,click:()=>this.listen(n,o)})}o||=`←   →    Страницы      ·      Enter    Назначить`}}else{let r=this.setupRows(n);a?(ef(e,i,a,171),this.feedback&&i.bridge?o||=!i.bridge.possible||i.bridge.waiting?i.bridge.status:i.bridge.matches(a)?this.cursor===3?`Если руль тянет от центра, смените направление`:`F8    Отключить отдачу     ·     Только во время езды`:`Ось руля не совпала с осью мотора`:i.complete(a)?this.cursor===4?o=`Меньше ход — резче отклик`:this.cursor===3&&(o=`Увеличьте, если руль дрожит у центра`):o=`Подключите педали или повторите калибровку`):(U(e,`Калибровка займёт пять шагов`,378,180,31,wn,`left`),U(e,`Поворачивайте руль и нажимайте педали по подсказкам.`,379,229,26,br,`left`,400),U(e,`Подтверждайте каждое положение клавишей Enter.`,379,269,26,br,`left`,400)),r.forEach((o,s)=>{let c=s===0?57:(a?228:125)/(r.length-1),l=s===0?78:450-(r.length-s)*c,u=l+c/2;this.cursor===s?yn(e,347,l,917,c):_r(e,365,l+c-1,885);let d=o.adjust&&(s!==0||i.devices.length>1);U(e,o.name,377,u,26,wn,`left`,400);let f=s===0?Ed(e,n.pad.id,525):o.value,p=s===0?902:1033;if(d){let t=s===0?304:167;for(let n of[-1,1])U(e,n<0?`‹`:`›`,p+n*t,u-2,36,wn,`center`,400)}U(e,f,d?p:1229,u,26,wn,d?`center`:`right`,400),t.push({x:347,y:l,w:917,h:c,click:e=>{this.note=``,this.cursor=s,o.set(e<p?-1:1)}})}),this.cursor===0&&i.devices.length>1&&(o=`←   →    Выберите устройство`),!o&&this.cursor===1&&(o=`Enter    Начать калибровку`),i.bridge&&!i.bridge.pad&&(o=i.bridge.status),of&&o.length<=26&&(U(e,`↓  Силовая отдача · Windows`,554,484,22,`#bbd7ff`,`left`,400),t.push({x:532,y:455,w:334,h:57,click:sf}))}_r(e,342,455,930,!0),U(e,`⌫   Назад`,376,484,26,wn,`left`,400),t.push({x:342,y:455,w:188,h:57,click:()=>this.back()}),!i.persisted&&!this.calibration&&(o=`Настройки действуют только в этой вкладке`),wd(e,o,1235,484,695,23,this.note&&this.calibration?_n:br,`right`)}},lf={idle:`Выбери плеер, чтобы показать название и время трека`,listing:`Поиск плееров…`,list:`Выбери плеер Windows`,reading:`Получаю сведения о треке…`,track:``,empty:`Запусти музыку в другом приложении`,unavailable:`Windows не передаёт данные плеера`,denied:`Windows не разрешила доступ`,gone:`Плеер отключён`,ambiguous:`Windows не различает источники. Оставь один плеер.`,hidden:`Сведения о треке скрыты`};function uf(e,t){return typeof e!=`string`||e.length>512||/(?:\w+:\/\/|[a-z]:\\|^\\\\)/i.test(e)?``:[...e.replace(/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g,` `).trim()].slice(0,t).join(``)}var df=e=>typeof e==`number`&&Number.isFinite(e)&&e>=0&&e<=86400,ff=class{port;now;external=!1;state=`idle`;players=[];track;next=0;seq=0;pending=0;deadline=0;selected=0;listening=!1;bannerUntil=0;constructor(e=is(),t=()=>performance.now()){this.port=e,this.now=t}get windows(){return!!this.port}get hidden(){return this.state===`hidden`}get message(){return lf[this.state]}get banner(){return this.track?.playing&&this.now()<this.bannerUntil?this.track.title:``}get position(){let e=this.track;if(e?.duration&&e.position!==void 0)return Math.min(e.duration,e.position+Math.max(0,this.now()-e.start)*.001*e.rate)}send(e){if(this.port&&this.external&&!this.hidden&&!this.pending){this.seq=this.seq%0x7fffffff+1,this.pending=this.seq,this.deadline=this.now()+3e3;try{this.listening||=(this.port.addEventListener(`message`,e=>this.receive(e.data)),!0),this.port.postMessage(`media:`+e+`:`+this.seq+(e===`read`?`:`+this.selected:``))}catch{this.stop(`unavailable`)}}}select(e){this.stop(),this.external=e}list(){this.port&&this.external&&!this.hidden&&(this.stop(`listing`),this.send(`list`))}choose(e){this.state===`list`&&this.players.some(t=>t.id===e)&&(this.selected=e,this.players=[],this.state=`reading`,this.send(`read`))}stop(e=`idle`){let t=this.selected||this.pending||this.players.length;if(this.state=e,this.track=void 0,this.players=[],this.selected=this.pending=this.bannerUntil=0,t)try{this.port?.postMessage(`media:off`)}catch{e!==`hidden`&&(this.state=`unavailable`)}}suspend(){this.state===`list`||this.state===`listing`?this.stop():this.selected&&(this.pending=this.next=this.bannerUntil=0,this.track=void 0,this.state=`reading`)}tick(){if(!this.selected&&!this.pending)return;let e=this.now();this.pending&&e>=this.deadline?this.stop(`unavailable`):(this.track&&e-this.track.start>3e3&&this.suspend(),this.selected&&!this.pending&&e>=this.next&&this.send(`read`))}receive(e){if(!this.pending||!e||typeof e!=`object`||Array.isArray(e))return;let t=e;if(t.media!==1||t.seq!==this.pending)return;if(this.now()>=this.deadline){this.stop(`unavailable`);return}if(t.state===`denied`||t.state===`gone`||t.state===`ambiguous`||t.state===`empty`){this.stop(t.state);return}if(this.state===`listing`&&t.state===`list`&&Array.isArray(t.players)&&t.players.length<=8){let e=new Set;for(let n of t.players){let t=uf(n?.name,36),r=n?.id;if(!t||!Number.isInteger(r)||r<1||r>0x7fffffff||e.has(r)){this.stop(`unavailable`);return}this.players.push({name:t,id:r}),e.add(r)}this.state=this.players.length?`list`:`empty`,this.pending=0;return}if(!this.selected||t.id!==this.selected||t.state!==`track`||typeof t.playing!=`boolean`){this.stop(`unavailable`);return}let n=this.now(),r=t.playing?typeof t.rate==`number`&&t.rate>0&&t.rate<=8?t.rate:1:0,i={title:uf(t.title,120),artist:uf(t.artist,100),start:n,playing:t.playing,rate:r};df(t.duration)&&t.duration>0&&df(t.position)&&t.position<=t.duration&&(i.duration=t.duration,i.position=Math.min(t.duration,t.position+(df(t.age)?t.age*r:0))),this.track&&(this.track.title!==i.title||this.track.artist!==i.artist)&&(this.bannerUntil=n+3e3),this.next=n+1e3,this.track=i,this.state=`track`,this.pending=0}},pf=ya.map((e,t)=>t).sort((e,t)=>ya[e].s-ya[t].s),mf=q?3:6,hf=e=>Math.floor(pf.indexOf(e)/mf),gf=(e,t)=>pf[ei(pf.indexOf(e)+t,pf.length)],_f=(e,t)=>pf[ei(hf(e)+t,Math.ceil(pf.length/mf))*mf];function vf(e){let{p:t,cursor:n}=e,r=t.c,i=hf(n)*mf;t.chunk=hf(n),t.chunks=Math.ceil(pf.length/mf);let a=pf.slice(i,i+mf),o=q?n:a.find(e=>t.hovered===`pos-`+ya[e].id)??n,s=ya[o],c=448/mf;F(r,0,64,678,448,`#17191e`,`#0a0c10`,!0);for(let[r,i]of a.entries()){let a=ya[i];t.row({id:`pos-`+a.id,title:a.name,value:gn(H.length-a.s),chosen:i===n,icon:i===n?`pin`:void 0,activate:()=>{i===e.cursor?e.finishChoice(!0):e.selectOrigin(i)}},0,64+r*c,677,c)}a.length<mf&&t.button(`previous`,`Предыдущие старты`,0,436,677,76,()=>e.turn(-1),`back`),e.previewWide?ci(r,s.s,678,64,602,372):ui(r,s.s,s.x,678,64,602,372),F(r,678,373,602,63,`#07101c00`,`#03060feb`);let l=o===n?``:s.name+`  ·  `;L(r,l+(e.previewWide?`К точке`:`Весь путь`),702,411,21,K,`left`,390),L(r,`© OpenStreetMap`,1256,417,16,K,`right`),t.add(`map`,678,64,602,372,()=>{t.motion.fade(),e.previewWide=!e.previewWide}),t.primary(`choose`,`Старт · `+ya[n].name,()=>e.finishChoice(!0))}var yf=9,bf=12,xf=60,Sf=672,Cf=308,wf=`./cockpit/`+(r===`e63`?`amg`:r===`m4`?`idrive`:r)+`/roll/`,Tf=108/xf;async function Ef(e,t){t.throwIfAborted();let n=await fetch(wf+e+`.webp`,{priority:`low`,signal:t});if(!n.ok)throw Error(a+` roll `+e+`: HTTP `+n.status);return n.blob()}var ep=class{downloads=[];requested=!1;failed=!1;decoded=new Map;primed=!1;phase;load(){if(this.requested)return;this.requested=!0,this.failed=!1;let e=new AbortController,t=()=>e.abort();window.addEventListener(`beforeunload`,t);let n=[Promise.resolve(),Promise.resolve()];for(let r=0;r<yf;r++){if(this.downloads[r])continue;let i=n[r%2].then(()=>Ef(r,e.signal)).catch(n=>{throw this.downloads[r]===i&&(this.downloads[r]=void 0,this.failed=!0),e.signal.aborted||(console.warn(`Using parked `+a,n),t()),n});this.downloads[r]=i,n[r%2]=i.catch(()=>void 0)}Promise.all(n).then(()=>window.removeEventListener(`beforeunload`,t))}again(){this.requested=!1}prime(){this.primed||this.failed||!this.requested||(this.primed=!0,this.decode(0),this.decode(1))}async decode(e){let t=this.decoded;if(!(e>=yf||t.has(e))){t.set(e,null);try{let n=this.downloads[e];if(!n){this.release(),this.failed=!0;return}let r=await n;if(t!==this.decoded||!t.has(e))return;let i=URL.createObjectURL(r),a=new Image,o;try{if(a.src=i,await a.decode(),t!==this.decoded||!t.has(e))return;o=await createImageBitmap(a)}finally{URL.revokeObjectURL(i)}t!==this.decoded||!t.has(e)?o.close():t.set(e,o)}catch(n){t===this.decoded&&(this.release(),this.downloads[e]=void 0,this.failed=!0,console.warn(`Using parked `+a,n))}}}draw(e,t){if(t<0)return;if(!this.primed){xa(e);return}let n=t*xf;this.phase??=n%1;let r=Math.min(107,Math.round(n-this.phase)),i=Math.floor(r/bf),a=this.decoded.get(i),o=-1;for(let[e,t]of this.decoded)t&&e<i&&(o=Math.max(e,o));if(!a&&o<0){this.release(),xa(e);return}for(let[e,t]of this.decoded)e<i&&(a||e!==o)&&(t?.close(),this.decoded.delete(e));let s=a?i+1:i;s<yf&&!this.decoded.has(s)&&this.decode(s);let c=a??this.decoded.get(o),l=a?r%bf:11;e.drawImage(c,l%4*Sf,Math.floor(l/4)*Cf,Sf,Cf,...dn)}release(){if(this.primed){for(let e of this.decoded.values())e?.close();this.decoded=new Map,this.primed=!1,this.phase=void 0}}},tp=.34,np=2.34,rp=np+Tf,ip=class{animating=!0;start=0;reduce=matchMedia(`(prefers-reduced-motion: reduce)`);arrival=new ep;interactive=!1;begin(e){this.arrival.release(),this.arrival.again(),this.animating=!0,this.interactive=!1,this.start=e}settle(){this.animating=!1,this.interactive=!0,this.arrival.release()}finished(e){return!this.animating||e-this.start>=(this.reduce.matches?1:rp)}draw(e,r,i,o){let s=r-this.start,c=this.reduce.matches;if(this.finished(r))this.settle(),i(xa);else{if(!c&&s>0&&s<np&&this.arrival.load(),!c&&s>.6&&s<np&&this.arrival.prime(),this.interactive=s>2.52,e.fillStyle=`#000`,e.fillRect(0,0,1280,512),s<1.46&&!c){e.save(),e.globalAlpha=z(tp,.52,s)*(1-z(1.13,1.46,s)),Ca(e,640,256,620,84,t?`#453522`:`#1d2b46`);let r=607*z(.28,.73,s);r>0&&!t&&(Ca(e,640,256,r,7,`#77aff58c`),Ca(e,640,256,r,1.6,`#a4ceff`));let i=(n?t?749:622:287)*(.76+.24*z(.24,.65,s)+.028*z(1.12,1.42,s));e.shadowColor=t?`#ffe9b838`:`#4284e081`,e.shadowBlur=18,fi(e,640-i/2,256,i),e.restore()}(s>=1.15&&s<2.51||c)&&(e.save(),e.globalAlpha=c?1:z(1.15,1.46,s)*(1-z(2.26,2.51,s)),o?o(e):(mi(e),e.fillStyle=`#06080dc0`,e.fillRect(0,0,1280,512),Ca(e,525,302,655,331,`#222c38`),Ti(e,`roundel`,640,211,155),L(e,a,640,337,45,K,`center`,700,300)),e.restore()),!c&&s>2.23&&(e.save(),e.globalAlpha=z(2.23,2.52,s),i(e=>this.arrival.draw(e,s-np)),e.restore())}}};function ap(e,t,n){return Number.isSafeInteger(e)&&e>=t&&e<=n}function op(e,t,n){if(!e||typeof e!=`object`||Array.isArray(e))return!1;let r=e,i=r.drive===`Individual`;if(Object.keys(e).length!==(i?19:18)||i&&!d(r.individual))return!1;let a=e=>ap(e,0,_.length-1);return os(r.car)&&u[r.car].includes(r.drive)&&cn.includes(r.flow)&&ya.some(e=>e.id===r.start)&&[`traffic`,`barrier`,`limit`,`finish`,`retire`].includes(r.end)&&ap(r.hour,0,3)&&ap(r.aids,0,15)&&typeof r.manual==`boolean`&&a(r.weather)&&a(r.lastWeather)&&typeof r.changed==`boolean`&&(r.changed||r.weather===r.lastWeather)&&ap(r.ms,Math.max(1,(t-1)*1e3),t*1e3)&&ap(r.metres,0,t*155+2)&&ap(r.kmh,0,550)&&ap(r.near,0,n)&&ap(r.combo,100,Math.min(500,100+n*50))&&ap(r.gear,0,m[r.car].gears.length-1)&&ap(r.fuel,0,1e5)}var sp=/^Гость [A-F0-9]{6}$/;function cp(e){let t=e.normalize(`NFC`).trim().replace(/ +/g,` `);return/^[a-zа-яё0-9][a-zа-яё0-9._ -]{0,14}[a-zа-яё0-9]$/i.test(t)&&t.toLowerCase()!==`гость`?t:``}function lp(e){return e.breakdown?{...e.breakdown,score:e.score,seconds:Math.ceil(e.elapsed),overtakes:e.overtakes,...e.ride?{ride:e.ride}:{},...e.scoring?{scoring:e.scoring}:{}}:null}function up(e){if(!e||typeof e!=`object`||Array.isArray(e))return!1;let t=e,{score:n,seconds:r,overtakes:i,distance:a,movement:o,passes:s,streak:c,links:l,ride:u,scoring:d}=t,f=d===void 0&&l===void 0;if(Object.keys(e).length!==7+Number(u!==void 0)+(f?0:2)||![n,r,i,a,o,s,c].every(e=>Number.isSafeInteger(e)&&e>=0)||n<=0||r<=0||r>86400||a>Math.min(9300,r*31+1)||i>Math.min(12e3,r*16)||u!==void 0&&!op(u,r,i))return!1;let p=a+o+s+c;return f?n===p&&o<=r*2+1&&s>=i*70&&s<=i*1e3&&c<=s*4+i*3&&(i>1||c===0):rn(d,t,i)&&n===p+l&&o<=Math.ceil((a+1)*.3)&&(!u||u.combo<=Math.min(250,100+i*15))}var dp=typeof location<`u`&&!1,fp=dp||!1,pp=`Нет связи с рейтингом`;function mp(e){try{return localStorage.getItem(e)}catch{return null}}function hp(e){try{return JSON.parse(mp(e)??`null`)}catch{return null}}function gp(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function _p(e){let t=hp(e);if(t&&typeof t.key==`string`&&/^[a-f0-9]{48}$/.test(t.key)&&typeof t.name==`string`){let e=cp(t.name),n=!!t.auto&&sp.test(e);return{key:t.key,name:e,auto:n,unconfirmed:n&&!!t.unconfirmed}}return{key:``,name:``}}async function vp(e){let t=new AbortController,n=window.setTimeout(()=>t.abort(),6500);try{let n=await fetch((fp?location.origin:gc)+`/v1/leaderboard`,{method:`POST`,mode:`cors`,credentials:`omit`,redirect:`error`,referrerPolicy:`no-referrer`,cache:`no-store`,keepalive:!0,signal:t.signal,headers:{"Content-Type":`text/plain;charset=UTF-8`},body:JSON.stringify(e)}),r=n.status===200?await n.json():void 0;return{code:n.status,body:r}}catch{return{code:0,body:void 0}}finally{window.clearTimeout(n)}}var yp=class{storage;outbox;redraw;account;retry=0;timer;sequence=0;sending=!1;pending;data;error=``;loading=!1;get key(){return this.account.key}get name(){return this.account.name}constructor(e,t,n){this.storage=e,this.outbox=t,this.redraw=n,this.account=_p(e),this.pending=this.queued()}queued(){let e=hp(this.outbox);if(e?.key===this.key&&up(e.points))return e.points}remember(e){this.account=e,gp(this.storage,e.key?JSON.stringify(e):null)}reset(){this.sequence++,this.data=void 0,this.error=``,this.loading=!1,this.retry=0,clearTimeout(this.timer)}changed(e){e===null||e===this.storage?(this.reset(),this.account=_p(this.storage),this.pending=this.queued()):e===this.outbox&&(this.pending=this.queued())}guest(){if(!this.name){let e=`Гость `+Cc().slice(0,6).toUpperCase();this.remember({key:Cc()+Cc(),name:e,auto:!0,unconfirmed:!0})}}async register(e){this.key||this.remember({key:Cc()+Cc(),name:``});let t=this.key;if(_p(this.storage).key!==t)return`Разреши сохранение данных сайта или играй гостем.`;let{code:n,body:r}=await vp({op:`profile`,key:t,name:e});return n===409?`Этот ник уже занят. Попробуй другой.`:n===429?`Слишком много попыток. Попробуй через минуту.`:!r||t!==this.key?pp+`. Попробуй ещё раз.`:(this.reset(),this.remember({key:t,name:e}),this.data=r,``)}async remove(){let e=this.key;return(await vp({op:`remove`,key:e})).code!==204||e!==this.key?`Не удалось удалить профиль. Попробуй ещё раз.`:(this.reset(),this.remember({key:``,name:``}),this.pending=void 0,gp(this.outbox,null),``)}async refresh(){if(this.sending||this.loading)return;if(this.pending||this.account.unconfirmed)return this.flush();let e=++this.sequence;this.loading=!0,this.redraw();let{body:t}=await vp({op:`list`,key:this.name?this.key:void 0});e===this.sequence&&(this.loading=!1,t&&(this.data=t),this.error=t?``:pp,this.redraw())}submit(e){if(!this.name||ba(e)<=(this.data?.me?.score??0))return;let t=this.queued();t&&(!this.pending||ba(t)>ba(this.pending))&&(this.pending=t),(!this.pending||ba(e)>ba(this.pending))&&(this.pending=e,this.retry=0,gp(this.outbox,JSON.stringify({key:this.key,points:e}))),this.flush()}async reserve(e){let{key:t,name:n,auto:r}=this.account,i=await vp({op:r?`guest`:`profile`,key:t,name:n}),a=i.body?.identity;return r&&e===this.sequence&&a&&cp(a)===a&&this.remember({key:t,name:a,auto:sp.test(a)}),i}async duelKey(e){if(!this.key||!this.name)return``;if(e&&!this.account.unconfirmed){let e=this.sequence,{code:t,body:n}=await this.reserve(e);if(e!==this.sequence)return``;if(!n)return this.error=t===409?`Ник занят. Смени его в настройках.`:t===429?`Слишком много попыток. Подожди минуту.`:pp,``;this.error=``,this.data=n}if(this.account.unconfirmed){if(this.sending){let e=performance.now()+7e3;for(;this.sending&&performance.now()<e;)await new Promise(e=>setTimeout(e,60))}else await this.flush()}return this.account.unconfirmed?``:this.key}async flush(){if(!this.name||this.sending||!this.pending&&!this.account.unconfirmed)return;clearTimeout(this.timer);let e=++this.sequence,t=this.key,n=this.pending;this.sending=this.loading=!0,this.redraw();let r=()=>vp({op:`score`,key:t,points:n}),i;if(!n||this.account.unconfirmed?(i=await this.reserve(e),n&&i.body&&e===this.sequence&&(i=await r())):(i=await r()).code===404&&e===this.sequence&&(i=await this.reserve(e)).body&&e===this.sequence&&(i=await r()),this.sending=!1,e!==this.sequence){this.flush();return}this.loading=!1;let{body:a,code:o}=i;if(a||o===422&&n&&!this.account.unconfirmed){if(a&&(this.data=a),this.error=a?``:`Результат не прошёл проверку`,n){let e=this.queued();(!e||ba(e)<=ba(n))&&gp(this.outbox,null),e&&ba(e)>ba(n)?this.pending=e:this.pending&&ba(this.pending)<=ba(n)&&(this.pending=void 0)}this.retry=0,this.pending&&this.flush()}else this.error=o===409?`Выбери новый ник`:pp,o!==409&&this.retry<4&&(this.timer=window.setTimeout(()=>this.flush(),[6e3,2e4,6e4,18e4][this.retry++]));this.redraw()}},bp=`nightshift.display.driver`,xp=()=>+(mp(bp)===`1`),Sp=class{redraw;available=dp||(_c()||!!fp)&&!new URLSearchParams(location.search).has(`inspect`);profiles;selected=xp();entrant;card;get profile(){return this.profiles[this.selected]}get duels(){return!!(dp||_c()&&this.available)}async duelKey(e){if(!this.duels)return``;let t=this.profile,n=await t.duelKey(e);return this.profile===t?n:``}get driver(){return this.selected}get name(){return this.profile.name}get data(){return this.profile.data}get error(){return this.profile.error}get loading(){return this.profile.loading}get active(){return this.available&&!!this.name}get waiting(){return this.active&&!!this.profile.pending}get first(){return this.available&&!this.name}get driverName(){return this.name||(this.available?`Без профиля`:this.driver?`Гость`:`Макс Андреев`)}nameFor(e){return this.profiles[e].name}constructor(e){this.redraw=e,this.profiles=[new yp(`nightshift.ranking.1`,`nightshift.ranking.pending.1`,e),new yp(`nightshift.ranking.guest.1`,`nightshift.ranking.guest.pending.1`,e)],this.available&&(window.addEventListener(`online`,()=>this.flush()),window.addEventListener(`storage`,e=>{(e.key===null||e.key===bp||e.key.startsWith(`nightshift.ranking.`))&&(this.profiles.forEach(t=>t.changed(e.key)),(e.key===null||e.key===bp)&&(this.selected=xp()),this.redraw())}))}select(e){this.selected=+(e===1),this.available&&this.driver&&this.profile.guest(),gp(bp,String(this.driver)),this.redraw(),this.available&&this.profile.flush()}async register(e,t=this.driver){if(!this.available)return pp;let n=await this.profiles[t].register(e);return n||this.select(t),n}async remove(e=this.driver){if(!this.available||!this.nameFor(e))return pp;let t=await this.profiles[e].remove();return!t&&e===this.driver&&this.select(this.nameFor(1-e)?1-e:0),t}async refresh(){this.available&&await this.profile.refresh()}beginRun(){this.entrant={profile:this.profile,key:this.active?this.profile.key:``}}submit(e){if(!this.available)return;let{profile:t,key:n}=this.entrant??{profile:this.profile,key:this.profile.key};if(!n||n!==t.key)return;let r=lp(e);up(r)&&t.submit(r)}async flush(){this.available&&await Promise.all(this.profiles.map(e=>e.flush()))}async inspect(e){if(!this.available)return;let t=this.card={entry:e};this.redraw();let{code:n,body:r}=await vp({op:`record`,name:e.name,score:e.score,format:2});this.card===t&&(this.card=r&&typeof r.day==`string`&&(r.points===null||up(r.points)&&r.points.score===(e.original??e.score)&&(!e.original||!r.points.scoring&&ba(r.points)===e.score))?{entry:e,info:r}:{entry:e,error:n===404?`Результат изменился`:pp},this.redraw())}};function Cp(e,t,i,o=e.driver){return new Promise(s=>{let c=document.createElement(`dialog`);c.id=`nickname`,c.setAttribute(`aria-labelledby`,`profile-title`);let l=e.nameFor(o),u=!!l;c.innerHTML=`<form novalidate>
      <header><b>NIGHTSHIFT</b><span>${a}</span></header>
      <div class="driver-stage">
        <img alt="" src="./cockpit/`+ns[r]+`.webp">
        <div class="driver-fields">
          <h2 tabindex="-1" id="profile-title">`+(u?`Изменить ник`:`Профиль водителя`)+`</h2>
          <p>`+(u?`Новый ник заменит старый в рейтинге. Очки и карточка заезда сохранятся.`:e.duels?`Ник виден в рейтинге и водителям рядом на ЗСД. Для поездки без игроков выбери «Одиночная» в режиме заезда.`:`Ник и лучший заезд видны в рейтинге. Гостю присвоим уникальный ник. Профиль останется в этом браузере.`)+`</p>
          <input type="text" name="nickname" aria-label="Ник в рейтинге" aria-describedby="driver-hint"
            placeholder="Введи ник" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
            maxlength="16" enterkeyhint="done">
          <small id="driver-hint" role="status"></small>
          <div class="driver-actions"><button type="submit"></button>
            <button type="button" data-cancel>`+(t?`Играть гостем`:`Отмена`)+`</button></div>
          `+(u?`<button type="button" data-remove>Удалить профиль</button>`:``)+`
        </div>
      </div>
    </form>`;let d=c.querySelector(`form`),f=c.querySelector(`input`),p=c.querySelector(`small`),m=c.querySelector(`[type=submit]`),h=c.querySelector(`[data-cancel]`),g=c.querySelector(`[data-remove]`),_=c.querySelector(`h2`),v=c.querySelector(`p`);n||(c.querySelector(`.driver-stage`).style.backgroundImage=`url("./cockpit/idrive/studio.webp")`),f.value=l;let y=`2–16 символов, русские и латинские буквы, цифры`,b=u?`Сохранить`:`Войти в рейтинг`;p.textContent=y,m.textContent=b;let x=!1,S=!1,C=window.visualViewport,w=()=>{c.classList.toggle(`compact`,(C?.height??innerHeight)<272),c.style.setProperty(`--visible`,Math.round(C?.height??innerHeight)+`px`),c.style.setProperty(`--offset`,Math.round(C?.offsetTop??0)+`px`)},ee=()=>{C?.removeEventListener(`resize`,w),C?.removeEventListener(`scroll`,w),c.open&&c.close(),c.remove(),s()};function te(e){p.textContent=e,p.classList.toggle(`warn`,!!e)}f.oninput=()=>{te(``),p.textContent=y};let ne=!1;c.addEventListener(`pointerdown`,()=>{ne=!0},!0),c.addEventListener(`click`,e=>{!ne&&e.detail&&(e.preventDefault(),e.stopImmediatePropagation()),ne=!1},!0),c.addEventListener(`keydown`,e=>{e.code!==`F8`&&e.stopPropagation()}),h.onclick=()=>{x||(i(),t&&e.select(1),ee())},c.oncancel=e=>{e.preventDefault(),h.click()},g&&(g.onclick=()=>{x||(S=!0,f.hidden=g.hidden=!0,_.textContent=`Удалить профиль?`,v.textContent=`Ник освободится, а результат исчезнет из общего рейтинга. Личные рекорды на устройстве останутся.`,te(``),m.textContent=`Да, удалить`,h.focus())}),d.onsubmit=async t=>{if(t.preventDefault(),x)return;i();let n=cp(f.value);if(!S&&!n){te(f.value.trim().toLowerCase()===`гость`?`Для гостя игра выдаёт уникальный ник. Выбери другое имя.`:`Начни и закончи буквой или цифрой. От 2 до 16 символов.`),f.focus();return}x=m.disabled=h.disabled=f.readOnly=!0,g&&(g.disabled=!0),m.textContent=S?`Удаление…`:`Сохранение…`;let r=await(S?e.remove(o):e.register(n,o));r?(te(r),x=m.disabled=h.disabled=f.readOnly=!1,g&&(g.disabled=!1),m.textContent=S?`Да, удалить`:b,S||(f.focus(),f.select())):ee()},document.body.append(c),C?.addEventListener(`resize`,w),C?.addEventListener(`scroll`,w),w(),q?_.autofocus=!0:f.autofocus=!0,c.showModal(),q||f.select()})}var wp=typeof navigator<`u`&&/^Mac/.test(navigator.platform),Tp=class e{lastDown=-1/0;state=!1;until=0;visible=!1;gapUntil=0;static duration=115;press(t,n=performance.now()){let r=t.getModifierState(`CapsLock`);if(t.type===`keydown`)this.lastDown=n,this.state=r;else{let e=n-this.lastDown<45&&this.state===r;if(this.lastDown=-1/0,e)return!1}return this.visible&&n<this.until+35&&(this.gapUntil=n+27),this.until=n+e.duration,!0}get active(){return this.until>0&&performance.now()<this.until}frame(e,t=performance.now()){return this.gapUntil&&(t<this.gapUntil||this.visible&&t<this.until)?(this.visible=!1,!1):(this.gapUntil=0,this.visible=t<this.until,this.visible||e)}clear(){this.gapUntil=this.until=0,this.visible=!1,this.lastDown=-1/0}},Ep=h.holdCrankTime.toFixed(1).replace(`.`,`,`)+` с`,em=[`Поездка`,`Обзор`,`Свет и сигналы`,`Коробка`,`Меню`];function tm(e,t){switch(e){case 0:return[t?[`E`,`Запуск за `+Ep,`Удерживать`]:[`E`,`Завести или заглушить мотор`],[`W / ↑`,`Газ в поездке`],[`S / ↓`,`Тормоз в поездке`],[`A D / ← →`,`Поворот влево и вправо`],[`Пробел`,`Ручник в поездке`,`Удерживать`]];case 1:return[[`F`,`Салон или вид сзади`],[`ЛКМ`,`Осмотреться мышью`,`Удерживать`],[`ПКМ`,`Осмотреть салон в P`,`Перетащить`],[`C`,`Сразу смотреть вперёд`],[`V`,`Дворники`]];case 2:return[[`L`,`Ближний свет`],[`K`,`Постоянный дальний`],wp?[`X`,`Дальний свет`,`Удерживать`]:[`X / Caps\xA0Lock`,`Моргнуть дальним`,`Удерживать`],[`, .`,`Поворотники · Б и Ю`],[`H`,`Аварийная сигнализация`]];case 3:return[[`R`,`Назад / вперёд на месте`],[`G / P`,`Селектор / парковка`],[`Shift / Ctrl`,`Передача выше или ниже`],[`M`,`Ручной режим или автомат`],[`1 / 2`,r===`c219`?`Программы C и S`:r===`e60`?`M Drive и избранный режим`:n?`Программы DYNAMIC SELECT`:`Режимы M1 и M2`]];default:return[[`← → / Enter`,`До поездки — старт и карта`],[`Tab / Esc`,`Меню и пауза`],[`Пробел / Enter / N`,`Новый заезд после итогов`],[`F1`,`Схема управления`],[`F3`,`Статистика и диагностика`]]}}function nm(e,t,n,r,i=25){e.font=`600 `+i+`px Arial, sans-serif`;let a=Math.max(i*1.72,Math.ceil(e.measureText(t).width)+i*.86),o=i*1.56;e.beginPath(),e.roundRect(n,r-o/2,a,o,5);let s=e.createLinearGradient(0,r-o/2,0,r+o/2);return s.addColorStop(0,`#f3f5f8`),s.addColorStop(1,`#bcc2cb`),e.fillStyle=s,e.fill(),U(e,t,n+a/2,r+1,i,`#101216`,`center`,600),n+a}function rm(e,t,n,r,i,a){e.fillStyle=`#101114`,e.fillRect(0,72,329,440);for(let[t,a]of em.entries()){let o=76+t*74,s=n===t;s?yn(e,0,o,329,74):_r(e,22,o+72,285),U(e,a,34,o+37,30,s?wn:`#c5c6c9`,`left`,400),r.push({x:0,y:o,w:329,h:74,click:()=>i(t)})}for(let[r,[i,a,o]]of tm(n,t).entries()){let t=113+r*74,n=370;o&&(U(e,o,n,t+1,24,br,`left`,400),n+=e.measureText(o).width+14);for(let r of i.split(` `))r===`/`?(U(e,`/`,n+9,t,27,br),n+=26):n=nm(e,r,n,t)+8;wd(e,a,790,t+1,463,30,wn),r<4&&_r(e,362,t+36,897)}_r(e,342,450,930,!0),P(e,328,72,328,512,`#444951`,2),U(e,`↑ ↓   Раздел`,34,482,24,br,`left`,400),wd(e,n===3?`Для R остановись и отпусти газ`:n===2?wp?`Caps Lock — короткая вспышка`:`Удерживай, чтобы попросить уступить`:t&&n===0?`Чтобы заглушить, нажми E один раз`:`←   или   Backspace   для возврата`,369,482,440,23,br),Td(e,r,838,454,426,57,`‹    Назад`,a)}var im=[`Одиночные машины на дороге`,`Небольшой поток с разрывами`,`Много машин, короткие интервалы`,`Плотность меняется по ходу заезда`],am=[`На рекорд`,`Свободная езда`,`Тренировка`],om=[[`Столкновение завершит заезд.`,`Лучший результат попадёт в рекорды.`],[`После столкновения можно ехать дальше.`,`Очки и время не идут в зачёт.`],[`Без попутного потока и записи в рекорды.`,`Замеры разгона и торможения.`]];function sm(e){let{p:t,settings:n,run:r,candidate:i}=e,a=t.c,o=cn[i],s=(t=!1)=>{n.traffic=o,t&&r.applyTraffic(o),e.save(),e.page===`apply`&&e.back(),e.back()};if(e.page===`apply`){t.list([{id:`next`,title:`Со следующего старта`,value:`Сохранить`,activate:()=>s()},{id:`now`,title:`Сменить постепенно`,value:`Без зачёта`,activate:()=>s(!0)},{id:`restartFlow`,title:`Начать заново`,value:ya[n.origin].name,activate:()=>{e.requestStart(!1,n.continueOnImpact,o)}}]),t.hero(En[i],[`Смена потока в движении исключит`,`этот заезд из зачёта.`],`road`),t.primary(`cancel`,`Отмена`,()=>e.back(),`back`);return}t.list(En.map((t,n)=>({id:`flow-`+n,title:t,chosen:i===n,activate:()=>e.selectCandidate(n)})));let c=[2,4,10,7][i];for(let e=0;e<4;e++){let t=815+e*110;P(a,t,116,t,290,`#78869955`,1.5)}for(let e=0;e<c;e++){let t=860+e*5%3*110,n=121+Math.floor(e/3)*43+e%3*7;F(a,t,n,18,29,`#9bafbf`,`#566174`),P(a,t,n+28,t+5,n+28,sa,2),P(a,t+13,n+28,t+18,n+28,sa,2)}t.hero(En[i],[im[i]],void 0,K,323),t.primary(`apply`,r.practice?`На старте с потоком`:`Применить`,()=>{r.active&&!r.practice&&o!==r.liveMode?e.go(`apply`):s()})}function cm(e){let{settings:t,p:n,candidate:r}=e,i=()=>{t.weather=r,e.save(),e.page===`warn`&&e.back(),e.back()};if(e.page===`warn`){lm(e,`Сменить погоду?`,`Время не пойдёт в зачёт маршрута. Очки сохранятся.`,i,`Сменить`);return}n.list(ta.map((t,n)=>({id:`weather-`+n,title:t,chosen:r===n,activate:()=>e.selectCandidate(n)}))),mi(n.c,!0);let a=g({hour:t.hour,weather:r}).toFixed(1)+` °C`,o=_a[t.hour]+`  ·  `+a+`  ·  `+ya[t.origin].name;n.hero(ta[r],r===5?[o,`Мокрый снег · автоматические дворники`]:[o],xr(r,t.hour),K,260),n.primary(`apply`,`Применить`,()=>{r!==t.weather&&e.run.active&&e.ranked&&!e.run.weatherChanged?e.go(`warn`):i()})}function lm(e,t,n,r,i=`Подтвердить`){let{p:a}=e;N(a.c,`shield`,640,171,71,sa),L(a.c,t,640,255,40,K,`center`),L(a.c,n,640,316,25,W,`center`,1130),a.pair([`cancel`,`Отмена`,()=>e.back(),`back`],[`confirm`,i,r,`check`],!0)}function um(e){let{p:t,run:n,settings:r,telemetry:i,car:a}=e,o=t.c,{link:s}=ro(e),c=ya.find(e=>e.s===n.origin)??ya[r.origin],l=[s(`stats`,`Статистика`,n.practice?`Тренировка`:n.score.toLocaleString(`ru-RU`)+` очк.`,`bars`),s(`road`,`Дорога`,n.practice?`Без потока`:En[cn.indexOf(n.liveMode??r.traffic)],`road`),{id:`camera`,title:`Камера`,value:r.chase?`Сзади`:`Из салона`,icon:`eye`,adjust:()=>{r.chase=!r.chase,e.save()}},s(`rules`,`Правила`,e.rule,`flag`),{id:`restart`,title:`Начать заново`,icon:`reset`,activate:()=>e.requestStart(!!n.practice)}];i.available&&l.push({id:`telemetry`,title:`Телеметрия`,value:i.label,icon:`shield`,activate:()=>i.configure()}),t.list(l),q?(ui(o,a.s,a.x,678,64,602,269),F(o,678,259,602,74,`#07101c00`,`#03060ff9`),L(o,si(n.distance)+`   ·   `+on(n.elapsed),708,302,26),L(o,`© OpenStreetMap`,1248,314,17,W,`right`)):(L(o,e.ranked?`ЗАЕЗД НА РЕКОРД`:n.practice?`ТРЕНИРОВКА`:`БЕЗ ЗАЧЁТА`,979,113,19,W,`center`,512,600),L(o,c.name,979,163,38,K,`center`,560),t.stat(`Путь`,si(n.distance),227),t.stat(`Время`,on(n.elapsed),292)),n.canRecover&&r.continueOnImpact?(t.button(`recover`,`На дорогу`,678,344,222,76,()=>e.go(`recover`),`road`),t.button(`garage`,`Гараж`,902,344,184,76,()=>e.go(`garage`),`garage`),t.button(`exit`,`К старту`,1088,344,192,76,()=>e.go(`exit`),`home`)):(t.button(`garage`,`Гараж`,678,344,300,76,()=>e.go(`garage`),`garage`),t.button(`exit`,`К старту`,980,344,300,76,()=>e.go(`exit`),`home`)),t.primary(`resume`,a.running?`Продолжить`:`Запустить двигатель`,()=>e.launch(),a.running?`play`:`start`)}function dm(e){let{p:t,settings:n,run:r}=e,i=t.c,a=ya[n.origin],{link:o,cycle:s}=ro(e),c=En[cn.indexOf(n.traffic)],l=[o(`orig`,`Место старта`,a.name,`pin`),o(`traffic`,r.practice?`Поток на старте`:`Поток`,c,`road`),o(`weather`,`Погода`,ta[n.weather],xr(n.weather,n.hour)),s(`hour`,`Время суток`,_a)];switch(e.page){case`trip`:{ci(i,a.s,0,64,640,448),F(i,0,445,640,67,`#07101c00`,`#03060feb`),L(i,`Старт · `+gn(H.length-a.s),24,483,23),L(i,`© OpenStreetMap`,618,488,16,W,`right`);let n=[l[0],o(`rules`,`Режим заезда`,e.rule,`flag`),...l.slice(1)],r=372/n.length;n.forEach((e,n)=>t.row(e,640,64+n*r,640,r)),t.button(`start`,`Завести двигатель`,640,436,640,76,()=>e.launch(),`start`,!0),t.add(`tripMap`,0,64,640,448,()=>e.go(`orig`));break}case`road`:if(t.list([...l,o(`rules`,`При столкновении`,r.practice?`Тренировка`:n.continueOnImpact?`Ехать дальше`:`Конец заезда`)]),L(i,`ЗСД  •  НА СЕВЕР`,979,164,18,W,`center`,520,600),L(i,a.name,979,216,39,K,`center`,550),L(i,`Белоостров    `+gn(H.length-a.s),979,267,22,W,`center`),t.stat(`Поездка`,e.rule,323),r.active){let e=!r.practice&&r.liveMode!==n.traffic?`Со следующего старта · `+c:r.origin===a.s?r.mixedTraffic?`Поток меняется постепенно`:`Текущий заезд на паузе`:`Место изменится со следующего старта`;L(i,e,979,394,22,W,`center`,562)}t.pair([`practice`,`Тренировка`,()=>e.requestStart(!0),`road`],[`begin`,r.practice?`С потоком`:`Начать отсюда`,()=>e.requestStart(!1),`play`]);break;case`rules`:{let a=r.practice?2:Number(n.continueOnImpact),s=t=>{t!==a&&(r.practice||t===2?e.requestStart(t===2,t===1):(n.continueOnImpact=t===1,e.save()))},l=am.map((e,t)=>({id:`rule-`+t,title:e,chosen:t===a,activate:()=>s(t)}));e.duel&&l.push({id:`duel`,title:`Мультиплеер`,value:`Дуэль 1 на 1`,icon:`signal`,activate:()=>e.openDuel()}),t.list([...l,o(`traffic`,`Плотность`,c,`road`),o(`save`,`Что идёт в зачёт?`,``,`cup`)]);let u=[`cup`,`car`,`road`],d=r.unranked&&a===0?[`Заезд с изменёнными правилами.`,`Зачёт вернётся со следующего старта.`]:om[a];if(e.duel&&!r.practice){L(i,am[a],979,121,39,K,`center`,544),d.forEach((e,t)=>L(i,e,979,175+34*t,q?26:24,W,`center`,555)),P(i,710,252,1248,252,`#ffffff27`);let r=n.sharedRoad;t.button(`shared`,`Общий ЗСД`,703,279,270,82,()=>e.shareRoad(!0),`signal`,r),t.button(`solo`,`Одиночная`,983,279,270,82,()=>e.shareRoad(!1),`profile`,!r),L(i,e.duel.road.status,979,399,q?25:23,r?K:W,`center`,555)}else t.hero(am[a],d,u[a],sa,266),e.multiplayerUnavailable&&L(i,`Мультиплеер временно недоступен`,979,396,24,W,`center`,548);t.primary(`ok`,`Готово`,()=>e.back());break}case`save`:t.list([{id:`mode`,title:`Режим`,value:e.rule},{id:`record`,title:`Очки`,value:e.ranked?`В зачёт`:`Без зачёта`},{id:`timer`,title:`Время маршрута`,value:e.ranked&&!r.weatherChanged?`В зачёт`:`Без зачёта`}]),t.hero(`Условия зачёта`,[`Для сравнения времени нужны одинаковые`,`старт, поток и погода от начала до финиша.`],`cup`),t.primary(`ok`,`Понятно`,()=>e.back());break;case`traffic`:case`apply`:return sm(e);case`weather`:case`warn`:return cm(e);case`pause`:return um(e);case`restart`:return lm(e,`Начать заново?`,e.ranked&&r.score?`Очки сохранятся. Новый заезд начнётся с нуля.`:`Сбросятся время, путь, очки и обгоны.`,()=>e.confirmStart());case`leaveForDuel`:return lm(e,`Перейти в мультиплеер?`,e.ranked&&r.score?`Текущий заезд завершится. Набранные очки пойдут в зачёт.`:`Текущая поездка завершится без записи результата.`,()=>e.openDuel(),`В дуэли`);case`exit`:return lm(e,`Выйти из поездки?`,e.ranked&&r.score?`Набранные очки пойдут в зачёт.`:`Текущая поездка завершится без записи результата.`,()=>e.restart(),`К старту`);case`recover`:e.blocked?lm(e,`Нет просвета в потоке`,`Продолжите движение или повторите попытку.`,()=>e.rescue(),`Повторить`):lm(e,`Вернуть машину на дорогу?`,`Поездка продолжится с этого участка. Серия сбросится.`,()=>e.rescue(),`Вернуть`)}}var fm=en.map(e=>e.name.replace(` FPS`,``).replace(`  ·  `,` · `)),pm=e=>Math.round(e*1e3)+` мм`,mm=e=>(e>0?`+`:``)+e;function hm(e){e.save(),e.beginPath(),e.rect(678,64,602,372),e.clip(),e.translate(5,0),mi(e),F(e,678,64,602,336,`#080e171c`,`#080d15f2`),e.restore()}function gm(e){let{p:t,settings:r,telemetry:i}=e,a=t.c,o=[[`ctrl`,`wheel`,`Управление`,`Руль и камера`],[`seat`,`eye`,`Посадка и обзор`,r.chase?`Сзади`:`Из салона`],[`graphics`,`screen`,`Графика`,wr[r.quality]+` • `+fm[r.power]]];q?o.push([`audio`,`music`,`Медиа`,`Музыка и звук`],[`car`,`car`,`Автомобиль`,e.car.mode]):o.push([`wheel`,`gear`,`Руль и педали`,`Калибровка и отдача`],[`keys`,`key`,`Все клавиши`,`F1`]),i.available&&o.push([`telemetry`,`shield`,`Телеметрия`,i.label]),(!i.available||e.board.available)&&o.push([`profiles`,`profile`,`Профили`,e.driverName]),e.board.available&&o.push([`nickname`,`edit`,e.board.name?`Изменить ник`:`Ввести ник`,`Общий рейтинг`]);let s=Math.ceil(o.length/2);for(let[r,[c,l,u,d]]of o.entries()){let f=r>=s,p=1280/(f?o.length-s:s),m=(f?r-s:r)*p,h=f?288:64;F(a,m+1,h+1,p-2,222,n?`#162941`:`#212630`,n?`#060f1b`:`#0a0d14`),N(a,l,m+45,h+66,40),L(a,u,m+24,h+123,29,K,`left`,p-44),L(a,d,m+24,h+166,22,W,`left`,p-44),t.add(c,m,h,p,224,()=>c===`telemetry`?i.configure():c===`nickname`?void e.identify():e.go(c))}}function _m(e){let{p:t,settings:i,car:a}=e,o=a.unassisted,s=[[`dsc`,n?`Стабилизация · ESP`:`Стабилизация · DSC`],[`tcs`,`Антипробуксовка · TCS`],[`abs`,`Антиблокировка · ABS`],[`steeringAssist`,`Помощь рулём`]],c=t=>{for(let[e]of s)o&&e!==`abs`||(i[e]=t);e.save()};t.list([...s.map(([t,n])=>o&&t!==`abs`?{id:t,title:n,value:`Выкл. · `+a.mode}:ro(e).toggle(t,n)),{id:`enable`,title:o?`Включить ABS`:`Включить все`,activate:()=>c(!0)},{id:`disable`,title:o?`Отключить ABS`:`Отключить все`,activate:()=>c(!1)}]),t.hero(us(r,a.mode),o?[`В режиме `+a.mode+` можно изменить`,`только работу ABS.`]:[(n?`ESP`:`DSC`)+` помогает при заносе. TCS ограничивает`,`пробуксовку. ABS снижает риск блокировки колёс.`],`shield`)}function vm(e){let{p:i,settings:a,sound:o}=e,s=i.c,c=o.audition,l=t=>{a.titanium!==t&&i.motion.fade(),a.titanium=t,c?.switchTo(t),e.save()},u=()=>{c?c.toggle(a.titanium):o.silent?o.retryOutput():o.unlock().then(()=>{e.exhaustMenu&&o.audition?.toggle(a.titanium)})};i.list([{id:`standard`,title:r===`e63`?`Автоматический`:`Штатный`,chosen:!a.titanium,activate:()=>l(!1)},{id:`titanium`,title:r===`e63`?`Мощный`:`Титановый`,chosen:a.titanium,activate:()=>l(!0)},t?{id:`tips`,title:`Характер`,value:a.titanium?`Спортивный`:`Дорожный`}:n?{id:`tips`,title:`Заслонки`,value:a.titanium?`Открыты`:`Автоматически`}:{id:`tips`,title:`Насадки`,value:a.titanium?`Карбон · 4 шт.`:`Штатные`},{id:`restore`,title:`Исходный выпуск`,icon:`reset`,activate:()=>l(!1)}]);let d=t?(n?`AMG V8`:`V10`)+` · `+(a.titanium?`титан`:n?`6,2 л`:`5,0 л`):n?a.titanium?`AMG Powerful`:`AMG Balanced`:a.titanium?`Титановый выпуск`:`Штатный выпуск`;i.hero(d,[`Холостой ход · разгон · сброс газа`],`sound`,K,233);let f=c?.progress??0;P(s,712,340,vi,340,`#ffffff3c`,6),f>0&&P(s,712,340,712+(vi-712)*f,340,sa,6),L(s,on(f*6)+`   /   00:06`,979,383,23,W,`center`),i.primary(`listen`,c?.loading?`Подготовка…`:c?.playing?`Остановить`:c?.failed?`Повторить`:`Послушать`,u,c?.playing?`pause`:`play`)}function ym(e){let{p:t,car:r,settings:i}=e,o=t.c,{link:s,range:c,cycle:l,toggle:u}=ro(e),d=()=>{i.fov=da.fov,i.reach=i.height=0,e.save()},f=[!r.dscEnabled,!r.tcsEnabled,!r.absEnabled,!r.steeringEnabled].filter(Boolean).length;switch(e.page){case`prefs`:return gm(e);case`exhaust`:return vm(e);case`systems`:return _m(e);case`profiles`:t.list([...[e.board.nameFor(0)||(e.board.available?`Создать профиль`:`Макс Андреев`),e.board.nameFor(1)||`Гость`].map((t,n)=>({id:`user`+n,title:t,chosen:e.driver===n,icon:`profile`,activate:()=>e.setDriver(n),value:e.board.available&&n===1?`Гостевой`:``})),{id:`replayIntro`,title:`Приветствие`,value:`Повторить`,icon:`play`,activate:()=>e.replayGreeting()},...e.board.available&&e.board.name?[{id:`nickname`,title:`Изменить ник`,icon:`profile`,activate:()=>void e.identify()}]:[],s(`score`,e.board.available?`Рейтинг`:`Рекорды`,``,`cup`),s(`prefs`,`Настройки`,``,`gear`)]),Ca(o,979,161,80,80,`#537390`),t.hero(e.driverName,[a,e.board.active?`Участие в рейтинге`:`Личные рекорды на устройстве`],`profile`,K,257),t.primary(`ok`,`Готово`,()=>e.back());break;case`car`:t.list([s(`m`,n?`DYNAMIC SELECT`:`Режимы M`,r.mode,`wheel`),{id:`manual`,title:`Коробка`,value:r.manual?`Ручная`:`Автомат`,icon:`sliders`,adjust:q?void 0:()=>r.toggleManual()},u(`hands`,`Руки на руле`),s(`systems`,`Помощники вождения`,f?`Выкл. `+f:``,`shield`),s(`projection`,`Проекция`,io[i.projection],`screen`),s(`exhaust`,`Выпуск`,i.titanium?n?`Мощный`:`Титановый`:n?`Автоматический`:`Штатный`,`sound`)]),hm(o),fi(o,n?851:834,120,n?136:68),L(o,n?`E 63 S`:`M4 Competition`,n?1013:919,121,28),gr(o,979,246,446),N(o,`garage`,918,353,27),L(o,`Гараж`,945,355,25),N(o,`next`,1038,354,21,sa,2),t.add(`garage`,678,64,602,312,()=>e.go(`garage`)),L(o,`Запас хода`,744,400,22,W),P(o,880,400,1114,400,`#ffffff33`,6),P(o,880,400,880+234*r.fuel/h.tank,400,sa,6),L(o,Math.round(r.fuel*10)+` км`,1220,400,23,K,`right`),n?t.pair([`seat`,`Посадка`,()=>e.go(`seat`),`seat`],[`ambient`,`Подсветка`,()=>e.go(`ambient`),`light`]):t.primary(`seat`,`Посадка и обзор`,()=>e.go(`seat`),`seat`);break;case`m`:{let n=(t,n)=>({id:t,title:n,value:i[t],adjust:n=>{let a=p[ei(p.indexOf(i[t])+n,p.length)];t===`mode`?r.setMode(ia(i,a)):(i[t]=a,i.mode!==i.m1&&i.mode!==i.m2&&(i.modeBeforePreset=null)),e.save()}}),a=n=>{let a=n===`M1`?i.m1:i.m2;return{id:n,title:i.modeBeforePreset&&r.mode===a?`Вернуть `+i.modeBeforePreset:`Включить `+n,value:a,activate:()=>{t.motion.fade(),r.setMode(ia(i,n)),e.save()}}},s=[n(`mode`,`Режим`),n(`m1`,`M1`),n(`m2`,`M2`)],c=[a(`M1`),a(`M2`)];t.list(q?s:[...s,...c]),hm(o),fi(o,939,126,80),L(o,r.mode,979,182,39,K,`center`),gr(o,979,309,442),q?(L(o,`Повторный тап вернёт прежний режим.`,339,455,25,W,`center`,606),c.forEach(({id:e,title:n,activate:a,value:o},s)=>{t.button(e,n,678+s*301,417,300,95,a,void 0,!!i.modeBeforePreset&&r.mode===o)})):L(o,`Повторное нажатие вернёт прежний режим.`,979,452,21,W,`center`,548);break}case`graphics`:t.list([l(`quality`,`Детализация`,wr),l(`power`,`Частота кадров`,fm),u(`dynamic`,`Динамич. разрешение`),s(`lighting`,`Освещение`,``,`light`)]),mi(o,!0),t.hero(wr[i.quality],[`Для стабильной частоты кадров`,`выбери «Баланс» или «Экономия».`]);break;case`lighting`:t.list([c(`exposure`,`Экспозиция`,-1.5,1.5,.1,e=>(e>0?`+`:``)+e.toFixed(1)+` EV`),c(`contrast`,`Глубина теней`,.5,1.5,.05),c(`brightness`,`Яркость дисплея`,.25,1.35,.05),{id:`restore`,title:`Исходное освещение`,icon:`reset`,activate:()=>{i.contrast=1,i.exposure=0,i.brightness=1,e.save()}}]),mi(o,!0),t.hero(`Освещение`,[`Яркость дисплея влияет только на экран.`],`light`);break;case`projection`:t.list([l(`projection`,`Проекция`,io),c(`projectionBrightness`,`Яркость`,.25,1.3,.05),c(`projectionHeight`,`Высота`,-4,4,1,mm),{id:`restore`,title:`Исходное положение`,icon:`reset`,activate:()=>{i.projectionBrightness=da.projectionBrightness,i.projectionHeight=da.projectionHeight,e.save()}}]),mi(o,!0),i.projection?(L(o,String(Ci(r)),972,221,68,K,`right`,165,600),L(o,`км/ч`,989,234,25),i.projection===2&&(er(o,871,168,216,6,3,sa),L(o,aa(r),1067,221,26,K)),L(o,`Предпросмотр на лобовом стекле`,979,381,23,W,`center`)):t.hero(`Проекция выключена`);break;case`ctrl`:{let n=[c(`steeringScale`,`Реакция руля`,.75,1.15,.05),c(`centering`,`Возврат к центру полосы`,0,1,.05,e=>r.steeringEnabled?e?so(e):`Выкл.`:`Вручную`),r.steeringEnabled?u(`gapAssist`,`Помощь при перестроении`):{id:`gapAssist`,title:`Помощь при перестроении`,value:`Вручную`},s(`systems`,`Помощники вождения`)];q?n.push({id:`wipers`,title:`Дворники`,icon:`rain`,toggle:e.switches.wipers,adjust:()=>{e.switches.wipers=!e.switches.wipers}},{id:`chase`,title:`Камера`,value:i.chase?`Сзади`:`Из салона`,adjust:()=>{i.chase=!i.chase,e.save()}}):n.push({id:`holdIgnition`,title:`Запуск двигателя`,value:i.holdIgnition?`Удержание`:`Нажатие`,adjust:()=>{i.holdIgnition=!i.holdIgnition,e.save()}}),n.push(s(`resetctrl`,`Сбросить управление`,``,`reset`)),t.list(n),N(o,`wheel`,979,158,78),(q?[s(`seat`,`Посадка и обзор`),s(`graphics`,`Графика`),s(`prefs`,`Настройки`)]:[s(`seat`,`Посадка и обзор`),s(`wheel`,`Руль и педали`),s(`keys`,`Схема управления`,`F1`)]).forEach((e,n)=>t.row(e,712,212+n*87,533,86));break}case`seat`:t.list([c(`fov`,`Угол обзора`,43,76,1,e=>e+`°`),c(`height`,`Высота сиденья`,-.055,.055,.005,pm),c(`reach`,`Сдвиг сиденья`,-.085,.06,.005,pm),c(`motion`,`Движение камеры`,0,1.5,.1),...q?[]:[c(`sensitivity`,`Чувствительность мыши`,.35,2.25,.1)],{id:`restore`,title:`Исходная посадка`,icon:`reset`,activate:d}]),mi(o,!0),t.hero(i.chase?`Камера сзади`:`Из салона`,[],`seat`,K,275),t.primary(`camera`,`Сменить камеру`,()=>{i.chase=!i.chase,e.save()},`eye`);break;case`resetctrl`:N(o,`reset`,640,171,68,sa),L(o,`Сбросить управление?`,640,254,39,K,`center`),L(o,`Настройки руля, педалей и силовой отдачи сохранятся.`,640,323,25,W,`center`),t.pair([`cancel`,`Отмена`,()=>e.back(),`back`],[`reset`,`Сбросить`,()=>{i.sensitivity=i.motion=i.steeringScale=1,i.centering=da.centering,i.gapAssist=i.steeringAssist=!0,i.holdIgnition=!1,d(),e.back()},`check`],!0)}}var bm={finish:`Финиш в Белоострове`,retire:`Досрочный выход`,traffic:`Столкновение`,barrier:`Удар об ограждение`,limit:`Граница трассы`},xm=e=>e.toLocaleString(`ru-RU`),Sm=new Intl.PluralRules(`ru`),Cm=e=>({one:`очко`,few:`очка`})[Sm.select(e)]??`очков`,wm=e=>Math.round(e)+` км/ч`,Tm=e=>e.toLocaleString(`ru-RU`,{maximumFractionDigits:2});function Em(e){let t=ta[e.weather],n=ta[e.lastWeather],r=[`ABS`,ss(e.car)?`ESP`:`DSC`,`TCS`,`Руль`].filter((t,n)=>e.aids&1<<n);return[[`Погода`,e.changed?t===n?t+` · менялась`:t+` → `+n:t],[`Время на старте`,_a[e.hour]],[`Поток`,En[cn.indexOf(e.flow)]],[`Режим на старте`,us(e.car,e.drive)],[`Помощники на старте`,r.join(` · `)||`Отключены`],[`Коробка на старте`,e.manual?`Ручной режим`:`Автомат`],[`Высшая передача`,e.gear?String(e.gear):`—`],[`Потрачено топлива`,e.fuel<1e3?e.fuel+` мл`:Tm(e.fuel/1e3)+` л`]]}function eh(e){let{p:t,board:r}=e,i=t.c,a=r.card;if(!a)return;let{entry:o,info:s,error:c}=a,l=s?.points,u=l?.ride;F(i,0,64,408,372,n?`#11385d`:`#2b343f`,`#070b12`),P(i,407,64,407,512,`#737983`,2),N(i,`cup`,152,115,31,o.rank<=3?`#ffd488`:W),L(i,`№ `+o.rank,226,117,30,K,`center`),L(i,o.name,204,180,36,K,`center`,375),L(i,(o.original?`≈ `:``)+xm(o.score),204,250,56,K,`center`,368,600);let d=o.original??s?.previous;if(L(i,d?(o.original?`До пересчёта   `:`Старый рекорд   `)+xm(d):Cm(o.score),204,306,25,d?ai:W,`center`,373),u&&L(i,rs[u.car],204,360,29,ai,`center`,377),s&&L(i,s.day,204,400,24,W,`center`),t.button(`return`,`К рейтингу`,0,436,407,76,()=>e.back(),`back`,!0),!u||!l){N(i,c?`signal`:`clock`,844,211,61,W),L(i,c||(s?`Рекорд из старой версии`:`Загрузка заезда…`),844,298,38,K,`center`,840),s&&L(i,`Для этого заезда сохранились только очки и дата`,844,365,25,W,`center`,830),c&&t.button(`retry`,`Обновить`,408,436,872,76,()=>void r.inspect(o),`reset`);return}let f=[`Заезд`,`Условия`,o.original?`Пересчёт`:`Очки`];u.individual&&f.push(`Individual`),f.forEach((r,a)=>{let o=872/f.length,s=408+a*o,c=e.cardTab===a;F(i,s,64,o,70,`#141e2b`,c?n?`#154873`:`#551720`:`#090d13`),P(i,s,132,s+o-1,132,c?sa:`#78839055`,c?4:2),a&&P(i,s,70,s,126,`#ffffff28`),L(i,r,s+o/2,99,q?31:28,c?K:W,`center`),t.add(`card`+a,s,64,o,70,()=>{e.cardTab!==a&&t.motion.fade(),e.cardTab=a,e.refresh()})});let p=e.cardTab===3&&u.individual?[[`Двигатель и коробка`,u.individual.power],[`Подвеска`,u.individual.suspension],[`AMG DYNAMICS`,ri[u.individual.dynamics]],[`Программа`,`Individual`]]:e.cardTab===0?[[`Старт`,ya.find(e=>e.id===u.start)?.name??`—`],[`Время в пути`,wi(Math.round(u.ms/100))],[`Дистанция`,u.metres<1e3?u.metres+` м`:Tm(u.metres/1e3)+` км`],[`Итог`,bm[u.end]],[`Максимальная скорость`,wm(u.kmh)],[`Средняя скорость`,wm(u.metres*3600/u.ms)],[`Обгоны`,xm(l.overtakes)],[`Из них опасных`,xm(u.near)]]:e.cardTab===1?Em(u):l.scoring?[[`За дистанцию`,xm(l.distance)],[`За темп`,xm(l.movement)],[`За обгоны`,xm(l.passes)],[`Бонус серии`,xm(l.streak)],[`За связки`,xm(l.links??0)],[`Обгонов подряд`,xm(l.scoring.bestChain)],[`Множитель`,`× `+Tm(u.combo/100)],[`Всего · формула 2`,xm(l.score)]]:[[`За дистанцию`,xm(l.distance)],[`За движение`,xm(l.movement)],[`За обгоны`,xm(l.passes)],[`Бонус серии`,xm(l.streak)],[`Лучшая серия`,`× `+Tm(u.combo/100)],[`Было очков`,xm(l.score)],...o.original?[[`По новой шкале`,`≈ `+xm(o.score)],[`Связки`,`Нет данных`]]:[]],m=378/(p.length/2);F(i,408,134,872,378,n?`#0c1e30`:`#161c24`,`#060a10`),P(i,844,144,844,502,`#ffffff21`),p.forEach(([t,n],r)=>{let a=408+r%2*436,o=134+m*Math.floor(r/2);L(i,t,a+27,o+m*.29,q?25:23,W,`left`,390),L(i,n,a+27,o+m*.68,q?35:32,r===p.length-1&&e.cardTab===2?ai:K,`left`,390),r>1&&P(i,a+22,o,a+436-19,o,`#ffffff25`)})}var th=[K,t?`#ffbf6a`:`#83ccff`,t?`#8fdfbe`:`#69ebd1`],nh=e=>e.toLocaleString(`ru-RU`),rh=462,ih=494,ah=1248;function oh(e,t,n){let{p:r}=e,i=r.c,a=t.length,o=Math.min(e.passIndex,a-1),s=Math.min(q?7:12,a),c=Math.max(0,Math.min(a-s,o-Math.floor(s/2))),l=Math.min(118,754/s),u=(1742-s*l)/2,d=t[o];if(a>1)for(let t of[-1,1]){let n=t<0?531:927;i.beginPath(),i.arc(n,115,29,0,Math.PI*2),i.fillStyle=`#ffffff12`,i.fill(),i.strokeStyle=`#ffffff4a`,i.lineWidth=1.5,i.stroke(),N(i,t<0?`back`:`next`,n,115,35,K),r.add(t<0?`@prevPass`:`@nextPass`,n-45,67,90,94,()=>e.turn(t))}L(i,`Обгон `+nh(o+1)+` из `+nh(a),a>1?729:ih,115,q?35:32,K,a>1?`center`:`left`,291),L(i,`+`+(d[0]+d[1]+d[2]),ah,115,53,K,`right`,226,600),P(i,ih,291,ah,291,`#ffffff3b`);for(let d=c;d<c+s;d++){let s=d===o,f=u+(d-c)*l,p=Math.floor(l*.65),m=f+l/2;s&&F(i,f,153,l,181,`#ffffff06`,`#ffffff1b`);let h=291;i.globalAlpha=s?1:.53,t[d].forEach((e,t)=>{let r=132*e/n;i.fillStyle=th[t],i.fillRect(m-p/2,h-r,p,r),h-=r}),i.globalAlpha=1,L(i,d+1,m,313,q?29:24,s?K:W,`center`,l-4,s?600:400),s&&P(i,f+3,333,f+l-3,333,sa,5),a>1&&r.add(`@pass`+d,f,162,l,180,()=>{e.passIndex=d,e.refresh()})}let f=754/3;d.forEach((e,t)=>{let n=ih+(t+.5)*f;t&&L(i,`+`,n-f/2,397,32,W,`center`),L(i,[`База`,`Серия`,`Связка`][t],n,362,q?28:25,th[t],`center`),L(i,e,n,403,43,th[t],`center`,165,600)})}function sh(e){let{p:t,record:n,run:r}=e,i=t.c,a=n?.breakdown??r.breakdown(),o=n?n.scoring:r.scoring,s=n?.score??r.score,c=[[`Путь`,a.distance],[o?`Темп`:`Движение`,a.movement],[`Обгоны`,a.passes],[`Бонус серии`,a.streak]];o&&c.push([`Связки`,a.links??0]),F(i,0,64,rh,372,`#202935`,`#0c1016`,!0),P(i,rh,64,rh,436,`#ffffff31`),L(i,nh(s),28,119,63,K,`left`,302,600),L(i,`очк.`,432,130,29,W,`right`);let l=268/c.length;c.forEach(([e,t],n)=>{let r=167+n*l;P(i,28,r,432,r,`#ffffff26`),L(i,e,28,r+l/2,q?30:28,W,`left`,246),L(i,nh(t),432,r+l/2,31,th[Math.max(0,n-2)],`right`,153,600)}),t.button(`back`,`Назад`,0,436,rh,76,()=>e.back(),`back`,!0);let u=o?.bestPass,d=e.passRewards;u&&d?.length?oh(e,d,pn(u)):u?(L(i,`Лучший обгон   +`+pn(u),871,210,41,K,`center`),L(i,u.base+` за обгон  +  `+u.streak+` за серию  +  `+u.link+` за связку`,871,290,29,W,`center`,706)):o?(L(i,`Как получить связку`,871,176,40,K,`center`),L(i,`Обгони две машины с разных сторон`,871,244,30,W,`center`,720),L(i,`со сменой ряда за 4 секунды.`,871,289,30,W,`center`,720)):(L(i,`По новой шкале`,871,145,30,W,`center`),L(i,`≈ `+nh(hr(n)),871,220,63,K,`center`,702,600),L(i,`Слева — исходные очки за заезд.`,871,310,28,W,`center`,700),L(i,`Данных о связках нет.`,871,353,28,W,`center`,700)),P(i,rh,436,1280,436,`#ffffff38`,2),o&&L(i,`Обгонов подряд   `+nh(o.bestChain),ih,475,q?30:27,W,`left`,368);let f=n?n.ride?.combo:Math.round(r.bestCombo*100);f&&L(i,`Максимум   ×`+(f/100).toFixed(2).replace(`.`,`,`),ah,475,q?30:27,W,`right`,350)}var ch=e=>ya.find(t=>t.s===e)?.name,lh=e=>e.toLocaleString(`ru-RU`),uh=e=>(e.original?`≈ `:``)+lh(e.score),dh=e=>(!e.scoring&&e.breakdown?`≈ `:``)+lh(hr(e)),fh=e=>Math.round(e)+` км/ч`,ph=e=>e===void 0?`—`:e.toFixed(2).replace(`.`,`,`)+` с`,mh=(e,t)=>({id:e,title:e,value:t});function hh(e){let{p:t,board:r}=e,i=t.c,a=r.data?.top??[],o=r.data?.me,s=q?4:5,c=383/s,l=t=>{r.inspect(t),e.go(`card`)};if(t.chunks=Math.max(1,Math.ceil(a.length/s)),t.chunk=Math.min(t.chunk,t.chunks-1),F(i,0,129,812,383,`#151921`,`#080a0f`,!0),!a.length){N(i,r.error?`signal`:`cup`,406,234,64,W);let e=r.loading?`Загрузка…`:r.error||`Пока нет результатов`;L(i,e,406,319,37,K,`center`,755);let t=r.error?`Личные рекорды доступны во вкладке «Мои очки»`:`Набирай очки в режиме «На рекорд»`;r.loading||(L(i,t,406,376,25,W,`center`,752),r.error||L(i,`Доезжать до финиша необязательно`,406,411,24,W,`center`,748))}a.slice(t.chunk*s,(t.chunk+1)*s).forEach((e,r)=>{let{rank:a,name:s}=e,u=129+c*r,d=u+c/2;a===o?.rank&&(F(i,0,u,812,c,n?`#0f5388`:`#771519`,n?`#082037`:`#270e16`,!0),i.fillStyle=sa,i.fillRect(0,u,5,c));let f=[`#ffd488`,`#d5dfea`,`#ebaf8c`][a-1];f&&N(i,`cup`,45,d,30,f),L(i,String(a).padStart(2,`0`),120,d,27,f||W,`right`),L(i,s,160,d,q?33:30,K,`left`,354),L(i,uh(e),697,d,q?33:30,K,`right`,173,600),L(i,`очк.`,713,d+3,23,W),N(i,`next`,783,d,28,W),P(i,30,u+c-1,790,u+c-1,`#ffffff25`),t.add(`best-`+a,0,u,812,c,()=>l(e))}),F(i,812,129,468,307,`#171f2b`,`#090b0f`),P(i,812,129,812,512,`#737983`,2);let u=1046;L(i,r.active?`МОЁ МЕСТО`:`ПРОФИЛЬ`,u,170,21,W,`center`,410,600),o?(L(i,`№ `+o.rank,u,232,58,K,`center`,348),N(i,`next`,1241,251,32,ai),t.add(`personalBest`,812,129,468,247,()=>l(o))):N(i,`profile`,u,232,59,W),L(i,e.driverName,u,294,32,K,`center`,402);let d=o?uh(o)+` очк.`:r.active?`Нет зачётных очков`:r.name?`Выбери свой профиль`:`Введи ник для участия`;L(i,r.waiting?`Очки ждут отправки`:d,u,345,25,ai,`center`,420);let f=r.data?.total||0;L(i,r.loading?`Обновление…`:r.error||(f>50?`Топ-50  ·  `:``)+`Игроков в зачёте  `+f,u,399,22,r.error?`#ff9b90`:W,`center`,427),t.button(`player`,r.active?`Профиль`:r.name?`Войти`:`Ввести ник`,812,436,240,76,()=>r.name?e.go(`profiles`):void e.identify(),`profile`,!r.active),t.button(`refresh`,`Обновить`,1054,436,226,76,()=>void r.refresh(),`reset`)}function gh(e){let{p:t,settings:r,run:i}=e,a=t.c,o=e.scoreArrival,s=o?.mode??r.traffic,c=o?.weather??r.weather,l=En[cn.indexOf(s)]+` · `+ta[c],u=e.board.available?[`board`,`points`,`times`]:[`points`,`times`],d={board:`Общий рейтинг`,points:`Мои очки`,times:`Время на маршруте`},f=1280/u.length;if(u.forEach((r,i)=>{let o=i*f,s=e.scoresTab===r;F(a,o,64,f,65,s?`#0c0c11`:`#171e28`,s?n?`#0c4e7a`:`#4b1417`:`#0a0c10`),s&&P(a,o,127,o+f,127,sa,4),i>0&&P(a,o,70,o,122,`#ffffff35`),L(a,d[r],o+f/2,96,q?30:26,s?K:W,`center`,f-26),t.add(r,o,64,f,65,()=>e.chooseTab(r))}),e.scoresTab===`board`)return hh(e);let p=o&&!o.excluded?i.origin:void 0,m=e.times?ya.map(({name:e,s:t})=>{let n=i.times.best(t,s,c);return o&&t===p&&(n=Math.min(n??1/0,o.tenths,o.previous??1/0)),{name:e,s:t,time:n}}).filter(e=>e.time!==void 0).sort((e,t)=>Number(t.s===p)-Number(e.s===p)||e.s-t.s):[],h=e.times?m.length:i.records.length,g=q?4:5;if(t.chunks=Math.max(1,Math.ceil(h/g)),t.chunk=Math.min(t.chunk,t.chunks-1),!h){N(a,e.times?`clock`:`cup`,640,241,72,W),L(a,e.times?`Нет времени для этих условий`:`Пока нет рекордов`,640,328,40,K,`center`),L(a,e.times?l+` · Доезжай до Белоострова`:`Заверши заезд в режиме «На рекорд»`,640,392,25,W,`center`);return}let _=383/g;for(let n=0;n<g;n++){let r=t.chunk*g+n;if(r>=h)break;let o=129+n*_,s=o+_/2,c=i.records[r],u=c?new Date(c.date).toLocaleDateString(`ru-RU`):``;N(a,e.times?`flag`:r===0?`cup`:`bars`,44,s,30,r===0?K:W),L(a,String(r+1).padStart(2,`0`),93,s,25,W),L(a,e.times?m[r].name:ch(c.origin)??u,180,s,29,K,`left`,373),L(a,e.times?l:gn(c.distance)+`  ·  `+on(c.elapsed),574,s,23,W,`left`,354),L(a,e.times?wi(m[r].time):dh(c)+` очк.`,1199,s,28,K,`right`,252),e.times||(N(a,`next`,1241,s,24,W),t.add(`rank-`+r,0,o,1280,_,()=>{e.record=c,e.go(`record`)})),P(a,28,o+_-1,1252,o+_-1,`#ffffff29`)}}function _h(e){let{p:t,run:n}=e,r=t.c,i=n.arrival,a=ch(n.origin)??`ЗСД`,o=n.practice;if(o&&e.page!==`record`){t.list([mh(`0–100 км/ч`,ph(o.to100)),mh(`100–200 км/ч`,ph(o.to200)),mh(`100–0 км/ч`,o.braking===void 0?`—`:o.braking.toFixed(1).replace(`.`,`,`)+` м`),mh(`Боковая перегрузка`,o.peakLateral.toFixed(2).replace(`.`,`,`)+` g`),mh(`Максимум`,fh(n.maxSpeed)),mh(`Путь`,gn(n.distance))]),t.hero(n.finished?`Тренировка завершена`:`Тренировка`,[on(n.elapsed)+` · Без записи в рекорды`],`road`,K,262),n.finished?t.pair([`home`,`К старту`,()=>e.restart(!1),`home`],[`replay`,q?`Повторить`:`Повтор · Пробел`,()=>e.restart(!0),`reset`]):t.primary(`resume`,`Продолжить`,()=>e.close(),`play`);return}if(!e.resultPage){let i=e.page===`record`,o=i?e.record:n;if(!o){e.back();return}let s=[mh(`Путь`,gn(o.distance)),mh(`Время`,on(o.elapsed)),mh(`Обгоны / опасные`,o.overtakes+`  /  `+o.nearMisses),mh(`Максимум`,fh(o.maxSpeed)),mh(`Средняя скорость`,fh(o.elapsed?o.distance*3.6/o.elapsed:0))];(!i||e.record?.breakdown)&&s.push({id:`breakdown`,title:`За что очки`,activate:()=>{i||(e.record=void 0),e.go(`points`)}}),t.list(s),L(r,i?new Date(e.record.date).toLocaleDateString(`ru-RU`):`ОЧКИ  •  СЕРИЯ ×`+n.combo.toFixed(2).replace(`.`,`,`),979,175,22,W,`center`),L(r,i?dh(e.record):lh(o.score),979,251,68,K,`center`,516),i&&e.record?.breakdown&&!e.record.scoring&&L(r,`Было   `+lh(o.score)+` очк.`,979,310,25,ai,`center`),L(r,i?En[cn.indexOf(e.record.mode)]:a,979,351,27,W,`center`),i?t.primary(`return`,`К рекордам`,()=>e.back(),`back`):t.primary(`resume`,`Продолжить`,()=>e.close(),`play`);return}F(r,0,64,678,372,`#191a20`,`#090c10`,!0);let s=i&&!i.excluded&&(!i.previous||i.previous>i.tenths);L(r,i?s?`ЛИЧНЫЙ РЕКОРД`:`МАРШРУТ ПРОЙДЕН`:`ЗАЕЗД ЗАВЕРШЁН`,34,111,19,W,`left`,595,600);let c=n.reason===`traffic`?`Столкновение`:n.reason===`barrier`?`Контакт с ограждением`:`Граница трассы`;L(r,i?a:c,34,168,39,K,`left`,604),L(r,i?wi(i.tenths):lh(n.score),34,239,64,K,`left`,599),L(r,i?oa(i):`очков   •   `+on(n.elapsed),34,302,26,i?ai:W,`left`,590),i?.previous!==void 0&&!i.excluded&&L(r,`Было   `+wi(i.previous),34,345,23,W);let l=i?`Check Engine    •    Мотор заглушён`:a+`    →    Белоостров`;if(e.board.available&&!i){let r=e.board.data?.me?.rank,i=n.unranked?`Без зачёта`:e.board.waiting?e.board.error?`Очки в очереди`:`Отправка очков`:r?`Моё место   № `+r:`Посмотреть`;t.row({id:`score`,icon:`cup`,title:`Общий рейтинг`,value:i,activate:()=>e.go(`score`)},10,348,646,84)}else L(r,l,34,396,23,W,`left`,590);t.stat(`Путь`,gn(n.distance),106),t.stat(`Обгоны / опасные`,n.overtakes+`  /  `+n.nearMisses,170),t.stat(`Максимум`,fh(n.maxSpeed),234);let u=i?.tabOnly||!n.unranked&&!n.persisted;t.stat(u?`Только в этой вкладке`:`Рекорд по очкам`,n.records.length?dh(n.records[0]):`—`,298),t.row({id:`breakdown`,title:`За что очки`,icon:`bars`,value:lh(n.score)+` очк.`,activate:()=>{e.record=n.result??void 0,e.go(`points`)}},704,339,548,88),t.button(`home`,`К старту`,0,436,279,76,()=>e.restart(),`home`),i?t.button(`score`,e.board.available?`Рейтинг`:`Рекорды`,281,436,386,76,()=>e.go(`score`),`cup`):t.button(`free`,`Заезд без зачёта`,281,436,386,76,()=>{let t=ya.findIndex(e=>e.s===n.origin);t>=0&&(e.settings.origin=t),n.result&&(e.settings.traffic=n.result.mode),e.settings.continueOnImpact=!0,e.save(),e.restart(!1)},`road`),t.button(`replay`,(i?`Повторить заезд`:`Новый заезд`)+(q?``:`   ·   Пробел`),669,436,611,76,()=>e.restart(),`reset`,!0)}function vh(e){if(e.page===`card`)return eh(e);if(e.page===`score`)return gh(e);if(e.page===`points`)return sh(e);_h(e)}function yh(e){let{p:t,settings:n,player:r,sound:i}=e,a=t.c,{range:o}=ro(e);if(e.page===`sources`){let n=r.players.map(({name:t,id:n})=>({id:`player-`+n,title:t,activate:()=>{r.choose(n),e.back()}}));n.length||n.push({id:`status`,title:r.message}),t.list(n),t.hero(`Плееры Windows`,[`Выбери приложение, в котором`,`сейчас играет музыка.`],`music`),r.state!==`listing`&&t.primary(`refresh`,`Обновить список`,()=>r.list(),`reset`);return}let s=()=>{n.music=!1,r.select(!r.external),e.save()},c={id:`source`,title:`Источник`,icon:`music`,value:r.external?`Внешний плеер`:`Встроенный`,adjust:s},l=o(`volume`,r.external?`Звук игры`:`Общий звук`,0,1,.05),u=[c],d=``,f=``,p=``,m=``,h=0,g=0,_=!1;if(r.external){let e=r.track;r.windows&&u.push({id:`hide`,title:`Скрыть трек для записи`,toggle:r.hidden,adjust:()=>r.stop(r.hidden?`idle`:`hidden`)}),d=e?.title||`Внешний плеер`,f=e?.artist||`Медиа`,m=e?e.playing?`Воспроизведение`:`На паузе`:r.windows?r.message:`Музыка играет в отдельном приложении`,p=r.hidden?`Показать трек`:r.windows?e?`Сменить плеер`:`Выбрать плеер`:`К треку игры`,h=r.position??0,g=e?.duration??0,_=!!e?.playing}else u.push(o(`musicVolume`,`Громкость музыки`,0,1,.05)),d=`Пулково • 23:17`,f=`NIGHTSHIFT`,h=i.musicTime,g=i.musicDuration,_=n.music&&i.musicPlaying&&!e.paused,p=i.silent?`Включить звук`:n.music?i.musicFailed?`Повторить загрузку`:_?`Пауза`:`Выключить музыку`:h?`Продолжить трек`:`Включить музыку`,n.music&&!_&&(m=i.musicFailed?`Трек недоступен`:e.paused?`Музыка продолжится в поездке`:`Подготовка трека…`);u.push(l),t.list(u),L(a,f.toUpperCase(),979,154,20,W,`center`,516,600);let v=d.length>33?d.slice(0,32)+`…`:d;L(a,v,979,206,d.length>22?31:38,K,`center`,543);let y=g>0?Math.min(h/g,1):0;Ca(a,979,272,245,56,`#e6373515`);for(let e=0;e<48;e++){let t=.12+.88*Math.sin((e+1)*Math.PI/49),n=7+(21+29*Math.abs(Math.sin(e*.68))+24*Math.sin(e*3.59+(_?h*4:0)))*t;er(a,760+e*9.2,275-n/2,4.7,n,2,e/48<y?`#ff8b79`:`#dd4446`)}P(a,712,331,vi,331,`#ffffff2e`,6),y>0&&P(a,712,331,712+(vi-712)*y,331,sa,6),g>0&&L(a,on(h)+`     /     `+on(g),979,362,22,W,`center`),m&&L(a,m,979,g?401:373,23,W,`center`,520),t.primary(`play`,p,()=>{if(r.external){if(!r.windows){s();return}r.hidden&&r.stop(),r.list(),e.go(`sources`)}else i.silent?i.retryOutput():n.music&&i.musicFailed?i.retryMusic():(n.music=!n.music,e.save())},_&&!r.external?`pause`:`play`)}var bh={duel:`Дуэль 1 на 1`,leaveForDuel:`Мультиплеер`,garage:`Гараж`,carList:`Каталог`,compare:`Сравнение`,spec:`Характеристики`,replaceCar:`Смена автомобиля`,catalog:`Все разделы`,themes:`Темы`,ambient:`Подсветка салона`,individual:`AMG Individual`,programs:`Кнопки на руле`,drift:`DRIFT MODE`,apps:`Главное меню`,trip:`Поездка`,orig:`Место старта`,rules:`Режим заезда`,road:`Дорога`,traffic:`Плотность потока`,apply:`Смена потока`,weather:`Погода`,warn:`Смена погоды`,save:`Зачёт`,car:`Автомобиль`,m:t?n?`AMG SPEEDSHIFT`:`M Drive`:n?`DYNAMIC SELECT`:`Настройки M`,systems:`Помощники вождения`,projection:`Проекция на стекло`,exhaust:`Выпуск`,graphics:`Графика`,lighting:`Освещение`,ctrl:`Управление`,seat:`Посадка и обзор`,wheel:`Руль и педали`,keys:`Схема управления`,prefs:`Настройки`,profiles:`Профили`,pause:`Пауза`,stats:`Текущая поездка`,restart:`Начать заново?`,exit:`Выйти из поездки?`,resetctrl:`Сброс управления`,audio:`Медиа`,sources:`Внешний плеер`,score:`Рейтинг и рекорды`,card:`Лучший заезд`,record:`Карточка заезда`,points:`За что очки`,result:`Итоги заезда`,recover:`Возврат на дорогу`},xh=class{screen;settings;car;run;sound;wheel;restart;engine;telemetry;recover;switches;duel;active=!1;paused=!1;pauseReason=``;welcoming=!1;page=`apps`;cicCursor=`audio`;cursor=0;board=new Sp(()=>this.refresh());editing=!1;get driver(){return this.board.driver}get driverName(){return this.board.driverName}blocked=!1;previewWide=!0;candidate=0;record;passIndex=0;get passRewards(){return this.record?this.record.rewards:this.run.rewards}cardTab=0;scoresTab=`points`;get times(){return this.scoresTab===`times`}get scoreArrival(){return this.history.at(-1)?.page===`result`?this.run.arrival:void 0}profileIntro=!1;history=[];deck;mbux;period;welcome=new ip;garage=new ad;switching=!1;wheelMenu;player=new ff;p;keySection=0;dirty=!0;last=-100;lastMinute=-1;lastMedia=``;startingIntro=!1;lastPersisted=!1;time=0;previewUntil=0;nextPractice=!1;nextFree=!1;nextTraffic;dragging=!1;get boxes(){return this.p.boxes}get canTurn(){return this.page===`garage`||this.p.chunks>1}get choosing(){return this.active&&this.page===`orig`}get animating(){return(this.welcoming||this.profileIntro)&&this.welcome.animating}get transitioning(){return this.p.motion.active||!!(this.active&&this.page===`apps`&&this.deck?.moving)}get focused(){return this.active||this.welcoming}get needsFrames(){return this.focused&&(this.dirty||this.animating||this.transitioning||this.p.highlighting||this.dragging||this.configuringWheel||this.previewing||this.lastMedia===`playing`)}get exhaustMenu(){return this.active&&this.page===`exhaust`}mediaState(){if(!this.active)return``;let{sound:e,player:t}=this;if(this.exhaustMenu){let t=e.audition;return t?.playing?`playing`:t?.failed?`failed`:`stopped`}if(this.page===`sources`)return t.state===`listing`?`playing`:t.state;if(this.page!==`audio`)return``;if(t.external){let e=t.track;return t.state===`reading`||e?.playing?`playing`:e?JSON.stringify([e.title,e.artist,e.duration,e.position]):t.state}return this.settings.music&&(e.musicLoading||!this.paused&&e.musicPlaying)?`playing`:[e.silent,e.musicFailed,e.musicTime,e.musicDuration].join(`/`)}get previewing(){return this.active&&(this.page===`projection`||this.page===`ambient`)&&performance.now()<this.previewUntil}get previewCabin(){return this.page===`ambient`&&this.previewing}stopPreview(){this.previewUntil=0,this.refresh()}showCabin(){this.previewUntil=performance.now()+3600,this.refresh()}get showingKeys(){return this.active&&this.page===`keys`}get configuringWheel(){return this.active&&this.page===`wheel`}get capturingWheel(){return this.configuringWheel&&this.wheelMenu.capturing}get selected(){return!!this.p.focus}get multiplayerUnavailable(){return this.board.duels&&!this.duel}get rule(){return this.run.practice?`Тренировка`:this.settings.continueOnImpact?`Свободная езда`:`На рекорд`}get inDrive(){return!this.welcoming&&!this.run.finished&&(this.car.running||this.run.active)}get ranked(){return!this.run.practice&&!this.run.unranked&&!this.settings.continueOnImpact}get resultPage(){return this.run.finished&&this.page===`result`}get title(){return this.resultPage?this.run.practice?`Тренировка`:this.run.reason===`finish`?`Белоостров`:`Столкновение`:this.page===`pause`&&this.pauseReason?this.pauseReason:bh[this.page]}constructor(e,t,n,r,i,a,o,s,c,l,u){this.screen=e,this.settings=t,this.car=n,this.run=r,this.sound=i,this.wheel=a,this.restart=o,this.engine=s,this.telemetry=c,this.recover=l,this.switches=u,this.p=new nn(e.ctx),this.wheelMenu=new cf(a,()=>this.back())}async load(){this.welcome.begin(0);let[,e,n]=await Promise.all([ln(),r===`e63`?ls(()=>import(`./MBUX-NyZaySZm.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]),import.meta.url):void 0,t?ls(()=>import(`./Menu-BgeVW0GD.js`),__vite__mapDeps([11,1,2,3,4,5,6,7,8,9,12,10]),import.meta.url):void 0]);this.period=n,e&&(this.mbux=e,this.deck=new e.MBUX)}refresh(){this.dirty=!0}scanWheelButtons(){this.wheelMenu.scanButtons()&&(this.dirty=!0)}syncRecords(){let e=this.record;this.run.refreshRecords(),e&&e!==this.run.result&&(this.record=this.run.records.find(t=>e.id?t.id===e.id:t.date===e.date&&t.score===e.score&&t.distance===e.distance),!this.record&&[`points`,`record`].includes(this.page)&&this.open(6)),this.refresh()}save(){this.dragging||(this.run.observeWeather(this.settings.weather),this.run.observeRules(this.settings.continueOnImpact),this.car.configureSystems(this.settings),ni(this.settings),this.page===`projection`&&(this.previewUntil=performance.now()+2400)),this.refresh()}setDriver(e){this.driver!==e&&this.p.motion.fade(),!e&&this.board.available&&!this.board.nameFor(0)?this.identify(!1,0):(this.board.select(e),this.page===`score`&&this.board.refresh())}async identify(e=!1,t=this.driver){if(!this.editing&&this.board.available){this.editing=!0;try{await Cp(this.board,e,()=>void this.sound.unlock(),t),e||this.p.motion.fade(),this.page===`score`&&this.board.refresh()}finally{this.editing=!1,this.refresh()}}}chooseTab(e){let t=[`board`,`points`,`times`];this.scoresTab!==e&&this.p.motion.change(t.indexOf(e)<t.indexOf(this.scoresTab)),this.scoresTab=e,this.p.chunk=0,this.p.focus=``,e===`board`&&this.board.refresh(),this.refresh()}replayGreeting(){this.p.motion.fade(),this.profileIntro=this.startingIntro=!0,this.p.clear(),this.refresh()}endGreeting(){this.p.motion.change(!0),this.profileIntro=this.startingIntro=!1,this.welcome.settle(),this.refresh()}enter(e,t=!1){this.deck?.settle(),this.p.motion.change(t),this.profileIntro&&this.welcome.settle(),this.previewUntil=0,this.profileIntro=this.startingIntro=!1,this.blocked=!1,this.page=e,this.p.clear(),e===`orig`&&(this.cursor=this.settings.origin,this.previewWide=!0),e===`weather`&&(this.candidate=this.settings.weather,q&&(this.p.chunk=Math.floor(this.candidate/4))),e===`traffic`&&(this.candidate=cn.indexOf(this.settings.traffic)),e===`garage`&&!t&&this.garage.open(this),e===`ambient`&&this.mbux?.loadCabinPreview(this),e===`wheel`&&this.wheelMenu.open(),e===`keys`&&(this.keySection=0),e===`card`&&(this.cardTab=0),e===`points`&&(this.passIndex=0),e===`score`&&(t||(this.scoresTab=this.board.available?`board`:`points`),this.scoresTab===`board`&&this.board.refresh()),this.refresh()}open(e=0,t=!1,n=``){this.run.active&&this.telemetry.pause(),this.welcoming&&this.welcome.settle();let r=this.active&&!e;this.history.length=0,this.pauseReason=n,this.paused=t||this.run.active,this.active=!0;let i=this.run.finished?`result`:this.inDrive?`pause`:`apps`;this.enter([``,`car`,`road`,`graphics`,`ctrl`,`audio`,`score`][e]||i,r)}go(e){if(!this.active){this.open(),this.enter(e);return}if(this.page===e)return;let t=this.history.findIndex(t=>t.page===e);t>=0?this.history.length=t:this.history.push({page:this.page,focus:this.p.focus,chunk:this.p.chunk}),this.enter(e,t>=0)}home(){this.run.finished?this.open():this.inDrive?this.open(0,!0):this.close()}back(){if(this.profileIntro){this.endGreeting();return}let e=this.history.pop();if(!e){this.close();return}let t=this.candidate,n=this.page===`warn`||this.page===`apply`;this.enter(e.page,!0),n&&(this.candidate=t),this.p.focus=e.focus,this.p.chunk=e.chunk}close(){if(this.run.finished)this.open();else if(this.p.motion.change(!0),this.welcome.settle(),this.profileIntro=!1,!this.run.active&&!this.run.reason&&this.run.origin!==ya[this.settings.origin].s){let{welcoming:e}=this,t=this.car.running;this.restart(),e||this.leaveWelcome(),t&&this.engine()}else this.history.length=0,this.active&&this.run.active&&ml(),this.active=this.paused=!1,this.p.clear(),this.refresh()}leaveWelcome(){this.welcoming&&(this.welcome.interactive&&!this.transitioning&&this.p.motion.fade(),this.welcome.settle(),this.welcoming=!1,this.p.clear(),this.refresh())}reset(e=!1){e&&this.active?this.p.motion.change(!0):this.p.motion.cancel(),(!e||this.active)&&this.welcome.settle(),this.profileIntro=this.startingIntro=this.active=this.paused=!1,this.welcoming=e,this.pauseReason=``,this.history.length=0,this.p.clear(),this.previewWide=!0,this.last=-100,this.page=`apps`,this.record=void 0,this.refresh()}showKeys(){q||this.choosing||this.go(`keys`)}requestStart(e,t=this.settings.continueOnImpact,n){this.nextTraffic=n,this.nextPractice=e,this.nextFree=t,this.run.active?this.go(`restart`):this.confirmStart()}confirmStart(){this.nextTraffic&&(this.settings.traffic=this.nextTraffic),this.nextPractice||(this.settings.continueOnImpact=this.nextFree),this.save(),this.restart(this.nextPractice)}shareRoad(e){this.duel&&this.settings.sharedRoad!==e&&(this.settings.sharedRoad=e,this.duel.road.stop(),this.save())}comandEnabled(e){return r===`c219`?e===`controller`||e===`comandBack`?!0:this.run.finished||this.choosing||this.configuringWheel||this.showingKeys||this.duel?.active?!1:e===`comandTel`?!!this.duel&&!this.inDrive&&(!this.duel.onMenu||this.duel.browsing):e===`comandClear`||e.startsWith(`comandDigit`)?!!this.duel?.enteringCode:!this.duel?.onMenu&&[`setup`,`comandNavi`,`comandRadio`,`comandDisc`].includes(e):!1}openDuel(){this.duel&&(this.inDrive&&this.page!==`leaveForDuel`?this.go(`leaveForDuel`):((this.inDrive||this.run.finished)&&this.restart(),this.duel.open()))}exitDuel(){this.history.at(-1)?.page===`rules`?this.back():this.reset(!0)}transfer(t){if(this.switching||t===r||this.car.cranking||this.run.finishing||this.inDrive&&this.page!==`replaceCar`)return;this.switching=!0,this.run.retire();let n=ma(e(),this.settings,!!this.run.practice);ts(t,this.sound,this.settings.volume,()=>i(t,n))}launch(){this.active&&this.close(),!this.car.running&&!this.run.reason&&this.engine()}rescue(){this.blocked=!this.recover(),this.refresh()}finishChoice(e=!1){this.choosing&&(e&&this.cursor!==this.settings.origin&&(this.settings.origin=this.cursor,this.save()),this.back())}selectOrigin(e,t=0){e!==this.cursor&&(hf(e)===hf(this.cursor)?this.p.motion.fade():this.p.motion.change(t<0),this.cursor=e)}selectCandidate(e){this.candidate!==e&&this.p.motion.fade(),this.candidate=e}turn(e){this.switching||(this.page===`points`&&this.passRewards?.length?(this.passIndex=ei(this.passIndex+e,this.passRewards.length),this.p.focus=``,this.refresh()):this.page===`garage`&&this.active?this.garage.turn(this,e):this.deck&&this.page===`apps`&&this.active?this.deck.turn(this,e):(this.choosing?this.selectOrigin(_f(this.cursor,e),e):this.p.movePage(e),this.refresh()))}clearHover(){this.p.hovered&&(this.p.hovered=``,this.refresh())}hover(e,t,n){let r=this.p.hit(e*1280,t*512);if(n&&this.focused){let e=r?.id??``;e!==this.p.hovered&&(this.p.hovered=e,this.p.focus=``,this.refresh())}return!!r||this.animating||this.welcoming&&this.sound.waitingForInput}tap(e,t){if(this.profileIntro){this.endGreeting();return}if(this.animating){let e=this.welcome.interactive;if(this.welcome.settle(),this.refresh(),!e){this.p.clear();return}}if(!this.focused&&this.inDrive){this.open();return}let n=e*1280,r=t*512,i=this.p.hit(n,r);i?(this.p.focus=this.p.hovered=``,i.click(this.p.localX(n,r)),this.refresh()):this.focused||this.open(0,!0)}drag(e,t,n){let r=this.p.hit(e*1280,t*512);return!r?.slide||this.page!==`ambient`&&this.p.localX(e*1280,t*512)<r.x+r.w*.45?!1:(this.dragging=!0,r.slide(this.p.localX(n*1280,t*512)),!0)}finishDrag(){this.dragging&&(this.dragging=!1,this.page===`ambient`?this.mbux?.saveAmbient():this.save())}key(e){if(this.dirty&&this.active&&!this.profileIntro&&this.paint(this.time),this.refresh(),this.p.hovered=``,this.profileIntro)this.back();else if(this.choosing){if(e===`Backspace`)this.finishChoice();else if(e===`Enter`||e===`NumpadEnter`)this.finishChoice(!0);else if(e.startsWith(`Arrow`)){let t=e===`ArrowDown`||e===`ArrowRight`?1:-1;this.selectOrigin(gf(this.cursor,t),t)}}else if(this.welcoming&&!this.active)this.go(`orig`),this.cursor=gf(this.cursor,e===`ArrowLeft`?-1:+(e===`ArrowRight`));else if(this.showingKeys)[`Backspace`,`ArrowLeft`,`Escape`,`F1`].includes(e)?this.back():(e===`ArrowUp`||e===`ArrowDown`)&&(this.p.motion.fade(),this.keySection=ei(this.keySection+(e===`ArrowUp`?-1:1),em.length));else if(this.configuringWheel)this.wheelMenu.key(e);else if(e===`Backspace`)this.back();else if(this.page===`points`&&this.passRewards?.length&&(e===`ArrowRight`||e===`ArrowLeft`))this.turn(e===`ArrowRight`?1:-1);else{if(this.boxes.length||this.paint(this.time),this.page===`garage`&&(!this.p.focus||this.p.focus===`confirmCar`)){if(e===`ArrowLeft`||e===`ArrowRight`){this.garage.turn(this,e===`ArrowLeft`?-1:1);return}(e===`Enter`||e===`NumpadEnter`)&&(this.p.focus=`confirmCar`)}this.deck&&this.page===`apps`&&(e===`ArrowRight`||e===`ArrowLeft`)?this.deck.turn(this,e===`ArrowRight`?1:-1):(!this.p.focus&&this.page===`apps`&&(this.p.focus=r===`e60`?this.cicCursor:this.boxes[0]?.id??``),this.p.nav(e),!this.boxes.length&&this.active&&!this.configuringWheel&&!this.showingKeys&&(this.paint(this.time),this.p.focus=this.boxes.find(e=>e.id&&!e.id.startsWith(`@`))?.id??``))}}draw(e,t){this.player.external&&(this.page===`sources`&&this.active||this.player.state!==`listing`&&this.player.state!==`list`||this.player.stop(),document.hasFocus()&&!document.hidden&&this.player.tick()),this.startingIntro&&(this.startingIntro=!1,this.profileIntro&&this.welcome.begin(t)),this.profileIntro&&this.welcome.finished(t)&&this.endGreeting(),this.lastPersisted!==this.run.persisted&&(this.lastPersisted=this.run.persisted,this.resultPage&&this.refresh()),this.time=e;let n=Math.floor(e/60),r=this.mediaState();if(r!==this.lastMedia&&(this.lastMedia=r,this.dirty=!0),!this.dirty&&!this.car.cranking&&t>=this.last){if(this.animating||this.transitioning||this.p.highlighting){if(t-this.last<.011&&Math.floor(this.last*60)===Math.floor(t*60))return}else if(this.duel?.onMenu){if(t-this.last<.18)return}else if(!this.configuringWheel){if(r===`playing`){if(t-this.last<.08)return}else if(this.focused){if(this.lastMinute===n)return}else if(t-this.last<(this.car.speed>.3?.1:.35))return}}this.lastMinute=n,this.last=t,this.dirty=!1;let i=this.p,a=i.c;this.deck?.animate(t),i.highlight(t),i.motion.begin(t),this.profileIntro||this.welcoming&&!this.active?(i.begin(),this.welcome.draw(a,t,t=>{(this.period?.greeting??this.mbux?.greeting??Er)(this,e,t,this.car.cranking?this.car.engineTime/h.holdCrankTime:0)},this.period?.crest),(this.profileIntro||!this.welcome.interactive)&&(i.boxes.length=0)):this.active?this.paint(e):(i.begin(),this.duel?.active?this.duel.menu.racing():this.period?this.period.drive(this,e):an(this,e)),i.finish(),i.motion.end(this.active),this.screen.texture.needsUpdate=!0}paint(e){let t=this.p,n=t.c;switch(t.begin(!0),this.page){case`duel`:return this.duel?.menu.draw();case`apps`:if(this.period)return this.period.home(this,e);if(this.deck)return this.deck.draw(this,e);yr(this);break;case`catalog`:this.mbux?.catalog(this);break;case`themes`:this.mbux?.palettes(this);break;case`ambient`:this.mbux?.ambientMenu(this);break;case`car`:this.period?this.period.vehicle(this):ym(this);break;case`prefs`:this.period?this.period.preferences(this):ym(this);break;case`m`:this.period?this.period.programs(this):this.mbux?this.mbux.dynamicSelect(this):ym(this);break;case`programs`:this.mbux?.programButtons(this);break;case`drift`:this.mbux?.drift(this);break;case`individual`:this.mbux?.individual(this);break;case`garage`:case`carList`:case`compare`:case`spec`:case`replaceCar`:return this.garage.draw(this,e);case`orig`:vf(this);break;case`keys`:rm(n,this.settings.holdIgnition,this.keySection,t.boxes,e=>{e!==this.keySection&&t.motion.fade(),this.keySection=e},()=>this.back());break;case`wheel`:gr(n,167,229,290),L(n,a,167,339,28,K,`center`,306),L(n,this.wheel.active?`Руль подключён`:`Руль и педали`,167,382,24,W,`center`),this.wheelMenu.draw(n,t.boxes);break;case`score`:case`card`:case`record`:case`points`:case`result`:case`stats`:vh(this);break;case`audio`:case`sources`:yh(this);break;case`trip`:case`road`:case`rules`:case`save`:case`traffic`:case`apply`:case`weather`:case`warn`:case`restart`:case`exit`:case`leaveForDuel`:case`pause`:case`recover`:dm(this);break;default:ym(this)}n.save(),n.resetTransform(),(this.period?.header??Cn)(this,e,this.title),n.restore()}},Sh=class{used=0;age=0;fade=0;plaza=0;lane=-1;light=0;reset(){this.plaza=this.used=this.age=this.fade=this.light=0,this.lane=-1}step(e,t,n,r,i,a){if(this.light&&(this.age+=e,this.fade>0||this.age>=4||this.age>=.4&&(r>=this.plaza+B.receipt||r<t||!a))&&(this.fade+=e,this.light=1-z(0,.5,this.fade)),!(!a||r<=t))for(let e=0;e<H.tolls.length;e++){let a=H.tolls[e],o=a-B.halfLength;if(r<o)return;if(this.used&1<<e||t>=o)continue;let s=n+(i-n)*(o-t)/(r-t),c=Tn(a),l=Math.round((s-G[0])/H.laneWidth),u=(B.islandWidth+h.width)/2;if(l<0||l>=c||s<ra(l,c)+u||s>ra(l+1,c)-u)return;this.used|=1<<e,this.plaza=a,this.lane=l,this.age=this.fade=0,this.light=1;return}}};function Ch(e,t,n){for(let r of n){let n=r.s-e+h.bumperCentreZ;if(Math.abs(n)-(h.length+r.length)/2>(n>=0?10:5+Math.max(2.5*r.speed,r.speed*.6+r.speed**2/14)))continue;let i=(h.width+r.width+Math.abs(Math.sin(r.yaw))*r.length)/2;if(r.targetLane===t||r.lane===t||Math.abs(r.x-G[t])<i+.55)return!1}return!0}function wh(e,t,n){let r=Math.max(e.s-(I.behind-172),Math.min(e.s,t)),i=G.map((e,t)=>t).sort((t,n)=>Math.abs(G[t]-e.x)-Math.abs(G[n]-e.x));for(let t=Math.max(r,e.s-6);;t=Math.max(r,t-2)){if(!H.tolls.some(e=>Math.abs(t-e)<B.halfLength+12)){let e=Tn(t+65);for(let r of i)if(r<e&&Ch(t,r,n))return{s:t,x:G[r]}}if(t===r)return null}}var Th=e=>Math.abs(e.speed)<.13&&Math.abs(e.lateralSpeed)<.13,Eh=class{warning=``;warningTime=0;contactAt=-1/0;waiting=0;suggested=!1;reset(){this.warning=``,this.warningTime=this.waiting=0,this.contactAt=-1/0,this.suggested=!1}reverse(e,t){e.running&&(this.warning=Th(e)?t?`Отпусти газ`:``:`Остановись`,this.warningTime=this.warning?1.65:0,this.warning||(e.select(e.selector===`R`?`D`:`R`),this.waiting=0))}cycleSelector(e,t){e.selector===`P`?this.reverse(e,t):e.cycleSelector()}update(e,t,n){this.warningTime=Math.max(0,this.warningTime-e),t.distance-this.contactAt>18&&(this.suggested=!1),n&&(this.contactAt=t.distance),this.waiting=Th(t)&&t.distance-this.contactAt<=18?this.waiting+e:0,this.waiting>=8&&(this.suggested=!0)}hint(e,t,n){return this.warningTime>0?this.warning:Th(e)?n&&!this.suggested&&this.waiting>=4.5?t?`Меню · Вернуть на дорогу`:`Esc · Вернуть на дорогу`:t||!e.running?``:e.selector===`R`?`R — вперёд`:this.waiting>=2?`R — задний ход`:``:``}},eg=3,tg=12,ng=class{contacts=new Map;mask=0;begin(e,t){this.contacts.set(e,{group:t&eg?eg:tg,key:t}),this.combine()}slide(e,t){let n=this.contacts.get(e);n&&(n.key=n.group&t,this.combine())}end(e){this.contacts.delete(e)&&this.combine()}clear(){this.contacts.clear(),this.mask=0}has(e){return this.contacts.has(e)}combine(){let e=0;for(let t of this.contacts.values())e|=t.key;this.mask=e&8?e&-5:e}},rg=`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M21 5 10 16l11 11"/></svg>`,ig=`<svg viewBox="0 0 106 68" aria-hidden="true">
  <path class="plate" d="M12 5Q53 0 94 5Q103 6 102 15L99 53Q98 62 90 62Q53 65 16 62Q8 62 7 53L4 15Q3 6 12 5Z"/>
  <path class="tread" d="M20 18L44 17M62 17L86 18M21 33H44M62 33H85M22 48L44 49M62 49L84 48"/>
</svg>`,ag=`<svg viewBox="0 0 76 108" aria-hidden="true">
  <path class="plate" d="M22 9Q22 4 29 4H59Q66 4 66 11L62 96Q62 104 54 104H16Q8 104 9 95Z"/>
  <path class="tread" d="M34 19L25 88M51 19L47 88"/>
</svg>`,og=`Пауза и меню `+(r===`c219`?`COMAND`:n?`MBUX`:`iDrive`),sg=`M8 5v14m8-14v14`,cg=`M10 4H4v16h6 M10 12h11m-5-5 5 5-5 5`,lg=class{root=document.createElement(`div`);fingers=new ng;buttons;pause;painted=0;duel=!1;constructor(e,t,n){let i=this.root;i.hidden=!0,i.id=`phone-controls`,i.dataset.car=r,i.innerHTML=`<div class="turn-buttons">
      <button data-key="1" aria-label="Влево">${rg}</button>
      <button data-key="2" aria-label="Вправо">${rg}</button>
    </div>
    <div class="pedals">
      <button data-key="8" aria-label="Тормоз">${ig}</button>
      <button data-key="4" aria-label="Газ">${ag}</button>
    </div>
    <button class="phone-pause" aria-label="${og}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${sg}"/></svg></button>`,this.buttons=Array.from(i.querySelectorAll(`[data-key]`)),this.pause=i.querySelector(`.phone-pause`),this.pause.onclick=()=>{t(),n()};let a=t=>{this.fingers.mask!==this.painted&&(this.paint(),e(this.painted,t.timeStamp))},o=e=>{this.fingers.end(e.pointerId),a(e)},s=e=>{e.cancelable&&e.preventDefault()};for(let e of this.buttons)e.addEventListener(`touchstart`,s,{passive:!1}),e.addEventListener(`touchend`,s,{passive:!1}),e.onpointerdown=n=>{n.button!==0||i.hidden||(n.preventDefault(),t(),e.setPointerCapture(n.pointerId),this.fingers.begin(n.pointerId,Number(e.dataset.key)),a(n))},e.onpointermove=e=>{if(!this.fingers.has(e.pointerId))return;let t=document.elementFromPoint(e.clientX,e.clientY)?.closest(`#phone-controls [data-key]`);this.fingers.slide(e.pointerId,Number(t?.dataset.key??0)),a(e)},e.onpointerup=e.onpointercancel=e.onlostpointercapture=o;i.oncontextmenu=e=>e.preventDefault(),document.body.append(i)}paint(){this.painted=this.fingers.mask;for(let e of this.buttons)e.setAttribute(`aria-pressed`,String(!!(this.painted&Number(e.dataset.key))))}reset(){this.fingers.clear(),this.painted&&this.paint()}show(e,t,n){this.root.hidden===e&&(this.root.hidden=!e),this.duel!==n&&(this.duel=n,this.pause.setAttribute(`aria-label`,n?`Выйти из дуэли`:og),this.pause.querySelector(`path`).setAttribute(`d`,n?cg:sg));let r=t||n;this.pause.hidden===r&&(this.pause.hidden=!r)}dispose(){this.reset(),this.root.remove()}},ug=class{edges=[];held=0;clear(){this.edges.length=0,this.held=0}record(e,t){let n=this.edges.at(-1);(n?.value??this.held)!==t&&(this.edges.length===64&&(this.held=this.edges.shift().value),this.edges.push({time:Math.max(n?.time??0,e),value:t}))}sample(e,t){if(!this.edges.length)return this.held;let n=e-t,r=0;for(;this.edges.length&&this.edges[0].time<=e;){let e=this.edges.shift(),t=Math.max(n,e.time);r+=(t-n)*this.held,this.held=e.value,n=t}let i=(r+(e-n)*this.held)/t;return Math.abs(i)<1e-9?0:Math.max(-1,Math.min(1,i))}};function dg(e=0){if(!Number.isFinite(e))return 0;let t=Math.min(1,Math.max(0,(Math.abs(e)-.095)/.905));return t?Math.sign(e)*t*(.58+.42*t):0}var fg=new Set(`KeyW.KeyS.KeyA.KeyD.Space.ShiftLeft.ShiftRight.ControlLeft.ControlRight.KeyM.KeyE.KeyL.KeyK.CapsLock.KeyX.Comma.Period.KeyR.KeyH.KeyV.KeyC.KeyF.KeyG.KeyP.Digit1.Digit2.Tab.Escape.F1.F3.ArrowLeft.ArrowRight.ArrowUp.ArrowDown.Enter.NumpadEnter.Backspace.KeyB.KeyN`.split(`.`)),pg=[`KeyE`,`KeyB`,`KeyM`,`KeyV`,`ControlLeft`,`ShiftLeft`,``,``,`Tab`,`Escape`,`KeyC`,`KeyH`,`KeyK`,`KeyL`,`KeyQ`,`KeyR`,``],mg=[`KeyE`,`Backspace`,`Tab`,``,`ArrowLeft`,`ArrowRight`,``,``,`Tab`,`Escape`,`KeyC`,``,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,``],hg=[`Enter`,`Backspace`,`Tab`,``,`ArrowLeft`,`ArrowRight`,``,``,`Tab`,`Escape`,``,``,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`],gg={Comma:`KeyQ`,Period:`KeyR`,KeyR:`Reverse`},_g={ArrowUp:`KeyW`,ArrowDown:`KeyS`,ArrowLeft:`KeyA`,ArrowRight:`KeyD`},vg=e=>e.axes.every(e=>Math.abs(e)<.13)&&e.buttons.every(e=>!e.pressed&&e.value<=.05),yg=(e=0)=>Math.sign(e)*R((Math.abs(e)-.13)/.87),bg=class{canvas;driver;interaction;settings;send;wake;screen;wheel;pause;exterior;input={throttle:0,brake:0,steer:0,handbrake:!1,steeringScale:1};down=new Set;caps=new Tp;steering=new ug;overlap=new ug;opposingKeys=!1;sourceMask=0;gas=new ug;brake=new ug;hand=new ug;pad;touch=0;stick=0;previous=[];capture=-1;location={x:0,y:0};moved=!1;press;sliding=!1;active;suspended=!1;padUsed=!1;waitForNeutral=!1;starter;get ignitionHeld(){return this.starter===`wheel`?this.wheel.engineHeld:this.starter===`pad`?!!this.active?.buttons[0]?.pressed:this.starter===`keyboard`&&this.down.has(`KeyE`)}losePad(){let e=this.padUsed;this.waitForNeutral=!0,this.padUsed=!1,this.active=void 0,this.stick=0,this.previous.length=0,this.driver.resetPad(),e&&(this.wheel.bridge?.disable(),this.clear(),this.pause(`Геймпад отключён`))}wheelCommand=e=>{e===`CapsLock`&&this.screen.active?this.wheel.flashHeld=!1:(e===`KeyE`&&(this.starter=`wheel`),this.wake(),this.send(e))};abort=new AbortController;constructor(e,t,n,r,i,a,o,s,c,l){this.canvas=e,this.driver=t,this.interaction=n,this.settings=r,this.send=i,this.wake=a,this.screen=o,this.wheel=s,this.pause=c,this.exterior=l;let u=this.abort.signal;q&&(this.pad=new lg((e,t)=>{if(this.screen.focused)return;this.touch=e;let n=t>1e12?t-performance.timeOrigin:t;this.steering.record(n,this.keyboardSteer),this.overlap.record(n,Number(this.bothDown)),this.gas.record(n,Number(this.throttleDown)),this.brake.record(n,Number(this.brakeDown))},a,()=>this.send(`Escape`)));let d=e=>{let t=e.timeStamp>1e12?e.timeStamp-performance.timeOrigin:e.timeStamp;switch(_g[e.code]??e.code){case`KeyA`:case`KeyD`:this.steering.record(t,this.keyboardSteer),this.overlap.record(t,Number(this.bothDown));break;case`KeyW`:this.gas.record(t,Number(this.throttleDown));break;case`KeyS`:this.brake.record(t,Number(this.brakeDown));break;case`Space`:this.hand.record(t,Number(this.down.has(`Space`)))}},f=e=>!wp||e.code!==`CapsLock`&&e.key!==`CapsLock`?!1:(this.screen.focused||this.suspended||e.repeat||e.altKey||e.metaKey||e.isComposing||e.target instanceof HTMLInputElement||!this.caps.press(e)||(e.preventDefault(),this.wake(),this.send(`CapsLock`)),!0);addEventListener(`keydown`,e=>{f(e)||(e.code===`F8`&&this.wheel.bridge?(e.preventDefault(),this.send(`F8`)):e.altKey||e.metaKey||e.isComposing||e.target instanceof HTMLInputElement||((e.code===`PageUp`||e.code===`PageDown`)&&this.screen.active&&this.screen.canTurn?(e.preventDefault(),e.repeat||this.screen.turn(e.code===`PageDown`?1:-1)):fg.has(e.code)&&(e.preventDefault(),e.repeat||this.down.has(e.code)||this.screen.active&&(e.code===`CapsLock`||e.code===`KeyX`)||this.screen.showingKeys&&e.code===`Space`||(this.wake(),_g[e.code]&&this.screen.focused?this.send(e.code):this.screen.active&&[`KeyW`,`KeyS`,`KeyA`,`KeyD`].includes(e.code)||(this.down.add(e.code),d(e),this.send(_g[e.code]??gg[e.code]??e.code),e.code===`KeyE`&&(this.starter=`keyboard`,this.down.add(e.code)))))))},{signal:u}),addEventListener(`keyup`,e=>{!f(e)&&this.down.delete(e.code)&&(d(e),e.code===`KeyE`&&this.starter===`keyboard`&&this.send(`releaseIgnition`))},{signal:u}),addEventListener(`gamepaddisconnected`,e=>{this.active?.index===e.gamepad.index&&this.active.id===e.gamepad.id&&this.losePad()},{signal:u}),addEventListener(`blur`,()=>{this.suspended=!0,this.wheel.bridge?.disable(),this.clear()},{signal:u}),addEventListener(`focus`,()=>{this.suspended=!1},{signal:u}),e.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:u}),e.addEventListener(`pointerdown`,t=>{if(!(this.capture!==-1||t.button>2)){if(this.wake(),this.location.x=t.clientX,this.location.y=t.clientY,this.moved=!1,this.capture=t.pointerId,!t.button&&this.screen.active&&!this.exterior()){let e=this.interaction.pick(t.clientX,t.clientY);e?.control===`mediaScreen`&&(this.press=e)}e.setPointerCapture(t.pointerId)}},{signal:u}),e.addEventListener(`pointermove`,t=>{if(this.capture===t.pointerId){let n=t.clientX-this.location.x,r=t.clientY-this.location.y;if(!this.moved&&n*n+r*r<(t.pointerType===`touch`?100:14))return;if(this.moved=!0,this.press){if(this.screen.active&&(this.sliding||Math.abs(n)>Math.abs(r)*1.3)){let n=this.interaction.pick(t.clientX,t.clientY);n?.control===`mediaScreen`&&(this.sliding=this.screen.drag(this.press.u,this.press.v,n.u),this.sliding&&(e.style.cursor=`ew-resize`))}}else this.screen.focused||(this.driver.drag(n,r,this.settings.sensitivity,!!(t.buttons&2)&&this.parkedMouse(t)),e.style.cursor=`grabbing`,this.location.x=t.clientX,this.location.y=t.clientY)}else!t.buttons&&t.pointerType!==`touch`&&this.hover(t)},{signal:u}),e.addEventListener(`pointerup`,e=>{if(e.pointerId!==this.capture)return;if(!this.moved&&!e.button&&!this.exterior()){let t=this.interaction.pick(e.clientX,e.clientY);t&&this.send(t.control,t)}else if(this.press&&this.screen.active&&!this.sliding&&this.screen.canTurn){let t=e.clientX-this.location.x,n=e.clientY-this.location.y;Math.abs(n)>Math.max(25,Math.abs(t)*1.25)?this.screen.turn(n<0?1:-1):Math.abs(t)>Math.max(34,Math.abs(n)*1.25)&&this.screen.turn(t<0?1:-1)}let t=e.button===2&&this.moved&&this.parkedMouse(e);e.button===2&&!this.moved&&this.driver.releaseParkedView(),this.cancelLook(t),e.pointerType!==`touch`&&this.hover(e)},{signal:u});let p=e=>{e.pointerId===this.capture&&this.cancelLook()};e.addEventListener(`pointerleave`,()=>this.screen.clearHover(),{signal:u}),e.addEventListener(`pointercancel`,p,{signal:u}),e.addEventListener(`lostpointercapture`,p,{signal:u}),q&&e.addEventListener(`touchend`,a,{signal:u,passive:!0});let m=-1/0;e.addEventListener(`wheel`,e=>{if(!this.screen.active||e.ctrlKey)return;let t=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(!(Math.abs(t)<.1)){if(e.preventDefault(),this.screen.canTurn){let n=e.timeStamp-m>155;m=e.timeStamp,n&&this.screen.turn(t>0?1:-1)}else this.send(t>0?`ArrowDown`:`ArrowUp`)}},{signal:u,passive:!1})}parkedMouse(e){let{car:t}=this.screen;return e.pointerType===`mouse`&&!this.exterior()&&!this.screen.focused&&t.selector===`P`&&Math.abs(t.speed)<.12}cancelLook(e=!1){let t=this.capture;t!==-1&&(this.capture=-1,this.press=void 0,this.sliding&&(this.sliding=!1,this.screen.finishDrag()),this.driver.releaseLook(e),this.canvas.hasPointerCapture(t)&&this.canvas.releasePointerCapture(t),this.canvas.style.cursor=this.screen.focused?`default`:`grab`)}hover(e){let t=!this.exterior()&&this.interaction.pick(e.clientX,e.clientY);t&&t.control===`mediaScreen`||this.screen.clearHover();let n=t&&(t.control===`mediaScreen`?this.screen.hover(t.u,t.v,e.type===`pointermove`):this.screen.comandEnabled(t.control)||!this.screen.focused&&!t.control.startsWith(`comand`));e.currentTarget.style.cursor=n?`pointer`:this.screen.focused?`default`:`grab`}showTouch(e,t,n){this.pad&&(!e&&this.touch&&this.clear(),this.pad.show(e,t,n))}clear(){this.active&&(this.waitForNeutral=!0),this.starter=void 0,this.padUsed=!1,this.touch=0,this.pad?.reset(),this.cancelLook(),this.driver.releaseParkedView(),this.down.clear(),this.caps.clear(),this.sourceMask=0,this.steering.clear(),this.overlap.clear(),this.opposingKeys=!1,this.gas.clear(),this.brake.clear(),this.hand.clear(),this.wheel.clear(),this.stick=0,this.active=void 0,this.driver.resetPad(),Object.assign(this.input,{brake:0,throttle:0,steer:0,handbrake:!1})}get leftDown(){return!!(this.touch&1)||this.down.has(`KeyA`)||this.down.has(`ArrowLeft`)}get rightDown(){return!!(this.touch&2)||this.down.has(`KeyD`)||this.down.has(`ArrowRight`)}get throttleDown(){return!!(this.touch&4)||this.down.has(`KeyW`)||this.down.has(`ArrowUp`)}get brakeDown(){return!!(this.touch&8)||this.down.has(`KeyS`)||this.down.has(`ArrowDown`)}get gasHeld(){return this.throttleDown||this.wheel.throttle>.04||(this.active?.buttons[7]?.value??0)>.04}get flashButton(){return this.down.has(`KeyX`)||this.down.has(`CapsLock`)||this.wheel.flashHeld}get flashHeld(){return this.flashButton||this.caps.active}flashFrame(e){let t=wp?this.caps.frame(e):e;return this.flashButton||t}get bothDown(){return this.leftDown&&this.rightDown}get keyboardSteer(){return Number(this.rightDown)-Number(this.leftDown)}combine(e,t,n,r){let{input:i,active:a,wheel:o}=this;this.screen.active?(this.sourceMask=0,i.steer=i.throttle=i.brake=0,i.handbrake=!1):(this.sourceMask=Number(!!(e||t||n||r))|(this.stick||a?.buttons[7]?.value||a?.buttons[6]?.value||a?.buttons[1]?.pressed?2:0)|(o.steer||o.throttle||o.brake||o.handbrake?4:0),this.active&&!this.screen.focused&&(this.stick||a?.buttons[7]?.value||a?.buttons[6]?.value||a?.buttons[1]?.pressed)&&(this.padUsed=!0),i.steer=R(e+this.stick+o.steer,-1,1),i.throttle=Math.max(t,o.throttle,a?.buttons[7]?.value||0),i.brake=Math.max(n,o.brake,a?.buttons[6]?.value||0),i.handbrake=r||!this.screen.focused&&(o.handbrake||!!a?.buttons[1]?.pressed))}sampleAt(e,t){this.opposingKeys=this.overlap.sample(e,t)>0,this.combine(this.steering.sample(e,t),this.gas.sample(e,t),this.brake.sample(e,t),this.hand.sample(e,t)>=.5)}poll(){if(this.suspended)return;let e;try{e=navigator.getGamepads?.()}catch{}let t=this.screen.configuringWheel,n=this.screen.capturingWheel,r=this.padUsed||this.starter===`pad`&&this.ignitionHeld?this.active:void 0,i=this.wheel.poll(e,t,this.wheelCommand,r);if(this.wheel.lost&&this.pause(`Руль отключён`),t&&this.screen.scanWheelButtons(),t||!this.active||i&&i.index===this.active.index&&i.id===this.active.id||this.losePad(),i&&this.waitForNeutral&&(vg(i)?this.waitForNeutral=!1:i=void 0),i){this.active&&this.active.id===i.id&&this.active.index===i.index||this.driver.resetPad(),this.active=t?void 0:i;let e=this.screen.active?hg:this.screen.welcoming?mg:pg;for(let t=0;t<i.buttons.length;t++){let r=i.buttons[t].pressed;!n&&r&&!this.previous[t]&&(this.wake(),e[t]===`KeyE`&&(this.starter=`pad`),e[t]&&this.send(e[t])),this.previous[t]=r}this.stick=t?0:dg(i.axes[0]),this.screen.active&&!vg(i)&&!t&&(this.stick||i.buttons[6]?.value||i.buttons[7]?.value)&&(this.waitForNeutral=!0,this.active=void 0,this.stick=0,this.previous.length=0),t||this.screen.focused?this.driver.resetPad():this.driver.pad(yg(i.axes[2]),yg(i.axes[3]))}else this.stick=0,this.active=void 0,this.driver.resetPad(),this.previous.length=0;this.input.steeringScale=this.settings.steeringScale,this.input.centering=this.settings.centering,this.opposingKeys=this.bothDown,this.combine(this.keyboardSteer,Number(this.throttleDown),Number(this.brakeDown),this.down.has(`Space`))}rumble(e){let t=this.active?.vibrationActuator;t?.playEffect&&t.playEffect(`dual-rumble`,{duration:265,weakMagnitude:.45*e,strongMagnitude:e}).catch(()=>{})}dispose(){this.pad?.dispose(),this.abort.abort()}},xg=class{lastSteer=0;difference=0;filtered=0;phase=0;fresh=!0;reset(){this.fresh=!0,this.filtered=this.phase=0}sample(e,t,n){let r=Math.abs(e.speed);if(!e.running||r<.6||n<=0||n>.1||!Number.isFinite(t))return this.reset(),0;let[i,a]=e.wheels,o=i.staticLoad+a.staticLoad,s=(i.fy/i.margin+a.fy/a.margin)/o,c=Math.max(Math.abs(i.slipAngle),Math.abs(a.slipAngle)),l=1-.78*bi(.06,.24,c),u=this.fresh?0:(t-this.lastSteer)/n,d=(i.load-a.load)/o,f=this.fresh?0:un((d-this.difference)/n*.012,-.11,.11);this.lastSteer=t,this.difference=d,this.fresh=!1,this.phase=(this.phase+n*11)%1;let p=e.abs?Math.sin(this.phase*Math.PI*2)*.07:0,m=un(s,-1,1)*l*(.52+.34*bi(3,34,r)),h=.23*Math.tanh(t*6)*(1-Math.abs(t))*l,g=.34*t+h+.13*Math.tanh(u*.32),_=bi(.6,5,r)*un(-m-g+f+p,-1,1);return Number.isFinite(_)?(this.filtered=fn(this.filtered,_,n,.032),this.filtered):(this.reset(),0)}},Sg={missing:`Проверьте питание и подключение USB`,multiple:`Подключите один руль с силовой отдачей`,driver:`Проверьте драйвер DirectInput`,busy:`Руль занят или потеряно соединение`,unsupported:`Драйвер не поддерживает постоянное усилие`,fault:`Ошибка отдачи. Проверьте драйвер и перезапустите игру`,ready:`Готов к работе`,on:`Включена`},Cg=(e,t,n,r)=>Array.isArray(e)&&e.length===t&&e.every(e=>Number.isInteger(e)&&e>=n&&e<=r),wg=[``,`Доступ к рулю`,`Создание эффекта`,`Обновление силы`,`Пуск эффекта`,`Эффект остановлен драйвером`],Tg=[`нет данных`,`уже выкл.`,`выкл. игрой`,`осталось вкл.`,`восстановлено`,`сбой возврата`],Eg=[`ещё нет данных`,`воспроизводится`,`остановлен драйвером`,`нет данных драйвера`,`остановлен игрой`],e_=e=>e===0?`OK`:`0x`+(e>>>0).toString(16).padStart(8,`0`).toUpperCase(),t_=e=>(e>0?`+`:``)+(e/100).toFixed(2).replace(`.`,`,`)+` %`,n_=class e{port;static connect(){let t=is();if(t)return new e(t)}model=new xg;ticket=0;sent=-1/0;last=0;pending=!1;axes=Array(8).fill(0);buttons=Array.from({length:132},()=>({pressed:!1,touched:!1,value:0}));state=`missing`;activeAxis=-1;requested=!1;pad;diagnostics;get waiting(){return this.requested&&!this.enabled}get status(){let e=this.diagnostics;return this.state===`fault`&&e?.[5]?e[5]===5?wg[5]:wg[e[5]]+`   `+e_(e[5]===3?e[8]:e[7]):this.waiting?`Ожидаю ответ драйвера`:Sg[this.state]}get readings(){let e=this.diagnostics;if(!e)return[];let[t,n,r,i,a,o,s,c,l]=e;return[[`Запрошено   /   отправлено`,t_(t)+`     /     `+t_(n)],[`Пики команд`,t_(r)+`     /     `+t_(i)],[`ConstantForce`,o?this.status:Eg[s]],[`Запуск   /   обновление`,[o&&o<4&&!r&&!i?`—`:t?e_(c):`—`,t?e_(l):`—`].join(`     /     `)],[`Автоцентрирование`,Tg[a]]]}get enabled(){return this.requested&&this.state===`on`}get possible(){return this.state===`ready`||this.state===`on`}matches(e){return this.possible&&e.steering.axis===this.activeAxis}constructor(e){this.port=e,e.addEventListener(`message`,e=>this.receive(e.data))}post(e){try{this.port.postMessage(e)}catch{this.disconnect()}}disconnect(){this.state=`busy`,this.diagnostics=void 0,this.pad=void 0,this.requested=this.pending=!1,this.model.reset()}receive(e){if(!Array.isArray(e)||e.length!==7&&e.length!==8)return;let[t,n,r,i,a,o,s,c]=e;if(e.length===8&&(!Cg(c,9,-0x80000000,0x7fffffff)||!Cg(c.slice(0,4),4,-3e3,3e3)||!Tg[c[4]]||!Object.hasOwn(wg,c[5])||!Eg[c[6]])||!Number.isInteger(t)||t<1||t>0x7fffffff||typeof n!=`string`||!Object.hasOwn(Sg,n)||typeof r!=`string`||r.length>80||!Number.isInteger(i)||i<-1||i>7||!Cg(a,8,-32767,32767)||!Cg(o,4,0,0xffffffff)||!Number.isInteger(s)||s<-1||s>7)return;this.diagnostics=c,this.ticket=t;let l=this.pending===`preArm`&&this.requested;if(this.pending=!1,n!==`on`&&!(l&&n===`ready`)&&(this.requested=!1),this.state=n===`on`&&(l||!this.requested)?`ready`:n,this.activeAxis=i,!r){this.pad=void 0,this.model.reset();return}let u=r+` · DirectInput`;this.pad&&this.pad.id===u||(this.requested=!1,this.model.reset(),this.pad={id:u,index:-1,mapping:``,connected:!0,axes:this.axes,buttons:this.buttons});for(let e=0;e<8;e++)this.axes[e]=a[e]/32767;for(let e=0;e<132;e++){let t=Math.abs(s-2*(e-128)),n=e<128?!!(o[e>>5]&1<<(e&31)):s>=0&&(t<=1||t===7),r=this.buttons[e];r.touched=r.pressed=n,r.value=+n}}unavailable(e){if(!this.possible||!this.pad)return this.status;if(!e.enabled)return`Включите управление рулём`;if(!vd(e)||!this.matches(e)||sd(this.pad)!==e.device)return`Ось руля не совпала с осью мотора`;if(Math.abs(bd(this.pad.axes[this.activeAxis],e))>.08)return`Верните руль в центр`;let t=[{key:e.device,pad:this.pad}];for(let n of[e.throttle,e.brake])if(n){if(n.device!==e.device||!(n.kind===`axis`?Number.isFinite(this.pad.axes[n.index]):this.pad.buttons[n.index]))return`Подключите педали`;if(Sd(n,t))return`Отпустите обе педали`}return``}enable(e){this.requested||this.unavailable(e)||(this.pending&&=`preArm`,this.state=`ready`,this.requested=!0,this.post(`arm`))}rescan(){this.disable(),this.post(`rescan`)}disable(){this.requested=!1,this.model.reset(),this.post(`off`)}stop(){this.model.reset(),this.requested&&this.post(`stop`)}poll(e,t,n,r,i){if(this.pending){if(e-this.sent<150)return;this.disconnect(),this.post(`off`)}if(!this.pad&&e-this.sent<350)return;let a=(e-this.last)*.001;this.last=e;let o=0;if(this.enabled&&i&&n?.enabled&&this.matches(n)){let e=Math.sign(n.steering.right-n.steering.centre)*(n.ffbInvert?-1:1);o=Math.round(this.model.sample(t,r,a)*e*(n.ffbStrength??10)*100)}else this.model.reset();this.pending=`sample`,this.sent=e,this.post(`poll ${this.ticket} ${o}`)}},r_=`nightshift.wheel.1`,i_=/wheel|silverstone|ardor gaming (?:racing|руль)|pedals?|driving force|g(?:25|27|29|920|923)\b|thrustmaster (?:t\d|tmx|t-gt|ts-)|fanatec|moza|simagic|simucube|руль|педали/i,a_=12,o_=[],s_=class{devices=[];bridge=n_.connect();profiles=[];asGamepad=[];current;previous={};armed=!1;supported=!0;persisted=!0;lost=!1;steer=0;throttle=0;brake=0;handbrake=!1;flashHeld=!1;engineHeld=!1;constructor(){try{let e=JSON.parse(localStorage.getItem(r_)??`{}`);Array.isArray(e?.profiles)&&(this.profiles=e.profiles.slice(0,a_).filter(vd)),Array.isArray(e?.pads)&&(this.asGamepad=e.pads.slice(0,a_).filter(e=>typeof e==`string`))}catch{}}save(){try{localStorage.setItem(r_,JSON.stringify({profiles:this.profiles,pads:this.asGamepad})),this.persisted=!0}catch{this.persisted=!1}this.clear()}profile(e){return this.profiles.find(t=>t.device===e)}find(e){return this.devices.find(t=>t.key===e)}get active(){return this.current}get forceProfile(){return this.armed&&this.bridge?.pad&&this.current&&this.find(this.current.device)?.pad===this.bridge.pad?this.current:void 0}get suggested(){return this.devices.find(e=>this.profile(e.key)?.enabled)??this.devices.find(e=>!this.isPad(e))??this.devices[0]}nativePad(e){return e.pad.mapping!==``&&!i_.test(e.pad.id)}canChoosePad(e){return e.pad!==this.bridge?.pad&&(!this.nativePad(e)||!!this.profile(e.key))}isPad(e){return e.pad===this.bridge?.pad?!1:this.asGamepad.includes(e.key)?!0:!this.profiles.some(t=>t.device===e.key||t.throttle?.device===e.key||t.brake?.device===e.key)&&this.nativePad(e)}useAsPad(e,t){if(this.asGamepad=this.asGamepad.filter(t=>t!==e),t){this.asGamepad.unshift(e),this.asGamepad.length=Math.min(this.asGamepad.length,a_);for(let t of this.profiles)(t.device===e||t.brake?.device===e||t.throttle?.device===e)&&(t.enabled=!1)}this.save()}configure(e){return vd(e)?(e.enabled||this.bridge?.disable(),this.profiles=[e,...this.profiles.filter(t=>t.device!==e.device)].slice(0,a_),this.asGamepad=this.asGamepad.filter(t=>e.device!==t&&e.throttle?.device!==t&&e.brake?.device!==t),this.save(),!0):!1}clear(){this.bridge?.stop(),this.steer=this.throttle=this.brake=0,this.handbrake=this.engineHeld=this.flashHeld=this.armed=this.lost=!1,this.current=void 0,this.previous={}}scan(e){let t=0;for(let n of e){if(!n?.connected)continue;let e=this.devices[t],r=e?.pad;r&&r.index===n.index&&r.id===n.id&&r.mapping===n.mapping&&r.axes.length===n.axes.length&&r.buttons.length===n.buttons.length?e.pad=n:this.devices[t]={key:sd(n),pad:n},t++}this.devices.length=t}complete(e){let t=this.find(e.device)?.pad;if(!t||!Number.isFinite(t.axes[e.steering.axis]))return!1;for(let t of[e.throttle,e.brake]){if(!t)continue;let e=this.find(t.device)?.pad;if(!e||!(t.kind===`axis`?Number.isFinite(e.axes[t.index]):e.buttons[t.index]))return!1}return!0}poll(e,t,n,r){this.supported=e!==void 0||!!this.bridge;let i=this.bridge?.pad;this.scan(i?[i]:e??o_);let a=this.devices.length?this.profiles.find(e=>e.enabled&&this.complete(e)):void 0,o=this.current!==a;if(this.lost=o&&!!this.current&&!t,(o||t)&&(this.armed=this.engineHeld=this.flashHeld=!1,this.current=t?void 0:a),this.steer=this.throttle=this.brake=0,this.handbrake=!1,a&&!t){let e=this.find(a.device).pad,t=Sd(a.throttle,this.devices),r=Sd(a.brake,this.devices);!this.armed&&t===0&&r===0&&(this.armed=!0),this.armed&&(this.steer=bd(e.axes[a.steering.axis],a),this.throttle=t,this.brake=r);for(let t of ld){let r=a.buttons[t];if(r===void 0)continue;let i=!!e.buttons[r]?.pressed;t===`Space`&&(this.handbrake=i&&this.armed);let s=i&&!this.previous[t]&&!o&&this.armed;t===`KeyE`&&(this.engineHeld=i&&(s||this.engineHeld)),t===`CapsLock`&&(this.flashHeld=i&&(s||this.flashHeld)),s&&n(t),this.previous[t]=i}}if(r){let e=this.devices.find(e=>e.pad.index===r.index&&e.pad.id===r.id);if(e&&this.isPad(e))return e.pad}for(let e of this.devices)if(this.isPad(e))return e.pad}},c_=class{world=new me(50,1,.158,8900);local=new me;chassis=new A;ground=new A;rotation=new y(0,0,0,`YXZ`);inverse=new A;boom=new T;trail=new fo;gaze=new fo;load=new fo;pace=new fo;slope=new fo;pressure=new fo;speedEffect=0;initial=!0;distance=0;offset=0;reset(){this.initial=!0}advance(e,t,n=0){let r=Math.abs(t.speed),i=z(2,15,t.speed),a=Math.atan2(t.lateralSpeed,Math.max(9,r))*i,o=t.yaw+R(a,-.25,.25)*z(.09,.21,Math.abs(a)),s=Math.tanh(t.ax*.185)*z(.1,3.8,r),c=Math.atan(vn(t.s,1)),l=R(Math.atan(vn(t.s+r*.38,1))-c,-.04,.04);this.follow(this.trail,o,7.8,e),this.follow(this.gaze,o,10.8,e),this.follow(this.load,s,10.5,e),this.follow(this.pressure,n,18,e),this.follow(this.pace,z(2,69,r)**.82,7.8,e),this.follow(this.slope,c+.46*l,12.5,e),this.initial=!1}follow(e,t,n,r){this.initial?e.reset(t):e.step(t,n,r)}update(e,t,n=0,r=1,i=0){this.initial&&this.advance(0,e);let a=V(e.s,e.x),o=Math.atan(a.grade);this.ground.makeRotationFromEuler(this.rotation.set(o,-a.yaw-e.yaw,0)).setPosition(a.x,a.y,a.z);let s=this.rotation.set(o+e.pitch,-a.yaw-e.yaw,-e.roll);this.chassis.makeRotationFromEuler(s).setPosition(a.x,a.y+e.heave,a.z);let c=this.speedEffect=this.pace.sample(i)*r,l=this.pressure.sample(i)*r,u=this.load.sample(i)*r,d=Math.min(1,r),f=this.trail.sample(i),p=e.yaw+(f-e.yaw)*d,m=.035*Math.tanh((this.gaze.sample(i)-f)/.035),h=this.slope.sample(i),g=R(1.38/t-1,0,1.3),_=5.78+1.85*g+1.04*c+(u>0?.54:.3)*u,v=1.79+.155*c-.041*u+.009*l,y=1;for(let t of H.tolls){let n=Math.abs(e.s-t-_*.5)-B.halfLength-_*.5;y=Math.min(y,z(0,32,n))}let b=R(p+n*.53,-.94,.94)*y;this.offset=R(e.x-Math.sin(b)*_,H.left+.55,ua(e.s-_)-.55)-e.x,this.distance=Math.sqrt(Math.max(1,_*_-this.offset*this.offset));let x=a.yaw-Math.atan2(this.offset,this.distance),S=this.world;this.boom.set(0,v+e.heave*.095*r,_).applyEuler(s.set(h,-x,0)),S.position.set(a.x,a.y,a.z).add(this.boom);let C=this.boom.set(0,.51,2.38).applyMatrix4(this.chassis).sub(S.position),w=Math.sin(x),ee=Math.cos(x),te=Math.atan2(ee*C.x+w*C.z,w*C.x-ee*C.z),ne=d*y*(1-z(.1,.28,Math.abs(te))),re=((1-ne)*te+ne*m)*(1-z(.001,.25,Math.abs(n)));S.rotation.set(h-.104+.041*c+.015*u,-x-re,0,`YXZ`),S.aspect=t,S.fov=50+10.5*c+2.45*u+g*3,S.updateProjectionMatrix(),S.updateMatrixWorld(),this.local.matrix.multiplyMatrices(this.inverse.copy(this.chassis).invert(),S.matrixWorld),this.local.matrix.decompose(this.local.position,this.local.quaternion,this.local.scale),this.local.updateMatrixWorld()}};function l_(e,t,n,r,i){if(t>=-1.6||t+i*.5<-e.distance-.5)return 1;let a=-t-i*.5,o=n-e.offset*R(-t/e.distance),s=z(r*.5+.09,r*.5+.88,Math.abs(o));return Math.max(s,z(e.distance-.22,e.distance+.5,a))}var u_=class{canvas=document.createElement(`canvas`);c=this.canvas.getContext(`2d`);last=``;route=document.createElement(`canvas`);station=-1/0;start=-1;previous;constructor(){let e=this.canvas;e.width=560,e.height=308,e.id=`drive-hud`,e.style.cssText=`position:fixed;right:1vw;bottom:1.6vh;pointer-events:none;width:clamp(174px,21vw,290px);height:auto`,this.c.scale(2,2);let t=this.route;t.id=`route-hud`,t.width=680,t.height=162,t.style.cssText=`position:fixed;left:var(--edge-l,2vw);top:max(1vh,env(safe-area-inset-top));width:clamp(222px,29vw,320px);height:auto;pointer-events:none`,t.getContext(`2d`).scale(2,2)}hide(){this.canvas.isConnected&&this.canvas.remove(),this.route.remove()}show(){this.canvas.isConnected||document.body.append(this.canvas);let e=this.c;e.clearRect(0,0,280,154);let t=e.createRadialGradient(143,86,8,143,86,138);return t.addColorStop(0,`rgba(3,6,10,.64)`),t.addColorStop(1,`rgba(3,6,10,0)`),e.fillStyle=t,e.fillRect(0,0,280,154),e.shadowBlur=6,e.shadowColor=`rgba(0,0,0,.8)`,e.shadowOffsetY=2,e.fillStyle=`#fff`,e}message(e){if(this.last===e&&this.canvas.isConnected)return;this.last=e;let t=this.show();t.font=`500 16px system-ui`,t.textAlign=`center`,t.fillText(e,140,96)}navigation(e,t){let n=t.origin,r=t.finishing?1/0:Math.round(e),i=this.route;if(i.isConnected&&this.station===r&&this.start===n&&this.previous===t.arrival?.previous)return;this.previous=t.arrival?.previous,i.isConnected||document.body.append(i),this.station=r,this.start=n;let a=Si(e,n),o=i.getContext(`2d`);o.clearRect(0,0,340,81),o.save(),o.shadowBlur=6,o.shadowColor=`#000`,o.shadowOffsetY=1,o.fillStyle=`#fff`,o.font=`550 17px system-ui`,t.finishing&&t.arrival?(o.fillStyle=`#070c14ce`,o.fillRect(0,0,308,68),o.shadowBlur=0,pr(o,24,21,.9),o.fillStyle=`#fff`,o.font=`600 18px system-ui`,o.fillText(`Белоостров`,49,27,118),o.textAlign=`right`,o.font=`650 24px system-ui`,o.fillText(wi(t.arrival.tenths),294,29,121),o.textAlign=`left`,o.fillStyle=`#bbdfff`,o.font=`550 17px system-ui`,o.fillText(oa(t.arrival),12,53,282)):(o.fillText(a.segment,10,26,319),o.font=`500 16px system-ui`,o.fillText(`До финиша   `+a.remaining,10,51)),o.fillStyle=`#d5d9de6b`,o.fillRect(10,65,283,3),o.fillStyle=`#fff`,o.fillRect(10,65,283*(t.finishing?1:a.fraction),3),o.beginPath(),o.arc(10+283*(t.finishing?1:a.fraction),66.5,4,0,Math.PI*2),o.fill(),o.restore()}draw(e,t,i,a,o=``,s=!0){s?this.navigation(e.s,t):this.route.isConnected&&this.route.remove();let c=Ci(e),l=aa(e),u=Math.min(1,Math.round(e.rpm/e.redline*180)/180),d=t.finishing?t.engineWarning?`CHECK ENGINE`:`Финиш`:e.running?r===`c219`&&e.manual?`M · Manual`:us(r,e.mode):q?`Двигатель выкл.`:`E   Завести`,f=!o&&c?t.passCue:void 0,p=t.score+(t.combo>1&&!f?`   ×`+t.combo.toFixed(2).replace(/0$/,``):` очк.`),m=t.engineWarning?``:c?t.practice?`Тренировка`:t.score?p:``:q?``:`F   В салон`,h=mo(e),g=[c,l,u,d,m,o,i,a,e.limiter,h,f?.text,f?.remaining].join(`/`);if(g===this.last&&this.canvas.isConnected)return;this.last=g;let _=this.show();n?go(_,c,144-21*((c>=100?3:c>=10?2:1)-1),65,39.6,e.limiter?`#ff6462`:po):(_.textAlign=`right`,_.font=`italic 600 65px system-ui`,_.fillText(String(c),162,87)),_.textAlign=`left`,_.font=`italic 650 27px system-ui`,_.fillStyle=e.limiter?`#ff3b32`:`#fff`,_.fillText(l,182,65),_.font=`500 14px system-ui`,_.fillStyle=`#e3eaf3`,_.fillText(`км/ч`,182,86),_.font=`500 15px system-ui`,t.engineWarning&&(_.fillStyle=`#ffb333`),o?(_.textAlign=`center`,_.fillStyle=`#f8fbff`,_.font=`600 15px system-ui`,_.fillText(o,134,124,224)):_.fillText(d,44,124,m?88:182),m&&!o&&(_.textAlign=`right`,_.fillStyle=`#d5dce5`,_.font=`500 13px system-ui`,_.fillText(m,225,124,94)),_.shadowBlur=0,_.shadowOffsetY=0,_.fillStyle=`#b8c5da55`,_.fillRect(44,98,180,3),_.fillStyle=e.limiter?`#ff3a26`:n?po:`#f3f5ff`,_.fillRect(44,98,180*u,3),_.fillStyle=`#ec3435`,_.fillRect(213,98,11,3),f&&rr(_,f,134,141,150,13,n?po:`#ceebff`),h&&(_.textAlign=`center`,_.font=`600 11px system-ui`,_.fillStyle=`#ffc15a`,_.fillText(h,136,32,115)),_.fillStyle=`#75ff94`;for(let e of[-1,1]){if(!(e<0?i:a))continue;let t=136+e*77;_.beginPath(),_.moveTo(t,29),_.lineTo(t-e*9,23),_.lineTo(t-e*9,35),_.closePath(),_.fill()}}};function d_(){this.array=null}function f_(e){e.computeBoundingSphere();for(let t of[...Object.values(e.attributes),e.index])t&&`onUpload`in t&&t.usage===35044&&t.onUpload(d_)}var p_=`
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
`,m_=`
  uniform vec4 uRear[12],uFront[12],uLens[12];
  uniform int uCount;
  uniform vec2 uPlayerLamp; // index (-1 in cockpit), reverse light half-spacing or 0
  bool indicatorOn(float turn,float side){
    return turn>1.5||turn*side>0.;
  }
`,h_=m_+`
  uniform vec4 uDriver;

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
      if(head&&i==int(uPlayerLamp.x)&&uDriver.w<.5)continue;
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
          float turn=indicatorOn(lens.z,side)?1.:0.;
          tint=vec3(1.,.008,.003)*rear.w+vec3(.96,.184,.004)*turn;
          if(i==int(uPlayerLamp.x)&&uPlayerLamp.y>0.)tint+=vec3(.51,.62,.78);
          diffuse=.115+.055*abs(dir.z);
          spec*=.76;
        }
        sum+=tint*edge*reach*((.024+base)*incident*diffuse+spec);
      }
    }
    return sum;
  }
`;function g_(){let e=new Uint8Array(1048576),t=ea(0xd09728),n=new Float32Array(262144);for(let[e,r,i]of[[4,4,.34],[14,9,.21],[52,17,.19],[131,57,.16],[336,288,.1]]){let a=Float32Array.from({length:e*r},t);for(let t=0;t<512;t++){let o=t*r/512,s=o|0,c=o-s,l=c*c*(3-2*c),u=s*e,d=(s+1)%r*e;for(let r=0;r<512;r++){let o=r*e/512,s=o|0,c=o-s,f=c*c*(3-2*c),p=(s+1)%e,m=(1-f)*a[u+s]+f*a[u+p],h=(1-f)*a[d+s]+f*a[d+p];n[t*512+r]+=i*((1-l)*m+l*h)}}}for(let r=0;r<n.length;r++)e[4*r]=e[4*r+1]=128,e[4*r+3]=255*R(.5+(n[r]-.5)*2.1+(t()-.5)*.24);function r(t,n,r,i){let a=i*r;for(let i=Math.floor(n-a);i<=n+a;i++){let o=(i-n)/a;for(let n=Math.floor(t-r);n<=t+r;n++){let a=(n-t)/r,s=a*a+o*o;if(s>=1)continue;let c=4*((i&511)*512+(n&511)),l=Math.min(1,(1-s)*3.1);e[c+2]>=l*255||(e[c]=128+125*a*l,e[c+1]=128+125*o*l,e[c+2]=255*l)}}}for(let e=0;e<4620;e++){let e=t()*512,n=t()*512,i=.55+2.55*t()**5;if(r(e,n,i,1+.75*t()),i>2.5&&t()<.16){r(e,n+9.4,i*.27,11);for(let a=0;a<4;a++)r(e+3.2*t()-1.6,n+t()*37,i*.38,1.3)}}let i=new Ct(e,512,512);return i.name=`Traffic / water and road film`,i.wrapS=i.wrapT=gt,i.magFilter=yt,i.minFilter=_t,i.generateMipmaps=!0,i.needsUpdate=!0,i}var __=`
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
`,{x:v_,y:y_}=h.lamp,b_=-h.lamp.z,x_=2.72;function S_(){let e=new x(1,1,{depthTexture:new C(1,1,le),depthBuffer:!0,stencilBuffer:!1,format:lt});return e.depthTexture.minFilter=e.depthTexture.magFilter=Tt,e}var C_=class{maps=[S_(),S_()];lens=new me(38,x_,.37,138);material=new nt({side:2,colorWrite:!1});vehicle=new A;body=new ce;uniforms={uBeamView:{value:new A},uBeamProjection:{value:new D},uLeftShadow:{value:this.maps[0].depthTexture},uRightShadow:{value:this.maps[1].depthTexture},uBeamTexel:{value:new ae}};constructor(){let e=this.lens.projectionMatrix.elements;this.uniforms.uBeamProjection.value.set(.5*e[0],.5*e[5],.5-.5*e[10],.5*e[14]),this.lens.layers.set(7)}render(e,t,n,r,i,a){let o=this.uniforms;if(this.vehicle.multiplyMatrices(n.matrixWorld,r.matrixWorldInverse),o.uBeamView.value.copy(this.vehicle).invert(),i<2||!a){o.uBeamTexel.value.set(0,0);return}let s=e.getRenderTarget(),c=t.overrideMaterial,l=i===2?800:i===3?1056:1392,u=Math.round(l/x_);o.uBeamTexel.value.set(1/l,1/u),this.body.setFromRotationMatrix(this.vehicle);let d=this.lens;d.quaternion.copy(this.body),t.overrideMaterial=this.material;try{for(let n=0;n<2;n++){let r=this.maps[n];r.setSize(l,u),d.position.set(n?v_:-v_,y_,-b_).applyMatrix4(this.vehicle),e.setRenderTarget(r),e.render(t,d)}}finally{t.overrideMaterial=c,e.setRenderTarget(s)}}dispose(){for(let e of this.maps)e.dispose();this.material.dispose()}},w_=`
  uniform sampler2D uLeftShadow,uRightShadow;
  uniform vec4 uBeamProjection;
  uniform vec2 uBeamTexel;
  uniform mat4 uBeamView;
  const vec3 lampOrigin=vec3(${v_},${y_},${b_});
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
`,T_=`
  varying vec3 vBodyPoint,vBodyNormal,vBodyEye;
  varying vec2 vDecal;
  varying float vOcclusion;
  flat varying float vPart;
`,E_=`
  vec3 chassisPoint=position*uDecode.w+uDecode.xyz;
  float part=floor(color.r*255.+.5);
  vPart=part;
  vOcclusion=color.g;
  vDecal=uv;
  bool wheel=part>=32.&&part<=34.;
  #ifdef TABLE_BODY
    wheel=wheel||(part>=37.&&part<=39.)||(part>=43.&&part<=45.);
  #endif
  #ifdef E60
    wheel=wheel||(part==49.&&chassisPoint.y<.45&&abs(chassisPoint.x)>.84);
  #endif
  if(wheel){
    bool front=chassisPoint.z<0.;
    bool left=chassisPoint.x<0.;
    float axleZ=front?BODY_FRONT_Z:BODY_REAR_Z;
    #ifdef TABLE_BODY
      vec3 hub=vec3((left?-1.:1.)*(front?HUB_FRONT:HUB_REAR),front?RADIUS_FRONT:RADIUS_REAR,axleZ);
    #else
      vec3 hub=vec3((left?-1.:1.)*(front?.7895:.818),front?.363:.3715,axleZ);
    #endif
    vec3 d=chassisPoint-hub;
    float angle=front?(left?uSpin.x:uSpin.y):(left?uSpin.z:uSpin.w);
    if(part!=32.&&part!=45.){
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
  #ifndef TABLE_BODY
  // Only the four stock sleeves in the central diffuser. Preserve their
  // open bores and bevels, extending the lip into a shallow octagonal cut.
  if(uTips>.5&&part==4.&&chassisPoint.z>2.29&&chassisPoint.y<.413&&abs(chassisPoint.x)<.21){
    vec2 p=vec2(abs(chassisPoint.x),chassisPoint.y);
    vec2 inner=p-vec2(.08029,.36082),outer=p-vec2(.15488,.29859);
    vec2 d=dot(inner,inner)<dot(outer,outer)?inner:outer;
    vec2 side=abs(d);
    float octagon=max(max(side.x,side.y),.7071068*(side.x+side.y));
    float radius=length(d);
    float sleeveDepth=smoothstep(2.31,2.36,chassisPoint.z);
    chassisPoint.xy+=vec2(sign(chassisPoint.x),1.)*d*(radius/max(.001,octagon)-1.)*sleeveDepth;
    chassisPoint.z+=.033*sleeveDepth;
    vPart=36.;
    vDecal=d;
  }
  #endif
  vBodyPoint=chassisPoint;
  vBodyNormal=objectNormal;
  vBodyEye=transpose(mat3(modelMatrix))*(cameraPosition-modelMatrix[3].xyz)-chassisPoint;
`,e1=`
  float part=vPart;
  vec3 pos=vBodyPoint;
  #ifdef DUEL_RIVAL
    // Keep the depth buffer and the HDR motion tag meaningful while
    // allowing two non-contact cars to pass through one another.
    if(uRival.z<1.&&fract(dot(gl_FragCoord.xy,vec2(.75488,.56984)))>=uRival.z)discard;
    vec2 station=uRival.xy;
    float lit=1.,cover=uRival.w;
  #else
    vec2 station=uDriver.xy;
    float lit=step(.5,uDriver.w),cover=uWeather.z;
  #endif
  float night=uWeather.x;
  float wet=uWeather.y*(1.-cover*.88);
  vec3 base=vec3(.012,.014,.018);
  float rough=.35,metal=.38;
  bool paint=part==6.||part==7.||part==28.;
  bool glass=part==25.;
  bool carbon=part==23.||part==24.;
  bool lamp=part==17.||(part==22.&&pos.z>0.);
  #ifdef TABLE_BODY
  paint=part==6.;
  glass=glass||part==26.||part==53.;
  lamp=lamp||part==16.||part==18.||part==51.;
  vec4 surfaceSpec=texelFetch(uBadge,ivec2(int(part),0),0);
  base=surfaceSpec.rgb;
  rough=surfaceSpec.a;
  metal=texelFetch(uBadge,ivec2(int(part),1),0).r;
  if(paint){
    #if defined(E60) || defined(C219)
      rough-=.058*wet;
    #else
      base=vec3(.012,.014,.021);metal=.79;rough=.196-.058*wet;
    #endif
  }else if(glass){
    base=vec3(.006,.011,.018);metal=part==53.?.39:.45;rough=.132;
  }else if(part==49.){
    base=texture2D(uRim,vDecal).rgb;
    #if defined(E60) || defined(C219)
      totalEmissiveRadiance+=base*.058;
    #endif
  }else if(part==34.||part==43.){
    rough=.72-.27*wet;
  }else if(part==9.||part==37.||part==52.){
    totalEmissiveRadiance+=base*(part==52.?.083:.018);
  }else if(part==35.){
  #else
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
  #endif
    #ifdef DUEL_RIVAL
      base=texture2D(uPlates,vDecal).rgb;
    #else
      base=texture2D(uPlates,(vDecal+vec2(3.,15.))/vec2(4.,16.)).rgb;
    #endif
    rough=.54;metal=.045;
    vec2 cone=vec2(4.1*(abs(vDecal.x-.5)-.28),.38+.74*vDecal.y);
    totalEmissiveRadiance+=base*(.035+.14*lit*step(0.,pos.z)/(.44+dot(cone,cone)));
  #ifndef TABLE_BODY
  }else if(lamp||part==29.){
    base=vec3(.115,.001,.001);metal=.28;rough=.19;
  }else if(part==36.){
    float polar=atan(vDecal.y,vDecal.x);
    float twill=sin(48.*polar+970.*pos.z)*sin(26.*polar-620.*pos.z);
    float sleeve=1.-smoothstep(.2,1.3,abs(fwidth(polar))*30.);
    float lip=smoothstep(.22,.74,vBodyNormal.z);
    vec3 graphite=vec3(.039,.042,.049)*(1.+.42*twill*sleeve);
    base=mix(graphite,vec3(.25,.275,.31),lip)*smoothstep(.032,.039,length(vDecal));
    metal=.64+.25*lip;rough=.23-.055*lip;
  }else if(part==4.){
    metal=.64;rough=.226;
  #endif
  }
  vec3 bodyN=normalize(vBodyNormal)*(gl_FrontFacing?1.:-1.);
  vec3 bodyV=normalize(vBodyEye);
  float nv=max(dot(bodyV,bodyN),0.);
  vec3 residue=vec3(0.);
  if(paint||glass||carbon){
    residue=deposits(pos,bodyN,BODY_LENGTH,8.,wet,float(glass),length(vBodyEye),base,rough,metal);
  }
  diffuseColor.rgb=base;
`,t1=`
  float x=abs(pos.x);
  float brake=uSignals.x;
  float reverse=mod(uSignals.w,2.);
  float high=step(2.,uSignals.w);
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
  vec3 at=vec3(station.y+pos.x,pos.y,station.x-pos.z);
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
  outgoingLight+=reflectedBulbs(at,vec3(station.y,0.,station.x),bodyN,eyeRay,pigment,coat,rough,area,night);
  vec3 surface=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
  #ifdef DUEL_RIVAL
    // The local driver's headlights reach the rival and retroreflect
    // particularly strongly from the white registration plate.
    if(uDriver.w>.5){
      vec3 local=(uBeamView*vec4(surface,1.)).xyz;
      float illumination=beamLocal(local,step(1.5,uDriver.w),true);
      float weight=.49*illumination*nv/(1.+.0017*local.z*local.z);
      outgoingLight+=vec3(.76,.87,1.)*weight*((part==35.?1.85:.56)*base+.012);
    }
  #endif
  vec3 reflection=reflect(normalize(surface-cameraPosition),transpose(mat3(viewMatrix))*normal);
  vec3 env=surroundings(at,eyeRay,surface,reflection,rough,area,night,cover,row,entry);
  float fresnel=(.065+.57*sqCar(sqCar(1.-nv)))*coat+.19*metal*shine;
  if(glass)outgoingLight*=.45;
  outgoingLight+=env*fresnel+reflectedLight.indirectSpecular*.47;
  outgoingLight+=residue.z*(vec3(.002,.003,.004)+.012*row);
  // On the G82 the brake circuit and the two tapered light guides sit
  // inside the same housing. The lamp cover catches a dimmer red wash.
  vec3 red=vec3(1.,.002,.0008),amber=vec3(1.,.156,.001);
  #ifdef TABLE_BODY
  // Separate emitter layers, including the third brake light in the glass.
  if(lamp){
    float led=part==51.?1.48:part==17.?.85:part==18.?0.:.029;
    float stop=part==18.?2.56:part==51.?1.83:part==17.?1.26:.137;
    outgoingLight*=vec3(.7,.117,.086);
    outgoingLight+=vec3(1.,.003,.009)*(lit*led+brake*stop);
  }
  if(part==19.||part==48.)outgoingLight=outgoingLight*.34+amber*indicator*3.48;
  if(part==21.)outgoingLight=outgoingLight*.13+vec3(.86,.95,1.)*reverse*4.85;
  #ifdef E60
    if(part==40.)outgoingLight+=vec3(1.,.769,.471)*(.45+1.44*lit);
  #elif defined(C219)
    if(part==40.)outgoingLight+=vec3(.925,.884,.752)*(.32+1.05*lit);
  #else
    if(part==40.)outgoingLight+=mix(vec3(.915,.937,1.)*(.44+1.23*lit),amber*2.97,indicator);
  #endif
  if(part==27.)outgoingLight+=vec3(.76,.91,1.)*(lit*2.47+high*5.2);
  if(part==29.)outgoingLight+=red*.055;
  if(part==52.)outgoingLight+=vec3(.065,.067,.08)*(.25+.75*nv);
  
  if(part==53.&&pos.z>1.3&&x<.708&&bodyV.z>.18){
    vec2 ray=bodyV.xy/bodyV.z;
    vec2 front=pos.xy-ray*(pos.z-.444);
    vec2 back=pos.xy-ray*(pos.z-1.374);
    vec2 wind=pos.xy-ray*(pos.z+.59);
    float head=length(max(abs(vec2(abs(front.x)-.375,front.y-1.177))-vec2(.077,.058),0.));
    float shoulders=length(max(vec2(abs(abs(front.x)-.375)-.149,front.y-1.085),0.));
    float openSeat=smoothstep(.04,.055,head)*smoothstep(.082,.102,shoulders);
    float rearHead=length(max(abs(vec2(abs(back.x)-.375,back.y-1.062))-vec2(.071,.05),0.));
    float middle=length(max(abs(back-vec2(0.,1.072))-vec2(.064,.021),0.));
    float visible=smoothstep(.047,.063,min(rearHead,middle))*smoothstep(1.075,1.094,back.y);
    float view=smoothstep(1.028,1.064,wind.y)*(1.-smoothstep(.626,.665,abs(wind.x)));
    float mirror=length(max(abs(wind-vec2(0.,1.215))-vec2(.115,.023),0.));
    view*=smoothstep(.008,.025,mirror);
    vec2 rim=min(vDecal,1.-vDecal);
    float tint=smoothstep(.012,.036,rim.x)*smoothstep(.042,.083,rim.y);
    float openSky=(1.-night)*(1.-cover);
    vec3 fill=vec3(.006,.009,.014)+vec3(.036,.039,.043)*openSky+.016*min(row,vec3(1.));
    vec3 cabin=fill*visible*(.13+.14*openSeat+.68*view*openSeat*(.62+smoothstep(1.02,1.3,wind.y)));
    // Faint spill below the third stop lamp and twelve anti-aliased wires.
    float spill=max(0.,vDecal.y-.68)*max(0.,1.-x*3.4);
    float grid=vDecal.y*13.;
    float wire=1.-smoothstep(.005,.02+min(.3,fwidth(grid))*.6,abs(fract(grid+.5)-.5));
    outgoingLight+=red*brake*spill*spill*.83;
    outgoingLight+=tint*(cabin+vec3(.009,.005,.0035)*wire)*(1.-residue.z);
  }

  #else
  if(lamp){
    float pipe=float(part==17.);
    float strip=1.-smoothstep(.006,.016,abs(pos.y-.922+.036*max(0.,x-.51)));
    float prism=.85+.15*sin(pos.x*418.);
    outgoingLight*=vec3(1.,.12,.09);
    outgoingLight+=red*prism*(lit*(.049+pipe*1.17)+brake*(.48+pipe*1.1));
    outgoingLight+=amber*indicator*strip*2.35*step(.382,x);
    outgoingLight+=vec3(.77,.86,1.)*reverse*step(x,.367)*2.1;
  }
  if(part==36.){
    float lip=smoothstep(.18,.68,bodyN.z);
    vec2 polar=normalize(vDecal);
    float rim=pow(abs(dot(polar,vec2(.707,.707))),6.);
    float sky=.52+.48*polar.y;
    vec3 shine=mix(vec3(.016,.017,.024),vec3(.072,.081,.099),sky)+row*.064;
    outgoingLight+=shine*lip*(.22+rim)*(.87+.13*nv);
    outgoingLight*=.12+.88*smoothstep(.033,.039,length(vDecal));
  }
  if(part==29.)outgoingLight+=red*.055;
  if(part==27.||part==22.&&pos.z<0.)outgoingLight+=vec3(.72,.86,1.)*(lit*2.9+high*5.2);
  if(glass&&pos.z>.9){
    float strip=1.-smoothstep(.007,.018,abs(pos.y-1.305));
    outgoingLight+=red*brake*strip*(1.-smoothstep(.15,.16,x))*1.91;
    outgoingLight+=vec3(.009,.005,.003)*(1.-smoothstep(.018,.068+area,abs(fract(pos.y*38.)-.5)));
  }
  #endif
  float ao=part==26.||part==35.?mix(.76,1.,vOcclusion):mix(.19,1.,vOcclusion);
  outgoingLight*=mix(.12,1.,smoothstep(.005,.36,pos.y))*ao;
`,n1=class e{textures;mesh;bores;tips={value:0};spin=new D;suspension=new D;signals=new D;static async load(t,n,i,a){let o=new dr(t),s=`cockpit/exterior/`;try{let t=a?.model??r,c=t===`e60`?pi:t===`c219`?ds:{paintTable:Sa,sideLettering:no},l=`cockpit/`+(t===`e63`?`amg`:t)+`/road.glb`,[u,...d]=t===`m4`?await Promise.all([o.gltf.loadAsync(`./`+s+`body.glb`),...[`badge`,`rim`,`tire`].map(e=>o.texture(s+e+`.ktx2`))]):[await o.gltf.loadAsync(`./`+l),c.paintTable(),c.sideLettering()],f=u.scene.getObjectByProperty(`isMesh`,!0);if(!(f instanceof mt))throw Error(`Missing exterior mesh`);return new e(f,d,n,i,a)}finally{o.dispose()}}constructor(e,t,n,i,a){this.textures=t;let o=a?.model??r,s=o!==`m4`,c=m[o],l=a?eo(o):i.plates,[u,d,f]=t;a&&t.push(l);let p=new ye({vertexColors:!0,metalness:1,roughness:1,side:s?2:0});p.defines={...p.defines,BODY_LENGTH:c.length,BODY_FRONT_Z:c.axlesZ[0],BODY_REAR_Z:c.axlesZ[1]},s&&(Object.assign(p.defines,{TABLE_BODY:1,HUB_FRONT:c.frontTrack/2,HUB_REAR:c.rearTrack/2,RADIUS_FRONT:c.visualRadii[0],RADIUS_REAR:c.visualRadii[1]}),p.defines[o.toUpperCase()]=1),a&&(p.defines.DUEL_RIVAL=1);let h=new D(e.position.x,e.position.y,e.position.z,e.scale.x);p.name={m4:`G82 / Graphite`,e63:`W213 / Obsidian Black`,e60:`E60 / Interlagos Blue`,c219:`C219 / Iridium Silver`}[o],p.onBeforeCompile=e=>{Object.assign(e.uniforms,n.uniforms,i.probe.uniforms,{uTips:this.tips,uDecode:{value:h},uSpin:{value:a?.spin??this.spin},uSignals:{value:a?.signals??this.signals},uSuspension:{value:a?.suspension??this.suspension},uBadge:{value:u},uRim:{value:d},uTire:{value:f},uRoadFilm:{value:i.film},uPlates:{value:l}}),a&&(e.uniforms.uRival={value:a.position}),e.vertexShader=`uniform float uTips; uniform vec4 uDecode,uSpin,uSuspension;
`+T_+e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
`+E_).replace(`#include <begin_vertex>`,`vec3 transformed=chassisPoint;`),e.fragmentShader=(a?w_+`uniform vec4 uRival;
`:``)+ti+p_+h_+__+`uniform vec4 uSignals,uWeather; uniform sampler2D uBadge,uRim,uTire,uPlates;
`+T_+e.fragmentShader.replace(`#include <color_fragment>`,``).replace(`#include <map_fragment>`,e1).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=rough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=metal;`).replace(`#include <opaque_fragment>`,t1+`
#include <opaque_fragment>
gl_FragColor.a=24.;`)},this.mesh=new mt(e.geometry,p),this.mesh.name=(a?`Rival / `:``)+rs[o],this.mesh.matrixAutoUpdate=!1,f_(e.geometry),e.geometry.boundingSphere=new ve(new T(0,.71,0),2.72),this.mesh.layers.enable(8)}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose();for(let e of this.textures)e.dispose();this.bores&&(this.bores.geometry.dispose(),this.bores.material.dispose(),this.bores.dispose())}update(e,t,n,i,a,o,s,c=!1){if(this.tips.value=r===`m4`?+c:0,r===`m4`&&c&&!this.bores){let e=new ge(new Te(.0395,24),new ct({color:263173}),4),t=0;for(let n of[-1,1])e.setMatrixAt(t++,new A().makeTranslation(n*.08029,.36082,2.354)),e.setMatrixAt(t++,new A().makeTranslation(n*.15488,.29859,2.338));e.layers.enable(8),this.mesh.add(e),this.bores=e}this.bores&&(this.bores.visible=c),this.mesh.matrix.copy(e),this.mesh.matrixWorldNeedsUpdate=!0;for(let e=0;e<4;e++){let t=this.spin.getComponent(e)-i*n.wheels[e].omega*h.wheelRadius/h.visualRadii[e<2?0:1];this.spin.setComponent(e,t%(2*Math.PI))}this.suspension.set(t.heave,t.pitch,t.roll,t.steeringWheel/h.steeringRatio),this.signals.set(+a,+o,+s,Number(n.selector===`R`))}},r1=class{r;air;settings;run;camera=new c_;body;loading=!1;errorUntil=0;hud;active=!1;constructor(e,t,n,r){this.r=e,this.air=t,this.settings=n,this.run=r}async prepare(e,t){if(t)return this.load(()=>e);let n=!0,r=0,i=new Promise(e=>{r=window.setTimeout(e,1500)});try{await Promise.race([this.load(()=>n?e:void 0),i])}finally{n=!1,clearTimeout(r)}}async load(e){if(!(this.loading||this.body)){this.loading=!0;try{let{gpu:t,world:n,post:r}=this.r,i=await n1.load(t,this.air,this.r.traffic),a=t.getRenderTarget(),o;try{t.setRenderTarget(r.world),o=t.compileAsync(i.mesh,this.camera.world,n)}finally{t.setRenderTarget(a)}await o,n.add(i.mesh);let s=e?.();if(s)try{this.camera.update(s,this.r.driver.world.aspect),i.update(this.camera.chassis,s,s,0,!1,!1,!1,this.settings.titanium),n.updateMatrixWorld(),this.r.pavement.render(t,n,this.camera.world,s.s,this.air.uniforms.uWeather.value.y,this.settings.quality,this.r.scale),t.setRenderTarget(r.world),t.render(n,this.camera.world)}catch(e){throw n.remove(i.mesh),e}finally{t.setRenderTarget(a),this.r.pavement.end(),this.camera.reset()}i.mesh.visible=!1,this.body=i}catch(e){console.warn(`Не удалось загрузить кузов `+a,e),this.settings.chase&&(this.settings.chase=!1,ni(this.settings),this.errorUntil=performance.now()+4500)}finally{this.loading=!1}}}update(e,t,n,r,i,o,s,c,l=``,u=!0){let{r:d,camera:f}=this;(e||this.errorUntil>performance.now())&&(this.hud??=new u_),e&&!this.body&&!this.loading&&this.load();let p=e&&!!this.body;if(this.active&&!p&&d.post.restoreCabin(d.gpu)&&(p=!0),this.active!==p&&(this.active=p,this.body.mesh.visible=p,f.reset(),d.post.reset(),d.glass.reset(),d.mirrors.reset()),!p)e?this.hud.message(`Загружаю кузов `+a+`…`):this.errorUntil>performance.now()?this.hud?.message(`Камера недоступна`):this.hud?.hide();else return f.update(r,d.driver.world.aspect,d.driver.pan,this.settings.motion,t),this.body.update(f.chassis,r,i,n,o,s,c,this.settings.titanium),this.hud.draw(i,this.run,s,c,l,u),f}},i1=class{tint=new j;points=Array.from({length:6},()=>new T);tones=Array.from({length:3},()=>new T);uniforms={uDropBulb:{value:this.points},uDropTone:{value:this.tones}};locate(e,t,n,r,i){let a=this.tint.setHex(hi(n,r));if(this.tones[t].set(a.r*i,a.g*i,a.b*i),i)for(let i=0;i<2;i++){let a=V(n,na(n,i*2-1,r));this.points[2*t+i].set(a.x,a.y+(r?5.11:9.05),a.z).applyMatrix4(e)}}update(e,t){let n=tr(e,5),r=(1-n)*(1-Cr(e,2.4)),i=H.lampSpacing,a=Math.floor((e+12)/i)*i;for(let n=0;n<2;n++){let o=a+n*i,s=o-e,c=z(-12,-4,s)*(1-z(31,46,s));this.locate(t,n,o,!1,r*c*(1-Cr(o,2))*(1-tr(o)))}this.locate(t,2,e+5.4,!0,n*.39)}},a1=.145,o1=576;function s1(e){return e-.115/2.7*Math.cos(2.7*e)-.081/9.1*Math.cos(9.1*e)}function c1(e){return 1+.115*Math.sin(2.7*e)+.081*Math.sin(9.1*e)}var l1=class{snow;constructor(e=!1){this.snow=e}rng=ea(1758053);queue=[];start=0;primed=!1;fraction=0;count=0;recent=0;reset(){this.rng=ea(1758053),this.start=this.count=this.recent=this.fraction=0,this.primed=!1}get(e){return this.queue[(o1+this.start+e)%o1]}add(e,t){let n=(this.start+this.count)%o1,r=this.queue[n]??={x:0,y:0,r:0,time:0,seed:0,life:0},i=this.rng()*.695-.036;r.y=i,r.x=(this.rng()-.5)*(1.417-.357*i),r.r=this.snow?(.0018+.0107*this.rng()**2.22)*t:(94e-5+.00353*this.rng()**2.62)*t,r.seed=this.rng(),r.time=e,r.life=1.94+this.rng()*4.18,this.count++}update(e,t,n,r,i){if(n<=0){this.start=this.count=this.recent=this.fraction=0,this.primed=!1;return}let a=this.snow?n*(994+Math.min(53,r)*47):n*(457+r*10.15),o=e+a1,s=s1(o);for(this.fraction+=(s-s1(e-t+(this.primed?a1:0)))*a,this.primed=!0;this.recent&&e-this.get(-this.recent).time>.00612;)this.recent--;for(;this.fraction>=1;){if(this.fraction--,this.count===o1)continue;this.count+this.recent===o1&&this.recent--;let e=s-this.fraction/a,t=o-this.fraction/a;for(let n=0;n<2;n++)t+=(e-s1(t))/c1(t);this.add(t,this.snow?.91+.43*n:f(n))}for(;this.count&&this.get(0).time<=e;){let t=this.get(0);i(t,e-t.time),this.start=(this.start+1)%o1,this.count--,e-t.time<=.00612&&this.recent++}}},u1=.39,d1=.0175,f1=class{parts=[];count=0;reset(){for(let e=0;e<this.count;e++)this.parts[e].tip.tail=void 0;this.count=0}trace(e,t,n,r,i){let a=Math.hypot(t,n);if(a<.006*i||a<1e-7)return;let o=t/a,s=n/a,c=e.x-t,l=e.y-n,u=0,d=e.tail;if(d){let e=d.u-d.x,t=d.v-d.y;(r-i-d.start>.095||(d.u-c)**2+(d.v-l)**2>1e-9||e*o+t*s<0||Math.abs(e*s-t*o)>.0011)&&(d=void 0)}for(;u<a;){if(!d){if(this.count>=9216)return;d=this.parts[this.count]??={x:c,y:l,u:c,v:l,pane:0,start:0,end:0,power:0,tip:e},this.count++,d.x=c,d.y=l,d.u=c,d.v=l,d.pane=e.pane,d.tip=e,e.tail=d,d.start=r-i*(1-u/a),d.power=Math.min(1,(e.r-.00192)*509)*(.72+.28*e.seed)}let t=d1-Math.hypot(d.u-d.x,d.v-d.y);t<5e-5||(u=Math.min(a,u+t),c=e.x+o*(u-a),l=e.y+s*(u-a),d.u=c,d.v=l,d.end=r-i*(1-u/a)),d=void 0}}update(e,t){for(let n=this.count-1;n>=0;n--){let r=this.parts[n];if(e-r.end<u1){if(r.pane||!t)continue;let e=(r.x+r.u)*.5,n=(r.y+r.v)*.5;if(!t[0].contact(e,n,.004)&&!t[1].contact(e,n,.004))continue}r.tip.tail===r&&(r.tip.tail=void 0),this.parts[n]=this.parts[--this.count],this.parts[this.count]=r}}vertices(e,t){let n=0;for(let r=0;r<this.count;r++){let i=this.parts[r];e[n++]=i.x,e[n++]=i.y,e[n++]=i.u,e[n++]=i.v,e[n++]=1-(t-i.start)/u1,e[n++]=1-(t-i.end)/u1,e[n++]=i.power,e[n++]=i.pane}}},p1=.72,m1=[{x:-.595,y:-.074,inner:.083,outer:.655,offset:.044,park:-.024,arc:1.459},{x:.014,y:-.079,inner:.111,outer:.64,offset:.039,park:.014,arc:1.766}],h1=class{blade;c=1;s=0;lastC=1;lastS=0;direction=0;reversal=!1;stroke=0;previous=0;progress=0;edge=new D(1,0,0,0);constructor(e){this.blade=e,this.set(0),this.set(0)}set(e,t=0){this.previous=this.progress,this.progress=e;let n=this.blade.park+e*this.blade.arc;this.lastC=this.c,this.lastS=this.s,this.c=Math.cos(n),this.s=Math.sin(n);let r=this.s*this.lastC-this.c*this.lastS;this.direction=Math.sign(r),this.reversal=this.direction<0&&this.stroke>0,this.direction&&(this.stroke=this.direction),e||(this.stroke=0);let i=e&&t?M.clamp(r/(t*1.52),-1,1):0;this.edge.set(this.c,this.s,i,e?this.edge.w*Math.exp(-t*5.4):0)}collect(e){this.edge.w=Math.min(1,this.edge.w+e**3*135e4)}contact(e,t,n,r=1){let i=this.blade;e-=i.x,t-=i.y;let a=t*this.c-e*this.s-i.offset,o=t*this.lastC-e*this.lastS-i.offset;if(o*a>0&&Math.abs(a)>=.003+n)return!1;let s=e*e+t*t-i.offset*i.offset;if(s<(i.inner-n)**2-1e-10||s>(i.outer+n)**2+1e-10||e*this.c+t*this.s<0&&e*this.lastC+t*this.lastS<0)return!1;if(Math.abs(a)<.003+n)return!0;if(r<1){let n=i.park+i.arc*(this.progress+(this.previous-this.progress)*r);o=t*Math.cos(n)-e*Math.sin(n)-i.offset}return o*a<=0}};function g1(e,t,n){n.fill(0);for(let r=0;r<t.length;r+=3){let i=3*t[r],a=3*t[r+1],o=3*t[r+2],s=e[o]-e[a],c=e[o+1]-e[a+1],l=e[o+2]-e[a+2],u=e[i]-e[a],d=e[i+1]-e[a+1],f=e[i+2]-e[a+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;n[i]+=p,n[i+1]+=m,n[i+2]+=h,n[a]+=p,n[a+1]+=m,n[a+2]+=h,n[o]+=p,n[o+1]+=m,n[o+2]+=h}for(let e=0;e<n.length;e+=3){let t=n[e],r=n[e+1],i=n[e+2],a=1/(Math.sqrt(t*t+r*r+i*i)||1);n[e]=t*a,n[e+1]=r*a,n[e+2]=i*a}}var _1=class{sweeps=m1.map(e=>new h1(e));phase=0;rest=0;position=0;rate=0;mesh;profile=[];constructor(e){let t=[],n=[];for(let e=0;e<m1.length;e++){let r=m1[e],i=r.inner*.5+r.outer*.5;function a(r,i,...a){let o=new j(i),s=r.length/4;for(let[n,i,s,c,l]of a)for(let[a,u]of[[-.8,0],[.8,0],[1,.23],[1,.78],[.8,1],[-.8,1],[-1,.78],[-1,.23]])r.push(n,i+a*c*.5,s+u*l,e),t.push(o.r,o.g,o.b);let c=s+(a.length-1)*8;for(let e=s;e<c;e+=8)for(let t=0;t<8;t++){let r=e+t,i=e+(t+1)%8;n.push(r,r+8,i+8,r,i+8,i)}for(let e=1;e<7;e++)n.push(s,s+e,s+e+1,c,c+e+1,c+e)}let o=[],s=[],c=[];for(let e=0;e<=24;e++){let t=e/24,n=r.inner+(r.outer-r.inner)*t,i=Math.sin(t*Math.PI);o.push([n,r.offset,5e-4,.0039,.006]),s.push([n,r.offset,.006,.014,.0038]),c.push([n,r.offset-.002,.009,.012,.002+i*.0075])}a(this.profile,1053210,...o),a(this.profile,2961460,...s),a(this.profile,1514016,...c),a(this.profile,2369584,[i-.036,r.offset,.008,.019,.011],[i-.026,r.offset,.008,.022,.018],[i+.024,r.offset,.008,.022,.018],[i+.039,r.offset,.009,.019,.009]),a(this.profile,2171946,[0,0,.014,.041,.016],[.045,.002,.023,.032,.016],[.106,.005,.028,.025,.014],[.12,.008,.029,.021,.013]),a(this.profile,3422267,[.092,.005,.029,.019,.008],[.21,.016,.034,.014,.008],[i-.056,r.offset-.011,.025,.012,.008],[i,r.offset,.023,.011,.006]),a(this.profile,3488066,[-.021,0,.003,.022,.032],[-.012,0,.003,.041,.032],[.012,0,.003,.041,.032],[.021,0,.003,.022,.032]),a(this.profile,5593435,[i-.003,r.offset,.025,.008,.002],[i+.003,r.offset,.025,.008,.002])}let r=new at;r.setAttribute(`position`,new Se(new Float32Array(t.length),3).setUsage(rt)),r.setAttribute(`normal`,new Se(new Float32Array(t.length),3).setUsage(rt)),r.setAttribute(`color`,new E(t,3)),r.setIndex(n);let i=new ye({vertexColors:!0,metalness:.31,roughness:.34});i.onBeforeRender=(e,t)=>{i.envMap=t.environment,i.envMapIntensity=.42+t.environmentIntensity},this.mesh=new mt(r,i),this.mesh.name=`Windscreen wipers`,this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}deform(){let e=this.mesh.geometry,t=e.attributes.position,n=this.profile;for(let e=0;e<n.length;e+=4){let r=this.sweeps[n[e+3]],i=r.blade,a=i.x+r.c*n[e]-r.s*n[e+1],o=.875*(i.y+r.s*n[e]+r.c*n[e+1])+.265*a*a,s=1.02+.614*o-.19*a*a-.11652*o*o,c=.38*a,l=-.614+.23304*o,u=n[e+2]/Math.sqrt(1+c*c+l*l);t.setXYZ(e/4,a+u*c,s+u,o-.9+u*l)}t.needsUpdate=!0;let r=e.attributes.normal;g1(t.array,e.index.array,r.array),r.needsUpdate=!0}reset(){this.phase=this.rest=this.position=this.rate=0;for(let e of this.sweeps)e.set(0),e.set(0);this.pose()}update(e,t,n,r=0,i=!1){if(e<=0)return!1;let a=e;t?this.rest>0&&((n>.72||r>.0036)&&(this.rest=Math.min(this.rest,.11)),a=Math.max(0,e-this.rest),this.rest=Math.max(0,this.rest-e)):this.rest=0;let o=s(n);if((this.phase>0||t)&&(this.phase+=a/o,this.phase>=1)){let e=(this.phase-1)*o;this.phase=0;let r=n>.085?3.5*Math.max(0,(p1-n)/.45)**2:0,i=Math.max(.035,.11-.18*Math.max(0,n-1))+.93*Math.max(0,1-n)**2;this.rest=t?Math.max(0,i+r-e):0}this.rate=Math.PI/o*Math.sin(this.phase*Math.PI*2);let c=.5-.5*Math.cos(this.phase*Math.PI*2);return c!==this.position&&(this.position=c,i||this.contact(e),!0)}contact(e){if(this.position===this.sweeps[0].progress)return null;for(let t of this.sweeps)t.set(this.position,e);return this.sweeps}pose(){this.mesh.castShadow=!1,this.mesh.visible=this.position>0,this.mesh.visible&&this.deform()}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},v1=240,y1=v1/2,b1=v1/1.5,x1=-.05,S1=-.75,C1=28800,w1=1024,T1;function E1(e){let t=Array.from({length:1025},()=>[]);for(let n=0;n<y1;n++)for(let r=0;r<v1;r++){let i=(r+.5)/b1+S1-e.x,a=(n+.5)/b1+x1-e.y,o=i*i+a*a-e.offset*e.offset;if(o<e.inner*e.inner||o>e.outer*e.outer)continue;let s=(Math.atan2(a,i)-Math.atan2(e.offset,Math.sqrt(o))-e.park)/e.arc;s>=0&&s<=1&&t[Math.round(s*w1)].push(n*v1+r)}return t}var e0=class{depth=new Float32Array(C1);next=new Float32Array(C1);clean=new Float64Array(C1);pixels=new Uint8Array(C1);texture=new Ct(this.pixels,v1,y1,lt);flow=new T;time=0;dirty=!1;speed=0;remaining=0;constructor(){this.texture.name=`Windshield / fine spray`,this.texture.magFilter=this.texture.minFilter=yt,this.texture.needsUpdate=!0,this.clean.fill(-1)}reset(){this.flow.set(0,0,0),this.time=this.remaining=this.speed=0,this.depth.fill(0),this.clean.fill(-1),this.dirty=!0}clear(e,t,n){if(!e.direction)return;T1??=m1.map(E1);let r=T1[t],i=Math.round(e.previous*w1),a=Math.round(e.progress*w1);for(let t=i;;t+=e.direction){let e=a===i?1:(t-i)/(a-i),o=this.time-n*(1-e);for(let e of r[t])this.depth[e]=0,this.clean[e]=Math.max(this.clean[e],o);if(t===a)break}}update(e,t,n,r){if(this.time+=e,this.speed=Math.min(1.75,Math.abs(t)/46),this.remaining>0&&(this.remaining=Math.max(0,this.remaining-e),this.remaining?this.drift(e,t,n):this.depth.fill(0),this.dirty=!0),r)for(let t=0;t<r.length;t++)this.clear(r[t],t,e)}drift(e,t,n){let r=this.depth,i=this.next,a=Math.min(3.55,t*t/990)*Math.sign(t),o=.012*n.x,s=.104*a,c=.118*a+.0108*(n.z+.536*n.y);this.flow.x+=o*.71*e,this.flow.y+=c*.71*e,this.flow.z+=(Math.max(0,a)/(1+Math.abs(a))-this.flow.z)*(1-Math.exp(-e*3.2));let l=(this.remaining<.82?this.remaining/(this.remaining+e):1)*Math.exp(-e*(.53+.093*this.speed));i.fill(0);let u=c*e*b1;for(let t=0;t<y1;t++){let n=t+u,a=Math.floor(n),c=n-a;for(let n=0;n<v1;n++){let u=t*v1+n,d=r[u];if(d<=.19){i[u]+=l*d;continue}let f=.71*(d-.19);i[u]+=l*(d-f);let p=n+(o*b1+s*(n+.5-v1/2))*e,m=Math.floor(p),h=p-m;if(a<0||a>=119||m<0||m>=239)continue;let g=a*v1+m,_=l*f*(1-c),v=l*f*c;i[g]+=_*(1-h),i[g+1]+=_*h,i[g+v1]+=v*(1-h),i[g+v1+1]+=v*h}}this.depth=i,this.next=r}deposit(e,t,n,r){let i=Math.min(1,n/.0043),a=b1*(.014+.021*i+.009*this.speed),o=(e-S1)*b1-.5,s=(t-x1)*b1-.5,c=1/(a*a),l=(.079+.42*i*i)*(1+.29*this.speed),u=Math.min(239,Math.floor(o+a)),d=Math.min(119,Math.floor(s+a)),f=Math.max(0,Math.ceil(o-a));for(let e=Math.max(0,Math.ceil(s-a));e<=d;e++){let t=1-(e-s)**2*c;for(let n=f;n<=u;n++){let i=t-(n-o)**2*c,a=e*v1+n;if(i<=0||this.time-r<this.clean[a])continue;let s=this.depth[a];this.depth[a]=Math.min(1.7,s+l*i*i*(1-s*.59))}}this.remaining=4.6,this.dirty=!0}upload(){if(this.dirty){for(let e=0;e<C1;e++)this.pixels[e]=Math.min(255,150*this.depth[e]+.5);this.texture.needsUpdate=!0,this.dirty=!1}}},t0=`(at-vec2(${S1},${x1}))/vec2(1.50,.75)`,n0=1.48,r0=.0029**3/1.28,i0=class{pixels;load=new Float32Array(352);runoff=new Float32Array(352);incoming=new Float32Array(56320);profile=new Uint8ClampedArray(1408);printed=new Float32Array(161);stamps=new Uint8Array(161);direction=0;stroke=0;ticks;start;last=0;drain=0;get wet(){return this.drain>0}time=0;blade;constructor(e,t){this.pixels=t,this.blade=m1[e],this.ticks=351/(this.blade.outer-this.blade.inner),this.start=e*161*352*4,this.reset()}reset(){this.last=this.time=this.drain=this.stroke=this.direction=0,this.stamps.fill(0),this.load.fill(0),this.incoming.fill(0),this.printed.fill(-1/0)}collect(e,t,n=0){this.drain=1.18;let r=Math.round(n*159)*352,i=(e-this.blade.inner)*this.ticks,a=1.53+t*this.ticks*1.25,o=Math.max(0,Math.ceil(i-a)),s=Math.min(351,Math.floor(i+a)),c=0;for(let e=o;e<=s;e++)c+=1-((e-i)/a)**2;if(c<=0)return;let l=t**3/(r0*c);for(let e=o;e<=s;e++)this.incoming[r+e]+=l*(1-((e-i)/a)**2)}release(e){let t=0,n=0,r=0,i=0,a=0;for(let o=0;o<352;o++){let s=this.load[o];this.load[o]=s*.17,s>.004&&!t&&(i=o),t+=s,n+=o*s,r=Math.max(r,s);let c=s<a&&s<this.load[o+1]&&s<r*.75;if(a=s,o+1<352&&s>.004){let e=(o-i)/this.ticks;if(e<.009)continue;let t=this.load[Math.min(o+3,351)]>r*.38;if(!c&&(!t||e<.018+.008*Math.sin(o*.27+this.stroke*3.1)))continue}t>.11&&e(this.blade.inner+n/(t*this.ticks),t*.83*r0),t=n=r=0}}update(e,t,n,r){this.time+=e,this.drain=Math.max(0,this.drain-e),t?.direction?this.pass(e,t,n,r):this.last===0&&this.load.fill(0);for(let e=1;e<161;e++){let t=this.time-this.printed[e];if(!Number.isFinite(t))continue;let n=Math.round(255*Math.max(0,1-t/n0));n||(this.printed[e]=-1/0);let r=this.start+e*352*4,i=this.stamps[e];for(let e=r+3;e<r+1408;e+=4)this.pixels[e-1]=i,this.pixels[e]=n}}pass(e,t,n,r){let i=this.blade,a=t.progress*159,o=t.previous*159,s=(a-o)*i.arc/159/e,c=a>=o?1:-1;c!==this.direction&&(this.direction=c,this.stroke=1+this.stroke%251);let l=Math.round(a),u=0;for(let i=Math.round(o);;i+=c){let d=i===l?1:Math.min(1,(i+.5*c-o)/(a-o));if(this.flow(i*352,(d-u)*e,s,t.s,n,r),this.pixels.set(this.profile,this.start+(1+i)*352*4),this.printed[1+i]=this.time-e*(1-d),this.stamps[1+i]=this.stroke,i===l)break;u=d}this.pixels.set(this.profile,this.start),this.last=a}flow(e,t,n,r,i,a){let o=this.blade,s=Math.exp(-t*(2.85+.023*a)),{load:c,runoff:l,profile:u,incoming:d}=this,f=.066*i;for(let i=0;i<352;i++){let u=.016*(o.inner+i/this.ticks)*n*n-.053*r+51e-5*a,f=Math.min(351,Math.max(0,i-u*t*this.ticks)),p=Math.min(350,Math.floor(f)),m=c[p]+(f-p)*(c[p+1]-c[p]);l[i]=Math.min(3,s*m+d[e+i]),d[e+i]=0}let p=Math.min(.33,t*11);for(let e=0;e<352;e++){let t=l[Math.max(0,e-1)],r=l[Math.min(351,e+1)],i=c[e]=l[e]+p*(t+r-2*l[e]),a=f+i/(i+.42),s=Math.min(1,Math.abs(n)*(.26*(o.inner+e/this.ticks)+.062)),d=e*4;u[d]=a*(154+96*s),u[d+1]=128+178*(r-t)/(.38+i),u[d+2]=255*i/(i+.19),u[d+3]=255}}},a0=class{pixels=new Uint8Array(453376);texture=new Ct(this.pixels,352,322);lips=m1.map((e,t)=>new i0(t,this.pixels));remaining=0;get loaded(){return this.lips[0].wet||this.lips[1].wet}constructor(){this.texture.name=`Glass / water carried by the two wiper lips`,this.texture.magFilter=this.texture.minFilter=yt,this.texture.needsUpdate=!0}reset(){this.remaining=0,this.pixels.fill(0);for(let e of this.lips)e.reset();this.texture.needsUpdate=!0}update(e,t,n,r){if(t&&(this.remaining=n0),!(this.remaining<=0)){t||(this.remaining=Math.max(0,this.remaining-e));for(let i=0;i<2;i++)this.lips[i].update(e,t?.[i],n,r);this.texture.needsUpdate=!0}}},o0=80,s0=[[64,7],[54,75],[54,119]],c0=128,l0=9216,u0=(l0+576)*8,d0=.462/o0,f0=17,p0=class{map=new Int16Array(20480);drops=[];surface=new e0;film=new a0;streams=new f1;incident=new l1;force=new T;count=0;seed=0x5ab1961d;spawn=0;sprayCount=new Float32Array(4);cold=!0;time=0;pending=0;cover=0;obscured=0;reset(){this.count=this.spawn=this.time=this.pending=this.cover=this.obscured=0,this.incident.reset(),this.streams.reset(),this.surface.reset(),this.cold=!0,this.seed=0x5ab1961d,this.sprayCount.fill(0),this.film.reset()}random(){let e=this.seed;return e^=e<<13,e^=e>>>17,e^=e<<5,this.seed=e,(e>>>0)/4294967296}bead(e,t,n,r,i){if(this.count>=l0)return;let a=this.drops[this.count]??={pane:e,x:t,y:n,r,life:i,fade:0,seed:0,carried:0,anchorX:t,anchorY:n,age:0,vx:0,vy:0,next:-1};return a.x=t,a.y=n,a.r=r,a.life=i,a.pane=e,a.fade=1/Math.min(.74,i*.42),a.seed=this.random(),a.tail=void 0,a.carried=0,a.age=this.cold?.1:0,a.vx=a.vy=0,a.anchorX=t,a.anchorY=n,this.count++,a}melt(e,t,n,r){let i=this.bead(0,e,t,n,.83+r*1.41);i&&(i.age=.11)}land=(e,t)=>{let n=this.bead(0,e.x,e.y,e.r,e.life);if(!n||(this.surface.deposit(e.x,e.y,e.r,t),n.seed=e.seed,n.age=t,e.r<.00235))return;let r=1+Math.floor((e.r-.00235)*1440+e.seed),i=e.r**3;for(let n=0;n<r;n++){let r=e.seed*23+n*2.39+this.random()*.93,a=e.r*(1.55+this.random()*1.97),o=e.r*(.135+.193*this.random()),s=e.x+a*Math.cos(r),c=e.y+a*(.32+Math.sin(r)),l=this.bead(0,s,c,o,Math.min(1.7,e.life*(.16+.25*this.random())));l&&(l.age=t,i-=o**3)}n.r=Math.cbrt(i)};sprinkle(e,t,n){for(this.incident.update(this.time,e,t,n,this.land),this.spawn+=t*(this.cold?860:e*(124+n*1.9));this.spawn>=1;){this.spawn--;let e=this.cold&&this.random()<.77?0:this.random()<.5?1:2,n=this.random()*(e?.425:.697)-.036,r=(this.random()-.5)*(e?1.12:1.425-.36*n),i=(.00108+this.random()**3*.00358)*(e?.82:1)*f(t);this.bead(e,r,n,i,2.4+this.random()*4.6)}this.cold=!1}splash(e,t){for(let n=0;n<4;n++)if(!(t[n]<=0))for(this.sprayCount[n]+=e*t[n];this.sprayCount[n]>=1;){this.sprayCount[n]--;let t=n<2?0:n-1,r=this.random()**1.45*(t?.36:.574)+.006,i=t?this.random()**1.41*.83-.417:(n?1:-1)*this.random()*(.691-.19*r),a=83e-5+this.random()**3*.00221;t||this.surface.deposit(i,r,a,.5*e),this.bead(t,i,r,a,.68+this.random()*2.49)}}setLoad(e){if(!e){this.force.set(0,-9.81,0);return}let{pitch:t,roll:n}=e,r=-Math.max(-14,Math.min(14,e.ay)),i=Math.max(-14,Math.min(14,e.ax)),a=-9.81*Math.cos(t)+i*Math.sin(t);this.force.set(r*Math.cos(n)-a*Math.sin(n),r*Math.sin(n)+a*Math.cos(n),9.81*Math.sin(t)+i*Math.cos(t))}move(e,t,n,r,i,a){if(e.carried)return;let o=Math.min(1,Math.max(0,(e.r-r)*475))*(.55+.58*e.seed);if(!o&&!e.vx&&!e.vy)return;let s=Math.sin(e.x*61+e.seed*48+this.time*11)*.016+Math.sin(e.y*149+e.x*99+e.seed*105)*.019,c=this.force,l,u;if(e.pane){let t=((e.pane===2?1:-1)*c.x+.53*c.y-.0067*c.z)/(1+.53**2+.0067**2);l=o*(.246*n+s+.0105*(c.z+.0067*t)),u=o*(s+.0105*1.12*(c.y-.53*t))}else{let t=.38*e.x,r=.23304*(.875*e.y+.265*e.x*e.x)-.614,i=(t*c.x+c.y+r*c.z)/(1+t*t+r*r),a=c.x-t*i,d=(c.z-r*i-.53*e.x*a)/.875;l=o*(e.x*.217*n+s+.0155*a),u=o*(.223*n+.46*s+.0155*d)}let d=Math.min(e.age,t);d<t&&(i=1-Math.exp(-17*d));let f=(l-e.vx)*i,p=(u-e.vy)*i,m=d*l-f/f0,h=d*u-p/f0;if(e.vx+=f,e.vy+=p,e.x+=m,e.y+=h,e.r<.0026)return;a&&this.streams.trace(e,m,h,this.time,d);let g=(e.x-e.anchorX)**2+(e.y-e.anchorY)**2;if(e.life>1.6&&g>(.017+.017*e.seed)**2){let t=7e-4+71e-5*this.random();this.bead(e.pane,e.anchorX,e.anchorY,t,.58+this.random()*1.08),e.anchorX=e.x,e.anchorY=e.y,e.r=Math.cbrt(e.r**3-t**3)}}shed(e){for(let t=0;t<e.length;t++){let n=e[t];if(!n.reversal)continue;let r=n.blade;this.film.lips[t].release((e,t)=>{let i=t*(.24+.32*this.random());if(i<.00118**3)return;let a=Math.min(.0044,Math.cbrt(i)),o=Math.max(0,(a-.0012)/.0032),s=this.random(),c=r.offset+.007+a+.005*s,l=r.x+e*n.lastC-c*n.lastS,u=r.y+e*n.lastS+c*n.lastC,d=this.bead(0,l,u,a,1.08+this.random()*2.12);if(!d)return;d.age=.11;let f=(.075+e*r.arc*.41)*(.4+o*.7)*(.48+s);if(d.vx=-n.lastS*f,d.vy=n.lastC*f,a<.0026)return;let p=a**3;for(let e=0;e<1+Math.floor(o*2.7);e++){let e=(this.random()-.5)*.021,t=.005+.017*this.random(),r=a*(.21+.171*this.random()),i=this.bead(0,l+e*n.lastC-t*n.lastS,u+e*n.lastS+t*n.lastC,r,.52+this.random()*1.23);i&&(i.age=.11,p-=r**3)}d.r=Math.cbrt(p)})}}wipe(e,t,n){for(let r=0;r<t.length;r++){let i=t[r];if(!i.direction)continue;let a=i.direction*(r+1),o=i.blade,s=e.age>=n?1:e.age/n;if(!i.contact(e.x,e.y,e.r,s)&&e.carried!==a)continue;let c,l=n;if(e.carried===a)c=(e.x-o.x)*i.lastC+(e.y-o.y)*i.lastS;else{i.collect(e.r);let t=Math.sqrt(Math.max(0,(e.x-o.x)**2+(e.y-o.y)**2-o.offset**2)),a=Math.atan2(e.y-o.y,e.x-o.x)-Math.atan2(o.offset,t),u=Math.min(i.previous,i.progress),d=Math.max(i.previous,i.progress),f=Math.max(u,Math.min(d,(a-o.park)/o.arc)),p=e.r>=.00235&&e.seed<.47?.48+.74*e.seed:0;if(this.film.lips[r].collect(t,p?e.r*Math.cbrt(1-p):e.r,f),!p)return!0;let m=(a-(Math.atan2(o.offset+i.direction*(.003+e.r),t)-Math.atan2(o.offset,t))-o.park)/o.arc,h=(i.progress-m)/(i.progress-i.previous);l=n*Math.min(s,Math.max(0,h)),e.r*=Math.cbrt(p),c=t}let u=.13+e.seed;c+=l*u;let d=o.offset+i.direction*(.008+e.r);if(e.x=o.x+c*i.c-d*i.s,e.y=o.y+c*i.s+d*i.c,e.anchorX=e.x,e.anchorY=e.y,e.vx=e.vy=0,e.carried=c<o.outer?a:0,!e.carried){let t=.24*o.arc*(i.progress-i.previous)/n;e.vx=u*i.c-t*(e.y-o.y),e.vy=u*i.s+t*(e.x-o.x)}return!1}return e.carried=0,!1}coalesce(e,t){let n=s0[e.pane],r=e.x*o0+n[0],i=e.y*o0+n[1],a=(e.r+d0)*o0,o=Math.floor(r-a),s=Math.floor(r+a);for(let t=Math.floor(i-a);t<=i+a;t++)for(let n=o;n<=s;n++)for(let r=this.map[t*c0+n];r>=0;r=this.drops[r].next){let t=this.drops[r],n=e.x-t.x,i=e.y-t.y;if(n*n+i*i>=(e.r+t.r)**2)continue;let a=e.r**3,o=t.r**3+a,s=a/o;return t.x+=n*s,t.y+=i*s,t.vx+=(e.vx-t.vx)*s,t.vy+=(e.vy-t.vy)*s,t.r=Math.min(d0,Math.cbrt(o)),e.life>t.life&&(t.life=e.life,t.fade=e.fade),t.age=Math.max(t.age,e.age),t.carried||=e.carried,!0}let c=Math.floor(r)+Math.floor(i)*c0;return e.next=this.map[c],this.map[c]=t,!1}defer(e,t){this.pending+=e,this.cover+=(t-this.cover)*(this.cold?1:1-Math.exp(-e*(t>this.cover?3.5:1.16))),!t&&this.cover<.002&&(this.cover=0)}update(e,t,n,r,i=!0,a,o,s=!1){if(!e&&!this.pending&&!this.cold)return;this.defer(e,t),e=this.pending,this.pending=0,this.time+=e;let c=!s&&t>.085?t:0;if(this.setLoad(o),(c||this.dynamic||a?.[0]||a?.[1])&&this.surface.update(e,n,this.force,r),a&&this.splash(e,a),!c&&!this.dynamic&&!this.film.loaded){this.cold=!1;return}r&&this.shed(r);let l=this.count,u=Math.abs(n);this.sprinkle(e,c,u);for(let t=l;t<this.count;t++)this.drops[t].pane||(this.drops[t].age-=e);this.map.fill(-1);let d=Math.min(3.55,u*u/990),f=1-Math.exp(-e*f0),p=n<0?-d:d,m=.00218-23e-5*d-11e-5*Math.min(1,Math.hypot(this.force.x,this.force.z)/9.81),h=0;for(let t=0;t<this.count;t++){let n=this.drops[t];n.life-=e,n.age+=e;let a=n.carried>0&&r?.[n.carried-1];if(a&&a.reversal){let e=a.blade.arc*(.06+.81*n.seed);n.vx=-e*(n.y-a.blade.y),n.vy=e*(n.x-a.blade.x),n.carried=0}this.move(n,e,p,m,f,i);let o=!n.pane&&r&&this.wipe(n,r,e);r||(n.carried=0),!(n.pane?n.y<-.062||n.y>.395||Math.abs(n.x)>.59:n.y<-.048||n.y>.696||Math.abs(n.x)>.735-.176*n.y)&&!o&&n.life>0&&!this.coalesce(n,t)?!n.carried&&!n.pane&&n.x>-.54&&n.x<-.125&&n.y>.12&&n.y<.35&&(h+=(n.r*Math.min(1,n.life*n.fade))**2):(this.drops[t]=this.drops[--this.count],this.drops[this.count]=n,t--)}this.obscured=h*Math.PI/.09545,this.streams.update(this.time,r),this.film.update(e,this.count||c||this.film.loaded?r:null,this.cover,u)}impacts(e){let t=0;for(let n=-this.incident.recent;n<this.incident.count;n++){let r=this.incident.get(n);e[t++]=r.x,e[t++]=r.y,e[t++]=r.r,e[t++]=r.seed,e[t++]=this.time-r.time,e[t++]=0,e[t++]=0,e[t++]=n<0?-1:0}for(let n=0;n<this.count&&t<e.length;n++){let r=this.drops[n];e[t++]=r.x,e[t++]=r.y,e[t++]=r.r*Math.min(1,r.life*r.fade),e[t++]=r.seed,e[t++]=r.carried?1:r.age,e[t++]=r.vx,e[t++]=r.vy,e[t++]=r.pane}return t/8}get dynamic(){return this.incident.count+this.incident.recent>0||this.count>0||this.film.remaining>0||this.streams.count>0||this.surface.remaining>0}get wet(){return this.dynamic||this.cover>0}},m0=`
  vec3 surfacePoint(vec2 p,float pane){
    if(pane>.5){
      float y=1.+p.y/1.12;
      return vec3((pane>1.5?1.:-1.)*(1.305-.53*y+.0067*p.x),y,p.x);
    }
    float t=.875*p.y+.265*p.x*p.x;
    return vec3(p.x,1.020+.614*t-.190*p.x*p.x-.11652*t*t,t-.900);
  }
`,h0=class{data=new he(new Float32Array(73728),8);viewport=new ae;mesh;constructor(e){let t=new re;this.data.setUsage(rt),t.setAttribute(`ends`,new oe(this.data,4,0)),t.setAttribute(`state`,new oe(this.data,4,4)),t.setAttribute(`position`,new E([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,2,3,0]);let n=new k({uniforms:{viewportSize:{value:this.viewport}},depthTest:!1,depthWrite:!1,transparent:!0,side:2,blending:5,blendSrc:201,blendDst:201,vertexShader:`
        attribute vec4 ends,state;
        uniform vec2 viewportSize;
        varying vec4 vLine;
        varying vec4 vLens;
        ${m0}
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
        }`});n.forceSinglePass=!0,this.mesh=new mt(t,n),this.mesh.frustumCulled=!1,e.add(this.mesh)}update(e,t,n,r,i){let a=i>0?e.count:0;return this.mesh.visible=a>0,a?(this.viewport.set(n,r),e.vertices(this.data.array,t),this.data.clearUpdateRanges(),this.data.addUpdateRange(0,a*8),this.data.needsUpdate=!0,this.mesh.geometry.instanceCount=a,!0):!1}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},g0=class{target=new x(1,1,{type:ue,depthBuffer:!1});geometry=new re;particles=new he(new Float32Array(u0),8);material;mesh;scene=new xt;threads=new h0(this.scene);uniforms={uStrikes:{value:this.target.texture},uStriking:{value:!1}};constructor(){let e=this.geometry;this.particles.setUsage(rt),e.setAttribute(`landing`,new oe(this.particles,4,0)),e.setAttribute(`motion`,new oe(this.particles,4,4)),e.setAttribute(`position`,new E([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,2,3,0]),this.material=new k({uniforms:{uFlow:{value:new T},uSky:{value:new we},uDrift:{value:new ae}},depthTest:!1,depthWrite:!1,transparent:!0,side:2,blending:5,blendSrc:201,blendDst:201,vertexShader:`
        attribute vec4 landing;
        attribute vec4 motion;
        uniform vec3 uFlow;
        uniform mat3 uSky;
        uniform vec2 uDrift;
        varying vec4 vImpact;
        varying vec2 vUv;
        varying vec4 vBasis;
        varying vec2 vSlide;
        ${m0}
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
            float fade=smoothstep(-${a1},-${a1}+.038,age)*(1.-smoothstep(1.6,4.2,b.w));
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
        }`}),this.material.forceSinglePass=!0,this.mesh=new mt(e,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}flow(e,t,n){this.material.uniforms.uSky.value.setFromMatrix4(e),this.material.uniforms.uDrift.value.set(t,n)}render(e,t,n,r,i,a){let o=n.dynamic?n.impacts(this.particles.array):0,s=Math.min(a,[544,768,1080,1280,1620][i]),c=Math.round(s*t.aspect),l=this.threads.update(n.streams,n.time,c,s,i);if(this.uniforms.uStriking.value=o>0||l,!o&&!l)return;this.target.setSize(c,s),this.mesh.visible=o>0,this.geometry.instanceCount=o,this.particles.clearUpdateRanges(),o&&this.particles.addUpdateRange(0,o*8),this.particles.needsUpdate=o>0,this.material.uniforms.uFlow.value.set(r,t.aspect,s);let u=e.getRenderTarget();try{e.setRenderTarget(this.target),e.render(this.scene,t)}finally{e.setRenderTarget(u)}}dispose(){this.geometry.dispose(),this.material.dispose(),this.target.dispose(),this.threads.dispose()}},_0=6144,v0=(_0+576)*8,y0=class{incident=new l1(!0);patches=[];time=0;count=0;obscured=0;get active(){return this.count>0||this.incident.count>0}reset(){this.time=this.count=this.obscured=0,this.incident.reset()}land=(e,t)=>{if(this.count===_0)return;let n=this.patches[this.count++]??={};n.x=e.x,n.y=e.y,n.r=e.r,n.seed=e.seed,n.age=t,n.carried=n.along=n.height=n.vx=n.vy=0,n.bank=!1;let r=Math.max(z(.45,.65,Math.abs(e.x)),z(.41,.6,e.y));n.life=1,n.thaw=1/((e.life*.57+226*e.r)*(1+1.18*r))};sweep(e,t,n,r){for(let i=0;i<t.length;i++){let a=t[i],o=a.blade;if(!a.direction)continue;let s=(i+1)*a.direction;if(e.carried&&e.carried!==s){if(Math.abs(e.carried)!==i+1)continue;e.carried=0,e.bank=!0;let t=z(-.76,.91,Math.sin(e.along*167)+.65*Math.sin(e.along*79+1.6)),n=(.011+.16*t*t)*(.45+.93*e.seed);e.vx=-a.lastS*n,e.vy=a.lastC*n-.075*t,e.thaw=Math.max(.11,e.thaw*(.81+1.8*t+.52*(1-e.seed)));return}let c=n;if(!e.carried){if(!a.contact(e.x,e.y,.46*e.r,Math.min(1,e.age/n)))continue;let t=e.x-o.x,l=e.y-o.y;e.along=Math.sqrt(Math.max(0,t*t+l*l-o.offset*o.offset));let u=(Math.atan2(l,t)-Math.atan2(o.offset,e.along)-o.park)/o.arc,d=R(u,Math.min(a.previous,a.progress),Math.max(a.previous,a.progress));c=n*(a.progress-d)/(a.progress-a.previous),r.film.lips[i].collect(e.along,Math.min(.0033,e.r*.23)*e.life,d),e.carried=s,e.height=1,e.bank=!1,e.r*=.86}let l=(a.progress-a.previous)*o.arc/n;e.along+=c*(.007*e.along*l*l*(.42+e.seed)-.012*a.s);let u=o.offset+a.direction*(.006+e.r*(.7+e.seed)+.009*e.seed*e.seed);if(e.x=o.x+e.along*a.c-u*a.s,e.y=o.y+e.along*a.s+u*a.c,e.along>o.outer||e.along<o.inner||!a.progress){if(e.along>o.outer){let t=.003+.016*e.seed;e.x+=t*a.c,e.y+=t*a.s}e.carried=0,e.bank=!0,e.thaw=Math.max(.097,e.thaw*(a.progress?.78:1.75))}return}}update(e,t,n,r,i,a=!1){if(e<=0)return;this.time+=e;let o=this.count,s=1-Math.exp(-e*5.7);this.incident.update(this.time,e,t,Math.abs(n),this.land);let c=0,l=a?1.48:t===0?.12:32e-5*Math.abs(n);for(let t=this.count-1;t>=0;t--){let n=this.patches[t],a=t<o?e:n.age;t<o&&(n.age+=e);let u=n.life;n.life-=a*(n.thaw+l),n.bank&&(n.x+=n.vx*s/5.7,n.y+=n.vy*s/5.7,n.vx*=1-s,n.vy*=1-s,n.height+=(.39-n.height)*s),!n.carried&&n.life<.38&&u>=.38&&n.r>.0046&&i.melt(n.x,n.y-.29*n.r,Math.min(.0037,.29*n.r),n.seed),n.life<=0?(this.patches[t]=this.patches[--this.count],this.patches[this.count]=n):(r&&this.sweep(n,r,e,i),!n.carried&&n.x>-.54&&n.x<-.125&&n.y>.12&&n.y<.35&&(c+=n.r*n.r*z(0,.66,n.life)))}this.obscured=c*Math.PI/.09545}instances(e){let t=0;for(let n=0;n<this.incident.count;n++){let r=this.incident.get(n);e[t++]=r.x,e[t++]=r.y,e[t++]=r.r,e[t++]=r.seed,e[t++]=this.time-r.time,e[t++]=1,e[t++]=0,e[t++]=0}for(let n=0;n<this.count;n++){let r=this.patches[n];e[t++]=r.x,e[t++]=r.y,e[t++]=r.r,e[t++]=r.seed,e[t++]=r.age,e[t++]=r.life,e[t++]=r.height,e[t++]=+r.bank}return t/8}},b0={blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201},x0=class{target=new x(1,1,{depthBuffer:!1});scene=new xt;geometry=new re;particles=new he(new Float32Array(v0),8);material=new k({uniforms:{uSky:{value:new we},uMotion:{value:new T},uPixel:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,side:2,...b0,vertexShader:`
      attribute vec4 patchPoint,thaw;
      uniform mat3 uSky;
      uniform vec3 uMotion;
      uniform float uPixel;
      varying vec2 vUV;
      varying vec4 vState;
      ${m0}
      void main(){
        float x=patchPoint.x,r=patchPoint.z,seed=patchPoint.w,age=thaw.x;
        vec3 p=surfacePoint(patchPoint.xy,0.);
        float t=p.z+.9;
        vec3 up=vec3(0.,.614-.23304*t,1.);
        vec3 along=vec3(1.,-.38*x,0.)+up*.53*x;
        float packedSnow=thaw.z;
        float melt=smoothstep(.0,.68,thaw.y);
        vec4 centre=modelViewMatrix*vec4(p,1.);
        vUV=position.xy;
        vState=vec4(seed,melt,packedSnow,0.);
        if(age<0.){
          // Project the relative velocity over a short shutter. The last
          // point of the airborne trace is exactly the centre of the splat.
          vec3 wind=vec3(.39+.46*seed,-.57-62.*r,-.31+.46*seed);
          vec3 vel=uSky*wind+vec3(-uMotion.y,0.,uMotion.x);
          vel.xz+=uMotion.z*vec2(p.z,-p.x);
          centre.xyz+=mat3(modelViewMatrix)*vel*age;
          vec3 path=mat3(modelViewMatrix)*vel*(.0018+.001*seed);
          vec2 stretch=path.xy-path.z*centre.xy/min(-.04,centre.z);
          vec2 dir=normalize(stretch+vec2(.00001));
          float width=max(-centre.z*uPixel*1.6,.002+r*1.32);
          centre.xy+=position.y*(stretch+dir*width)+position.x*vec2(-dir.y,dir.x)*width;
          vState.w=smoothstep(-${a1},-.074,age)*(1.-smoothstep(1.45,3.,-centre.z));
          vState.w*=width/(width+.59*length(stretch))*(.2+43.*r);
          vState.y=-1.;
        }else{
          // Wet snow spreads on impact, then its ice core shrinks while a
          // translucent collar of meltwater outlasts it on the pane.
          float size=r*(.71+.38*smoothstep(0.,.048,age)+.11*packedSnow-.21*thaw.w*(1.-packedSnow));
          float extent=size*1.59+.0007-.57*centre.z*uPixel;
          float angle=seed*54.;
          vec2 axis=vec2(cos(angle),sin(angle));
          vUV=mat2(axis,vec2(-axis.y,axis.x))*position.xy*extent/max(.0001,size);
          vec2 delta=position.xy*extent;
          // The pile on the moving rubber stands proud of the pane. Its
          // height matters most at a grazing angle on the leading stroke.
          vec3 normal=normalize(vec3(.38*x,1.,-.614+.23304*t));
          float height=packedSnow*(.005+.008*seed+.46*r)*melt;
          vec3 offset=along*delta.x+up*(delta.y*.875-.21*r*(1.-melt));
          centre.xyz+=mat3(modelViewMatrix)*(offset+normal*height);
        }
        gl_Position=projectionMatrix*centre;
        if(centre.z>-.035)gl_Position=vec4(0.,0.,2.,1.);
      }`,fragmentShader:`
      varying vec2 vUV;
      varying vec4 vState;
      void main(){
        if(vState.y<0.){
          gl_FragColor=vec4(0.,0.,vState.w*exp(-3.64*dot(vUV,vUV)),0.);
          return;
        }
        float seed=vState.x,melt=vState.y,bank=vState.z;
        // Irregular, asymmetrical lobes rather than perfect white discs.
        vec2 p=vUV;
        p.x+=.39*(seed-.5)*p.y;
        p.y*=.82+.52*seed;
        vec2 q=vec2(p.x*p.x-p.y*p.y,2.*p.x*p.y);
        float indent=dot(q,vec2(.48-seed,.29))*.27;
        float lobe=sin(p.x*6.+seed*47.)*cos(p.y*5.1-seed*32.);
        float d=length(p)+indent+.21*lobe+.09*sin(11.*(p.y+p.x)+33.*seed);
        float aa=clamp(.14+.46*fwidth(d),.22,.71);
        float core=.33+.59*melt;
        float grain=.79+.35*lobe+.15*sin(19.*p.y+10.*p.x+seed*84.);
        float ice=(1.-smoothstep(core-aa,core+aa,d))*melt*(.41+.34*seed+.19*bank)*grain;
        float wet=(1.-smoothstep(.73-aa,1.14+aa,d))*min(1.,melt*3.6);
        float edge=1.-smoothstep(1.34,1.58,length(vUV));
        gl_FragColor=vec4(ice,wet*.48,0.,0.)*edge;
      }`});constructor(){let e=this.geometry;this.particles.setUsage(rt),e.setAttribute(`patchPoint`,new oe(this.particles,4,0)),e.setAttribute(`thaw`,new oe(this.particles,4,4)),e.setAttribute(`position`,new E([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,2,3,0]),this.material.forceSinglePass=!0;let t=new mt(e,this.material);t.frustumCulled=!1,this.scene.add(t)}flow(e,t,n,r){this.material.uniforms.uSky.value.setFromMatrix4(e),this.material.uniforms.uMotion.value.set(t,n,r)}render(e,t,n,r,i){let a=Math.min(Math.round(r*.81),[416,552,814,972,1188][i]);this.target.setSize(Math.round(a*t.aspect),a);let o=n.instances(this.particles.array);this.geometry.instanceCount=o,this.particles.clearUpdateRanges(),this.particles.addUpdateRange(0,o*8),this.particles.needsUpdate=!0,this.material.uniforms.uPixel.value=2/(a*t.projectionMatrix.elements[5]);let s=e.getRenderTarget();try{e.setRenderTarget(this.target),e.render(this.scene,t)}finally{e.setRenderTarget(s)}return this.target.texture}dispose(){this.geometry.dispose(),this.material.dispose(),this.target.dispose()}};function S0(){let e=new Uint8Array(1048576),t=ea(0xe4c19b2);function n(t,n,r,i){let a=4*((n&511)*512+(t&511))+r;e[a]=Math.max(e[a],Math.min(255,i*255))}for(let e=0;e<5420;e++){let e=t()*512,r=t()*512,i=.45+3.89*t()**6,a=(.19+.81*t()**1.8)/(1+.185*i),o=.75+.63*t();for(let t=Math.floor(r-i*o-1);t<r+i*o+1;t++)for(let s=Math.floor(e-i-1);s<e+i+1;s++){let c=Math.hypot((t-r)/o,s-e),l=Math.max(0,1-Math.abs(c-i)*.88),u=i<1.6?Math.max(0,1-c/(i+1)):.52*l+.43*Math.max(0,1-(c/i)**4);n(s,t,0,a*u)}}for(let e=0;e<370;e++){let r=t()*512,i=t()*512,a=11+t()**2*254,o=(.38+.62*t())**3;for(let s=0;s<a;s++){let c=r+.35*Math.sin(s*.06+e),l=Math.floor(c),u=o*Math.min(1,8*s/a,7*(1-s/a))*(.39+.61*t());n(l,i+s,1,u*(1-(c-l))),n(l+1,i+s,1,u*(c-l))}}let r=new Float32Array(262144);for(let e=0;e<21500;e++){let e=t()*512,n=t()*512,i=1.36+6*t()**3,a=1/(i*i),o=(.21+.79*t())*i;for(let t=Math.ceil(n-i);t<=n+i;t++){let s=1-(t-n)**2*a;for(let n=Math.ceil(e-i);n<=e+i;n++){let i=Math.max(0,s-(n-e)**2*a);r[(t&511)*512+(n&511)]+=o*i*i}}}for(let t=0;t<262144;t++){let n=t&511,i=Math.floor(t/512),a=r[i*512+(n+1&511)]-r[i*512+(n-1&511)],o=r[(i+1&511)*512+n]-r[(i-1&511)*512+n],s=76/Math.sqrt(1+.36*(a*a+o*o));e[t*4+2]=Math.round(128+s*a),e[t*4+3]=Math.round(128+s*o)}let i=new Ct(e,512,512,de);return i.name=`Laminated glass / dried beads and wiper marks`,i.wrapS=i.wrapT=gt,i.magFilter=yt,i.minFilter=_t,i.generateMipmaps=!0,i.needsUpdate=!0,i}var C0=class{blades;lighting=new i1;impact=new g0;snow;layer;water=new p0;pose=new we;eye=new T;rays=new we;glassView=new we;state=new D;sensing=!1;poseDirty=!1;intermittent=!1;uniforms={...this.lighting.uniforms,...this.impact.uniforms,uGlassEye:{value:this.eye},uGlassRays:{value:this.rays},uGlassView:{value:this.glassView},uGlassState:{value:this.state},uGlaze:{value:S0()},uSurfaceFlow:{value:this.water.surface.flow},uSurfaceWater:{value:this.water.surface.texture},uWetSweep:{value:this.water.film.texture},uGlassDynamic:{value:!1},uSnowLayer:{value:null},uSnowNight:{value:-1},uBladeTravel:{value:0},uGlassTime:{value:0}};constructor(e){this.blades=new _1(e),this.uniforms.uBladeA={value:this.blades.sweeps[0].edge},this.uniforms.uBladeB={value:this.blades.sweeps[1].edge}}get wiper(){return this.blades.position}reset(){this.sensing=this.poseDirty=this.intermittent=!1,this.blades.reset(),this.uniforms.uBladeTravel.value=0,this.impact.uniforms.uStriking.value=!1,this.water.reset(),this.snow?.reset(),this.uniforms.uSnowNight.value=-1,this.state.x=0,this.uniforms.uGlassDynamic.value=!1,this.uniforms.uGlassTime.value=0}update(e,t,n,r,i,a,o,s,u=!1,d=!1){e=Math.max(0,Math.min(.2,e)),r=Math.min(c,Math.max(0,r));let f=Math.max(-110,Math.min(110,a)),p=Math.max(1,Math.ceil(e*30)),m=e/p,h=r>l;d&&!this.snow&&(this.snow=new y0);let g=this.snow;this.sensing=i&&(this.sensing||h),h?this.intermittent=r<=p1:this.water.wet||(this.intermittent=!1);let _=u&&!this.intermittent;for(let e=0;e<p;e++){let e=g?.obscured??0,t=i&&(!this.sensing||h||this.water.cover>.43||e>.028),a=this.blades.update(m,t,r,this.water.obscured+.077*e,!0);this.poseDirty||=a;let c=this.water.pending+m,l=a&&(this.wiper===0||this.wiper>.98&&this.blades.rate>0);if(_&&!l&&c<1/15-1e-8&&this.water.time>0){this.water.defer(m,r);continue}let u=this.blades.contact(c);g&&(d||g.active)&&g.update(c,d?r:0,f,u,this.water,!d),this.water.update(m,r,f,u,n>0,o,s,d)}if(u)return;this.poseDirty&&=(this.blades.pose(),!1),this.uniforms.uBladeTravel.value=this.blades.rate*e,this.state.set(this.water.wet?this.water.cover+.001:0,f,n,1/t.aspect),this.uniforms.uGlassDynamic.value=this.water.dynamic,this.uniforms.uGlassTime.value=this.water.time,t.updateWorldMatrix(!0,!1);let v=t.projectionMatrix.elements;this.eye.setFromMatrixPosition(t.matrixWorld),this.pose.set(1/v[0],0,v[8]/v[0],0,1/v[5],v[9]/v[5],0,0,-1),this.rays.setFromMatrix4(t.matrixWorld).multiply(this.pose),this.glassView.copy(this.rays).invert()}illuminate(e,t,n,r,i=1){let a=this.snow?.active;this.uniforms.uSnowNight.value=a?i:-1,(this.water.dynamic||a)&&(a&&(this.layer??=new x0,this.layer.flow(t,this.state.y,n,r)),(this.state.z>0||a)&&this.lighting.update(e,t),this.impact.flow(t,n,r))}expose(e,t,n){this.snow?.active&&this.layer&&(this.uniforms.uSnowLayer.value=this.layer.render(e,t,this.snow,n,this.state.z)),this.water.surface.upload(),this.impact.render(e,t,this.water,this.state.y,this.state.z,n)}dispose(){this.impact.dispose(),this.layer?.dispose(),this.blades.dispose(),this.water.film.texture.dispose(),this.water.surface.texture.dispose(),this.uniforms.uGlaze.value.dispose()}},w0=24800,T0=Math.ceil(w0*c),E0=class{geo=new re;material;mesh;position=NaN;shelter=NaN;light=new j;rows=Array.from({length:6},()=>new T);colors=Array.from({length:3},()=>new T);uniforms={uDistribution:{value:new ae},uFlow:{value:new T},uRain:{value:new D},uSnow:{value:!1},uPixelHeight:{value:0},uSource:{value:this.rows},uTone:{value:this.colors},uAlong:{value:new T},uCover:{value:new D}};constructor(e,t){let n=this.geo,r=ea(379512),i=new Float32Array(T0*4);for(let e=0;e<i.length;e++)i[e]=r();n.setIndex([0,1,2,2,3,0]),n.setAttribute(`position`,new E([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setAttribute(`drop`,new O(i,4)),this.material=new k({uniforms:{...this.uniforms,...t.uniforms},transparent:!0,...b0,depthWrite:!1,side:2,vertexShader:w_+`
        attribute vec4 drop;
        uniform vec3 uFlow,uSource[6],uTone[3];
        uniform vec4 uRain,uCover;
        uniform vec3 uAlong;
        uniform float uPixelHeight;
        uniform bool uSnow;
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
          float t=uRain.x, size=drop.w*drop.w*(uSnow?1.:uDistribution.y);
          vec3 fall=vec3(1.13+.84*drop.x,-5.2-3.7*size,-.74+.54*drop.y);
          vec3 drift=vec3(0.);
          if(uSnow){
            // Wind works in world coordinates. Moving the car changes the
            // projected streak, never the velocity of the weather itself.
            float phase=t*(1.22+drop.x*.81)+6.2832*drop.z;
            float sway=t*.68+drop.y*5.1;
            fall=vec3(.39+.46*drop.z,-.57-.95*size,-.31+.46*drop.y);
            drift=vec3(.165*sin(phase)+.44*sin(sway),.048*sin(phase*.83),.2*cos(phase));
          }
          bool closeRange=gl_InstanceID%3==0;
          vec3 domain=closeRange?vec3(17.,8.,17.):vec3(45.,12.,45.);
          if(uSnow)domain=closeRange?vec3(19.,9.,19.):vec3(54.,14.,54.);
          float edge=domain.x*.5;
          vec3 origin=vec3(edge,2.,edge);
          vec3 delta=mod(drop.xyz*domain+fall*t+drift-cameraPosition+origin,domain)-origin;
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
          float span=uSnow?.0013+.0015*drop.x:.007+.0043*drop.x;
          vec3 v=mat3(viewMatrix)*shift*span;
          vec2 offset=v.xy-v.z*view.xy/view.z;
          vec2 side=normalize(vec2(-offset.y,offset.x)+vec2(.0001));
          float pixel=abs(view.z)*uPixelHeight/projectionMatrix[1][1];
          float width=clamp(.00161+.00138*size,pixel*(.86+.25*size),pixel*1.69);
          vec3 p=view+position.y*v*.5;
          if(uSnow){
            width=clamp(.008+.029*size,pixel*(1.69+.67*size),pixel*9.);
            p.xy+=vec2(side.y,-side.x)*position.y*width;
          }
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
          if(uSnow){
            float scatter=(.65+1.5*size)/(1.+pixel*26.);
            float stretch=width/(width+.17*length(offset));
            vec3 frost=vec3(.26,.32,.412)+light*2.15;
            vLight=min(vec3(2.42),frost*weight*scatter*stretch);
          }
          vUV=position.xy;
          gl_Position=projectionMatrix*vec4(p,1.);
        }`,fragmentShader:`
        centroid varying vec2 vUV;
        varying vec3 vLight;
        uniform bool uSnow;
        void main(){
          // A distant streak can cover just one MSAA sample. The pixel
          // centre may be outside it, beyond the zero of the light profile.
          float y=clamp(vUV.y,-1.,1.);
          float profile=exp(-3.4*vUV.x*vUV.x)*(1.-y*y)*(.9+.28*y);
          if(uSnow)profile=exp(-3.55*dot(vUV,vUV));
          gl_FragColor=vec4(vLight*profile,1.);
        }`}),this.material.forceSinglePass=!0,this.mesh=new mt(n,this.material),this.mesh.frustumCulled=!1,this.mesh.name=`Дождь`,this.mesh.renderOrder=7,e.add(this.mesh)}updateShelter(e,t){let n=Math.round(e/18)*18,r=this.uniforms;if(n!==this.shelter){this.shelter=n;let{yaw:e}=V(n,0);r.uAlong.value.set(Math.sin(e),-Math.cos(e),0);let t=r.uCover.value.set(80,80,80,80),i=!1,a=0;for(let e=-36;e<=37;e++){let r=e<37&&!!(tr(n+e)||Cr(n+e));if(r!==i){if(t.setComponent(a++,e-.5),a===4)break;i=r}}}let i=e-n,a=r.uCover.value;return r.uAlong.value.z=i,(i-t<a.x||i+t>a.y)&&(i-t<a.z||i+t>a.w)}update(e,t,n,r,i,a,o,s,c,l=0,u=!1){let d=this.uniforms;if(d.uSnow.value=u,u&&(t=Math.min(.91,t*3.24)),this.mesh.visible=t>.002&&(u||r>0)&&this.updateShelter(e,u?27:23),!this.mesh.visible)return;let p=r===0?4100:r===1?8500:r===2?16400:w0;this.geo.instanceCount=Math.min(T0,Math.ceil(p*(t<1?Math.min(1,t/.92):t))),d.uDistribution.value.set(1/p,f(t)),d.uRain.value.set(d.uRain.value.x+c,t,n,o),d.uPixelHeight.value=2/i;let m=a.uniforms.uBeamView.value.elements;d.uFlow.value.set(m[0]*l-m[2]*s,m[4]*l-m[6]*s,m[8]*l-m[10]*s);let h=Math.round(e/36)*36;if(h!==this.position){this.position=h;for(let e=0;e<3;e++){let t=h+(e-1)*36,n=V(t,na(t,-1)),r=V(t,na(t,1));this.rows[e*2].set(n.x,n.y+9,n.z),this.rows[e*2+1].set(r.x,r.y+9,r.z),this.light.setHex(hi(t,!1)),this.colors[e].set(this.light.r,this.light.g,this.light.b)}}}dispose(){this.mesh.removeFromParent(),this.geo.dispose(),this.material.dispose()}},ev=6,tv=class{target=new x(1,1,{type:ue,generateMipmaps:!0,minFilter:_t});previous=this.target.clone();projection=new A;preceding=new A;view={value:this.projection};oldView={value:this.preceding};texture={value:this.target.texture};oldTexture={value:this.previous.texture};blend=!1;lens=new me;right=new T;up=new T;centre=new T;normal=new T;basis=new A;offset=new T;last=-1/0;sign=0;constructor(){this.lens.layers.set(ev)}draw(e,t,n,r,i,a){let{centre:o,normal:s,lens:c,right:l,up:u,offset:d,target:f}=this;if(r)s.set(r,.53,-.0067),o.set(r*.69444,1.152,0);else{let e=.32;s.set(0,1,.23304*e-.614),o.set(0,1.21648-.11652*e*e,-.5800000000000001)}s.normalize(),l.set(0,1,0).cross(s).normalize(),u.crossVectors(s,l),d.subVectors(o,n);let p=d.dot(s);if(p<.025)return;let m=r?.603:.843,h=r?.263:.455,g=l.dot(d),_=u.dot(d);c.position.copy(n).addScaledVector(s,2*p),c.quaternion.setFromRotationMatrix(this.basis.makeBasis(l,u,s)),c.projectionMatrix.makePerspective(g-m,g+m,_+h,_-h,p,3.8),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),c.updateMatrixWorld(),this.blend=r===this.sign&&a-this.last<.21&&f.width===i,this.preceding.copy(this.projection),this.projection.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),f.setSize(i,Math.round(i*h/m));let v=e.getRenderTarget();try{e.setRenderTarget(f),e.render(t,c),this.texture.value=f.texture,this.oldTexture.value=this.previous.texture,this.target=this.previous,this.previous=f,this.last=a,this.sign=r}finally{e.setRenderTarget(v)}}fraction(e,t){return this.blend?R((e-this.last)*t):1}dispose(){this.target.dispose(),this.previous.dispose()}},nv=class{front=new tv;door=new tv;weights=new ae;mix=new ae;uniforms={uFascia:this.front.texture,uWindow:this.door.texture,uFasciaView:this.front.view,uWindowView:this.door.view,uOldFascia:this.front.oldTexture,uOldWindow:this.door.oldTexture,uOldFasciaView:this.front.oldView,uOldWindowView:this.door.oldView,uReflection:{value:this.weights},uReflectionMix:{value:this.mix}};select(e){for(let t of e)t.traverse(e=>{e instanceof _e&&e.layers.enable(ev),e instanceof mt&&(e.geometry.boundingSphere||e.geometry.computeBoundingSphere(),e.geometry.boundingSphere.radius>.061&&e.layers.enable(ev))})}reset(){this.front.last=this.door.last=-1/0}update(e,t,n,r,i,a){let{front:o,door:s,weights:c}=this;if(r<2||a){c.set(0,0);return}let l=-n.rotation.y,u=n.position,d=l>.344?1:-1,f=Math.atan(n.aspect*Math.tan(n.fov*Math.PI/360)),p=1-z(.62,.95,Math.abs(l)-f),m=z(.56,.94,f+d*l-(d>0?.55:0))*z(.006,.16,Math.abs(l-.344)),h=[0,0,320,416,512][r],g=i-o.last+1e-4,_=i-s.last+1e-4,v=r===4?30:r===3?20:15,y=m<.65?v*.5:v,b=m>.005&&(s.sign!==d||_>=1/y);p>.005&&g>=1/v&&(!b||g>=_)?o.draw(e,t,u,0,h,i):b&&s.draw(e,t,u,d,h,i),this.mix.set(o.fraction(i,v),s.fraction(i,y)),c.set(Number.isFinite(o.last)?p:0,s.sign===d&&Number.isFinite(s.last)?d*m:0)}dispose(){this.front.dispose(),this.door.dispose()}},[rv,iv]=m1;function av(e){return`vec2(${-Math.sin(e.park+e.arc)},${Math.cos(e.park+e.arc)})`}var ov=`
  uniform vec3 uGlassEye;
  uniform mat3 uGlassRays;
  uniform vec4 uGlassState;
  uniform sampler2D uGlaze;
  uniform sampler2D uSnowLayer;
  uniform float uSnowNight;
  vec4 snowSheet=vec4(0.);
  vec2 snowBend=vec2(0.);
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
    vec2 st=${t0};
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
    vec4 a=sampleSweep(left,vec3(${rv.inner},${rv.outer},${rv.offset}),vec2(${rv.park},${rv.arc}),0.,l);
    vec4 b=sampleSweep(right,vec3(${iv.inner},${iv.outer},${iv.offset}),vec2(${iv.park},${iv.arc}),.5,r);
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
    residualBlur=max(residualBlur,min(1.,haze));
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
  // Sample the merged depth of the snow after projecting it onto the
  // pane. Sub-flake grain follows the glass, even during a shoulder check.
  void snowLight(vec2 uv,vec2 at,vec3 p){
    vec3 sheet=textureLod(uSnowLayer,uv,0.).rgb;
    if(max(sheet.r,max(sheet.g,sheet.b))<.003)return;
    vec2 frost=textureLod(uGlaze,at*vec2(4.86,3.04),.88).ba-.502;
    vec2 pitch=1.28/vec2(textureSize(uSnowLayer,0));
    vec2 dx=vec2(pitch.x,0.),dy=vec2(0.,pitch.y);
    vec2 h=textureLod(uSnowLayer,uv+dx,0.).rg-textureLod(uSnowLayer,uv-dx,0.).rg;
    vec2 v=textureLod(uSnowLayer,uv+dy,0.).rg-textureLod(uSnowLayer,uv-dy,0.).rg;
    float grain=clamp(.96+.29*h.x-.32*v.x+dot(frost,vec2(.33,-.25)),.48,1.36);
    float ice=smoothstep(.025,.997,sheet.r*(.88+.23*grain));
    float wet=clamp(sheet.g-ice*.31,0.,.79);
    // A thawing rim refracts the road, particularly where a crystal
    // breaks a headlamp or a sign into several small highlights.
    snowBend=vec2(uGlassState.w,1.)*(vec2(h.y,v.y)+frost*wet*.38)*.0083;
    residualBlur=max(residualBlur,min(.9,wet*.72+ice*.71));
    vec3 light=mix(vec3(.441,.493,.58),vec3(.137,.175,.239),uSnowNight);
    for(int i=0;i<3;i++){
      if(uDropTone[i].g<=0.)continue;
      vec3 a=uDropBulb[i*2]-p,b=uDropBulb[i*2+1]-p;
      light+=uDropTone[i]*(10./(24.+dot(a,a))+10./(24.+dot(b,b)));
    }
    snowSheet=vec4(light*(ice*grain+.143*wet+sheet.b*1.98),ice*.899+wet*.17);
  }

  vec3 wetGlass(vec2 uv){
    if(uSnowNight<0.&&uGlassState.z<2.&&uGlassState.x<=0.&&uReflection.x+abs(uReflection.y)<.001)return vec3(0.);
    vec3 ray=uGlassRays*vec3(uv*2.-1.,1.);
    vec3 eye=uGlassEye;
    float hit=frontGlass(ray,eye);
    vec3 p=eye+ray*hit;
    vec2 at=vec2(p.x,(p.z+.900-.265*p.x*p.x)/.875);
    vec3 n=vec3(.38*p.x,1.,.23304*(p.z+.9)-.614);
    vec2 origin=vec2(${s0[0]});
    bool side=hit<=0.||at.y<-.042||at.y>.691||abs(at.x)>.71-.186*at.y;
    if(side){
      n=vec3(sign(ray.x),.53,-.0067);
      hit=(1.305-dot(eye,n))/max(.001,dot(ray,n));
      p=eye+ray*hit;
      if(p.z<-.538+max(0.,p.y-1.09)*1.9||p.z>.54||p.y<.965+.06*p.z||p.y>1.327)
        return vec3(0.);
      at=vec2(p.z,1.12*(p.y-1.));
      origin=ray.x<0.?vec2(${s0[1]}):vec2(${s0[2]});
    }

    cabinReflection=glassReturn(ray,p,n,side);
    vec2 left=at-vec2(${rv.x},${rv.y});
    vec2 right=at-vec2(${iv.x},${iv.y});
    float leftEdge=max(length(left)-${rv.outer},dot(left,${av(rv)})-${rv.offset});
    float rightEdge=max(length(right)-${iv.outer},dot(right,${av(iv)})-${iv.offset});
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
    if(!side&&uSnowNight>=0.)snowLight(uv,at,p);
    if(uGlassState.x<=0.)return vec3(snowBend,0.);
    vec2 tangent=side?glassUnit(flow):glassUnit(vec2(-blade.y,blade.x));
    residue=vec3(tangent*screen,damp*(.13+.58*edge+.41*rain));
    float density=side?.42+.28*rain:edge*(.32+.61*outer);
    if(!uGlassDynamic)return vec3(snowBend,0.)+glassMist(at+origin*.079,hit,density*damp,0.,projection,0.,0.);

    float film=0.,stroke=0.;
    vec3 wet=vec3(snowBend,0.);
    if(!side&&uGlassState.z>0.){
      wet+=wipedFilm(left,right,projection,screen,film,stroke);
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
        wet+=bladeRidge(left,uBladeA,vec3(${rv.inner},${rv.outer},${rv.offset}),lift,projection,0.);
        wet+=bladeRidge(right,uBladeB,vec3(${iv.inner},${iv.outer},${iv.offset}),lift,projection,.5);
      }
    }

    return wet;
  }
`;function sv(){let e=ea(13871),t=new Uint8Array(48**3);for(let n=0;n<t.length;n++)t[n]=e()*256;let n=new S(t,48,48,48);return n.format=lt,n.wrapR=n.wrapS=n.wrapT=gt,n.magFilter=n.minFilter=yt,n.needsUpdate=!0,n}var cv=`
  uniform highp sampler3D uNoise;
  uniform float uTick,uDensity,uWet;
  float vapour(vec3 pos){
    vec3 stream=pos+uTick*vec3(-.69,.019,.27);
    float a=texture(uNoise,stream*vec3(.0021,.0059,.0026)).r;
    float b=texture(uNoise,stream*vec3(.0062,.017,.0078)+vec3(.2,.3,.1)).r;
    return .57+.86*(.73*a+.27*b);
  }
`,lv=cv+w_+`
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
  }`,uv=3;function dv(){return Array.from({length:uv},()=>new D)}var fv=class{inverse=new A;local=new A;point=new T;cars=[];next=new j;phase=0;uniforms={uEmitting:{value:0},uBulbs:{value:dv()},uBearing:{value:dv()},uCloud:{value:new T},uVapour:{value:sv()},uOverhead:{value:new j}};update(e,t,n,r,i,a,o){let s=this.uniforms;if(this.inverse.copy(e).invert(),this.cars.length=0,t)for(let e of t.poses.values())e.id%2||e.distance>66||(this.point.setFromMatrixPosition(e.model).applyMatrix4(this.inverse),this.point.z>e.length*.45+1&&Math.abs(this.point.x)<3.5+.52*this.point.z&&this.cars.push(e));this.cars.sort((e,t)=>e.distance-t.distance);let c=Math.min(64,this.cars[uv]?.distance??64);s.uEmitting.value=Math.min(uv,this.cars.length);for(let e=0;e<s.uEmitting.value;e++){let t=this.cars[e],n=t.anchors.head;this.local.multiplyMatrices(this.inverse,t.model);let r=this.point.set(0,n[1],n[2]).applyMatrix4(this.local);s.uBulbs.value[e].set(r.x,r.y,r.z,n[0]),r.setFromMatrixColumn(this.local,2).negate().normalize(),s.uBearing.value[e].set(r.x,r.y,r.z,1-M.smoothstep(t.distance,Math.min(27,c*.82),c))}let l=M.smoothstep(r,3,58);this.phase=ei(this.phase+o*(.036+.0021*Math.max(0,r)),1),s.uCloud.value.set(l*i*(.235+.553*a),this.phase,l);let u=n-7,d=!!tr(u),f=d?12:36,p=Math.floor(u/f)*f;s.uOverhead.value.setHex(hi(p,d)).lerp(this.next.setHex(hi(p+f,d)),M.smoothstep((u-p)/f,.16,.84))}reset(){this.phase=0}dispose(){this.uniforms.uVapour.value.dispose()}},pv=`
  uniform highp sampler3D uVapour;
  uniform vec3 uCloud,uOverhead;
  uniform int uEmitting;
  uniform vec4 uBulbs[${uv}],uBearing[${uv}];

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
      vec2 edge=vec2((abs(p.x)-${h.rearTrack*.5})/width,(p.y-.14-.026*z)/height);
      float radius=dot(edge,edge);
      if(radius>4.5)continue;
      float cloud=texture(uVapour,p*vec3(.027,.043,.013)-vec3(0.,0.,uCloud.y)).r;
      float medium=uCloud.x*exp(-radius-z*.094)*(.38+1.29*cloud);
      float incident=0.;
      for(int i=0;i<${uv};i++){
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
`,mv={depth:[-220,-144,150,300,460,660,820,1060,1160,1290,1390,1480,1610,1760,1880],sections:[[625,869,869,870,871,874,881,891,915,916,920,920,918,917,906,895],[735,876,876,876,878,881,886,895,911,917,923,923,920,916,909,894],[787,882,881,881,882,884,889,896,911,916,920,920,919,916,910,892],[818,887,887,887,887,889,892,898,912,915,919,919,918,916,911,892],[846,894,893,892,893,894,896,901,913,916,919,919,919,918,912,892],[868,889,890,893,895,898,900,905,916,919,922,922,922,921,912,890],[889,877,878,884,887,891,895,902,913,917,920,920,919,916,907,886],[910,866,867,872,875,879,884,891,904,907,910,911,909,906,899,881],[940,851,852,858,861,864,869,876,889,892,895,895,894,891,885,871],[967,831,833,841,845,849,855,861,873,877,880,880,879,876,869,855],[981,818,821,829,834,839,845,852,864,867,870,871,869,865,858,843],[997,795,796,815,820,825,832,839,851,854,857,857,856,852,844,826],[1010,792,792,795,795,803,820,827,839,843,846,846,845,840,825,798],[1030,786,787,790,792,794,797,795,794,794,797,797,786,788,773,760],[1045,782,783,785,788,790,793,794,793,791,786,783,779,774,765,746],[1110,762,762,765,767,769,772,773,774,773,768,765,761,754,725,542],[1190,729,730,734,736,738,740,742,743,742,736,730,721,691,330,0],[1290,672,676,682,684,685,687,688,688,682,672,656,624,0,0,0]],handles:[[.892,.843,-.028],[.912,.873,.942]]},hv={depth:[-220,-50,182,300,460,660,820,980,1100,1235,1370,1480,1610,1760,1880],sections:[[610,884,884,886,888,890,895,898,917,928,931,932,930,927,920,913],[710,889,889,891,892,895,900,904,909,921,932,933,928,917,919,912],[790,895,895,896,897,900,905,909,914,917,923,925,922,920,917,910],[845,895,893,896,899,903,910,915,919,923,926,928,926,924,917,901],[879,897,899,902,902,902,906,911,917,921,926,927,926,922,910,886],[903,889,892,898,902,907,913,917,920,922,924,923,921,918,903,880],[920,880,885,893,897,902,910,916,921,925,927,926,923,918,899,877],[938,866,873,884,890,896,903,908,914,917,919,918,914,906,884,868],[956,847,857,871,879,886,893,899,904,907,908,905,899,889,866,861],[973,824,836,854,864,873,880,886,890,893,892,888,881,868,844,835],[990,809,814,832,845,855,862,867,872,873,871,865,856,841,819,796],[1006,800,806,815,822,834,841,846,849,850,846,837,827,814,793,745],[1024,790,796,805,811,816,817,818,817,816,815,812,807,795,757,668],[1045,778,784,793,798,803,805,805,803,802,801,796,788,769,704,495],[1110,737,746,754,759,763,764,765,762,759,752,739,714,656,0,0],[1190,679,691,700,704,707,707,707,702,692,675,643,270,0,0,0],[1290,593,612,622,624,625,623,622,610,507,0,0,0,0,0,0]],handles:[[.902,.811,.054],[.924,.845,.962]]},gv=29,_v=r===`e60`?mv:r===`c219`?hv:void 0,vv={W213:Number(r===`e63`),E60:Number(r===`e60`),C219:Number(r===`c219`)},yv=_v?.depth??(n?[-220,-50,182,300,460,660,820,980,1235,1370,1480,1610,1760,1880]:[-220,0,240,460,660,820,980,1140,1320,1480,1610,1760,1880]),bv=[[625,915,915,911,906,901,911,934,942,945,941,936,905,874],[710,922,921,917,911,905,909,927,939,943,940,928,895,868],[760,917,920,918,911,905,906,919,933,940,936,914,886,862],[800,902,906,906,903,899,902,909,921,931,922,903,877,856],[837,885,890,893,889,886,888,896,906,914,906,890,867,847],[862,872,877,882,877,876,878,886,895,901,894,880,859,839],[900,848,855,858,858,857,862,870,879,883,876,864,845,813],[930,828,835,839,840,839,843,854,866,871,864,851,831,796],[957,809,817,821,822,820,821,828,840,848,843,831,811,790],[980,777,801,805,806,803,802,805,812,819,815,803,781,762],[1e3,769,772,788,792,789,785,785,787,790,786,773,752,733],[1020,762,765,763,760,775,771,766,763,761,755,745,722,701],[1045,752,755,754,752,743,739,745,742,733,721,708,685,655],[1100,728,731,731,728,721,712,701,688,697,680,657,506,320],[1190,678,684,685,683,677,669,659,662,638,509,200,0,0],[1290,626,620,622,621,624,622,601,482,220,0,0,0,0]],xv=[[610,898,897,896,896,897,903,910,919,925,933,935,936,934,925],[710,904,903,902,902,903,909,916,925,943,946,947,945,938,924],[790,908,907,906,906,907,912,918,926,941,946,946,945,935,917],[845,913,911,910,910,910,914,919,927,940,945,945,943,930,910],[879,916,915,914,914,914,917,922,928,941,946,946,945,928,905],[903,906,909,911,912,913,917,923,929,942,946,947,943,925,901],[920,895,898,901,903,905,911,918,925,937,941,941,937,921,897],[938,880,884,889,890,893,899,906,914,926,930,929,926,914,892],[956,862,867,873,876,879,886,893,900,913,917,916,913,903,881],[973,850,854,859,861,863,869,877,885,897,901,901,896,883,862],[990,838,845,850,852,854,856,861,867,877,880,879,874,863,838],[1006,842,840,842,845,847,848,850,852,856,853,854,848,831,811],[1024,821,830,846,846,844,842,840,837,832,828,822,818,809,791],[1045,810,817,824,833,829,828,826,823,818,816,811,806,793,768],[1110,775,783,791,800,795,795,793,789,784,781,774,763,734,597],[1190,727,737,747,757,751,752,749,745,738,729,719,693,255,0],[1290,652,673,685,694,690,691,687,683,667,651,578,0,0,0]];function Sv(){let e=_v?.sections??(n?xv:bv),t=[],i=[];for(let a of[-1,1]){for(let n=0;n<e.length;n++){let r=e[n];for(let e=0;e<yv.length;e++){let o=t.length/3,s=o-yv.length;t.push(r[e+1]*a/1e3,r[0]/1e3,yv[e]/1e3),n&&e&&i.push(s-1,s,o-1,o-1,s,o)}}let o=_v?.handles??(n?[[.886,.935,.071],[.913,.945,1.115]]:[[.87,.8375,.2555]]),s=r===`e60`?.206:r===`c219`?.213:n?.204:.183;for(let[e,n,c]of o)for(let o=0;o<=12;o++){let l=o/12,u=Math.sin(l*Math.PI),d=e+(r===`m4`?.041*Math.min(1,u*1.94):(r===`c219`?.026:.025)*u),f=n+(r===`m4`?.009:.003)*(l-.5),p=c+s*(l-.5),m=.009+.004*u;for(let e=0;e<=12;e++){let n=t.length/3,r=n-12-1,s=e*Math.PI*2/12;t.push(a*d+m*Math.cos(s),f+m*Math.sin(s),p),o&&e&&i.push(r-1,r,n-1,n-1,r,n)}}}let a=new at;return a.setAttribute(`position`,new E(t,3)),a.setIndex(i),a.computeVertexNormals(),a}var Cv=`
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
    #if E60
    float belt=p.y-.965-.066*smoothstep(-1.093,1.259,p.z)-.011*smoothstep(1.075,1.761,p.z);
    float chrome=.21*(1.-smoothstep(.001,.006,abs(belt)));
    float liner=1.-smoothstep(.001,.006,abs(belt+.011));
    float crease=1.-smoothstep(.002,.016,abs(p.y-.857-.023*p.z));
    float turn=1.181+.064*smoothstep(.01,.17,belt)-.161*smoothstep(.17,.296,belt)-.18*smoothstep(.296,.345,belt);
    float glass=smoothstep(.007,.017,belt)*(1.-smoothstep(turn-.006,turn+.002,p.z));
    float pillar=min(abs(p.z-.168-.24*belt)-.064,abs(p.z-.868-.127*belt)-.011);
    glass*=.5+.5*smoothstep(.0,.006,pillar);
    float rear=step(.49,p.z);
    vec2 handle=vec2(p.z+.028-.97*rear,p.y-.843-.03*rear);
    float grip=smoothstep(.9,.91,abs(p.x)-.02*rear)*(1.-smoothstep(.008,.025,abs(handle.y)));
    vec3 paint=vec3(.012,.036,.139)*(.22+.39*day+.21*crease+.42*grip);
    #elif C219
    float level=.971+.052*smoothstep(-.50,.792,p.z)-.060*smoothstep(1.247,2.,p.z);
    float belt=p.y-level;
    float chrome=1.-smoothstep(.001,.006,abs(belt));
    float liner=1.-smoothstep(.001,.004,abs(belt+.011));
    float crease=1.-smoothstep(.002,.017,abs(p.y-.896*level-.018*smoothstep(-.8,1.358,p.z)*level));
    float roof=1.30-.203*(p.z-.326)*(p.z-.326)-.101*smoothstep(.82,1.332,p.z)-.024*(1.-smoothstep(-.25,.04,p.z));
    float glass=smoothstep(.005,.017,belt)*(1.-smoothstep(roof-.01,roof,p.y))*(1.-smoothstep(1.268,1.276,p.z));
    float pillar=min(abs(p.z-.239-.27*belt)-.049+.04*belt,abs(p.z-.94-.256*belt)-.0125);
    glass*=.85+.15*smoothstep(.0,.006,pillar);
    float rear=step(.49,p.z);
    vec2 handle=vec2(p.z-.054-.908*rear,p.y-.811-.034*rear);
    float grip=smoothstep(.914,.924,abs(p.x)-.022*rear)*(1.-smoothstep(.008,.026,abs(handle.y)));
    vec3 paint=vec3(.23,.25,.28)*(.12+.37*day+.145*crease+.42*grip);
    #elif W213
    float belt=p.y-.973-.05*smoothstep(-1.04,.637,p.z)-.007*smoothstep(1.15,1.64,p.z);
    float chrome=.22*(1.-smoothstep(.001,.006,abs(belt)));
    float liner=1.-smoothstep(.001,.006,abs(belt+.011));
    float crease=1.-smoothstep(.002,.016,abs(p.y-.887-.016*p.z));
    float glass=smoothstep(.008,.025,belt)*(1.-smoothstep(1.38,1.42,p.z+2.7*belt*belt));
    float pillar=min(abs(p.z-.292-.23*belt),abs(p.z-1.004-.13*belt)+.059);
    glass*=.5+.5*smoothstep(.072,.081,pillar);
    float rear=step(.7,p.z);
    vec2 handle=vec2(p.z-.071-1.044*rear,p.y-.935-.01*rear);
    float grip=smoothstep(.895,.904,abs(p.x)-.027*rear)*(1.-smoothstep(.008,.026,abs(handle.y)));
    vec3 paint=vec3(.008,.0085,.011)*(.25+.44*day+.24*crease+.57*grip);
    #else
    float belt=p.y-.989-.032*smoothstep(.6,1.3,p.z);
    float chrome=1.-smoothstep(.001,.006,abs(belt));
    float liner=1.-smoothstep(.001,.004,abs(belt+.011));
    float crease=1.-smoothstep(0.,.012,abs(p.y-.881-.026*p.z));
    float glass=smoothstep(.008,.025,belt)*(1.-smoothstep(.87,1.19,p.z+2.*belt));
    float grip=smoothstep(.902,.916,abs(p.x))*(1.-smoothstep(.008,.028,abs(p.y-.837)));
    vec3 paint=vec3(.009,.015,.022)*(.26+.44*day+.31*crease+.57*grip);
    #endif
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
    #if E60
    float gap=min(abs(p.z-.169+.144*(1.015-p.y)),abs(p.z-1.182+.534*(1.031-p.y)));
    float cup=length(handle*vec2(12.35,29.4));
    #elif C219
    float gap=min(abs(p.z-.177-.062*smoothstep(.70,1.002,p.y)),
      abs(p.z-1.285+.96*max(.0,.91-p.y)+.022*smoothstep(.958,1.022,p.y)));
    float cup=length(handle*vec2(10.3,30.));
    #elif W213
    float gap=min(abs(p.z-.292+.242*(1.017-p.y)),abs(p.z-1.413+.4*(1.026-p.y)+.56*max(0.,.926-p.y)));
    float cup=length(handle*vec2(9.2,28.));
    #else
    float gap=abs(p.z-.525+.51*max(.0,.91-p.y));
    float cup=length(vec2((p.z-.25)*11.,(p.y-.837)*33.));
    #endif
    color*=1.-.8*(1.-smoothstep(.001,.008,gap))*step(belt,.004);
    color*=1.-.69*(1.-smoothstep(.64,1.08,cup))*(1.-grip);
    gl_FragColor=vec4(color,1.);
  }`,wv=`
  uniform float daylight;
  float rounded(vec2 xy,vec2 span,float r){
    vec2 d=abs(xy)-span+r;
    return min(max(d.x,d.y),0.)+length(max(d,0.))-r;
  }
  vec4 rearScreen(vec2 p){
    float x=abs(p.x);
    #if C219
    float sill=1.066+.034*x*x;
    float frame=rounded(vec2(x,p.y-sill-.125),vec2(.647-.244*(p.y-1.066),.125-.061*x*x),.056);
    float glassZ=1.866-(p.y-1.066)*3.16;
    vec2 seat=origin.xy+(p-origin.xy)*(1.404-origin.z)/(glassZ-origin.z);
    float rest=rounded(vec2(abs(seat.x)-.403,seat.y-1.054),vec2(.112,.078),.039);
    #elif E60
    float sill=1.118+.02*x*x;
    float frame=rounded(vec2(x,p.y-sill-.146),vec2(.646-.202*(p.y-1.118),.146-.048*x*x),.048);
    float glassZ=1.86-(p.y-1.118)*2.236;
    vec2 seat=origin.xy+(p-origin.xy)*(1.367-origin.z)/(glassZ-origin.z);
    float rest=rounded(vec2(abs(seat.x)-.429,seat.y-1.077),vec2(.111,.081),.042);
    rest=min(rest,rounded(vec2(seat.x,seat.y-1.061),vec2(.108,.065),.035));
    #elif W213
    float sill=1.067+.027*x*x;
    float frame=rounded(vec2(x,p.y-sill-.149),vec2(.673-.28*(p.y-1.1),.149-.072*x*x),.061);
    // Head restraints sit forward of the glass, so their parallax changes
    // with eye position. The centre pad on the sedan is slightly lower.
    vec2 seat=origin.xy+(p-origin.xy)*(1.438-origin.z)/(1.72-origin.z);
    float rest=rounded(vec2(abs(seat.x)-.423,seat.y-1.053),vec2(.108,.076),.038);
    rest=min(rest,rounded(vec2(seat.x,seat.y-1.045),vec2(.116,.065),.039));
    #else
    float sill=1.046+.047*x*x;
    float frame=rounded(vec2(x,p.y-sill-.152),vec2(.686-.274*(p.y-1.10),.152-.072*x*x),.077);
    float rest=rounded(vec2(x-.448,p.y-1.021),vec2(.102,.102),.047);
    #endif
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
  }`;function Tv(){let e=new k({side:2,defines:vv,uniforms:{eye:{value:new T},day:{value:0},wet:{value:0},lamps:{value:[new T,new T]},lights:{value:[new D,new D]},colors:{value:[new j,new j]}},vertexShader:`
      varying vec3 p,n;
      void main(){
        p=position;
        n=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:Cv}),t=new mt(Sv(),e);return t.layers.set(gv),t.matrixAutoUpdate=!1,t.frustumCulled=!1,t}var Ev=class{side=Tv();inverse=new A;point=new T;constructor(e){e.add(this.side)}prepare(e,t,n,r,i,a,o){if(!t.side)return;let s=this.side;e.layers.enable(gv),s.matrix.copy(n),s.updateMatrixWorld(!0);let c=s.material.uniforms,l=!!tr(r);c.day.value=(1-i)*(1-tr(r,18)),this.inverse.copy(n).invert(),c.wet.value=a,c.eye.value.copy(t.origin);let u=c.lights.value;for(let e of u)e.set(0,0,0,0);for(let e of o){if(e.s>r-2||e.s<r-57)continue;let n=V(e.s,e.x),i=n.yaw+e.yaw,a=e.length*.475,o=e.height*.425;for(let r of[-.34,.34]){let s=e.width*r,c=this.point.set(n.x+s*Math.cos(i)+a*Math.sin(i),n.y+o+n.grade*a,n.z+s*Math.sin(i)-a*Math.cos(i)).applyMatrix4(this.inverse),l=M.smoothstep(t.side*c.x,.71,2.4)*(1-M.smoothstep(c.z,29,55))*(1-M.smoothstep(Math.abs(c.x),4,10));if(!l)continue;let d=u[0].w&&u[0].z<c.z?1:0;if(d===0)u[1].copy(u[0]);else if(u[1].w&&u[1].z<c.z)continue;u[d].set(c.x,c.y,c.z,l)}}let d=l?12:36,f=Math.floor(r/d)*d;for(let e=0;e<2;e++){let n=f+e*d,i=V(n,na(n,t.side,l)),a=(1-M.smoothstep(Math.abs(n-r)/d,.49,1))*(1-Cr(n,3));c.lamps.value[e].set(i.x,i.y+(l?5.4:9.02),i.z).applyMatrix4(this.inverse),c.colors.value[e].setHex(hi(n,l)).multiplyScalar(a)}}dispose(){this.side.removeFromParent(),this.side.geometry.dispose(),this.side.material.dispose()}},ey={near:.11,far:470},ty=4;function ny(){return Array.from({length:ty},()=>new D)}var ry=`
  uniform mat3 bodyFrame;
  uniform vec3 shift;
  uniform float lift,wetRoad,roof;
  uniform vec4 across;
  uniform sampler2D distanceMap;
  uniform int count;
  uniform vec4 footprint[${ty}],source[${ty}],delta[${ty}];
  float invZ(vec2 uv){
    return mix(${(1/ey.near).toFixed(9)},${(1/ey.far).toFixed(9)},texture2D(distanceMap,uv).r);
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
    for(int i=0;i<${ty};++i){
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
  }`,iy=class{headlights=0;uniforms={bodyFrame:{value:new we},shift:{value:new T},lift:{value:0},count:{value:0},wetRoad:{value:0},footprint:{value:ny()},source:{value:ny()},delta:{value:ny()},roof:{value:0},across:{value:new D}};carIds=new Int32Array(ty);old=ny();position=new T;tracked=0;front(e,t){let n=V(e.s,e.x),r=n.yaw+e.yaw,i=.43*e.length;return this.position.set(n.x+Math.sin(r)*i,n.y+e.height*.48+n.grade*i,n.z-Math.cos(r)*i).applyMatrix4(t.matrixWorldInverse)}capture(e,t,n,r,i){this.uniforms.lift.value=0,this.uniforms.bodyFrame.value.setFromMatrix4(r),this.tracked=0,this.headlights=0;for(let r of t){if(r.s>e-2||r.s<e-72)continue;let t=this.front(r,n),a=-t.z;if(a<1.6||Math.abs(t.x)>i.tangent.x*a+r.width)continue;let o=(Math.abs(t.x)-r.width*.34)/(i.tangent.x*a),s=Math.abs(t.y)/(i.tangent.y*a),c=(1-M.smoothstep(o,.5,.92))*(1-M.smoothstep(s,.65,.95));this.headlights+=(1-this.headlights)*c*168/(168+a*a);let l=this.tracked;for(;l&&this.old[l-1].z>a;)l<ty&&(this.old[l].copy(this.old[l-1]),this.carIds[l]=this.carIds[l-1]),l--;l>=ty||(this.old[l].set(t.x/a,t.y/a,a,r.s),this.carIds[l]=r.id,this.tracked<ty&&this.tracked++)}}closePass(e,t){for(let n=0;n<this.tracked&&this.old[n].z<11;n++){let r=this.old[n],i=t.find(e=>e.id===this.carIds[n]);if(!i||Math.abs(i.s-r.w-e)>Math.max(.68,.12*r.z))return!0}return!1}warp(e,t,n,r,i,a,o){let s=this.uniforms,c=s.shift.value.copy(r.origin).applyMatrix4(n);s.lift.value=r.origin.y;let l=V(a),u=Math.cos(l.yaw),d=Math.sin(l.yaw),f=this.position.copy(r.origin).applyMatrix4(o),p=o.elements;s.across.value.set(u*p[0]+d*p[2],u*p[4]+d*p[6],u*p[8]+d*p[10],u*(f.x-l.x)+d*(f.z-l.z)),s.roof.value=Math.max(tr(a,10),tr(a-26,10),Cr(a-18,14));let m=0;for(let n=0;n<this.tracked;n++){let r=this.old[n],a=e.find(e=>e.id===this.carIds[n]);if(!a||Math.abs(a.s-r.w)>12)continue;let o=this.front(a,t).sub(c),l=-o.z;if(l<1.4)continue;let u=a.width*.56,d=a.height*.61;s.footprint.value[m].set(.5+i.x*o.x/l,.5+i.y*o.y/l,l/(i.x*u),l/(i.y*d)),s.source.value[m].set(.5+i.x*r.x,.5+i.y*r.y,l/r.z,r.z),s.delta.value[m].set(r.x*r.z-o.x,r.y*r.z-o.y,l-r.z,a.length),m++}s.count.value=m}},ay=[[-91,28],[-86,49],[-55,58],[12,67],[67,64],[92,47],[92,3],[78,-45],[51,-61],[-44,-58],[-82,-43]],oy=new T(-.375,1.157,.19),sy=new T(0,1,0);function cy(e,t){let i=new Ee;if(r===`e60`&&e){let t=[];for(let n=0;n<60;n++){let r=n*Math.PI/30,i=Math.cos(r),a=Math.sin(r);t.push(new ae(e*89.2*i,57.8*a*(1-.224*i)-8*i*i))}i.setFromPoints(t)}else if(n&&e){let e=new Ce(ay.map(([e,t])=>new T(e,t,0)),!0);i.setFromPoints(e.getPoints(40).map(e=>new ae(e.x,e.y)))}else n?(i.moveTo(-109,-31),i.lineTo(109,-31),i.quadraticCurveTo(120,-31,120,-20),i.lineTo(120,20),i.quadraticCurveTo(120,31,109,31),i.lineTo(-109,31),i.quadraticCurveTo(-120,31,-120,20),i.lineTo(-120,-20),i.quadraticCurveTo(-120,-31,-109,-31)):e?(i.moveTo(-84.9,24),i.bezierCurveTo(-85.8,38,-81,40.7,-67,44.4),i.bezierCurveTo(-33,53.8,52,61.8,75.5,55.5),i.quadraticCurveTo(85.6,53.4,84.9,39),i.bezierCurveTo(83.8,16,79.9,-28,73.6,-40.7),i.quadraticCurveTo(65,-58.6,41,-57.5),i.bezierCurveTo(10,-56.3,-34.5,-51.4,-50,-46.6),i.bezierCurveTo(-66,-41.7,-76.7,-20.6,-84.9,24)):(i.moveTo(-123.6,-19.9),i.quadraticCurveTo(-121.4,1,-114.5,16.8),i.quadraticCurveTo(-111.2,22.8,-101,24.7),i.bezierCurveTo(-31,33.3,31,33.3,101,24.7),i.quadraticCurveTo(111.2,22.8,114.5,16.8),i.quadraticCurveTo(121.4,1,123.6,-19.9),i.quadraticCurveTo(124,-25.8,116.4,-26.2),i.bezierCurveTo(41,-32.9,-41,-32.9,-116.4,-26.2),i.quadraticCurveTo(-124,-25.8,-123.6,-19.9));let a=new pt(i,9);r===`e60`&&e?a.scale(.001,.001,.001):n&&e?a.scale(e*908e-6,908e-6,.001):n?a.scale(.001,.001,.001):e?a.scale(-e*984e-6,98e-5,.001):a.scale(965e-6,94e-5,.001);let o=a.getAttribute(`position`),s=new Se(new Float32Array(o.count*2),2);for(let e=0;e<o.count;e++)s.setXY(e,o.getX(e),o.getY(e));return a.setAttribute(`film`,s),a.rotateX(e?-.0398:.0182),a.rotateY(-e*.3316),a.translate(t.x,t.y,t.z),a.computeBoundingBox(),a}var ly=class{side;center;glass;normal=new T;sight=new T;eye=new T;origin=new T;tangent=new ae;power;spread=1;axis;mount;work=new T;right=new T;vertical=new T;offset=new T;ray=new T;constructor(e){this.side=e,this.center=e?new T(e*h.mirrorX,1.0343,-.4745):new T(0,1.222,-.3549),this.glass=cy(e,this.center),this.axis=new T(e*.226,e?-.064:-.013,1).normalize(),this.mount=oy.clone().sub(this.center).normalize().add(this.axis).normalize(),this.power=e===0?.483:e<0?1.34:2.075,this.view(oy),this.fit()}view(e){this.eye.copy(e).sub(this.center);let t=this.eye.length();this.work.copy(this.eye).divideScalar(t),this.sight.copy(this.work).negate().reflect(this.mount).lerp(this.axis,this.side?.615:.875).normalize(),this.normal.addVectors(this.sight,this.work).normalize(),this.spread=1+2*t*this.power;let n=t/this.spread;this.origin.copy(this.center).addScaledVector(this.sight,-n)}reflected(e,t){return t.subVectors(e,this.eye).reflect(this.normal),t.multiplyScalar(this.spread/t.dot(this.sight)).addScaledVector(this.sight,1-this.spread).normalize()}fit(){let{right:e,vertical:t,offset:n,ray:r}=this;e.crossVectors(this.sight,sy).normalize(),t.crossVectors(e,this.sight);let i=this.glass.getAttribute(`position`),a=0,o=0;for(let s=0;s<i.count;s++){n.fromBufferAttribute(i,s).sub(this.center),this.reflected(n,r);let c=r.dot(this.sight);a=Math.max(a,Math.abs(r.dot(e))/c),o=Math.max(o,Math.abs(r.dot(t))/c)}this.tangent.set(a*1.146,o*(this.side?1.286:1.168))}},uy=`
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
  }`;function dy(e,t,n,r){let i=!!t.side;return new k({side:2,defines:{OUTSIDE:+!!i,...vv},uniforms:{...n.uniforms,...r.uniforms,reflection:{value:e.texture},distanceMap:{value:e.depthTexture},center:{value:t.center},eye:{value:t.eye},pole:{value:t.normal},sight:{value:t.sight},origin:{value:t.origin},spread:{value:t.spread},intoCamera:{value:new we},focal:{value:new ae},texel:{value:new ae},daylight:{value:0},adaptation:{value:0},moisture:{value:0},dimmer:{value:0},wind:{value:new T},tint:{value:i?new T(.748,.847,.895):new T(.802,.881,.895)}},vertexShader:`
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
      ${uy}
      ${i?``:wv}
      ${pv}
      ${ry}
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
        #if C219 || E60
        // Intersect the actual sloping rear pane. Its tilt changes the
        // apparent pitch of the demister and the shape of the droplets.
        #if C219
        vec3 paneBack=vec3(1.066,1.866,3.16);
        #else
        vec3 paneBack=vec3(1.118,1.86,2.236);
        #endif
        float tBack=(paneBack.y-origin.z+(paneBack.x-origin.y)*paneBack.z)/max(.01,outgoing.z+outgoing.y*paneBack.z);
        vec2 screen=origin.xy+outgoing.xy*tBack;
        vec2 glass=screen*vec2(1.,length(vec2(1.,paneBack.z)));
        #else
        vec2 screen=origin.xy+outgoing.xy*(1.72-origin.z)/outgoing.z;
        vec2 glass=screen*vec2(1.,1.76);
        #endif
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
      }`})}var fy=new T(0,1,0),py=class{side;mesh;camera=new me(20,1,ey.near,ey.far);target=new x(1,1,{type:ue,colorSpace:xe,generateMipmaps:!1,depthTexture:new C(1,1,le)});lens;aspect;motion=new iy;view=new A;focus=new T;previousEye=new T;frame=0;adaptation=0;quality=-1;resolution=1;observed=!1;phase;last=-1/0;station=-1/0;constructor(e,t){this.side=e,this.lens=new ly(e),this.aspect=this.lens.tangent.x/this.lens.tangent.y,this.mesh=new mt(this.lens.glass,dy(this.target,this.lens,this.motion,t)),this.mesh.name=e===0?`Rear view`:e<0?`Left mirror`:`Right mirror`,this.target.texture.name=this.mesh.name,this.mesh.visible=!1,this.phase=e===0?0:e<0?.5:.25}due(e){let{frustum:t,eye:n,forward:r,time:i,quality:a,scale:o,s,moving:c,paused:l,pose:u,changed:d}=e;if(!t.intersectsBox(this.mesh.geometry.boundingBox))return this.mesh.visible=!1,!1;let f=this.lens;f.view(n);let p=this.focus.subVectors(f.center,n).normalize().dot(r)>(this.observed?.92:.956),m=ur[a],h=m.hz*Math.sqrt(o)*(c?p?1.35:1:.73),g=i-this.last;this.last=i,!l&&Number.isFinite(g)&&(this.phase+=M.clamp(g,0,.2)*h);let _=a!==this.quality||o!==this.resolution||p!==this.observed;if(this.mesh.visible&&this.phase<1&&!_&&!d&&g>=0&&Math.abs(s-this.station)<9){let t=this.focus.copy(f.sight).transformDirection(u).transformDirection(this.camera.matrixWorldInverse);if(Math.abs(t.x)<f.tangent.x*.088&&Math.abs(t.y)<f.tangent.y*.113&&t.z<0&&this.previousEye.distanceToSquared(n)<729e-6&&!this.motion.closePass(s-this.station,e.cars))return!1}if(this.previousEye.copy(n),this.phase%=1,this.frame++,this.quality=a,this.resolution=o,this.observed=p,this.station=s,this.mesh.visible=!0,_){let e=this.side===0?1:this.side<0?.75:.6,t=p?this.side===0?1.1:1.34:1,n=Math.max(80,16*Math.round(m.mirror*o*e*t/16)),r=a>=2?2:0;this.target.samples!==r&&(this.target.dispose(),this.target.samples=r),this.target.setSize(n,Math.round(n/this.aspect)),this.mesh.material.uniforms.texel.value.set(1/n,1/this.target.height)}return!0}aimCamera(e,t){let n=this.lens,r=this.camera;n.fit();let{x:i,y:a}=n.tangent;r.aspect=i/a,r.fov=2*M.radToDeg(Math.atan(a)),r.updateProjectionMatrix(),r.position.copy(n.origin).applyMatrix4(e),r.up.copy(fy).transformDirection(e),r.lookAt(this.focus.copy(n.center).applyMatrix4(e)),r.updateMatrixWorld(),r.layers.mask=t,this.mesh.material.uniforms.focal.value.set(.5/i,.5/a)}develop(e,t){if(!this.mesh.visible)return;let{s:n,cars:r,pose:i,moisture:a,wetRoad:o,dark:s,wind:c,flow:l,paused:u}=t,d=this.mesh.material.uniforms;d.spread.value=this.lens.spread,d.intoCamera.value.setFromMatrix4(this.view.multiplyMatrices(this.camera.matrixWorldInverse,i)),e?this.motion.capture(n,r,this.camera,this.view,this.lens):u||this.motion.warp(r,this.camera,this.view,this.lens,d.focal.value,n,i);let f=this.motion.headlights*s;this.adaptation=t.reset?f:M.damp(this.adaptation,f,f>this.adaptation?3.9:1.1,t.dt),d.moisture.value=a,d.adaptation.value=this.adaptation,d.dimmer.value=s*(this.side?.53:.84)*(1+.93*this.adaptation),d.wind.value.set(c*this.side,l,this.side),d.wetRoad.value=o,this.side||(d.daylight.value=1-s)}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.target.dispose()}},my=class{world;plume=new fv;panes=[new py(0,this.plume),new py(-1,this.plume),new py(1,this.plume)];body;frustum=new ie;toWorld=new A;eye=new T;forward=new T;resolution=1;station=-1/0;moisture=0;flow=0;wet=-1;night=-1;paused=!1;constructor(e,t){this.world=t,this.body=new Ev(t);for(let t of this.panes)e.add(t.mesh)}reset(){this.station=-1/0,this.moisture=this.flow=0,this.plume.reset()}update(e,t,n,r,i,a,o,s,c=0,l=0,u=[],d=1/60,f,p=0){this.frustum.setFromProjectionMatrix(this.toWorld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.eye.setFromMatrixPosition(t.matrixWorld),t.getWorldDirection(this.forward),this.toWorld.multiplyMatrices(n.matrixWorld,t.matrixWorldInverse);let m=M.clamp(Math.round(i),0,ur.length-1);Math.abs(a-this.resolution)>.085&&(this.resolution=M.clamp(Math.round(a*8)/8,.5,1));let h=d===0,g=Math.abs(c-this.station)>10,_=g||Math.abs(this.wet-o)>.05||Math.abs(this.night-s)>.05,v=M.smoothstep(Math.abs(l),0,66),y=(1-tr(c,5))*(1-Cr(c,3)),b=Math.min(1,.26*o+.74*p*y),x=M.smoothstep(o,.025,.75)*(1-.82*tr(c,12));this.moisture=g?b:M.damp(this.moisture,b,b>this.moisture?1.8:.37,d),this.flow+=d*p*y*(.062+.17*v),this.plume.update(this.toWorld,f,c,l,x,p*y,d),this.station=c,this.wet=o,this.night=s;let S={pose:this.toWorld,eye:this.eye,forward:this.forward,frustum:this.frustum,time:r,quality:m,scale:this.resolution,s:c,cars:u,paused:h,changed:_||this.paused!==h,moving:Math.abs(l)>11||u.some(e=>e.s<c&&e.s>c-42),dark:s+(1-s)*tr(c,18),dt:d,reset:g,moisture:this.moisture,wetRoad:x,wind:v,flow:this.flow};this.paused=h;let C=e.getRenderTarget(),w=e.getActiveCubeFace(),ee=e.getActiveMipmapLevel(),te=e.autoClear,ne=e.shadowMap.autoUpdate,re=!1,ie;try{for(let t of this.panes){let r=t.due(S);r&&(re=!0,ie=t,t.aimCamera(this.toWorld,n.layers.mask),this.body.prepare(t.camera,t.lens,this.toWorld,c,s,o,u),e.autoClear=!0,e.shadowMap.autoUpdate=!1,e.setRenderTarget(t.target),e.render(this.world,t.camera),ie=void 0),t.develop(r,S)}}finally{ie&&(ie.mesh.visible=!1),re&&(e.setRenderTarget(C,w,ee),e.shadowMap.autoUpdate=ne,e.autoClear=te)}}dispose(){for(let e of this.panes)e.dispose();this.plume.dispose(),this.body.dispose()}},hy=384,gy=1024,_y=hy/24,vy=384/gy,yy=`
  uniform sampler2D uTracks;
  vec2 displaced(vec2 road,float ds){
    vec2 uv=vec2((road.x+10.)/24.,road.y/384.);
    float track=texture2D(uTracks,uv).r;
    vec2 spread=vec2(.174/24.,0.);
    float edge=max(texture2D(uTracks,uv+spread).r,texture2D(uTracks,uv-spread).r);
    return vec2(track,edge*(1.-track))*(1.-smoothstep(68.,96.,abs(ds)));
  }
`,by=class{data=new Uint8Array(hy*gy);touched=new Uint32Array(hy*gy);count=0;fade=0;map=new Ct(this.data,hy,gy,lt);constructor(){let e=this.map;e.name=`Следы шин в воде`,e.wrapT=gt,e.magFilter=yt,e.minFilter=_t,e.generateMipmaps=!0,e.needsUpdate=!0}reset(){this.fade=0,this.count&&(this.count=0,this.data.fill(0),this.map.needsUpdate=!0)}update(e,t,n,r,i){if(t<.28){this.reset();return}if(e<=0)return;this.fade+=255*e/(1.68-.71*R((t-.79)/.21));let a=Math.floor(this.fade);this.fade-=a;let o=this.count,s=0;for(let e=0;e<o;e++){let t=this.touched[e],n=this.data[t]-a;n>0&&(this.touched[s++]=t),this.data[t]=Math.max(0,n)}this.count=s,this.stamp(n,h.axlesZ[1],h.rearTrack*.5,e);for(let t of r){let r=t.s-n.s;r>137||r<-46||this.stamp(t,i(t),t.width*.419,e)}(this.count||o)&&(this.map.needsUpdate=!0)}stamp(e,t,n,r){let i=Math.abs(e.speed);if(i<.6)return;let a=e.speed*Math.min(.1,r),o=255*(.32+.68*R(i/17)),s=Math.cos(e.yaw),c=Math.sin(e.yaw),l=Math.ceil(Math.abs(a)/(.72*vy));for(let r=-1;r<=1;r+=2){let i=n*r;for(let n=0;n<=l;n++){let r=t+n*a/l,u=e.s-r*s-i*c,d=e.x-r*c+i*s,f=(Math.floor(u/vy)&1023)*hy,p=(d+10)*_y-.5;for(let e=Math.max(0,Math.floor(p)-3);e<=Math.min(383,p+3);e++){let t=Math.round(o*R(2.98-Math.abs(e-p))),n=f+e;t<=this.data[n]||(this.data[n]||(this.touched[this.count++]=n),this.data[n]=t)}}}}},xy=8,Sy=.67,Cy=class{camera=new me;target=new x(1,1,{type:ue,generateMipmaps:!0,minFilter:_t});tracks=new by;uniforms={uTracks:{value:this.tracks.map},uPavement:{value:this.target.texture},uPavementView:{value:new A},uPavementEye:{value:new D(0,0,0,0)}};origin=new T;heading=new T;normal=new T;direction=new T;constructor(){this.target.texture.name=`Мокрое полотно`,this.camera.layers.set(xy)}select(e,t){e.traverse(e=>{if(e!==t&&e.layers.isEnabled(0)){if(e instanceof mt){let t=e.material;if(t instanceof k&&t.uniforms.uPavement){Object.assign(t.uniforms,this.uniforms);return}}e.layers.enable(xy)}})}aim(e,t){let n=this.camera,r=V(t),i=e.getWorldDirection(this.direction),a=i.x*Math.sin(r.yaw)-i.z*Math.cos(r.yaw),o=V(t+8*a),s=this.origin.set(o.x,o.y,o.z),c=this.normal.set(-o.grade*Math.sin(o.yaw),1,o.grade*Math.cos(o.yaw)).normalize(),l=c.dot(e.position)-c.dot(s);n.position.copy(e.position).addScaledVector(c,-2*l),n.up.copy(c),n.lookAt(this.heading.copy(i).projectOnPlane(c).add(n.position)),n.updateMatrixWorld();let u=.15,d=Math.max(1.02,e.aspect*Math.tan(e.fov*Math.PI/360)*1.12),f=n.projectionMatrix;f.makePerspective(-d*u,d*u,Sy*u,.002*u,u,380);let p=l-.045,m=2/(Sy-p/380);f.elements[6]=m,f.elements[10]=1,f.elements[14]=-m*p,n.projectionMatrixInverse.copy(f).invert(),this.uniforms.uPavementView.value.copy(n.matrixWorldInverse).setPosition(0,0,0).premultiply(f),this.uniforms.uPavementEye.value.set(n.position.x,n.position.y,n.position.z,1)}render(e,t,n,r,i,a,o){if(this.end(),a<2||i<.06||o<.76)return;this.aim(n,r),this.uniforms.uPavementEye.value.w=M.smoothstep(o,.72,.94);let s=a===2?640:a===3?896:1280;this.target.setSize(s,Math.round(s*.275));let c=e.getRenderTarget();try{e.setRenderTarget(this.target),e.render(t,this.camera)}finally{e.setRenderTarget(c)}}end(){this.uniforms.uPavementEye.value.w=0}dispose(){this.target.dispose(),this.tracks.map.dispose()}},wy=`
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
`,Ty=()=>Array.from({length:6},()=>new A),Ey=()=>[new T,new T],e2=class{uniforms={uCabinDisplay:{value:[new A,new A]},uToColumn:{value:new A},uMotionPose:{value:Ty()},uWrist:{value:Ey()},uPalm:{value:Ey()},uElbow:{value:Ey()},uPreviousEye:{value:new A},uExposureTime:{value:0},uHasArms:{value:!1}};last=Ty();transform=new A;view=new A;inverse=new A;nodes=[];valid=!1;connect(e,t,n){this.nodes=[e.parent,e,t[0].grip,t[1].grip,t[0].fore,t[1].fore],t2(this.nodes[0],n,this.uniforms.uCabinDisplay.value),this.reset()}reset(){this.valid=!1,this.uniforms.uExposureTime.value=0}update(e,t,n,r){if(!this.nodes.length||!n||t<=0||t>.09){this.reset();return}let{view:i,inverse:a,transform:o,last:s,nodes:c,uniforms:l}=this,u=c[0].matrixWorld;l.uPreviousEye.value.copy(i),i.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.copy(u).invert(),l.uToColumn.value.multiplyMatrices(i,u).invert();for(let e=0;e<c.length;e++){let t=c[e].matrixWorld;if(o.multiplyMatrices(a,t),e>=2&&r){let t=e%2;e<4?l.uPalm.value[t].set(.187,.012,.026).applyMatrix4(o):(l.uWrist.value[t].setFromMatrixPosition(o),l.uElbow.value[t].set(0,0,.278).applyMatrix4(o))}l.uMotionPose.value[e].multiplyMatrices(s[e],o.invert()),s[e].multiplyMatrices(i,t)}l.uHasArms.value!==r&&(this.valid=!1),l.uHasArms.value=r,l.uExposureTime.value=this.valid?Math.min(.7,.006/t):0,this.valid=!0}};function t2(e,t,n){e.updateWorldMatrix(!0,!1);for(let[r,i]of t.entries()){i.updateWorldMatrix(!0,!1),i.geometry.boundingBox||i.geometry.computeBoundingBox();let t=i.geometry.boundingBox,a=t.getCenter(new T),o=t.getSize(new T).addScalar(.009);n[r].makeScale(2/o.x,2/o.y,2/o.z).multiply(new A().makeTranslation(a.negate())).multiply(i.matrixWorld.clone().invert()).multiply(e.matrixWorld)}}var[n2,r2]=m1,i2=`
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
        vec2 a=bladeVelocity(uv,at,vec2(${n2.x},${n2.y}),uBladeA.xy,${n2.outer},${n2.arc});
        vec2 b=bladeVelocity(uv,at,vec2(${r2.x},${r2.y}),uBladeB.xy,${r2.outer},${r2.arc});
        return exposeBlade(direct,uv,dot(a,a)>dot(b,b)?a:b,hit);
      }
    }
    if(direct.a<.999||z>2.)return direct;
    return exposeInterior(direct,uv,z,interiorVelocity(uv,depth));
  }
`,a2=e=>z(3,43,e)**.62,o2=(e,t,n)=>e**3.35*t*(1-tr(n,20));function s2(e,t,n,r){let i=5.1+9.1*r;if(t<=0||t>=i||Math.abs(e)>=2.1+r)return 0;let a=Math.abs(e),o=.061+(.088+.061*r)*t,s=(a-n-.045*t)/(.135+.136*t),c=(1.075-Math.min(.39,.65*o))/o,l=a/(n+.11*t),u=.645/(.36+.09*t),d=(1-z(.39*i,i,t))*(1-z(.76,1,a/(2.1+r)));return(Math.exp(-1.28*(s*s+c*c))+.28*Math.exp(-1.14*l*l-u*u))*d/(1+.17*t)}var c2=class{spray=new Float32Array(4);pressure=0;reset(){this.spray.fill(0),this.pressure=0}update(e,t,n){this.reset();let{x:r,s:i,speed:a}=e;if(a<2)return;let o=r+.65*Math.sin(e.yaw),s=z(2,38,a)**.56*(1+.25*z(38,70,a));for(let e of t){let t=e.s-i;if(t>19||t<-11)continue;let c=e.x-r;if(Math.abs(c)>5)continue;let l=Math.abs(c)-.5*(h.width+e.width),u=R(e.height*e.width/5.1,.42,1.18),d=Math.abs(a-e.speed);if(l>-.12&&l<2.6&&Math.abs(t)<11&&d>2){let n=t*2/(h.length+e.length),r=Math.exp(-8*(n+1)**2)+.55*Math.exp(-8*(n-1)**2)-.82*Math.exp(-3.1*n*n),i=z(2,36,d)*z(9,53,Math.max(a,e.speed));this.pressure+=Math.sign(c)*r*i*u*(1-z(.07,2.6,l))}if(n<.11||t<1||e.speed<5)continue;let f=a2(e.speed),p=t-e.length*.32;if(p>6+9.1*f)continue;let m=o2(n,f,e.s)*s*(.65+.54*u);if(m<.004)continue;let g=e.width*.417,_=o-e.x+Math.sin(e.yaw)*t;for(let e=0;e<2;e++){let t=e*2-1;this.spray[e]+=1120*m*s2(_+t*.322,p-.65,g,f),t*c>0&&(this.spray[e+2]+=605*m*s2(_+t*.705,p,g,f))}}this.pressure=R(this.pressure,-1,1)}},l2=`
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
`,u2=w_+`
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
`,d2=()=>new O(new Float32Array(4*I.capacity),4).setUsage(rt),f2=class{anchors;spray=d2();lens=d2();light=d2();matrix=new A;euler=new y(0,0,0,`YXZ`);a=new j;b=new j;uniforms={uSize:{value:new ae},uCamera:{value:new T},uLights:{value:0},uSteps:{value:8},uNight:{value:1}};mesh;constructor(e){let t=new vt(2,2,2);t.setAttribute(`spray`,this.spray),t.setAttribute(`lens`,this.lens),t.setAttribute(`light`,this.light);let n=new k({uniforms:{...e,...this.uniforms},transparent:!0,premultipliedAlpha:!0,side:1,vertexShader:`uniform mat4 uBeamView;`+l2,fragmentShader:u2,depthWrite:!1,depthTest:!1}),r=this.mesh=new ge(t,n,I.capacity);r.instanceMatrix.setUsage(rt),r.count=0,r.renderOrder=2,r.frustumCulled=!1,r.name=`Tyre spray / volume`}update(e,t,n,r,i,a,o,s,c){let l=this.uniforms,u=this.mesh;if(u.count=0,u.visible=!1,!(s<1||a<.11||!this.anchors)){l.uSize.value.set(r,i),l.uCamera.value.copy(e.position).applyMatrix4(u.material.uniforms.uBeamView.value),l.uLights.value=c,l.uSteps.value=[0,5,8,10,12][s],l.uNight.value=o;for(let e of t){let t=e.s-n;if(t<-3||t>100||e.speed<5)continue;let r=a2(e.speed),i=o2(a,r,e.s)*(1-z(55,100,t));if(i<.005)continue;let o=this.anchors(e),s=Math.floor(e.s/36)*36,c=this.a.setHex(hi(s,!1)).lerp(this.b.setHex(hi(s+36,!1)),(e.s-s)/36),l=V(e.s,e.x),d=u.count++;this.euler.set(Math.atan(l.grade),-l.yaw-e.yaw,0),this.matrix.makeRotationFromEuler(this.euler).setPosition(l.x,l.y,l.z),u.setMatrixAt(d,this.matrix);let f=o.axles[1],p=o.tail;this.spray.setXYZW(d,r,f,e.width*.417,i*(e.height>2?.24:.175)),this.lens.setXYZW(d,p[0],p[1],p[2]-f,Number(e.brake)),this.light.setXYZW(d,c.r*.068,c.g*.068,c.b*.068,e.s*.307+e.id%31*1.937)}u.count&&(this.spray.needsUpdate=this.lens.needsUpdate=this.light.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,u.visible=!0)}}dispose(){this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},p2=class{pass=new x(1,1,{depthBuffer:!1,type:ue});scene=new xt;origins=new O(new Float32Array(192),4);axes=new O(new Float32Array(144),3);colors=new O(new Float32Array(144),3);geometry=new re;tint=new j;id=NaN;shared={uDepth:{value:null},uDensity:{value:1},uTick:{value:0},uNoise:{value:sv()},uWet:{value:0}};wake=new f2(this.shared);cone=new mt(new ee(2,2),new k({transparent:!0,...b0,depthWrite:!1,depthTest:!1,uniforms:{...this.shared,uHigh:{value:0},uShelter:{value:0},uSeat:{value:new T},uEye:{value:new we}},vertexShader:`
  varying vec2 uv0;
  varying vec3 vDir;
  void main(){
    uv0=uv;
    vDir=vec3((position.x+projectionMatrix[2][0])/projectionMatrix[0][0],
              (position.y+projectionMatrix[2][1])/projectionMatrix[1][1],-1.);
    gl_Position=vec4(position.xy,0.,1.);
  }`,fragmentShader:lv}));material=new k({transparent:!0,...b0,depthWrite:!1,depthTest:!1,uniforms:this.shared,vertexShader:`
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
      }`,fragmentShader:cv+`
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
      }`});constructor(){let e=this.geometry;e.setIndex([0,1,2,2,3,0]),e.setAttribute(`position`,new E([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),e.setAttribute(`axis`,this.axes),e.setAttribute(`origin`,this.origins),e.setAttribute(`tint`,this.colors);let t=new mt(e,this.material);t.frustumCulled=!1,this.cone.frustumCulled=!1,this.scene.add(t,this.cone,this.wake.mesh)}headlights(e){Object.assign(this.cone.material.uniforms,e),Object.assign(this.wake.mesh.material.uniforms,e)}locate(e){let t=Math.floor(e/12)*12-24;if(t===this.id)return;this.id=t;let n=0;for(let e=t;e<=t+252;e+=12){let t=tr(e);if(t||!ei(e,36)&&!Cr(e,2)){this.tint.setHex(hi(e,!!t));for(let r of[-1,1]){let i=V(e,na(e,r,!!t)),a=t?.28:1;this.origins.setXYZW(n,i.x,i.y+(t?5.11:9.05),i.z,t?7:15);let o=Math.sin(i.yaw),s=Math.cos(i.yaw);t?this.axes.setXYZ(n,5.81*o,0,-5.81*s):this.axes.setXYZ(n,-r*.553*s,.167,-r*.553*o),this.colors.setXYZ(n,this.tint.r*a,this.tint.g*a,this.tint.b*a),n++}}}this.axes.needsUpdate=this.origins.needsUpdate=this.colors.needsUpdate=!0,this.geometry.instanceCount=n}render(e,t,n,r,i,a,o,s,c,l,u,d=0){this.locate(r),this.pass.setSize(Math.ceil(n.width*.34),Math.ceil(n.height*.34));let f=this.material.uniforms;f.uDepth.value=n.depthTexture,f.uTick.value=o,f.uDensity.value=(.18+.82*i)*(.46+Math.min(.8,a)*1.04+.208*d),f.uWet.value=a,this.cone.visible=!!c;let p=this.cone.material.uniforms;p.uSeat.value.copy(s.position),p.uEye.value.setFromMatrix4(s.matrixWorld),p.uHigh.value=Number(c===2),p.uShelter.value=tr(r,18),this.wake.update(t,u,r,this.pass.width,this.pass.height,a,i,l,c),e.setRenderTarget(this.pass),e.render(this.scene,t)}dispose(){this.wake.dispose(),this.pass.dispose(),this.geometry.dispose(),this.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose(),this.shared.uNoise.value.dispose()}},m2=16,h2=class{previous=new A;sample=new ae;eye=new T;matrix=new A;direction=new T;inverse=new A;pos=new T;projected=new T;list=[];uniforms={uHistoryShift:{value:new ae},uTravel:{value:0},uToPrevious:{value:new A},uProjection:{value:new A},uUnproject:{value:new A},uUp:{value:new T},uMotionCount:{value:0},uBody:{value:Array.from({length:m2},()=>new D)},uBodyToPrevious:{value:Array.from({length:m2},()=>new A)},uWheel:{value:Array.from({length:m2},()=>new D)},uBounds:{value:Array.from({length:m2},()=>new D)}};update(e,t,n,r){let i=this.uniforms,a=e.projectionMatrix.elements,o=-a[8]*.5,s=-a[9]*.5;if(i.uHistoryShift.value.set(r?o-this.sample.x:0,r?s-this.sample.y:0),this.sample.set(o,s),this.pos.setFromMatrixPosition(e.matrixWorld),i.uTravel.value=r&&n>0?M.smoothstep(this.eye.distanceTo(this.pos),.035,.68):0,this.eye.copy(this.pos),this.matrix.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r||this.previous.copy(this.matrix),i.uToPrevious.value.multiplyMatrices(this.previous,e.matrixWorld),i.uProjection.value.copy(e.projectionMatrix),i.uUnproject.value.copy(e.projectionMatrixInverse),i.uUp.value.set(0,1,0).transformDirection(e.matrixWorldInverse),this.list.length=0,t)for(let e of t.poses.values())this.list.push(e);this.list.sort((e,t)=>e.distance-t.distance);let c=0;for(let a of this.list){let o=this.pos.setFromMatrixPosition(a.model).applyMatrix4(e.matrixWorldInverse);if(o.z>a.length*.55)continue;let s=this.projected.copy(o).applyMatrix4(e.projectionMatrix);if(Math.abs(s.x)>1+a.length/Math.max(.5,-o.z))continue;this.direction.setFromMatrixColumn(a.model,2).negate().transformDirection(e.matrixWorldInverse),i.uBounds.value[c].set(this.direction.x,this.direction.y,this.direction.z,a.length*.542),i.uBody.value[c].set(o.x,o.y,o.z,a.width*.57);let l=t?.previous.get(a.id),u=i.uBodyToPrevious.value[c],{axles:d,radius:f}=a.anchors,p=0;if(r&&n>0&&l?(this.inverse.copy(a.model).invert().multiply(e.matrixWorld),u.copy(this.previous).multiply(l.model).multiply(this.inverse),p=l.rotation-a.rotation):u.copy(i.uToPrevious.value),i.uWheel.value[c].set(d[0],d[1],f,p),++c>=m2)break}this.previous.copy(this.matrix),i.uMotionCount.value=c}},g2=`
  uniform sampler2D uScene,uDepth,uHistory,uOpaque;
  uniform mat4 uToPrevious,uProjection,uUnproject;
  uniform vec3 uUp;
  uniform vec2 uPixel,uHistoryShift;
  uniform float uHistoryWeight,uShutter,uPattern,uTravel,uPeripheral;
  uniform int uSteps,uSamples,uMotionCount;
  uniform vec4 uBody[${m2}],uBounds[${m2}],uWheel[${m2}];
  uniform mat4 uBodyToPrevious[${m2}];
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
      for(int i=0;i<${m2};i++){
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
    // Keep the car and the vanishing point crisp. Stretch only along the
    // existing motion vectors of passing scenery, without another pass.
    float peripheral=smoothstep(.22,.54,length((vUv-.5)*vec2(1.,.86)));
    float shutter=uShutter*(1.+.62*uPeripheral*peripheral*(1.-step(23.5,center.a)));
    float reach=shutter*clamp(last.w/max(-p.z,.08),.53,1.56);
    float smear=pixels*reach;
    vec2 delta=movement*reach;
    float front=-p.z;
    // A stay or a post can cover the sky for just part of the shutter.
    // Probe on either side along the local epipolar line. The translational
    // part of image velocity is linear in inverse depth.
    if(uSamples>4&&uShutter>.0&&center.a<6.&&front>4.5){
      vec4 shift=uToPrevious[3];
      vec2 translation=shutter*((vUv-uHistoryShift-.5)*shift.w-.5*shift.xy);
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
`,_2=[9,5],v2=`
  uniform sampler2D uImage,uCabin,uScatter;
  void main(){
    vec2 grid=vec2(${_2[0]}.,${_2[1]}.)*4.;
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
  }`,y2=`
  uniform sampler2D uSpots,uOld;
  uniform float uDelta,uReset;
  void main(){
    vec3 total=vec3(0.);
    for(int y=0;y<${_2[1]};y++)for(int x=0;x<${_2[0]};x++)
      total+=texelFetch(uSpots,ivec2(x,y),0).rgb;
    float mean=exp(total.x/max(total.y,.001));
    float target=clamp(pow(.042/mean,.335),${oi.minExposure},${oi.maxExposure});
    vec2 saved=texture2D(uOld,vec2(.5)).rg;
    float old=uReset>.5?1.:saved.r+saved.g;
    float available=smoothstep(.058,.24,total.y/total.z);
    float rate=target>old?1.26:3.85;
    float exposure=mix(old,target,max(uReset,1.-exp(-uDelta*rate))*available);
    // Keep the remaining fraction in a second half-float. At 144 Hz the
    // last increments are often too small to change the rounded first value.
    float hi=floor(exposure*1024.+.5)/1024.;
    gl_FragColor=vec4(hi,exposure-hi,target,available);
  }`,b2=`
  varying vec2 vUv;
  uniform sampler2D uImage,uCabin,uCabinZ,uGlow,uScatter,uExposure;
  uniform bool uChase;
  uniform float uEV,uLate,uShadows,uBloom,uFocus,uFrame;
  uniform vec2 uCabinPixel,uPixel;
  uniform int uAO;
  float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
  float eyeZ(vec2 uv){return .168/(8.-7.979*texture2D(uCabinZ,uv).r);}
  ${i2}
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
      // Snow scatters light from the road behind it. The instruments,
      // hands, mirror and wiper geometry are composited in front.
      outside=outside*(1.-snowSheet.a)+snowSheet.rgb+min(glow,vec3(.34))*snowSheet.a*.52;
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
`,x2=`
  varying vec2 vUv;
  void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function S2(e,t,n=!1){return new k({vertexShader:x2,fragmentShader:e,uniforms:t,depthWrite:!1,depthTest:!1,toneMapped:n})}function C2(e=!1,t=!1){let n=new x(1,1,{type:ue,depthBuffer:e,stencilBuffer:!1,minFilter:t?_t:yt,generateMipmaps:t});return e&&(n.depthTexture=new C(1,1,le)),n}var w2=class{shutter=new e2;world=C2(!0);scatter=new p2;cabin=C2(!0);transparent=new Ct(new Uint8Array(4),1,1);cabinMask={value:this.cabin.texture};history=[C2(),C2()];meters=[C2(),C2()];bright=C2(!1,!0);index=0;valid=!1;meterValid=!1;cabinStored=!0;holdCabin=!1;motion=new h2;quad=new So;resolve=S2(g2,{...this.motion.uniforms,uOpaque:this.cabinMask,uScene:{value:this.world.texture},uDepth:{value:this.world.depthTexture},uHistory:{value:null},uPixel:{value:new ae},uPattern:{value:0},uHistoryWeight:{value:0},uShutter:{value:0},uPeripheral:{value:0},uSteps:{value:0},uSamples:{value:0}});spots=C2();photometry=S2(v2,{uImage:{value:null},uCabin:this.cabinMask,uScatter:{value:this.scatter.pass.texture}});meter=S2(y2,{uSpots:{value:this.spots.texture},uOld:{value:null},uDelta:{value:0},uReset:{value:1}});threshold=S2(`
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
  }`,{uImage:{value:null},uCabin:this.cabinMask,uPixel:this.resolve.uniforms.uPixel});final;constructor(e,t={}){this.transparent.needsUpdate=!0,this.spots.setSize(..._2),this.final=S2(e+b2,{...t,...this.shutter.uniforms,uScatter:{value:this.scatter.pass.texture},uCabin:this.cabinMask,uCabinZ:{value:this.cabin.depthTexture},uImage:{value:null},uExposure:{value:null},uGlow:{value:this.bright.texture},uChase:{value:!1},uEV:{value:0},uLate:{value:0},uShadows:{value:1},uBloom:{value:0},uAO:{value:0},uFocus:{value:0},uFrame:{value:0},uPixel:this.resolve.uniforms.uPixel,uCabinPixel:{value:new ae}},!0)}resize(e,t,n,r,i){let a=ur[n].resolution*r,o=Math.round(e*a),s=Math.round(t*a),c=n<2?0:i===2||n>=3&&i!==0?4:2,l=n>=3||n===2&&r>=.92&&e*t<=24e5?c:0;this.world.samples!==l&&(this.world.dispose(),this.world.samples=l),this.world.setSize(o,s),this.cabin.samples!==c&&(this.cabin.dispose(),this.cabin.samples=c),this.cabin.setSize(e,t);for(let e of this.history)e.setSize(o,s);this.bright.setSize(Math.ceil(o/4),Math.ceil(s/4)),this.final.uniforms.uCabinPixel.value.set(1/e,1/t),this.resolve.uniforms.uPixel.value.set(1/o,1/s),this.valid=!1}reset(){this.valid=this.meterValid=!1,this.shutter.reset()}restoreCabin(e){if(this.cabinStored)return!1;let t=e.getRenderTarget();return e.setRenderTarget(this.cabin),e.clear(),e.setRenderTarget(t),this.cabinStored=this.holdCabin=!0,!0}render(e,t,n,r,i,a,o,s){let c=ur[n.quality],l=this.index,u=1-l;this.index=u;let d=this.history[u];this.cabinMask.value=s?this.transparent:this.cabin.texture,this.final.uniforms.uCabinZ.value=s?this.transparent:this.cabin.depthTexture,s?this.holdCabin?this.holdCabin=!1:this.cabinStored&&=(this.cabin.dispose(),!1):this.cabinStored=!0;let f=(t,n)=>{this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)};this.motion.update(t,r,a,this.valid);let p=this.resolve.uniforms;p.uHistory.value=this.history[l].texture,p.uPattern.value=(p.uPattern.value+1.37)%32,p.uHistoryWeight.value=this.valid&&n.quality>0?.812:0,p.uShutter.value=this.valid&&a>0?Math.min(.68,.006/Math.max(.003,i)):0,p.uPeripheral.value=s?.speedEffect??0,p.uSteps.value=c.ssr,p.uSamples.value=c.blur,f(this.resolve,d),this.photometry.uniforms.uImage.value=d.texture,f(this.photometry,this.spots);let m=this.meter.uniforms;m.uOld.value=this.meters[l].texture,m.uDelta.value=i,m.uReset.value=+!this.meterValid,f(this.meter,this.meters[u]),c.bloom&&(this.threshold.uniforms.uImage.value=d.texture,f(this.threshold,this.bright));let h=this.final.uniforms;h.uChase.value=!!s,h.uExposure.value=this.meters[u].texture,h.uImage.value=d.texture,h.uLate.value+=(Number(n.hour===1)-h.uLate.value)*(1-Math.exp(-i*3)),h.uEV.value=n.exposure,h.uShadows.value=n.contrast,h.uBloom.value=c.bloom,h.uAO.value=c.ao,h.uFocus.value=Number(o),h.uFrame.value+=1,f(this.final,null),this.valid=this.meterValid=!0}dispose(){for(let e of[this.world,this.cabin,this.bright,this.spots,...this.history,...this.meters])e.dispose();for(let e of[this.resolve,this.photometry,this.meter,this.threshold,this.final])e.dispose();this.transparent.dispose(),this.quad.dispose(),this.scatter.dispose()}},T2=class{seconds=0;frames=0;stable=0;delay=2;ceiling=60;probe;reset(e=1){this.seconds=this.frames=this.stable=0,this.delay=e,this.ceiling=60,this.probe=void 0}sample(e,t,n){if(e<=0||e>.12)return n;if(this.delay>0)return this.delay-=e,n;if(this.seconds+=e,this.frames++,this.seconds<1.6)return n;let r=this.frames/this.seconds*60/t;this.seconds=this.frames=0;let i=this.probe;if(this.probe=void 0,i&&r<i.fps*1.03)return this.ceiling=i.fps,this.stable=0,this.delay=.65,i.scale;r>this.ceiling*1.06&&(this.ceiling=60);let a=n;return r<this.ceiling*.895?(this.stable=0,n>.56&&(this.probe={scale:n,fps:r},a=Math.max(.56,n-(r<this.ceiling*.7?.16:.08)))):r>=this.ceiling*.988&&++this.stable>=3?(a=Math.min(1,n+.04),this.stable=0):r<this.ceiling*.975&&(this.stable=0),n!==a&&(this.delay=.65),Math.round(a*100)/100}},E2=[[0,-.1667],[-.25,.1667],[.25,-.3889],[-.375,-.0556],[.125,.2778],[-.125,-.2778],[.375,.0556],[-.4375,.3889]],e4=class{gpu;world=new xt;cabin=new xt;driver=new ao;headlights=new C_;rain=new E0(this.world,this.headlights);windshield=new C0(this.cabin);footwell=new mt(new ee(1.43,1.32).rotateX(-Math.PI/2).translate(0,.89,-.08),new k({uniforms:{eye:this.windshield.uniforms.uGlassEye,lens:this.windshield.uniforms.uGlassView},colorWrite:!1,vertexShader:`
        uniform vec3 eye;
        uniform mat3 lens;
        void main(){
          vec3 clip=lens*(position-eye);
          gl_Position=vec4(clip.xy,-.98*clip.z,clip.z);
        }`,fragmentShader:`void main(){gl_FragColor=vec4(0.);}`}));mirrors=new my(this.cabin,this.world);glass=new nv;pavement=new Cy;traffic;screenGlass;post;scale=1;idle=!1;power=-1;quality=-1;jitter=0;resolution=new T2;width=0;height=0;constructor(e){let t=this.gpu=new ht({canvas:e?.canvas,context:e,alpha:!1,antialias:!1});if(!t.extensions.has(`EXT_color_buffer_float`))throw Error(`Для HDR потребуется WebGL 2 с расширением EXT_color_buffer_float.`);t.shadowMap.enabled=!0,t.shadowMap.type=1,t.toneMapping=4,t.toneMappingExposure=oi.baseExposure,t.info.autoReset=!1,this.footwell.name=`Салон · отсечение под панелью`,this.footwell.visible=this.footwell.frustumCulled=!1,this.footwell.renderOrder=-1e3,this.world.add(this.footwell),this.world.matrixWorldAutoUpdate=!1,t.setClearColor(0,0),document.body.prepend(t.domElement),t.domElement.addEventListener(`webglcontextrestored`,()=>location.reload()),this.post=new w2(ov,{...this.windshield.uniforms,...this.glass.uniforms}),this.post.scatter.headlights(this.headlights.uniforms)}resize(e,t){let n=q?t===0?62e4:95e4:en[t===1&&e>2?2:t].pixels,r=Math.min(q?2:1.7,devicePixelRatio,Math.sqrt(n/(innerWidth*innerHeight)));this.width=Math.max(2,Math.floor(innerWidth*r)),this.height=Math.max(2,Math.floor(innerHeight*r));let i=this.gpu.domElement;(i.width!==this.width||i.height!==this.height)&&this.gpu.setSize(this.width,this.height,!1),this.driver.resize(this.width,this.height,innerWidth),this.post.resize(this.width,this.height,e,this.scale,t),this.power=t,this.quality=e}reset(e=!1){this.driver.reset(),e||this.windshield.reset(),this.post.reset(),this.glass.reset(),this.pavement.tracks.reset(),this.mirrors.reset(),this.traffic?.probe.reset(),this.resolution.reset()}budget(e,t){if(t.quality!==this.quality||t.power!==this.power||!t.dynamic&&this.scale!==1){this.scale=1,this.resolution.reset(1.5),this.resize(t.quality,t.power);return}if(!t.dynamic||this.idle)return;let n=this.resolution.sample(e,en[t.power].fps||60,this.scale);n!==this.scale&&(this.scale=n,this.post.resize(this.width,this.height,this.quality,this.scale,this.power))}jitterAmplitude(e){return 1.65*(1-(this.post.world.samples>1?.78:.4)*M.smoothstep(e,.1,.59))}render(e,t,n,r,i,a,o=[1,1,.48,.28][e.hour],s=_[e.weather].wet,c=1,l=n,u=v(e.weather,i.s,l),d){let{s:f,speed:p,lateralSpeed:m,yawRate:h}=i;this.budget(t,e);let{gpu:g,post:y,driver:b}=this,{world:x,local:S}=d??b;g.info.reset(),this.world.updateMatrixWorld(),this.headlights.render(g,this.world,x,S,e.quality,c),this.rain.update(f,u,o,e.quality,y.world.height,this.headlights,c,p,r,m,_[e.weather].id===`snow`),this.traffic?.probe.update(g,this.world,f,l,p,e.quality,o),d||this.mirrors.update(g,S,x,n,e.quality,this.scale,s,o,f,p,a,r,this.traffic?.frames,u),d||this.screenGlass?.render(g,this.cabin,S,this.world,x,e.quality,n,b.close,t),this.pavement.render(g,this.world,x,f,s,e.quality,this.scale);let[C,w]=E2[this.jitter++%8];if(e.quality>0){let e=x.projectionMatrix.elements,t=this.jitterAmplitude(Math.abs(p)*r);e[8]=(C+.0546875)*t/y.world.width,e[9]=w*t/y.world.height,x.projectionMatrixInverse.copy(x.projectionMatrix).invert()}this.traffic?.occupants.project(g,x,y.world,e.quality);try{this.footwell.visible=!d,g.setRenderTarget(y.world),g.render(this.world,x)}finally{this.footwell.visible=!1,this.pavement.end(),this.traffic?.occupants.end()}y.scatter.render(g,x,y.world,f,o,s,l,S,c,e.quality,a,u),d||(g.setRenderTarget(y.cabin),g.render(this.cabin,S),g.setRenderTarget(null),this.glass.update(g,this.cabin,S,e.quality,n,b.close),this.windshield.illuminate(f,this.headlights.uniforms.uBeamView.value,m,h,o),this.windshield.expose(g,S,y.cabin.height),y.shutter.update(S,r,e.quality>=2&&!b.close,e.hands)),y.render(g,x,e,this.traffic?.frames,t,r,b.close,d),e.quality>0&&x.updateProjectionMatrix()}},t4=96,n4=`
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
`,r4=`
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
`;function i4(e){return new O(new Float32Array(t4*e),e).setUsage(rt)}var a4=class{head=i4(4);tail=i4(4);style=i4(4);mesh;constructor(e){let t=new at,n=[],r=[];for(let e of[4,3,5,-1,1,-2,2]){let t=n.length/3;n.push(-1,-1,e,1,-1,e,1,1,e,-1,1,e),r.push(t,t+1,t+2,t,t+2,t+3)}t.setAttribute(`position`,new E(n,3)),t.setIndex(r),t.setAttribute(`front`,this.head),t.setAttribute(`rear`,this.tail),t.setAttribute(`style`,this.style);let i=new k({vertexShader:n4,fragmentShader:r4,uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205});this.mesh=new ge(t,i,t4),this.mesh.name=`Встречные фары`,this.mesh.renderOrder=2,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(rt),this.mesh.count=0}add(e,t,n,r,i,a,o,s){let{head:c,tail:l}=t,u=this.mesh.count++;this.mesh.setMatrixAt(u,e),this.head.setXYZW(u,c[0],c[1],c[2],n),this.tail.setXYZW(u,l[0],l[1],l[2],r),this.style.setXYZW(u,i,a,o,s)}commit(){this.mesh.visible=this.mesh.count>0,this.mesh.visible&&(this.mesh.instanceMatrix.needsUpdate=this.head.needsUpdate=this.tail.needsUpdate=this.style.needsUpdate=!0)}dispose(){this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},o4=`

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
        bool player=i==int(uPlayerLamp.x);
        if(ahead&&player&&uDriver.w<.5)continue;
        float offset=s-(ahead?front.y:back.y);
        float span=ahead?offset:-offset;
        if(span<-.6)continue;
        float width=abs(x-(ahead?front.x:back.x))-(ahead?front.w:back.z);
        vec4 lens=uLens[i];
        float dy=y-(ahead?lens.x:lens.y);
        float gain=smoothstep(-.6,.64,span)*(1.-smoothstep(4.,8.,span))*lens.w;
        gain/=1.+.42*width*width+.175*span*span;
        vec3 hue=ahead?vec3(.122,.153,.213):vec3(.41,.013,.005)*back.w;
        if(!ahead&&indicatorOn(lens.z,x-back.x))hue+=vec3(.37,.082,.002);
        if(!ahead&&player&&uPlayerLamp.y>0.)hue+=vec3(.17,.21,.27);
        glow+=hue*gain*(.24+.46*exp(-4.2*abs(dy)))*(.33+.67*dim);
      }
      glint+=detail*glow;
    }
    return base+glint*(.62+.51*wet)*dim;
  }
`;function s4(){let e=document.createElement(`canvas`);e.width=1024,e.height=512;let t=e.getContext(`2d`);function n(e,n,r,i){t.fillStyle=i,t.beginPath(),t.arc(e,n,r,0,Math.PI*2),t.fill()}function r(e,n){t.fillStyle=n,t.fill(new Path2D(e))}let i=`#3d4647`,a=`#171a1c`,o=`#eaf3ea`;t.fillStyle=a,t.fillRect(0,0,1024,512),t.fillStyle=`#ffcb0b`,t.fillRect(5,5,246,502),n(128,117,105,o),n(128,117,97,`#124999`),r(`M40 87H119V117H88L132 159L111 179L68 136V164H40V87Z`,o),r(`M138 87H216V164H188V136L145 179L124 159L168 117H138Z`,o),t.fillStyle=o,t.fillRect(66,239,124,247);for(let e of[0,77,154])t.save(),t.translate(0,e),r(`M66 288L128 240L190 288V330L128 282L66 330Z`,`#bd1917`),t.restore();t.translate(256,0),t.fillStyle=i,t.fillRect(10,6,236,500),t.fillStyle=a,t.fillRect(16,12,224,486);for(let e of[134,378]){n(128,e,105,`#070909`),n(128,e,88,e===134?`#45191b`:`#1cc988`);for(let t=-7;t<8;t++)for(let r=-7;r<8;r++)t*t+r*r<58&&n(128+11*t,e+11*r,3.8,e===134?`#76231e`:`#c3ffcf`);for(let t of[32,224])for(let r of[-1,1])n(t,e+98*r,5,`#73716b`)}t.translate(256,0),t.fillStyle=`#71828b`,t.fillRect(7,7,242,498),t.fillStyle=`#9aa8ad`,t.fillRect(17,14,222,481),t.fillStyle=`#263742`,t.fillRect(32,33,192,132),t.fillStyle=`#2dcc97`,t.fillRect(42,43,172,111),t.fillStyle=`#fff`,t.font=`bold 86px Arial`,t.textAlign=`center`,t.fillText(`T`,128,128),t.fillStyle=`#30373b`,t.fillRect(44,199,168,31),t.fillStyle=`#131b25`,t.fillRect(54,201,148,11);for(let e=0;e<9;e++)t.fillStyle=`#51636a`,t.fillRect(59,359+e*11,138,4),t.fillStyle=`#b8c5cb`,t.fillRect(59,363+e*11,138,2);for(let e of[30,226])for(let t of[24,480])n(e,t,5,i);t.translate(256,0),t.fillStyle=`#12161b`,t.fillRect(9,8,238,496),t.fillStyle=`#2f3536`;for(let e=0;e<32;e++)t.fillRect(16,15+e*15,224,4);t.save(),t.beginPath(),t.rect(11,28,234,451),t.clip();for(let e=-1;e<3;e++)t.save(),t.translate(0,e*181),r(`M0 200L128 8L256 200V282L128 90L0 282Z`,`#e7b226`),t.restore();t.restore();let s=new bt(e);return s.colorSpace=ot,s.anisotropy=4,s}var c4=`
  uniform sampler2D uCheckpoint;
  uniform vec4 uReceipt;
  vec3 receipt(vec2 uv,float lit){
    // Frosted lens with a narrow bright core and dark end caps.
    vec2 edge=abs(uv-.5);
    float core=1.-smoothstep(.19,.48,edge.x);
    float cap=1.-smoothstep(.476,.50,edge.y);
    return vec3(.009,.021,.019)+vec3(.11,4.35,1.10)*lit*cap*(.54+.46*core);
  }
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
`;function l4(){let e=document.createElement(`canvas`);e.width=512,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#058659`,t.fillRect(0,0,512,128),t.fillStyle=t.strokeStyle=`#e3ffe9`,t.lineWidth=5,t.strokeRect(4,4,504,120),t.fillRect(55,20,45,88),t.beginPath(),t.arc(117,31,9,0,Math.PI*2),t.fill(),t.lineWidth=11,t.lineCap=`round`,t.lineJoin=`round`;for(let e of[`M85 62 L100 43 L119 48 L130 65 L146 60`,`M108 45 L122 73 L152 98`,`M122 73 L98 80 L106 103`,`M372 66 H464 M399 40 L372 66 L399 92`])t.stroke(new Path2D(e));t.font=`bold 45px Arial`,t.textAlign=`center`,t.fillText(`ВЫХОД`,260,80);let n=new bt(e);return n.colorSpace=ot,n.anisotropy=4,n}var u4=`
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
    float openSide=1.-smoothstep(6.,31.,min(abs(s-${H.tunnels[0][0]}.),abs(s-${H.tunnels[0][1]}.)));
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
        vec4 lens=uLens[i];
        float ty=mix(1.13,lens.y,f),ts=mix(uDriver.x,car.y,f);
        float smear=exp(-abs(s-ts)*.72-abs(y-ty)*5.45);
        vec3 hue=vec3(.57,.027,.014)*car.w;
        if(indicatorOn(lens.z,x-car.x))hue+=vec3(.36,.085,.003);
        if(i==int(uPlayerLamp.x)&&uPlayerLamp.y>0.)hue+=vec3(.22,.26,.34);
        total+=hue*smear*exp(-offset*.138)*lens.w;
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
`,d4=0x9accfa,f4=0xffce81,p4=[..._s.lamps,...fs].sort((e,t)=>e[0]-t[0]).map(([e,t,n,r=0,i=0])=>{let a=i===1?6.85:i===2?9.72:i===3?5.78:8.47,o=i===1?1.12:i===2?1.95:0,s=i?Math.sin(e*.01+i)+Math.sin(n*.038)>.53:(t-n)%7>=1,c=V(e);return{s:e,x:t,z:n,height:a,arm:o,angle:r,cool:s,glare:(c.x-t)**2+(c.z-n)**2<329**2&&(!!o||e%3==0),tint:s?d4:f4,east:t+o*Math.cos(r),south:n-o*Math.sin(r)}}),m4=(ps[`4853,72919`]?.[1]??[]).flatMap(([e,t,n,r],i)=>Array.from({length:5},(a,o)=>{let s=((o+.5)/5-.5)*n;return{east:e+s*Math.cos(r)+3.39*Math.sin(r),south:t-s*Math.sin(r)+3.39*Math.cos(r),cool:(o+i*5)%3==0}})),{width:h4,height:g4,step:_4,east:v4,south:y4}={width:1024,height:2048,step:12,east:-3400,south:-5200};function b4(){let e=new Uint8ClampedArray(h4*g4*4);for(let t=2;t<e.length;t+=4)e[t]=e[t+1]=128;function t(t,n,r,i){let a=(t-v4)/_4-.5,o=(n-y4)/_4-.5,s=Math.max(0,Math.ceil(a-4)),c=Math.min(h4-1,Math.floor(a+4)),l=Math.max(0,Math.ceil(o-4)),u=Math.min(g4-1,Math.floor(o+4));for(let t=l;t<=u;t++)for(let n=s;n<=c;n++){let s=a-n,c=o-t,l=Math.hypot(s,c);if(l>4)continue;let u=(t*h4+n)*4,d=i*(1-.25*l)**1.39/(1+.16*l*l),f=d*117/Math.max(.5,l);e[u+ +!!r]+=d*236,e[u+2]+=s*f,e[u+3]+=c*f}}for(let e of p4)t(e.east,e.south,e.cool,e.height*.107);for(let e of m4)t(e.east,e.south,e.cool,.83);for(let[e,n]of hs[2])t(e,n,!1,.84);let n=new j;for(let e=0;e<3e4;e+=36)if(!Cr(e,2)){n.setHex(hi(e,!1));for(let r of[-1,1]){let i=V(e,na(e,r));i.y<1.6||i.y>18||t(i.x,i.z,n.b>n.r,.94*Math.max(n.b,n.r))}}let r=new Ct(new Uint8Array(e.buffer),h4,g4);return r.magFilter=r.minFilter=yt,r.name=`Направление и яркость уличного света`,r.needsUpdate=!0,To(r)}var x4=`
  uniform sampler2D uStreet;
  vec3 streetLight(vec3 world,vec3 normal){
    if(world.y>42.)return vec3(0.);
    vec2 uv=(world.xz-vec2(${v4}.,${y4}.))/vec2(${h4*_4}.,${g4*_4}.);
    if(any(lessThan(uv,vec2(.001)))||any(greaterThan(uv,vec2(.999))))return vec3(0.);
    vec4 lights=texture2D(uStreet,uv);
    vec2 flux=lights.ba-vec2(128./255.);
    float side=.24+.76*sat(.37+dot(flux,normal.xz)*3.4);
    float reach=1./(1.+sq((world.y-8.5)*.068));
    float top=1.-smoothstep(19.,42.,world.y);
    return (vec3(.39,.177,.059)*lights.r+vec3(.121,.223,.384)*lights.g)*reach*side*top;
  }
`,J=function(e){return e[e.Brick=0]=`Brick`,e[e.Balcony=1]=`Balcony`,e[e.Office=2]=`Office`,e[e.Stone=3]=`Stone`,e[e.Warehouse=4]=`Warehouse`,e[e.Trim=5]=`Trim`,e[e.Light=6]=`Light`,e[e.Beacon=7]=`Beacon`,e[e.Tree=8]=`Tree`,e[e.Louvre=9]=`Louvre`,e[e.Seam=10]=`Seam`,e[e.Mansard=11]=`Mansard`,e[e.Shop=12]=`Shop`,e[e.Turret=13]=`Turret`,e[e.Panel=14]=`Panel`,e[e.Loggia=15]=`Loggia`,e}({}),S4=`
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
`,C4=x4+`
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
`,w4=`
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
`;function T4(){let e=[],t=[],n=[];function r(r,i,a=1){let o=e.length/3,s=0;r.forEach(([c,l],u)=>{let d=r[Math.max(0,u-1)],f=r[Math.min(r.length-1,u+1)],p=f[0]-d[0],m=f[1]-d[1],h=a/Math.hypot(p,m);u&&(s+=Math.hypot(c-d[0],l-d[1]));for(let n of[-1,1])e.push(c,l,0),t.push(-m*h*n,p*h*n,n,s+i*100);if(u){let e=o+u*2;n.push(e-2,e-1,e,e,e-1,e+1)}})}let i=(e,t)=>[.94+t*Math.cos(e),5.87+t*Math.sin(e)];for(let e=0;e<6;e++){let t=e*Math.PI/3+Math.PI/6;r([i(t,.035),i(t,.78)],0),r([i(t-.36,.638),i(t,.36),i(t+.36,.638)],0,.81),r([i(t,.232),i(t+Math.PI/6,.165),i(t+Math.PI/3,.232)],1,.68)}for(let e of[0,.17]){let t=[],n=[];for(let r=0;r<=16;r++){let i=r/16;t.push([1.98*i**1.8,4.03+1.51*i+.18*Math.sin(i*5.7)-e*(1-i)]),n.push([.05+1.82*i,6.22+.56*Math.sin(2.94*i)+.18*i+e*i])}r(t,1,.75),r(n,1,.75)}let a=new at;return a.setIndex(n),a.setAttribute(`position`,new E(e,3)),a.setAttribute(`edge`,new E(t,4)),a}var E4=class{at=NaN;timeOfDay={value:1};mesh=new ge(T4(),new k({transparent:!0,depthWrite:!1,side:2,...b0,uniforms:{night:this.timeOfDay},vertexShader:`
      attribute vec4 edge;
      varying vec4 vLine;
      void main(){
        vec4 p=instanceMatrix*vec4(position,1.);
        float d=distance(p.xyz,cameraPosition);
        float footprint=.083+.0015*d;
        p.xyz+=mat3(instanceMatrix)*vec3(edge.xy*footprint,0.);
        float fade=(1.-smoothstep(83.,255.,d))*.11/footprint;
        vLine=vec4(edge.z,mod(edge.w,100.),step(50.,edge.w),fade);
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      varying vec4 vLine;
      uniform float night;
      void main(){
        float x=vLine.x*vLine.x;
        float bead=.87+.13*cos(vLine.y*98.);
        float tube=(2.7*exp(-43.*x)*bead+.29*exp(-3.85*x))*vLine.w;
        vec3 led=mix(vec3(.63,.8,1.),vec3(1.,.51,.13),vLine.z);
        gl_FragColor=vec4(led*tube*mix(.36,1.,night),1.);
      }`}),32);constructor(e){this.mesh.name=`Новогодняя подсветка опор`,this.mesh.material.forceSinglePass=!0,this.mesh.renderOrder=6,this.mesh.frustumCulled=!1,e.add(this.mesh)}update(e,t,n){let r=this.mesh;if(this.timeOfDay.value=t,r.visible=n,!n)return;let i=Math.round(e/H.lampSpacing);if(i!==this.at){this.at=i;let e=new A;r.count=0;for(let t=i-7;t<=i+7;t++){let n=t*H.lampSpacing,i=n>9450&&n<13360||n>16980&&n<21300,a=H.tolls.some(e=>Math.abs(e-n)>80&&Math.abs(e-n)<340);if(!(!(i||a)||tr(n)||Cr(n,2)))for(let t of[-1,1]){let i=(t<0?H.left:ua(n))+t*.52,a=V(n,i);e.makeRotationY(-a.yaw+(t>0?Math.PI:0)).setPosition(a.x,a.y,a.z),r.setMatrixAt(r.count++,e)}}r.instanceMatrix.needsUpdate=!0}r.visible=r.count>0}};function e3(){let e=new Uint8Array(65536),t=ea(0xccf219);for(let n=0;n<e.length;n++)e[n]=Math.round(255*t());let n=new Ct(e,256,256,lt);return n.wrapS=n.wrapT=gt,n.generateMipmaps=!0,n.minFilter=ut,n.magFilter=yt,n.needsUpdate=!0,n}var t3=`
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
`,n3=ti+w_+`
  uniform vec4 uDriver; // s, x, steering heading relative to the road, beam
  uniform float uRainRate,uSnow;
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
    return step(${H.tunnels[0][0]}.,s)-step(${H.tunnels[0][1]}.,s);
  }
`,r3=new j(oi.daySky),i3=new j(4411492),a3=class{scene;uniforms={uReceipt:{value:new D},uDuelLine:{value:-1e4},uSun:{value:new T(-.861,0,-.508)},uDriver:{value:new D},uWeather:{value:new D},uRainRate:{value:0},uSnow:{value:0},uMist:{value:new j},uHaze:{value:.0023},uPlayerLamp:{value:new ae(-1,0)},uLens:{value:Array.from({length:12},()=>new D)},uFront:{value:Array.from({length:12},()=>new D)},uRear:{value:Array.from({length:12},()=>new D)},uCount:{value:0}};fog=new ne(oi.nightSky,.0023);sky;lights;lamps;nearby=[];constructor(e,t){this.scene=e,Object.assign(this.uniforms,t.uniforms),e.fog=this.fog}async load(e){let[t,n]=await Promise.all([new te().loadAsync(`./world/sky.jpg`),e.environment()]);t.wrapS=gt,t.colorSpace=ot,this.scene.environment=n,this.sky=new mt(new St(1050,48,20),new k({depthWrite:!1,side:1,uniforms:{...this.uniforms,panorama:{value:t},uClouds:{value:e3()}},vertexShader:`
        varying vec3 vDir;
        void main(){
          vDir=position;
          vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
          gl_Position=p.xyww;
        }`,fragmentShader:n3+w4+t3+`
        varying vec3 vDir;
        void main(){
          vec3 d=normalize(vDir);
          vec3 sky=horizon(d);
          sky=citySkyline(sky,d);
          if(uSnow>0.)sky=mix(sky,uMist*(1.-.56*smoothstep(.04,.77,d.y)),.52+.22*exp(-abs(d.y)*12.));
          gl_FragColor=vec4(sky,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-990,this.scene.add(this.sky)}receipt(e,t,n){let r=this.uniforms.uReceipt.value;if(!n){r.w=0;return}let i=Tn(e);r.set(pa(t,i,-1),pa(t,i,1),e+B.receipt,n)}playerLights(e,t,n,r){let i=this.uniforms,{x:a,y:o,z:s,w:c}=i.uDriver.value,l=Math.min(i.uCount.value,i.uRear.value.length-1);i.uCount.value=l+1;let{lamp:u,tailLamp:d,reverseLamp:f}=h,p=Math.sin(s),m=Math.cos(s),g=t&&n?2:t?-1:+!!n;i.uPlayerLamp.value.set(l,r?f.x:0),i.uRear.value[l].set(o-p*d.z,a-m*d.z,d.x,e?1:c?.39:0),i.uFront.value[l].set(o-p*u.z,a-m*u.z,s,u.x),i.uLens.value[l].set(u.y,d.y,g,1)}update(e,t,n,r,i,a,o,s,c,l=0,u=!1){let d=this.uniforms,f=tr(e,12);if(d.uSun.value.x=c===2?.861:-.861,d.uDriver.value.set(e,t,n,r),d.uWeather.value.set(a,o,f,i),d.uRainRate.value=l,d.uSnow.value=Number(u),u&&!this.lights&&(this.lights=new E4(this.scene)),this.lights?.update(e,a,u),d.uHaze.value=this.fog.density=M.lerp(oi.fogDay,oi.fogNight,a)*(.76+o*.4+.288*l)*(1-f*.43),this.scene.environmentIntensity=M.lerp(oi.environmentEvening,oi.environmentNight,a)*(1-f*.7),this.fog.color.set(oi.nightSky).lerp(r3,R(1-a)*.45),u){let e=1-f;d.uHaze.value=this.fog.density*=1+.64*e,this.scene.environmentIntensity*=1+.38*e,this.fog.color.lerp(i3,.75*e*a)}d.uMist.value.copy(this.fog.color),d.uPlayerLamp.value.set(-1,0),this.nearby.length=0;for(let t of s)t.s>e-86&&t.s<e+128&&this.nearby.push(t);let p=t=>Math.abs(t.s-e)*(t.s<e?1.46:1);this.nearby.sort((e,t)=>p(e)-p(t));let m=d.uCount.value=Math.min(this.nearby.length,d.uRear.value.length),h=this.nearby.length>m?Math.min(126,p(this.nearby[m])):126;for(let e=0;e<m;e++){let t=this.nearby[e],n=this.lamps?.(t),r=n?.tail[2]??t.length*.49,i=n?.head[2]??-t.length*.49;d.uRear.value[e].set(t.x-t.yaw*r,t.s-r,n?.tail[0]??t.width*.365,t.brake?1:.39);let a=1-M.smoothstep(p(t),h*.72,h);d.uLens.value[e].set(n?.head[1]??.69,n?.tail[1]??.81,t.blink?t.indicator:0,a),d.uFront.value[e].set(t.x-t.yaw*i,t.s-i,t.yaw,n?.head[0]??t.width*.36)}}},Y=function(e){return e[e.Concrete=0]=`Concrete`,e[e.Steel=1]=`Steel`,e[e.Lamp=2]=`Lamp`,e[e.Barrier=3]=`Barrier`,e[e.Reflector=4]=`Reflector`,e[e.Panel=5]=`Panel`,e[e.Window=6]=`Window`,e[e.Wire=7]=`Wire`,e[e.LightGuide=8]=`LightGuide`,e[e.Spire=9]=`Spire`,e[e.Port=10]=`Port`,e[e.Stadium=11]=`Stadium`,e[e.Lining=12]=`Lining`,e[e.Exit=13]=`Exit`,e[e.Rail=14]=`Rail`,e[e.Sail=15]=`Sail`,e[e.Diverter=16]=`Diverter`,e[e.Signal=17]=`Signal`,e[e.Reader=18]=`Reader`,e[e.Cushion=19]=`Cushion`,e[e.Guard=20]=`Guard`,e[e.LightWell=21]=`LightWell`,e[e.TubeBand=22]=`TubeBand`,e[e.Kerb=23]=`Kerb`,e[e.Receipt=24]=`Receipt`,e}({});function o3(e,t){return new k({uniforms:{...e.uniforms,uConcrete:{value:t},uExit:{value:l4()},uCheckpoint:{value:s4()}},vertexShader:`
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
        if(style.x==0.||style.x==1.||style.x==3.||style.x==14.||style.x==12.||(style.x>=21.&&style.x<24.)){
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
        if(style.x<12.){${S4}}
        if(style.x==5.||style.x==15.)vStyle.z+=position.y*length(instanceMatrix[1].xyz);
        vWorld=p.xyz;
        vec4 eye=viewMatrix*p;
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:n3+w4+`
      uniform sampler2D uConcrete;
      centroid varying vec3 vWorld,vNormal,vColor,vStyle;
      centroid varying float vStation;
      centroid varying vec2 vUV,vBlock,vRight;
      float grid(float x,float edge) {
        float aa=fwidth(x)*.66+.0001;
        return (1.-smoothstep(edge-aa,edge+aa,abs(fract(x)-.5)))*(1.-smoothstep(.2,.8,aa));
      }
      ${C4}
      ${m_}
      ${u4}
      ${o4}
      ${c4}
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
        }else if(kind==24){
          float strip=min(abs(x-uReceipt.x),abs(x-uReceipt.y));
          float lit=abs(s-uReceipt.z)<.1&&strip<.01?uReceipt.w:0.;
          c=fogged(receipt(vUV,lit),d);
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
          float roof=1.-smoothstep(10.,17.,min(abs(s-${H.tolls[0]}.),min(abs(s-${H.tolls[1]}.),abs(s-${H.tolls[2]}.))));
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
          if(uSnow>0.&&tunnel<.5&&(kind==0||kind==1||kind==3||kind==14||kind==20)){
            float ice=texture2D(uConcrete,tc*vec2(.17,.43)).r;
            float cap=smoothstep(.39,.84,N.y+.46*(ice-.5));
            if(kind==3||kind==14||kind==20){
              float dust=1.-smoothstep(.06,.32+.1*ice,y+.04*sin(.5*s)+.12*ice);
              cap=max(cap,.84*dust);
            }
            c=mix(c,light*vec3(.49,.58,.67)*(.87+.22*ice),cap);
          }
          if(y>7.&&kind==0)c+=vec3(.037,.067,.112)*(.36+.64*abs(N.z));
          c=fogged(c,d);
        }
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function s3(e){return new k({uniforms:{...e.uniforms},transparent:!0,depthWrite:!1,...b0,vertexShader:`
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
      }`})}function c3(e,t,n,r,i,a=!1){let o=0xb3bdc6,s=5989486,c=r;e.box(c(0,.42),.46,.92,.58,Y.Concrete,9607069),e.box(c(0,.89),.492,.071,.63,Y.Steel,s),e.box(c(0,1.04),.297,.325,.431,Y.Steel,o),e.arch(c(0,0),c(i+.61,0),o),a||(e.box(c(0,1.25),.292,.059,.419,Y.Steel,s),e.box(c(.118,1.642),.042,.449,.185,Y.Steel,8687256));let l=hi(t,!1),u=(e,t)=>c(i+e,t+e*.302),d=-.294*n;if(e.box(u(0,9.188),1.326,.115,.314,Y.Steel,s,0,0,d),e.box(u(0,9.112),1.285,.056,.282,Y.Steel,3423561,0,0,d),a)e.box(u(0,9.072),1.087,.034,.211,Y.Lamp,l,0,0,d);else{for(let t of[-.383,0,.383])e.box(u(t,9.066),.364,.036,.201,Y.Lamp,l,0,0,d);e.box(u(.645,9.129),.05,.208,.303,Y.Steel,s,0,0,d),e.box(u(-.67,9.148),.06,.186,.317,Y.Steel,o,0,0,d)}e.flare(u(0,8.967),l,a?7.2:8.36,a?.97:1.13)}function l3(e,t,n,r){let i=n+r*.52;c3(e,t,r,(e,n)=>[i-r*e,n,t],r*(i-na(t,r)))}var u3=new Int16Array([-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-217,-218,-220,-221,-222,-220,-216,-213,-209,-206,-204,-202,-202,-203,-198,-197,-205,-210,-208,-203,-204,-207,-208,-202,-194,-186,-182,-181,-181,-181,-182,-190,-198,-205,-213,-221,-225,-226,-225,-226,-228,-227,-219,-214,-213,-201,-183,-172,-167,-164,-161,-159,-158,-159,-160,-158,-158,-158,-159,-162,-161,-158,-158,-160,-161,-160,-159,-158,-161,-166,-172,-184,-204,-228,-251,-274,-297,-320,-342,-361,-382,-406,-407,-394,-379,-367,-357,-348,-339,-326,-301,-272,-251,-237,-228,-220,-214,-215,-226,-245,-266,-293,-331,-372,-402,-415,-417,-416,-421,-430,-434,-428,-421,-418,-413,-407,-395,-378,-360,-334,-295,-258,-224,-201,-194,-198,-205,-207,-205,-202,-199,-198,-196,-195,-200,-210,-216,-217,-216,-212,-209,-205,-204,-211,-230,-242,-250,-253,-250,-252,-251,-244,-239,-236,-232,-226,-216,-207,-209,-224,-244,-268,-295,-332,-376,-420,-460,-490,-510,-518,-520,-518,-514,-511,-508,-504,-500,-496,-491,-486,-481,-476,-469,-453,-432,-410,-388,-364,-338,-311,-284,-264,-262,-268,-267,-251,-228,-204,-178,-147,-114,-87,-78,-77,-79,-81,-83,-84,-81,-79,-78,-74,-72,-71,-71,-70,-70,-70,-69,-67,-65,-66,-70,-75,-81,-81,-73,-66,-70,-79,-87,-88,-89,-88,-87,-86,-85,-86,-89,-93,-98,-98,-94,-93,-93,-93,-94,-95,-96,-97,-98,-98,-97,-93,-89,-86,-82,-79,-80,-84,-89,-93,-93,-92,-92,-94,-98,-102,-104,-105,-105,-101,-92,-82,-73,-64,-61,-61,-62,-63,-64,-66,-68,-69,-70,-70,-71,-72,-75,-81,-87,-97,-113,-130,-140,-143,-144,-145,-150,-162,-170,-167,-159,-161,-171,-182,-189,-196,-205,-218,-228,-233,-237,-237,-233,-229,-226,-223,-219,-213,-206,-201,-204,-212,-216,-214,-210,-206,-202,-199,-196,-196,-198,-201,-207,-215,-223,-229,-230,-228,-226,-225,-223,-221,-219,-218,-215,-212,-208,-205,-201,-199,-197,-196,-198,-201,-204,-208,-214,-220,-221,-218,-217,-221,-224,-223,-220,-221,-226,-232,-233,-228,-221,-213,-208,-206,-206,-210,-214,-218,-219,-220,-220,-220,-221,-223,-225,-226,-225,-227,-234,-242,-243,-237,-236,-239,-233,-225,-218,-212,-207,-206,-207,-209,-212,-216,-221,-226,-230,-235,-240,-246,-252,-258,-264,-269,-267,-259,-253,-250,-255,-259,-255,-246,-235,-221,-206,-198,-196,-196,-198,-199,-201,-213,-231,-239,-238,-236,-233,-231,-229,-227,-225,-224,-222,-221,-219,-218,-218,-220,-222,-223,-225,-226,-228,-230,-231,-227,-216,-201,-188,-180,-179,-180,-185,-183,-176,-185,-198,-204,-204,-201,-201,-202,-203,-206,-210,-222,-232,-223,-216,-221,-228,-233,-236,-234,-230,-222,-210,-202,-197,-195,-196,-197,-198,-200,-201,-202,-204,-206,-208,-210,-213,-218,-226,-228,-223,-220,-220,-218,-215,-218,-220,-219,-223,-228,-232,-237,-240,-242,-244,-247,-246,-238,-231,-226,-224,-229,-236,-237,-222,-207,-205,-214,-216,-211,-211,-215,-217,-214,-209,-207,-206,-201,-196,-198,-206,-217,-223,-220,-221,-220,-218,-218,-213,-212,-218,-225,-230,-231,-230,-230,-234,-240,-239,-233,-230,-228,-226,-224,-223,-221,-220,-218,-217,-216,-215,-212,-207,-207,-212,-218,-223,-230,-236,-239,-241,-241,-239,-237,-235,-231,-227,-224,-220,-220,-219,-216,-210,-206,-208,-206,-200,-196,-194,-192,-190,-188,-186,-184,-182,-180,-178,-177,-176,-174,-173,-174,-179,-188,-197,-206,-214,-219,-220,-220,-219,-218,-218,-217,-217,-216,-215,-215,-218,-226,-238,-237,-227,-216,-212,-218,-225,-229,-223,-215,-216,-219,-222,-224,-224,-221,-217,-214,-211,-212,-214,-217,-220,-224,-230,-238,-244,-239,-222,-212,-209,-206,-204,-201,-199,-197,-198,-206,-216,-227,-237,-247,-258,-268,-278,-284,-280,-276,-277,-274,-262,-248,-239,-232,-227,-225,-224,-223,-222,-222,-220,-219,-217,-215,-214,-212,-210,-209,-207,-206,-204,-203,-202,-201,-200,-199,-197,-195,-193,-190,-188,-185,-183,-181,-182,-183,-185,-187,-188,-190,-192,-194,-195,-196,-198,-199,-200,-201,-202,-203,-204,-205,-207,-208,-209,-210,-212,-213,-215,-216,-214,-209,-203,-200,-198,-197,-196,-192,-188,-186,-186,-186,-185,-183,-181,-180,-182,-185,-189,-193,-194,-189,-185,-186,-190,-192,-193,-193,-192,-189,-181,-173,-172,-174,-175,-175,-175,-176,-181,-190,-203,-217,-223,-222,-222,-225,-231,-235,-237,-236,-234,-235,-238,-239,-237,-228,-216,-202,-192,-186,-179,-172,-166,-161,-156,-154,-155,-155,-156,-156,-157,-157,-158,-158,-158,-153,-124,-98,-94,-93,-91,-87,-90,-97,-100,-99,-103,-130,-154,-158,-157,-157,-156,-156,-157,-160,-165,-170,-175,-179,-183,-183,-172,-153,-136,-129,-129,-131,-135,-140,-146,-152,-161,-168,-168,-167,-165,-163,-161,-159,-157,-155,-156,-159,-163,-167,-171,-175,-179,-183,-187,-190,-192,-192,-187,-179,-174,-170,-167,-164,-161,-157,-157,-159,-165,-172,-172,-167,-165,-165,-161,-158,-160,-165,-173,-180,-184,-186,-187,-188,-187,-188,-189,-192,-194,-192,-189,-186,-188,-192,-194,-191,-184,-180,-180,-182,-185,-189,-194,-197,-199,-197,-194,-192,-193,-194,-195,-195,-196,-198,-200,-204,-207,-210,-211,-209,-208,-206,-204,-203,-202,-202,-202,-203,-203,-205,-207,-211,-214,-215,-213,-210,-207,-206,-208,-211,-215,-218,-217,-213,-209,-205,-202,-200,-197,-196,-196,-196,-196,-197,-197,-195,-192,-189,-187,-186,-184,-184,-183,-182,-182,-182,-183,-183,-183,-183,-183,-183,-183,-184,-184,-186,-189,-192,-193,-194,-195,-197,-198,-199,-200,-199,-198,-196,-196,-196,-196,-197,-197,-198,-198,-199,-199,-200,-200,-201,-201,-202,-202,-202,-201,-199,-196,-192,-189,-186,-182,-179,-175,-172,-169,-166,-164,-165,-169,-172,-176,-179,-183,-186,-189,-192,-193,-190,-187,-183,-179,-175,-171,-167,-165,-164,-165,-168,-167,-162,-160,-161,-168,-183,-200,-214,-219,-221,-222,-221,-219,-216,-214,-214,-215,-216,-217,-215,-210,-204,-199,-196,-194,-192,-191,-190,-189,-188,-187,-186,-185,-185,-184,-183,-182,-181,-180,-179,-178,-177,-176,-176,-180,-189,-205,-229,-254,-279,-296,-295,-284,-268,-250,-236,-226,-217,-206,-195,-185,-177,-169,-161,-153,-141,-128,-128,-128,-122,-123,-123,-120,-121,-126,-122,-104,-94,-100,-118,-130,-133,-136,-139,-137,-139,-139,-139,-139,-139,-138,-138,-138,-138,-138,-138,-137,-137,-137,-136,-136,-135,-134,-134,-133,-133,-132,-132,-131,-131,-131,-131,-131,-131,-131,-131,-131,-131,-132,-132,-132,-132,-132,-132,-132,-132,-132,-132,-131,-131,-131,-130,-130,-129,-129,-129,-130,-131,-131,-132,-133,-134,-134,-135,-134,-133,-134,-135,-135,-131,-128,-125,-123,-122,-122,-123,-125,-126,-125,-123,-121,-120,-120,-121,-124,-125,-127,-130,-133,-135,-135,-133,-131,-124,-121,-119,-118,-120,-121,-123,-123,-123,-123,-123,-123]),d3=new Ce(bs.map(([e,t])=>new T(e,0,t))),f3=new T,p3=new T;function m3(e,t){let n=R((708-e)/366);d3.getPointAt(n,f3),d3.getTangentAt(n,p3);let r=vn(e)-.035-z(.2,1,n)*(vn(e)-2.61);return{x:f3.x+t*p3.z,y:r,z:f3.z-t*p3.x}}function h3(e,t,n){for(let r=Math.max(342,Math.ceil(t/6)*6);r<Math.min(n,708);r+=6){let t=(e,t,n=0)=>{let i=m3(r+n,e);return[i.x,i.y+t,i.z]},n=(n,i,a,o,s,c)=>e.worldLink(t(n,i),t(n,i,6),a,o,s,c,a>1?.78:.083,r);if(n(-.3,-.48,10.51,.79,Y.Concrete,8358292),n(-.3,-1.02,6.84,.81,Y.Concrete,0x9ca5ae),r%60==0&&r<636){let n=t(0,-1.37);e.worldLink(n,[n[0],-2,n[2]],2.45,2.48,Y.Concrete,9542564,.08,r),e.worldLink(t(-3.76,-1.84),t(3.76,-1.84),2.41,1.12,Y.Concrete,0xa2abb5,.08,r)}for(let i of[-5.33,4.73])i>0&&r>=636||(n(i,.12,.43,.49,Y.Barrier,0x999eaa),n(i,.5,.14,.26,Y.Rail,8620433),n(i,.92,.13,.091,Y.Steel,9608618),e.worldLink(t(i,.32),t(i,.91),.13,.14,Y.Steel,6976130,.01,r));if(r%36==0&&(e.worldLink(t(-5.4,.31),t(-5.4,8.83),.14,.14,Y.Steel,8622500,.03,r),e.worldLink(t(-5.4,8.8),t(-2.87,9.18),.12,.14,Y.Steel,8622500,.03,r),e.worldLink(t(-3.48,9.08),t(-2.46,9.08),.41,.138,Y.Lamp,hi(-r,!1),.01,r),e.worldFlare(t(-2.96,9),hi(-r,!1),6.4,.86)),r===636){let n=t(5.33,.51);e.worldBox(...n,.95,.96,.91,Y.Barrier,8884635,0,-.3,0,0,r),e.worldBox(...t(5.33,.91),.94,.17,.92,Y.Reflector,0xffc460,0,-.3,0,0,r)}}}var g3=[4454.5,30431.6,40662],_3=B.halfLength+4,v3=_3+216;function y3(e){for(let t of g3){let n=e-t;if(n>_3&&n<v3)return z(_3,_3+6,n)*(1-z(v3-14,v3,n))}return 0}var b3=45864,x3=6,S3=[-1,1];function C3(e){let t=R(e/36,0,u3.length-4),n=Math.floor(t),r=t-n,i=u3[n],a=u3[n+1],o=u3[n+2],s=u3[n+3],c=-i+3*(a-o)+s,l=3*(i-2*a+o),u=3*(o-i);return(((c*r+l)*r+u)*r+i+4*a+o)/60}function w3(e,t,n,r){return z(t-r,t,e)*(1-z(n,n+r,e))}function T3(e){return(2+2*z(588,732,e)-w3(e,2280,3372,168)-z(22272,22464,e)-z(40956,41148,e))*(H.laneWidth*.5)}var E3=e=>-10.2*z(7188,7608,e)*(1-z(11448,11904,e));function e6(e){let t=C3(e),n=Tr(e)-T3(e)-2.48,r=t+ca(e),i=.5*(r+n-Math.hypot(r-n,.47));if(e<837){let t=Math.max(0,360-e),n=-15.85-1.48*z(426,600,e)-4.77*z(584,774,e)-t*t*t*1155e-8;return n+(i-n)*z(720,837,e)}return i+=(-19.6-i)*w3(e,12640,13263,180),i+=(-22.4-i)*w3(e,18145,18726,168),i+=(-22.4-i)*w3(e,16452,16746,114),e>45237&&(i+=1.04*z(45237,45428,e)),i*(1-w3(e,7872,11196,252))}function t6(e,t){let n=e<360,r=V(e,e6(e)+(n?0:t));if(n){let n=V(e-1,e6(e-1)),i=V(e+1,e6(e+1));r.yaw=Math.atan2(i.x-n.x,n.z-i.z),r.x+=t*Math.cos(r.yaw),r.z+=t*Math.sin(r.yaw)}return r.y+=E3(e),r}function n6(e,t,n){if(e>=360)return[t,n,e];let r=t6(e,t-e6(e)),i=e;for(let e=0;e<7;++e){let e=V(i);i+=(r.x-e.x)*Math.sin(e.yaw)-(r.z-e.z)*Math.cos(e.yaw)}let a=V(i);return[(r.x-a.x)*Math.cos(a.yaw)+(r.z-a.z)*Math.sin(a.yaw),r.y+n-a.y,i]}function r6(e,t,n,r){if(t>=7800&&t<11600||H.bridges.some(([e,n])=>t>=e&&t<=n)||vn(t)+r<7.6)return;let i=T3(t)*1.65,a=0xa2acb4;e.box([n,r-2.42,t],i,1.32,2.83,Y.Concrete,a);for(let o of[-1,1]){let s=n+o*i*.31;e.box([s,r-1.65,t],1.52,.47,1.88,Y.Steel,4673889),e.link([s,r-2.95,t],[s,-vn(t)-2,t],2.05,2.22,Y.Concrete,a),e.link([s,r-5.42,t],[s+o*i*.13,r-2.89,t],1.86,1.52,Y.Concrete,a)}}function i6(e,t,n,r,i){let a=4.77-.335*(7.5-T3(t));c3(e,-t,i,(e,a)=>n6(t,n-i*e,r+a),a,!0)}function a6(e,t,n,r){let i=H.cutCrossings.find(([e,r,i])=>Math.abs(t-e-n*i)<r*.5+1.24);if(!i&&t!==5220&&t!==17604)return!1;let a=i?vn(i[0])+5.67:t===5220?17.17:11.77,o=i?t:t===5220?5224:17596,s=[n-r*2.43,a-vn(o),o];return e.box(s,.41,.15,2.13,Y.Lamp,0xffd7a3),e.flare(s,0xffd7a3,4.3,.56),!0}function o6(e,t){let n=e6(t)-.3,r=T3(t)+2.45,i=(e,r,i=0)=>[n+e,r,t+i];e.box(i(0,7.16),r*2,.99,24,Y.Steel,6516347);for(let t of[-1,1]){e.box(i(0,7.03,t*12),r*2,.64,.25,Y.Steel,556418),e.box(i(0,6.72,t*12),r*2,.073,.26,Y.LightGuide,0xb8e6ff);for(let n of[-1,1])e.box(i(t*(r-.58),3.34,n*6),.59,6.66,.72,Y.Concrete,9936814)}for(let n=-T3(t)+1.875;n<T3(t);n+=3.75){let t=n+.3;for(let n of[-7,0,7])e.box(i(t,6.6,n),.28,.14,1.7,Y.Lamp,0xc3e6ff);e.box(i(t,6.41,11.87),.11,.83,.11,Y.Steel,9938093),e.box(i(t,5.94,11.87),1.24,.93,.26,Y.Steel,2371388),e.box(i(t,5.96,12.03),.08,.51,.07,Y.Lamp,4849537);for(let n of S3)e.link(i(t+n*.26,5.96,12.03),i(t,5.69,12.03),.072,.077,Y.Lamp,4849537);e.flare(i(t,5.9,12.14),4849537,2.12,.74)}}function s6(e,t,n){h3(e,t,n);for(let r of g3)r>=t&&r<n&&o6(e,r);let r=Math.max(168,Math.ceil(t/x3)*x3);for(let t=r;t<n&&t<45864;t+=x3){let n=t+x3,r=e6(t),i=e6(n),a=E3(t),o=E3(n),s=T3(t),c=T3(n),l=tr(t+3),u=a<-7.5&&r>-20,d=(s,c,l,u,d,f,p,m=.058)=>e.link(n6(t,r+s,a+l),n6(n,i+c,o+l),u,d,f,p,m);d(-.3,-.3,-.49,s+c+3.04,.81,Y.Concrete,7634052,.64),d(-.3,-.3,-1.11,(s+c)*.79,.85,Y.Concrete,8885152,.48),(t%72==0&&t!==31536&&t!==44640||t===31506||t===44658)&&r6(e,t,r,a),l&&d(-.3,-.3,5.97,s+c+4.71,.86,Y.Concrete,0x9ca6b7,.52);for(let n of S3){if(n<0&&t>=636&&t<708)continue;let i=n*(s+(n<0?1.58:.98)),o=n*(c+(n<0?1.58:.98)),f=(e,t,r,a,s,c)=>d(i+n*e,o+n*e,t,r,a,s,c);f(.17,.071,.48,.54,Y.Barrier,0x9aa3ae),f(.11,.466,.139,.265,Y.Rail,8685969),f(.12,.91,.126,.088,Y.Steel,9608618);for(let r of[0,.5]){let a=t+r*x3;e.box(n6(a,e6(a)+i+r*(o-i)+n*.17,E3(a)+.61),.096,.65,.115,Y.Steel,6911107)}if(t%18==0&&e.box(n6(t,r+i,a+.69),.091,.105,.146,Y.Reflector,0xffc7a6),l&&f(.6,2.78,.65,5.63,Y.Concrete,0xb9c0c6),(l||u)&&t%12==0&&t!==7740){let o=[r+i-n*2.42,a+(l?5.36:6.8),t];if(l||o[0]>-9.45){let n=l?5.62:-.62;e.box([o[0],(n+o[1])/2,t],.103,n-o[1],.112,Y.Steel,8226969)}else{let s=r+i+n*.42;e.box([s,a+3.65,t],.132,6.62,.13,Y.Steel,8292503),e.link([s,a+6.88,t],[o[0],a+6.92,t],.113,.106,Y.Steel,8292503)}e.box(o,.41,.15,2.5,Y.Lamp,hi(-t,!0)),e.flare(o,hi(-t,!0),4.7,.83)}if(!l&&!u&&t%36==0&&!g3.some(e=>Math.abs(e-t)<14)){let o=r+i+n*.45;a6(e,t,o,n)||i6(e,t,o,a,n)}}}}var c6=3,l6=366/c6,u6=class{mesh;constructor(e){let t=(b3-168)/c6+l6,n=new Float32Array((t+2)*6),r=new Float32Array((t+2)*8),i=new Uint16Array(t*6);for(let e=0;e<=t+1;++e){let a=e<=l6,o=a?342+c6*e:168+c6*(e-l6-1),s=e6(o),c=a?3.75:T3(o),l=E3(o),u=tr(o)||s>-20&&l<-7.5;for(let t=0;t<2;++t){let i=t?c+1.16:-c-1.76,s=a?m3(o,i):t6(o,i),l=e*2+t;n.set([s.x,s.y,s.z],l*3),r.set([i,o,c,a?-1:Number(u)],l*4)}let d=2*e;e!==l6&&e<=t&&i.set([d,d+1,d+3,d,d+3,d+2],6*(a?e:e-1))}let a=new at;a.setAttribute(`position`,new Se(n,3)),a.setAttribute(`section`,new Se(r,4)),a.setIndex(new Se(i,1));let o=new k({uniforms:{...e.uniforms},vertexShader:`
        attribute vec4 section;
        varying vec4 vRoad;
        varying float vRange;
        void main(){
          vRoad = section;
          vec4 eye = viewMatrix * vec4(position,1.);
          vRange = length(eye.xyz);
          gl_Position = projectionMatrix * eye;
        }
      `,fragmentShader:n3+`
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
      `});this.mesh=new mt(a,o),this.mesh.name=`Встречное полотно · ЗСД`,this.mesh.frustumCulled=!1}update(e){let t=Math.floor(e/H.segment)*H.segment,n=Math.max(168,t+H.minSegment*H.segment),r=Math.min(b3,t+(H.maxSegment+1)*H.segment);this.mesh.visible=r>n;let i=n<708?0:(n-168)/c6+l6,a=(r-168)/c6+l6;this.mesh.geometry.setDrawRange(i*6,Math.max(0,a-i)*6)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},d6=[0,1,2,3].map(e=>ii.flatMap(t=>{let n=t.kind===`van`||t.kind===`truck`,r=t.kind===`sport`,i=n?[0,.38,1.3,2.1][e]:r?[1.7,1,.4,0][e]:1;return Array(Math.round(t.weight*i)).fill(t)})),f6=ea(2247687),p6=Array.from({length:512},(e,t)=>({spacing:(f6()-.5)*.56,lateral:(f6()-.5)*.32,model:d6[t%4][Math.floor(f6()*d6[t%4].length)],paint:f6(),occupancy:f6(),warmth:f6()**.61,power:.74+f6()*.52})),m6=[45.7,51.3,55.8,63.1],h6=[31.4,28.5,25.7,22.3].map(function(e){let t=(e*e-B.speed**2)/432,n=_3/B.speed,r=e*(n+432/(e+B.speed)),i=r-v3;return{speed:e,clock:function(n){let r=0;for(let a of g3){let o=n-a;if(o<-v3)break;if(o<=v3){let n=Math.max(0,Math.abs(o)-_3),s=Math.sqrt(B.speed**2+2*t*n),c=Math.min(_3,Math.abs(o))/B.speed+2*n/(s+B.speed);return a+r+i+Math.sign(o)*c*e}r+=2*i}return n+r},station:function(a){let o=0;for(let s of g3){let c=a-s-o-i;if(c<-r)break;if(c<=r){let r=Math.abs(c)/e,i=Math.max(0,r-n);return s+Math.sign(c)*(r*B.speed+t*i*i*.5)}o+=2*i}return a-o},speedAt:function(n){for(let e of g3){let r=Math.abs(n-e);if(r<=v3)return Math.sqrt(B.speed**2+2*t*Math.max(0,r-_3))}return e}}}),g6=e=>e>=2?342:168,_6=(e,t,n)=>t>=2&&e<708?m3(e,11.25+n):t6(e,T3(e)+n),v6=new T(0,1,0),y6={"Free Ride":.4,"Light Traffic":.69,"Heavy Traffic":1,Adaptive:.91},b6=class{traffic;group=new se;car={id:0,model:ii[0].key,kind:ii[0].kind,paint:0,length:0,width:0,height:0,s:0,x:0,speed:0,indicator:0,blink:!1,brake:0};lights;surface;matrix=new A;front=new T;rear=new T;constructor(e,t,n){this.traffic=n,this.lights=new a4(t),this.surface=new u6(t),this.group.add(this.surface.mesh),this.group.name=`Встречное направление · ЗСД`,this.group.add(this.lights.mesh),e.add(this.group)}update(e,t,n){let{s:r}=e,i=V(r,e.x),a=this.car;this.lights.mesh.count=0,this.surface.update(r);let o=328+n*37,s=136+n*18,c=y6[this.traffic.mode];for(let e=0;e<m6.length;e++){let l=m6[e],u=g6(e),d=h6[e],f=t*d.speed,p=Math.floor((d.clock(r-s)+f)/l),m=Math.ceil((d.clock(r+o)+f)/l);for(let t=p;t<=m;t++){let p=t*m6.length+e,m=p6[ei(p,p6.length)];if(m.occupancy>c)continue;let h=d.station((t+m.spacing)*l-f);if(h<u||h>45864)continue;let g=T3(h),_=h<780?1:z(.82,1,g/1.875-e);if(_<=0)continue;let v=h-r,y=Math.abs(v),b=v>0?o:s;if(y>=b)continue;let x=m.lateral-(e+.5)*3.75,S=e>=2&&h<708?11.25+x:g+x,C=_6(h,e,x),w=_6(h-2,e,x),ee=_6(h+2,e,x),te=_*z(u,u+72,h)*(1-z(b3-72,b3,h))*(1-z(b-54,b,y)),{model:ne}=m;a.model=ne.key;let re=this.traffic.graphics.anchors(a),ie=y3(h);this.front.set(w.x,w.y,w.z),this.rear.set(ee.x,ee.y,ee.z),this.matrix.lookAt(this.rear,this.front,v6).setPosition(C.x,C.y,C.z);let ae=(101+n*13)*(v>0?1:.66);if(y<ae){let e=te*(1-z(ae-37,ae,y)),t=Math.hypot(C.x-i.x,C.y-i.y,C.z-i.z),n=tr(h)>0||E3(h)<-7.5&&e6(h)>-20;a.id=ei(p,p6.length),a.x=-(S+.3+Math.sign(S)*(7.5-g)),a.s=-h,a.speed=d.speedAt(h),a.paint=m.paint,a.brake=ie,a.kind=ne.kind,a.width=ne.width,a.height=ne.height,a.length=ne.length,this.traffic.graphics.oncoming(a,this.matrix,t,v,e,n)}this.lights.add(this.matrix,re,ne.width,ne.length,te,m.warmth,m.power,ie)}}this.lights.commit()}dispose(){this.group.removeFromParent(),this.lights.dispose(),this.surface.dispose(),this.group.clear()}},x6=[void 0,void 0,{s:H.laneDrops[1],speed:0,length:0},{s:H.laneDrops[0],speed:0,length:0}];function S6(e){return Math.sqrt(B.speed**2+5.2*Math.max(0,e-41))}var C6=(e,t)=>e.s-t.s-(e.length+t.length)*.5,w6=class e{id=0;lane=0;targetLane=0;s=0;x=0;yaw=0;speed=0;acceleration=0;length=0;width=0;height=0;kind=`sedan`;model=ii[0].key;paint=0;brake=!1;indicator=0;blink=!1;brakeHold=0;maxAccel=0;desired=0;paceOffset=0;paceWait=0;politeness=0;reaction=0;changeTime=0;changeDuration=0;normalDuration=0;nextDecision=0;offset=0;coast=0;emergencyLimit=1/0;spawn(e,t,n,r,i){this.paceOffset=this.paceWait=0,this.id=e,this.s=t,this.lane=this.targetLane=n,this.offset=(i.random()-.5)*.34,this.x=G[n]+this.offset,this.yaw=this.acceleration=this.changeTime=this.brakeHold=0,this.emergencyLimit=1/0,this.brake=this.blink=!1,this.indicator=0,this.width=r.width,this.height=r.height,this.length=r.length,this.kind=r.kind,this.model=r.key,this.paint=i.random();let a=this.kind===`truck`||this.kind===`van`,o=i.random();this.maxAccel=(a?1:1.65)+o*1.2,this.politeness=.47-o*.35,this.reaction=i.headway*(1.3-o*.5)+(a?.27:0),this.desired=Math.min(a?25:42,i.desiredSpeed(n)+(this.kind===`sport`?3:0));let s=this.desired*(.84+i.random()*.15),c=fr(t,260)-t;return this.speed=Math.min(s,c<-18?Math.sqrt(B.speed**2+2*this.maxAccel*(-c-18)):S6(c)),this.coast=this.kind===`sport`?0:a?.52:.26,this.nextDecision=.5+i.random()*5,this.changeDuration=this.normalDuration=3.9-o*1.15+(a?.65:0),this}stagger(t,n,r){let i=42,a=42,o=42,s=42;if(Tn(this.s)>=3)for(let t=0;t<n.length;t++){if(t===this.lane)continue;let r=42,c=42;for(let i of n[t]){if(!(i instanceof e)||i.lane!==t)continue;let n=i.s-this.s+4*(i.speed-this.speed);n>0||n===0&&t<this.lane?r=Math.min(r,n):c=Math.min(c,-n)}a=Math.min(a,Math.max(i,r)),s=Math.min(s,Math.max(o,c)),i=Math.min(i,r),o=Math.min(o,c)}this.paceWait=r&&a<42?this.paceWait+t:0;let c=Math.max(this.paceWait>4?0:-7,Math.min(8,(a-s)*.7));this.paceOffset+=(c-this.paceOffset)*t*1.8}follow(e){let t=0;if(e){let n=this.speed-e.speed;t=((2.4+Math.max(0,this.speed*this.reaction+this.speed*n/(2*Math.sqrt(this.maxAccel*2.8))))/Math.max(.1,C6(e,this)))**2}let n=Math.max(-8.2,this.maxAccel*(1-(this.speed/this.desired)**4-t));if(Math.abs(this.paceOffset)<.01||t>=1)return n;let r=this.kind===`truck`||this.kind===`van`?25:42,i=Math.min(r,this.desired+this.paceOffset),a=this.maxAccel*(1-(this.speed/i)**4-t);return Math.max(Math.min(-.7,n),a)}leader(t){let n;for(let r of t){if(r.s<=this.s)continue;let t=r instanceof e;if(!(!t&&r.speed>this.speed+3.5)){if((!n||r.s<n.s)&&(n=r),!t&&r.x!==void 0&&r.halfWidth!==void 0){let e=(this.width*Math.abs(Math.cos(this.yaw))+this.length*Math.abs(Math.sin(this.yaw)))/2;if(Math.abs(r.x-this.x)>=e+r.halfWidth)continue}this.emergencyLimit=Math.min(this.emergencyLimit,r.s-(r.length+this.length)*.5-.5)}}return n}think(e,t,n,r=-1,i=!1){this.emergencyLimit=1/0;let a=this.leader(t[this.lane]);n.staggered?this.stagger(e,t,this.lane===0&&(!a||a.s-this.s>Math.max(70,4*this.speed))):this.paceOffset=this.paceWait=0,this.acceleration=this.follow(a);let o=fr(this.s,B.halfLength+3)-this.s;if(o<B.approach){let e=S6(o);this.acceleration=Math.min(this.acceleration,Math.max(-4.6,(e-this.speed)*2.8))}if(this.lane!==this.targetLane){let e=this.leader(t[this.targetLane]);this.acceleration=Math.min(this.acceleration,this.follow(e));return}if(o<B.stayInLane)return;let s=x6[this.lane],c=s&&s.s-this.s<420;c&&(this.acceleration=Math.min(this.acceleration,this.follow(s)),this.emergencyLimit=Math.min(this.emergencyLimit,s.s-this.length*.5-1));let l=i&&r===this.lane&&!c;if(this.nextDecision-=e,!l&&this.nextDecision>(c?.2:0))return;this.nextDecision=l?.35:c?.52:.7+1.6*n.random();let u=c||l?-1/0:n.incentive,d=this.lane;for(let e of[this.lane-1,this.lane+1]){if(!t[e]||e>=Tn(this.s+560)||!c&&(e===r||e<2&&this.kind===`truck`))continue;let n=this.gain(t[e],e);Number.isFinite(n)&&(n>u||l&&e>this.lane)&&(u=n,d=e)}this.lane!==d&&(this.targetLane=d,this.indicator=d<this.lane?-1:1,this.changeDuration=l?this.normalDuration*.55:this.normalDuration,this.changeTime=l?-.31-n.random()*.12:-.65-n.random()*.38,t[d].push(this))}gain(t,n){let r,i;for(let e of t)e.s>=this.s?(!r||e.s<r.s)&&(r=e):(!i||e.s>i.s)&&(i=e);if(r&&C6(r,this)<7+this.speed*.52+Math.max(0,this.speed-r.speed)*2.8)return-1/0;if(i){let t=!(i instanceof e),n=t&&i.speed>=0?Math.min(I.launchGap,(100/3.6-this.speed)*3):0,r=Math.max(0,i.speed-this.speed)*(t?4.5:3);if(C6(this,i)<Math.max(n,6+i.speed*.53+r))return-1/0}let a=this.follow(r);if(a<-1.7)return-1/0;let o=0;if(i instanceof e){let e=i.follow(this);if(e<-2.6)return-1/0;o=Math.max(0,i.follow(r)-e)}let s=n>this.lane?this.coast:-.06;return a-this.acceleration-this.politeness*o+s}get turnPhase(){return this.lane===this.targetLane?0:this.changeTime/this.changeDuration}get turnDuration(){return this.changeDuration}synchroniseTurn(e,t,n,r){this.lane=e,this.targetLane=t,this.indicator=t===e?0:t<e?-1:1,this.changeDuration=r,this.changeTime=n*r;let i=Math.max(0,Math.min(1,n));this.offset=this.x-G[e]-(G[t]-G[e])*i*i*(3-2*i),this.emergencyLimit=1/0,this.brakeHold=this.brake?.24:0,this.nextDecision=1.2}lateralAt(e){if(this.lane===this.targetLane)return this.x;let t=Math.min(1,Math.max(0,(this.changeTime+e)/this.changeDuration)),n=G[this.targetLane]-G[this.lane];return G[this.lane]+this.offset+n*t*t*(3-2*t)}move(e){let t=Math.max(0,this.speed+this.acceleration*e),n=this.s+(this.speed+t)*e*.5;if(this.s=Math.max(this.s,Math.min(this.emergencyLimit,n)),this.speed=n>this.emergencyLimit?0:t,this.brakeHold=this.acceleration<-.85?.48:this.brakeHold-e,this.brake=this.brakeHold>0||this.speed<.5,!this.indicator)return;this.changeTime+=e,this.blink=(this.changeTime+1.1)%.76<.39;let r=Math.min(1,Math.max(0,this.changeTime/this.changeDuration)),i=G[this.targetLane]-G[this.lane];this.x=this.lateralAt(0),this.yaw=Math.atan2(i*6*r*(1-r)/this.changeDuration,Math.max(10,this.speed)),r===1&&(this.lane=this.targetLane,this.nextDecision=4.5,this.indicator=0,this.blink=!1)}};function T6(e,t,n){let r=Tn(t.s);e.speed=Math.abs(t.speed),e.nearestGap=1/0,e.clearLanes=r;for(let i=0;i<n.length;i++){let a=!0;for(let r of n[i]){let n=r.s-t.s;n>-6&&n<12+Math.max(0,e.speed-r.speed)*1.7&&(a=!1),n>0&&(e.nearestGap=Math.min(n,e.nearestGap))}!a&&i<r&&e.clearLanes--}}var E6=[0,-.85,1.4,-1.3];function eb(e,t){let n=E6[t],r=(e.seconds+n*Math.sin(e.seconds/(12+t*3)))*Math.PI/42,i=.65+.26*Math.sin(r)+.08*Math.sin(r*2.7),a=e.clearLanes===0||e.nearestGap<10?.2:0;return i+Math.min(.06,e.speed/1100)-a}var tb=class{policy;mode=`Adaptive`;pressure=I.pressure.Adaptive;state=I.seed;laneCount=4;variation=0;customOpening=!1;cruising=!1;constructor(e){this.policy=e}reset(e,t,n=0,r=!1){this.laneCount=Tn(n),this.customOpening=t!==I.seed,this.cruising=r,this.variation=this.customOpening?t&3:0,this.state=t||I.seed,this.mode=e,this.pressure=I.pressure[e]}random(){let e=this.state|0;return e^=e<<13,e^=e>>>17,e^=e<<5,this.state=e,(e>>>0)/4294967296}update(e,t,n=0){this.laneCount=Tn(n),t.speed>=50/3.6&&(this.cruising=!0),this.pressure=this.nextPressure(e,t,this.pressure)}nextPressure(e,t,n){let r=this.mode===`Adaptive`?this.policy?.(t)??eb(t,this.variation):I.pressure[this.mode];return n+((Number.isFinite(r)?Math.min(1,Math.max(0,r)):.5)-n)*(1-Math.exp(-e/5))}get staggered(){return this.customOpening&&this.mode===`Adaptive`&&this.cruising}get target(){return Math.round((8+this.pressure*42)*this.laneCount/4)}get minGap(){let e=this.mode===`Heavy Traffic`&&this.customOpening?42:32;return 64-this.pressure*(64-e)}get headway(){return 1.5-this.pressure*.63}get incentive(){return .68-this.pressure*.49}desiredSpeed(e){return I.speeds[e]+(this.random()-.5)*(6+8*this.pressure)}canSpawn(e,t,n){let r=Tn(e+440);if(t>=r)return!1;let i=0;for(let r of n){let n=Math.abs(r.s-e);if(n<this.minGap&&(t===r.lane||t===r.targetLane))return!1;n<17&&(i|=1<<r.lane|1<<r.targetLane)}let a=i|1<<t,o=(1<<r)-1;return(a&o)===o||this.staggered&&i&i-1?!1:!i||this.random()<.25+.75*this.pressure}},nb=[[3,24,1],[1,49,0],[2,11,6],[0,77,11],[2,89,7],[3,125,8],[1,-28,4],[3,-96,5]],rb=[[[3,27],[1,51],[2,11],[0,77],[2,89],[3,125],[1,-38],[3,-103]],[[2,42],[0,13],[3,76],[1,105],[0,146],[2,-31],[1,-65],[3,-126]],[[1,16],[3,58],[0,95],[2,132],[1,158],[0,-23],[2,-55],[3,-112]],[[0,49],[2,13],[1,76],[3,103],[2,117],[0,156],[1,-27],[3,-131]]];function ib(e){let t=e===I.seed?Math.floor(Math.random()*4):e+1+Math.floor(Math.random()*3)&3,n=(1+Math.floor(Math.random()*0x3ffffffe))*4+t;return n===I.seed?n+4:n}var ab=ii.flatMap(e=>Array(e.weight).fill(e)),ob=ab.filter(e=>e.kind!==`truck`&&e.kind!==`van`),sb=class{cars=[];revision=0;seed=I.seed;director;pool=[];queues=G.map(()=>[]);obstacle={speed:0,s:0,length:h.length};sample={seconds:0,speed:0,nearestGap:1/0,clearLanes:4};id=0;countdown=0;spawnDelay=0;empty=!1;passLane=-1;passUntil=0;signalled=new Set;constructor(e){this.director=new tb(e)}get mode(){return this.director.mode}get time(){return this.sample.seconds}setMode(e){this.director.mode=e}reset(e,t=this.mode,n=I.seed,r=!1){let i=this.director;if(this.revision++,this.seed=n,i.reset(t,n,e.s),this.pool.push(...this.cars),this.cars.length=0,this.sample.seconds=this.countdown=this.spawnDelay=0,this.passLane=-1,this.signalled.clear(),this.empty=r,r)return;let a=t===`Free Ride`?2:t===`Light Traffic`?5:nb.length,o=n===I.seed;for(let t=0;t<a;++t){let[r,a]=o?nb[t]:rb[n&3][t],s=o?a:a+(i.random()-.5)*10;r>=Tn(e.s+s+440)||Math.abs(e.x-G[r])<=2.4&&Math.abs(s)<=(o||s>0?I.launchGap:95)||this.add(e.s+s,r,o?ii[nb[t][2]]:void 0)}for(let t=0;t<1200&&this.cars.length<i.target;++t){let t=i.random()*(I.ahead+I.behind)-I.behind,n=Math.floor(i.random()*4);Math.abs(t)<55||n===Tn(e.s)-1&&Math.abs(t)<95||!o&&t<0&&t>-95&&Math.abs(e.x-G[n])<=2.4||i.canSpawn(e.s+t,n,this.cars)&&this.add(e.s+t,n)}}requestPass(e){if(this.empty||e.speed<3||Math.abs(e.yaw)>.25)return;let t=G.findIndex(t=>Math.abs(t-e.x)<H.laneWidth*.5);if(t<0||t>=Tn(e.s))return;this.passLane=t,this.passUntil=this.time+3.2,this.signalled.clear();let n=this.cars.filter(n=>{let r=n.s-e.s,i=Math.min(185,90+2.2*Math.max(0,e.speed-n.speed));return n.lane===t&&n.targetLane===t&&r>2&&r<=i}).sort((e,t)=>e.s-t.s);for(let e of n.slice(0,3))this.signalled.add(e.id)}step(e,t,n){if(this.sample.seconds+=e,!this.empty){this.countdown-=e,this.countdown<=0&&(this.think(t,n),this.countdown+=1/I.driversHz);for(let r=this.cars.length-1;r>=0;--r){let i=this.cars[r];if(n?.has(i))continue;i.move(e);let a=i.s-t.s;if(a>I.ahead||a<-I.behind){this.pool.push(i);let e=this.cars.pop();r<this.cars.length&&(this.cars[r]=e)}}}}think(e,t){let n=this.director,r=1/I.driversHz;this.spawnDelay-=r,!t&&this.spawnDelay<=0&&this.cars.length<n.target&&this.replenish(e);let i=this.sample;for(let e of this.queues)e.length=0;for(let e of this.cars)this.queues[e.lane].push(e),e.lane!==e.targetLane&&this.queues[e.targetLane].push(e);T6(i,e,this.queues);let a=Math.cos(e.yaw),o=Math.sin(e.yaw);this.obstacle.speed=e.speed*a,this.obstacle.s=e.s-h.bumperCentreZ*a;let s=this.obstacle.x=e.x-h.bumperCentreZ*o;this.obstacle.halfWidth=(h.width*Math.abs(a)+h.length*Math.abs(o))*.5;let c=(h.width+h.length*Math.abs(o))*.5;for(let e=0;e<G.length;++e)Math.abs(s-G[e])<1.4+c&&this.queues[e].push(this.obstacle);n.update(r,i,e.s),this.passLane>=0&&(this.time>this.passUntil||e.speed<2||Math.abs(e.x-G[this.passLane])>H.laneWidth*.55)&&(this.passLane=-1,this.signalled.clear());for(let i of this.cars){let a=i.s-e.s,o=this.passLane>=0&&a>1&&a<195?this.passLane:-1;t?.has(i)||i.think(r,this.queues,n,o,o>=0&&this.signalled.has(i.id))}}replenish(e){let t=this.director;for(let n=0;n<10;++n){let n=Math.floor(t.random()*4),r=e.speed>I.speeds[n]+8*(t.random()-.5)?I.ahead-t.random()*32:-I.behind+t.random()*28;if(t.canSpawn(e.s+r,n,this.cars)){this.add(e.s+r,n),this.spawnDelay=.09+.06*t.random();break}}}attach(e,t,n,r){if(this.cars.length>=I.capacity)return;let i=(this.pool.pop()??new w6).spawn(e,t,n,r,this.director);return this.cars.push(i),i}retire(e){let t=this.cars.indexOf(e);t!==-1&&(this.pool.push(e),this.cars.splice(t,1))}add(e,t,n){let r=this.director;if(!n){let e=t<2?ob:ab;n=e[Math.floor(r.random()*e.length)]}let i=this.pool.pop()??new w6;this.cars.push(i.spawn(++this.id,e,t,n,r))}};function cb(e){return new Worker(new URL(`FleetWorker-C25i56YD.js`,import.meta.url).href,{name:e?.name})}async function lb(e){let t=new Map,n,r=0,i=0,a=!1;function o(){a=!0,clearTimeout(r),n?.terminate();for(let e of t.values())e();t.clear()}let s={...xo,async decodeGltfBufferAsync(e,s,c,l,u){if(!a)try{n||(n=new cb,n.onerror=e=>{e.preventDefault(),o()},n.onmessageerror=o,n.onmessage=({data:{id:e,bytes:n}})=>{t.get(e)?.(n),t.delete(e)},r=window.setTimeout(o,1e4));let a=i++,d=c.slice(),f=new Promise(e=>t.set(a,e));n.postMessage({id:a,args:[e,s,d,l,u]},[d.buffer]);let p=await f;if(p)return p}catch{o()}return xo.decodeGltfBufferAsync(e,s,c,l,u)}};try{return await new bo().setMeshoptDecoder(s).loadAsync(e)}finally{o()}}function ub(e,t){if(e!==`sprinter`)return;let n=t.attributes.position,r=t.attributes._style;for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e),o=Math.round(r.getZ(e)*255);a<2.96||Math.abs(i-.927)>.069||o!==10&&(o!==0||Math.abs(Math.abs(t)-.273)>5e-4)||n.setXYZ(e,t-.38,i-.219,2.953+t*.068+(o===10?.003:0))}t.computeBoundingSphere()}var db=4,fb=640,pb=800;function mb(){let e=document.createElement(`canvas`);e.width=db*fb*Co,e.height=pb*Math.ceil(ii.length/db)*Co;let t=e.getContext(`2d`);t.scale(Co,Co);let n=`#131519`,r=`#292b2e`,i=`#acb0b3`,a=`#e6e9eb`,o=`rgba(16,18,21,.78)`;function s(e,n,r){t.lineWidth=n,t.strokeStyle=r,t.stroke(new Path2D(e))}function c(e,n=6){t.save(),t.translate(0,-4),s(e,n+1,`rgba(222,224,225,.42)`),t.restore(),s(e,n+4,`rgba(24,22,22,.24)`),s(e,n,o)}function l(e,n,r,i,a,o){t.beginPath(),t.roundRect(e,n,r,i,a),t.fillStyle=o,t.fill()}function u(e,n,r,i,a){t.beginPath(),t.ellipse(e,n,r,i,0,0,Math.PI*2),t.fillStyle=a,t.fill()}function d(e,r,i,o,s=30){t.save(),t.translate(r,i),t.scale(1,-1),t.font=`italic 600 `+s+`px Arial, sans-serif`,t.scale(o/t.measureText(e).width,1),t.fillStyle=n,t.fillText(e,1,3),t.fillStyle=a,t.fillText(e,0,0),t.restore()}function f(e,t,n=127,r=22){for(let i of[-1,1])l(e*i-n*.5-5,t-4,n+10,r+8,8,o),l(e*i-n*.5,t,n,r,6,`#a3060c`),l(e*i-n*.5+4,t+r-8,n-8,5,2,`#ee3834`)}function p(){c(`M-815 554 L-815 1450 L-756 2280 Q-750 2330 -676 2335 L-30 2351 Q0 2350 0 2320 Q3 2350 38 2351 L680 2335 Q747 2332 755 2280 L815 1450 V555`,7),l(-21,1313,42,836,3,`#16171a`),l(-154,1310,308,156,32,`#18191d`);for(let e of[-1,1]){t.save(),t.scale(e,1);for(let[e,t]of[[807,1775],[820,598]]){l(e-48,t-37,96,75,8,o),l(e-43,t-27,86,52,6,i),l(e+2,t-31,20,68,5,`#505256`);for(let n of[-1,1])u(e-24,t+12*n,5,5,r)}s(`M880 1124 L936 1124 M879 1075 L933 1075`,34,`#cecbba`),s(`M871 1097 L939 1097`,14,`#5b1616`),u(523,1230,21,21,n),t.restore()}l(-741,793,724,55,6,r),l(-732,792,700,34,4,n),l(-686,788,604,9,3,`#666664`),c(`M-670 783 L-659 619 H-101 L-90 783`,5),d(`Sprinter`,-742,1065,206,42),d(`316 CDI`,521,1065,180,31),l(30,1166,232,64,28,`rgba(32,32,33,.38)`),c(`M0 2353 V544`,9),u(0,1419,69,69,`#080b0f`),u(0,1419,61,61,a),u(0,1419,53,53,r),s(`M0 1474 L0 1419 L-49 1391 M0 1419 L49 1391`,8,a),u(0,1419,9,9,i)}function m(){for(let e of[-1,1]){t.save(),t.scale(e,1);for(let e of[854,2490]){l(242,e,676,46,3,`#864027`),l(247,e+5,666,36,3,`#c7ae61`);for(let t=259;t<903;t+=89)l(t,e+5,4,36,1,`#cec9ac`)}for(let e=52;e<940;e+=119)for(let t of[805,2596])u(e,t,6,6,`#53575b`);for(let e=881;e<2560;e+=119)u(960,e,6,6,`#53575b`);for(let e of[1853,2360])l(118,e,48,37,5,r),l(125,e+6,34,25,2,i);l(788,514,129,20,4,`#840e14`),t.restore()}u(-696,1032,43,43,`#c51519`),u(-696,1032,33,33,`#f1f0eb`),t.save(),t.translate(-696,1032),t.scale(1,-1),t.fillStyle=`#222328`,t.textAlign=`center`,t.font=`bold 34px Arial`,t.fillText(`90`,0,12),t.restore()}function h(){c(`M-570 1250 L-616 1035 Q-604 991 -508 949 L-525 823 L-487 733 H487 L525 823 L508 949 Q604 991 616 1035 L570 1250`),c(`M-715 458 Q0 437 715 458`),l(-269,891,538,13,5,o),u(0,933,84,35,`#c4cbd0`),u(0,933,76,28,`#102552`),d(`Ford`,-51,922,98,34),d(`Focus`,-470,781,127,35),s(`M-54 1060 L98 1074 L401 1085`,13,`#24262b`),s(`M44 1085 L491 1096`,9,n),u(-54,1062,23,22,n),f(614,441,147,19)}function g(e,r,a,o){t.save(),t.scale(1,-1),t.textAlign=`center`,t.font=`bold `+o+`px Arial`;for(let[o,s]of[...e].entries()){let c=(o-(e.length-1)*.5)*a;t.fillStyle=n,t.fillText(s,c+1,-r+4),t.fillStyle=i,t.fillText(s,c,-r)}t.restore()}for(let[e,n]of ii.entries()){switch(t.save(),t.translate(e%db*fb,Math.floor(e/db)*pb),t.beginPath(),t.rect(0,0,fb,pb),t.clip(),t.translate(fb/2,pb),t.scale(fb/2240,-800/2800),t.lineJoin=t.lineCap=`round`,n.key){case`sprinter`:p();break;case`lct`:m();break;case`focus`:h();break;case`evoque`:g(`RANGE ROVER`,1132,75,46),d(`EVOQUE`,-673,859,142,24),u(596,884,64,30,i),u(596,884,55,24,`#163326`),d(`LAND`,565,887,56,17),d(`ROVER`,565,872,64,17);break;case`passat`:u(0,949,49,49,i),u(0,949,43,43,r),s(`M-17 986 L0 954 L17 986 M-40 960 L-17 918 L0 947 L17 918 L40 960`,9,a),d(`1.8 T`,358,858,95,28),c(`M-809 564 H809`),f(653,435,96,14);break;case`w212`:d(`E 200`,-506,945,128,31),f(601,471,127,19);break;case`q7`:d(`Q7`,-746,936,77,32),d(`quattro`,577,938,141,23),f(666,671,196,23);break;case`s90`:f(636,484,178,15);break;case`avant`:d(`A4`,-451,859,71,29);break;case`model3`:f(563,409,131,23)}t.restore()}let _=new bt(e);return _.flipY=!1,_.colorSpace=ot,_.anisotropy=4,_.name=`Traffic / rear fittings`,To(_)}var hb=`
  uniform sampler2D uFittings;
  vec4 rearFittings(vec3 local,vec2 dimensions,vec3 n,float distanceToEye){
    if(distanceToEye>32. || local.z<dimensions.y*.5-.82 || abs(n.z)<.125)return vec4(0.);
    vec2 cell=vec2(mod(dimensions.x,${db}.),floor(dimensions.x/${db}.));
    vec2 st=(cell+vec2(.5+local.x/2.24,1.-local.y/2.8))/vec2(${db}.,${Math.ceil(ii.length/db)}.);
    vec4 trim=texture2D(uFittings,st);
    trim.a*=smoothstep(.125,.42,abs(n.z))*(1.-smoothstep(20.,32.,distanceToEye));
    return trim;
  }
`;function gb(){let e=[],t=[],n=[],r=[],i=new j,a=3684928,o=3356222,s=1579292,c=0x997362,l=2432538,u=0;function d(t,a,o){e.push(t,a,o),n.push(i.r,i.g,i.b),r.push(u)}function f(n,r,a=0,o=0,s=0){let c=e.length/3,l=n.getAttribute(`position`);i.setHex(r);for(let e=0;e<l.count;e++)d(a+l.getX(e),o+l.getY(e),s+l.getZ(e));let u=n.getIndex();if(u)for(let e=0;e<u.count;e++)t.push(c+u.getX(e));else for(let e=0;e<l.count;e++)t.push(c+e);n.dispose()}function p(e,t,n,r,i){f(new St(1,12,8).scale(t,n,r),i,...e)}function m(e,t,n,r,i){let a=new T(...t).sub(new T(...e)),o=new fe(r,n,a.length(),10);o.applyQuaternion(new ce().setFromUnitVectors(new T(0,1,0),a.normalize())),f(o,i,(e[0]+t[0])*.5,(e[1]+t[1])*.5,(e[2]+t[2])*.5)}function h(n,r,a,o,s,c=1){let l=e.length/3;i.setHex(s);let u=e=>Math.sign(e)*Math.abs(e)**c;for(let[e,[i,s,c,f]]of o.entries())for(let o=0;o<20;o++){let p=o*Math.PI*2/20;if(d(n+s*u(Math.sin(p)),r+i,a+(c+f)*.5+(f-c)*.5*u(Math.cos(p))),e>0){let n=l+(e-1)*20+o,r=l+(e-1)*20+(o+1)%20;t.push(n,r,n+20,r,r+20,n+20)}}let f=l+20*(o.length-1);for(let e=1;e<19;e++)t.push(l,l+e+1,l+e,f,f+e,f+e+1)}for(let e of[.205,1.08])for(let t of[-.369,.369]){u=e>1?2:0;let n=e>1?-.056:0;h(t,n,e,[[-.62,.251,-.231,-.056],[-.34,.235,-.165,.028],[-.2,.212,-.128,.058],[-.158,.187,-.104,.061],[-.137,.14,-.08,.046]],a,.58);for(let r of[-1,1])m([t+r*.069,n-.149,e],[t+r*.069,n-.083,e],.007,.007,7567228);h(t,n,e,[[-.11,.106,-.076,.042],[-.093,.138,-.084,.062],[.032,.128,-.071,.074],[.056,.109,-.061,.061],[.066,.084,-.038,.047]],a,.52)}u=1;let g=-.369;m([g,-.263,.043],[g,-.041,.035],.088,.055,c),h(g,0,0,[[-.103,.026,-.09,-.015],[-.095,.055,-.099,.04],[-.063,.068,-.104,.077],[-.021,.078,-.099,.1],[.012,.077,-.092,.105],[.029,.078,-.098,.105],[.067,.074,-.091,.089],[.104,.054,-.057,.059],[.118,.021,-.021,.025]],c),h(g,0,0,[[-.036,.013,-.106,-.095],[-.031,.019,-.123,-.079],[-.023,.014,-.128,-.075],[.021,.009,-.098,-.066]],c),h(g,0,0,[[-.064,.054,.03,.096],[-.026,.082,.008,.113],[.049,.082,-.087,.106],[.082,.079,-.096,.1],[.105,.068,-.077,.083],[.129,.042,-.043,.044],[.133,.008,-.011,.016]],l);for(let e of[-1,1])p([g+.075*e,-.012,.018],.013,.028,.019,c),p([g+.035*e,.012,-.084],.025,.006,.008,l);h(g,0,0,[[-.623,.166,-.163,.052],[-.339,.191,-.152,.113],[-.247,.202,-.113,.121],[-.193,.151,-.087,.102],[-.145,.077,-.055,.084]],o),p([g,-.197,.084],.148,.091,.069,2369073);for(let e of[-1,1]){let t=[g+e*.169,-.261,.008],n=[g+e*.221,-.462,-.178],r=[g+e*.159,-.311,-.415],i=[g+e*.161,-.274,-.478];p(t,.072,.077,.081,o),m(t,n,.072,.054,o),p(n,.055,.057,.058,o),m(n,r,.056,.043,o),m(r,i,.034,.028,c),p(i,.035,.058,.039,c)}m([-.5409999999999999,-.153,.048],[-.227,-.562,-.16],.017,.017,s),f(new w(.171,.018,7,30).rotateX(-.36),s,g,-.304,-.485),m([g,-.304,-.486],[g,-.4,-.758],.071,.044,s),m([-.533,-.291,-.486],[-.205,-.291,-.486],.024,.024,s),h(0,0,0,[[-.53,.712,-.853,-.48],[-.266,.715,-.905,-.604],[-.231,.671,-.82,-.683]],s,.48),p([0,.063,-.504],.124,.037,.026,s),m([0,.069,-.505],[0,.167,-.56],.011,.011,s);let _=new at;return _.setAttribute(`position`,new E(e,3)),_.setAttribute(`dye`,new E(n,3)),_.setAttribute(`part`,new b(r,1)),_.setIndex(t),_.computeVertexNormals(),_}var _b=class{target=new x(1,1,{magFilter:Tt,minFilter:Tt});uniforms={uInterior:{value:this.target.texture},uInteriorPixel:{value:new ae}};scene=new xt;seat=new O(new Float32Array(I.capacity*4),4);key=new O(new Float32Array(I.capacity*3),3);mesh=new ge(gb(),new k({side:2,vertexShader:`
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
    `}),I.capacity);constructor(){this.target.texture.name=`Traffic / interior`,this.mesh.geometry.setAttribute(`keyLight`,this.key.setUsage(rt)),this.mesh.geometry.setAttribute(`seat`,this.seat.setUsage(rt)),this.mesh.instanceMatrix.setUsage(rt),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.begin()}begin(){this.mesh.count=0}add(e,t,n){let r=this.mesh.count++,i=e.height,a=i>2.66?1.67:i>2?1.795:i-.269,o=i>2.66?-2.155:i>2?-1.113:i<1.3?-.047:-.16,s=n>.5?12:36,c=e.s%s/s,l=e.s<0?0:(na(e.s,-1,n>.5)+na(e.s,1,n>.5))*.5;this.key.setXYZ(r,(l-e.x)*.69,1.98,Math.sin(c*Math.PI*2)*s*.155),this.seat.setXYZW(r,a,o,e.id%64,i),this.mesh.setMatrixAt(r,t)}project(e,t,n,r){if(r<2||!this.mesh.count)return;let i=r>2?1:.68;this.target.setSize(Math.ceil(n.width*i),Math.ceil(n.height*i)),this.mesh.instanceMatrix.needsUpdate=this.key.needsUpdate=this.seat.needsUpdate=!0,e.setRenderTarget(this.target),e.render(this.scene,t),this.uniforms.uInteriorPixel.value.set(1/n.width,1/n.height)}end(){this.uniforms.uInteriorPixel.value.set(0,0)}dispose(){this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.target.dispose()}},vb=`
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
`,yb=`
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
`,bb=[0xc3c5c7,3619392,1581101,8225676,0xd5d3ce,1579549,6951188,3685446,0xbfc4c9,2965073,9674665,0xd9d8d1,2435115,4540236,1523811,6838614].map(e=>new j(e));function xb(e,t){return t&&e<.69?bb[4]:bb[Math.floor(e*bb.length)]}var Sb=`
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
`,Cb=`
  uniform mat4 uBeamView;
  attribute vec4 shape;
  attribute vec4 _style;
  attribute vec4 _coat;
  attribute vec2 _axle;
  attribute vec4 motion;
  attribute vec4 finish;
  attribute vec4 road;
`,wb=`
  float spin = _axle.x > 0.0 ? motion.x : 0.0;
  mat2 wheel = mat2(cos(spin), sin(spin), -sin(spin), cos(spin));
  objectNormal.yz = wheel * objectNormal.yz;
`,Tb=`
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
`,Eb=`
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
`,e8=`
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
`;function t8({atlas:e,plates:t,trim:n,film:r},i,a,o,s){let c=new ye({map:e,roughness:1,metalness:1});return c.name=`Traffic / PBR`,c.onBeforeCompile=e=>{Object.assign(e.uniforms,o.uniforms,s.uniforms,i.uniforms),e.uniforms.conditions={value:a},e.uniforms.uRoadFilm={value:r},e.uniforms.uFittings={value:n},e.uniforms.plates={value:t},e.vertexShader=Cb+Sb+e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
`+wb).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+Tb),e.fragmentShader=ti+w_+p_+yb+hb+__+vb+h_+`uniform vec3 conditions; uniform sampler2D plates;
`+Sb+e.fragmentShader.replace(`#include <map_fragment>`,Eb).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = rough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = metal;`).replace(`#include <opaque_fragment>`,e8+`
#include <opaque_fragment>
gl_FragColor.a=24.;`)},c}var n8=5;function r8(){return new x(1,1,{type:ue,minFilter:_t,generateMipmaps:!0})}var i8=class{camera=new me(83,2.55,3.8,8900);maps=[r8(),r8()];views=[new A,new A];times=[-1/0,-1/0];positions=[-1/0,-1/0];lastNight=-1;uniforms={uLeftBank:{value:this.maps[0].texture},uRightBank:{value:this.maps[1].texture},uLeftScene:{value:this.views[0]},uRightScene:{value:this.views[1]},uAcross:{value:new T}};constructor(){this.camera.layers.set(n8)}select(e,t,n){for(let r of e.children)r!==t&&r!==n&&r.traverse(e=>{e.layers.isEnabled(0)&&e.layers.enable(n8)})}reset(){this.uniforms.uAcross.value.z=0}update(e,t,n,r,i,a,o){let s=this.uniforms;if(a<2){this.reset();return}let c=a===2?320:a===3?448:640,l=n+6,u=V(l),d=s.uAcross.value.z!==c||r<Math.max(...this.times)||Math.abs(o-this.lastNight)>.11||Math.abs(l-this.positions[0])>12;s.uAcross.value.set(Math.cos(u.yaw),Math.sin(u.yaw),c);let f=1/(i>1?a===2?12:20:3),p=this.times[0]<=this.times[1]?0:1;if(!d&&r-this.times[p]<f&&Math.abs(l-this.positions[p])<3.65)return;let{camera:m}=this,h=e.getRenderTarget();try{m.position.set(u.x,u.y+1.23,u.z);for(let n=0;n<(d?2:1);n++){let i=n?1-p:p,a=this.maps[i];a.setSize(c,Math.round(c/m.aspect)),m.rotation.y=-u.yaw+(i?-.5:.5)*Math.PI,m.updateMatrixWorld(),this.views[i].multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),e.setRenderTarget(a),e.render(t,m),this.times[i]=r,this.positions[i]=l}this.lastNight=o}finally{e.setRenderTarget(h)}}dispose(){for(let e of this.maps)e.dispose()}},a8=128;function o8(){let e=ea(1912),t=[],n=[],r=[];for(let i=0;i<512;i++){let a=e(),o=e(),s=e(),c=e();for(let e=0;e<4;e++)t.push(e===0||e===3?-.5:.5,e<2?-.5:.5,i%4),n.push(a,o,s,c);let l=i*4;r.push(l,l+1,l+2,l+2,l+3,l)}let i=new at;return i.setIndex(r),i.setAttribute(`position`,new E(t,3)),i.setAttribute(`variation`,new E(n,4)),i}var s8=w_+`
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
`;function c8(){return new O(new Float32Array(4*(I.capacity+1+I.visitors)),4).setUsage(rt)}var l8=class{wheels=c8();road=c8();tint=c8();a=new j;b=new j;material=new k({transparent:!0,depthWrite:!1,uniforms:{beam:{value:0}},vertexShader:s8,fragmentShader:`
  varying vec2 uvDrop;
  varying vec4 vColor;
  void main(){
    float a=1.-smoothstep(.08,1.,dot(uvDrop,uvDrop));
    gl_FragColor=vec4(vColor.rgb,vColor.a*a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`});mesh=new ge(o8(),this.material,I.capacity+1+I.visitors);quality=0;constructor(e){let t=this.mesh;t.name=`Traffic / tread spray`,t.renderOrder=2,t.count=0,t.frustumCulled=!1,t.instanceMatrix.setUsage(rt),t.geometry.setAttribute(`road`,this.road),t.geometry.setAttribute(`wheels`,this.wheels),t.geometry.setAttribute(`tint`,this.tint),e.add(t)}headlights(e){Object.assign(this.material.uniforms,e.uniforms)}begin(e,t){this.quality=e,this.mesh.count=0,this.material.uniforms.beam.value=t;let n=[0,24,64,96,a8][e];this.mesh.geometry.setDrawRange(0,n*24)}add(e,t,n,r,i,a,o){if(!this.quality||this.mesh.count>=this.mesh.instanceMatrix.count||r>43||i<.22||e.speed<4||o>.995)return;let s=z(2,39,e.speed)**.56,c=i**3*s*(1-o)*(1-z(14,43,r));if(c<.004)return;let l=this.mesh.count++,u=Math.floor(e.s/36)*36;this.mesh.setMatrixAt(l,t);let d=this.a.setHex(hi(u,!1)).lerp(this.b.setHex(hi(u+36,!1)),(e.s-u)/36),f=.08+.2*(1-a);this.tint.setXYZW(l,d.r*.23+f,d.g*.23+f*1.14,d.b*.23+f*1.44,Number(e.brake)),this.wheels.setXYZW(l,e.width*.428,n.axles[0],n.axles[1],0),this.road.setXYZW(l,e.s,s,c*(this.quality<3?.35:.26),e.id%49)}finish(){this.mesh.visible=this.mesh.count>0,this.mesh.visible&&(this.mesh.instanceMatrix.needsUpdate=this.wheels.needsUpdate=this.tint.needsUpdate=this.road.needsUpdate=!0)}dispose(){this.mesh.dispose(),this.mesh.geometry.dispose(),this.material.dispose()}};function u8(e,t,n,r=!1){let i=r?.67:1,a=e*(1+.65*z(0,14,-t))/i,o=8+7*n,s=35+17*n;return a<s?z(o,o*1.48,a):1+z(s,s*1.31,a)}function d8(e,t,n,r){return t.set(Math.atan(n.grade),-(n.yaw+r.yaw),-r.yaw*.045,`YXZ`),e.makeRotationFromEuler(t).setPosition(n.x,n.y,n.z)}var f8=class{pool=[];entries=new Map;add(e,t,n,r,i,a,o){let s=this.entries.size,c=this.pool[s]??={id:e,model:new A,distance:n,width:r,length:i,rotation:a,anchors:o};c.id=e,c.model.copy(t),c.distance=n,c.length=i,c.width=r,c.rotation=a,c.anchors=o,this.entries.set(e,c)}},p8=class{current=new f8;before=new f8;get poses(){return this.current.entries}get previous(){return this.before.entries}begin(){let e=this.before;e.entries.clear(),this.before=this.current,this.current=e}add(e,t,n,r,i,a,o=!1){if(n>102)return;let s=e*2+Number(o),c=(o?a:-a)/i.radius;this.current.add(s,t,n,r.width,r.length,c,i)}};function m8(e,t,n,r,i=0){let a=new ge(new ee,new k({vertexShader:t,fragmentShader:n,transparent:!0,depthWrite:!1}),r*(I.capacity+1+I.visitors)+i);return a.name=e,a.count=0,a.frustumCulled=!1,a.instanceMatrix.setUsage(rt),a}function h8(e,t){let n=new O(new Float32Array(e.instanceMatrix.count*4),4);return n.setUsage(rt),e.geometry.setAttribute(t,n),n}var g8=class{shade=m8(`Traffic / contact`,`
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
`,1);halo=m8(`Traffic / lamp halos`,`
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
    float tail = step(0.0, bulb.z) * (1.0 - bulb.w); // reverse faces back but shines white
    float brake = effect.x * tail;
    float blink = effect.y;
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
`,4,2);mist=m8(`Traffic / tyre mist`,`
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
`,8);bounds=h8(this.shade,`bounds`);cast=h8(this.shade,`castShadow`);bulb=h8(this.halo,`bulb`);effect=h8(this.halo,`effect`);plume=h8(this.mist,`plume`);spray=h8(this.mist,`spray`);layers=[this.shade,this.mist,this.halo];seconds={value:0};constructor(e){Object.assign(this.halo.material,b0),this.mist.material.uniforms.seconds=this.seconds,this.shade.renderOrder=1,this.mist.renderOrder=2,this.halo.renderOrder=3,e.add(...this.layers)}begin(e){this.seconds.value=e;for(let e of this.layers)e.count=0}add(e,t,n,r,i,a,o,s,c,l){let u=+!!e.brake,d=c?.chase?.chassis??t;if(r<135){let i=this.shade.count++;this.shade.setMatrixAt(i,t),this.bounds.setXYZW(i,e.width,e.length,n.axles[0],n.axles[1]);let a=s>.5?12:36,o=Math.round(e.s/a)*a,c=e.s-o,u=na(o,-1,s>.5),d=na(o,1,s>.5),f=u+(d-u)*z(-1.8,1.8,e.x-(d+u)*.5),p=(hi(o,s>.5)>>16)/255,m=1-z(.15,.5,Math.abs(c)/a),h=e.height*(.067+.021*s);this.cast.setXYZW(i,R((e.x-f)*h,-.66,.66),R(-c*h,-1.13,1.13),.56*m*p*p,(l?.coverage??1)*(1-z(88,135,r)))}let f=R((e.speed-4)/31),p=f*a*a*(1-.98*s)*(1-z(26,73,r));for(let r=-1;r<=1;r+=2){let a=c?r<0?c.left:c.right:e.blink&&(e.indicator===0||e.indicator===r);for(let e=0;e<2;++e){if(c?.beams===0&&!a&&!(e&&u))continue;let t=this.halo.count++,l=e?n.tail:n.head;this.halo.setMatrixAt(t,d),this.bulb.setXYZW(t,r*l[0],l[1],l[2],0),this.effect.setXYZW(t,u,+!!a,Math.max(s,o),i)}if(c?.reverse){let e=this.halo.count++,t=h.reverseLamp;this.halo.setMatrixAt(e,d),this.bulb.setXYZW(e,r*t.x,t.y,t.z,1),this.effect.setXYZW(e,0,0,Math.max(s,o),i*.197)}if(!(p<=.01))for(let i=-1;i<3;i++){let a=this.mist.count++;this.mist.setMatrixAt(a,t);let s=e.id*.71+i*2.11+r*1.91,c=i<0?.61:.71+i*(.27+.23*f),l=i<=0?n.axles[i+1]+.52:e.length*.5+.15+(i-1)*1.32,d=Math.sin(this.seconds.value*2.59+s)*.046*i;this.plume.setXYZW(a,r*(.46+.031*Math.abs(i))*e.width+d,(i<1?.137:.213)*c,l+d,c),this.spray.setXYZW(a,p*(i<0?.31:i===0?.57:i===1?.22:.068),u,e.id%91+i*13+r*4,o)}}}finish(){for(let e of this.layers)e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0);this.bounds.needsUpdate=this.cast.needsUpdate=!0,this.bulb.needsUpdate=this.effect.needsUpdate=!0,this.plume.needsUpdate=this.spray.needsUpdate=!0}dispose(){for(let e of this.layers)e.dispose(),e.geometry.dispose(),e.material.dispose()}},_8={axles:h.axlesZ,radius:h.visualRadii[0],tail:[h.tailLamp.x,h.tailLamp.y,h.tailLamp.z],head:[h.lamp.x,h.lamp.y,h.lamp.z]},v8=()=>new Promise(e=>requestAnimationFrame(()=>setTimeout(e,0))),y8=I.capacity*2;function b8(e,t,n){let{itemSize:r,array:i}=e;t*=r,n*=r;for(let e=0;e<r;++e){let r=i[t+e];i[t+e]=i[n+e],i[n+e]=r}}var x8=class{total=0;bounds=new ve;instance=new A;full;reflected;mesh;data;motion=new O(new Float32Array(y8*4),4);finish=new O(new Float32Array(y8*4),4);road=new O(new Float32Array(y8*4),4);constructor(e,t,n){let r=this.full=e.geometry;ub(n.key,r),f_(r),this.data=e.userData;let[i,a]=this.data.tail,o=new Float32Array([ii.indexOf(n),n.length,i,a]);r.setAttribute(`shape`,new O(o,4,!1,y8)),r.setAttribute(`motion`,this.motion.setUsage(rt)),r.setAttribute(`finish`,this.finish.setUsage(rt)),r.setAttribute(`road`,this.road.setUsage(rt)),this.mesh=new ge(r,t,y8),this.mesh.layers.enable(7),this.mesh.name=e.name,this.mesh.instanceMatrix.setUsage(rt),this.mesh.count=0}reflectWith(e){let t=this.reflected=new at;t.setIndex(e.full.index);for(let[n,r]of Object.entries(this.full.attributes))t.setAttribute(n,r instanceof O?r:e.full.getAttribute(n))}add(e,t,n,r){let i=this.mesh.count++;this.mesh.setMatrixAt(i,t);let a=-e.s/this.data.radius%(2*Math.PI);this.motion.setXYZW(i,a,Number(e.brake),e.blink?e.indicator:0,e.id%63);let o=xb(e.paint,e.kind===`van`||e.kind===`truck`);this.finish.setXYZW(i,o.r,o.g,o.b,e.height),this.road.setXYZW(i,e.x,e.s,n,r)}select(e,t,n){if(!this.total)return;let r=this.mesh;r.geometry=n&&this.reflected?this.reflected:this.full;let i=0,a=!1;for(let n=0;n<this.total;++n){if(t){let e=this.road.getZ(n);if(this.road.getY(n)<0||e>=-.5&&e<.5)continue}r.getMatrixAt(n,this.instance),this.bounds.copy(this.full.boundingSphere).applyMatrix4(this.instance),this.bounds.radius+=.08,e.intersectsSphere(this.bounds)&&(i!==n&&(b8(r.instanceMatrix,i,n),b8(this.motion,i,n),b8(this.finish,i,n),b8(this.road,i,n),a=!0),i++)}r.count=i,r.visible=i>0,a&&this.upload()}upload(){this.mesh.instanceMatrix.needsUpdate=!0,this.motion.needsUpdate=this.finish.needsUpdate=this.road.needsUpdate=!0}commit(){this.mesh.geometry=this.full,this.total=this.mesh.count,this.mesh.visible=this.mesh.count>0,this.mesh.visible&&(this.upload(),this.mesh.computeBoundingSphere())}dispose(){this.mesh.dispose(),this.reflected?.dispose(),this.full.dispose()}},S8=class{project;rival;visitors=[];plates;film;ready=!1;group=new se;occupants=new _b;probe=new i8;frames=new p8;weather=new T(1,0,1);resources=[];matrix=new A;euler=new y(0,0,0,`YXZ`);batches=[];byModel=new Map;effects;spray=new l8(this.group);constructor(e,t){this.project=t,this.group.name=`Traffic`,this.effects=new g8(this.group),e.add(this.group)}surfaces(){this.plates??=eo(),this.film??=g_()}async load(e,t,n,r,i){this.spray.headlights(e);let[a,o]=await Promise.all([lb(`./traffic/fleet.glb`),n.texture(`traffic/fleet.ktx2`)]);o.wrapS=o.wrapT=ft,o.anisotropy=4,this.surfaces(),await v8();let s=mb(),c={atlas:o,plates:this.plates,trim:s,film:this.film},l=()=>t8(c,this.probe,this.weather,t,this.occupants),u=l(),d=l();d.side=2,this.resources.push(u,d,...Object.values(c));for(let e of ii){await v8();let t=e.key===`sprinter`||e.key===`focus`?d:u,n=[];for(let r=0;r<3;++r){let i=e.key+`_`+r,o=a.scene.getObjectByName(i);if(!(o instanceof mt))throw Error(`Missing traffic model `+i);let s=new x8(o,t,e);this.batches.push(s),n.push(s),this.group.add(s.mesh)}n[0].reflectWith(n[1]),n[1].reflectWith(n[2]),this.byModel.set(e.key,n)}if(r)for(let e of Object.values(c))await v8(),r.initTexture(e);await i?.(this.group),this.ready=!0}select(e,t,n=!1){for(let r of this.batches)r.select(e,t,n)}anchors(e){let t=this.byModel.get(e.model)?.[0];if(!t)throw Error(`Traffic lamps requested before fleet loading`);return t.data}draw(e,t,n,r,i,a){let o=Math.floor(t),s=t-o,c=o===1?-1:1;e[o].add(n,r,c*(1-s)*i,a),s&&e[o+1].add(n,r,-c*s*i,a)}oncoming(e,t,n,r,i,a){let o=this.byModel.get(e.model),{x:s,y:c,z:l}=this.weather,u=Number(a);this.draw(o,u8(n,r,c,!0),e,t,i,a?1:-1),this.frames.add(e.id,t,n,e,o[0].data,-e.s,!0),c>=2&&n<19&&this.occupants.add(e,t,u),this.spray.add(e,t,o[0].data,n,l*i,s,u)}render(e,t,n,r,i){let{wetness:a,night:o,quality:s}=n;this.weather.set(o,s,a);for(let e of this.batches)e.mesh.count=0;this.frames.begin(),this.occupants.begin(),this.effects.begin(r),this.spray.begin(s,n.beams??1);for(let r of e){let e=r.s-t.s,i=Math.abs(e),c=n.chase?l_(n.chase,e,r.x-t.x,r.width,r.length):1;if(c<=0)continue;let l=c*Math.min(1,Math.max(0,((e>0?I.ahead:I.behind)-i)/I.fade)),u=Math.hypot(e,r.x-t.x),d=this.byModel.get(r.model);if(!d)continue;let f=this.project(r.s,r.x);d8(this.matrix,this.euler,f,r);let p=tr(r.s,12);this.draw(d,u8(u,e,s),r,this.matrix,l,p),this.frames.add(r.id,this.matrix,i,r,d[0].data,r.s),s>=2&&i<19&&c>.5&&this.occupants.add(r,this.matrix,p),this.spray.add(r,this.matrix,d[0].data,i,a*c,o,p),this.effects.add(r,this.matrix,d[0].data,i,l,a,o,p)}if(n.chase){let e={id:-1,s:t.s,x:t.x,speed:t.speed,width:h.width,length:h.length,height:h.height,brake:!!n.brake,blink:!1,indicator:0},r=n.chase.chassis;this.frames.add(e.id,r,0,e,_8,t.s),this.effects.add(e,n.chase.ground,_8,0,1,a,o,n.tunnel??0,n),this.spray.add(e,n.chase.ground,_8,0,a,o,n.tunnel??0)}let c=this.rival?1:this.visitors.length;for(let e=0;e<c;e++){let t=this.rival??this.visitors[e],{car:n,chassis:r,ground:i,distance:s,coverage:c,anchors:l,tunnel:u}=t;this.frames.add(n.id,r,s,n,l,n.s),this.effects.add(n,i,l,s,c,a*c,o,u,void 0,t),this.spray.add(n,i,l,s,a*c,o,u)}this.ready&&i?.();for(let e of this.batches)e.commit();this.effects.finish(),this.spray.finish()}dispose(){this.group.removeFromParent(),this.probe.dispose(),this.occupants.dispose(),this.effects.dispose(),this.spray.dispose();for(let e of this.batches)e.dispose();for(let e of this.resources)e.dispose();this.byModel.clear(),this.batches.length=this.resources.length=0,this.group.clear()}},C8=class extends sb{graphics;loading;constructor(e,t,n){super(n),this.graphics=new S8(e,t)}load(e,t,n,r,i){return this.loading??=this.graphics.load(e,t,n,r,i).catch(e=>{throw this.loading=void 0,e})}lamps(e){return this.graphics.anchors(e)}render(e,t,n=this.cars,r=this.time,i){this.graphics.render(n,e,t,r,i)}dispose(){this.graphics.dispose(),this.cars.length=0}},w8=1/120,T8=class{due=0;rate=-1;take(e,t){if(t!==this.rate&&(this.rate=t,this.due=e),!t)return!0;let n=e-this.due;if(n<-.75)return!1;let r=1e3/t;if(n>=r)this.due=e;else if(Math.abs(n)<.43){let e=r*.0016;this.due+=Math.min(e,Math.max(-e,n))}return this.due+=r,!0}reset(){this.rate=-1}},E8=class{step;paint;read;frequency;resetSample;timer=0;last=0;remainder=0;elapsed=0;duration=0;wallTime=0;cost=0;requested=!1;hidden=!1;pacer=new T8;constructor(e,t,n,r,i){this.step=e,this.paint=t,this.read=n,this.frequency=r,this.resetSample=i}frame=e=>{let t=Math.max(0,(e-this.last)*.001),n=Math.max(.001,Math.min(.1,t));this.last=e,this.advance(n,e,!0,t),this.requested&&!this.hidden&&(this.timer=requestAnimationFrame(this.frame))};advance(e,t,n=!1,r=e){this.read(),this.elapsed+=e,this.remainder+=e;let i=performance.now();for(;this.remainder+1e-10>=w8;)this.remainder-=w8,this.step(w8,t===void 0?void 0:t-this.remainder*1e3);if(this.cost+=performance.now()-i,this.duration+=e,this.wallTime+=r,n&&t!==void 0&&!this.pacer.take(t,this.frequency?.(t)??0))return!1;let a=Math.max(0,this.remainder/w8);return this.paint(this.duration,this.elapsed,this.duration,this.cost,a,this.wallTime),this.wallTime=this.cost=this.duration=0,!0}schedule(){cancelAnimationFrame(this.timer),this.timer=this.duration=this.wallTime=this.cost=0,this.resetSample?.(),this.pacer.reset(),this.requested&&!this.hidden&&(this.last=performance.now(),this.timer=requestAnimationFrame(this.frame))}setHidden(e){e!==this.hidden&&(this.hidden=e,this.schedule())}get running(){return this.requested}start(){this.requested=!0,this.schedule()}stop(){this.requested=!1,this.schedule()}},ex=H.laneWidth,tx=Math.round(1.05/w8),nx=Math.round(1.7/w8),rx=Math.round(.075/w8),ix=.16,ax=.68,ox=B.halfLength+h.length,sx=class{s=new Float64Array(nx+1);x=new Float64Array(nx+1);width=new Float64Array(nx+1);length=new Float64Array(nx+1);speed=new Float64Array(nx+1);trim=0;from=0;held=0;duration=0;sign=0;cursor=0;steps=0;active=0;get direction(){return this.active}reset(){this.active=this.trim=this.duration=this.held=this.sign=this.steps=this.cursor=0}update(e,t,n,r){if(this.active=0,!n.length||!e.running||e.selector!==`D`||!e.steeringEnabled||e.speed<60/3.6||t.handbrake||t.brake>.02||e.brake>.09||e.esp)return this.reset(),t;let i=Math.sign(t.steer);if(i)return i!==this.sign&&(this.reset(),this.sign=i,this.from=e.crossingSpeed*i<-.65?NaN:e.x),this.duration+=w8,this.held+=Math.abs(t.steer)*w8,t;if(this.sign){let i=this.sign,a=this.held>=.3&&this.held>this.duration*.84&&e.crossingSpeed*i>1.3;if(this.reset(),!a||!this.nearTraffic(e,n,i))return t;if(!this.plan(e,t,n,r,i))return this.reset(),t}if(this.cursor>=this.steps)return t;if(this.clearance(e,n,!0)<ix)return this.reset(),t;let a=this.command(this.cursor++);return this.active=Math.sign(a),{...t,steer:a}}nearTraffic(e,t,n){let r=e.s+e.speed*nx*w8+10;return!Number.isFinite(this.from)||fr(e.s,ox)<=r+ox||r>=H.length?!1:t.some(t=>t.s-e.s>-24&&t.s-e.s<26+e.speed*.88&&(t.x-e.x)*n>-2.6&&(t.x-e.x)*n<6.3)}command(e){return this.trim*(1-bi(this.steps-5,this.steps,e))}plan(e,t,n,r,i){let a=this.preview(e,t,r);if(!a||(a.x-this.from)*i<ex*.64||Math.abs(a.crossingSpeed)>.78)return!1;let o=(Math.floor(a.x/ex)+.5)*ex,s=(o-a.x)*i;if(o<G[0]||o>G[Tn(a.s+8)-1]||s<.2||s>1.34)return!1;let c=this.clearance(e,n,!1,tx);if(c>=.85)return!1;this.steps=Math.min(rx,Math.round(2.5+10.5*s)),this.trim=i;let l=this.preview(e,t,r);if(!l)return!1;let u=(l.x-a.x)*i;return u>.08&&u<s+.08&&Math.abs(l.crossingSpeed)<.83&&this.clearance(e,n)>=Math.max(ix,c+.08)}preview(e,t,n){let r=e.fork(),i={...t};for(let e=0;e<=nx;++e){let{s:t,x:a,yaw:o,speed:s}=r,c=Math.cos(o),l=Math.sin(o),u=t-h.bumperCentreZ*c,d=a-h.bumperCentreZ*l,f=Math.abs(c),p=Math.abs(l),m=.5*(h.width*f+h.length*p);if(d+m>ua(u)-.24||d-m<H.left+.24||this.steps&&Math.abs(d-this.x[e])>ax)return;if(this.s[e]=u,this.x[e]=d,this.width[e]=m,this.length[e]=.5*(h.length*f+h.width*p),this.speed[e]=s,e===nx)break;i.steer=e<this.steps?this.command(e):0,r.step(w8,i,gi(t,a,n*(1-.88*tr(t,12))))}return r}clearance(e,t,n=!1,r=nx){let i=this.cursor,a=e.s-h.bumperCentreZ*Math.cos(e.yaw)-this.s[i],o=e.x-h.bumperCentreZ*Math.sin(e.yaw)-this.x[i],s=e.speed-this.speed[i];if(Math.abs(o)>.12||Math.abs(a)>1.5)return 0;let c=n?ix:1;for(let l of t){if(l.s-e.s>165||l.s-e.s<-95)continue;let t=l.lane!==l.targetLane,u=t?G[l.targetLane]:l.x,d=Math.abs(Math.cos(l.yaw)),f=Math.abs(Math.sin(l.yaw)),p=(l.width*d+l.length*f)*.5+(n&&t?.19:0),m=Math.min(u,l.x)-p,h=Math.max(u,l.x)+p,g=(l.length*d+l.width*f)*.5,_=un(l.acceleration,-8.2,3);for(let e=i;e<=r;++e){let r=this.x[e]+o,u=Math.max(m-r,r-h)-this.width[e];if(u>=c)continue;let d=(e-i)*w8,f=_<0?Math.min(d,-l.speed/_):d,v=l.s+f*(l.speed+.5*_*f),y=Math.abs(v-(this.s[e]+a+s*d))-g-this.length[e];if(!n){let n=t&&l.lateralAt?Math.abs(r-l.lateralAt(d))-p-this.width[e]:u;c=Math.min(c,Math.max(n,y,0));continue}let b=Math.abs(l.speed+_*f-this.speed[e]-s);if(y<1.1+.85*d*d+b*.06){if(i&&t&&l.lateralAt){let t=l.lateralAt(d+.25);if(r+this.width[e]<Math.min(l.x,t)-p-c||r-this.width[e]>Math.max(l.x,t)+p+c)continue}return 0}}}return c}},cx=0x9accfa,lx=0xffce81,ux=2.3,X=class{g;x;z;angle;id;base;station;cos;sin;constructor(e,t,n,r=0,i=0,a=ux,o=0){this.g=e,this.x=t,this.z=n,this.angle=r,this.id=i,this.base=a,this.station=o,this.cos=Math.cos(r),this.sin=Math.sin(r)}at(e,t,n=0){return[this.x+e*this.cos-n*this.sin,this.base+t,this.z-e*this.sin-n*this.cos]}box(e,t,n,r,i,a,o,s=J.Trim,c=0){this.g.worldBox(...this.at(e,t,n),r,i,a,Y.Window,o,0,this.angle,0,16*(this.id+c)+s,this.station)}light(e,t,n,r=lx,i=3,a=445,o=.87,s=.36){let c=this.at(e,t,n);this.g.worldBox(...c,s,s*.84,s,Y.Window,r,0,0,0,J.Beacon,this.station),this.g.worldFlare(c,r,i,o,this.station?Math.min(a,388):a)}strip(e,t,n,r){let i=t[0]-e[0],a=t[1]-e[1],o=t[2]-e[2],s=Math.hypot(i,a,o);this.g.worldBox((e[0]+t[0])*.5,(e[1]+t[1])*.5,(e[2]+t[2])*.5,n,n,s+.03,Y.Window,r,-Math.asin(a/s),Math.atan2(i,o),0,J.Light,this.station)}},dx=[[1295,3010,1347,3013],[1291,3047,1343,3055],[1203,3153,1230,3207],[1221,3146,1260,3193],[1252,3124,1308,3161],[1071,3141,1027,3194],[1044,3120,988,3154],[1245,2890,1291,2858],[1209,2869,1245,2821],[1174,2859,1192,2801],[1140,2857,1137,2791],[1105,2864,1081,2804],[1060,2886,1017,2847],[1273,2920,1333,2899]];function fx(e){let[t,n]=ir.arena;for(let[r,i,a,o]of dx){let s=Math.hypot(a-r,o-i),c=new X(e,r,i,Math.atan2(a-r,o-i)),l=10.4;for(let e=0;e<16;e++){let t=l*(1-(e+.5)/16);c.box(0,t-.49,-s*(e+.5)/16,11.67,1.28,s/16+.02,0xcabda9)}let u=c.at(0,l,0),d=Math.atan2(i-n,r-t),f=Math.hypot(r-t,i-n);e.worldBox(t+Math.cos(d)*(f+131)*.5,ux+l,n+Math.sin(d)*(f+131)*.5,12.64,.72,f-131,Y.Window,0xc2b7a3,0,Math.PI*.5-d,0,J.Trim);for(let t of[-1,1]){let n=t*5.84,r=c.at(n,11.3),i=c.at(n,.84,-s);e.worldLink(r,i,.58,.98,Y.Port,6910588),r[1]+=.55,i[1]+=.55,c.strip(r,i,.21,0xf5c684)}e.worldFlare([u[0],u[1]+.9,u[2]],lx,4.67,.66,1420),c.box(0,1.51,-s,1.71,3.02,1.24,4416642),c.box(0,2.38,-s,1.85,.35,1.55,cx,J.Light)}for(let[t,n]of hs[2]){let r=new X(e,t,n);r.box(0,3.7,0,.2,7.4,.2,0xa7aeb4),r.box(0,7.52,0,.79,.57,.79,lx,J.Light),(t>=500||(t+n)%4==0)&&e.worldFlare(r.at(0,7.52),lx,5.4,.91,2300)}for(let[t,n]of[[665.2,3184.9],[667.7,3058.7]]){let r=new X(e,t,n,1.548,1382);r.box(0,3.14,-12.91,36.98,5.38,.36,4744836,J.Shop),r.box(0,6.11,0,39.83,.77,28.67,7899287),r.box(0,5.72,0,40,.23,28.73,cx,J.Light);for(let e=-5;e<=5;e++)r.box(e*3.67,3.08,-13.18,.27,5.87,.59,6975604);r.light(0,6.72,-12.12,cx,5.4,1590)}}function px(e){e.fillStyle=`#000`,e.fillRect(0,0,1024,1024),e.transform(.5,0,0,.5,32,-845),e.lineCap=e.lineJoin=`round`;for(let t=0;t<2;t++){e.strokeStyle=t?`#ef0000`:`#b10000`,e.lineWidth=t?7.4:3.37;for(let n of hs[t]){e.beginPath(),e.moveTo(n[0],n[1]);for(let t=2;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);e.stroke()}}e.globalCompositeOperation=`lighter`;function t(t,n,r,i){let a=e.createRadialGradient(t,n,0,t,n,r);a.addColorStop(0,i?`#0000ea`:`#00ed00`),a.addColorStop(.4,i?`#00004c`:`#004b00`),a.addColorStop(1,`#000`),e.fillStyle=a,e.fillRect(t-r,n-r,r*2,r*2)}for(let[e,n]of hs[2])t(e,n,19,!1);for(let[e,n,r,i]of dx)t(e,n,32,!0),t(r,i,23,!1);for(let e=0;e<37;e++){let n=Math.PI*2*e/37;t(ir.arena[0]+208*Math.cos(n),ir.arena[1]+208*Math.sin(n),36,e%3!=0)}for(let[e,n]of[[665,3185],[668,3059],[753,3267],[591,2147]])t(e,n,79,!0)}var mx=function(){let e=[];for(let t of Object.keys(gs)){let n=t===`port`,r=t===`islands`,i=r?67:n?78:39,a=0;for(let o of gs[t]){let s=i*.48;for(let c=1;c<o.length;c++){let[l,u]=o[c-1],[d,f]=o[c],p=Math.hypot(d-l,f-u);if(!(p<.1)){for(;s<p;){let o=n?10.6:r?4.4:5.6,c=n?lx:r?0xffba70:a%27<18?0xffdbac:cx;e.push({id:t,x:l+(d-l)*s/p,z:u+(f-u)*s/p,y:o,color:c,flare:a%4==0}),a++,s+=i}s-=p}}}}return e}();function hx(e,t){let n=t===`port`||t===`islands`;for(let r of gs[t])for(let t=1;t<r.length;t++){let[i,a]=r[t-1],[o,s]=r[t],c=Math.hypot(o-i,s-a);if(c<.1)continue;let l=new X(e,(i+o)*.5,(a+s)*.5,Math.atan2(o-i,s-a));l.box(0,-ux*.5,0,1.9,ux+.61,c+.87,5857645),l.box(0,.37,0,2.1,.26,c+.4,0xa8a5a1),n||l.box(0,.81,0,.62,.68,c+.18,8224647)}for(let n of mx){if(n.id!==t)continue;let{x:r,z:i,y:a,color:o,flare:s}=n,c=new X(e,r,i);c.box(0,a*.5,0,.17,a,.17,5463662),c.box(0,a,0,.83,.5,.75,o,J.Light),s&&e.worldFlare(c.at(0,a,0),o,4.35,.61,2810)}}var gx=[...p4,...m4],_x=[{x:0,z:10950,u:1,v:0},{x:-1450,z:2930,u:0,v:1},{x:-3200,z:-5080,u:1,v:1}];function vx(e){e.save();let[t,n,r]=Ea;e.translate(t,n),e.rotate(-r),e.scale(1,-1),e.fillStyle=`#9f0000`,e.fillRect(-94,-296,105,601),e.fillStyle=`#4b0000`;for(let t of[-10.3,10.3])e.fillRect(t-1.6,-305,3.2,610);e.globalCompositeOperation=`lighter`;for(let t of mr){let n=e.createRadialGradient(-44,t,2,-44,t,81);n.addColorStop(0,t>-100?`#0000cf`:`#00e200`),n.addColorStop(.59,t>-100?`#00004b`:`#004a00`),n.addColorStop(1,`#000000`),e.fillStyle=n,e.fillRect(-126,t-82,164,164)}e.globalCompositeOperation=`source-over`,e.fillStyle=`#1f0402`;for(let t of[-29,-51,-73])for(let n of[-282,-181,-79,23])e.fillRect(t-11,n,15,n>0?24:88);e.restore()}function yx(e,t,n){for(let r of mx){let{x:i,z:a,color:o}=r;if(!(i<t-26||i>t+8218||a<n-26||a>n+8218)){e.globalCompositeOperation=`lighter`,e.fillStyle=o===0x9accfa?`#00004b`:`#004c00`,e.beginPath(),e.arc(i,a,13,0,Math.PI*2),e.fill(),e.globalCompositeOperation=`destination-out`;for(let t of[10.8,5.6])e.fillStyle=t>7?`rgba(0,0,0,.26)`:`rgba(0,0,0,.85)`,e.beginPath(),e.arc(i,a,t,0,Math.PI*2),e.fill()}}e.globalCompositeOperation=`source-over`}function bx(e,t){let{x:n,z:r,u:i,v:a}=t;e.save(),e.transform(.125,0,0,.125,i*1024-n*.125,a*1024-r*.125),e.beginPath(),e.rect(n,r,8192,8192),e.clip(),e.fillStyle=`#400000`,e.fillRect(n,r,8192,8192),e.lineCap=e.lineJoin=`round`;let o=new Path2D,s=new Path2D;for(let e=0;e<2;e++){let t=e?s:o;for(let i of _s.lanes[e])if(!(i[0]<n-1024||i[0]>n+9216||i[1]<r-1024||i[1]>r+9216)){t.moveTo(i[0],i[1]);for(let e=2;e<i.length;e+=2)t.lineTo(i[e],i[e+1])}}e.lineWidth=11,e.strokeStyle=`#a80000`,e.stroke(o),e.lineWidth=8,e.strokeStyle=`#210000`,e.stroke(s),e.lineWidth=3.5,e.strokeStyle=`#8c0000`,e.stroke(s),e.setLineDash([6,48]),e.lineWidth=14,e.strokeStyle=`#ab2108`,e.stroke(o),e.setLineDash([]),e.globalCompositeOperation=`lighter`;for(let t of gx){let{east:i,south:a,cool:o}=t;if(!(i<n-26||i>n+8218||a<r-26||a>r+8218))for(let t of[18,9])e.fillStyle=o?t===18?`#00001c`:`#000043`:t===18?`#001d00`:`#004800`,e.beginPath(),e.arc(i,a,t,0,Math.PI*2),e.fill()}e.globalCompositeOperation=`source-over`;let c=Array.from({length:6},()=>new Path2D);for(let e of xs){let[,t,i,a]=e;if(i<n-860||i>n+9052||a<r-860||a>r+9052)continue;let o=Math.abs(i*3+a*7)%41<13,s=c[(t-1)*2+ +!!o];s.moveTo(i,a);for(let t=4;t<e.length;t+=2)s.lineTo(e[t],e[t+1])}for(let[t,n]of c.entries()){let r=[8.5,14,21][t>>1];e.lineWidth=r+7,e.strokeStyle=`#7c0000`,e.stroke(n),e.lineWidth=r,e.strokeStyle=`#ea0000`,e.stroke(n)}e.globalCompositeOperation=`lighter`;for(let[t,n]of c.entries()){let r=t>>1,i=t%2==1;e.lineWidth=34+r*7,e.strokeStyle=i?`#000010`:`#001100`,e.stroke(n),e.setLineDash([6+r*4,51-5*r]),e.lineWidth=19+r*3,e.strokeStyle=i?`#000036`:`#003d00`,e.stroke(n),e.lineWidth=8,e.strokeStyle=i?`#00003c`:`#003700`,e.stroke(n),e.setLineDash([])}e.globalCompositeOperation=`source-over`;let l=new Path2D;for(let[,t,i,a,o,s,,c]of vr){if(t<n-120||t>n+8312||i<r-120||i>r+8312)continue;let u=Math.cos(s),d=Math.sin(s),f=.5*a+3,p=.5*o+3;if(l.moveTo(t-f*u-p*d,i+f*d-p*u),l.lineTo(t+f*u-p*d,i-f*d-p*u),l.lineTo(t+f*u+p*d,i-f*d+p*u),l.lineTo(t-f*u+p*d,i+f*d+p*u),l.closePath(),Math.abs(t*3+i*7)%3>1||a<15)continue;let m=p+9;e.fillStyle=c===3?`#780043`:`#704100`,e.beginPath(),e.arc(t+m*d,i+m*u,12,0,Math.PI*2),e.fill()}e.fillStyle=`#180000`,e.fill(l),r>9e3&&vx(e),yx(e,n,r),e.restore()}function xx(){let e=document.createElement(`canvas`);e.width=e.height=2048*Co;let t=e.getContext(`2d`);t.scale(Co,Co),t.save(),t.beginPath(),t.rect(0,0,1024,1024),t.clip(),px(t),t.restore();for(let e of _x)bx(t,e);let n=new bt(e);return n.flipY=!1,n.anisotropy=4,n.name=`Улицы Петербурга и освещение Крестовского острова`,To(n)}function Sx(e){let t=_x[e];return`origin=vec2(${t.x}.,${t.z}.);tile=vec2(${t.u}.,${t.v}.);`}var Cx=`
  uniform sampler2D uWalks;
  vec3 groundUV(vec2 pos){
    vec2 origin,tile;
    if(pos.y>11036.){${Sx(0)}}
    else if(pos.y>3021.){${Sx(1)}}
    else{${Sx(2)}}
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
`;function wx(e){return`vec2(`+e[0].toFixed(2)+`,`+e[1].toFixed(2)+`)`}var Tx=Array.from({length:4},(e,t)=>{let n=sn(Sn[0],576,4,t);return`reflected(`+wx(or(Sn,4,n-4))+`,3.4,19.3,13.,dir,range,wind)`}).join(`+`),Ex=`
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
      float tower=reflected(${wx(ir.lakhta)},21.,163.,221.,dir,range,wind);
      float tip=reflected(${wx(ir.lakhta)},5.,420.,67.,dir,range,wind);
      float stadium=reflected(${wx(ir.arena)},103.,47.,42.,dir,range,wind);
      float dome=reflected(${wx(ir.piterland)},34.,16.,18.,dir,range,wind);
      float tricolour=reflected(${wx(ir.russia)},11.,149.,73.,dir,range,wind);
      float flag=reflected(${wx(ir.zenit)},6.,87.,34.,dir,range,wind);
      float scarlet=reflected(${wx(ir.soviet)},7.,154.,47.,dir,range,wind);
      float amber=reflected(${wx(ir.empire)},8.,154.,63.,dir,range,wind);
      lamps+=vec3(.134,.229,.356)*tower+vec3(.173,.243,.41)*tip;
      lamps+=vec3(.041,.136,.277)*stadium+vec3(.144,.093,.058)*dome;
      lamps+=vec3(.176,.091,.119)*tricolour+vec3(.026,.13,.22)*flag;
      lamps+=vec3(.184,.009,.003)*scarlet+vec3(.159,.102,.024)*amber;
    }
    if(station>6880.&&station<15200.){
      float loaders=reflected(${wx(yi(11,-231))},5.,37.,19.,dir,range,wind);
      float ship=reflected(${wx(yi(lr[0],lr[1]-71))},9.,28.,14.,dir,range,wind);
      float boom=reflected(${wx(yi(11,lr[1]+50))},4.,36.,17.,dir,range,wind);
      float terminals=reflected(vec2(1399.,10818.),44.,21.,19.,dir,range,wind);
      lamps+=vec3(.201,.117,.058)*(loaders+boom)+vec3(.174,.183,.239)*ship;
      lamps+=vec3(.034,.061,.113)*terminals;
      if(station>8370.&&station<12000.){
        float opposite=${Tx};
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
`;function e5(e,t){let n=[],r=[],i=[];for(let e of[0,2]){let[t,a,o]=sr[e];for(let s=0;s<38;s++){let c=n.length/3;for(let[i,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(t,o+ux+.33,a),r.push(i,c,(s+e*.27)/38,e*13.7+s);i.push(c,c+1,c+2,c,c+2,c+3)}}let a=new at;a.setAttribute(`position`,new E(n,3)),a.setAttribute(`local`,new E(r,4)),a.setIndex(i),a.computeBoundingSphere(),a.boundingSphere.radius+=275;let o=new mt(a,new k({uniforms:{uWeather:e.uniforms.uWeather,uMist:e.uniforms.uMist,uHaze:e.uniforms.uHaze,uSurface:{value:t}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));return o.name=`Автово · пар над ТЭЦ`,o.renderOrder=1,o}function t5(){let e=[],t=[],n=new Map;for(let[r,i]of[[ys.land,2.3],[ys.water,0]])for(let a of r){let r=e.length/3,o=a.map(e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(new ae(e[n],e[n+1]));return t}),s=st.triangulateShape(o[0],o.slice(1));for(let r of o){let a=e.length/3;for(let o=0;o<r.length;o++){let s=(o+1)%r.length,c=r[o],l=r[s];e.push(c.x,i,c.y);let u=c.x+65536*c.y,d=l.x+65536*l.y,f=u<d?u+`,`+d:d+`,`+u,p=a+(u<d?o:s),m=a+(u<d?s:o);if(i)n.set(f,[p,m]);else{let e=n.get(f);e&&t.push(e[0],e[1],p,p,e[1],m)}}}for(let[e,n,i]of s)t.push(r+i,r+n,r+e)}let r=new n5;return r.setAttribute(`position`,new E(e,3)),r.partition(t),r}var n5=class extends at{bands=[];partition(e){let t=this.getAttribute(`position`),n=new T,r=new Map;for(let n=0;n<e.length;n+=3){let i=Math.floor(t.getZ(e[n])/2100),a=r.get(i);a||(a=[],r.set(i,a)),a.push(e[n],e[n+1],e[n+2])}let i=[];for(let e of[...r.keys()].sort((e,t)=>t-e)){let a=i.length,o=new dt;for(let a of r.get(e))i.push(a),o.expandByPoint(n.fromBufferAttribute(t,a));this.bands.push({box:o.expandByScalar(.1),start:a,end:i.length})}this.setIndex(i)}select(e){let t=this.index.count,n=0;for(let r of this.bands)e.intersectsBox(r.box)&&(t=Math.min(t,r.start),n=r.end);this.setDrawRange(t,Math.max(0,n-t))}},r5=class{ground;steam;lights=new Et(0xb7d3ff,5460835,.24);constructor(e,t){this.ground=new mt(t5(),new k({uniforms:{...t.uniforms,uSurface:{value:e3()},uWalks:{value:xx()}},side:2,vertexShader:`
        varying vec3 vWorld;
        void main(){
          vWorld=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:n3+w4+Ex+Cx+`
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
        }`})),this.ground.name=`Невская губа · береговая линия`,this.steam=e5(t,this.ground.material.uniforms.uSurface.value),e.add(this.ground,this.lights,this.steam)}dispose(){this.steam.removeFromParent(),this.steam.geometry.dispose(),this.steam.material.dispose(),this.ground.removeFromParent(),this.lights.removeFromParent(),this.ground.geometry.dispose();let{material:e}=this.ground;e.uniforms.uSurface.value.dispose(),e.uniforms.uWalks.value.dispose(),e.dispose(),this.lights.dispose()}select(e){this.ground.geometry.select(e)}update(e,t,n){this.steam.visible=e>1140&&e<7650,this.lights.intensity=(.135+(1-t)*.72)*(1-n*.55)}},i5=m_+`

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
      bool player=i==int(uPlayerLamp.x);
      if(advance>0. && advance<36. && (!player||uDriver.w>.5)){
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
        if(player&&uDriver.w<.5)continue;
        color=vec3(.56,.71,.88);
      }else if(indicatorOn(lens.z,across)){
        color=mix(color,vec3(1.,.234,.014),.78);
      }
      sum+=color*image*streak*sheen*weight;
      if(player&&!behind&&uPlayerLamp.y>0.){
        // Reverse lamps sit further inboard than the red and amber optics.
        float white=abs(abs(across)-uPlayerLamp.y*q);
        float pool=.15*exp(-white*2.6)+.45*exp(-white/spread);
        sum+=vec3(.71,.81,1.)*pool*image*sheen*weight;
      }
    }
    return sum;
  }
`,a5=19.8,o5=91.6;function s5(){let e=1024,t=2048,n=a5/e,r=o5/t,i=new Uint8Array(e*t),a=ea(0xb194a3);function o(t,a,o,s,c,l){let u=Math.sin(o)*s,d=Math.cos(o)*s,f=Math.floor((t+Math.min(u,0)-c)/n)-1,p=Math.ceil((t+Math.max(u,0)+c)/n)+1,m=Math.floor((a+Math.min(d,0)-c)/r)-1,h=Math.ceil((a+Math.max(d,0)+c)/r)+1,g=.53*(n*Math.abs(d)+r*Math.abs(u))/s;for(let o=m;o<=h;o++)for(let m=f;m<=p;m++){let f=(m+.5)*n-t,p=(o+.5)*r-a,h=R((f*u+p*d)/(s*s)),_=Math.sqrt((f-u*h)**2+(p-d*h)**2),v=R(.5+(c-_)/(2*g))*Math.min(1,c/g),y=(o&2047)*e+(m&1023);i[y]=Math.max(i[y],l*v*255)}}function s(e,t,n,r,i,c=!1){let l=0,u=.67+a()*.32;for(;r>0;){l=l*.74+(a()-.5)*.32;let d=n+l+(a()-.5)*.54,f=.071+.28*a();o(e,t,d,f,i*(.74+a()*.58),u),!c&&a()<.045&&s(e,t,d+(a()>.5?1:-1)*(.44+a()),.56+a()*1.32,i*.59,!0),e+=Math.sin(d)*f,t+=Math.cos(d)*f,r-=f}}for(let e=0;e<32;e++){let t=(a()-.5)*.64+(e%5==0?1.5:0);s(a()*a5,a()*o5,t,1.32+a()*6.7,.014+.016*a())}let c=new Ct(i,e,t,lt);return c.name=`Asphalt joint sealant`,c.wrapS=c.wrapT=gt,c.magFilter=yt,c.minFilter=_t,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}var c5=`
  uniform sampler2D uSealant;

  float tollOffset(float s){
    return s-(s<18500.?${H.tolls[0]}.:s<37000.?${H.tolls[1]}.:${H.tolls[2]}.);
  }
  float shadeUnderDeck(float s) {
    float cover=0.;
    ${[...H.cutCrossings,[5228,10],[17593,8]].map(([e,t])=>`cover=max(cover,1.-smoothstep(`+(t*.41).toFixed(2)+`,`+(t*.59+2).toFixed(2)+`,abs(s-`+e+`.)));`).join(`
    `)}
    return cover;
  }
  // Tyres bring a thin film of water into the first metres of each tunnel.
  float portalDistance(float s) {
    float t = s;
    float distanceInside = -4096.;
    ${H.tunnels.map(([e,t])=>`distanceInside = max(distanceInside, min(t - ${e}., ${t}. - t));`).join(`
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
    float drop=s<${H.laneDrops[0]}.?${H.laneDrops[0]}.-s:${H.laneDrops[1]}.-s;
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
    vec2 uv = (st+vec2(.186*sin(st.y*.054), .21*st.x))/vec2(${a5}, ${o5});
    return texture2D(uSealant, uv).r*(1.-smoothstep(27., 64., distanceToEye));
  }
`;async function l5(e,t){let[n,r,i]=await Promise.all([`tarmac`,`tarmac-n`,`wear`].map(t=>e.texture(`world/`+t+`.ktx2`))),a={value:NaN},o=new Float32Array(61),s=Array.from({length:61},()=>new D),c=new k({uniforms:{...t.uniforms,uBase:{value:n},uNormal:{value:r},uWear:{value:i},uBasins:{value:e3()},uPavement:{value:null},uPavementEye:{value:new D(0,0,0,0)},uPavementView:{value:new A},uPoles:{value:s},uElevations:{value:o},uFirstPole:a,uSealant:{value:s5()}},vertexShader:`
      attribute vec3 surface;
      varying vec3 vWorld,vRoad;
      void main(){
        vRoad=surface;
        vWorld=position;
        vec4 eye=viewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:n3+c5+i5+yy+wy+`
      uniform vec4 uReceipt;
      uniform float uDuelLine;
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
        float outer=7.5-3.75*(step(${H.laneDrops[0]}.,s)+step(${H.laneDrops[1]}.,s));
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
        float snow=0.;
        if(uSnow>0.){
          // A plough leaves wet wheel paths, displaced slush between lanes
          // and uneven windrows beyond the solid white edge lines.
          float open=(1.-tunnel)*(1.-boothRoof)*(1.-deck);
          float drift=.12*sin(s*.39)+.11*sin(s*.83+x*.72)+.073*grit+.18*wear+.12*(asphalt-.5);
          float bank=smoothstep(-.04,.36,max(-7.75-x,x-right-.08)+drift);
          float ridge=smoothstep(.92,1.92,rut+drift)*(1.-.84*tracks);
          float sift=smoothstep(.025,.69,.22+drift+.27*grit+.18*bumps.y);
          snow=open*max(bank,(.026+.34*ridge+.095*sift)*(1.-.84*tracks)*(1.-.92*trail)*(.62+.52*sift));
          wet*=1.-.89*snow;
          depth*=1.-snow;
        }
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
        // A temporary stripe shares the actual asphalt material so tyres,
        // standing water, headlights, other cars and bends all cover it.
        float finish=s-uDuelLine,finishPaint=0.;
        if(abs(finish)<4.&&x> -7.5&&x<right-.16){
          float side=finish+edgeNoise;
          float squares=mod(floor(1.2*x)+step(0.,side),2.);
          float checks=mix(squares,.5,smoothstep(.25,.96,ay));
          float border=stripe(abs(side)-1.12,.154,ay);
          finishPaint=max(border,checks*stripe(side,.834,ay));
          lines=max(lines,finishPaint);
          reflectors=max(reflectors,border*stripe(mod(x,.833)-.4165,.091,aa));
        }
        float shoulder=step(x,-7.72)+step(right+.12,x);
        // Same 27 + 54n metre expansion joints as the suspension in Road.bump.
        float slotDistance=abs(mod(s,54.)-27.);
        float joint=.28*stripe(slotDistance,.092,ay)+.43*stripe(slotDistance,.032,ay);
        float lip=stripe(abs(slotDistance-.084),.011,ay);
        vec3 bitumen=base*vec3(.646,.708,.786)*(.85+.215*asphalt+.091*wear+.37*grit);
        vec3 diffuse=bitumen*(1.-.213*tracks-.081*channels)*(1.-.47*wet)*(1.-shoulder*.27);
        diffuse*=1.-.33*depth-.33*trail;
        if(snow>0.)diffuse=mix(diffuse,vec3(.54,.638,.74)*(.88+.22*grit+.12*wear),snow);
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
          if(uReceipt.w>0.&&wet>.01&&abs(s-uReceipt.z)<28.){
            // Reflect the two vertical lights about the wet road. The lower
            // end of each lamp appears farther from the eye than its top.
            float reach=uReceipt.z-eyeStation;
            float eyeX=uDriver.y+dot(localEye.xz,vec2(cos(uDriver.z),-sin(uDriver.z)));
            float t=clamp(ds/max(1.,reach),0.,1.);
            vec2 strip=mix(vec2(eyeX),uReceipt.xy,t);
            float from=eye/(eye+${(B.stripY+B.stripHeight/2).toFixed(3)});
            float to=eye/(eye+${(B.stripY-B.stripHeight/2).toFixed(3)});
            float falloff=max(0.,max(from-t,t-to));
            vec2 offset=abs(vec2(x+.15*bumps.x)-strip);
            float lamp=exp(-min(offset.x,offset.y)*6.8-falloff*15.);
            shine+=vec3(.04,2.15,.62)*lamp*uReceipt.w*smoothstep(0.,2.,reach);
          }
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
        rgb+=finishPaint*paint*vec3(.62,.79,.96)*(.52+.83*beam);
        // Alpha is material metadata in the world target, never screen transparency.
        gl_FragColor=vec4(fogged(rgb,range),.055+.42*wet);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});return c.onBeforeRender=()=>{let e=Math.floor(t.uniforms.uDriver.value.x/12)*12-360;if(a.value!==e){a.value=e;for(let t=0;t<s.length;t++){let n=e+t*12,r=!!tr(n),i=V(n,na(n,-1,r)),a=V(n,na(n,1,r));s[t].set(i.x,i.z,a.x,a.z),o[t]=Cr(n,2)?-320:i.y}}},c}var u5=H.segment/3;function d5(){let e=[],t=[],n=[],r=[];function i(i){for(let a=0;a<i.length;a++){let o=e.length/3,[s,c]=i[a],[l,u]=i[Math.max(0,a-1)],[d,f]=i[Math.min(i.length-1,a+1)],p=Math.hypot(f-u,l-d);for(let r of[-3.009,3.009])e.push(s,c,r),t.push((f-u)/p,(l-d)/p,0),n.push(r,c);a&&r.push(o-2,o,o-1,o-1,o,o+1)}}i([[-.005,.418],[.002,.409],[.011,.409],[.036,.423],[.091,.461],[.109,.476],[.114,.484],[.115,.495],[.115,.519],[.111,.531],[.101,.538],[.043,.568],[.033,.576],[.029,.584],[.029,.604],[.033,.614],[.043,.622],[.101,.653],[.111,.661],[.115,.673],[.115,.699],[.112,.711],[.103,.719],[.023,.775],[.011,.781],[.002,.779],[-.005,.769]]),i([[-.064,.913],[-.053,.903],[.062,.903],[.071,.906],[.075,.916],[.075,.983],[.071,.991],[.061,.994],[-.056,.994],[-.066,.991],[-.07,.982],[-.07,.916],[-.064,.913]]);let a=new at;return a.setAttribute(`position`,new E(e,3)),a.setAttribute(`normal`,new E(t,3)),a.setAttribute(`uv`,new E(n,2)),a.setIndex(r),a.computeBoundingBox(),a}var f5=new A,p5=new j,m5=new T(0,1,0),h5=new T,g5=new T,_5=new T,v5=new T,y5=class{mesh;tags=new O(new Float32Array(u5*3),3);stations=new O(new Float32Array(u5*4),4);constructor(e,t){let n=d5();n.setAttribute(`style`,this.tags),n.setAttribute(`interval`,this.stations),this.mesh=new ge(n,t,u5),this.mesh.name=`ЗСД · барьерное ограждение`,this.mesh.count=0,e.add(this.mesh)}add(e,t,n,r){let i=this.mesh.count++;if(i>=u5)throw Error(`Guard rail capacity exceeded near `+r);let a=Math.sign(n);_5.subVectors(t,e).multiplyScalar(a/6),h5.crossVectors(m5,_5).normalize(),g5.crossVectors(_5,h5).normalize(),v5.lerpVectors(e,t,.5),f5.makeBasis(h5,g5,_5).setPosition(v5),this.mesh.setMatrixAt(i,f5),this.mesh.setColorAt(i,p5.setHex(0x9ca5ad)),this.tags.setXYZ(i,Y.Guard,n,0),this.stations.setXYZW(i,r,a,tn(r,1),bn(r,1))}finish(){this.mesh.visible=this.mesh.count>0,this.mesh.visible&&(this.mesh.instanceMatrix.needsUpdate=this.mesh.instanceColor.needsUpdate=!0,this.tags.needsUpdate=this.stations.needsUpdate=!0,this.mesh.computeBoundingSphere())}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.dispose()}},b5=9015705,x5=9672087,S5=3488066,C5=(e,t)=>t===1?ua(e):H.left;function w5(e,t,n,r){let i=C5(t,n),a=C5(t+6,n),o=(r,o,s,c,l,u)=>{e.link([i+n*r,o,t],[a+n*r,o,t+6],s,c,l,u,.024)};if(o(.13,-.31,.86,.75,Y.Barrier,6580849),o(.125,.155,.26,.23,Y.Barrier,x5),r)o(.16,.493,.305,.624,Y.Kerb,0xf1eddf),o(.149,.768,.328,.048,Y.Steel,5593175),o(.174,.813,.361,.042,Y.Barrier,0xa8a5a1),o(.059,.851,.082,.054,Y.Steel,6710627);else{o(.121,.285,.34,.078,Y.Barrier,9673119),e.rail([i+n*.16,0,t],[a+n*.16,0,t+6]);for(let r of[0,3]){let i=C5(t+r,n);e.box([i+n*.234,.615,t+r],.123,.734,.124,Y.Steel,b5),e.box([i+n*.193,.597,t+r],.118,.22,.186,Y.Steel,6318452),e.box([i+n*.221,.359,t+r],.235,.06,.244,Y.Steel,S5)}}if(ei(t,12)===0){let a=r?.715:.682;e.box([i-n*.008,a,t],.054,.126,.173,Y.Steel,S5,0,n*.62),e.box([i-n*.043,a,t-.009],.023,.063,.112,Y.Reflector,n<0?0xff4924:0xd9e4ed,0,n*.62)}}var T5=5.5,E5=24,e7=new wt(new T(0,1.02,0),new T(-.413,6.494,0),new T(.916,8.096,0),new T(T5,9.389,0));function t7(){let e=[],t=[],n=[],r=[];for(let i=0;i<=28;i++){let a=i/28,o=e7.getPoint(a),s=e7.getTangent(a),c=.162-.094*a;for(let l=0;l<8;l++){let u=Math.PI*2*(l+.5)/8,d=Math.cos(u)*s.y,f=-Math.cos(u)*s.x,p=Math.sin(u);if(e.push(o.x+d*c,o.y+f*c,p*c*1.14),t.push(d,f,p/1.14),n.push(l/8,a),i<28){let e=i*8+l,t=i*8+(l+1)%8;r.push(e,e+8,t,t,e+8,t+8)}}}let i=new at;return i.setIndex(r),i.setAttribute(`position`,new E(e,3)),i.setAttribute(`normal`,new E(t,3)),i.setAttribute(`uv`,new E(n,2)),i}var n7=new T,r7=new T,i7=new T(0,1,0),a7=new A,o7=new j,s7=class{mesh;tags=new O(new Float32Array(72),3);stations=new O(new Float32Array(96),4);constructor(e,t){let n=t7();n.setAttribute(`style`,this.tags),n.setAttribute(`interval`,this.stations),this.mesh=new ge(n,t,E5),this.mesh.name=`ЗСД · опоры освещения`,this.mesh.count=0,e.add(this.mesh)}add(e,t,n,r){let i=this.mesh.count++;if(i>=E5)throw Error(`Mast capacity exceeded near `+n[2]);n7.subVectors(t,e).multiplyScalar(1/T5),r7.crossVectors(n7,i7).normalize(),a7.makeBasis(n7,i7,r7).setPosition(e),this.mesh.setMatrixAt(i,a7),this.mesh.setColorAt(i,o7.setHex(r));let[a,o,s]=n;this.tags.setXYZ(i,Y.Steel,a,o),this.stations.setXYZW(i,s,0,tn(s,1),bn(s,1))}finish(){this.mesh.visible=this.mesh.count>0,this.mesh.visible&&(this.mesh.instanceMatrix.needsUpdate=this.mesh.instanceColor.needsUpdate=!0,this.tags.needsUpdate=this.stations.needsUpdate=!0,this.mesh.computeBoundingSphere())}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.dispose()}},c7=new T,l7=new T,u7=new T,d7=new A,f7=new j,p7=new T(0,1,0),m7=new T,h7=new ce,g7=new y,_7=new T,v7=new T;function y7([e,t,n],r=new T){let i=V(n,e);return r.set(i.x,i.y+t,i.z)}var b7=class{masts;guard;boxes;lamps;tags;stations;aura;reach;constructor(e,t,n,r=1100,i=160){this.tags=new O(new Float32Array(r*3),3),this.stations=new O(new Float32Array(r*4),4);let a=new vt;a.setAttribute(`style`,this.tags),a.setAttribute(`interval`,this.stations),this.boxes=new ge(a,t,r),this.boxes.setColorAt(0,new j),this.boxes.name=`Дорога · сооружения`;let o=new ee;this.aura=new O(new Float32Array(i*4),4),o.setAttribute(`lamp`,this.aura),this.reach=new O(new Float32Array(i),1),o.setAttribute(`reach`,this.reach),this.lamps=new ge(o,n,i),this.lamps.name=`Ореолы`,this.lamps.renderOrder=4,e.add(this.boxes,this.lamps),this.clear()}arch(e,t,n){this.masts??=new s7(this.boxes.parent,this.boxes.material),this.masts.add(y7(e,_7),y7(t,v7),e,n)}rail(e,t){this.guard??=new y5(this.boxes.parent,this.boxes.material),this.guard.add(y7(e,_7),y7(t,v7),(e[0]+t[0])*.5,(e[2]+t[2])*.5)}clear(){this.guard&&(this.guard.mesh.count=0),this.boxes.count=this.lamps.count=0,this.masts&&(this.masts.mesh.count=0)}finish(){this.masts?.finish(),this.guard?.finish(),this.boxes.instanceMatrix.needsUpdate=this.boxes.instanceColor.needsUpdate=!0,this.stations.needsUpdate=this.lamps.instanceMatrix.needsUpdate=this.tags.needsUpdate=this.aura.needsUpdate=this.reach.needsUpdate=!0,this.boxes.computeBoundingSphere(),this.boxes.computeBoundingBox(),this.boxes.boundingBox.expandByScalar(16),this.lamps.computeBoundingSphere(),this.boxes.visible=this.boxes.count>0,this.lamps.visible=this.lamps.count>0}put(e,t,n,r,i,a){let o=this.boxes.count++;if(o>=this.tags.count)throw Error(`Segment structure capacity exceeded at `+i);this.boxes.setMatrixAt(o,d7),this.boxes.setColorAt(o,f7.setHex(t)),this.tags.setXYZ(o,e,n,r),this.stations.setXYZW(o,i,a,i?tn(i,1):1,i?bn(i,1):0)}box(e,t,n,r,i,a,o=0,s=0,c=0,l){let[u,d,f]=e,p=V(f,u);h7.setFromEuler(g7.set(o,-p.yaw+s,c,`YXZ`)),d7.compose(c7.set(p.x,p.y+d,p.z),h7,m7.set(t,n,r)),this.put(i,a,l??u,l===void 0?d:n*.155,f,-r*Math.cos(s))}worldBox(e,t,n,r,i,a,o,s,c=0,l=0,u=0,d=0,f=0){h7.setFromEuler(g7.set(c,l,u,`YXZ`)),d7.compose(c7.set(e,t,n),h7,m7.set(r,i,a)),this.put(o,s,d,i*.155,f,0)}link(e,t,n,r,i,a,o=.016){y7(e,_7),y7(t,v7),this.join(n,r,i,a,o,(e[0]+t[0])*.5,(e[1]+t[1])*.5,(e[2]+t[2])*.5,t[2]-e[2])}worldLink(e,t,n,r,i,a,o=.016,s=0){_7.fromArray(e),v7.fromArray(t),this.join(n,r,i,a,o,0,(e[1]+t[1])*.5,s,0)}join(e,t,n,r,i,a,o,s,c){u7.subVectors(v7,_7);let l=u7.length();l<1e-5||(u7.normalize(),Math.abs(u7.y)>.99999?c7.set(1,0,0):c7.crossVectors(p7,u7).normalize(),l7.crossVectors(u7,c7).normalize(),d7.makeBasis(c7,l7,u7).scale(m7.set(e,t,l+i)),d7.setPosition(_7.lerp(v7,.5)),this.put(n,r,a,o,s,c))}flare(e,t,n=8,r=1){this.glow(y7(e,_7),t,n,r)}worldFlare(e,t,n=8,r=1,i=445){this.glow(_7.fromArray(e),t,n,r,i)}glow(e,t,n,r,i=445){let a=this.lamps.count++;if(a>=this.aura.count)throw Error(`Segment light capacity exceeded`);d7.makeTranslation(e),this.lamps.setMatrixAt(a,d7),f7.setHex(t).multiplyScalar(r),this.aura.setXYZW(a,f7.r,f7.g,f7.b,n),this.reach.setX(a,i)}dispose(){this.masts?.dispose(),this.guard?.dispose();for(let e of[this.boxes,this.lamps])e.removeFromParent(),e.geometry.dispose(),e.dispose()}},x7=0xc2c9cf,S7=8359583,C7=3621716,w7=0xe7eef4,T7=0xffdfae,E7=9159935,e9=[-1,1],t9=Math.PI/180,n9=[{centre:12951.7,half:160,side:151,petrovsky:!1},{centre:18435.5,half:120,side:170,petrovsky:!0}];function r9(e){let t=e6(e)*.5,n=V(e,t),r=Math.sin(n.yaw),i=Math.cos(n.yaw);return{s:e,x:t,at:(e,t,a=0)=>[n.x+e*i+a*r,t,n.z+e*r-a*i],spin:-n.yaw,deck:n.y}}function i9(e,t,n,r){e.worldBox(...t,.31,.29,.31,Y.Lamp,0xff2515,0,r.spin,0,r.x,r.s),e.worldFlare(t,0xff2a1b,n,2.32,805)}function a9(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function o9(e,t,n,r,i){let a=1/Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2]),o=(i,a,o,s,c)=>e.worldLink(a9(t,n,i),a9(t,n,a),o,o,s,c,.006,r);o(0,1,2*i,Y.Wire,0xf9fcff),o(0,3.19*a,i*3.5,Y.Steel,9806770),o(2.77*a,2.88*a,i*3.95,Y.Steel,C7),o(3.08*a,3.23*a,i*3.9,Y.Steel,w7),o(1-1.15*a,1,i*4.15,Y.Steel,8490654)}function s9(e,t,n,r,i=0,a=0){let o=r-e.deck;return e.at(n*(22.36-o*Math.tan(t9)+i),r,t*o*Math.tan(12*t9)+a)}function c9(e,t,n){let r=[66.4,79.1,91.8,104.5],i=-n*12*t9,a=Math.atan(Math.tan(t9)*Math.cos(i)),o=1/(Math.cos(i)*Math.cos(a));for(let r of e9){let s=(e,i=0,a=0)=>s9(t,n,r,e,i,a),c=(n,o,s,c,l,u,d=!1)=>e.worldBox(...n,o,s,c,l,u,d?i:0,t.spin,d?r*a:0,t.x,t.s);c(s(-1),12,4.25,16,Y.Concrete,7635341),c(s(.93),10.77,.87,15.18,Y.Concrete,x7);for(let e=0;e<16;++e){let t=.84+e*7.72,n=t+7.72,r=(t+n)*.5,i=3.23+Math.max(0,1-r/60)*2.61,a=4.2+Math.max(0,1-r/112)*3.13,l=(e,i,a,l,u,d)=>c(s(r,e,i),a,(n-t)*o+.09,l,u,d,!0);l(0,0,i,a-.53,Y.Concrete,x7),l(0,0,i-.57,a,Y.Concrete,0xe5e8e8),l(i/2,0,.079,a*.57,Y.Steel,S7),c(s(r,i/2+.03),.085,.087,a*.57,Y.Steel,C7,!0);for(let e of e9)l(0,e*a*.5,i*.26,.12,Y.Steel,S7),r>46&&l(-i*.27,e*(a/2+.05),.31,.094,Y.LightGuide,0xe7d3b1);r>50&&l(-i*.5,0,.062,a*.41,Y.LightGuide,9272934)}for(let t of[65.6,93.3,119.5])c(s(t,-1.78),.64,.18,1.24,Y.Steel,S7),c(s(t+.12,-1.86),.42,.11,.93,Y.Lamp,T7),e.worldFlare(s(t+.23,-1.93),T7,5.2,.8,586);c(s(124.31),3.57,.41,4.35,Y.Steel,S7),c(s(124.59),3.36,.12,4.29,Y.LightGuide,T7);for(let n of e9)i9(e,s(125,1.3,n*1.6),6.2,t),i9(e,s(70.2,1.36,n*2.75),3.4,t)}for(let i=0;i<r.length;++i){let a=r[i],o=s9(t,n,-1,a),s=s9(t,n,1,a),c=(n,r,i,c)=>e.worldLink([o[0],a+n,o[2]],[s[0],a+n,s[2]],i,r,Y.Steel,c,.08,t.s);if(c(0,1.35,1.53,0xa2adb5),c(.7,.15,1.75,w7),c(-.7,.14,1.75,C7),i===0)continue;let l=r[i-1];for(let r of e9){let i=s9(t,n,r,a,-1.53);e.worldLink(s9(t,n,0,l),i,.52,.58,Y.Steel,0x98a0a9,.18,t.s),e.worldLink(s9(t,n,0,l,0,.4),s9(t,n,r,a,-1.53,.4),.13,.52,Y.Steel,S7,.08,t.s)}}}function l9(e,t,n){let{at:r,spin:i,s:a,x:o}=t,s=(t,n,r,s,c,l,u=0)=>e.worldBox(...t,n,r,s,c,l,u,i,0,o,a);s(r(0,-.77),84.4,3.75,12.6,Y.Concrete,6977927),s(r(0,.99),83.3,.71,11.6,Y.Concrete,x7),s(r(0,13),6.09,24.9,6.2,Y.Concrete,x7),s(r(0,13),5.47,24.9,6.72,Y.Concrete,w7),s(r(0,69.5),4,89.2,4.33,Y.Concrete,x7),s(r(0,69.5),3.55,89.2,4.865,Y.Concrete,w7);for(let n of e9){s(r(n*2,69.4),.081,89.1,1.33,Y.Steel,8885671),s(r(0,69.5,n*2.45),.79,89.1,.092,Y.Concrete,0xc7d1db),s(r(0,79,n*2.51),1.24,54,.048,Y.LightGuide,5864610),s(r(0,79,n*2.55),.56,54,.049,Y.LightGuide,7378111),s(r(0,109.9,n*2.49),.66,8.19,.053,Y.LightGuide,9483479);for(let i of e9)s(r(n*2,71.2,i*1.76),.067,84.9,.1,Y.LightGuide,7775961),s(r(n*1.53,70.7,i*2.44),.24,86.4,.12,Y.LightGuide,8431570),i9(e,r(n*1.88,65.12,i*2.39),3.6,t);for(let e=55;e<=109;e+=3)s(r(n*2.04,e,.03),.12,.48,.44,Y.Steel,5070453);s(r(n*2.13,30.4),.51,.22,2.24,Y.Lamp,E7),e.worldFlare(r(n*2.21,30.6),E7,4.8,.83),s(r(n*38.6,3.27),5.44,5.52,8.53,Y.Concrete,x7),s(r(n*38.6,6.11),4.22,.58,7.56,Y.Steel,S7);for(let t=-1;t<=1;++t)o9(e,r(n*38.6,6.32,t*2.23),r(n*1.95,81.7,t*1.31),a,.135)}for(let e=0;e<12;++e){let t=n*(e+.5)*.117;s(r(0,114.38+e*.855,-t),3.89,.904,4.83-Math.abs(t)*2,Y.Concrete,w7)}s(r(0,118.75,n*1.1),.88,9.83,.14,Y.Steel,5464952,n*.268),s(r(0,118.75,n*1.18),.48,9.33,.084,Y.LightGuide,7447004,n*.268),s(r(0,118.75,-n*2.44),.74,9.26,.084,Y.LightGuide,9159935),e.worldFlare(r(0,114,-n*2.55),E7,6.14,.52,630),s(r(0,124.46,-n*1.39),4.21,.22,2.39,Y.Steel,S7),s(r(0,124.66,-n*1.39),4.13,.13,2.25,Y.LightGuide,E7);for(let i of e9)i9(e,r(i*1.82,125,-n*1.39),6.3,t)}function u9(e,t,n,r,i,a){if(o9(e,function(e,t,n){let r=V(e,t);return[r.x,r.y+n,r.z]}(t,n,1.15),r,t,i===0?.114:.127),e.box([n,.38,t],1.08,1.39,1.65,Y.Concrete,x7),e.box([n,1.03,t],1.16,.21,1.74,Y.Steel,S7),i===0)return;let o=[n-i*.36,1.21,t+.56];e.box(o,.32,.139,.24,Y.Lamp,a),e.flare(o,a,2.66,.64)}function d9(e,t,n,r,i,a){let o=e=>e>=i&&e<a;o(t.s)&&(r.petrovsky?l9(e,t,n):c9(e,t,n));for(let i of e9)if(r.petrovsky)for(let r=0;r<9;++r){let a=12+r*(n===i?12:11.5),s=t.s+i*a;if(o(s)){u9(e,s,t.x,t.at(0,54+3.14*r,i*2.46),0,E7);for(let n of e9){let a=t.at(n*1.74,100.5-r*2.62,i*2.18);u9(e,s,t.x+n*23.82,a,n,E7)}}}else{let r=n===i?9:8;for(let a=0;a<r;++a){let s=t.s+i*((n===i?9:17)+18*a);if(o(s))for(let o of e9){let c=s9(t,n,o,64.15+51.26*a/(r-1),0,i*2.06);u9(e,s,t.x+o*20.86,c,o,T7)}}}}function f9(e,t,n,r){let i=-vn(t)-2;e.box([n,-3.49,t],2*r+1.52,1.94,4.12,Y.Concrete,x7);for(let a of e9){let o=n+a*r*.57;e.box([o,-2.35,t],3.73,.62,2.84,Y.Steel,C7),e.link([o,-3.9,t],[o,i,t],3.82,4.16,Y.Concrete,x7);for(let n of e9)e.link([o,-10.65,t],[o+n*4.3,-4.15,t],3.53,2.44,Y.Concrete,0xa2adb9);e.box([o,.25-vn(t),t],9.84,1.26,8.53,Y.Concrete,7700367)}}function p9(e,t,n,r){let i=e6(t)*.5,a=r.petrovsky?25:21.49,o=r.petrovsky?20.29:19,s=r.petrovsky?4820202:0xb5b0a7,c=(r,a,o,s,c,l)=>e.link([i+r,a,t],[i+r,a,n],o,s,c,l,.079);c(0,-.67,a*2,1.18,Y.Concrete,8885667),c(0,-.042,r.petrovsky?5.34:2.49,.24,Y.Steel,C7);for(let r of e9){c(r*(a-.24),-.13,.52,.69,Y.Steel,S7),c(r*(a+.02),-.21,.08,.159,Y.LightGuide,s),c(r*(a-3.4),-1.65,1.93,1.34,Y.Steel,6649484),c(r*5.53,-1.65,1.38,1.26,Y.Steel,C7),c(r*o,1.23,.102,.076,Y.Steel,S7),c(r*(o-.053),1.208,.047,.057,Y.LightGuide,s);for(let a=t;a<n-.1;a+=4)e.box([i+r*o,.58,a],.084,1.29,.094,Y.Steel,S7)}e.box([i,-1.48,t],a*2-1.4,.74,.33,Y.Steel,S7)}function m9(e,t,n,r){let i=t.centre-t.half,a=t.centre+t.half,o=i-t.side,s=a+t.side;if(!(r<=o||n>=s)){for(let o of e9){let s=o===1?i:a;d9(e,r9(s),o,t,n,r);let c=s-t.side*o;if(c>=n&&c<r&&f9(e,c,e6(c)/2,18.4),t.petrovsky){let t=s-110*o;t>=n&&t<r&&f9(e,t,e6(t)/2,19.9)}}for(let i=o;i<s;i+=12)i>=n&&i<r&&p9(e,i,Math.min(s,i+12),t)}}var h9=[144,120,156,168,144,144,144],g9=9962.5,_9=g9+h9.reduce((e,t)=>e+t),v9=7872,y9=11196;function b9(e,t){let n=e6(t),r=E3(t),i=-vn(t);e.box([n,r-3.13,t],23.62,2.44,5.12,Y.Concrete,x7);for(let a of e9){let o=n+a*5.43;e.box([n+a*10.2,r-1.77,t],2.68,.68,3.53,Y.Steel,C7),e.link([o,r-4.23,t],[o,i-1.6,t],3.62,4.33,Y.Concrete,x7),e.link([o,r-9.28,t],[n+a*9.19,r-3.76,t],3.65,2.32,Y.Concrete,0x9ea9b7),t>g9&&t<_9&&(e.box([o,r-8.6,t],4.37,.33,5.1,Y.Steel,S7),e.box([o,i,t],10.42,2.23,11.84,Y.Concrete,7635341))}}function x9(e,t,n,r){let i=t>=g9&&t<_9,a=i?9215144:8227736,o=-.94,s=-11.18;for(let c of e9){let l=c*10.2,u=(r,i,a,o,s)=>e.link([l,r,t],[l,r,n],i,a,o,s,.062);for(let e of[o,s])u(e,.82,1.17,Y.Steel,a),u(e+.585,1.06,.117,Y.Steel,S7),u(e-.585,1.06,.117,Y.Steel,C7);let d=(r,i,o)=>{e.link([l+c*o,r,t],[l+c*o,i,n],.36,.55,Y.Steel,a),e.link([l+c*(o+.19),r,t],[l+c*(o+.19),i,n],.053,.31,Y.Steel,S7)};d(o,s,-.19),d(s,o,.19),e.box([l,o,t],1.01,1.55,1.42,Y.Steel,8819619),e.box([l,s,t],1.04,1.47,1.55,Y.Steel,8557475),r&&e.box([l,-6.06,t],.84,10.24,.85,Y.Steel,S7),i&&(c<0||Math.max(ua(t),ua(n))<9.55)&&(u(-.28,.53,.12,Y.LightGuide,6128813),e.box([l,.31,t],.14,1.15,.12,Y.Steel,S7),u(.84,.114,.087,Y.Steel,S7))}e.box([0,o,t],20.25,1.16,.55,Y.Steel,S7),e.box([0,s,t],20.25,1.11,.52,Y.Steel,C7)}function S9(e,t,n,r,i){if(t>=i||n<=r)return;t>=r&&b9(e,t);let a=Math.round((n-t)/12);for(let o=0;o<a;++o){let s=t+(n-t)*o/a;s>=r&&s<i&&x9(e,s,t+(n-t)*(o+1)/a,o%2==0)}}function C9(e,t,n){if(n<=7800||t>=11600)return;for(let r=Math.max(7800,Math.ceil(t/6)*6);r<Math.min(11600,n);r+=6){let t=Math.min(11600,r+6),n=ua(r),i=ua(t);if(e.link([(n-9.8)*.5,-.43,r],[(i-9.8)*.5,-.43,t],10.59+(n+i)*.5,.76,Y.Concrete,9674663,.54),r>=v9&&r<y9)continue;for(let n of[-5.5,5.5])e.link([n,-1.32,r],[n,-1.32,t],2.07,1.39,Y.Steel,S7,.17);if(r%72!=0)continue;b9(e,r);let a=Math.max(5.68,e6(r)+10.77);e.box([1.37,-2.61,r],22.54,1.32,3.04,Y.Concrete,x7),e.link([a,-3,r],[a,-vn(r)-2,r],3.03,3.14,Y.Concrete,x7),e.link([a,-4.13,r],[-3.61,-2.71,r],2.51,1.36,Y.Concrete,0xa2adb9)}let r=(r,i,a)=>{for(let o=0;o<a;++o)S9(e,r+(i-r)*o/a,r+(i-r)*(o+1)/a,t,n)};r(v9,g9,18);let i=g9;for(let r of h9)S9(e,i,i+r,t,n),i+=r;r(_9,y9,2),y9>=t&&y9<n&&b9(e,y9)}function w9(e,t,n){for(let r of n9)m9(e,r,t,n);C9(e,t,n)}var T9=512,E9=typeof Image<`u`?new Image:void 0;E9&&(E9.src=new URL(new URL(`trees-D3I6pIL1.webp`,import.meta.url).href,``+import.meta.url).href);function eS(e,t,n){let r=e=>Math.floor(n()*e),i=(e,t=0,n=0)=>`rgb(`+e+`,`+t+`,`+n+`)`,a=(t,n,r,a,o,s=0,c=0)=>{e.fillStyle=i(o,s,c),e.fillRect(t,n,r,a)};function o(e,t,n,r,i){a(e+1,t+2,n,r,34),a(e,t,n,r,i),a(e,t,n,1,218),a(e+n-2,t,2,r,55),a(e,t+r-2,n,2,47)}function s(o,s,c,l,u,d=!1){e.save(),e.beginPath(),e.rect(o,s,c,l),e.clip();let f=t===2||d,p=144+r(93),m=e.createLinearGradient(0,s,0,s+l);m.addColorStop(0,i(1,p*.51,190)),m.addColorStop(.26,i(4,p,232)),m.addColorStop(1,i(5,p*.47,135)),e.fillStyle=m,e.fillRect(o,s,c,l);let h=r(3);if(f){for(let e=0;e<3;e++)a(o+r(12),s+9+4*e,c*.35+r(18),1.6,4,236+r(19),165);if(a(o+c*(.15+.6*n()),s+9,4+r(7),l-9,3,44,198),d)for(let e=0;e<8;e++)a(o+r(c),s+l-26-r(12),2+r(5),25,2,r(152),176)}else{let e=h===1?r(l*.56):0;if(e>3){a(o,s,c,e,9,65,161);for(let t=0;t<e;t+=3)a(o,s+t,c,1,6,97,181)}else{let e=r(c*.4);for(let t of[o,o+c-e]){a(t,s,e,l,11,67+r(37),182);for(let n=1;n<e;n+=4)a(t+n,s,1.8,l,10,42,157)}}}let g=3+r(4);for(let e=0;e<g;e++){let e=o+r(c),t=4+r(l*.31);a(e,s+l-t,4+r(c*.25),t,3,r(93),154),n()>.74&&a(e+1,s+l-t-5,6,4,2,92,236)}f||a(o,s+l*.28,c,2,68);for(let e=1;e<u;e++)a(o+e*c/u-1.6,s,3.2,l,f?28:106);e.restore()}for(let i=0;i<4;i++)for(let c=0;c<4;c++){if(e.save(),e.translate(c*128,i*128),a(0,0,128,128,145+r(26)),t===0){for(let e=0;e<128;e+=4)for(let t=-(e%8);t<128;t+=10)a(t,e,9.3,3.5,102+r(62));for(let e=0;e<20;e++)a(19+r(90),98,1+r(5),5+r(22),88+r(44));if(o(21,19,86,82,66),o(27,22,75,77,153),s(31,25,67,70,n()>.52?2:3),o(19,15,91,6,157),o(18,96,92,7,179),n()>.68){o(78,106,28,17,180);for(let e=0;e<4;e++)a(81,108+e*3,21,1.5,58)}}else if(t===1){a(2,1,125,124,91),o(3,3,122,116,124),s(8,7,112,85,4),a(5,7,117,6,11,12,17);let e=82+r(10);if(n()>.39)for(let t=0;t<4;t++)o(5+29.5*t,e,28.5,117-e,122+r(41));else{s(6,e,115,117-e,6);for(let t=1;t<11;t++)a(4+t*10,e,1.7,117-e,36)}o(0,e-2,128,5,148),o(0,117,128,11,155)}else if(t===2||t===5){let e=t===5;a(0,0,128,128,48),s(3,3,122,125,2,e);let n=e?10:17+r(4);a(1,0,126,n,14,4,97),a(0,n,128,3,41),a(0,n,128,1,100),a(1,0,1.7,128,82),e&&o(0,115,128,13,72)}else if(t===3){for(let e=0;e<128;e+=16)a(0,e,128,2,101),a(0,e+2,128,1,211),a(e%32?13:93,e,1,16,104);o(25,17,78,91,159),o(29,20,70,83,194),o(32,23,64,78,72),s(36,26,56,71,2),o(20,14,88,7,173),o(26,10,76,5,220),o(56,9,16,14,174),o(18,101,92,7,220),o(26,108,11,10,162),o(91,108,11,10,162),o(0,119,128,9,187),c%2==0&&(a(0,0,8,119,181),a(6,0,2,119,53),o(0,0,11,11,189))}else if(t===4){for(let e=0;e<16;e++)a(e*8,0,3,128,67),a(e*8+3,0,1.5,128,154);o(2,17,124,56,82),s(6,19,116,51,5),a(6,42,116,3,44);for(let e=0;e<6;e++)a(3+r(113),76,1+r(3),13+r(35),79);a(0,123,128,5,48)}else if(t===6){a(0,0,128,128,78),o(3,2,122,120,115);for(let e=0;e<16;e++)o(9,8+e*7,110,6,74+r(30));a(61,2,6,119,140)}else{for(let e=0;e<4;e++)a(e*32,0,32,128,119+r(46)),a(e*32,0,3,128,46),a(e*32+3,0,1,128,198);a(0,125,128,3,88)}e.restore()}}var tS=Array.from({length:256},(e,t)=>`rgb(`+Math.round(t*.72)+`,`+t+`,`+Math.round(t*.49)+`)`);function nS(e,t,n){let r=t>=6,i=[.81,.78,.85,.67,.91,.79,.78,.88][t],a=[];e.lineCap=`round`;function o(t,r,s,c,l,u){let d=Math.sin(c)*s*i,f=-Math.cos(c)*s,p=(n()-.5)*s*.19,m=t+d,h=r+f;if(e.strokeStyle=l>2?`#694b36`:`#564736`,e.lineWidth=u,e.beginPath(),e.moveTo(t,r),e.quadraticCurveTo(t+d*.5+p,r+f*.5,m,h),e.stroke(),l>0){let e=l<2?3:2;for(let t=0;t<e;t++){let r=c*.62+(t-.5*(e-1))*(.52+n()*.71)+n()*.36-.18;o(m,h,s*(.55+n()*.27),r,l-1,u*.64)}}else a.push([m,h,21+n()*24,57+n()*58])}if(r){e.fillStyle=`#755542`,e.fillRect(251,45,10,467);for(let e=0;e<62;e++){let t=49+e*5.8,r=256+Math.sin(t*.045)*5,i=(e%2?-1:1)*(.39*t+9)*(.69+n()*.63);for(let e=0;e<5;e++)a.push([r+e*i*.24,t+Math.abs(i)*e*.08,11+n()*18,38+n()*41])}}else{e.fillStyle=`#6b513c`,e.fillRect(247,383,18,129);for(let e=0;e<4;e++)o(256,439-n()*46,86+n()*21,(e-1.5)*.51+n()*.2,5,10)}for(let[t,r,i,o]of a)e.fillStyle=`rgb(`+o*.52+`,`+o*.74+`,`+o*.49+`)`,e.beginPath(),e.ellipse(t,r,i*.67,i*.53,n()*2,0,Math.PI*2),e.fill();for(let[t,r,i,o]of a)for(let a=0;a<28;a++){let a=n()*6.283,s=(.26+n()*.91)*i,c=Math.sin(a)*s,l=Math.cos(a)*s*.82,u=o*(.67+n()*.78-l*.009);e.fillStyle=tS[Math.min(255,Math.round(u))];let d=t+c,f=r+l;e.fillRect(d,f,3+6*n(),2+5*n()),e.fillRect(d+3,f-2,3+4*n(),1+5*n()),e.fillRect(d-4,f+5,4,3)}}function rS(){let e=document.createElement(`canvas`);e.width=e.height=4*T9*Co;let t=e.getContext(`2d`);t.scale(Co,Co);let n=ea(0xd0c7ca);for(let e=0;e<16;e++)t.save(),t.translate(e%4*T9,Math.floor(e/4)*T9),t.beginPath(),t.rect(0,0,T9,T9),t.clip(),e<8?eS(t,e,n):E9?.naturalWidth||(t.translate(T9*.032,T9*.042),t.scale(.936,.958),nS(t,e-8,n)),t.restore();let r=new bt(e);if(r.name=`Набережная · рельеф, остекление и кроны`,r.anisotropy=2,E9){let e=()=>{t.clearRect(0,2*T9,4*T9,2*T9),t.drawImage(E9,0,2*T9,4*T9,2*T9),r.needsUpdate=!0,To(r)};E9.naturalWidth?e():E9.complete||(E9.addEventListener(`load`,e,{once:!0}),r.addEventListener(`dispose`,()=>E9.removeEventListener(`load`,e)))}return r}function iS(e){if(typeof document>`u`)return;let t=e.boxes.material;t.uniforms.uCity||(t.uniforms.uCity={value:rS()},t.uniforms.uStreet={value:b4()})}var aS=6648442,oS=4213844,sS=[7622980,8413272,4086625,5595207,7176057,0x9a6f4a];function cS(e){let[t,n,r]=e;return t<5200&&_s.tanks.some(([e,t])=>Math.abs(e-n)<1.8&&Math.abs(t-r)<1.8)}function lS(e){for(let[t,n,r]of _s.tanks){let i=new X(e,t,n),a=r>20?17.2:13.6,o=2*r*Math.tan(Math.PI/20)+.042;for(let i=0;i<20;i++){let s=2*Math.PI*i/20,c=Math.cos(s),l=Math.sin(s);e.worldBox(t+c*r*.5,ux+a*.5,n+l*r*.5,o,a,r+.02,Y.Stadium,0xabadab,0,Math.PI*.5-s,0,900999+i*1e3),e.worldBox(t+c*r,ux+a+.18,n+l*r,o,.53,.44,Y.Window,6648444,0,Math.PI*.5-s,0,J.Trim)}i.box(0,a+.5,0,2.1,1.3,1.84,5727346),i.box(r+.3,a*.5,0,.78,a,1.36,6781065,J.Louvre),i.box(r,a+.35,0,3.8,.29,2.9,4543326),i.light(r,a+1.5,0,lx,5.1,1700,.7,.54)}}function uS(e,t){let[n,r,i,a]=t;return new X(e,r,i,a,0,ux,n)}function dS(e,t){let n=uS(e,t),r=t[4],i=r*.092,a=(e,t)=>{let a=2*Math.PI*e/4+Math.PI*.25,o=i*(1-.727*t/4);return n.at(Math.cos(a)*o,t*.219*r,Math.sin(a)*o)};for(let t=0;t<4;t++){e.worldLink(a(t,0),a(t,4),.27,.26,Y.Port,aS);for(let n=0;n<4;n++){let r=(t+n)%2;e.worldLink(a(t,n+r),a(t+1,n+1-r),.18,.16,Y.Port,aS)}}for(let t=0;t<3;t++){let i=r*(.68+.107*t),a=r*(.158-t*.022);n.box(0,i,0,a*2,.46,.54,aS);for(let t of[-1,1])e.worldLink(n.at(0,i+2.17),n.at(a*t,i),.16,.19,Y.Port,aS),n.box(a*t,i-.73,0,.26,1.51,.26,oS)}n.box(0,r*.912,0,.62,r*.176,.62,aS)}function fS(e,t,n){let r=uS(e,t),i=uS(e,n),a=Math.min(9.2,Math.hypot(r.x-i.x,r.z-i.z)*.028);for(let o=0;o<3;o++){let s=(o%2==0?1:-1)*(.158-o*.022),c=.68+.107*o,l=r.at(s*t[4],c*t[4]-1.51),u=i.at(s*n[4],c*n[4]-1.51),d=l;for(let t=1;t<=6;t++){let n=t/6,r=[l[0]+n*(u[0]-l[0]),l[1]+n*(u[1]-l[1])-4*a*n*(1-n),l[2]+n*(u[2]-l[2])];e.worldLink(d,r,.094,.094,Y.Port,oS),d=r}}}function pS(e,t){let n=uS(e,t),r=t[4],i=14.6*r;n.box(0,.15,0,i+6,.31,3.54,6118229);for(let e of[-1,1])n.box(0,.31,e*.76,i+6,.24,.14,aS);for(let e=0;e<r;e++){let r=(e+.5)*14.6-i*.5,a=sS[(e+t[0])%sS.length];if(n.box(r,.97,0,13.89,1.31,2.52,2238770),n.box(r,2.78,0,13.08,2.61,2.91,a,J.Seam,e),n.box(r,4.14,0,13.28,.19,3.13,aS),e%4==0){let t=e%8==0;n.box(r,5.25,4.21,.23,10.5,.23,oS),n.box(r,10.47,4.21,.82,.59,.79,t?cx:lx,J.Light)}}}function mS(e,t,n,r){for(let r of _s.pylons)r[0]>=t&&r[0]<n&&dS(e,r);for(let[r,i,a]of _s.spans)r>=t&&r<n&&fS(e,_s.pylons[i],_s.pylons[a]);for(let r of _s.freight)r[0]>=t&&r[0]<n&&pS(e,r);let i=0,a=p4.length;for(;i<a;){let e=i+a>>1;p4[e].s<t?i=e+1:a=e}for(let t=i;t<p4.length&&p4[t].s<n;t++){let{s:n,x:i,z:a,arm:o,height:s,angle:c,tint:l,east:u,south:d,glare:f}=p4[t],p=new X(e,i,a,c,0,ux,n);p.box(0,s*.5,0,.18,s,.18,aS),o&&p.box(o*.5,s-.05,0,o,.16,.17,aS),e.worldBox(u,ux+s,d,1.08,.46,.61,Y.Window,l,0,c,0,J.Light+102400,n),r>0&&f&&(e.worldFlare([u,ux+s,d],l,4.18,.72,387),r--)}}var hS=0xc4c9d0,gS=3165287,_S=5929106,vS=6714240,yS=9014933,bS=4412265,xS=0x9ca5af;function SS(e,t,n){let r=n-4,i=4+r*.5;for(let[a,[o,s,c,l]]of t.entries()){let t=c/5,u=new X(e,o,s,l,8e3+a*100);u.box(0,1.66,-.48,c,3.32,1.1,bS,J.Shop),u.box(0,3.68,-.58,c,.73,1.34,gS),u.box(0,.27,-.54,c,.54,1.12,vS),u.box(0,n+.28,2.1,c,.67,5.75,vS);for(let o=0;o<5;o++){let s=o+a*5,l=(o+.5)*t-c*.5,d=o*16,f=s%3==0?0xafc5d5:0xf0ca94,p=s<2||s>7,m=p?gS:_S,h=s===2||s===7?_S:hS;u.box(l,i,-.49,t-.05,r,1.21,h,J.Panel,d+1),u.box(l,i,-1.28,5.68,r,1.03,m,J.Seam,d+2),u.box(l,i,-1.83,3.66,r,.28,bS,J.Office,d+3),u.box(l,i,-2,.17,r,.23,xS),u.box(l,n+.51,-.84,5.91,1.06,2.87,vS),u.box(l,n+1.55,3.86,7,3.12,6.45,yS,J.Louvre,d+4),u.box(l,n+3.16,3.86,7.36,.27,6.71,vS),u.box(l,1.81,-1.17,5.4,3.62,.76,bS,J.Shop,d+5),u.box(l,3.42,-1.85,6.77,.52,3.8,vS),u.box(l,3.12,-3.39,4.87,.11,.31,f,J.Light),e.worldFlare(u.at(l,3.12,-3.39),f,3.4,.51,635),p||u.box(l+7.61,n+.78,4.25,2.41,1.53,3.41,bS,J.Louvre,d+6);let g=p?hS:m;for(let e of[-1,1]){let a=l+e*9.39,o=e===1?8:9,c=p?5.39:6.16,f=s===1||s===5||s===8?1.5:0;u.box(a,i-f,-1.66,c,r-2*f,1.94,bS,J.Loggia,d+o),u.box(a,n-2*f+.14,-1.72,c+.56,.34,2.33,vS);for(let e of[-1,1])u.box(a+e*c*.5,i-f,-1.83,.24,r-2*f,2.03,g);for(let e of p?[5,9,13]:[3,8,15])u.box(a,4+3*e,-1.94,c+.42,.36,1.87,g);u.box(l+e*(t*.5-.3),i,-1.16,.54,r,1.12,g),u.box(l+e*2.52,1.65,-3.2,.27,3.31,.31,vS),u.box(l+e*2.69,i,-1.89,.32,r,.53,hS)}}}}var CS=new Set(_s.garages),wS=ps,TS=[9661266,0xa7aeb3,8735028,0xbca889,0xa1795a,0xb6b9b9,7502979],ES=[5727609,4085616,6714761,4473690],eC=[0xd4b689,0xac9285,0xe2cdaa,0xbaa99b,8698292,0xdfa98e,0xd4b279],tC=[4610404,4745062,6441793,6975096],nC=0x9ca5b0,rC=3753296;function iC(e,t){return t[Math.floor(e()*t.length)]}var aC=class extends X{edge;front;rng;h;w;d;skin;tint;distance;spin;plan;garage;magellan;constructor(e,t,n=!1){let[r,i,a,o,s,c,l,u]=t,d=ea(Math.round(611*i+727*a)),f=V(r),p=f.x-i,m=f.z-a,h=c+(p*Math.sin(c)+m*Math.cos(c)<0?Math.PI:0);super(e,i,a,h,Math.floor(d()*5716),ux,n?Math.max(.01,r):0),this.spin=c;let g=Math.round(10*i)+`,`+Math.round(10*a);this.plan=wS[g],this.garage=CS.has(g),this.magellan=g===hn,this.w=o,this.d=s,this.rng=d,this.distance=Math.hypot(p,m)-.5*Math.hypot(o,s),this.edge=(p*Math.cos(h)-m*Math.sin(h)>0?1:-1)*o*.5,this.front=-s*.5;let _=u===3||u===0&&r>3780&&r<13500,v=r>3e4||o*s<227;this.h=l>0?l:this.garage?3.12+d()*.83:v?4+3*d():_?6+7.5*d():u===1?10+10*d():6+5*d();let y=r>5100&&r<8200&&this.h>=11&&this.h<22&&u!==3&&d()>.57;this.skin=y?J.Stone:_?J.Warehouse:u===2?J.Office:u===1&&l>20&&d()>.54?J.Panel:J.Brick,this.tint=iC(d,y?eC:_?[8747625,0xb6b8bf,9856326,0x9ea0aa]:u===2?ES:TS)}building(){if(!this.plan)this.garage?this.box(0,this.h*.5,0,this.w,this.h,this.d,this.tint,J.Seam,1e4):this.box(0,this.h*.5,0,this.w,this.h,this.d,this.tint,this.skin);else{this.magellan&&SS(this.g,this.plan[1],this.h);for(let[e,t,n,r,i]of this.plan[0])this.g.worldBox(e,ux+this.h*.5,t,n,this.h,r,Y.Window,this.tint,0,this.spin,0,16*this.id+this.skin,-i)}}};function oC(e){let{h:t,w:n,d:r,rng:i}=e,a=(i()-.5)*n*.41,o=(i()-.5)*r*.36,s=t+1.6+i()*2.9;e.box(a,(s+t)*.5,o,n*.45,s-t,r*.38,0x9a9ca0,J.Louvre),e.box(a,s+.12,o,n*.45+.37,.24,r*.38+.37,rC);let c=1+Math.floor(i()*3);for(let a=0;a<c;a++){let o=1.1+i()*1.7;e.box(n*(a*.15-.18),t+o*.5,r*.34,1.58,o,1.61,nC,J.Seam,a)}if(t>40&&i()>.28){let t=2.7+6.6*i();e.box(a,s+t*.5,o,.19,t,.19,nC),e.box(a,s+t*.64,o,1.72,.13,.14,nC),e.light(a,s+t,o,0xff351f,5.25)}}function sC(e){let{w:t,h:n,d:r,rng:i,edge:a,front:o}=e,s=e.tint,c=iC(i,tC);e.box(0,n+1.42,0,t+.3,3.54,r+.3,c,J.Mansard),e.box(0,n-.23,0,t+.76,.48,r+.76,0xb4a999),e.box(0,n-1,0,t+.36,.24,r+.36,0xe4c49b),e.box(0,n*.37,0,t+.32,.37,r+.32,s);let l=Math.sign(a),u=a+l*.52;if(e.box(u,n*.52,0,2.1,n*.95,r*.29,0xcbb293,J.Stone,19),e.box(u,n+1.28,0,2.45,3.22,r*.31,c,J.Mansard),e.id%3==0){e.box(0,n-.58,0,t+.57,.17,r+.56,0xefbc70,J.Light),e.box(u+l*1.04,n*.37,0,.79,.53,r*.33,0xe8c8a9);for(let t=0;t<4;t++){let i=(t-1.5)*r*.086;e.box(u+l*1.08,n*.64,i,.46,n*.54,.64,0xdabd97),e.box(u+l*1.08,n*.9,i,.61,.41,.83,0xceb79e)}}for(let r=0;r<4;r++){let i=(r-1.5)*t*.202;e.box(i,n+1.08,o+1.13,1.64,1.92,1.74,0xa8a3a0,J.Brick,r),e.box(i,n+2.32,o+1.13,1.89,.86,1.86,c,J.Mansard)}for(let i of[-.32*r,.32*r])e.box(t*.228,n+3.16,i,.85,3.31,1.39,9527892,J.Seam),e.light(a+l*.18,n*.51,i,lx,3.34);i()>.55&&(e.box(a*.68,n+1.5,o*.81,4.7,5.8,4.7,s,J.Stone,37),e.box(a*.68,n+6.07,o*.81,5.07,4.06,5.07,c,J.Turret),e.box(a*.68,n+8.8,o*.81,.093,2.08,.093,0xd3a157))}function cC(e,t,n,r){let i=Math.max(1,Math.min(10,Math.round(t/18))),a=t/i,o=e.id%4==0,s=iC(r,[9733751,6912392,5333876,8420729,0xc0ad96]);e.box(0,n-.32,-.17,t,.76,.62,rC),n>31&&r()>.72&&e.box(0,n-1.42,-.31,t,.16,.49,o?7638687:0xab8b77,J.Light);for(let r=0;r<i;r++){let i=(r+.5)*a-t*.5,o=(e.id+r)%5,c=o===3,l=n-(o===2?3.16:0),u=c?3.16:Math.min(6.38,a*.36),d=c?5465465:s,f=o%2?.17:-.17;if(e.box(i+a*f,l*.5,-.51,u,l,1.72,d,c?J.Office:J.Loggia,11+r),e.box(i+a*f,l+.24,-.54,u+.47,.56,1.88,rC),r>0&&e.box(i-a*.5,l*.47,-.28,1.26,l*.94,.95,6911875,J.Seam,r),n>=24&&r%3==0){let t=i-a*f;e.box(t,n+1.49,4.7,Math.min(7.5,a*.67),3.12,6.4,rC,J.Louvre),e.box(t,n+3.1,4.7,Math.min(7.91,a*.68),.31,6.82,nC)}}n>=18&&e.id%3==1&&(e.box(0,2.4,-1.49,t,4.8,2.11,rC,J.Shop,137),e.box(0,4.95,-1.58,t+.17,.52,3.01,6647418))}function lC(e,t){let{w:n,h:r,d:i,rng:a,edge:o,front:s}=e;if(n>54){let[t,,c]=e.at(0,0,s);cC(new X(e.g,t,c,e.angle,e.id,ux,e.station),n,r,a),e.box(o,r*.5,0,2.72,r,Math.min(6.58,i*.42),7175569,J.Loggia,49);return}let c=t?5137274:9015706,l=t?.715:1;e.box(0,r,0,n+.53,.59,i+.51,rC);for(let a of[-1,1]){let u=a*i*.279;e.box(o,r*l*.5,u,3.12,r*l,i*.212,c,J.Balcony,a+9),e.box(o,r*l,u,3.45,.42,i*.23,nC),t&&(e.box(a*n*.29,r*.505,s,3.87,r*.97,2.61,c,J.Balcony,a+14),e.box(a*n*.29,r,s,4.11,.45,2.88,rC))}if(e.box(0,r*.52,s,3.67,r*1.04,1.39,0xa09a93,J.Brick,23),r>36&&a()>.35&&e.box(0,r-1.51,0,n+.34,.23,i+.36,a()>.5?0xaca288:7702167,J.Light),e.id%3==0){let t=Math.sign(o);e.box(o,4.76,0,5.31,9.52,i*.87,4410719,J.Shop,12),e.box(o,9.67,0,6.12,.47,i*.91,rC),e.box(o+t*3.01,9.46,0,.19,.28,i*.91,0xf5c383,J.Light)}oC(e)}function uC(e){let{w:t,h:n,d:r,rng:i,edge:a,front:o}=e,s=iC(i,[cx,0xffe6c6,0xc9d3e2,8628416]),c=n*(.25+.34*i());if(e.box(0,c*.5,0,t+.54,c,r+.53,3491928,J.Office,1),e.box(0,n-.84,0,t+.44,1.76,r+.47,6649483,J.Louvre),e.box(0,c+.14,0,t+.27,.5,r+.27,rC),e.box(0,c-.18,0,t+.66,.19,r+.63,s,J.Light),e.distance<160){let i=Math.min(11.6,t*.6);e.box(0,1.8,o-.91,i,3.55,1.86,4809594,J.Shop,47),e.box(0,3.69,o-1.11,i+.56,.35,3.16,rC),e.box(0,3.52,o-2.67,i+.18,.13,.21,s,J.Light);for(let t of[-1,1])e.box(i*.452*t,1.83,o-2.34,.29,3.69,.29,nC),e.box(a*.95*t,n*.49,o-.19,.43,n*.98,.62,nC),e.box(a,n*.513,r*.413*t,.97,n*1.03,.47,nC)}i()>.47&&e.box(0,n+.1,0,t+.76,.28,r+.79,s,J.Light);let l=a;for(let t of[-1,0,1])e.box(l,n*.49,r*t*.29,.61,n,.45,8622497);let u=o;e.box(l,n*.5,u,1.4,n,1.4,rC),e.box(l,n*.5,u-.69,.58,n,.16,8230061,J.Light),e.box(l+.71*Math.sign(a),n*.5,u,.16,n,.61,8230061,J.Light),e.light(l,c,o-.24,s,3.48),oC(e)}function dC(e){let{w:t,d:n,h:r,front:i}=e;e.box(0,r+.047,0,t+.57,.36,n+.62,6911354,J.Trim),e.box(0,.32,0,t+.12,.62,n+.14,rC),e.id%3==0&&(e.box(0,r-.19,i-.32,.91,.29,.45,lx,J.Light),e.box(.68,r*.55,i-.17,.13,r*.91,.15,rC))}function fC(e){let{w:t,h:n,d:r,rng:i,front:a}=e;e.box(0,n+.64,0,t+.56,1.86,r+.42,rC,J.Mansard);let o=Math.min(5,Math.round(t/14));for(let s=0;s<o;s++){let c=((s+.5)/o-.5)*t;e.box(c,n+1.75,0,2.93,2.03,r*.69,8488578,J.Louvre),e.box(c,n*.32,a-.05,Math.min(t/o*.78,6),n*.64,.21,rC,J.Louvre,s),i()>.63&&e.light(c,n*.71,a-.41,s%2?cx:lx,4.1)}}var pC=3e4;function mC(e,t,n){for(let r of[vr,ms])for(let i of r)i[0]<t||i[0]>=n||cS(i)||new aC(e,i).building()}function hC(e,t,n){let r=e.boxes.count,i=e.lamps.count,a=0,o=vr.length;for(;a<o;){let e=a+o>>1;vr[e][0]<t?a=e+1:o=e}for(let t=a;t<vr.length&&vr[t][0]<n;t++){if(cS(vr[t]))continue;let n=new aC(e,vr[t],!0);if(vr[t][0]>=pC&&n.building(),n.plan){if(n.magellan)continue;for(let[t,i,a,o]of n.plan[1]){if(e.boxes.count-r>680)break;cC(new X(e,t,i,o,n.id,ux,n.station),a,n.h,n.rng)}}else if(!(n.distance>390)){if(n.garage)dC(n);else if(n.distance>216||n.d<10||n.h<8||n.w<12||e.boxes.count-r>680||e.lamps.count-i>29){let e=n.h<10||n.skin===J.Stone;n.box(0,n.h+(e?.85:.22),0,n.w+.31,e?2.3:.52,n.d+.31,tC[n.id%tC.length],e?J.Mansard:J.Trim),!e&&n.h>19&&n.box(n.w*.12,n.h+1.7,0,n.w*.38,3.54,n.d*.41,rC,J.Louvre)}else n.skin===J.Warehouse?fC(n):n.skin===J.Stone?sC(n):n.skin===J.Office?uC(n):lC(n,n.skin===J.Panel)}}}var gC=[.485,.568,.719,.338,.654,.489,.521,.599];function _C(e,t){let n=0,r=e.length;for(;n<r;){let i=n+r>>1;e[i][0]<t?n=i+1:r=i}return n}function vC(e,t){let n=[],r=e.lamps.instanceMatrix.array,i=e.lamps.geometry.getAttribute(`lamp`);for(let t=0;t<e.lamps.count;t++){let e=t*16,a=i.getW(t),o=i.getX(t),s=i.getY(t),c=i.getZ(t);a<4||s<.024||n.push({x:r[e+12],y:r[e+13],z:r[e+14],r:o,g:s,b:c,power:Math.max(o,s,c)})}if(!Cr(t,2)){let e=new j(hi(t,!1));for(let r of[-1,1]){let{x:i,y:a,z:o}=V(t,na(t,r));n.push({x:i,y:a+9.066,z:o,r:e.r,g:e.g,b:e.b,power:Math.max(e.r,e.g,e.b)})}}return n}function yC(e,t,n){let{transects:r,individuals:i}=vs,a=vC(e,n),o=new j;function s(t,n,r,i,s,c,l){let u=s?5+Math.floor(r()*3):Math.floor(r()*5),d=i*gC[u]*(.85+.3*r()),f=u+(l?8:0)+16*Math.floor(r()*47),p=0,m=0,h=0;if(l){let e=.044,r=0,i;for(let o of a){let a=o.x-t,s=o.z-n,c=1/(1+(a*a+s*s)*.00115),l=c*o.power;l>e&&(i=o,r=c,e=l)}if(i){let e=i;m=e.y,p=Math.atan2(n-e.z,e.x-t),h=o.setRGB(e.r,e.g,e.b).multiplyScalar(r).getHex()}}e.worldBox(t,ux+i*.5-.24,n,d,i,.02+.001*m,Y.Window,h,0,p,0,J.Tree+16*f,c)}for(let e=_C(i,t);e<i.length&&i[e][0]<n;e++){let[t,n,r]=i[e],a=ea(n*15+r*79+t);s(n,r,a,9+a()*12,!1,t,!0)}for(let e=_C(r,t);e<r.length&&r[e][0]<n;e++){let[t,n,i,a,o,c,l]=r[e],u=a-n,d=o-i,f=Math.hypot(u,d);if(f<1)continue;let p=ea(n*67+i*139+t),m=t>28e3?.47+.31*Math.cos(t*.0037):.097,h=c===3,g=c===2;for(let e=Math.min(f*.67,2+4*p());e<f;){let r=Math.abs(l+e),a=r<82,o=!g&&!h&&p()<m,c=(p()-.5)*Math.min(f,16),_=g?3.5+5*p():o?15+13*p():9+14*p(),v=n+(u*e-d*c)/f,y=i+(d*e+u*c)/f;s(v,y,p,_,o,t+c,h||a),a&&!g&&p()>.39&&s(v+2*p(),y+1.6*p(),p,3+6*p(),!1,t+c,!0),e+=(a?4.6:r<162?7.4:15.5)*(h?1.5:1)*(.68+.64*p())}}}var bC=6055537,xC=0xe6e5d7,SC=1915986,CC=3163481,wC=[9194039,9846827,0xaaa79a,5860467,3429744,4223080,4214620,9334860],TC=(e,t,n,r,i,a)=>{let o=2.59*i;e.box(t,n+o*.5,r,2.44,o,12.19,wC[a%wC.length],J.Seam,300+a%600)};function EC(e){let t=[[-91,23],[-84,28],[-70,29],[55,29],[68,27],[80,21],[88,12],[93,.43]];for(let n=1;n<t.length;n++){let[r,i]=t[n-1],[a,o]=t[n],s=Math.max(i,o),c=e.angle+(o>i?Math.PI:0),l=Math.round(1e3*(1-Math.min(i,o)/s));e.g.worldBox(...e.at(0,3.8,(r+a)*.5),s,12.4,a-r+.015,Y.Stadium,SC,0,c,0,1e6+1e3*n+l);let u=n>4?1.86:.86;e.g.worldBox(...e.at(0,10+u*.5,(r+a)*.5),s+.21,u,a-r+.02,Y.Stadium,CC,0,c,0,1e6+1e3*n+l)}for(let t of[-1,1]){e.box(t*14.64,10.3,-7,.16,.66,124.83,xC,J.Seam,4),e.box(t*14.64,10.87,-7,.13,.11,124.9,bC);for(let n=0;n<5;n++){let r=-57+26*n;e.box(t*14.33,12.14,r,.25,3.72,.27,bC),e.box(t*14.26,14.05,r,.6,.35,.37,lx,J.Light)}}e.box(0,16.9,82,.35,11.73,.35,xC,J.Seam),e.box(0,20.87,82,5.75,.24,.31,bC),e.box(0,15.77,82,.77,7.83,.77,bC),e.light(0,22.94,82,xC,3.66,1740,.65,.31)}function ew(e){e.box(0,19,-71,14.84,18.3,14.24,xC,J.Office,27);for(let t=0;t<=6;t++)e.box(0,10.44+t*3,-71,16.19,.25,15.37,xC,J.Seam);e.box(0,30.1,-70.45,18.8,3.34,13.43,xC,J.Office,32),e.box(0,31.78,-67.82,28.22,.31,8.35,xC,J.Seam),e.box(0,33.42,-67.54,25.9,3.23,7.58,SC,J.Office,55),e.box(0,35.13,-67.55,26.67,.43,8.02,xC,J.Seam),e.box(0,35.58,-68.47,7.5,.58,4.27,bC);for(let t of[-1,1]){e.box(t*13.85,32.87,-67.58,1.98,2.21,6.51,xC,J.Seam),e.box(t*10.51,32.31,-67.58,.34,1.4,8.08,bC),e.box(t*8.01,20.32,-71,.17,18.8,1.45,xC,J.Seam),e.box(t*8.86,16.27,-71,2.42,2.58,7.77,0xc35325,J.Seam);for(let n of[-3.23,3.23])e.box(t*8.66,16.21,-71+n,1.82,5.51,.25,xC,J.Seam);e.light(t*12.7,35.49,-64.54,cx,5.6,1970,.81,.45),e.light(t*7.95,21.82,-78.57,lx,5.2,1870,.68,.44)}e.box(0,21.22,-83.3,5.23,22.01,5.49,7946037,J.Seam),e.box(0,32.33,-83.3,5.62,1.63,5.64,bC);for(let t of[-1.17,.23,1.37])e.box(t,33.2,-83.2,.73,1.4,.84,4278609);e.box(0,40.13,-68.6,.52,9.3,.52,xC,J.Seam);for(let t of[38.6,42.39])e.box(0,t,-68.6,6.42,.21,.33,xC,J.Seam),e.box(1.37,t+.33,-68.6,.82,.59,.78,xC,J.Seam);e.light(0,44.98,-68.6,0xff3d1c,3.87,2100,.69,.32)}function tw(e){let[t,n]=yi(...lr),r=new X(e,t,n,Ea[2],9e3,0),i=ea(3174);EC(r),ew(r);for(let[t,n]of[[-89,-10.48],[77,-10.81]]){let i=r.at(n,10.68,t);for(let n of[-16,16]){let[r,a]=yi(12.16,lr[1]+t+n);e.worldBox(r,ux+.61,a,.6,.81,.62,Y.Port,bC,0,Ea[2]),e.worldLink(i,[r,ux+.97,a],.16,.16,Y.Port,9671041)}}for(let e=0;e<10;e++){let t=-54.85+e*12.44,n=e===9?9:11,a=e>7?3:e===3?4:5;r.box(0,10.67,t,n*2.47+.24,1.37,12.41,bC);for(let e=0;e<n;e++){let o=Math.floor(i()*600),s=a-Math.floor(i()*2.6);TC(r,2.47*(e-n*.5+.5),11.36,t,s,o)}}}function nw(e){tw(e);let[t,n,r]=Ea,i=new X(e,t,n,r,9e3,ux),a=ea(1471);for(let e=0;e<3;e++)for(let t=0;t<26;t++){if(t%8==7||a()<.13)continue;let n=-29-22*e,r=-276+12.71*t;for(let e=0;e<4;e++)TC(i,n-e*2.52,0,r,1+Math.floor(a()*4),Math.floor(a()*600))}for(let t of mr){let n=-44.21,r=t>-100?cx:lx,a=i.at(n,24.35,t);i.box(n,12.1,t,.52,24.2,.52,bC),i.box(n,23.77,t,4.15,.42,3.44,xC,J.Seam);for(let e of[-1,1])i.box(n+e*1.76,24.28,t,.87,.94,2.03,r,J.Light);e.worldFlare(a,r,7.31,.91,2140)}}var rw=0xe0ded4,iw=4740456,aw=0xf5bd77,ow=0xff2914;function sw(e,t,n,r){let i=new X(e,t,n),a=r*.071,o=r>=100?11:7;for(let e=0;e<o;e++){let t=a*(1.17-.61*e/o),n=e<o-5?9340023:e%2?0xd4cbbc:0xb14732;i.box(0,r*(e+.5)/o,0,t,r/o+.02,t,n,J.Seam,e),(e===o-2||r>96&&e===4)&&(i.box(0,r*e/o,0,t+1.6,.41,t+1.6,iw),i.light(0,r*e/o+.39,-t*.54,ow,4.7,3100,.7,.54))}i.box(0,r,0,a*.76,.69,a*.76,iw),i.light(0,r+.47,0,ow,6.9,5600,1.1,.78)}function cw(e){let t=[...sr,[4277,16841,47],[4558,13002,54],[4743,12921,45],[4728,12915,45],[4015,13126,56],[3766,12514,58],[3537,12920,55],[3527,12941,56],[3519,12958,56],[3499,12994,55],[3466,12918,44],[3458,12934,43],[3308,12916,59],[3026,12989,65],[2912,12026,48],[2558,11934,51],[2573,11993,47],[2578,12012,47],[2584,12033,47],[2593,12067,47]];for(let[n,r,i]of t)sw(e,n,r,i)}function lw(e,t,n=!1){let r=t?0xd77536:0xbb5636,i=t?78:70,a=t?.87:.034,o=14+54*Math.cos(a),s=e=>37+Math.max(0,e-14)*Math.tan(a),c=t?9:35,l=n?27.7:18.8,u=e.at.bind(e),d=(t,n,i,a=r,o=i)=>e.g.worldLink(t,n,i,o,Y.Port,a);for(let t of[-1,1]){let n=t*7.7;for(let t of[-10.3,10.3])e.box(t,2,n,4,4,8.5,iw),d(u(t,3,n),u(t*.76,37,n),2.3),d(u(t*.88,11,n),u(0,29,n),1.01,rw),d(u(t*.76,37,n),u(0,i,n),1.39);d(u(-10,12,n),u(10,12,n),1.48),d(u(-40,37,n),u(14,37,n),1.5,r,2.2),d(u(14,37,n),u(o,s(o),n),1.44,r,1.91),d(u(0,i,n),u(-40,37,n),.31,cx),d(u(0,i,n),u(o,s(o),n),.32,cx),d(u(0,i-3,n),u(o*.6,s(o*.6),n),.24,rw);for(let e=0;e<7;e++){let t=14+e*(o-14)/7,r=14+(e+1)*(o-14)/7;d(u(t,s(t)+1.61,n),u(r,s(r)+1.61,n),.16,rw),d(u(t,s(t),n),u(t,s(t)+1.6,n),.14,rw),e%2==0&&d(u(t,s(t),n),u(r,s(r),-n),.28)}d(u(c,s(c),n*.52),u(c,l,n*.52),.17,iw),e.light(11,35,n,lx,6.7,3090,1.2,.73),e.light(-37,35,n,cx,6.7,3090,1,.65)}e.light(0,i+.73,0,ow,6.1,4200,1,.88),e.light(o,s(o)+1,0,ow,5.45,4200,1,.81),d(u(o,s(o),-8),u(o,s(o),8),1.23),d(u(c,s(c),-8),u(c,s(c),8),1.51,iw),e.box(-25,41,0,18,6.6,17,rw),e.box(-25,42,0,18.3,.77,17.4,lx,J.Light),e.box(c,l,0,4,1.17,10,r),d(u(0,i,-8),u(0,i,8),1.43),d(u(-39,37,0),u(14,37,0),15.4,iw,.68),e.box(12,34.7,0,6.5,4.2,9.3,0x9fa9ae,J.Office,71),e.box(12,34,0,6.63,.69,9.6,cx,J.Light)}function uw(e,t){let n=t>0?8230556:0xb36a44,r=e.at.bind(e),i=(t,r,i,a=n)=>e.g.worldLink(t,r,i,i,Y.Port,a),a=14+t,o=41-t*.55,s=a+19,c=o-7;for(let t of[-1,1]){let n=t*3.2;for(let t of[-1,1]){let a=t*4.9;e.box(a,1,n,1.52,2,4.53,iw),i(r(a,1,n),r(a*.35,12,n*.7),1.23)}i(r(-4.7,7,n),r(4.7,7,n),.79),i(r(-4,15,n),r(-7,o-5,n*.52),.89),i(r(3,14,n),r(a,o,n*.45),.92),i(r(-7,o-5,n*.52),r(a,o,n*.45),.52),i(r(-7,o-5,n*.52),r(a-7,o+3,n*.31),.31),i(r(a-7,o+3,n*.31),r(s,c,n*.18),.75),i(r(a,o-2,n*.45),r(s,c,n*.18),.34),i(r(s,c,n*.18),r(s,14,n*.18),.12,iw);for(let e=0;e<6;e++)i(r(3+(a-3)*e/6,14+(o-14)*e/6,n*(1-.55*e/6)),r(3+(a-3)*(e+1)/6,14+(o-14)*(e+1)/6,-n*(1-.55*(e+1)/6)),.27)}e.box(0,12,0,10.5,3.8,7.2,8817551),e.box(-6.3,16,0,11.4,4.3,7.9,n),e.box(-6.9,18.35,0,11.8,.57,8.2,rw),e.box(2.4,16,0,4.4,4.5,7.1,7702686,J.Office),e.box(-9.5,28.5,0,7.3,3.4,4.1,iw),i(r(-10,27),r(-4,15),1.3),e.box(s,13.7,0,1.52,1.78,1.62,aw),e.light(4,17,-4,lx,6.2,2700,1.3,.61),e.light(-9,18.8,-2,cx,5,2200,1,.52),e.light(a-7,o+3,0,ow,5.5,3510,1,.68)}function dw(e){let t=[[1220.7,12415.7,2.553,330,3,1],[...Ea,610,4,1],[1910.9,12229.1,2.558,548,4,0],[...Sn,576,4,0],[1399.1,10818.3,2.557,418,4,0],[637.6,11969.1,2.557,520,3,0],[1327.7,10282.5,2.622,206,2,0],[1489.2,10055.8,2.496,187,2,0],[1592.1,9808.7,2.97,196,2,0],[1713.6,9629.4,1.505,149,1,0]];for(let[n,r,i,a,o,s]of t){let t=new X(e,n,r,i),c=s?11.2:6.9;t.box(c,-1.23,0,2.8,3.11,a,9145227),t.box(c,.38,0,3.16,.19,a,9867914);for(let e of[-1,1])t.box(e*(s?10.3:4.9),.15,0,.32,.28,a,iw);for(let r=0;r<o;r++){let c=sn(n,a,o,r),l=n===Ea[0]&&r===1,[u,,d]=t.at(0,0,l?lr[1]+50:c),f=new X(e,u,d,i,r+47);s?lw(f,r%3==0,l):uw(f,5*Math.sin(r*1.72+n))}}for(let[t,n]of[[1390.5,9913.2],[1458.6,9857.5]])uw(new X(e,t,n,2.351),3);sw(e,2730,11218,62),nw(e),hx(e,`port`)}var fw=0xe1e7eb,pw=0x9caab5,mw=6606591,hw=0xff2b13,gw=Math.PI;function _w(e,t,n,r){let i=gw/r;return(r,a,o,s,c,l,u,d)=>{let f=(2*r+1)*i,p=(a+s)*.5,m=Math.min(999,Math.round((1-a/s)*1e3)),h=d*1e5+r*1e3+m,g=2*s*Math.tan(i)+.025,_=-Math.atan2(c-o,s-a);e.worldBox(t+Math.cos(f)*p,ux+(o+c)*.5,n+Math.sin(f)*p,g,l,Math.hypot(s-a,c-o)+.045,Y.Stadium,u,_,gw*.5-f,0,h)}}function vw(e,t,n,r){let i=r===3,a=i?105:179.5,o=i?30:60,s=new X(e,t,n,-.207),c=i?1.57:2.63;for(let e=0;e<13;e++){let t=c*(1-.65*e/13);s.box(0,(e+.5)*a/13,0,t,a/13+.1,t,0xc3d1db);for(let n of[-1,1])s.box(0,(e+.5)*a/13,n*t*.5,.47,a/13,.18,8493481,J.Light)}for(let t=0;t<24;t++)for(let n=0;n<4;n++){let i=o/24,c=o/6,l=-(1e3*(r+1)+100*n+t),u=s.at((t+.5)*i+.37,a-1.6-(3.5-n)*c);e.worldBox(...u,i,c,.031,Y.Window,fw,0,s.angle,0,l)}s.light(0,a+.25,0,hw,6.8,5400,1.4,.74),s.box(0,1.18,0,8.2,3.8,8.2,pw),s.box(0,2.77,0,8.41,.2,8.41,cx,J.Light);for(let e of[-1,1])for(let t of[-1,1])s.box(4.5*e,.91,4.5*t,.8,1.8,.8,pw),s.light(4.5*e,1.93,4.5*t,fw,6,1900,.75,.66)}function yw(e,t,n,r){let i=new X(e,t,n);i.box(0,-.16,0,6.1,5.1,6.1,5397349);for(let e=0;e<5;e++){let t=2.93-e*.23;i.box(0,1+(e+.5)*(r-2)/5,0,t,(r-2)/5+.01,t,e%2?fw:0xb65740)}i.box(0,r-.9,0,3.7,.45,3.7,6386562),i.box(0,r+.4,0,2.29,.43,2.29,6827818),i.light(0,r,0,lx,6.3,1720,1.4,.91)}function bw(e){let[t,n]=ir.arena,r=new X(e,t,n,-.096),i=_w(e,t,n,64),a=(e,r,i)=>[t+Math.cos(e)*r,ux+i,n+Math.sin(e)*r],o=(t,n,r,i=pw)=>e.worldLink(t,n,r,r,Y.Stadium,i,.12);for(let t=0;t<64;t++){i(t,129,13,181,-.52,1.77,4608577,1),i(t,125,2,125,20,8.5,6976128,7),i(t,125,13.4,136,13.4,1.37,pw,1),i(t,124,14,126,22,1.6,5793395,7),i(t,125,21.8,134,21.8,1.26,fw,5),i(t,126,22,134,41.8,2.27,0x9ba6af,3),i(t,132,41.8,135,41.8,.8,fw,5),i(t,132,41.5,132,49,1.7,5269369,4),i(t,131,48.8,143,50,1.5,5994384,2),i(t,142,49.6,143,52.8,1.24,fw,5),i(t,118,61.8,143,52.8,1.62,9740979,6),i(t,93,69.9,118,61.8,1.6,pw,6),i(t,58,75,93,69.9,1.6,9017768,6),i(t,0,78.2,58,75,1.4,0xc0cbd3,6);let n=2*gw*t/64;o(a(n,143,53.35),a(n,118,62.59),.34),o(a(n,118,62.59),a(n,93,70.82),.31),o(a(n,133,22.2),a(n,135.2,41.6),.83,7967143),o(a(n,132.9,42),a(n,132.9,49),.46),o(a(n,127.6,22.15),a(n,135.52,41.51),.32,3490644),o(a(n,133.02,45.21),a(n+2*gw/64,133.02,45.21),.34,5464691),o(a(n,132.98,47.73),a(n,142.54,49.57),.47,5464691);for(let e of[-1,1])o(a(n,131.7,13.7),a(n+e*.028,131.7,21.4),.69),o(a(n+e*.024,133,49),a(n,142,49.6),.39);r.strip(a(n,143.82,50.4),a(n+2*gw/64,143.82,50.4),.34,mw),t%2==0&&(e.worldFlare(a(n,144.6,51.3),mw,8.1,.64,2850),e.worldFlare(a(n,132.3,20.2),lx,5.8,.41,1720))}for(let[i,s]of[[1205.5,3096.9],[1249.3,2986.3],[1076.5,3087.3],[1045,3033.6],[1049.6,2971.5],[1088.8,2923],[1217.8,2932.6],[1244.7,3048.4]]){let c=Math.atan2(s-n,i-t),l=Math.hypot(i-t,s-n),u=e=>a(c,l+(68-e)*.565,e);for(let e=0;e<7;e++){let t=44+9.34*e;o(u(t),u(t+9.34),4.63-e*.46,0xdbe4ea)}let d=u(107);for(let e of[-1,1]){o(d,a(c+e*.109,140,54.4),.25,fw),o(u(103),a(c+e*.195,111,64),.25,fw),o(u(101),a(c+e*.129,60,75),.18,fw),o(u(87),a(c+e*.085,126,59.7),.26,fw);let t=Math.cos(c)*e,n=Math.sin(c)*e,i=u(66),s=u(107);r.strip([i[0]+t*1.73,i[1],i[2]+n*1.73],[s[0]+t*1.01,s[1],s[2]+n*1.01],.53,mw)}let f=u(70),p=new X(e,f[0],f[2],gw*.5-c),m=69.9-(Math.hypot(f[0]-t,f[2]-n)-93)*8.1/25;e.worldBox(...p.at(0,m+.36,0),9.82,3.54,7.6,Y.Stadium,8886955,0,p.angle);for(let e of[-1,1])p.box(e*3.46,m+2.73,0,1.77,1.34,1.64,fw),p.box(e*3.46,m+3.46,0,1.47,.16,1.44,cx,J.Light);let h=u(110);e.worldBox(...h,.86,.68,.86,Y.Window,hw,0,0,0,J.Beacon),e.worldFlare(h,hw,5.4,1.5,4650),e.worldFlare(u(104),cx,7.3,.96,3190)}r.box(0,13,142,70,26,27,5400186,J.Office,381);for(let e of[-1,1])r.box(155,12,e*33,43,23,26,7635860,J.Office,91+e),r.box(154,23.5,e*33,49,.46,28,fw,J.Light);yw(e,1088.5,3341.2,14),yw(e,1419.8,3188.3,18),yw(e,803.4,3477.3,13),vw(e,...ir.zenit,3),hx(e,`krestovsky`),fx(e)}function xw(e){let t=new X(e,567,2044,-.247,2080);t.box(-11,10,19,116,20,185,4938869,J.Office),t.box(-15,20,22,117,1.2,188,0xc6cdc8),t.box(46,8,-11,53,16,131,6846866,J.Shop);let n=_w(e,...ir.piterland,32),[r,i]=ir.piterland,a=(e,t,n=.17)=>{let a=t*gw/14,o=(45+n)*Math.sin(a);return[r+o*Math.cos(e),ux+(45+n)*Math.cos(a),i+o*Math.sin(e)]},o=new X(e,r,i);o.box(0,44.71,0,7.4,1.32,7.4,5464689),o.box(0,45.21,0,7.52,.23,7.52,0xc3cbce,J.Light);for(let r=0;r<32;r++){let i=2*gw*r/32,o=2*gw*(r+1)/32;n(r,44.6,.4,44.6,8.5,1.7,4478326,4),n(r,44.2,9.3,46,9.3,.81,0xd4bfab,2),t.strip(a(i,6.11,.94),a(o,6.11,.94),.34,0xfbca83),t.strip(a(i,6.93,1.27),a(o,6.93,1.27),.29,0x9fe0ff),r%4==0&&e.worldFlare(a(i,6.14,1.06),lx,4.96,.68,2860);for(let t=0;t<6;t++){let s=gw*.5*t/7,c=gw*.5*(t+1)/7;n(r,45*Math.sin(s),45*Math.cos(s),45*Math.sin(c),45*Math.cos(c),.65,8689575,8);let l=a(i,t+1);e.worldLink(a(i,t),l,.54,.73,Y.Port,7033921),(t===2||t===4)&&e.worldLink(l,a(o,t+1),.43,.57,Y.Port,7427902)}}}var Sw=0x99a5b2,Cw=0xe0e2e4,ww=3164518,Tw=6583425,Ew=0xffddb4,eT=0xf5bd77;function tT(e){let[t,n]=ir.lakhta,r=462/39;for(let i=0;i<39;i++)for(let a=0;a<5;a++)e.worldBox(t,ux+(i+.5)*r,n,70,r,70,Y.Spire,cx,0,0,0,i*5+a);let i=new X(e,t,n);i.light(0,462,0,0xff402d,6.8,8500,1.35,1.27);for(let e of[313,367,400,429]){let t=e===313?26:e===367?18:e===400?12:5.6;for(let n=0;n<5;n++){let r=n*2*Math.PI/5+Math.PI*.5*e/462;i.light(Math.cos(r)*t,e,-Math.sin(r)*t,0xff4331,3.8,5900,.63,.79)}}for(let r of[398,422,441])e.worldFlare([t,ux+r,n],cx,13,.4,8200);function a(t,n,r,i,a,o,s){let c=new X(e,t,n,r,Math.floor(n)),l=Math.ceil(i/14);for(let e=0;e<l;e++){let t=o+(s-o)*(e+.5)/l,n=i*((e+.5)/l-.5);c.box(n,t*.5,0,i/l+.07,t,a,4216948,J.Office,e),c.box(n,t+.25,0,i/l+.17,.86,a+.42,0x9ccbdc,J.Light),e%3==0&&c.box(n,t*.5,-a*.5,.31,t,.78,6072270,J.Light)}}a(-1389,1444,.02,106,77,27,45),a(-1298,1401,1.055,139,66,45,24),a(-1620,1412,.058,232,72,29,44),a(-1700,1456,1.573,119,119,39,45),vw(e,...ir.empire,0),vw(e,...ir.soviet,1),vw(e,...ir.russia,2),hx(e,`shore`)}function nT(e,t,n,r){let i=new X(e,t,n);i.box(0,r*.5,0,1.06,r,1.06,Sw);for(let e=0;e<3;e++){let t=2*Math.PI*e/3;i.box(Math.cos(t)*.94,r-2,Math.sin(t)*.94,.76,4.23,.76,Cw)}i.box(0,r*.8,0,3.8,.47,3.8,Tw),i.light(0,r+.84,0,0xff2713,4.5,2800)}function rT(e){hx(e,`islands`),nT(e,886.8,4505.8,30),nT(e,1641.2,4359.4,28),nT(e,1698.4,4934.8,33);for(let[t,n]of[[-1020,6189],[-704,6283],[-482,6370],[-463,6215],[-380,5935],[-373,5855],[-336,5793],[-285,5590],[-230,5635],[-249,5517],[-365,5389],[-513,5322],[-484,5377],[-793,5247],[-888,5261],[-601,6300]]){let r=new X(e,t,n);r.box(0,11.4,0,.49,22.8,.49,Tw),r.box(0,21.8,0,3.8,.67,3.8,Sw);for(let t of[-1,1])r.box(t*1.72,21.67,0,.55,.88,2.93,Ew,J.Light),e.worldFlare(r.at(t*1.98,21.64),lx,8.43,.95,3150)}}function iT(e){xw(e),aT(new X(e,...ir.wheel,1.552,285)),sw(e,2336.9,582.5,180),sw(e,2470.4,1553,48),sw(e,2751.6,847.7,47)}function aT(e){let t=24.6,n=29.2,r=(t,r,i=0)=>{let a=2*Math.PI*t/24;return e.at(Math.cos(a)*r,n+Math.sin(a)*r,i)},i=(t,n,r,i,a=!1)=>a?e.strip(t,n,r,i):e.g.worldLink(t,n,r,r,Y.Port,i,.08);e.box(0,2.3,0,29,4.63,17.4,ww,J.Shop),e.box(0,4.65,0,29.4,.43,17.5,Cw);for(let t of[-1,1]){let r=t*3.94,a=e.at(0,n,r);for(let o of[-15,15])e.box(o,1.24,r*2,4.43,2.76,3.9,Tw),i(a,e.at(o,2,r*2),1.37,Cw),i(e.at(0,n,r+t*.66),e.at(o,2,r*2+t*.66),.18,Ew,!0);e.box(0,n,r,3.83,3.72,1.94,Cw),e.light(0,n,r+t*1.25,Ew,8,3250)}i(e.at(0,n,-4),e.at(0,n,4),2.6,Cw);for(let a=0;a<24;a++){let o=a%4==0?eT:0xa1d2ff;i(r(a,t),r(a+1,t),.71,o,!0),i(r(a,22),r(a+1,22),.24,Cw),i(r(a,t),r(a+1,22),.15,Cw),i(r(a,0),r(a,t),.24,a%2?Cw:cx,a%3==0);let s=2*Math.PI*a/24,c=Math.cos(s)*t,l=n+Math.sin(s)*t;e.box(c,l-.88,0,2.41,2.08,2.61,ww,J.Shop,a),e.box(c,l+.24,0,2.65,.41,2.75,o,J.Light),e.box(c,l-2.02,0,2.23,.42,2.37,Tw),a%3==0&&e.g.worldFlare(r(a,t,-1.5),o,3.8,.72,3360)}}var oT=[`industrial`,`port`,`islands`,`stadium`,`park`,`lakhta`];function sT(e,t){switch(iS(e),t){case`industrial`:mC(e,0,8800),cw(e),lS(e);break;case`port`:mC(e,8800,13400),dw(e);break;case`islands`:mC(e,13400,18300),rT(e);break;case`stadium`:bw(e);break;case`park`:mC(e,18300,22600),iT(e);break;case`lakhta`:mC(e,22600,3e4),tT(e)}}function cT(e,t,n){iS(e);let r=e.lamps.count;hC(e,t,n),mS(e,t,n,34+r-e.lamps.count),yC(e,t,n)}var lT=[[750,2280],[2520,3132],[3204,4032],[5220,5832],[5904,8748],[8928,9108],[10332,11232],[17352,17712],[18864,21240],[21456,22248],[22644,23400],[23544,24444],[24624,25488],[25704,27432],[27936,30024],[35316,36252],[37080,38628],[39024,39924],[41616,42192],[42804,43524],[43848,44604]],uT=[[792,2124],[2196,3780],[5580,7188],[7236,9216],[10116,11340],[17568,17928],[19620,21924],[22320,23004],[23076,25128],[25776,30168],[32472,33768],[34488,35964],[36720,38232],[38952,40140],[41580,42408]],dT=0x9ca5b0,fT=2436151;function pT(e,t){return t>0?ua(e)+.74:e>=7236&&e<=11448?H.left-.74:e6(e)-T3(e)-2.34}var mT=`
  attribute vec3 panel;
  varying vec3 vPanel,vWorld;
  void main(){
    vPanel=panel; vWorld=position;
    gl_Position=projectionMatrix*(viewMatrix*vec4(position,1.));
  }`,hT=n3+`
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
  }`;function gT(e,t){return new k({uniforms:{...e.uniforms,uSurface:{value:t}},transparent:!0,depthWrite:!1,forceSinglePass:!0,side:2,vertexShader:mT,fragmentShader:hT})}var _T=class{geo=new at;mesh;count=0;vertices=new Se(new Float32Array(H.segment/6*2*12),3);panel=new Se(new Float32Array(this.vertices.count*3),3);constructor(e,t){this.geo.setAttribute(`position`,this.vertices),this.geo.setAttribute(`panel`,this.panel);let n=[];for(let e=0;e<this.vertices.count;e+=4)n.push(e,e+1,e+3,e,e+3,e+2);this.geo.setIndex(n),this.mesh=new mt(this.geo,t),this.mesh.renderOrder=1,this.mesh.name=`Остекление · шумозащита`,e.add(this.mesh)}write(e,t,n){this.count=0;for(let r of[-1,1])for(let[i,a]of r>0?lT:uT)if(!(t>=a||n<=i))for(let o=Math.max(i,t);o<Math.min(a,n);o+=6){let t=pT(o,r),n=pT(o+6,r),i=o>=18864&&o<20628?.285:0,a=(i,a,s,c,l,u)=>{e.link([t+a*r,i,o],[n+a*r,i,o+6],s,c,l,u,.029)};a(.44,.03,.24,1.32,Y.Panel,9016478),a(.27,.01,.46,.38,Y.Concrete,8751498),a(1.066,-.018,.315,.119,Y.Steel,dT),a(1.139,-.043,.152,.036,Y.Steel,fT),a(2.245+i,.114,.199,.073,Y.Steel,fT),a(2.306+i,.118,.254,.105,Y.Steel,dT),a(3.836+i*.5,.131,.154,3.019-i,Y.Sail,0xabb2b7);for(let t of[0,3]){let n=pT(o+t,r);e.link([n-.037*r,1.075,o+t],[n+.104*r,2.316+i,o+t],.101,.103,Y.Steel,fT),e.box([n+.116*r,3.08,o+t],.203,1.61,.086,Y.Steel,dT),(o+t)%36==0&&(e.link([n+.04*r,2.16,o+t],[n-.041*r,4.01,o+t],.285,.31,Y.Steel,dT),e.link([n-.041*r,4.01,o+t],[n-.49*r,5.46,o+t],.259,.245,Y.Steel,dT),e.link([n+.132*r,5.23,o+t],[n-.477*r,5.384,o+t],.235,.197,Y.Steel,dT),e.link([n+.115*r,4.023,o+t],[n+.115*r,5.3,o+t],.178,.252,Y.Steel,dT),e.link([n+.067*r,4.211,o+t],[n-.335*r,5.218,o+t],.167,.279,Y.Steel,8884891))}for(let e of[o,o+6])for(let[t,n]of[[1.1,-.027],[2.28+i,.116]]){let i=pT(e,r)+n*r,a=V(e,i);this.vertices.setXYZ(this.count,a.x,a.y+t,a.z),this.panel.setXYZ(this.count++,i,t,e)}}if(this.mesh.visible=this.count!==0,!this.count)return;this.geo.setDrawRange(0,this.count/4*6);let r=new dt,i=new T;for(let e=0;e<this.count;e++)r.expandByPoint(i.fromBufferAttribute(this.vertices,e));this.geo.boundingSphere=r.getBoundingSphere(this.geo.boundingSphere??new ve),this.vertices.needsUpdate=this.panel.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.geo.dispose()}},vT=6119781,yT=9870756,bT=3356736,xT=8948368,ST=[-1,1];function CT(e,t){let[n,r]=H.tunnels[0],i=(n,r,i,a,o,s)=>{e.link([n,r,t],[n,r,t+6],i,a,o,s,.027)},a=fa.find(e=>t>=e.from&&t<e.to);if(a){i(xi,5.97,9.43,.13,Y.LightWell,9019324);let n=(a.to-a.from)/a.bays;for(let r=0;r<a.bays;r++){let i=a.from+r*n;if(!(i<t||i>=t+6)){e.box([xi,5.82,i],9.64,.35,1.14,Y.Concrete,0xa9a6a2),e.box([xi,5.668,i],9.61,.12,1.16,Y.Steel,8748918);for(let t of ST)e.box([xi+t*4.68,5.523,i],.294,.345,.62,Y.Steel,bT)}}for(let n of[a.from,a.to])(n===t||n===t+6&&n===a.to)&&e.box([xi,5.85,n],9.65,.53,.46,Y.Concrete,8816263)}else i(xi,5.993,18.75,.65,Y.Concrete,5724251),e.box([xi,5.56,t+3],17.7,.191,.174,Y.Steel,4407625);for(let o of ST){let s=o<0?H.left:H.right,c=xi+o*va;a&&(i(xi+o*7.04,5.99,4.76,.66,Y.Concrete,7171441),i(xi+o*4.91,7.5,.5,4.13,Y.Concrete,0xb6b8bf),i(xi+o*4.68,5.549,.146,.204,Y.Steel,5723989)),i(s+o*.53,2.9,.45,5.84,Y.Lining,0xcacccd),i(s+o*.265,5.32,.19,.33,Y.Steel,vT),i(s+o*.189,5.126,.04,.034,Y.Steel,4011574),i(c,5.389,.62,.279,Y.Steel,bT),i(c,5.28,.549,.094,Y.Steel,yT),i(c,5.191,.482,.127,Y.Steel,2433831),i(c,5.118,.37,.025,Y.TubeBand,hi(t,!0)),i(xi+7.86*o,5.37,.46,.184,Y.Steel,vT),i(xi+7.29*o,5.454,.144,.146,Y.Steel,yT),i(xi+5.46*o,5.512,.62,.18,Y.Steel,vT),i(xi+5.16*o,5.449,.061,.084,Y.Steel,bT);for(let n of[1.5,4.5])e.box([xi+6.84*o,5.568,t+n],4.21,.098,.095,Y.Steel,yT),e.box([xi+7.03*o,5.427,t+n],.081,.278,.068,Y.Steel,vT),e.box([c,5.37,t+n],.666,.24,.086,Y.Steel,vT),e.flare([c,5.09,t+n],hi(t,!0),3.1,.207);if(ei(t,24)===0&&t>n&&t<r-6){e.box([s+o*.277,3,t],.102,4.37,.16,Y.Steel,1513241);for(let n of[-.085,.085])e.box([s+o*.221,3,t+n],.024,4.37,.031,Y.Steel,yT)}ei(t,72)===24&&t>n+30&&t<r-24&&(e.box([s+o*.223,1.955,t],.23,2.34,1.65,Y.Steel,yT),e.box([s+o*.104,1.943,t],.048,2.217,1.512,Y.Steel,2309444),e.box([s+o*.054,1.789,t],.054,.043,1.31,Y.Steel,yT),e.box([s+o*.081,3.319,t],.31,.416,1.59,Y.Steel,bT),e.box([s-o*.09,3.31,t],.035,.345,1.494,Y.Exit,2338426),e.flare([s-o*.16,3.28,t],4325298,2.2,.19),e.box([s+o*.145,1.65,t+1.6],.266,1.26,.864,Y.Steel,0x9e3529),e.box([s-o*.004,1.67,t+1.6],.05,.894,.61,Y.Steel,5519931),e.box([s-o*.032,1.695,t+1.6],.015,.579,.316,Y.Steel,0xce422b),e.box([s-o*.027,2.169,t+1.6],.043,.056,.572,Y.LightGuide,0xf84a28))}if(t===n||t===r-6){let r=t+(t===n?0:6);e.box([-12.7,8.52,r],84,5.9,1.49,Y.Concrete,xT),e.box([-12.7,11.49,r],85,.27,1.68,Y.Steel,5857384),e.box([.3,5.77,r],18.8,.088,1.67,Y.LightGuide,0xffca91),e.box([.3,7.77,r],31,.152,1.77,Y.Steel,7173758),e.box([-42.7,3.56,r],21.8,8.85,1.47,Y.Concrete,8882572),e.box([-22.4,5.77,r],19.2,.088,1.67,Y.LightGuide,0xffca91);for(let t of ST){let n=t<0?H.left:H.right,i=t<0?4.25:20.3;e.box([n+t*(i*.5+.16),3.56,r],i,8.85,1.47,Y.Concrete,8882572),e.box([n+t*.49,3,r],.67,6,1.69,Y.Steel,3224634);for(let i=0;i<7;i++)e.box([n+t*.49,i*.8+.36,r],.62,.37,1.73,Y.Reflector,0xffa021)}}}function wT(e,t){if(t<14370||t>=17754)return;let n=vn(t+3),[r,i]=H.tunnels[0];if(t>=r&&t<i)return;let a=Math.max(.08,2.38-n);e.link([-12.9,-.24,t],[-12.9,-.24,t+6],88,.31,Y.Concrete,5461844,.65);let o=(e,t)=>t<0?-52-2.2*Math.cos(e*.003):26.4+1.3*Math.sin(e*.005);for(let r of ST){let i=o(t,r),s=o(t+6,r),c=(n,a,o,c,l,u)=>{e.link([i+n*r,a,t],[s+n*r,a,t+6],o,c,l,u,.058)},l=Math.min(1,a);for(let e=0;e<5;e++)c(-(e+.5)*2.86,a*(.146-.035*e)-.24,3,.51,Y.Concrete,6054744);if(!(n>2.31)){c(.2,a*.5,.84,a+.32,Y.Concrete,9802892),c(-.18,a*.62,.094,a*.74,Y.Panel,7698820),c(-.29,a,.75,.32,Y.Concrete,0x999da6),c(-.34,a+.18,.78,.073,Y.Steel,8883864),c(-.27,a+l*1.17,.113,.1,Y.Steel,yT),c(-.27,a+l*.69,.086,.07,Y.Steel,vT);for(let n of[0,3])e.box([i-.31*r,a+.56,t+n],.126,1.26,.136,Y.Steel,yT),e.box([i-.26*r,a*.58,t+n],.155,a*.85,.111,Y.Steel,vT);ei(t,24)===0&&(e.box([i-.37*r,a-.39,t],.34,.32,.49,Y.Steel,bT),e.box([i-.54*r,a-.42,t],.064,.132,.36,Y.LightGuide,0xf5c181))}}}var TT=0xa9b3ba,ET=556418,eE=7765381,tE=2370100,nE=0xe6f3ff,rE=0xffb515,iE=[-1,1],aE=H.laneWidth;function oE(e,t,n,r){let i=(e,r=0,i=0)=>[t+i,e,n+r],a=B.islandWidth,o=B.halfLength;e.link(i(.14,-o),i(.14,o),a,.33,Y.Concrete,0xb7b9b6),e.link(i(.34,-o+.25),i(.34,o-.25),a-.08,.138,Y.Steel,6579557);for(let t of iE){let n=(a-.03)*.5*t;for(let t=0;t<14;t++){let r=2*t-13;e.link(i(.215,r-.996,n),i(.215,r+.996,n),.048,.153,Y.Concrete,t%2?0xd4d8cf:3159612)}}for(let t of iE){let n=t*(o-.78);e.box(i(.56,n-.074*t),a-.068,.684,1.44,Y.Steel,0xbb7812),e.box(i(.922,n-.041*t),a-.016,.117,1.48,Y.Steel,tE),e.box(i(.53,n+.711*t),a-.097,.664,.12,Y.Cushion,rE);for(let r of[-.58,-.26,.06,.38])e.box(i(.599,n+r*t),a-.007,.57,.155,Y.Steel,tE),e.box(i(.856,n+r*t),a,.046,.16,Y.Reflector,0xffcb25);e.box(i(1.63,t*11.51),.107,2.63,.138,Y.Steel,TT),e.box(i(1.88,t*11.72),.755,1.82,.106,Y.Steel,4212039),e.box(i(1.88,t*11.788),.749,1.811,.034,Y.Diverter,rE);for(let n of iE){let r=n*.324;e.link(i(.37,t*11.24,r),i(.884,t*10.91,r),.074,.095,Y.Steel,TT),e.link(i(.884,t*10.91,r),i(.884,t*8.14,r),.067,.091,Y.Steel,TT),e.box(i(.612,t*9.41,r),.066,.56,.07,Y.Steel,TT)}e.box(i(2.84,t*8),.169,5,.186,Y.Steel,TT),e.box(i(3.28,t*8),.4,.89,.34,Y.Steel,tE),e.box(i(3.28,t*8.189),.382,.838,.059,Y.Signal,tE);for(let n of[3.69,3.27]){e.box(i(n,t*8.29),.412,.041,.3,Y.Steel,1974820);for(let r of iE)e.box(i(n-.059,t*8.277,.19*r),.042,.149,.27,Y.Steel,tE)}t<0&&!r&&e.flare(i(3.076,t*8.34),5373846,1.031,.28),e.box(i(3.83,t*8.11),.47,.094,.54,Y.Steel,TT),e.box(i(4.64,t*8),.37,.249,.732,Y.Steel,0xb9c2c7,.19),e.box(i(4.57,t*8.38),.287,.161,.074,Y.Steel,tE),e.box(i(4.73,t*8.192),.416,.048,.727,Y.Steel,eE),e.box(i(4.585,t*8.441),.132,.124,.068,Y.Steel,395541),e.box(i(4.602,t*8.479),.056,.063,.029,Y.LightGuide,4808062);for(let n of iE)e.box(i(1.16,t*3.54,.317*n),.04,1.164,.588,Y.Reader,eE);e.box(i(1.026,t*3.877),.48,1.037,.053,Y.Reader,eE),e.box(i(.53,t*3.54),.675,.274,.767,Y.Steel,eE),e.box(i(1.94,t*3.54),.722,.054,.78,Y.Steel,TT),e.box(i(1.18,t*3.54),.62,1.79,.65,Y.Steel,ET),e.box(i(1.77,t*3.54),.656,.367,.71,Y.Steel,tE),e.box(i(1.72,t*3.54,t*.339),.041,.131,.32,Y.LightGuide,8965854)}e.box(i(3.31),.44,6.69,.67,Y.Steel,TT),e.box(i(1.11),.63,1.8,1.16,Y.Steel,ET),e.box(i(4.056,0),.507,.97,.813,Y.Steel,3556945);for(let t of iE){e.link(i(5.71),i(6.7,t*2.15),.17,.23,Y.Steel,eE),e.box(i(3.261,t*.329),.322,4.7,.117,Y.Steel,eE);for(let n of[2.28,5.08])e.box(i(n,t*.206),.508,.131,.412,Y.Steel,3753549);r||e.box(i(1.23,t*.601),.519,1.103,.069,Y.Reader,eE)}if(r){e.box(i(1.09),1.69,1.48,3.8,Y.Steel,0xb5c0c5),e.box(i(2.2),1.66,1.24,3.65,Y.Steel,2639962),e.box(i(2.85),1.85,.19,4,Y.Steel,ET);for(let t of iE)for(let n of[-1.76,-.22,1.76])e.box(i(2.21,n,.81*t),.088,1.24,.088,Y.Steel,TT)}}function sE(e,t){let n=Tn(t),r=t===H.tolls[0]?6:t===H.tolls[1]?4:3,i=-7.5,a=i+aE*n,o=a+r*4.68+1.4,s=o-i+2.42,c=(o+i-2.42)*.5;e.box([c,7.23,t],s,.97,2*B.roof,Y.Steel,6385015);for(let n of iE){e.box([c,7.39,t+12*n],s,.59,.22,Y.Steel,9740963),e.box([c,7.762,t+12*n],s+.085,.114,.346,Y.Steel,TT),e.box([c,7.59,t+12.13*n],s,.086,.084,Y.Steel,eE);for(let r=0;r<=s;r+=2.35)e.box([c-s*.5+r,7.35,t+12.12*n],.059,.733,.072,Y.Steel,TT);e.box([c,6.96,t+12*n],s,.38,.28,Y.Steel,ET),e.box([c,6.74,t+12*n],s,.079,.32,Y.LightGuide,0xd1f2ff);for(let r of[4,9])e.box([c,6.57,t+n*r],s,.33,.41,Y.Steel,eE)}let l=o-a;for(let n=-9;n<9;n++){let r=t+12*n,i=r+12;e.link([a+1.69+l*.5,-.35,r],[a+1.69+l*.5,-.35,i],l,.61,Y.Concrete,6318449,.62)}for(let r=0;r<=n;r++)oE(e,ra(r,n),t,!1);let u=t+B.receipt;for(let t=0;t<=n;t++)e.box([ra(t,n),B.stripY,u+.195],.395,B.stripHeight+.12,.346,Y.Steel,tE);for(let t=0;t<n;t++)for(let r of iE)e.box([pa(t,n,r),B.stripY,u],B.stripWidth,B.stripHeight,.054,Y.Receipt,tE);for(let n=1;n<=r;n++)oE(e,a+1.1+4.68*n,t,!0);for(let i=0;i<n+r;i++){let r=i<n?G[i]:a+1.1+4.68*(i-n+.5);for(let n of[-8,-2,4,9.5]){e.box([r,6.64,t+n],.58,.17,2.37,Y.Steel,eE);for(let i of[-.124,.124])e.box([r+i,6.53,t+n],.138,.086,2.29,Y.Lamp,nE);e.flare([r,6.46,t+n],nE,4.6,.47)}let o=(e,n,i=-12.26)=>[r+e,n,t+i];for(let t of iE)e.box(o(t*.473,6.1,-11.9),.088,1.21,.104,Y.Steel,TT),e.box(o(t*1.319,6.34,-10.72),.34,.283,.08,Y.Steel,tE,.54),e.box(o(t*1.319,6.39,-10.68),.434,.316,.14,Y.Steel,TT,.54),e.box(o(t*1.319,6.23,-10.856),.166,.109,.081,Y.Steel,1316374,.54),e.box(o(t*.914,6.68,0),.052,.137,23.7,Y.Steel,3556172);if(e.box(o(0,5.74,-12.188),1.351,.072,.497,Y.Steel,1514275),e.box(o(0,5.28,-12.06),1.23,.92,.3,Y.Steel,tE),e.box(o(0,5.28,-12.18),1.14,.826,.091,Y.Steel,593169),i<n){for(let t of iE)e.link(o(t*.29,5.35),o(0,5.06),.068,.078,Y.Lamp,2748025);e.box(o(0,5.31),.08,.462,.066,Y.Lamp,2748025),e.flare(o(0,5.26,-12.335),3735422,2.94,.76)}else{for(let t of iE)e.link(o(.23,t*.23+5.28),o(-.23,-t*.23+5.28),.061,.075,Y.Lamp,0xff2928);e.flare(o(0,5.26,-12.35),0xff3021,2.4,.75)}}}function cE(e,t,n){for(let r of H.tolls)r>=t&&r<n&&sE(e,r)}var lE=new Map,uE=0x9ca5ac,dE=4804182;function fE(e,t,n){let r=e[0][0],i=r>8750&&r<9800?14:2.55,a=vn(r),o,s=0;for(let c=0;c<e.length;c++){let[l,u]=e[c],d=c*11,f=u+ca(l),p=n;if(p===void 0){if(d<33)continue;let n=ua(l)+.8+t*.5;f=Math.max(f,n);let o=z(47,Math.min(390,e.length*11),d);p=vn(l)+(i-vn(l))*o,r>8800&&r<9900&&(p=a+(i-a)*o)}let m=V(l,f),h=[m.x,p,m.z];if(o){let e=(s+l)*.5,r=Math.floor(e/H.segment),i=lE.get(r);i||lE.set(r,i=[]);let a=f>ua(l)+t*.5+3||f<-45,u=a&&c%5==0&&p>4,d=a&&c%4==0;i.push({a:o,b:h,station:e,width:t,pier:u,light:d,rail:p>3.1||n===void 0})}o=h,s=l}}for(let[,e,t]of Ss.ramps)fE(t,e*3.6+1.85);for(let[,e,t,n]of Ss.crossings)fE(n,e,t);function pE(e,{a:t,b:n,station:r,width:i,pier:a,light:o,rail:s}){let c=n[0]-t[0],l=n[2]-t[2],u=Math.hypot(c,l);if(u<.2)return;let d=(e,t,n)=>[e[0]-l*t/u,e[1]+n,e[2]+c*t/u],f=(i,a,o,s,c,l,u=.23)=>{e.worldLink(d(t,i,a),d(n,i,a),o,s,c,l,u,r)};f(0,-.52,i,.94,Y.Concrete,uE,.66),f(0,-.02,i-.32,.1,Y.Concrete,5462368,.5);for(let e of[-1,1]){let t=(i*.5-.16)*e;f(t-e*.56,.048,.12,.021,Y.Reflector,0xe6e1d5),s&&(f(t,.31,.32,.72,Y.Barrier,0xb7babe),f(t,.89,.126,.154,Y.Rail,uE),f(t-e*.81,-1.12,1.1,.64,Y.Steel,6714240))}if(a){let n=t[1]-1.47;e.worldBox(t[0],n*.5,t[2],2.65,n+1.3,2.4,Y.Concrete,uE,0,0,0,0,r),e.worldLink(d(t,-i*.44,-1.91),d(t,i*.44,-1.91),1.79,1,Y.Concrete,uE,.03,r)}if(o){let n=i*.5-.24;e.worldLink(d(t,n,.49),d(t,n,7.88),.12,.12,Y.Steel,uE,.015,r),e.worldLink(d(t,n,7.83),d(t,n-2.6,8.35),.11,.1,Y.Steel,uE,.015,r),e.worldLink(d(t,n-1.82,8.25),d(t,n-2.99,8.27),.43,.14,Y.Lamp,0xffd5a1,.01,r),e.worldFlare(d(t,n-2.34,8.14),0xffcf98,7,.82)}}function mE(e,t,n,r){let i=vn(t)+6.52,a=(e,n,a=0)=>{let o=t+a+e*r;return[e,i+n-vn(o),o]},o=(t,n,r,i,o,s)=>{e.link(a(-56,n,t),a(31,n,t),r,i,o,s)};o(0,.1,n,1.17,Y.Concrete,0xa9aeb5);for(let e=-n*.5+.76;e<n*.5;e+=1.55)o(e,-.58,.65,.38,Y.Steel,6385015);for(let t of[-1,1]){let r=t*n*.5;o(r,.86,.33,.41,Y.Concrete,uE),o(r,.19,.157,.18,Y.Steel,dE),o(r,-.3,.148,.073,Y.LightGuide,0xe6cf9e);for(let e of[1.37,1.85])o(r,e,.11,.08,Y.Steel,uE);for(let t=-54;t<30;t+=2)e.link(a(t,.98,r),a(t,1.87,r),.075,.075,Y.Steel,uE)}for(let r of[-40.5,e6(t)*.5-.16,20.5]){let o=i-vn(t);e.box(a(r,-o*.5-.8),1.42,o+.4,n*.77,Y.Concrete,uE),e.link(a(r,-1.1,-n*.49),a(r,-1.1,n*.49),2.32,1.11,Y.Concrete,uE)}for(let t=-n*.5+1.6;t<n*.5;t+=7)for(let n of[-6.5,6.5])e.link(a(n,-.85,t-.94),a(n,-.85,t+.94),.29,.076,Y.Lamp,0xffd7a3),e.flare(a(n,-.94,t),0xffd9a8,3.8,.4)}function hE(e,t){if(t>=7800&&t<11600||t>=12636&&t<13272||t>=18144&&t<18732)return;let n=ua(t)-H.left,r=H.left+n/2,i=vn(t);if(e.link([r,-.55,t],[r,-.55,t+12],n+.56,.93,Y.Concrete,8883864,.43),i<5.6||t%60||t>=14640&&t<17580||t>19575&&t<19652)return;let a=t>=7640&&t<7800?5.8:r;e.box([a,-i*.5-1.6,t],3.7,i,3.1,Y.Concrete,uE),e.box([r,-2.16,t],n-.39,1.47,3.1,Y.Concrete,uE);for(let i of[-1,1])e.link([a,-4.98,t],[r+i*.37*n,-2.38,t],2.96,1.67,Y.Concrete,uE),e.box([r+i*.32*n,-1.25,t],2.21,.61,2.35,Y.Steel,dE)}function gE(e,t,n){let r=lE.get(t/H.segment);if(r)for(let t of r)pE(e,t);for(let[r,i,a]of H.cutCrossings)r>=t&&r<n&&mE(e,r,i,a);for(let r=t;r<n;r+=12)hE(e,r)}var _E={city:[`ВАСИЛЬЕВСКИЙ о-в`,`КАД-СЕВЕР`],port:[`наб. ОБВОДНОГО кан.`,`ВАСИЛЬЕВСКИЙ о-в`],island:[`наб. МАКАРОВА`,`КАД-СЕВЕР`],north:[`БОГАТЫРСКИЙ пр.`,`КАД-СЕВЕР`],ring:[`КАД-СЕВЕР`,`СКАНДИНАВИЯ`],forest:[`СКАНДИНАВИЯ`,`БЕЛООСТРОВ`],finish:[`СКАНДИНАВИЯ`,`ВЫБОРГ`]},vE={port:{at:2422,to:[`АВТОМОБИЛЬНАЯ ул.`,`3-й и 4-й р-ны ПОРТА`],ahead:`port`,distances:[1e3,250],bend:`loop`},blago:{at:4512,to:[`БЛАГОДАТНАЯ ул.`,`КУБИНСКАЯ ул.`],ahead:`port`,distances:[1e3,250]},vitebsk:{at:5114,to:[`ШМСД`,`ВИТЕБСКИЙ пр.`],ahead:`port`,distances:[500,100]},obvodny:{at:8860,to:[`наб. р. ЕКАТЕРИНГОФКИ`,`наб. ОБВОДНОГО кан.`],ahead:`city`,distances:[1e3,300]},skipper:{at:14305,to:[`ШКИПЕРСКИЙ проток`,`пр. КРУЗЕНШТЕРНА`],ahead:`island`,distances:[900,250],bend:`loop`},makarov:{at:17296,to:[`наб. МАКАРОВА`,`МОРСКАЯ наб.`],ahead:`north`,distances:[1800,500,150]},bogatyr:{at:H.laneDrops[0],to:[`БОГАТЫРСКИЙ пр.`,`ПЛАНЕРНАЯ ул.`],ahead:`ring`,distances:[1500,600,250]},shuvalov:{at:24510,to:[`ШУВАЛОВСКИЙ пр.`,`КАМЫШОВАЯ ул.`],ahead:`ring`,distances:[800,200]},east:{at:31051,to:[`КОМЕНДАНТСКИЙ пр.`,`ВЫБОРГСКОЕ ш.`],ahead:`forest`,distances:[1200,150],kad:!0},west:{at:31563,to:[`ЛЕВАШОВСКОЕ ш.`,`ПРИМОРСКОЕ ш.`],ahead:`forest`,distances:[400,150],bend:`loop`,kad:!0},newRoad:{at:H.laneDrops[1],to:[`НОВОЕ ш.`,`БЕЛООСТРОВСКОЕ ш.`],ahead:`finish`,distances:[1e3,150]},beloostrov:{at:Math.round(H.length),to:[`БЕЛООСТРОВ`,`ЗЕЛЕНОГОРСК`],ahead:`finish`,distances:[1500,250],bend:`fork`}},yE=Object.entries(vE),bE=(e,t)=>`exit-${e}-${t}`,xE={port:[vE.port.to[0],vE.port.at],obvodny:[vE.obvodny.to[1],vE.obvodny.at],skipper:[vE.skipper.to[0],vE.skipper.at],ring:[`КАД-СЕВЕР`,vE.east.at],bogatyr:[vE.bogatyr.to[0],vE.bogatyr.at],newRoad:[vE.newRoad.to[0],vE.newRoad.at],coast:[vE.beloostrov.to[0],vE.beloostrov.at],scandinavia:[_E.finish[0],vE.beloostrov.at]},SE=[[59,xE.port,xE.obvodny,xE.ring],[6356,xE.obvodny,xE.skipper,xE.ring],[20145,xE.bogatyr,xE.ring,xE.scandinavia],[26300,xE.ring,xE.newRoad,xE.scandinavia],[33711,xE.newRoad,xE.coast,xE.scandinavia]],CE=[696,1605,2540,3461,4675,5672,6685,7668,8671],wE=[35601,36598,37601,38603,39600,40603],TE=Array.from({length:45},(e,t)=>CE[t]??wE[t-35]??(t>40?40603+(t-40)*1e3:Math.round(8671+26930*(t-8)/27))),EE={" ":[4.1,``],".":[2.4,`M1.2 11.7V14`],"-":[6.8,`M.4 7H6.4`],0:[9.4,`M1.1 4.7V9.3Q1.1 13 4.7 13Q8.3 13 8.3 9.3V4.7Q8.3 1 4.7 1Q1.1 1 1.1 4.7Z`],1:[6.2,`M.8 4.6L4.8 1V14`],2:[9.6,`M1.1 4.8Q1.1 1 4.9 1Q8.4 1 8.4 4.1Q8.4 5.8 6.4 7.5L1 12.9H9.2`],3:[9.6,`M1.3 4Q1.6 1 4.8 1Q8.1 1 8.1 3.9Q8.1 6.7 5.1 6.7H3.5M5 6.7Q8.5 6.7 8.5 9.7Q8.5 13 4.8 13Q1.6 13 1 9.9`],4:[10.1,`M7.4 14V.8L1 9.9H10`],5:[9.7,`M8.8 1.1H2.1L1.7 6.6Q3 5.4 5.1 5.4Q8.5 5.4 8.5 9.2Q8.5 13 4.7 13Q1.8 13 1 10.2`],6:[9.8,`M8.2 3.4Q7.5 1 5.3 1Q1.2 1 1.2 7.8V9Q1.2 13 4.9 13Q8.6 13 8.6 9Q8.6 5.5 5.1 5.5Q1.2 5.5 1.2 9.2`],7:[9.4,`M.2 1.1H8.5L3.1 13.8`],8:[9.7,`M4.85 6.7C.6 6.7.6 1 4.85 1C9.1 1 9.1 6.7 4.85 6.7C0 6.7 0 13 4.85 13C9.7 13 9.7 6.7 4.85 6.7Z`],9:[9.8,`M1.6 10.6Q2.3 13 4.5 13Q8.6 13 8.6 6.2V5Q8.6 1 4.9 1Q1.2 1 1.2 5Q1.2 8.5 4.7 8.5Q8.6 8.5 8.6 4.8`],A:[10.8,`M1.1 14L5.1 1H5.7L9.7 14M2.4 9.6H8.4`],B:[9.8,`M1.2 7H5.2Q8.2 7 8.2 4Q8.2 1.1 5.2 1.1H1.2V12.9H5.5Q8.7 12.9 8.7 10Q8.7 7 5.2 7`],C:[10.2,`M9.1 4.9Q8.7 1 5.3 1Q1.1 1 1.1 6V8Q1.1 13 5.3 13Q8.9 13 9.1 9.2`],D:[10.2,`M1.2 12.9V1.1H4.4Q9 1.1 9 6V8Q9 12.9 4.4 12.9Z`],E:[9,`M8.7 1.1H1.2V12.9H8.9M1.2 6.8H7.8`],F:[9,`M8.8 1.1H1.2V14M1.2 6.9H7.8`],G:[10.4,`M9.1 4.5Q8.5 1 5.3 1Q1.1 1 1.1 6V8Q1.1 13 5.2 13Q9.1 13 9.1 9V7.4H5.2`],H:[10.3,`M1.2 0V14M9.1 0V14M1.2 6.8H9.1`],I:[2.5,`M1.25 0V14`],J:[8.9,`M7.6 0V9.6Q7.6 13 4.5 13Q1.1 13 1.1 9.3`],K:[10,`M1.2 0V14M1.3 8L9.1 .4M4.5 5L9.3 13.7`],L:[8.5,`M1.2 0V12.9H8.3`],M:[12.7,`M1.2 14V1L6.35 10.4L11.5 1V14`],N:[10.5,`M1.2 14V1L9.3 13V0`],O:[10.7,`M1.1 6V8Q1.1 13 5.35 13Q9.6 13 9.6 8V6Q9.6 1 5.35 1Q1.1 1 1.1 6Z`],P:[9.6,`M1.2 14V1.1H5Q8.5 1.1 8.5 4.6Q8.5 8.1 5 8.1H1.2`],R:[10,`M1.2 14V1.1H5.1Q8.7 1.1 8.7 4.6Q8.7 8 5.1 8H1.2M5 8L9 13.6`],S:[9.6,`M8.4 4.3Q8.1 1 4.7 1Q1.3 1 1.3 4C1.3 8 8.5 5.9 8.5 10Q8.5 13 4.9 13Q1.3 13 1.1 9.4`],T:[9.8,`M0 1.1H9.8M4.9 1.1V14`],U:[10.3,`M1.2 0V9Q1.2 13 5.15 13Q9.1 13 9.1 9V0`],V:[10.4,`M1.1 0L5.2 13L9.3 0`],W:[15,`M1.1 0L3.9 13L7.5 2L11.1 13L13.9 0`],X:[10.3,`M1 .5L9.3 13.5M1 13.5L9.3 .5`],Y:[10.1,`M1 .4L5.05 7.4L9.1 .4M5.05 7.4V14`],Z:[9.8,`M.8 1.1H8.7L1 12.9H9.2`],Б:[9.6,`M8.5 1.1H1.2V12.9H5Q8.5 12.9 8.5 9.4Q8.5 5.9 5 5.9H1.2`],Г:[8.5,`M1.2 14V1.1H8.5`],Д:[12.5,`M1.1 16.3V12.9H11.4V16.3M2.1 12.9Q3.8 8.2 3.8 1.1H9.4V12.9`],Ё:[9,`M8.7 1.1H1.2V12.9H8.9M1.2 6.8H7.8M2.2 -1.6V-3.6M7 -1.6V-3.6`],Ж:[15.6,`M1 .4L5.5 6.8L1 13.6M14.6 .4L10.1 6.8L14.6 13.6M5.5 6.8H10.1M7.8 0V14`],И:[10.5,`M1.2 0V13L9.3 1V14`],Й:[10.5,`M1.2 0V13L9.3 1V14M2.6 -3.4Q5.25 -.6 7.9 -3.4`],Л:[11.1,`M.1 13Q3.6 13 3.6 1.1H9.9V14`],П:[10.3,`M1.2 14V1.1H9.1V14`],У:[10.3,`M1 .4L5.45 9.1M9.3 .3L4.6 11Q3.5 13.8 1 12.9`],Ф:[14.5,`M7.25 0V14M7.25 2.7C-1 2.7 -1 11.3 7.25 11.3C15.5 11.3 15.5 2.7 7.25 2.7Z`],Ц:[12,`M1.2 0V12.9H10.9V16.3M9 0V12.9`],Ч:[10.2,`M1.2 0V4.3Q1.2 9.6 9 6.6M9 0V14`],Ш:[14.3,`M1.2 0V12.9H13.1V0M7.15 0V12.9`],Ы:[13.6,`M1.2 0V12.9H5Q8.5 12.9 8.5 9.4Q8.5 5.9 5 5.9H1.2M12.4 0V14`],Ь:[9.6,`M1.2 0V12.9H5Q8.5 12.9 8.5 9.4Q8.5 5.9 5 5.9H1.2`],Ю:[15.6,`M1.2 0V14M1.2 6.9H5.8M5.8 6V8Q5.8 13 10.1 13Q14.5 13 14.5 8V6Q14.5 1 10.1 1Q5.8 1 5.8 6Z`],Я:[10,`M8.8 14V1.1H4.9Q1.3 1.1 1.3 4.6Q1.3 8 4.9 8H8.8M5.5 8L1.1 13.6`]},eD={А:`A`,В:`B`,Е:`E`,З:`3`,К:`K`,М:`M`,Н:`H`,О:`O`,Р:`P`,С:`C`,Т:`T`,Х:`X`};function Z(e,t,n,r,i,a,o,s=2.15,c=2.23,l=`center`){let u=Array.from(t,e=>{let t=e.toUpperCase(),[n,r]=EE[eD[t]??t],i=e===t?1:.73;return{width:n*i,d:r,size:i}}),d=u.reduce((e,t)=>e+t.width+s,-s),f=Math.min(a/14,o/d);e.save(),e.translate(r-d*f*(l===`left`?0:l===`right`?1:.5),i-a*.5),e.scale(f,a/14),e.lineWidth=c,e.lineJoin=`round`,e.strokeStyle=n;for(let{d:t,size:n,width:r}of u)e.save(),e.translate(0,14*(1-n)),e.scale(n,n),e.stroke(new Path2D(t)),e.restore(),e.translate(r+s,0);e.restore()}var tD=`#00764e`,nD=`#104fa5`,Q=`#f6f7ee`,rD=`#0c1318`,iD=`#ed2824`,aD=`#ffac2d`,oD=`#0b1014`;function sD(e,t,n,r,i,a,o,s,c=3){e.beginPath(),e.roundRect(t,n,r,i,a),e.fillStyle=o,e.fill(),s&&(e.strokeStyle=s,e.lineWidth=c,e.stroke())}function cD(e,t,n){e.fillStyle=n,e.fill(new Path2D(t))}function lD(e,t,n,r=tD){sD(e,0,0,t,n,7,`#a4a9a4`),sD(e,2,2,t-4,n-4,9,r),sD(e,8,8,t-16,n-16,15,r,Q,5.6)}function uD(e,t,n,r,i=Q,a=0){e.save(),e.translate(t,n),e.rotate(a),e.scale(r/100,r/100),cD(e,`M-6 50V-17L-23 -7V-19L0 -50L23 -19V-7L6 -17V50Z`,i),e.restore()}function dD(e,t,n,r,i=nD){sD(e,t-64,n-32,128,64,7,i,Q,3),Z(e,r,Q,t,n,40,107,1.9)}function fD(e,t){let[n,r]=_E[t];lD(e,720,240),uD(e,70,120,164);let i=t===`city`||t===`north`||t===`island`||t===`port`,a=t===`ring`?`А-118`:i?``:`Е18`,o=i&&t!==`port`?`А-118`:t===`ring`?`Е18`:``;a&&dD(e,193,71,a,a===`Е18`?tD:nD),o&&dD(e,193,172,o,o===`Е18`?tD:nD);let s=a?277:133,c=o?277:133;Z(e,n,Q,(s+682)/2,72,65,682-s),Z(e,r,Q,(c+682)/2,172,57,682-c)}function pD(e,t,n){let r=vE[t],[i,a]=r.to,o=`kad`in r,s=n<=300,c=`bend`in r&&r.bend===`loop`?430:452,l=24+c/2;lD(e,616,240),o?(dD(e,99,62,`А-118`),Z(e,`КАД`,Q,244,62,54,132),Z(e,n+` м`,Q,392,62,36,117),t===`west`&&sD(e,27,105,c-2,49,6,nD,Q,2),Z(e,i,Q,l,130,39,c-30,2,2.1),Z(e,a,Q,l,190,41,c-22)):(s&&t!==`vitebsk`&&t!==`beloostrov`?Z(e,i,Q,l,87,i.length>16?54:64,c-3,1.97,2.41):(Z(e,i,Q,l,58,51,c-4,2.06,2.31),Z(e,a,Q,l,127,43,c-8,2.06)),Z(e,n+` м`,Q,l,193,44,248)),function(e,t){t===`loop`?cD(e,`M526 207V113Q526 67 560 67Q596 67 596 104Q596 142 554 142H503L517 158H505L473 133L505 108H517L503 123H554Q577 123 577 104Q577 86 560 86Q544 86 544 113V207Z`,Q):t===`fork`?uD(e,542,119,150,Q,.54):cD(e,`M499 205V158Q499 124 526 97L544 79L514 81L529 65L587 44L567 103L549 121L552 94L539 109Q519 130 519 159V205Z`,Q)}(e,`bend`in r?r.bend:void 0)}function mD(e,t,n){sD(e,0,0,768,168,4,`#59636a`),sD(e,4,4,760,160,1,`#0c1012`,`#232b2e`,5),Z(e,t,aD,384,50,45,710,2.7,2.05),Z(e,n,aD,384,117,47,710,2.7,2.05)}function hD(e,t,n=!1){n&&sD(e,0,0,192,192,7,oD,`#414b52`,6);function r(t,n){e.beginPath(),e.arc(96,96,t,0,Math.PI*2),e.fillStyle=n,e.fill()}n||r(96,`#aab3b4`),r(n?87:93,iD),r(n?73:76,n?oD:Q),Z(e,``+t,n?Q:rD,96,96,n?83:78,t>99?127:115,n?2.16:1.75,n?2.06:2.35)}function gD(e,t=!1){sD(e,0,0,192,192,7,`#091112`,`#444950`,6),t?cD(e,`M164 14H135L46 104V52L16 82V176H110L140 146H88L178 57V14Z`,`#ffe339`):cD(e,`M80 32H112V116L159 83V122L96 163L33 122V83L80 116Z`,`#4ffe48`)}function _D(e,t){return[448,130,n=>{lD(n,448,130,nD),Z(n,e,Q,224,43,38,406),Z(n,t,Q,224,94,31,406)}]}function vD(e,t){lD(e,160,114,nD),Z(e,``+t,Q,80,57,65,112)}function yD(e,t){lD(e,616,240);let[n,...r]=SE[t];for(let[t,[i,a]]of r.entries()){let r=55+t*65;Z(e,i,Q,32,r,42,452,2,2.2,`left`),Z(e,String(Math.round((a-n)/1e3)),Q,581,r,42,73,2,2.2,`right`)}}var bD={interchange:[1e3,390,function(e){lD(e,1e3,390),cD(e,`M482 367V107L464 121V106L491 68L518 106V121L500 107V367ZM499 299Q500 242 572 242V224L618 251L572 278V260Q516 260 500 322Z`,Q),cD(e,`M499 162Q513 97 559 97C629 97 629 200 559 200H442V220L392 190L442 162V182H559C604 182 604 115 559 115Q518 115 500 179Z`,Q),dD(e,376,53,`Е18`,tD),Z(e,`СКАНДИНАВИЯ`,Q,732,53,43,398),sD(e,26,92,345,53,4,nD,Q,2),Z(e,`ЛЕВАШОВСКОЕ ш.`,Q,199,119,34,315),Z(e,`КАД`,Q,198,193,52,170),Z(e,`ПРИМОРСКОЕ ш.`,Q,198,253,38,330),Z(e,`КАД`,Q,794,181,52,159),Z(e,`КОМЕНДАНТСКИЙ пр.`,Q,796,246,39,340),Z(e,`ВЫБОРГСКОЕ ш.`,Q,796,307,37,335),Z(e,`300 м`,Q,390,339,39,135)}],dipped:[768,168,e=>mD(e,`ТОННЕЛЬ  200 м`,`БЛИЖНИЙ СВЕТ`)],spacing:[768,168,e=>mD(e,`СОБЛЮДАЙТЕ`,`ДИСТАНЦИЮ`)],rain:[768,168,e=>mD(e,`ВНИМАНИЕ`,`МОКРАЯ ДОРОГА`)],payment:[768,168,e=>mD(e,`ПУНКТ ОПЛАТЫ`,`500 м`)],speed40:[192,192,e=>hD(e,40)],speed60:[192,192,e=>hD(e,60)],speed80:[192,192,e=>hD(e,80)],speed90:[192,192,e=>hD(e,90)],speed100:[192,192,e=>hD(e,100)],speed110:[192,192,e=>hD(e,110)],led90:[192,192,e=>hD(e,90,!0)],led110:[192,192,e=>hD(e,110,!0)],open:[192,192,e=>gD(e)],taper:[192,192,e=>gD(e,!0)],down:[192,90,function(e){sD(e,0,0,192,90,4,Q,rD,4),cD(e,`M80 4H112V47L169 20V43L96 85L23 43V20L80 47Z`,rD)}],straight:[192,192,e=>{lD(e,192,192,nD),uD(e,96,96,132)}],fork:[192,192,e=>{lD(e,192,192,nD),cD(e,`M44 162V115Q44 90 61 74L90 47L66 48L85 30L148 23L130 80L109 96L113 69L83 97Q73 106 73 120V162Z`,Q)}],merge:[192,192,function(e){lD(e,192,192,nD),uD(e,55,96,125),cD(e,`M141 159V133Q141 120 132 112L99 80V98L87 86L86 49L123 57L136 70L113 67L145 101Q157 112 157 133V159Z`,Q)}],tunnel:[192,192,function(e){lD(e,192,192,nD),sD(e,21,21,150,150,2,Q),cD(e,`M31 146V98A65 65 0 0 1 161 98V146H144V98A48 48 0 0 0 48 98V146Z`,rD),cD(e,`M55 146V99A41 41 0 0 1 137 99V146H118L105 105H100L106 146H86L92 105H87L74 146Z`,rD)}],motorway:[160,240,function(e){lD(e,160,240),cD(e,`M23 214L63 26H70L56 214ZM137 214L97 26H90L104 214ZM16 102H144V120H16ZM23 120H31V145H23ZM129 120H137V145H129Z`,Q),e.fillStyle=tD,e.fillRect(38,120,84,5)}],transponder:[240,200,function(e){sD(e,0,0,240,200,7,`#029f86`,rD,9),cD(e,`M44 145V118L54 105L41 99V91H61L73 76Q82 68 119 68Q145 68 153 76L166 91H185V99L172 105L182 118V145H174V171Q174 179 158 179H152V151H73V171Q73 179 56 179H51V145Z`,rD),cD(e,`M68 104L82 82Q113 73 145 82L157 104ZM56 114Q76 115 79 127H59ZM170 114Q150 115 147 127H167ZM88 141H138V151H88Z`,`#06ad94`),e.lineWidth=7,e.strokeStyle=rD;for(let t of[26,44,62])e.beginPath(),e.arc(146,81,t,-Math.PI*.5,-.05),e.stroke()}],cash:[294,200,function(e){sD(e,0,0,294,200,7,`#ffb515`,rD,9),cD(e,`M20 32H68V94H20ZM74 32H129Q139 32 148 45L165 69L147 81L140 69Q143 96 129 98L109 72L103 74L115 91L102 100L87 77Q76 68 74 61Z`,rD),cD(e,`M76 78L133 51L210 121L158 175ZM108 80L154 158L183 129L130 65Z`,rD),e.save(),e.translate(142,111),e.rotate(-.64),sD(e,-29,-51,58,102,2,`#ffb515`,rD,5),e.strokeStyle=rD,e.lineWidth=5,e.beginPath(),e.arc(0,0,15,0,Math.PI*2),e.stroke(),e.restore(),e.fillStyle=rD;for(let[t,n,r]of[[52,156,.22],[68,134,.35]])e.beginPath(),e.ellipse(t,n,36,19,r,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(t,n-4,29,12,r,0,Math.PI*2),e.fillStyle=`#ffb515`,e.fill(),e.fillStyle=rD;uD(e,240,96,83,rD,.74)}],ekaterin:[448,130,e=>{lD(e,448,130,nD),Z(e,`р. ЕКАТЕРИНГОФКА`,Q,224,65,52,401)}],ship:_D(`КОРАБЕЛЬНЫЙ`,`ФАРВАТЕР`),petro:_D(`ПЕТРОВСКИЙ`,`ФАРВАТЕР`),smolenka:_D(`р. СМОЛЕНКА`,`SMOLENKA`),kamenka:_D(`р. КАМЕНКА`,`KAMENKA`),black:_D(`р. ЧЁРНАЯ`,`CHYORNAYA`),sestra:_D(`р. СЕСТРА`,`SESTRA`)};function xD(){let e=2048,t=[];function n(e,[n,r,i],a){t.push({name:e,w:Math.ceil(n*a),h:Math.ceil(r*a),draw:i,scale:a})}for(let e of Object.keys(bD))n(e,bD[e],.68);for(let e of Object.keys(_E))n(e,[720,240,t=>fD(t,e)],.65);for(let[e,t]of yE)for(let r of t.distances)n(bE(e,r),[616,240,t=>pD(t,e,r)],.65);for(let e of TE.keys())n(`km${e}`,[160,114,t=>vD(t,e)],.43);for(let e of SE.keys())n(`list${e}`,[616,240,t=>yD(t,e)],.52);t.sort((e,t)=>t.h-e.h||t.w-e.w);let r=document.createElement(`canvas`);r.width=r.height=e*Co;let i=r.getContext(`2d`,{alpha:!1});i.scale(Co,Co),i.fillStyle=`#19242a`,i.fillRect(0,0,e,e);let a={},o=[],s=0;for(let{name:n,w:r,h:c,draw:l,scale:u}of t){let t=o.find(t=>c<=t.h&&t.x+r+8<=e);if(!t&&(t={x:0,y:s,h:c},o.push(t),(s+=c+8)>e))throw Error(`Sign atlas overflow at `+n);let d=t.x+4,f=t.y+4;t.x+=r+8,i.save(),i.translate(d,f),i.scale(u,u),l(i),i.restore(),a[n]=new D((d+.5)/e,1-(f+c-.5)/e,(r-1)/e,(c-1)/e)}let c=new bt(r);return c.name=`ЗСД · дорожные указатели`,c.colorSpace=ot,c.anisotropy=4,{texture:To(c),rects:a}}var SD=function(e){return e[e.Zinc=0]=`Zinc`,e[e.Concrete=1]=`Concrete`,e[e.Lamp=2]=`Lamp`,e}({}),CD=function(e){return e[e.Reflective=0]=`Reflective`,e[e.Circle=1]=`Circle`,e[e.Illuminated=2]=`Illuminated`,e[e.Matrix=3]=`Matrix`,e[e.Signal=4]=`Signal`,e}({}),wD=`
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
`,TD=n3+`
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
`,ED=`
  gl_FragColor=vec4(fogged(rgb,length(cameraPosition-vWorld)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function eO(e){return new k({uniforms:{...e.uniforms},vertexShader:wD+`
      varying vec3 tint;
      void main(){projectSign();tint=instanceColor;}`,fragmentShader:TD+`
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
        ${ED}
      }`})}function tO(e,t){return new k({side:2,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-1,uniforms:{...e.uniforms,atlas:{value:t}},vertexShader:wD+`
      attribute vec4 sheet;
      varying vec4 vSheet;
      void main(){projectSign();vSheet=sheet;}`,fragmentShader:TD+`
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
        ${ED}
      }`})}var nO=0x9ca7ad,rO=0xb9c2c8,$=7897994,iO=4410709,aO=1280,oO=48,sO=new T(0,0,1),cO=e=>new O(new Float32Array(e*4),4).setUsage(rt),lO=class{group=new se;atlas=xD();boxes;signs;boxesInfo=cO(aO);signsInfo=cO(oO);uvRect=cO(oO);basis=new A;matrix=new A;point=new T;scale=new T;rotation=new ce;euler=new y;color=new j;s=0;left=0;right=0;lanes=4;constructor(e){this.group.name=`ЗСД · порталы и знаки`;let t=new vt;t.setAttribute(`info`,this.boxesInfo),this.boxes=new ge(t,eO(e),aO),this.boxes.setColorAt(0,this.color),this.boxes.instanceColor.setUsage(rt),this.boxes.name=`Опоры и фермы`;let n=new ee;n.setAttribute(`info`,this.signsInfo),n.setAttribute(`sheet`,this.uvRect),this.signs=new ge(n,tO(e,this.atlas.texture),oO),this.signs.name=`Лицевые панели`;for(let e of[this.boxes,this.signs])e.instanceMatrix.setUsage(rt),e.count=0,this.group.add(e)}clear(){this.signs.count=this.boxes.count=0}finish(){for(let e of[this.boxes,this.signs])e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere();this.boxes.instanceColor.needsUpdate=!0,this.boxesInfo.needsUpdate=this.signsInfo.needsUpdate=this.uvRect.needsUpdate=!0}dispose(){this.group.removeFromParent();for(let e of[this.boxes,this.signs])e.dispose(),e.geometry.dispose(),e.material.dispose();this.atlas.texture.dispose()}station(e){let t=V(e);this.basis.makeRotationY(-t.yaw).setPosition(t.x,t.y,t.z),this.s=e,this.left=Tr(e)-.5,this.right=ua(e)+.5,this.lanes=Tn(e)}box(e,t,n,r,i,a,o=nO,s=0,c=0,l=SD.Zinc){let u=this.boxes.count++;if(u>=aO)throw Error(`Road sign structure capacity exceeded`);c?this.rotation.setFromEuler(this.euler.set(c,0,s)):this.rotation.setFromAxisAngle(sO,s),this.matrix.compose(this.point.set(e,t,n),this.rotation,this.scale.set(r,i,a)),this.boxes.setMatrixAt(u,this.matrix.premultiply(this.basis)),this.boxes.setColorAt(u,this.color.setHex(o)),this.boxesInfo.setXYZW(u,this.s,e,t,l)}face(e,t,n,r,i,a,o){let s=this.signs.count++;if(s>=oO)throw Error(`Road sign panel capacity exceeded`);this.matrix.makeScale(i,a,1).setPosition(t,n,r),this.signs.setMatrixAt(s,this.matrix.premultiply(this.basis)),this.signsInfo.setXYZW(s,this.s,t,n,o);let c=this.atlas.rects[e];this.uvRect.setXYZW(s,c.x,c.y,c.z,c.w)}pier(e,t){this.box(e,.65,0,.7,1.3,1.46,0xa39e94,0,0,SD.Concrete),this.box(e,1.32,0,.66,.08,1.39,iO);for(let n of[-.42,.42]){this.box(e,1.4,n,.47,.12,.49,$),this.box(e,(t+1.45)/2,n,.24,t-1.45,.24,rO);for(let t of[-.18,.18])this.box(e+t,1.48,n,.055,.09,.072,iO)}let n=(t-1.52)/4;for(let t=0;t<4;t++){let r=1.5+n*t;this.box(e,r,0,.153,.12,.85,$),this.box(e,r+n*.5,0,.105,Math.hypot(n,.82),.083,nO,0,(t%2?1:-1)*Math.atan2(.82,n))}this.box(e,t,0,.3,.108,1.16,$)}truss(e,t=!1,n=!1){let r=e+(n?.87:1.28),i=this.right,a=t?i-8.28:this.left;t||this.pier(a,r),this.pier(i,r);let o=Math.ceil((i-a)/1.57),s=(i-a)/o,c=Math.hypot(r-e,s),l=Math.atan2(r-e,s);for(let t of[-.42,.42]){this.box((a+i)*.5,e,t,i-a+.34,.15,.15,$),this.box((a+i)*.5,r,t,i-a+.34,.13,.14,rO);for(let n=0;n<o;n++)this.box(a+s*(n+.5),(e+r)*.5,t,c,.09,.09,nO,(n%2?-1:1)*l),n>0&&n%2==0&&this.box(a+s*n,(e+r)*.5,t,.076,r-e,.089,$)}for(let t=0;t<=o;t+=2){let n=a+s*t;this.box(n,r,0,.1,.118,.89,nO),this.box(n,e,0,.1,.116,.89,$)}if(t&&this.box(a,(r+e)*.5,0,.11,r-e,1.01,$),!n){for(let t of[-.26,.26])this.box(i+.24,(e+2.55)/2,t,.046,e-.5,.055,nO);for(let t=1.86;t<e+.7;t+=.32)this.box(i+.23,t,0,.043,.031,.54,rO);for(let t of[2.4,e-.13])this.box(i+.174,t,0,.2,.08,.8,$);this.box((a+i)*.5,e-.03,-.33,i-a,.095,1.01,iO),this.box((a+i)*.5,e+.05,-.86,i-a,.185,.054,$);for(let t of[.58,1.1])this.box((a+i)*.5,e+t,-.86,i-a,.042,.042,rO);for(let t=0;t<=o;t+=2)this.box(a+s*t,e+.57,-.86,.047,1.14,.047,nO)}}board(e,t,n,r){let i=5.47+r*.5;this.box(t,i,.682,n,r,.115,$),this.face(e,t,i,.754,n,r,CD.Illuminated);for(let e=1;e<=4;e++)this.box(t,i+r*(e*.2-.5),.604,n-.14,.052,.075,rO);for(let e of[-.42,-.25,.25,.42]){let a=t+e*n;if(this.box(a,i,.55,.09,r-.08,.11,nO),Math.abs(e)>.3)continue;let o=i+r*.5;this.box(a,o,.55,.09,.19,.09,$),this.box(a,o+.077,1.06,.067,.067,1.09,iO),this.box(a,o-.026,1.59,1.02,.185,.28,$,0,-.28),this.box(a,o-.116,1.617,.91,.022,.2,0xfff4e3,0,-.28,SD.Lamp)}}portal(e,t){this.truss(5.85);let n=this.right-this.left,r=Math.min(n*.5-.42,10.05),i=(this.left+this.right)*.5,a=Math.max(6.32,r),o=i+(this.lanes>2?-.12:-.29),s=this.lanes>2?3.21:2.6;this.board(e,(i-a+o-.13)/2,a+o-i-.13,s),this.board(t,(i+a+o+.13)/2,a+i-o-.13,s)}cantilever(e){this.truss(5.82,!0),this.board(e,this.right-4.33,7.86,2.88)}interchange(){this.truss(5.89),this.board(`interchange`,(this.left+this.right)/2,11.44,4.45)}display(e,t,n,r,i,a){this.box(t,n,r-.172,i+.064,a+.064,.32,iO),this.box(t,n+a*.5+.013,r+.094,i+.14,.051,.23,$),this.face(e,t,n,r,i,a,a<i*.51?CD.Matrix:CD.Signal)}message(e,t=!1){this.truss(6.17);let n=(this.left+this.right)/2;this.display(e,n,6.91,.854,9.12,2);for(let e of[-3.6,-1.2,1.2,3.6])this.box(n+e,6.91,.51,.15,2.02,.12,$);if(t)for(let e of[-1,1])this.display(`led90`,n+6.25*e,6.91,.854,1.64,1.64)}tunnel(e){e?this.box(.3,5.62,0,17.92,.17,.23,$):this.truss(5.85,!1,!0);for(let t of G)e?(this.box(t,5.52,0,.96,.16,.41,$),this.display(`open`,t,5.09,.164,.76,.76)):this.display(`open`,t,6.26,.854,1.3,1.3)}speeds(e,t=!1){let n=this.right-this.left,r=(this.left+this.right)/2,i=5.55,a=7.95;for(let e of[-1,1]){let t=r+e*n/2;this.pier(t,a);for(let n of[-.42,.42])this.box(t-e*.95,6.75,n,Math.hypot(1.9,2.4000000000000004),.155,.155,rO,-e*Math.atan2(2.4000000000000004,1.9));this.box(t-e*1.35,6.63,-.21,.86,1.6,.6,$),this.box(t-e*1.35,6.63,.105,.76,1.47,.07,rO)}for(let e of[-.42,.42])this.box(r,i,e,n+.27,.192,.197,nO),this.box(r,a,e,n+.27,.159,.178,rO);this.box(r,5.52,-.52,n,.08,1.23,$);for(let e of[.55,1.1])this.box(r,i+e,-1.1,n,.061,.061,nO);let o=this.lanes+Number(ga(this.s)>.95);for(let n=0;n<o;n++){let r=G[0]+n*H.laneWidth;for(let e of[-.82,.82])this.box(r+e,6.77,.41,.095,2.43,.1,rO),this.box(r+e,6.13,-1.1,.052,1.15,.052,nO),this.box(r+e,a,0,.1,.132,.87,$);t&&n>=this.lanes-1?this.display(`taper`,r,6.76,.827,1.44,1.44):(this.display(e===90?`led90`:`led110`,r,7.05,.827,1.47,1.47),this.box(r,5.953,.673,1.24,.586,.09,$),this.face(`down`,r,5.953,.735,1.22,.57,CD.Reflective))}this.camera(this.left+1.12,8.290000000000001,.2)}camera(e,t,n){this.box(e,t-.205,n,.087,.374,.076,iO),this.box(e,t,n,.39,.272,.62,rO,0,.2),this.box(e,t+.122,n+.074,.41,.04,.77,nO,0,.2),this.box(e,t-.058,n+.31,.34,.19,.037,1383207,0,.2),this.box(e-.061,t-.07,n+.34,.131,.126,.039,3556441,0,.2),this.box(e-.061,t-.073,n+.367,.097,.097,.016,593171,0,.2)}directions(){this.truss(5.85,!1,!0);let e=this.lanes+Number(ga(this.s)>.95);for(let t=0;t<e;t++){let n=G[0]+t*H.laneWidth;this.box(n,6.42,.545,1.49,1.49,.084,$),this.face(t===e-1?`fork`:`straight`,n,6.42,.61,1.48,1.48,CD.Reflective)}}reader(){this.truss(5.84,!1,!0);let e=(this.left+this.right)*.5;this.box(e,5.99,-.48,this.right-this.left,.08,.72,iO),this.box(e,6.24,.533,this.right-this.left,.13,.125,$);for(let e=0;e<this.lanes;e++){let t=G[e];this.box(t,6.57,.79,.087,.091,.65,nO),this.box(t,6.455,1.025,.56,.37,.11,iO,0,.62),this.box(t,6.402,1.102,.503,.31,.095,0xf4f3e7,0,.62),this.camera(t-.79,6.069,.895),this.box(t-.79,5.836,.733,.383,.098,.64,nO),this.box(t+.74,6.113,.822,.381,.46,.54,rO,0,.23),this.box(t+.74,6.052,1.094,.316,.38,.045,2758682,0,.23),this.box(t+.74,5.835,.8,.39,.091,.62,$)}this.box(this.right-.72,6.31,.26,.81,1.3,.793,nO),this.box(this.right-.72,6.31,.69,.74,1.195,.089,rO),this.box(this.right-.47,6.31,.757,.052,.224,.042,iO)}payment(e=!1){e||this.truss(5.87,!1,!0);let t=e?6.7:6.55,n=e?0:.727,r=e?1.76:2.118;for(let i=0;i<this.lanes;i++){let a=G[i],o=!e&&i===this.lanes-1,s=e?2.13:o?3.098:2.538;if(!e)for(let e of[-1,1])this.box(a+e*.57,t,.552,.1,2.08,.1,$);this.box(a,t,n-.077,s+.042,r+.042,.11,iO),this.face(o?`cash`:`transponder`,a,t,n,s,r,CD.Reflective)}if(e){let e=G[this.lanes-1]+H.laneWidth*.5+1.1,i=this.s<1e4?6:this.s<36e3?4:3;for(let a=0;a<i;a++){let i=e+4.68*(a+.5);this.box(i,t,n-.077,2.7,r+.042,.11,iO),this.face(`cash`,i,t,n,2.65,r,CD.Reflective)}}}roadside(e,t=1){let n=e.startsWith(`speed`),r=e.startsWith(`km`),i=e===`motorway`,a=!(n||r||i||e===`merge`||e===`tunnel`),o=e===`ship`||e===`petro`,s=o?3.63:a?3.49:r?.78:n?1.26:1.38,c=o?1.32:a?1.01:r?.56:i?2.07:s,l=(t<0?this.left:this.right)-t*(o?.09:.245),u=a?3.48:r?2.24:i?3.28:3.01,d=u+c*.25;this.box(l,d*.5,0,.098,d,.099,rO),this.box(l,.65,0,.195,1.3,.19,$);for(let e of[-.225,.225])this.box(l,u+c*e,.075,s*.73,.055,.062,$);n||this.box(l,u,.129,s,c,.04,$),this.face(e,l,u,.164,s,c,n?CD.Circle:CD.Reflective)}restriction(e){this.roadside(e,-1),this.roadside(e,1)}},[uO,dO]=H.tunnels[0],fO=[[205,e=>e.roadside(`merge`)],[741,e=>e.roadside(`motorway`)],[844,e=>e.restriction(`speed110`)],[1343,e=>e.roadside(`merge`)],[1526,e=>e.reader()],[3409,e=>e.roadside(`merge`)],[3804,e=>e.restriction(`speed100`)],[3915,e=>e.restriction(`speed80`)],[4011,e=>e.restriction(`speed60`)],[4116,e=>e.restriction(`speed40`)],[5280,e=>e.roadside(`motorway`)],[5985,e=>e.roadside(`merge`)],[6099,e=>e.restriction(`speed110`)],[7141,(e,t)=>e.message(t?`rain`:`spacing`)],[8906,e=>e.restriction(`speed90`)],[8960,e=>e.roadside(`ekaterin`)],[9880,e=>e.roadside(`merge`)],[10303,e=>e.speeds(90)],[11508,(e,t)=>e.message(t?`rain`:`spacing`)],[12574,e=>e.roadside(`ship`)],[vE.skipper.at-64,e=>e.directions()],[14784,e=>e.roadside(`merge`)],[15743,e=>e.speeds(90)],[uO-200,e=>e.message(`dipped`,!0)],[uO-127,e=>e.roadside(`smolenka`)],[uO-64,e=>e.roadside(`tunnel`)],[uO-23,e=>e.tunnel(!1)],[uO+66,e=>e.tunnel(!0)],[uO+162,e=>e.tunnel(!0)],[dO-36,e=>e.tunnel(!0)],[vE.makarov.at-76,e=>e.directions()],[H.launch+28,e=>e.roadside(`petro`)],[18045,e=>e.roadside(`merge`)],[19027,e=>e.speeds(90)],[21325,e=>e.restriction(`speed110`)],[21429,e=>e.roadside(`merge`)],[22204,e=>e.speeds(110,!0)],[23569,e=>e.roadside(`merge`)],[vE.shuvalov.at-84,e=>e.directions()],[25880,e=>e.roadside(`merge`)],[27435,e=>e.speeds(110)],[27715,e=>e.roadside(`kamenka`)],[28824,(e,t)=>e.message(t?`rain`:`spacing`)],[29995,e=>e.restriction(`speed100`)],[30083,e=>e.restriction(`speed80`)],[30165,e=>e.restriction(`speed60`)],[30224,e=>e.restriction(`speed40`)],[30649,e=>e.roadside(`motorway`)],[vE.east.at-300,e=>e.interchange()],[32574,e=>e.roadside(`merge`)],[33070,e=>e.speeds(110)],[34942,(e,t)=>e.message(t?`rain`:`spacing`)],[36797,e=>e.roadside(`merge`)],[37523,e=>e.speeds(110)],[37982,e=>e.roadside(`black`)],[40146,e=>e.restriction(`speed100`)],[40236,e=>e.restriction(`speed80`)],[40348,e=>e.restriction(`speed60`)],[40450,e=>e.restriction(`speed40`)],[vE.newRoad.at-83,e=>e.directions()],[40883,e=>e.roadside(`motorway`)],[41671,e=>e.restriction(`speed110`)],[44684,e=>e.roadside(`sestra`)],[vE.beloostrov.at-85,e=>e.directions()]];for(let[e,t]of yE)for(let n of t.distances){let r=bE(e,n),i=n===t.distances[0]||e===`beloostrov`;fO.push([t.at-n,e=>i?e.portal(t.ahead,r):e.cantilever(r)])}for(let e of H.tolls)fO.push([e-500,e=>e.message(`payment`)],[e-151,e=>e.payment()],[e-12.5,e=>e.payment(!0)]);for(let[e,t]of TE.entries())fO.push([t,t=>t.roadside(`km${e}`,-1)]);for(let[e,[t]]of SE.entries())fO.push([t,t=>t.cantilever(`list${e}`)]);var pO=class{air;rig;lower=0;upper=0;wet=!1;constructor(e,t){this.air=t,this.rig=new lO(t),e.add(this.rig.group)}update(e){let t=this.air.uniforms.uWeather.value.y>.36;if(!(e>=this.lower&&e<this.upper&&t===this.wet)){this.wet=t,this.lower=-1/0,this.upper=1/0,this.rig.clear();for(let[n,r]of fO){let i=n-812,a=n+390;e<i?this.upper=Math.min(this.upper,i):e>=a?this.lower=Math.max(this.lower,a):(this.lower=Math.max(this.lower,i),this.upper=Math.min(this.upper,a),this.rig.station(n),r(this.rig,t))}this.rig.finish()}}dispose(){this.rig.dispose()}},mO=(e,t)=>t===1?ua(e):H.left,hO=[-1,1],gO=H.segment/3,_O=class{geo=new at;vertices=new Se(new Float32Array((gO+1)*6),3);coords=new Se(new Float32Array((gO+1)*6),3);mesh;metal;screens;id=NaN;constructor(e,t,n,r,i){this.screens=new _T(e,i);let a=[];for(let e=0;e<gO;e++){let t=e*2;a.push(t,t+1,t+3,t,t+3,t+2)}this.geo.setAttribute(`position`,this.vertices),this.geo.setAttribute(`surface`,this.coords),this.geo.setIndex(a),this.mesh=new mt(this.geo,t),this.mesh.name=`Полотно`,e.add(this.mesh),this.metal=new b7(e,n,r,5400,350)}write(e){if(e===this.id)return;this.id=e;let t=e*H.segment,n=t+H.segment,r=this.metal;for(let e=0;e<=gO;e++){let n=t+e*3;for(let t=0;t<2;t++){let r=t?ua(n)+.11:H.left-.11,i=V(n,r);this.vertices.setXYZ(e*2+t,i.x,i.y,i.z),this.coords.setXYZ(e*2+t,r,n,i.grade)}}this.vertices.needsUpdate=this.coords.needsUpdate=!0,this.geo.computeBoundingSphere(),r.clear();for(let e=t;e<n;e+=6){let t=tr(e+3);t?CT(r,e):wT(r,e);for(let n of hO)w5(r,e,n,!!t),!t&&ei(e,H.lampSpacing)===0&&!Cr(e,2)&&l3(r,e,mO(e,n),n)}this.screens.write(r,t,n),w9(r,t,n),gE(r,t,n),cE(r,t,n),s6(r,t,n),cT(r,t,n),r.finish()}dispose(){this.geo.dispose(),this.metal.dispose(),this.screens.dispose()}},vO=class{air;strips=[];districts=[];parent=new se;signs;panes;count=H.maxSegment-H.minSegment+1;constructor(e,t){this.air=t,this.signs=new pO(e,t),e.add(this.parent)}async load(e){let[t,n]=await Promise.all([l5(e,this.air),e.texture(`world/concrete.ktx2`)]),r=o3(this.air,n),i=s3(this.air);this.panes=gT(this.air,n);for(let e=0;e<this.count;e++)this.strips.push(new _O(this.parent,t,r,i,this.panes));for(let e of oT){let t=new b7(this.parent,r,i,4200,214);sT(t,e),t.finish(),t.boxes.name=`Петербург · `+e,this.districts.push(t)}this.update(H.launch)}select(e){for(let t of this.districts)this.selectBuildings(t,e);for(let t of this.strips)this.selectBuildings(t.metal,e)}selectBuildings({boxes:e},t){e.visible=e.count>0&&t.intersectsBox(e.boundingBox)}update(e){let t=Math.floor(e/H.segment)+H.minSegment;for(let e=t;e<t+this.count;e++)this.strips[ei(e,this.count)].write(e);this.signs.update(e)}dispose(){this.signs.dispose(),this.panes?.dispose();for(let e of this.districts)e.dispose();for(let e of this.strips)e.dispose();let e=this.strips[0];if(e){let t=[e.mesh.material,e.metal.boxes.material,e.metal.lamps.material];for(let e of t){for(let t of Object.values(e.uniforms))t.value instanceof pe&&t.value.dispose();e.dispose()}}this.parent.removeFromParent()}},yO=()=>({s:0,x:0,yaw:0,speed:0,ax:0,ay:0,lateralSpeed:0,yawRate:0,heave:0,pitch:0,roll:0,steeringWheel:0}),bO=()=>({x:0,y:0,z:0,pitch:0,roll:0,yaw:0}),xO=(e,t,n)=>e+(t-e)*n,SO=class{body=yO();head=bO();carBefore=yO();eyeBefore=bO();history=new WeakMap;cars=[];capture(e,t,n){let r=this.carBefore,i=this.eyeBefore;r.s=e.s,r.x=e.x,r.yaw=e.yaw,r.speed=e.speed,r.ax=e.ax,r.ay=e.ay,r.lateralSpeed=e.lateralSpeed,r.yawRate=e.yawRate,r.heave=e.heave,r.pitch=e.pitch,r.roll=e.roll,r.steeringWheel=e.steeringWheel,i.x=t.x,i.y=t.y,i.z=t.z,i.pitch=t.pitch,i.roll=t.roll,i.yaw=t.yaw;for(let e of n){let t=this.history.get(e);!t||t.view.id!==e.id?this.history.set(e,{view:{...e},s:e.s,x:e.x,yaw:e.yaw}):(t.s=e.s,t.x=e.x,t.yaw=e.yaw)}}sample(e,t,n,r){let i=this.carBefore,a=this.eyeBefore,o=this.body,s=this.head;o.s=xO(i.s,e.s,r),o.x=xO(i.x,e.x,r),o.yaw=xO(i.yaw,e.yaw,r),o.speed=xO(i.speed,e.speed,r),o.ax=xO(i.ax,e.ax,r),o.ay=xO(i.ay,e.ay,r),o.lateralSpeed=xO(i.lateralSpeed,e.lateralSpeed,r),o.yawRate=xO(i.yawRate,e.yawRate,r),o.heave=xO(i.heave,e.heave,r),o.pitch=xO(i.pitch,e.pitch,r),o.roll=xO(i.roll,e.roll,r),o.steeringWheel=xO(i.steeringWheel,e.steeringWheel,r),s.x=xO(a.x,t.x,r),s.y=xO(a.y,t.y,r),s.z=xO(a.z,t.z,r),s.pitch=xO(a.pitch,t.pitch,r),s.roll=xO(a.roll,t.roll,r),s.yaw=xO(a.yaw,t.yaw,r),this.cars.length=n.length;for(let e=0;e<n.length;e++){let t=n[e],i=this.history.get(t);if(!i||i.view.id!==t.id){this.cars[e]=t;continue}let a=i.view;a.s=xO(i.s,t.s,r),a.x=xO(i.x,t.x,r),a.yaw=xO(i.yaw,t.yaw,r),a.speed=t.speed,a.brake=t.brake,a.blink=t.blink,a.indicator=t.indicator,a.acceleration=t.acceleration,a.lane=t.lane,a.targetLane=t.targetLane,this.cars[e]=a}return this}},CO=class{retry;element;caption;button;state;online=!0;constructor(e){this.retry=e}show(e){let t=navigator.onLine;if(e===this.state&&t===this.online)return;if(this.state=e,this.online=t,!e){this.element?.remove(),this.element=void 0;return}let{caption:n,button:r}=this.mount();n.textContent=e===`loading`?`Загружаю поток машин…`:t?`Не удалось загрузить поток машин. Проверь подключение к интернету.`:`Нет подключения к интернету. Проверь связь, загрузка повторится сама.`,r.hidden=e!==`failed`}mount(){if(this.element&&this.caption&&this.button)return{caption:this.caption,button:this.button};let e=this.element=document.createElement(`div`);e.id=`fleet`,e.setAttribute(`role`,`status`),e.style.cssText=`position:fixed;left:50%;bottom:max(24px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:14px;padding:10px 14px 10px 18px;border-radius:10px;background:#030508e0;color:#e3e7ed;font-size:13px;letter-spacing:.03em;max-width:min(86vw,520px);z-index:20;pointer-events:auto`;let t=this.caption=document.createElement(`div`),n=this.button=document.createElement(`button`);return n.textContent=`Попробовать ещё раз`,n.style.cssText=`flex:none;min-height:40px;padding:8px 16px;border:0;border-radius:8px;background:#9d1921;color:white;font:inherit;font-weight:600;cursor:pointer`,n.onclick=()=>this.retry(),e.append(t,n),document.body.append(e),{caption:t,button:n}}},wO={throttle:0,brake:1,steer:0,handbrake:!1},TO=[],EO=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),ek=[`KeyQ`,`KeyR`],tk=()=>q&&innerHeight>=innerWidth,nk=class{duel;solo;settings=_i(e());cockpit=new wu;renderer;air;environment;road;traffic;counterflow;car=new ha;laneChange=new sx;slipstream=new c2;sound=new to;run=new vo;headUp=new lo;manoeuvre=new Eh;transponder=new Sh;telemetry=new fl;chase;wheel=new s_;screen=new xh(this.cockpit.media,this.settings,this.car,this.run,this.sound,this.wheel,e=>this.restart(e,!0),()=>this.command(`engine`),this.telemetry,()=>this.recover(),this);debug=new pl;loop=new E8((e,t)=>{t!==void 0&&this.input.sampleAt(t,e*1e3),this.step(e,t)},(...e)=>this.paint(...e),()=>{this.input.poll();let{bridge:e}=this.wheel;if(e){let t=(this.run.active||!!this.duel?.active)&&!this.run.reason&&!this.screen.focused&&!this.background&&!this.paused;e.poll(performance.now(),this.car,this.wheel.forceProfile,this.wheel.steer,t)}},e=>this.frequency(e),()=>this.debug.reset());lastAction=0;background=!1;resizePending=!1;input;lamps=!0;steadyHigh=!1;flashPending=!1;get canFlash(){return!this.screen.active&&!this.run.reason}get flashing(){return this.canFlash&&this.input.flashHeld}get high(){return this.steadyHigh||this.flashing}set high(e){this.steadyHigh=e}turn=0;hazard=!1;parkingBrake=!1;wipers=_[this.settings.weather].rate>0;night=[1,1,.48,.28][this.settings.hour];wetness=_[this.settings.weather].wet;weather=this.settings.weather;clock=0;signal=0;distance=0;rearAxle=e=>this.traffic.lamps(e).axles[1];view=new SO;phase=1;loaded=!1;fleet;fleetError;fleetWaiters=0;fleetStatus=new CO(()=>this.retryFleet());get holding(){return!this.traffic.graphics.ready&&!this.screen.welcoming&&this.loop.running}loadFleet(){if(this.fleet||!this.loaded)return;let e=this.renderer,t=new dr(e.gpu),n=t=>{let n=e.gpu.getRenderTarget();e.gpu.setRenderTarget(e.post.world);try{return e.gpu.compileAsync(t,e.driver.world,e.world).then(()=>{})}finally{e.gpu.setRenderTarget(n)}},r=this.fleet=this.traffic.load(e.headlights,this.air,t,e.gpu,n).then(()=>{t.dispose(),this.fleetError=void 0},e=>{t.dispose(),console.warn(`Traffic models unavailable, retrying`,e),this.fleetError=e,setTimeout(()=>{this.fleet===r&&(this.fleet=void 0)},3e3)})}async whenFleet(e){this.fleetWaiters++;try{for(;!this.traffic.graphics.ready&&e();)this.loadFleet(),await new Promise(e=>setTimeout(e,100))}finally{this.fleetWaiters--}}retryFleet(){!this.traffic.graphics.ready&&this.fleetError&&(this.fleet=this.fleetError=void 0,this.loadFleet())}constructor(e){let t=this.renderer=new e4(e);this.air=new a3(t.world,t.headlights),this.environment=new r5(t.world,this.air),this.road=new vO(t.world,this.air),this.traffic=new C8(t.world,V),this.chase=new r1(t,this.air,this.settings,this.run)}async load(t){let{renderer:n,settings:i}=this,o=new dr(n.gpu);t(.08,`Подготовка `+a),n.resize(i.quality,i.power);let s=.08,c=(e,n)=>()=>t(s+=e,n),[l,u]=await Promise.all([o.cabin(r),r===`e60`?ls(()=>import(`./Interior-C-apR4Wx.js`),__vite__mapDeps([13,4,1,2,3,5,6,7,8,9]),import.meta.url):r===`c219`?ls(()=>import(`./Interior-DZ1ZQb8R.js`),__vite__mapDeps([14,4,1,2,3,5,6,7,8,9,10]),import.meta.url):void 0,this.road.load(o).then(c(.19,`Разметка и освещение`)),this.air.load(o).then(c(.16,`Панорама города`)),this.screen.load(),this.sound.preload(_[i.weather].rate>0&&_[i.weather].id!==`snow`).then(c(.12,`Звук салона`))]);t(.81,`Настройка приборов`),n.traffic=this.traffic.graphics,n.traffic.surfaces();let d=new ie,f=new A;n.world.onBeforeRender=(e,t,r)=>{d.setFromProjectionMatrix(f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse));let a=!!t.overrideMaterial;a||(this.road.select(d),this.environment.select(d));let o=this.traffic.graphics,s=i.power===0||i.power===1&&i.quality<=2;(a||o.group.layers.test(r.layers))&&o.select(d,a,s&&r!==n.driver.world&&r!==this.chase.camera.world)},n.traffic.probe.select(n.world,n.traffic.group,n.rain.mesh),this.air.lamps=n.post.scatter.wake.anchors=e=>this.traffic.lamps(e),this.counterflow=new b6(n.world,this.air,this.traffic),n.pavement.select(n.world,n.rain.mesh);let p=n.cabin.children.length;if(this.cockpit.assemble(n,l,u?.interior),await this.cockpit.arms.ready,n.cabin.traverse(e=>{let t=e;t.isMesh&&!t.customDepthMaterial&&(`isSkinnedMesh`in t||t.geometry.morphAttributes.position)&&(t.customDepthMaterial=new nt)}),n.glass.select(n.cabin.children.slice(p)),o.dispose(),addEventListener(`resize`,()=>{this.resizePending=!0}),this.screen.board.duels){let e=await ls(()=>import(`./Duels-DDJWMzqv.js`),__vite__mapDeps([15,7,3,8,1,2,4,5,6,9,10,16,17,18]),import.meta.url).catch(e=>{console.warn(`Multiplayer unavailable`,e)});e&&(this.duel=this.screen.duel=new e.Duels(this))}this.telemetry.init(()=>this.screen.refresh()),this.run.onStart=()=>this.screen.board.beginRun(),this.run.onRanked=e=>this.screen.board.submit(e),addEventListener(`pagehide`,e=>{e.persisted||this.run.retire()}),addEventListener(`storage`,e=>{di(e.key)&&this.screen.syncRecords()});let m=(e=``)=>{this.sound.audition?.stop(),this.screen.player.suspend(),this.cancelIgnition(),this.flashPending=!1,this.telemetry.pause(),this.laneChange.reset(),this.run.active&&(!this.screen.active||e)&&(n.driver.centre(),this.screen.open(0,!0,e))};this.input=new bg(n.gpu.domElement,n.driver,this.cockpit.interact,i,(e,t)=>this.command(e,t),()=>void this.sound.unlock(),this.screen,this.wheel,m,()=>this.chase.active),addEventListener(`blur`,()=>{this.background=!0,m()}),addEventListener(`focus`,()=>{this.background=!1,this.lastAction=performance.now()});let h=()=>{let e=document.hidden||tk();e&&(this.duel?.road.stop(),this.wheel.bridge?.disable(),this.input.clear(),m()),this.lastAction=performance.now(),this.loop.setHidden(e)};document.addEventListener(`visibilitychange`,h),n.gpu.domElement.addEventListener(`webglcontextlost`,()=>{this.duel?.road.stop(),this.loop.stop(),this.wheel.bridge?.disable(),this.input.clear(),q&&this.sound.recoverOutput(),m()}),q&&(addEventListener(`resize`,h),addEventListener(`pagehide`,()=>{this.input.clear(),m(),this.loop.setHidden(!0)}),addEventListener(`pageshow`,h)),h(),this.restart(new URLSearchParams(e()).get(`traffic`)===`practice`,!0),q&&(t(.88,`Подготовка лобового стекла`),await new Promise(requestAnimationFrame),n.driver.reset(),this.paint(1/60,0,0,0),n.reset(),n.driver.focusDisplay()),t(.93,`Выезд на ЗСД`),await new Promise(requestAnimationFrame),this.paint(1/60,0,0,0),(this.wheel.bridge||i.chase&&!q)&&(t(.97,`Подготовка внешней камеры`),await this.chase.prepare(this.car,!!this.wheel.bridge)),t(1,`Санкт-Петербург   /   ЗСД`),this.loaded=!0}frequency(e){let t=this.renderer;if(this.duel?.active)return t.idle=!1,en[this.settings.power].fps||60;if(this.background)return t.idle=!0,10;let n=this.screen.active||this.run.finished,r=this.car,i=this.input.input,a=!(Math.abs(r.speed)<.1&&(!r.running||r.selector===`P`))||i.throttle||i.brake||i.steer;if((this.screen.needsFrames||t.driver.looking||!n&&a)&&(this.lastAction=e),t.idle=e-this.lastAction>1600,t.idle)return!n&&r.running?30:15;let o=en[this.settings.power].fps;return n?o||60:o}get paused(){return this.run.finished||this.screen.paused||this.screen.showingKeys||this.screen.configuringWheel||this.screen.active&&this.run.active}get time(){return Number(_a[this.settings.hour].slice(0,2))*3600+this.clock}restart(e=!!this.run.practice,t=!1,n=ib(this.traffic.seed)){this.lastAction=performance.now(),this.duel?.road.stop(),this.sound.cancelStart(),this.sound.audition?.stop(),this.run.retire(),this.telemetry.reset(this.settings.origin),this.distance+=this.car.distance;let r=ya[this.settings.origin];this.car.reset(r.s,r.x),this.settings.mode===`DRIFT`&&ia(this.settings,`RACE`),this.car.setMode(this.settings.mode),this.car.configureSystems(this.settings),this.laneChange.reset(),this.run.reset(e,r.s),this.manoeuvre.reset(),this.transponder.reset(),this.slipstream.reset(),this.traffic.reset(this.car,this.settings.traffic,n,e),this.renderer.reset(),this.chase.camera.reset(),this.view.capture(this.car,this.renderer.driver.motion,this.traffic.cars),this.phase=1,this.input.clear(),this.screen.reset(t),t&&this.renderer.driver.focusDisplay(),this.turn=0,this.hazard=this.steadyHigh=this.flashPending=this.parkingBrake=!1,this.lamps=!0,this.clock=0,this.signal=0,this.weather=this.settings.weather,this.wetness=_[this.weather].wet,this.wipers=_[this.weather].rate>0}beginDuel(e){this.duel?.road.stop(),this.solo={...this.settings},this.air.uniforms.uDuelLine.value=e.route.to.s,Object.assign(this.settings,{weather:e.plan.weather,hour:e.plan.hour,origin:e.route.origin}),this.telemetry.pause(),this.run.reset(!1,e.route.from.s),this.run.unranked=!0,this.turn=0,this.hazard=this.parkingBrake=this.flashPending=this.steadyHigh=!1,this.clock=this.signal=0,this.lamps=!0,this.input.clear(),this.screen.reset(),this.slipstream.reset(),this.laneChange.reset(),this.transponder.reset(),this.manoeuvre.reset(),this.wipers=_[e.plan.weather].rate>0,this.night=[1,1,.48,.28][e.plan.hour],this.wetness=e.wet,this.renderer.driver.centre(),this.renderer.reset(),this.chase.camera.reset(),this.captureDuel(),this.phase=1}endDuel(){this.air.uniforms.uDuelLine.value=-1e4,Object.assign(this.settings,this.solo),this.solo=void 0,this.restart(!1,!0),this.screen.go(`duel`)}captureDuel=()=>{this.view.capture(this.car,this.renderer.driver.motion,this.duel.active.drive.cars)};advanceDuel=()=>{let e=this.duel.active.drive;this.clock=e.frame*w8,this.signal+=w8,this.slipstream.update(this.car,e.cars,e.wet),this.renderer.driver.advance(w8,this.car,this.slipstream.pressure),this.chase.active&&this.chase.camera.advance(w8,this.car,this.slipstream.pressure),e.impact&&(this.sound.crash(e.impact),this.input.rumble(Math.min(1,.33+e.impact*.08)),this.renderer.driver.impact(e.impact,e.side)),e.penalty===1&&(this.renderer.reset(!0),this.chase.camera.reset())};recover(){let{car:e,run:t,traffic:n}=this;if(!this.screen.active||!t.canRecover||!this.settings.continueOnImpact)return!1;let r=wh(e,t.origin,n.cars);return r?(ml(()=>{this.screen.active&&this.screen.page===`recover`&&!document.hidden&&!this.background&&t.canRecover&&this.relocate(r)}),!0):!1}relocate(e){let{car:t,run:n,traffic:r}=this;t.returnToRoad(e.s,e.x),n.recover(),this.input.clear(),this.parkingBrake=this.flashPending=!1,this.laneChange.reset(),this.slipstream.reset(),this.manoeuvre.reset(),this.renderer.reset(!0),this.chase.camera.reset(),this.view.capture(t,this.renderer.driver.motion,r.cars),this.phase=1,this.screen.close()}cancelIgnition(){this.car.cranking&&(this.car.cancelStart(),this.sound.cancelStart(),this.screen.refresh())}command(e,t){if(this.lastAction=performance.now(),e===`releaseIgnition`){this.cancelIgnition();return}if(e===`F8`){this.wheel.bridge?.disable();return}if(this.screen.editing||this.screen.switching)return;let{screen:n,car:i,settings:a,run:o,renderer:s,cockpit:c}=this;if(t&&r===`c219`&&(e===`controller`&&n.active&&(e=la(t)),e===`comandBack`&&(e=n.focused?`Backspace`:`Tab`)),this.duel?.command(e)||this.telemetry.command(e))return;if(i.cranking&&[`Tab`,`Escape`,`F1`,`mediaScreen`,`KeyC`,`KeyF`,`setup`,`controller`].includes(e)&&this.cancelIgnition(),e===`F3`){this.debug.toggle();return}if(n.previewCabin&&[`mediaScreen`,`Escape`,`Backspace`,`Tab`,`Enter`,`NumpadEnter`].includes(e)){n.stopPreview();return}if(o.finishing)return;if(e===`mediaScreen`&&t&&!n.focused&&n.inDrive&&(e=`Tab`),n.showingKeys&&e!==`mediaScreen`&&e!==`Tab`){n.key(e);return}if((e===`KeyC`||e===`KeyF`||e===`Tab`||e===`Escape`||e===`F1`)&&this.input.cancelLook(),e===`F1`&&!q&&!o.reason){s.driver.centre(),n.showKeys();return}if(t&&r===`c219`&&(e.startsWith(`comand`)||e===`setup`)){if(!n.comandEnabled(e))return;this.cancelIgnition(),this.input.cancelLook(),this.sound.click(),s.driver.centre(),e===`comandTel`?this.duel?.open(void 0,!1,`friends`):n.go(e===`comandNavi`?`orig`:e===`setup`?`prefs`:`audio`);return}if(e===`KeyF`&&!n.active&&!o.crashed&&!o.finished){a.chase=!a.chase,this.duel?.active||ni(a),n.leaveWelcome(),s.driver.centre();return}if(e===`KeyC`){n.welcoming&&n.active&&n.close(),n.leaveWelcome(),s.driver.centre();return}if(e===`KeyN`&&o.finished){this.restart(void 0,!0);return}if(e===`mediaScreen`&&t){this.sound.click(),n.tap(t.u,t.v);return}if(e===`Tab`||e===`Escape`){this.sound.click(),s.driver.centre(),n.choosing?(n.finishChoice(),e===`Tab`&&!n.active&&n.open()):e===`Tab`&&n.resultPage?n.go(`apps`):n.active?e===`Escape`?n.back():n.close():n.open(0,e===`Escape`);return}if(n.welcoming){if(!n.active&&(e.startsWith(`Arrow`)||e===`Enter`||e===`NumpadEnter`)){this.sound.click(),n.key(e);return}n.active&&e===`KeyE`&&(n.finishChoice(!0),n.active&&n.close())}if(n.active){if(n.resultPage&&(e===`Space`||!n.selected&&(e===`Enter`||e===`NumpadEnter`))){this.sound.click(),this.restart(void 0,!0);return}(e.startsWith(`Arrow`)||e===`Backspace`||e===`Enter`||e===`NumpadEnter`)&&(this.sound.click(),n.key(e));return}if(o.crashed||[`KeyA`,`KeyS`,`KeyW`,`KeyD`,`Space`,`KeyB`].includes(e))return;let l={KeyE:`engine`,KeyG:`selector`,KeyP:`park`,KeyH:`hazard`,Digit1:`M1`,Digit2:`M2`,ShiftLeft:`up`,ShiftRight:`up`,ControlLeft:`down`,ControlRight:`down`}[e]??e;switch(c.interact.press(l),l){case`engine`:if(i.cranking)return;i.running?(i.stop(),i.mode===`DRIFT`&&i.setMode(ia(a,`RACE`))):(i.start(e===`KeyE`&&a.holdIgnition&&!q),i.running&&(n.leaveWelcome(),s.driver.centre()));break;case`Reverse`:if(!i.running||this.paused||o.reason)return;this.manoeuvre.reverse(i,this.input.gasHeld);break;case`park`:i.select(`P`);break;case`selector`:if(this.paused||o.reason)return;this.manoeuvre.cycleSelector(i,this.input.gasHeld);break;case`KeyM`:i.toggleManual();break;case`up`:case`down`:i.shift(l===`up`?1:-1);break;case`mode`:i.cycleMode(),q&&r===`c219`&&i.manual&&i.setMode(`Comfort`),ia(a,i.mode),ni(a);break;case`M1`:case`M2`:i.setMode(ia(a,l)),ni(a);break;case`handbrake`:this.parkingBrake=!this.parkingBrake;break;case`controller`:case`setup`:s.driver.centre(),n.open(+(l===`setup`));break;case`KeyL`:this.lamps=!this.lamps,this.lamps||(this.steadyHigh=!1);break;case`KeyK`:this.steadyHigh=!this.steadyHigh,this.steadyHigh&&(this.lamps=!0);break;case`CapsLock`:case`KeyX`:this.flashPending=!0,this.duel?.active||(this.traffic.requestPass(i),this.duel?.road.flash());break;case`KeyV`:this.wipers=!this.wipers;break;case`hazard`:this.hazard=!this.hazard,this.turn=0,this.signal=0;break;case`KeyQ`:case`KeyR`:{let e=ek.indexOf(l)*2-1;this.turn=this.turn===e?0:e,this.hazard=!1,this.signal=0;break}default:return}this.sound.click()}coast={throttle:0,brake:0,steer:0,handbrake:!1};step(e,t){let n=this.duel?.active;if(n){n.advance(this.input.input,t??performance.now(),this.captureDuel,this.advanceDuel);return}this.car.cranking&&(this.screen.active||!this.input.ignitionHeld)&&this.cancelIgnition(),!this.paused&&!this.screen.active&&this.view.capture(this.car,this.renderer.driver.motion,this.traffic.cars);let r=this.duel?.road.step(e,this.signal%.745<.38,t);if(this.paused||this.screen.active||this.holding){this.laneChange.reset(),this.telemetry.pause();return}this.clock+=e,this.signal+=e;let{car:i,traffic:a,run:o,input:s}=this,c=o.crashed,l=o.finishing,u=s.input;u.handbrake||=this.parkingBrake;let d=_[this.settings.weather].wet;this.wetness=EO(this.wetness,d,e,d<this.wetness?.36:1.9);let f=this.wetness*(1-.88*tr(i.s,12)),p=this.settings.gapAssist&&i.steeringEnabled&&!c&&!l&&!o.practice&&!s.opposingKeys;p||this.laneChange.reset();let m=p?this.laneChange.update(i,u,a.cars,this.wetness):u,h=gi(i.s,i.x,f),g=i.cranking,v=i.s,y=i.x;l&&(this.coast.brake=o.finishBrake),i.step(e,c?wO:l?this.coast:m,h),this.transponder.step(e,v,y,i.s,i.x,o.active&&i.speed>0),g&&i.running&&(this.screen.leaveWelcome(),this.renderer.driver.centre()),a.step(e,i,r),this.slipstream.update(i,a.cars,this.wetness),this.renderer.driver.advance(e,i,this.slipstream.pressure),this.chase.active&&this.chase.camera.advance(e,i,this.slipstream.pressure),o.step(e,i,a.cars,a.mode,this.settings.continueOnImpact,this.settings.weather,this.settings.hour),this.manoeuvre.update(e,i,!!o.contact),this.telemetry.enabled&&this.telemetry.step(this,h,m),o.finishing&&!l&&(this.screen.refresh(),this.input.clear(),this.laneChange.reset(),this.renderer.driver.centre()),(o.crashed&&!c||o.contact&&o.impactSpeed>.6)&&(this.laneChange.reset(),this.sound.crash(o.impactSpeed),this.input.rumble(Math.min(1,.33+o.impactSpeed*.08)),this.renderer.driver.impact(o.impactSpeed,o.impactSide),o.crashed&&(this.hazard=!0,this.turn=0,this.signal=0)),o.finished&&(this.renderer.driver.centre(),this.screen.open())}paint(e,t,r,i,a=1,o=e){let{car:s,run:c,renderer:l,cockpit:u,settings:d,traffic:f}=this;this.resizePending&&!tk()&&(this.resizePending=!1,l.resize(d.quality,d.power)),this.loaded&&this.loadFleet(),this.paused||this.screen.active||this.holding?r=0:this.phase=a;let m=(1-this.phase)*w8,h=Math.max(0,this.clock-m),y=this.duel?.active,{body:b,head:x,cars:S}=this.view.sample(s,l.driver.motion,y?.drive.cars??f.cars,this.phase),C=f.graphics.ready,w=C?S:TO;this.fleetStatus.show(C||!this.holding&&!this.fleetWaiters?void 0:this.fleetError?`failed`:`loading`);let ee=tr(b.s,12),te=_[d.weather],ne=te.id===`snow`;this.weather!==d.weather&&(this.wipers=te.rate>0,this.weather=d.weather),this.night=EO(this.night,[1,1,.48,.28][d.hour],e,2.8);let re=this.wetness,ie=this.night,ae=v(d.weather,b.s,h),oe=ae*(1-ee)*(1-Cr(b.s,3)),se=c.practice?d.traffic:c.liveMode??d.traffic;!y&&f.mode!==se&&(c.practice||c.active||c.reason?f.setMode(se):(f.reset(s,se,f.seed),this.view.sample(s,l.driver.motion,f.cars,this.phase))),s.running&&this.screen.welcoming&&this.screen.leaveWelcome(),this.telemetry.invite(!this.screen.editing&&this.screen.welcoming&&!this.screen.animating&&!this.screen.active&&!this.screen.choosing);let T=y?.drive.penalty?Math.ceil(3*y.drive.penalty*w8)%2==0:this.signal%.745<.38,ce=(this.hazard||!!y?.drive.penalty)&&T,E=c.engineWarning,le=Number(s.running||c.finishing),ue=ce||T&&this.turn===-1,D=ce||T&&this.turn===1,de=s.brake>.03||this.input.input.handbrake||this.parkingBrake,fe=this.steadyHigh||this.canFlash&&this.input.flashFrame(this.flashPending);this.flashPending=!1;let pe=fe?2:+this.lamps;this.chase.active&&this.screen.focused&&l.driver.focusDisplay();let me=this.screen.previewing;l.driver.update(e,b,!C||this.screen.focused&&!me,d,x,c.finishing,this.screen.previewCabin);let he=y||c.reason||this.screen.focused?``:this.manoeuvre.hint(s,q,d.continueOnImpact&&!c.practice),O=this.chase.update(d.chase&&!this.screen.focused&&C,m,r,b,s,de,ue,D,he,!y);this.input.showTouch(!this.screen.focused&&!c.reason,!!O,!!y);let ge=this.transponder;if(this.air.receipt(ge.plaza,ge.lane,ge.light),this.air.update(b.s,b.x,b.yaw,pe,h,ie,re,w,d.hour,ae,ne),O&&this.air.playerLights(de,ue,D,s.selector===`R`),y?this.duel.paint()?.update(y.sample(r),b,r,O):this.duel?.road.paint(b,r,O,S),this.road.update(b.s),this.environment.update(b.s,ie,ee),l.pavement.tracks.update(r,d.quality>0?re:0,b,w,this.rearAxle),f.render(b,{quality:d.quality,night:ie,wetness:re,tunnel:ee,beams:pe,chase:O,brake:de,left:ue,right:D,reverse:s.selector===`R`},w,Math.max(0,(y?this.clock:f.time)-m),()=>this.counterflow.update(b,h,d.quality)),l.windshield.update(r,l.driver.local,d.quality,d.weather===1?.06*(1-ee):oe,this.wipers,b.speed,this.slipstream.spray,b,!!O,ne),!O){u.dash.draw(s,{left:ue,right:D,hint:he,lamps:this.lamps,high:fe,exhaust:d.titanium,handbrake:this.input.input.handbrake||this.parkingBrake,arrival:c.finishing?c.arrival:void 0,engineWarning:E,laneChange:this.laneChange.direction,practice:c.practice,score:c.score,combo:c.combo,passCue:c.passCue,time:this.time,odometer:this.distance,ambient:g(d)}),this.screen.draw(this.time,t),u.fitDriver(d.height,d.reach),u.wheel.update(b.steeringWheel,le,e,p.indexOf(s.mode)),u.arms.update(-u.wheel.wheel.rotation.z,e,d.hands,s.ax,s.ay,l.driver.local),u.lights.spill.update(l.driver.local,l.driver.world,f.graphics.frames,w,re,ie,f.graphics.rival,f.graphics.visitors),u.lights.set(l.cabin,b.s,b.x,ie,ee,le,!1,d.quality,u.arms.shadowPose,d.hands),u.media.cover.light(u.lights.lamp,ie,l.driver.close,d.brightness);let r=n&&this.screen.active&&this.screen.page===`ambient`;u.trim.update(r?1:le,ce,s.selector,e)}let{pressure:_e,spray:ve}=this.slipstream;!this.screen.exhaustMenu&&this.sound.audition?.playing&&this.sound.audition.stop(),this.sound.update({s:b.s,x:b.x,yaw:l.driver.look,bodyYaw:b.yaw,speed:b.speed,titanium:d.titanium,outside:!!O,rpm:s.rpm,running:s.running||s.cranking,cranking:s.cranking,throttle:s.throttle,brake:s.brake,gear:s.gear,traffic:S,rival:y?.rival??this.duel?.road.visitors.audible,boost:s.boost,mode:s.powerProgram,shifting:s.shifting,limiter:s.limiter,pressure:_e,sprayLeft:ve[0]+ve[2],sprayRight:ve[1]+ve[3],abs:s.abs,slip:s.slip,wetness:re,rain:ne?0:oe,tunnel:ee,wiper:l.windshield.wiper,indicator:ce||this.turn!==0&&T,toll:ge.light?ge.plaza:0,greeting:t>=.34||!this.screen.animating,arrived:c.finishing,engineWarning:E,paused:this.paused||this.screen.exhaustMenu,music:d.music,volume:d.volume,musicVolume:d.musicVolume}),l.render(d,e,t,r,b,w,ie,re,pe,h,ae,O);let ye=!O&&!c.reason&&!l.driver.close&&(me&&!this.screen.previewCabin||!this.screen.focused&&s.running);this.headUp.render(l.gpu,l.driver.local,l.post.cabin,s,d,e,ie,ee,ye),this.debug.update(l,s,d.quality,f.cars.length,o,i,this.wheel.bridge)}};export{nk as Engine,wh as a,gc as c,l_ as i,w8 as n,dp as o,n1 as r,Cc as s,sx as t};