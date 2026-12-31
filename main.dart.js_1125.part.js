((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={bAk:function bAk(){var _=this
_.d=0.004
_.e=1
_.f=0
_.r=!1
_.w=0},
eeO(d){return d?"Precisamos da sua c\xe2mera e microfone. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe C\xe2mera e Microfone em Permitir.":"Precisamos da permiss\xe3o do microfone para voc\xea conversar com o professor. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe Microfone em Permitir."},
e4s(d,e,f,g){return B.fbI(d,e,f,g)},
fbI(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$e4s=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(f.length===0||g.gqe()){w=1
break}t=4
n=$.b3().b
n===$&&A.e()
r=n
q=r.gaP().e.a
if(q==null){w=1
break}n=r.ax
n===$&&A.e()
m=x.N
l=A.a7(["Authorization","Bearer "+q.c],m,m)
w=7
return A.b(n.ky("me-explique-token",A.a7(["acao","uso","sessaoId",f,"uso",g.aJ(),"duracaoSegundos",d,"motivo",e],m,x.K),l).aw(0,D.eH),$async$e4s)
case 7:t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.a2(j)
o=A.ak(j)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$e4s,v)},
f8U(d){var w,v,u,t,s,r,q,p,o,n,m,l=d
if(x.L.b(l))l=D.aX.a8k(0,l,!0)
if(typeof l=="string")try{l=D.R.bx(0,l,null)}catch(u){return C.a2n}t=x.f
if(!t.b(l))return C.a2n
s=B.eTE(J.t(l,"usageMetadata"))
if(J.t(l,"setupComplete")!=null)return new B.P4(!0,C.zm,"","",!1,!1,!1,s,!1)
if(J.t(l,"goAway")!=null)return new B.P4(!1,C.zm,"","",!1,!1,!1,s,!0)
r=J.t(l,"serverContent")
if(!t.b(r))return new B.P4(!1,C.zm,"","",!1,!1,!1,s,!1)
w=A.a([],x.a)
q=J.Q(r)
p=q.h(r,"modelTurn")
if(t.b(p)&&x.j.b(J.t(p,"parts")))for(o=J.af(x.j.a(J.t(p,"parts")));o.t();){n=o.gC(o)
if(!t.b(n))continue
v=J.t(n,"inlineData")
m=!1
if(t.b(v))if(typeof J.t(v,"data")=="string"){m=J.t(v,"mimeType")
m=A.n(m==null?"":m)
m=A.df(m,"audio",0)}if(m)try{J.b9(w,D.na.bL(A.bl(J.t(v,"data"))))}catch(u){}}t=new B.e1f()
return new B.P4(!1,w,t.$1(q.h(r,"inputTranscription")),t.$1(q.h(r,"outputTranscription")),J.E(q.h(r,"interrupted"),!0),J.E(q.h(r,"turnComplete"),!0),J.E(q.h(r,"generationComplete"),!0),s,!1)},
ezR(d){var w,v=new DataView(new ArrayBuffer(44)),u=new B.e6k(v)
u.$2(0,"RIFF")
w=d.length
v.setUint32(4,36+w,!0)
u.$2(8,"WAVE")
u.$2(12,"fmt ")
v.setUint32(16,16,!0)
v.setUint16(20,1,!0)
v.setUint16(22,1,!0)
v.setUint32(24,24e3,!0)
v.setUint32(28,48e3,!0)
v.setUint16(32,2,!0)
v.setUint16(34,16,!0)
u.$2(36,"data")
v.setUint32(40,w,!0)
u=A.I(J.np(D.en.gcT(v)),x.S)
D.c.v(u,d)
return new Uint8Array(A.jg(u))},
eqO(d){var w=D.lc.xs()
return new B.aSe(d,null,null,w)},
eqH(d){var w=A.pU(),v=B.ej8(C.adT),u=$.xU()
return new B.cfV(d,w,v,new A.D0(u),A.dm(null,x.H))},
eyr(){var w=$.dVa;(w==null?$.dVa=B.eqH(new B.e4c()):w).apE()},
f6n(d,e,f,g,h,i){return new B.aIW(i,h,d,f,g,e,new B.bAk(),new B.bEE(A.a([],x.a)),C.fdg)},
rJ:function rJ(d,e){this.a=d
this.b=e},
P4:function P4(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
e1f:function e1f(){},
e6k:function e6k(d){this.a=d},
aSe:function aSe(d,e,f,g){var _=this
_.Q=d
_.r=null
_.c=e
_.d=f
_.a=g
_.b=null},
cfV:function cfV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.z=_.y=_.x=_.w=_.r=_.f=!1},
cg_:function cg_(d){this.a=d},
cg0:function cg0(){},
cg2:function cg2(d){this.a=d},
cg1:function cg1(d){this.a=d},
cg3:function cg3(d){this.a=d},
cfY:function cfY(){},
cfZ:function cfZ(d){this.a=d},
cfW:function cfW(d,e){this.a=d
this.b=e},
cfX:function cfX(d){this.a=d},
cg4:function cg4(d){this.a=d},
cg5:function cg5(){},
e4c:function e4c(){},
aIW:function aIW(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.y=_.x=_.w=_.r=null
_.z=$
_.as=_.Q=!1
_.at=!0
_.ay=_.ax=!1
_.CW=_.ch=null
_.cx=j
_.cy=k
_.db=l
_.dx=null
_.fx=_.fr=_.dy=!1
_.go=_.fy=""
_.id=null},
bPF:function bPF(d){this.a=d},
bPA:function bPA(d){this.a=d},
bPz:function bPz(d,e){this.a=d
this.b=e},
bPB:function bPB(){},
bPC:function bPC(){},
bPD:function bPD(d){this.a=d},
bPE:function bPE(d){this.a=d},
ecB(d){var w,v,u,t,s,r,q,p=A.J(x.N,x.S)
if(!x.j.b(d))return p
for(w=J.af(d),v=x.f;w.t();){u=w.gC(w)
if(!v.b(u))continue
t=J.Q(u)
s=t.h(u,"modality")
r=D.b.p(A.n(s==null?"":s)).toUpperCase()
t=A.c8(t.h(u,"tokenCount"))
q=t==null?null:D.k.ab(t)
if(q==null)q=0
if(r.length===0||q<=0)continue
t=p.h(0,r)
p.n(0,r,(t==null?0:t)+q)}return p},
eTE(d){var w,v,u
if(!x.f.b(d))return null
w=new B.c1q(d)
v=J.Q(d)
u=new B.aho(w.$1("promptTokenCount"),w.$1("cachedContentTokenCount"),w.$1("responseTokenCount"),w.$1("thoughtsTokenCount"),w.$1("totalTokenCount"),B.ecB(v.h(d,"promptTokensDetails")),B.ecB(v.h(d,"cacheTokensDetails")),B.ecB(v.h(d,"responseTokensDetails")))
return u.gqe()?null:u},
aho:function aho(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
c1q:function c1q(d){this.a=d},
c1s:function c1s(){},
c1r:function c1r(){},
a_w:function a_w(d,e){this.a=d
this.b=e},
bEE:function bEE(d){var _=this
_.d=d
_.f=_.e=0
_.w=_.r=!1},
epH(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.R.bx(0,o,null)}catch(w){o=null}v=x.f
if(!v.b(o))throw A.y(C.asP)
u=J.t(o,"token")
t=D.b.p(A.n(u==null?"":u))
u=J.t(o,"modelo")
if(u==null)u=J.t(o,"model")
s=D.b.p(A.n(u==null?"":u))
if(t.length===0||s.length===0)throw A.y(C.asP)
r=J.t(o,"setup")
u=new B.c0G()
q=A.c8(J.t(o,"limiteSegundos"))
p=q==null?null:D.k.ab(q)
if(p==null)p=300
v=v.b(r)?A.bP(r,x.N,x.z):null
q=J.t(o,"sessaoId")
return new B.zP(t,v,D.b.p(A.n(q==null?"":q)),D.m.K(p,30,300),u.$2(J.t(o,"alertaCustoUsd"),0.1),u.$2(J.t(o,"tetoCustoUsd"),0.15))},
bFg(d){return new B.tE(d)},
l6:function l6(d,e,f){this.a=d
this.b=e
this.c=f},
zP:function zP(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
c0G:function c0G(){},
tE:function tE(d){this.a=d},
ej8(d){var w,v=A.bui(!1),u=A.e89()
u.ew(0,0,0)
w=D.lc.xs()
return new A.a8g(v,d,!0,u,w)},
aJU:function aJU(){},
aJT:function aJT(d,e,f){this.d=d
this.e=e
this.f=f},
eGA(){var w=null,v=A.wD(w,x.d)
v=new B.ax1(B.eTF(),new B.bOB(v),w,w,w,w,w,w,w,w,A.cL(0,0,300,0,0))
v.bc9()
return v},
c3q:function c3q(){},
cQp:function cQp(){},
cQu:function cQu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cQq:function cQq(d,e){this.a=d
this.b=e},
cQr:function cQr(d){this.a=d},
cQs:function cQs(d){this.a=d},
cQt:function cQt(){},
cRM:function cRM(){},
cRN:function cRN(d){this.a=d},
cRP:function cRP(d){this.a=d},
cRO:function cRO(d){this.a=d},
ax1:function ax1(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=$
_.d=null
_.wL$=f
_.a9c$=g
_.Lg$=h
_.aqk$=i
_.a9b$=j
_.aql$=k
_.aqj$=l
_.c7P$=m
_.cjT$=n},
bbh:function bbh(d){this.a=d},
bbm:function bbm(d,e){this.a=d
this.b=e},
bbn:function bbn(d){this.a=d},
bbl:function bbl(d){this.a=d},
bbk:function bbk(d,e){this.a=d
this.b=e},
bbj:function bbj(d){this.a=d},
bbi:function bbi(d){this.a=d},
aN0:function aN0(){},
aN1:function aN1(){},
aN2:function aN2(){},
bOB:function bOB(d){this.b=0
this.c=d},
eTF(){var w,v,u,t=J.iw(16,x.S)
for(w=0;w<16;++w)t[w]=$.eCd().kA(256)
t[6]=t[6]&15|64
t[8]=t[8]&63|128
v=new A.ab(t,new B.c1v(),A.a5(t).i("ab<1,c>")).hz(0)
u=D.b.Z(v,0,8)+"-"+D.b.Z(v,8,12)+"-"+D.b.Z(v,12,16)+"-"+D.b.Z(v,16,20)+"-"+D.b.Z(v,20,32)
return u.charCodeAt(0)==0?u:u},
c1v:function c1v(){},
b9p:function b9p(d,e,f){this.d=d
this.e=e
this.f=f},
b9k:function b9k(d,e){this.a=d
this.b=e},
baj:function baj(d,e){this.a=d
this.b=e},
bai:function bai(d,e){this.a=d
this.b=e},
bt0:function bt0(){},
bt1:function bt1(){},
EC:function EC(d,e){this.a=d
this.b=e},
aGP:function aGP(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p},
e7x(d,e){return B.eH4(d,e)},
eH4(d,e){var w=0,v=A.m(x.E),u,t,s,r,q,p,o
var $async$e7x=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!d.wT("ws")&&!d.wT("wss"))throw A.y(A.hK(d,"url","only ws: and wss: schemes are supported"))
t=b.G
s=t.WebSocket
r=d.q(0)
t=t.Array
t=new t()
q=new s(r,t)
q.binaryType="arraybuffer"
p=new B.Ok(q,A.rK(null,null,!1,x.W))
t=new A.b0($.bc,x.e)
o=new A.bK(t,x.V)
if(J.E(q.readyState,1))o.cV(0,p)
else if(J.E(q.readyState,2)||J.E(q.readyState,3))o.iv(new B.a1L("Unexpected WebSocket state: "+A.n(q.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.rT(q,"open",!1,x.C).gM(0).b1(new B.bdb(o,p),x.H)
s=x.C
r=x.H
new A.rT(q,"error",!1,s).gM(0).b1(new B.bdc(o,p),r)
A.H0(q,"message",new B.bdd(p),!1,x.o)
new A.rT(q,"close",!1,s).gM(0).b1(new B.bde(o,p),r)
u=t
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$e7x,v)},
Ok:function Ok(d,e){this.a=d
this.b=e},
bdb:function bdb(d,e){this.a=d
this.b=e},
bdc:function bdc(d,e){this.a=d
this.b=e},
bdd:function bdd(d){this.a=d},
bde:function bde(d,e){this.a=d
this.b=e},
eaV(){return new B.a1K("Connection Closed")},
GP:function GP(){},
a0X:function a0X(d){this.a=d},
Wq:function Wq(d){this.a=d},
Xb:function Xb(d,e){this.a=d
this.b=e},
a1L:function a1L(d){this.a=d},
a1K:function a1K(d){this.a=d},
eGc(d){var w=new B.b92(new A.bK(new A.b0($.bc,x.D),x.h),A.eo0(!1,!0,x.X))
w.bc7(d)
return w},
b92:function b92(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.f=d
_.r=e
_.w=$},
b96:function b96(d){this.a=d},
b93:function b93(d){this.a=d},
b94:function b94(d){this.a=d},
b95:function b95(d,e){this.a=d
this.b=e},
b97:function b97(d){this.a=d},
b3C:function b3C(d,e){this.b=d
this.a=e}},C,E
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[141],B)
C=c[990]
E=c[258]
B.bAk.prototype={
cfO(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.length,d=e/2|0
if(d===0)return a0
w=A.Io(a0)
for(v=0,u=0;u<d;++u){t=w.getInt16(u*2,!0)/32768
v+=t*t}s=Math.sqrt(v/d)
r=f.d
q=Math.max(0.012,r*3.2)
p=Math.max(0.007,r*1.8)
if(s>=q){f.r=!0
f.w=0}else if(s<p){if(++f.w>=6)f.r=!1
f.d=D.k.K(r*0.97+s*0.03,0.0015,0.05)}else f.w=0
if(f.r&&s>0.001){o=D.k.K(0.16/s,0.35,8)
r=f.e
n=o>r?0.35:0.12
f.e=r+(o-r)*n}m=new Uint8Array(e)
l=A.Io(m)
for(e=l.$flags|0,k=0,u=0;u<d;++u){r=u*2
j=w.getInt16(r,!0)/32768*f.e
i=Math.abs(j)
if(i>0.95)j=J.l1(j)*(0.95+0.050000000000000044*(1-Math.exp(-(i-0.95))))
k+=j*j
h=D.k.a6(D.k.K(j,-1,1)*32767)
e&2&&A.bt(l,7)
l.setInt16(r,h,!0)}g=D.k.K(Math.sqrt(k/d)/0.3,0,1)
e=f.f
e=g>e?g:e*0.72+g*0.28
f.f=e
$.HV().sB(0,e)
$.HU().sB(0,f.r)
return m},
acg(){var w=this
w.d=0.004
w.e=1
w.f=0
w.r=!1
w.w=0
$.HV().sB(0,0)
$.HU().sB(0,!1)}}
B.rJ.prototype={
P(){return"StatusProfessorLive."+this.b}}
B.P4.prototype={}
B.aSe.prototype={
asW(d){var w=0,v=A.m(x.b),u,t=this,s
var $async$asW=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=t.Q
u=new B.aJT(0,"audio/wav",A.ear(D.bn.e0(s,0,s.length),x.L))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$asW,v)}}
B.cfV.prototype={
aza(d,e){var w=this
if(w.y||w.x)return
w.y=!0
w.a.$1("A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.")},
aKa(){var w=A.fdA(new B.cg_(this),new B.cg0(),null,null,x.x)
w.toString
return w},
apE(){var w=this
if(w.x||w.r||w.w)return
w.r=!0
w.e=w.e.b1(new B.cg2(w),x.P).bQ(new B.cg3(w))},
abH(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$abH=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.apE()
u=3
w=6
return A.b(s.b.hr(1),$async$abH)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a2(o)
q=A.ak(o)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$abH,v)},
Iz(){return this.bDx()},
bDx(){var w=0,v=A.m(x.X),u,t=this,s,r
var $async$Iz=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r={}
r.a=null
s=x.H
w=3
return A.b(A.e8Z(A.a([t.aKa().cO(new B.cfY(),new B.cfZ(r),x.P),A.hh(D.hV,null,s)],x.O),s),$async$Iz)
case 3:u=r.a
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Iz,v)},
Cw(){var w=0,v=A.m(x.H),u=this,t,s
var $async$Cw=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=!u.f?2:3
break
case 2:u.f=!0
w=4
return A.b(u.b.av0(u.c,!1),$async$Cw)
case 4:case 3:t=u.b
s=t.k3
w=(s.e.b!==D.bj?s.gB(0):null).a.a===D.mS?5:6
break
case 5:s=t.y1
s=s.e.b!==D.bj?s.gB(0):null
s.toString
s=J.al(s)
w=7
return A.b(t.Bh(0,D.a_,Math.max(0,s-1)),$async$Cw)
case 7:case 6:return A.k(null,v)}})
return A.l($async$Cw,v)},
FS(){var w=0,v=A.m(x.y),u,t=2,s=[],r=this,q,p,o,n,m
var $async$FS=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.x){u=!1
w=1
break}if(!r.w){r.apE()
u=!0
w=1
break}t=4
w=7
return A.b(r.Cw(),$async$FS)
case 7:r.y=!1
w=8
return A.b(r.Iz(),$async$FS)
case 8:q=e
if(q!=null)throw A.y(q)
u=!0
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.a2(m)
o=A.ak(m)
r.aza(p,o)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$FS,v)},
abr(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$abr=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.z=!0
u=3
w=6
return A.b(s.b.dm(0),$async$abr)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a2(o)
q=A.ak(o)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$abr,v)},
acx(){var w=0,v=A.m(x.H),u=this,t
var $async$acx=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.z=!1
w=(u.w?!u.x:t)?2:3
break
case 2:w=4
return A.b(u.FS(),$async$acx)
case 4:case 3:return A.k(null,v)}})
return A.l($async$acx,v)},
c_Y(d){var w
if(this.x||d.length===0)return
w=this.d
w.E(0,d)
if(w.gD(w)>=28800)this.aCH()},
aCH(){var w,v=this,u=v.d.aZH()
if(u.length===0)return
v.w=!0
w=B.ezR(u)
v.e=v.e.b1(new B.cfW(v,w),x.P).bQ(new B.cfX(v))},
cau(){var w=this
w.d.a9(0)
w.e=w.e.b1(new B.cg4(w),x.P).bQ(new B.cg5())},
m9(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$m9=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.x=!0
s.d.a9(0)
u=3
w=6
return A.b(s.b.aR(0),$async$m9)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a2(o)
q=A.ak(o)
w=5
break
case 2:w=1
break
case 5:w=7
return A.b(s.b.m(),$async$m9)
case 7:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$m9,v)}}
B.aIW.prototype={
gw7(){var w,v,u=this.z
if(u===$){w=this.f
v=$.dVa
if(v==null)v=B.eqH(w)
$.dVa=null
v.a=w
this.z=v
u=v}return u},
Ai(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$Ai=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.d
n.$1(C.of)
r=B.eGA()
s.x=r
q=null
u=3
w=6
return A.b(r.c9q(),$async$Ai)
case 6:q=e
u=1
w=5
break
case 3:u=2
m=t.pop()
q=!1
w=5
break
case 2:w=1
break
case 5:if(!q)throw A.y(B.bFg(B.eeO(!s.b)))
w=7
return A.b(s.gw7().abH(),$async$Ai)
case 7:s.dx=new A.aF(Date.now(),0,!1)
w=8
return A.b(s.Ps(),$async$Ai)
case 8:s.ze()
o=s.c
if(o==null)o="Estou apontando a c\xe2mera agora. Diga em uma frase o que voc\xea est\xe1 vendo e comece a explicar se for material de estudo."
n.$1(C.j3)
s.aUA(o,!0)
s.ch=A.cx(D.uv,s.gbFP())
w=9
return A.b(s.a2G(r),$async$Ai)
case 9:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Ai,v)},
Ps(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p
var $async$Ps=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:if(s.as)throw A.y(C.dAY)
u=3
w=6
return A.b(s.O2("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained"),$async$Ps)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
r=A.a2(p)
w=7
return A.b(s.Ib(),$async$Ps)
case 7:if(s.as)throw p
throw A.y(B.bFg(r instanceof B.tE?r.a:y.a))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Ps,v)},
aHG(){var w=this,v=w.ch
if(v!=null)v.V(0)
w.ch=null
if(!w.ax){w.cx.acg()
w.cy.EP()}w.ax=!0},
gbsT(){var w=this.dx
if(w==null)return 0
return D.m.K(D.m.ag(new A.aF(Date.now(),0,!1).c6(w).a,1e6),0,3600)},
Ju(d){var w=this.db
if(w.gqe())return
B.e4s(this.gbsT(),d,this.a.d,w)},
ze(){var w=this,v=w.CW
if(v!=null)v.V(0)
if(w.as||!w.Q)return
w.CW=A.cx(C.b4w,new B.bPF(w))},
bhA(d){var w,v,u=this
if(d==null)return
w=u.db.cbX(d)
u.db=w
v=w.gc5R()
if(!u.dy&&v>=u.a.f){u.dy=!0
u.Ju("alerta_custo")}if(!u.fr&&v>=u.a.r){u.fr=!0
u.Ju("teto_custo")
u.f.$1("Fechei esta conversa ao atingir o teto de custo da sess\xe3o. Toque em Falar agora para come\xe7ar outra.")
u.lz()
u.d.$1(C.tf)}},
a1m(){var w,v
if(!this.Q||this.as)return
w=this.r
if(w!=null){v=x.N
w.giM().a.E(0,D.R.bn(A.a7(["realtimeInput",A.a7(["audioStreamEnd",!0],v,x.y)],v,x.z),null))}},
O2(d){return this.bfm(d)},
bfm(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$O2=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=u.a
p=u.r=B.eGc(B.e7x(A.dj(d+"?access_token="+A.hU(2,q.a,D.aX,!1),0,null),null))
u.id=new A.bK(new A.b0($.bc,x.D),x.h)
t=p.r.b
t===$&&A.e()
t=t.b
t===$&&A.e()
u.w=new A.fU(t,A.M(t).i("fU<1>")).hl(u.gbhy(),new B.bPz(u,p),new B.bPA(u))
w=2
return A.b(p.f.a.jT(0,D.et,new B.bPB()),$async$O2)
case 2:t=p.giM()
s=q.c
if(s==null)s=C.d1w
q=x.N
r=x.z
t.a.E(0,D.R.bn(A.a7(["setup",A.bP(s,q,r)],q,r),null))
w=3
return A.b(u.id.a.jT(0,D.et,new B.bPC()),$async$O2)
case 3:return A.k(null,v)}})
return A.l($async$O2,v)},
aDT(d){var w=this.id
if(w!=null&&(w.a.a&30)===0)w.iv(new B.tE(d))},
bhz(d){var w,v,u,t,s,r,q,p=this,o=B.f8U(d)
p.bhA(o.w)
if(o.x){p.Ju("go_away")
p.f.$1("O servi\xe7o de voz encerrou esta sess\xe3o. Toque em Falar agora para continuar.")
p.lz()
p.d.$1(C.tf)
return}if(o.a){p.Q=!0
p.d.$1(C.l1)
w=p.id
if(w!=null&&(w.a.a&30)===0)w.e5(0)
return}for(v=o.b,u=v.length,t=p.d,s=0;s<v.length;v.length===u||(0,A.L)(v),++s){r=v[s]
p.gw7().c_Y(r)
p.ze()
t.$1(C.j3)}p.fy=p.fy+o.c
p.go=p.go+o.d
if(o.e){p.gw7().cau()
t.$1(C.l1)}v=o.f
if(v||o.r){u=p.gw7()
q=u.d
if(q.gbA(q))u.aCH()
u=D.b.p(p.fy)
if(u.length!==0){p.e.$1(new B.l6("aluno",E.ewx(u),0))
p.fy=""}u=D.b.p(p.go)
if(u.length!==0){p.e.$1(new B.l6("professor",u,0))
p.go=""}if(v){p.aHG()
p.Ju("turno")
p.ze()
t.$1(C.l1)}}},
a2G(d){return this.bDw(d)},
bDw(d){var w=0,v=A.m(x.H),u=this
var $async$a2G=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(d.qm(C.dO2),$async$a2G)
case 2:u.y=f.jR(new B.bPD(u),new B.bPE(u))
return A.k(null,v)}})
return A.l($async$a2G,v)},
aUA(d,e){var w,v,u,t=this
if(!t.Q||t.as||t.ay)return
w=t.r
if(w!=null){v=x.N
u=x.K
w.giM().a.E(0,D.R.bn(A.a7(["clientContent",A.a7(["turns",A.a([A.a7(["role","user","parts",A.a([A.a7(["text",d],v,v)],x.m)],v,u)],x.A),"turnComplete",!0],v,u)],v,x.z),null))}t.ze()
if(!e)t.d.$1(C.j3)},
aUz(d){return this.aUA(d,!1)},
aUy(d,e){var w,v,u=this
if(!u.Q||u.as||u.ay||d.length===0)return
w=u.r
if(w!=null){v=x.N
w.giM().a.E(0,D.R.bn(A.a7(["realtimeInput",A.a7(["video",A.a7(["data",D.m_.gka().bL(d),"mimeType",e],v,v)],v,x.G)],v,x.z),null))}u.ze()},
c7i(d){return this.aUy(d,"image/jpeg")},
aRy(){var w=this,v=w.at
w.at=!v
if(v){if(w.cy.EP())w.a1m()
$.HV().sB(0,0)
$.HU().sB(0,!1)}else{w.cx.acg()
w.cy.EP()
w.ze()}return w.at},
Vd(d){return this.c65(d)},
c65(d){var w=0,v=A.m(x.H),u=this
var $async$Vd=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:u.ay=d
w=d?2:4
break
case 2:if(u.cy.EP())u.a1m()
$.HV().sB(0,0)
$.HU().sB(0,!1)
w=5
return A.b(u.gw7().abr(),$async$Vd)
case 5:w=3
break
case 4:u.cx.acg()
u.cy.EP()
u.ze()
w=6
return A.b(u.gw7().acx(),$async$Vd)
case 6:case 3:return A.k(null,v)}})
return A.l($async$Vd,v)},
Ib(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$Ib=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:o=s.w
o=o==null?null:o.V(0)
w=2
return A.b(x.x.b(o)?o:A.dq(o,x.H),$async$Ib)
case 2:s.w=null
u=4
o=s.r
o=o==null?null:o.giM().aM(0)
w=7
return A.b(x._.b(o)?o:A.dq(o,x.z),$async$Ib)
case 7:u=1
w=6
break
case 4:u=3
n=t.pop()
r=A.a2(n)
q=A.ak(n)
w=6
break
case 3:w=1
break
case 6:s.r=null
return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Ib,v)},
lz(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$lz=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.as){w=1
break}o=r.cy
if(o.EP())r.a1m()
if(!r.fx){r.fx=!0
r.Ju(r.fr?"teto_custo":"encerrada")}r.as=!0
r.cx.acg()
o.EP()
r.Q=!1
o=r.ch
if(o!=null)o.V(0)
r.ch=null
o=r.CW
if(o!=null)o.V(0)
r.CW=null
o=r.y
o=o==null?null:o.V(0)
n=x.H
m=x.x
w=3
return A.b(m.b(o)?o:A.dq(o,n),$async$lz)
case 3:r.y=null
t=5
o=r.x
o=o==null?null:o.aR(0)
w=8
return A.b(x.B.b(o)?o:A.dq(o,x.T),$async$lz)
case 8:t=2
w=7
break
case 5:t=4
k=s.pop()
q=A.a2(k)
p=A.ak(k)
w=7
break
case 4:w=2
break
case 7:o=r.x
o=o==null?null:o.m()
w=9
return A.b(m.b(o)?o:A.dq(o,n),$async$lz)
case 9:r.x=null
w=10
return A.b(r.gw7().m9(),$async$lz)
case 10:w=11
return A.b(r.Ib(),$async$lz)
case 11:r.d.$1(C.Av)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$lz,v)}}
B.aho.prototype={
gqe(){return this.e<=0&&this.a<=0&&this.c<=0},
cbX(d){var w=this,v=new B.c1s(),u=new B.c1r()
return new B.aho(u.$2(w.a,d.a),u.$2(w.b,d.b),u.$2(w.c,d.c),u.$2(w.d,d.d),u.$2(w.e,d.e),v.$2(w.f,d.f),v.$2(w.r,d.r),v.$2(w.w,d.w))},
gc5R(){var w,v,u,t,s,r,q,p,o=this,n=o.f,m=A.cs(n.gcb(n),x.N),l=o.r
m.v(0,l.gcb(l))
if(m.a===0){n=o.a
m=o.b
w=0+(n>m?n-m:0)*3/1e6+m*0.15/1e6}else for(m=A.cc(m,m.r,A.M(m).c),v=m.$ti.c,w=0;m.t();){u=m.d
if(u==null)u=v.a(u)
t=n.h(0,u)
if(t==null)t=0
s=l.h(0,u)
if(s==null)s=0
r=t>s?t-s:0
q=C.d3b.h(0,u)
if(q==null)q=0.75
u=C.d3c.h(0,u)
if(u==null)u=0.0375
w=w+r*q/1e6+s*u/1e6}n=o.w
if(n.gae(n)){n=o.c
w+=n*12/1e6}else{for(n=n.gc3(n),n=n.gT(n),p=0;n.t();){m=n.gC(n)
l=m.b
p+=l
m=C.d3d.h(0,m.a)
w+=l*(m==null?4.5:m)/1e6}n=o.c
if(n>p)w+=(n-p)*4.5/1e6}m=o.d
return m>0&&o.e>=o.a+n+m?w+m*4.5/1e6:w},
aJ(){var w,v,u,t,s,r=this,q=x.A,p=A.a([],q)
for(w=r.f,w=w.gc3(w),w=w.gT(w),v=x.N,u=x.K;w.t();){t=w.gC(w)
p.push(A.a7(["modality",t.a,"tokenCount",t.b],v,u))}w=A.a([],q)
for(t=r.r,t=t.gc3(t),t=t.gT(t);t.t();){s=t.gC(t)
w.push(A.a7(["modality",s.a,"tokenCount",s.b],v,u))}q=A.a([],q)
for(t=r.w,t=t.gc3(t),t=t.gT(t);t.t();){s=t.gC(t)
q.push(A.a7(["modality",s.a,"tokenCount",s.b],v,u))}return A.a7(["promptTokenCount",r.a,"cachedContentTokenCount",r.b,"responseTokenCount",r.c,"thoughtsTokenCount",r.d,"totalTokenCount",r.e,"promptTokensDetails",p,"cacheTokensDetails",w,"responseTokensDetails",q],v,x.z)}}
B.a_w.prototype={}
B.bEE.prototype={
cfP(d,e){var w,v,u=this
if(d.length===0)return C.SY
if(u.r){if(e)u.f=5
else{w=u.f
if(w>0)u.f=w-1}v=A.a([d],x.a)
if(!e&&u.f===0){u.r=!1
u.e=0
D.c.a9(u.d)
if(u.w){u.w=!1
return new B.a_w(v,!0)}}return new B.a_w(v,!1)}w=u.d
w.push(d)
while(w.length>5)D.c.iG(w,0)
if(!e){u.e=0
while(w.length>3)D.c.iG(w,0)
return C.SY}if(++u.e<2)return C.SY
u.w=u.r=!0
u.f=5
v=A.I(w,x.p)
D.c.a9(w)
return new B.a_w(v,!1)},
EP(){var w=this,v=w.w
w.w=w.r=!1
w.f=w.e=0
D.c.a9(w.d)
return v}}
B.l6.prototype={}
B.zP.prototype={}
B.tE.prototype={
q(d){return this.a},
$ibG:1}
B.aJU.prototype={
j4(){var w=0,v=A.m(x.H),u=this,t,s
var $async$j4=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.ae9(),$async$j4)
case 2:w=3
return A.b(u.asW(0),$async$j4)
case 3:t=e
w=u.r==null?4:5
break
case 4:w=6
return A.b(D.KB.pE(t.f).hz(0),$async$j4)
case 6:s=e
u.r=A.dj("data:"+t.e+";base64,"+s,0,null)
case 5:return A.k(null,v)}})
return A.l($async$j4,v)},
DH(){return new A.a_6(null,J.a0(this.r),null,this.a)}}
B.aJT.prototype={}
B.c3q.prototype={
bUI(d,e){var w=this.aqj$
if(w!=null)w.V(0)
return},
a17(){var w=0,v=A.m(x.H),u=this,t
var $async$a17=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.aqj$
if(t!=null)t.V(0)
t=A.dq(null,x.z)
w=2
return A.b(t,$async$a17)
case 2:u.c7P$=null
return A.k(null,v)}})
return A.l($async$a17,v)}}
B.cQp.prototype={
bKv(d,e,f,g){var w,v=this,u=null
v.Lg$=new A.fa(u,u,x.Y)
v.a9b$=new A.fa(u,u,x.U)
g.ao3().eQ(new B.cQu(v,d,e,f,g))
w=v.Lg$
w.toString
return new A.eh(w,A.M(w).i("eh<1>"))},
Cd(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$Cd=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.aqk$
r=r==null?null:r.V(0)
t=x.H
s=x.x
w=2
return A.b(s.b(r)?r:A.dq(r,t),$async$Cd)
case 2:u.aqk$=null
r=u.aql$
r=r==null?null:r.V(0)
w=3
return A.b(s.b(r)?r:A.dq(r,t),$async$Cd)
case 3:u.aql$=null
r=u.Lg$
r=r==null?null:r.aM(0)
t=x.z
s=x._
w=4
return A.b(s.b(r)?r:A.dq(r,t),$async$Cd)
case 4:u.Lg$=null
r=u.a9b$
r=r==null?null:r.aM(0)
w=5
return A.b(s.b(r)?r:A.dq(r,t),$async$Cd)
case 5:u.a9b$=null
return A.k(null,v)}})
return A.l($async$Cd,v)}}
B.cRM.prototype={
amJ(d){return this.bUS(d)},
bUS(d){var w=0,v=A.m(x.r),u,t=this,s
var $async$amJ=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(t.wL$==null)t.wL$=new A.fa(null,null,x.l)
t.a9c$=d.hl(new B.cRN(t),new B.cRO(t),new B.cRP(t))
s=t.wL$
s.toString
u=new A.eh(s,A.M(s).i("eh<1>"))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$amJ,v)},
DC(){var w=0,v=A.m(x.H),u=this,t
var $async$DC=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a9c$
t=t==null?null:t.V(0)
w=2
return A.b(x.x.b(t)?t:A.dq(t,x.H),$async$DC)
case 2:u.a9c$=null
t=u.wL$
t=t==null?null:t.aM(0)
w=3
return A.b(x._.b(t)?t:A.dq(t,x.z),$async$DC)
case 3:u.wL$=null
return A.k(null,v)}})
return A.l($async$DC,v)}}
B.ax1.prototype={
bc9(){var w=new B.bbh(this).$0()
this.c!==$&&A.bR()
this.c=w},
qm(d){var w=this
if(w.d==null)w.d=w.bKv($.Dz(),w.a,w.gbxU(),w.b)
return w.qS(new B.bbm(w,d),x.r)},
aR(d){return this.qS(new B.bbn(this),x.T)},
uu(){return this.qS(new B.bbl(this),x.y)},
c9q(){return this.qS(new B.bbk(this,!0),x.y)},
v3(){return this.qS(new B.bbj(this),x.g)},
m(){return this.qS(new B.bbi(this),x.H)},
bxV(d){var w,v=this
switch(d.a){case 0:case 2:w=v.aqj$
if(w!=null)w.V(0)
break
case 1:v.bUI(v.gcaU(),v.gb0M())
break}},
qS(d,e){return this.bRN(d,e,e)},
bRN(d,e,f){var w=0,v=A.m(f),u,t=2,s=[],r=[],q=this,p,o
var $async$qS=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=q.c
o===$&&A.e()
w=3
return A.b(o,$async$qS)
case 3:o=q.b
w=4
return A.b(o.ao3(),$async$qS)
case 4:t=5
w=8
return A.b(d.$0(),$async$qS)
case 8:p=h
u=p
r=[1]
w=6
break
r.push(7)
w=6
break
case 5:r=[2]
case 6:t=2
o.kF(0)
w=r.pop()
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$qS,v)}}
B.aN0.prototype={}
B.aN1.prototype={}
B.aN2.prototype={}
B.bOB.prototype={
ao3(){var w=new A.b0($.bc,x.k),v=new A.bK(w,x.c),u=this.b+1
if(u<=1){this.b=u
v.e5(0)}else this.c.j3(0,v)
return w},
kF(d){var w,v=this,u=v.b
if(u===0)throw A.y(A.aW("Unable to release semaphore."));--u
v.b=u
w=v.c
if(!w.gae(0)){v.b=u+1
w.uO().e5(0)}}}
B.b9p.prototype={}
B.b9k.prototype={
P(){return"AndroidAudioSource."+this.b}}
B.baj.prototype={
P(){return"AudioManagerMode."+this.b}}
B.bai.prototype={
P(){return"AudioInterruptionMode."+this.b}}
B.bt0.prototype={
eo(){return A.a7(["categoryOptions",new A.ab(C.cfr,new B.bt1(),x.Q).a5(0,","),"allowHapticsAndSystemSoundsDuringRecording",!1],x.N,x.z)}}
B.EC.prototype={
P(){return"IosAudioCategoryOption."+this.b}}
B.aGP.prototype={
aTv(d,e,f,g,h,i){var w=this,v=i==null?w.c:i,u=h==null?w.d:h,t=e!=null?e.a:w.e,s=d==null?w.f:d,r=f==null?w.r:f,q=g==null?w.w:g
return new B.aGP(w.a,w.b,v,u,t,s,r,q,w.x,w.y,w.z,w.Q,w.as)},
c5i(d,e,f,g,h){return this.aTv(d,null,e,f,g,h)},
c3n(d){var w=null
return this.aTv(w,d,w,w,w,w)},
eo(){var w=this,v=w.x,u=x.N,t=x.z
return A.a7(["encoder",w.a.b,"bitRate",w.b,"sampleRate",w.c,"numChannels",w.d,"device",null,"autoGain",w.f,"echoCancel",w.r,"noiseSuppress",w.w,"androidConfig",A.a7(["useLegacy",!1,"muteAudio",!1,"manageBluetooth",!0,"audioSource",v.d.b,"speakerphone",v.e,"audioManagerMode",v.f.b],u,t),"iosConfig",w.y.eo(),"audioInterruption",w.z.a,"audioRouteChange",w.Q.a,"streamBufferSize",w.as],u,t)},
q(d){var w=this
return"RecordConfig(\n  encoder: "+w.a.q(0)+",\n  bitRate: "+w.b+",\n  sampleRate: "+w.c+",\n  numChannels: "+w.d+",\n  device: "+A.n(w.e)+",\n  autoGain: "+w.f+",\n  echoCancel: "+w.r+",\n  noiseSuppress: "+w.w+",\n  audioInterruption: "+w.z.q(0)+",\n  audioRouteChange: "+w.Q.q(0)+",\n  streamBufferSize: "+w.as+",\n)"}}
B.Ok.prototype={
aBx(d,e){var w=this.b
if((w.b&4)!==0)return
w.E(0,new B.Xb(d,e))
w.aM(0)},
auY(d){var w
if((this.b.b&4)!==0)throw A.y(B.eaV())
w=A.bO(d)
w.toString
this.a.send(w)},
pJ(d,e,f){return this.c2i(0,e,f)},
c2i(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$pJ=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:o=u.b
if((o.b&4)!==0)throw A.y(B.eaV())
t=e!=null
s=!1
if(t)if(e!==1000)s=!(e>=3000&&e<=4999)
if(s)A.ay(A.d3("Invalid argument: "+A.n(e)+", close code must be 1000 or in the range 3000-4999",null))
s=f!=null
if(s&&D.cU.bL(f).length>123)A.ay(A.hK(f,"reason","reason must be <= 123 bytes long when encoded as UTF-8"))
o.aM(0)
if(t){o=s
r=e
q=f}else{q=null
r=null
o=!1}if(o){p=t?q:f
if(p==null)p=A.bl(p)
u.a.close(r,p)}else{o=u.a
if(t)o.close(e)
else o.close()}return A.k(null,v)}})
return A.l($async$pJ,v)},
$ieaU:1}
B.GP.prototype={}
B.a0X.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.a0X&&e.a===this.a},
gG(d){return D.b.gG(this.a)}}
B.Wq.prototype={
u(d,e){var w,v,u,t
if(e==null)return!1
if(e instanceof B.Wq&&e.a.length===this.a.length){for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(u[t]!==w[t])return!1
return!0}return!1},
gG(d){return A.hn(this.a)},
q(d){return"BinaryDataReceived("+A.n(this.a)+")"}}
B.Xb.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.Xb&&e.a===this.a&&e.b===this.b},
gG(d){return A.hn([this.a,this.b])},
q(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.a1L.prototype={
q(d){var w=this.a
if(w.length===0)return"WebSocketException"
else return"WebSocketException: "+w},
$ibG:1}
B.a1K.prototype={
q(d){var w=this.a
if(w.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+w}}
B.b92.prototype={
gaSG(){return this.b},
gaSH(){return this.c},
gaYO(d){return this.f.a},
gkJ(d){var w=this.r.b
w===$&&A.e()
w=w.b
w===$&&A.e()
return new A.fU(w,A.M(w).i("fU<1>"))},
giM(){var w,v=this,u=v.w
if(u===$){w=v.r.b
w===$&&A.e()
w=w.a
w===$&&A.e()
u=v.w=new B.b3C(v,w)}return u},
bc7(d){d.cO(new B.b96(this),new B.b97(this),x.P)}}
B.b3C.prototype={
pJ(d,e,f){var w=this.b
w.d=e
w.e=f
return this.avR(0)},
aM(d){return this.pJ(0,null,null)}}
var z=a.updateTypes(["~()","~(@)","a3<C>()","a3<y_>()","~(pn)","c(EC)","bv(eaU)","~(GP)","eQl({instrucaoInicial:c?,onErro!~(c),onStatus!~(rJ),onTranscricao!~(l6),somenteAudio!C,token!zP})"])
B.e1f.prototype={
$1(d){var w
if(x.f.b(d)){w=J.t(d,"text")
w=A.n(w==null?"":w)}else w=""
return w},
$S:106}
B.e6k.prototype={
$2(d,e){var w,v,u,t
for(w=e.length,v=this.a,u=v.$flags|0,t=0;t<w;++t){u&2&&A.bt(v,9)
v.setUint8(d+t,e.charCodeAt(t))}},
$S:1384}
B.cg_.prototype={
$0(){return this.a.b.ek(0)},
$S:3}
B.cg0.prototype={
$2(d,e){return null},
$S:34}
B.cg2.prototype={
$1(d){var w=0,v=A.m(x.P),u,t=this,s,r
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=t.a
if(r.x||r.w){w=1
break}s=r.b
w=3
return A.b(s.hr(1),$async$$1)
case 3:w=4
return A.b(s.av0(B.eqO(B.ezR(new Uint8Array(4800))),!1),$async$$1)
case 4:r.f=!1
r.aKa().bQ(new B.cg1(r))
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:219}
B.cg1.prototype={
$2(d,e){this.a.r=!1},
$S:18}
B.cg3.prototype={
$2(d,e){this.a.r=!1},
$S:18}
B.cfY.prototype={
$1(d){},
$S:24}
B.cfZ.prototype={
$1(d){this.a.a=d},
$S:36}
B.cfW.prototype={
$1(d){var w=0,v=A.m(x.P),u,t=this,s,r,q
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=t.a
if(q.x){w=1
break}w=3
return A.b(q.c.E(0,B.eqO(t.b)),$async$$1)
case 3:w=4
return A.b(q.Cw(),$async$$1)
case 4:if(!q.z){s=q.b.k3
s=(s.e.b!==D.bj?s.gB(0):null).b}else s=!0
if(s){w=1
break}w=5
return A.b(q.Iz(),$async$$1)
case 5:r=f
w=r!=null&&!q.x?6:7
break
case 6:q.f=!1
w=8
return A.b(q.Cw(),$async$$1)
case 8:w=9
return A.b(q.Iz(),$async$$1)
case 9:r=f
case 7:if(r!=null)throw A.y(r)
q.y=!1
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:219}
B.cfX.prototype={
$2(d,e){this.a.aza(d,e)},
$S:18}
B.cg4.prototype={
$1(d){var w=0,v=A.m(x.P),u=this,t
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.b.aR(0),$async$$1)
case 2:t.c=B.ej8(C.adT)
t.w=t.f=!1
return A.k(null,v)}})
return A.l($async$$1,v)},
$S:219}
B.cg5.prototype={
$1(d){},
$S:13}
B.e4c.prototype={
$1(d){},
$S:2}
B.bPF.prototype={
$0(){var w=this.a
if(w.as||!w.Q)return
w.Ju("inatividade")
w.f.$1("Fechei a conversa depois de quase 2 minutos sem fala para n\xe3o gastar \xe0 toa. Toque em Falar agora para continuar.")
w.lz()
w.d.$1(C.tf)},
$S:0}
B.bPA.prototype={
$1(d){var w=this.a
if(!w.Q)w.aDT(y.a)
else if(!w.as)w.f.$1("Conex\xe3o inst\xe1vel com o professor ao vivo.")},
$S:36}
B.bPz.prototype={
$0(){var w=this.b.c,v=w==null?null:D.b.p(w)
if(v==null)v=""
w=this.a
if(!w.Q){w.aDT(v.length!==0?"Sess\xe3o ao vivo recusada: "+v:y.a)
return}w.Q=!1
if(!w.as){if(v.length!==0)w.f.$1(v)
w.d.$1(C.tf)}},
$S:0}
B.bPB.prototype={
$0(){return A.ay(C.asO)},
$S:168}
B.bPC.prototype={
$0(){return A.ay(C.asO)},
$S:168}
B.bPD.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this.a
if(!n.Q||!n.ax||!n.at||n.ay||n.as||d.length===0)return
w=n.cx
v=n.cy.cfP(w.cfO(d),w.r)
for(w=v.a,u=w.length,t=x.N,s=x.G,r=x.z,q=0;p=w.length,q<p;w.length===u||(0,A.L)(w),++q){o=w[q]
p=n.r
if(p!=null)p.giM().a.E(0,D.R.bn(A.a7(["realtimeInput",A.a7(["audio",A.a7(["data",D.m_.gka().bL(o),"mimeType","audio/pcm;rate=16000"],t,t)],t,s)],t,r),null))}if(p!==0)n.ze()
if(v.b)n.a1m()},
$S:594}
B.bPE.prototype={
$1(d){var w=this.a
if(!w.as)w.f.$1("O microfone parou de responder. Encerre e tente de novo.")},
$S:36}
B.c1q.prototype={
$1(d){var w=A.c8(J.t(this.a,d))
w=w==null?null:D.k.ab(w)
return w==null?0:w},
$S:94}
B.c1s.prototype={
$2(d,e){var w,v,u,t,s=x.N,r=A.cs(d.gcb(d),s)
r.v(0,e.gcb(e))
s=A.J(s,x.S)
for(r=A.cc(r,r.r,A.M(r).c),w=r.$ti.c;r.t();){v=r.d
if(v==null)v=w.a(v)
u=d.h(0,v)
if(u==null)u=0
t=e.h(0,v)
if(u>(t==null?0:t)){u=d.h(0,v)
u.toString}else{u=e.h(0,v)
u.toString}s.n(0,v,u)}return s},
$S:1386}
B.c1r.prototype={
$2(d,e){return d>e?d:e},
$S:43}
B.c0G.prototype={
$2(d,e){var w=typeof d=="number"?d:A.vh(A.n(d))
return w!=null&&w>0?w:e},
$S:1387}
B.cQu.prototype={
$0(){var w,v,u,t=this
try{w=t.a
v=t.b
u=t.c
w.aqk$=v.aY_(u).jR(new B.cQq(w,t.d),new B.cQr(w))
w.aql$=v.aY0(u).jR(new B.cQs(w),new B.cQt())}finally{t.e.kF(0)}},
$S:12}
B.cQq.prototype={
$1(d){var w,v=this.a.Lg$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.b9(u,d)
this.b.$1(d)},
$S:518}
B.cQr.prototype={
$1(d){var w,v=this.a.Lg$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)u.hu(d)},
$S:13}
B.cQs.prototype={
$1(d){var w,v=this.a.a9b$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.b9(u,d)},
$S:517}
B.cQt.prototype={
$1(d){},
$S:13}
B.cRN.prototype={
$1(d){var w,v,u=this.a.wL$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.E(0,d)},
$S:594}
B.cRP.prototype={
$2(d,e){var w,v,u=this.a.wL$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.dK(d,e)},
$S:18}
B.cRO.prototype={
$0(){var w=this.a,v=w.wL$
w.a9c$=w.wL$=null
if(v!=null)v.aM(0)},
$S:0}
B.bbh.prototype={
$0(){var w=0,v=A.m(x.P),u=1,t=[],s=[],r=this,q,p
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:q=r.a
p=q.b
w=2
return A.b(p.ao3(),$async$$0)
case 2:u=3
w=6
return A.b($.Dz().a86(0,q.a),$async$$0)
case 6:s.push(5)
w=4
break
case 3:s=[1]
case 4:u=1
p.kF(0)
w=s.pop()
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:25}
B.bbm.prototype={
$0(){var w=0,v=A.m(x.r),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(s.DC(),$async$$0)
case 3:r=s
w=4
return A.b($.Dz().Nw(s.a,t.b),$async$$0)
case 4:u=r.amJ(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:516}
B.bbn.prototype={
$0(){var w=0,v=A.m(x.T),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b($.Dz().o2(0,s.a),$async$$0)
case 3:r=e
w=4
return A.b(s.DC(),$async$$0)
case 4:u=r
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:522}
B.bbl.prototype={
$0(){return $.Dz().LB(this.a.a)},
$S:152}
B.bbk.prototype={
$0(){return $.Dz().VZ(this.a.a,this.b)},
$S:152}
B.bbj.prototype={
$0(){return $.Dz().MO(this.a.a)},
$S:1388}
B.bbi.prototype={
$0(){var w=0,v=A.m(x.H),u=1,t=[],s=[],r=this,q
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=2
q=r.a
w=5
return A.b(q.a17(),$async$$0)
case 5:w=6
return A.b(q.DC(),$async$$0)
case 6:q=q.a
w=9
return A.b($.Dz().LB(q),$async$$0)
case 9:w=e?7:8
break
case 7:w=10
return A.b($.Dz().o2(0,q),$async$$0)
case 10:case 8:s.push(4)
w=3
break
case 2:s=[1]
case 3:u=1
q=r.a
w=11
return A.b(q.Cd(),$async$$0)
case 11:w=12
return A.b($.Dz().fH(q.a),$async$$0)
case 12:w=s.pop()
break
case 4:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.c1v.prototype={
$1(d){return D.b.aV(D.m.n6(d,16),2,"0")},
$S:33}
B.bt1.prototype={
$1(d){return d.b},
$S:z+5}
B.bdb.prototype={
$1(d){this.a.cV(0,this.b)},
$S:15}
B.bdc.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.iv(new B.a1L("Failed to connect WebSocket"))
else this.b.aBx(1006,"error")},
$S:15}
B.bdd.prototype={
$1(d){var w,v,u=this.a.b
if((u.b&4)!==0)return
w=d.data
w.toString
v=A.eq()
if(typeof w==="string")v.b=new B.a0X(A.bl(w))
else if(typeof w==="object"&&A.iv(A.iG(w),"ArrayBuffer"))v.b=new B.Wq(A.Zf(x.i.a(w),0,null))
else throw A.y(A.aW("unexpected message type: "+J.bb(w).q(0)))
u.E(0,v.bs())},
$S:8}
B.bde.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cV(0,this.b)
this.b.aBx(d.code,d.reason)},
$S:15}
B.b96.prototype={
$1(d){var w=d.b,v=this.a
new A.fU(w,A.M(w).i("fU<1>")).cZ(new B.b93(v))
w=v.r.a
w===$&&A.e()
w=w.b
w===$&&A.e()
new A.fU(w,A.M(w).i("fU<1>")).Fs(new B.b94(d),new B.b95(v,d))
v.f.e5(0)},
$S:z+6}
B.b93.prototype={
$1(d){var w,v,u,t,s,r=null
A:{w=d instanceof B.a0X
v=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.e()
w=w.a
w===$&&A.e()
w.E(0,v)
break A}w=d instanceof B.Wq
u=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.e()
w=w.a
w===$&&A.e()
w.E(0,u)
break A}w=d instanceof B.Xb
if(w){t=d.a
s=d.b}else{s=r
t=s}if(w){w=this.a
w.b=t
w.c=s
w=w.r.a
w===$&&A.e()
w=w.a
w===$&&A.e()
w.aM(0)}}},
$S:z+7}
B.b94.prototype={
$1(d){var w,v,u,t,s,r,q
try{A:{w=d
v=null
s=typeof w=="string"
if(s)v=w
if(s){s=this.a
r=v
if((s.b.b&4)!==0)A.ay(B.eaV())
r=A.bO(r)
r.toString
s.a.send(r)
break A}u=null
s=x.p.b(w)
if(s)u=w
if(s){this.a.auY(u)
break A}t=null
s=x.L.b(w)
if(s)t=w
if(s){this.a.auY(new Uint8Array(A.jg(t)))
break A}s=A.bW("Cannot send "+J.bb(d).q(0))
throw A.y(s)}}catch(q){if(!(A.a2(q) instanceof B.a1K))throw q}},
$S:21}
B.b95.prototype={
$0(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
r=s.a
w=6
return A.b(s.b.pJ(0,r.d,r.e),$async$$0)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
if(!(A.a2(p) instanceof B.a1K))throw p
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.b97.prototype={
$1(d){var w,v=d instanceof A.zN?d:new A.a1J(J.a0(d)),u=this.a
u.f.iv(v)
u=u.r.a
u===$&&A.e()
w=u.a
w===$&&A.e()
w.hu(v)
u=u.a
u===$&&A.e()
u.aM(0)},
$S:36};(function installTearOffs(){var w=a.installStaticTearOff,v=a._instance_0u,u=a._instance_1u
w(B,"eyu",0,null,["$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token"],["f6n"],8,0)
var t
v(t=B.aIW.prototype,"gbFP","aHG",0)
u(t,"gbhy","bhz",1)
v(t=B.ax1.prototype,"gcaU","uu",2)
v(t,"gb0M","v3",3)
u(t,"gbxU","bxV",4)})();(function inheritance(){var w=a.mixin,v=a.inheritMany,u=a.inherit
v(A.T,[B.bAk,B.P4,B.cfV,B.aIW,B.aho,B.a_w,B.bEE,B.l6,B.zP,B.tE,B.aJT,B.c3q,B.cQp,B.cRM,B.aN0,B.bOB,B.b9p,B.bt0,B.aGP,B.Ok,B.GP,B.a1L])
v(A.eR,[B.rJ,B.b9k,B.baj,B.bai,B.EC])
v(A.bD,[B.e1f,B.cg2,B.cfY,B.cfZ,B.cfW,B.cg4,B.cg5,B.e4c,B.bPA,B.bPD,B.bPE,B.c1q,B.cQq,B.cQr,B.cQs,B.cQt,B.cRN,B.c1v,B.bt1,B.bdb,B.bdc,B.bdd,B.bde,B.b96,B.b93,B.b94,B.b97])
v(A.cn,[B.e6k,B.cg0,B.cg1,B.cg3,B.cfX,B.c1s,B.c1r,B.c0G,B.cRP])
u(B.aJU,A.kp)
u(B.aSe,B.aJU)
v(A.c3,[B.cg_,B.bPF,B.bPz,B.bPB,B.bPC,B.cQu,B.cRO,B.bbh,B.bbm,B.bbn,B.bbl,B.bbk,B.bbj,B.bbi,B.b95])
u(B.aN1,B.aN0)
u(B.aN2,B.aN1)
u(B.ax1,B.aN2)
v(B.GP,[B.a0X,B.Wq,B.Xb])
u(B.a1K,B.a1L)
u(B.b92,A.afZ)
u(B.b3C,A.ON)
w(B.aN0,B.c3q)
w(B.aN1,B.cQp)
w(B.aN2,B.cRM)})()
A.bm(b.typeUniverse,JSON.parse('{"aSe":{"kp":[],"mi":[]},"tE":{"bG":[]},"aJU":{"kp":[],"mi":[]},"Ok":{"eaU":[]},"a0X":{"GP":[]},"Wq":{"GP":[]},"Xb":{"GP":[]},"a1L":{"bG":[]},"a1K":{"bG":[]},"b3C":{"fY":["@"]}}'))
var y={a:"N\xe3o foi poss\xedvel conectar ao professor ao vivo."}
var x=(function rtii(){var w=A.D
return{g:w("y_"),E:w("Ok"),d:w("B0<@>"),M:w("a6<c,T>"),w:w("a6<c,c>"),J:w("a6<c,O>"),_:w("a3<@>"),B:w("a3<c?>"),x:w("a3<~>"),O:w("o<a3<~>>"),A:w("o<S<c,T>>"),m:w("o<S<c,c>>"),s:w("o<c>"),a:w("o<iE>"),o:w("aV"),j:w("K<@>"),L:w("K<p>"),G:w("S<c,c>"),f:w("S<@,@>"),Q:w("ab<EC,c>"),i:w("BQ"),P:w("bv"),K:w("T"),b:w("aJT"),r:w("ca<iE>"),N:w("c"),p:w("iE"),W:w("GP"),Y:w("fa<pn>"),U:w("fa<wY>"),l:w("fa<iE>"),V:w("bK<Ok>"),c:w("bK<@>"),h:w("bK<~>"),C:w("rT<aV>"),e:w("b0<Ok>"),k:w("b0<@>"),D:w("b0<~>"),y:w("C"),z:w("@"),S:w("p"),X:w("T?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.ans={text:0}
C.b4w=new A.aP(11e7)
C.zm=w([],x.a)
C.a2n=new B.P4(!1,C.zm,"","",!1,!1,!1,null,!1)
C.bDT=new B.EC(3,"defaultToSpeaker")
C.bDS=new B.EC(2,"allowBluetooth")
C.bDU=new B.EC(5,"allowBluetoothA2DP")
C.cfr=w([C.bDT,C.bDS,C.bDU],A.D("o<EC>"))
C.adT=w([],A.D("o<mi>"))
C.def={model:0,generationConfig:1,systemInstruction:2,inputAudioTranscription:3,outputAudioTranscription:4,contextWindowCompression:5,realtimeInputConfig:6}
C.dgj={responseModalities:0,maxOutputTokens:1,thinkingConfig:2,speechConfig:3}
C.ccN=w(["AUDIO"],x.s)
C.dhp={thinkingLevel:0}
C.d80=new A.a6(C.dhp,["MINIMAL"],x.w)
C.dgH={languageCode:0,voiceConfig:1}
C.dh6={prebuiltVoiceConfig:0}
C.dhH={voiceName:0}
C.d7O=new A.a6(C.dhH,["Charon"],x.w)
C.d6x=new A.a6(C.dh6,[C.d7O],A.D("a6<c,S<c,c>>"))
C.d1r=new A.a6(C.dgH,["pt-BR",C.d6x],x.M)
C.d3a=new A.a6(C.dgj,[C.ccN,1250,C.d80,C.d1r],x.M)
C.dh4={parts:0}
C.d28=new A.a6(C.ans,["Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Fale sempre em portugu\xeas do Brasil, com voz masculina, linguagem simples e direta. Responda normalmente em 20 a 40 segundos: ideia central, exemplo curto e uma pergunta ou fechamento. S\xf3 alongue se o aluno pedir. N\xe3o invente lei, artigo, s\xfamula ou julgado; se n\xe3o souber, diga que precisa conferir. Em imagem de estudo, diga o tema e explique o que est\xe1 vis\xedvel; se n\xe3o for estudo, pe\xe7a com bom humor para apontar para livro, slide, caderno ou tela."],x.w)
C.ckT=w([C.d28],x.m)
C.d0H=new A.a6(C.dh4,[C.ckT],A.D("a6<c,K<S<c,c>>>"))
C.dgI={languageCodes:0}
C.cXG=w(["pt-BR"],x.s)
C.amV=new A.a6(C.dgI,[C.cXG],A.D("a6<c,K<c>>"))
C.dhr={triggerTokens:0,slidingWindow:1}
C.dhn={targetTokens:0}
C.d6e=new A.a6(C.dhn,["5000"],x.w)
C.d6G=new A.a6(C.dhr,["10000",C.d6e],x.M)
C.dfx={automaticActivityDetection:0,activityHandling:1,turnCoverage:2}
C.dgF={disabled:0,startOfSpeechSensitivity:1,endOfSpeechSensitivity:2,prefixPaddingMs:3,silenceDurationMs:4}
C.d1D=new A.a6(C.dgF,[!1,"START_SENSITIVITY_HIGH","END_SENSITIVITY_LOW",200,800],x.M)
C.d7y=new A.a6(C.dfx,[C.d1D,"START_OF_ACTIVITY_INTERRUPTS","TURN_INCLUDES_ONLY_ACTIVITY"],x.M)
C.d1w=new A.a6(C.def,["models/gemini-live-1",C.d3a,C.d0H,C.amV,C.amV,C.d6G,C.d7y],A.D("a6<c,@>"))
C.S1={TEXT:0,AUDIO:1,IMAGE:2,VIDEO:3,DOCUMENT:4}
C.d3b=new A.a6(C.S1,[0.75,3,1,1,0.75],x.J)
C.d3c=new A.a6(C.S1,[0.0375,0.15,0.05,0.05,0.0375],x.J)
C.d3d=new A.a6(C.S1,[4.5,12,4.5,4.5,4.5],x.J)
C.Av=new B.rJ(0,"inativo")
C.of=new B.rJ(1,"conectando")
C.l1=new B.rJ(2,"ouvindo")
C.j3=new B.rJ(3,"falando")
C.wn=new B.rJ(4,"erro")
C.tf=new B.rJ(5,"encerrado")
C.asO=new B.tE(y.a)
C.asP=new B.tE("N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo.")
C.dAY=new B.tE("Sess\xe3o encerrada.")
C.aD5=new B.b9k(7,"voiceCommunication")
C.aG0=new B.baj(3,"modeInCommunication")
C.aDk=new B.b9p(C.aD5,!0,C.aG0)
C.aOr=new B.bt0()
C.aFV=new B.bai(1,"pause")
C.dO2=new B.aGP(D.aFU,128e3,16e3,1,null,!0,!0,!0,C.aDk,C.aOr,C.aFV,D.X2,4096)
C.SY=new B.a_w(C.zm,!1)
C.fdg=new B.aho(0,0,0,0,0,D.jK,D.jK,D.jK)})();(function staticFields(){$.dVa=null})();(function lazyInitializers(){var w=a.lazyFinal
w($,"fk_","eCd",()=>A.en3())})()};
(a=>{a["etACN6Q6Twz58Z5dHzuVepOx+zc="]=a.current})($__dart_deferred_initializers__);