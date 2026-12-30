((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={bzW:function bzW(){var _=this
_.d=0.004
_.e=1
_.f=0
_.r=!1
_.w=0},
eck(d){return d?"Precisamos da sua c\xe2mera e microfone. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe C\xe2mera e Microfone em Permitir.":"Precisamos da permiss\xe3o do microfone para voc\xea conversar com o professor. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe Microfone em Permitir."},
e21(d,e,f,g){return B.f8h(d,e,f,g)},
f8h(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$e21=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(f.length===0||g.gqf()){w=1
break}t=4
n=$.b4().b
n===$&&A.e()
r=n
q=r.gaP().e.a
if(q==null){w=1
break}n=r.ax
n===$&&A.e()
m=x.N
l=A.a6(["Authorization","Bearer "+q.c],m,m)
w=7
return A.b(n.kw("me-explique-token",A.a6(["acao","uso","sessaoId",f,"uso",g.aJ(),"duracaoSegundos",d,"motivo",e],m,x.K),l).aH(0,D.eH),$async$e21)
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
return A.l($async$e21,v)},
f5u(d){var w,v,u,t,s,r,q,p,o,n,m,l=d
if(x.L.b(l))l=D.aZ.a8b(0,l,!0)
if(typeof l=="string")try{l=D.R.bw(0,l,null)}catch(u){return C.a2h}t=x.f
if(!t.b(l))return C.a2h
s=B.eQu(J.v(l,"usageMetadata"))
if(J.v(l,"setupComplete")!=null)return new B.P3(!0,C.zh,"","",!1,!1,!1,s,!1)
if(J.v(l,"goAway")!=null)return new B.P3(!1,C.zh,"","",!1,!1,!1,s,!0)
r=J.v(l,"serverContent")
if(!t.b(r))return new B.P3(!1,C.zh,"","",!1,!1,!1,s,!1)
w=A.a([],x.a)
q=J.R(r)
p=q.h(r,"modelTurn")
if(t.b(p)&&x.j.b(J.v(p,"parts")))for(o=J.ag(x.j.a(J.v(p,"parts")));o.t();){n=o.gC(o)
if(!t.b(n))continue
v=J.v(n,"inlineData")
m=!1
if(t.b(v))if(typeof J.v(v,"data")=="string"){m=J.v(v,"mimeType")
m=A.n(m==null?"":m)
m=A.dm(m,"audio",0)}if(m)try{J.be(w,D.n9.bL(A.bk(J.v(v,"data"))))}catch(u){}}t=new B.dZL()
return new B.P3(!1,w,t.$1(q.h(r,"inputTranscription")),t.$1(q.h(r,"outputTranscription")),J.D(q.h(r,"interrupted"),!0),J.D(q.h(r,"turnComplete"),!0),J.D(q.h(r,"generationComplete"),!0),s,!1)},
ewL(d){var w,v=new DataView(new ArrayBuffer(44)),u=new B.e3S(v)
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
u=A.I(J.ng(D.el.gcS(v)),x.S)
D.c.v(u,d)
return new Uint8Array(A.jc(u))},
eoa(d){var w=D.le.xv()
return new B.aRO(d,null,null,w)},
eo3(d){var w=A.pJ(),v=B.egz(C.adH),u=$.xI()
return new B.ceM(d,w,v,new A.CV(u),A.dx(null,x.H))},
evp(){var w=$.dSZ;(w==null?$.dSZ=B.eo3(new B.e1M()):w).ape()},
f3_(d,e,f,g,h,i){return new B.aIw(i,h,d,f,g,e,new B.bzW(),new B.bEj(A.a([],x.a)),C.fbf)},
rz:function rz(d,e){this.a=d
this.b=e},
P3:function P3(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dZL:function dZL(){},
e3S:function e3S(d){this.a=d},
aRO:function aRO(d,e,f,g){var _=this
_.Q=d
_.r=null
_.c=e
_.d=f
_.a=g
_.b=null},
ceM:function ceM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.z=_.y=_.x=_.w=_.r=_.f=!1},
ceR:function ceR(d){this.a=d},
ceS:function ceS(){},
ceU:function ceU(d){this.a=d},
ceT:function ceT(d){this.a=d},
ceV:function ceV(d){this.a=d},
ceP:function ceP(){},
ceQ:function ceQ(d){this.a=d},
ceN:function ceN(d,e){this.a=d
this.b=e},
ceO:function ceO(d){this.a=d},
ceW:function ceW(d){this.a=d},
ceX:function ceX(){},
e1M:function e1M(){},
aIw:function aIw(d,e,f,g,h,i,j,k,l){var _=this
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
bPd:function bPd(d){this.a=d},
bP8:function bP8(d){this.a=d},
bP7:function bP7(d,e){this.a=d
this.b=e},
bP9:function bP9(){},
bPa:function bPa(){},
bPb:function bPb(d){this.a=d},
bPc:function bPc(d){this.a=d},
ea4(d){var w,v,u,t,s,r,q,p=A.K(x.N,x.S)
if(!x.j.b(d))return p
for(w=J.ag(d),v=x.f;w.t();){u=w.gC(w)
if(!v.b(u))continue
t=J.R(u)
s=t.h(u,"modality")
r=D.b.p(A.n(s==null?"":s)).toUpperCase()
t=A.c6(t.h(u,"tokenCount"))
q=t==null?null:D.k.aa(t)
if(q==null)q=0
if(r.length===0||q<=0)continue
t=p.h(0,r)
p.n(0,r,(t==null?0:t)+q)}return p},
eQu(d){var w,v,u
if(!x.f.b(d))return null
w=new B.c0O(d)
v=J.R(d)
u=new B.ahb(w.$1("promptTokenCount"),w.$1("cachedContentTokenCount"),w.$1("responseTokenCount"),w.$1("thoughtsTokenCount"),w.$1("totalTokenCount"),B.ea4(v.h(d,"promptTokensDetails")),B.ea4(v.h(d,"cacheTokensDetails")),B.ea4(v.h(d,"responseTokensDetails")))
return u.gqf()?null:u},
ahb:function ahb(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
c0O:function c0O(d){this.a=d},
c0Q:function c0Q(){},
c0P:function c0P(){},
a_o:function a_o(d,e){this.a=d
this.b=e},
bEj:function bEj(d){var _=this
_.d=d
_.f=_.e=0
_.w=_.r=!1},
en3(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.R.bw(0,o,null)}catch(w){o=null}v=x.f
if(!v.b(o))throw A.y(C.asw)
u=J.v(o,"token")
t=D.b.p(A.n(u==null?"":u))
u=J.v(o,"modelo")
if(u==null)u=J.v(o,"model")
s=D.b.p(A.n(u==null?"":u))
if(t.length===0||s.length===0)throw A.y(C.asw)
r=J.v(o,"setup")
u=new B.c03()
q=A.c6(J.v(o,"limiteSegundos"))
p=q==null?null:D.k.aa(q)
if(p==null)p=300
v=v.b(r)?A.bV(r,x.N,x.z):null
q=J.v(o,"sessaoId")
return new B.zF(t,v,D.b.p(A.n(q==null?"":q)),D.m.K(p,30,300),u.$2(J.v(o,"alertaCustoUsd"),0.1),u.$2(J.v(o,"tetoCustoUsd"),0.15))},
bEW(d){return new B.tw(d)},
l5:function l5(d,e,f){this.a=d
this.b=e
this.c=f},
zF:function zF(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
c03:function c03(){},
tw:function tw(d){this.a=d},
egz(d){var w,v=A.btU(!1),u=A.e5G()
u.ev(0,0,0)
w=D.le.xv()
return new A.a81(v,d,!0,u,w)},
aJu:function aJu(){},
aJt:function aJt(d,e,f){this.d=d
this.e=e
this.f=f},
eDr(){var w=null,v=A.wu(w,x.d)
v=new B.awA(B.eQv(),new B.bOc(v),w,w,w,w,w,w,w,w,A.cH(0,0,300,0,0))
v.bby()
return v},
c2E:function c2E(){},
cOO:function cOO(){},
cOT:function cOT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cOP:function cOP(d,e){this.a=d
this.b=e},
cOQ:function cOQ(d){this.a=d},
cOR:function cOR(d){this.a=d},
cOS:function cOS(){},
cQb:function cQb(){},
cQc:function cQc(d){this.a=d},
cQe:function cQe(d){this.a=d},
cQd:function cQd(d){this.a=d},
awA:function awA(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=$
_.d=null
_.wM$=f
_.a93$=g
_.Lf$=h
_.apV$=i
_.a92$=j
_.apW$=k
_.apU$=l
_.c6M$=m
_.ciO$=n},
baX:function baX(d){this.a=d},
bb1:function bb1(d,e){this.a=d
this.b=e},
bb2:function bb2(d){this.a=d},
bb0:function bb0(d){this.a=d},
bb_:function bb_(d,e){this.a=d
this.b=e},
baZ:function baZ(d){this.a=d},
baY:function baY(d){this.a=d},
aMy:function aMy(){},
aMz:function aMz(){},
aMA:function aMA(){},
bOc:function bOc(d){this.b=0
this.c=d},
eQv(){var w,v,u,t=J.iu(16,x.S)
for(w=0;w<16;++w)t[w]=$.ez7().ky(256)
t[6]=t[6]&15|64
t[8]=t[8]&63|128
v=new A.ab(t,new B.c0T(),A.a3(t).i("ab<1,c>")).hz(0)
u=D.b.Z(v,0,8)+"-"+D.b.Z(v,8,12)+"-"+D.b.Z(v,12,16)+"-"+D.b.Z(v,16,20)+"-"+D.b.Z(v,20,32)
return u.charCodeAt(0)==0?u:u},
c0T:function c0T(){},
b94:function b94(d,e,f){this.d=d
this.e=e
this.f=f},
b9_:function b9_(d,e){this.a=d
this.b=e},
b9Z:function b9Z(d,e){this.a=d
this.b=e},
b9Y:function b9Y(d,e){this.a=d
this.b=e},
bsE:function bsE(){},
bsF:function bsF(){},
EA:function EA(d,e){this.a=d
this.b=e},
aGp:function aGp(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
e53(d,e){return B.eDW(d,e)},
eDW(d,e){var w=0,v=A.m(x.E),u,t,s,r,q,p,o
var $async$e53=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!d.wU("ws")&&!d.wU("wss"))throw A.y(A.hK(d,"url","only ws: and wss: schemes are supported"))
t=b.G
s=t.WebSocket
r=d.q(0)
t=t.Array
t=new t()
q=new s(r,t)
q.binaryType="arraybuffer"
p=new B.Oi(q,A.rA(null,null,!1,x.W))
t=new A.b0($.bc,x.e)
o=new A.bL(t,x.V)
if(J.D(q.readyState,1))o.cW(0,p)
else if(J.D(q.readyState,2)||J.D(q.readyState,3))o.it(new B.a1E("Unexpected WebSocket state: "+A.n(q.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.rJ(q,"open",!1,x.C).gN(0).b8(new B.bcQ(o,p),x.H)
s=x.C
r=x.H
new A.rJ(q,"error",!1,s).gN(0).b8(new B.bcR(o,p),r)
A.GW(q,"message",new B.bcS(p),!1,x.o)
new A.rJ(q,"close",!1,s).gN(0).b8(new B.bcT(o,p),r)
u=t
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$e53,v)},
Oi:function Oi(d,e){this.a=d
this.b=e},
bcQ:function bcQ(d,e){this.a=d
this.b=e},
bcR:function bcR(d,e){this.a=d
this.b=e},
bcS:function bcS(d){this.a=d},
bcT:function bcT(d,e){this.a=d
this.b=e},
e8t(){return new B.a1D("Connection Closed")},
GJ:function GJ(){},
a0P:function a0P(d){this.a=d},
Wk:function Wk(d){this.a=d},
X5:function X5(d,e){this.a=d
this.b=e},
a1E:function a1E(d){this.a=d},
a1D:function a1D(d){this.a=d},
eD3(d){var w=new B.b8I(new A.bL(new A.b0($.bc,x.D),x.h),A.elp(!1,!0,x.X))
w.bbw(d)
return w},
b8I:function b8I(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.f=d
_.r=e
_.w=$},
b8M:function b8M(d){this.a=d},
b8J:function b8J(d){this.a=d},
b8K:function b8K(d){this.a=d},
b8L:function b8L(d,e){this.a=d
this.b=e},
b8N:function b8N(d){this.a=d},
b37:function b37(d,e){this.b=d
this.a=e}},C,E
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[138],B)
C=c[987]
E=c[253]
B.bzW.prototype={
ceK(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.length,d=e/2|0
if(d===0)return a0
w=A.Ii(a0)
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
l=A.Ii(m)
for(e=l.$flags|0,k=0,u=0;u<d;++u){r=u*2
j=w.getInt16(r,!0)/32768*f.e
i=Math.abs(j)
if(i>0.95)j=J.l0(j)*(0.95+0.050000000000000044*(1-Math.exp(-(i-0.95))))
k+=j*j
h=D.k.a6(D.k.K(j,-1,1)*32767)
e&2&&A.bt(l,7)
l.setInt16(r,h,!0)}g=D.k.K(Math.sqrt(k/d)/0.3,0,1)
e=f.f
e=g>e?g:e*0.72+g*0.28
f.f=e
$.HR().sB(0,e)
$.HQ().sB(0,f.r)
return m},
ac5(){var w=this
w.d=0.004
w.e=1
w.f=0
w.r=!1
w.w=0
$.HR().sB(0,0)
$.HQ().sB(0,!1)}}
B.rz.prototype={
P(){return"StatusProfessorLive."+this.b}}
B.P3.prototype={}
B.aRO.prototype={
asv(d){var w=0,v=A.m(x.b),u,t=this,s
var $async$asv=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=t.Q
u=new B.aJt(0,"audio/wav",A.e8_(D.bn.dZ(s,0,s.length),x.L))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$asv,v)}}
B.ceM.prototype={
ayH(d,e){var w=this
if(w.y||w.x)return
w.y=!0
w.a.$1("A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.")},
aJC(){var w=A.fa9(new B.ceR(this),new B.ceS(),null,null,x.x)
w.toString
return w},
ape(){var w=this
if(w.x||w.r||w.w)return
w.r=!0
w.e=w.e.b8(new B.ceU(w),x.P).bU(new B.ceV(w))},
abw(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$abw=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.ape()
u=3
w=6
return A.b(s.b.hr(1),$async$abw)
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
return A.l($async$abw,v)},
Iz(){return this.bCF()},
bCF(){var w=0,v=A.m(x.X),u,t=this,s,r
var $async$Iz=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r={}
r.a=null
s=x.H
w=3
return A.b(A.e6w(A.a([t.aJC().d2(new B.ceP(),new B.ceQ(r),x.P),A.fO(D.hS,null,s)],x.O),s),$async$Iz)
case 3:u=r.a
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Iz,v)},
Cx(){var w=0,v=A.m(x.H),u=this,t,s
var $async$Cx=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=!u.f?2:3
break
case 2:u.f=!0
w=4
return A.b(u.b.auz(u.c,!1),$async$Cx)
case 4:case 3:t=u.b
s=t.k3
w=(s.e.b!==D.bi?s.gB(0):null).a.a===D.mR?5:6
break
case 5:s=t.y1
s=s.e.b!==D.bi?s.gB(0):null
s.toString
s=J.aq(s)
w=7
return A.b(t.Be(0,D.a_,Math.max(0,s-1)),$async$Cx)
case 7:case 6:return A.k(null,v)}})
return A.l($async$Cx,v)},
FU(){var w=0,v=A.m(x.y),u,t=2,s=[],r=this,q,p,o,n,m
var $async$FU=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.x){u=!1
w=1
break}if(!r.w){r.ape()
u=!0
w=1
break}t=4
w=7
return A.b(r.Cx(),$async$FU)
case 7:r.y=!1
w=8
return A.b(r.Iz(),$async$FU)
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
r.ayH(p,o)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$FU,v)},
abf(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$abf=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.z=!0
u=3
w=6
return A.b(s.b.dl(0),$async$abf)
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
return A.l($async$abf,v)},
acl(){var w=0,v=A.m(x.H),u=this,t
var $async$acl=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.z=!1
w=(u.w?!u.x:t)?2:3
break
case 2:w=4
return A.b(u.FU(),$async$acl)
case 4:case 3:return A.k(null,v)}})
return A.l($async$acl,v)},
bZW(d){var w
if(this.x||d.length===0)return
w=this.d
w.E(0,d)
if(w.gD(w)>=28800)this.aCb()},
aCb(){var w,v=this,u=v.d.aZ6()
if(u.length===0)return
v.w=!0
w=B.ewL(u)
v.e=v.e.b8(new B.ceN(v,w),x.P).bU(new B.ceO(v))},
c9q(){var w=this
w.d.a9(0)
w.e=w.e.b8(new B.ceW(w),x.P).bU(new B.ceX())},
m7(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$m7=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.x=!0
s.d.a9(0)
u=3
w=6
return A.b(s.b.aR(0),$async$m7)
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
return A.b(s.b.m(),$async$m7)
case 7:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$m7,v)}}
B.aIw.prototype={
gw9(){var w,v,u=this.z
if(u===$){w=this.f
v=$.dSZ
if(v==null)v=B.eo3(w)
$.dSZ=null
v.a=w
this.z=v
u=v}return u},
Ai(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$Ai=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.d
n.$1(C.oc)
r=B.eDr()
s.x=r
q=null
u=3
w=6
return A.b(r.c8n(),$async$Ai)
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
case 5:if(!q)throw A.y(B.bEW(B.eck(!s.b)))
w=7
return A.b(s.gw9().abw(),$async$Ai)
case 7:s.dx=new A.aL(Date.now(),0,!1)
w=8
return A.b(s.Pu(),$async$Ai)
case 8:s.zf()
o=s.c
if(o==null)o="Estou apontando a c\xe2mera agora. Diga em uma frase o que voc\xea est\xe1 vendo e comece a explicar se for material de estudo."
n.$1(C.j5)
s.aTZ(o,!0)
s.ch=A.cD(D.Dd,s.gbEW())
w=9
return A.b(s.a2x(r),$async$Ai)
case 9:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Ai,v)},
Pu(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p
var $async$Pu=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:if(s.as)throw A.y(C.dza)
u=3
w=6
return A.b(s.O3("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained"),$async$Pu)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
r=A.a2(p)
w=7
return A.b(s.Ic(),$async$Pu)
case 7:if(s.as)throw p
throw A.y(B.bEW(r instanceof B.tw?r.a:y.a))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Pu,v)},
aH8(){var w=this,v=w.ch
if(v!=null)v.V(0)
w.ch=null
if(!w.ax){w.cx.ac5()
w.cy.EQ()}w.ax=!0},
gbsa(){var w=this.dx
if(w==null)return 0
return D.m.K(D.m.ag(new A.aL(Date.now(),0,!1).cL(w).a,1e6),0,3600)},
Jw(d){var w=this.db
if(w.gqf())return
B.e21(this.gbsa(),d,this.a.d,w)},
zf(){var w=this,v=w.CW
if(v!=null)v.V(0)
if(w.as||!w.Q)return
w.CW=A.cD(C.b4f,new B.bPd(w))},
bh_(d){var w,v,u=this
if(d==null)return
w=u.db.caS(d)
u.db=w
v=w.gc4O()
if(!u.dy&&v>=u.a.f){u.dy=!0
u.Jw("alerta_custo")}if(!u.fr&&v>=u.a.r){u.fr=!0
u.Jw("teto_custo")
u.f.$1("Fechei esta conversa ao atingir o teto de custo da sess\xe3o. Toque em Falar agora para come\xe7ar outra.")
u.ly()
u.d.$1(C.tj)}},
a1e(){var w,v
if(!this.Q||this.as)return
w=this.r
if(w!=null){v=x.N
w.giH().a.E(0,D.R.bo(A.a6(["realtimeInput",A.a6(["audioStreamEnd",!0],v,x.y)],v,x.z),null))}},
O3(d){return this.beM(d)},
beM(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$O3=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=u.a
p=u.r=B.eD3(B.e53(A.di(d+"?access_token="+A.hV(2,q.a,D.aZ,!1),0,null),null))
u.id=new A.bL(new A.b0($.bc,x.D),x.h)
t=p.r.b
t===$&&A.e()
t=t.b
t===$&&A.e()
u.w=new A.fT(t,A.M(t).i("fT<1>")).hl(u.gbgY(),new B.bP7(u,p),new B.bP8(u))
w=2
return A.b(p.f.a.lJ(0,D.f1,new B.bP9()),$async$O3)
case 2:t=p.giH()
s=q.c
if(s==null)s=C.d1f
q=x.N
r=x.z
t.a.E(0,D.R.bo(A.a6(["setup",A.bV(s,q,r)],q,r),null))
w=3
return A.b(u.id.a.lJ(0,D.f1,new B.bPa()),$async$O3)
case 3:return A.k(null,v)}})
return A.l($async$O3,v)},
aDp(d){var w=this.id
if(w!=null&&(w.a.a&30)===0)w.it(new B.tw(d))},
bgZ(d){var w,v,u,t,s,r,q,p=this,o=B.f5u(d)
p.bh_(o.w)
if(o.x){p.Jw("go_away")
p.f.$1("O servi\xe7o de voz encerrou esta sess\xe3o. Toque em Falar agora para continuar.")
p.ly()
p.d.$1(C.tj)
return}if(o.a){p.Q=!0
p.d.$1(C.l3)
w=p.id
if(w!=null&&(w.a.a&30)===0)w.e4(0)
return}for(v=o.b,u=v.length,t=p.d,s=0;s<v.length;v.length===u||(0,A.J)(v),++s){r=v[s]
p.gw9().bZW(r)
p.zf()
t.$1(C.j5)}p.fy=p.fy+o.c
p.go=p.go+o.d
if(o.e){p.gw9().c9q()
t.$1(C.l3)}v=o.f
if(v||o.r){u=p.gw9()
q=u.d
if(q.gbF(q))u.aCb()
u=D.b.p(p.fy)
if(u.length!==0){p.e.$1(new B.l5("aluno",E.etv(u),0))
p.fy=""}u=D.b.p(p.go)
if(u.length!==0){p.e.$1(new B.l5("professor",u,0))
p.go=""}if(v){p.aH8()
p.Jw("turno")
p.zf()
t.$1(C.l3)}}},
a2x(d){return this.bCE(d)},
bCE(d){var w=0,v=A.m(x.H),u=this
var $async$a2x=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(d.qn(C.dM_),$async$a2x)
case 2:u.y=f.jQ(new B.bPb(u),new B.bPc(u))
return A.k(null,v)}})
return A.l($async$a2x,v)},
aTZ(d,e){var w,v,u,t=this
if(!t.Q||t.as||t.ay)return
w=t.r
if(w!=null){v=x.N
u=x.K
w.giH().a.E(0,D.R.bo(A.a6(["clientContent",A.a6(["turns",A.a([A.a6(["role","user","parts",A.a([A.a6(["text",d],v,v)],x.m)],v,u)],x.A),"turnComplete",!0],v,u)],v,x.z),null))}t.zf()
if(!e)t.d.$1(C.j5)},
aTY(d){return this.aTZ(d,!1)},
aTX(d,e){var w,v,u=this
if(!u.Q||u.as||u.ay||d.length===0)return
w=u.r
if(w!=null){v=x.N
w.giH().a.E(0,D.R.bo(A.a6(["realtimeInput",A.a6(["video",A.a6(["data",D.lZ.gk8().bL(d),"mimeType",e],v,v)],v,x.G)],v,x.z),null))}u.zf()},
c6f(d){return this.aTX(d,"image/jpeg")},
aQW(){var w=this,v=w.at
w.at=!v
if(v){if(w.cy.EQ())w.a1e()
$.HR().sB(0,0)
$.HQ().sB(0,!1)}else{w.cx.ac5()
w.cy.EQ()
w.zf()}return w.at},
Va(d){return this.c52(d)},
c52(d){var w=0,v=A.m(x.H),u=this
var $async$Va=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:u.ay=d
w=d?2:4
break
case 2:if(u.cy.EQ())u.a1e()
$.HR().sB(0,0)
$.HQ().sB(0,!1)
w=5
return A.b(u.gw9().abf(),$async$Va)
case 5:w=3
break
case 4:u.cx.ac5()
u.cy.EQ()
u.zf()
w=6
return A.b(u.gw9().acl(),$async$Va)
case 6:case 3:return A.k(null,v)}})
return A.l($async$Va,v)},
Ic(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$Ic=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:o=s.w
o=o==null?null:o.V(0)
w=2
return A.b(x.x.b(o)?o:A.dp(o,x.H),$async$Ic)
case 2:s.w=null
u=4
o=s.r
o=o==null?null:o.giH().aM(0)
w=7
return A.b(x._.b(o)?o:A.dp(o,x.z),$async$Ic)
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
return A.l($async$Ic,v)},
ly(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$ly=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.as){w=1
break}o=r.cy
if(o.EQ())r.a1e()
if(!r.fx){r.fx=!0
r.Jw(r.fr?"teto_custo":"encerrada")}r.as=!0
r.cx.ac5()
o.EQ()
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
return A.b(m.b(o)?o:A.dp(o,n),$async$ly)
case 3:r.y=null
t=5
o=r.x
o=o==null?null:o.aR(0)
w=8
return A.b(x.B.b(o)?o:A.dp(o,x.T),$async$ly)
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
return A.b(m.b(o)?o:A.dp(o,n),$async$ly)
case 9:r.x=null
w=10
return A.b(r.gw9().m7(),$async$ly)
case 10:w=11
return A.b(r.Ic(),$async$ly)
case 11:r.d.$1(C.Aq)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$ly,v)}}
B.ahb.prototype={
gqf(){return this.e<=0&&this.a<=0&&this.c<=0},
caS(d){var w=this,v=new B.c0Q(),u=new B.c0P()
return new B.ahb(u.$2(w.a,d.a),u.$2(w.b,d.b),u.$2(w.c,d.c),u.$2(w.d,d.d),u.$2(w.e,d.e),v.$2(w.f,d.f),v.$2(w.r,d.r),v.$2(w.w,d.w))},
gc4O(){var w,v,u,t,s,r,q,p,o=this,n=o.f,m=A.cs(n.gc4(n),x.N),l=o.r
m.v(0,l.gc4(l))
if(m.a===0){n=o.a
m=o.b
w=0+(n>m?n-m:0)*3/1e6+m*0.15/1e6}else for(m=A.ce(m,m.r,A.M(m).c),v=m.$ti.c,w=0;m.t();){u=m.d
if(u==null)u=v.a(u)
t=n.h(0,u)
if(t==null)t=0
s=l.h(0,u)
if(s==null)s=0
r=t>s?t-s:0
q=C.d2V.h(0,u)
if(q==null)q=0.75
u=C.d2W.h(0,u)
if(u==null)u=0.0375
w=w+r*q/1e6+s*u/1e6}n=o.w
if(n.gae(n)){n=o.c
w+=n*12/1e6}else{for(n=n.gc3(n),n=n.gU(n),p=0;n.t();){m=n.gC(n)
l=m.b
p+=l
m=C.d2X.h(0,m.a)
w+=l*(m==null?4.5:m)/1e6}n=o.c
if(n>p)w+=(n-p)*4.5/1e6}m=o.d
return m>0&&o.e>=o.a+n+m?w+m*4.5/1e6:w},
aJ(){var w,v,u,t,s,r=this,q=x.A,p=A.a([],q)
for(w=r.f,w=w.gc3(w),w=w.gU(w),v=x.N,u=x.K;w.t();){t=w.gC(w)
p.push(A.a6(["modality",t.a,"tokenCount",t.b],v,u))}w=A.a([],q)
for(t=r.r,t=t.gc3(t),t=t.gU(t);t.t();){s=t.gC(t)
w.push(A.a6(["modality",s.a,"tokenCount",s.b],v,u))}q=A.a([],q)
for(t=r.w,t=t.gc3(t),t=t.gU(t);t.t();){s=t.gC(t)
q.push(A.a6(["modality",s.a,"tokenCount",s.b],v,u))}return A.a6(["promptTokenCount",r.a,"cachedContentTokenCount",r.b,"responseTokenCount",r.c,"thoughtsTokenCount",r.d,"totalTokenCount",r.e,"promptTokensDetails",p,"cacheTokensDetails",w,"responseTokensDetails",q],v,x.z)}}
B.a_o.prototype={}
B.bEj.prototype={
ceL(d,e){var w,v,u=this
if(d.length===0)return C.SR
if(u.r){if(e)u.f=5
else{w=u.f
if(w>0)u.f=w-1}v=A.a([d],x.a)
if(!e&&u.f===0){u.r=!1
u.e=0
D.c.a9(u.d)
if(u.w){u.w=!1
return new B.a_o(v,!0)}}return new B.a_o(v,!1)}w=u.d
w.push(d)
while(w.length>5)D.c.iC(w,0)
if(!e){u.e=0
while(w.length>3)D.c.iC(w,0)
return C.SR}if(++u.e<2)return C.SR
u.w=u.r=!0
u.f=5
v=A.I(w,x.p)
D.c.a9(w)
return new B.a_o(v,!1)},
EQ(){var w=this,v=w.w
w.w=w.r=!1
w.f=w.e=0
D.c.a9(w.d)
return v}}
B.l5.prototype={}
B.zF.prototype={}
B.tw.prototype={
q(d){return this.a},
$ibD:1}
B.aJu.prototype={
j0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$j0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.adZ(),$async$j0)
case 2:w=3
return A.b(u.asv(0),$async$j0)
case 3:t=e
w=u.r==null?4:5
break
case 4:w=6
return A.b(D.Kt.pE(t.f).hz(0),$async$j0)
case 6:s=e
u.r=A.di("data:"+t.e+";base64,"+s,0,null)
case 5:return A.k(null,v)}})
return A.l($async$j0,v)},
DH(){return new A.ZY(null,J.a_(this.r),null,this.a)}}
B.aJt.prototype={}
B.c2E.prototype={
bTJ(d,e){var w=this.apU$
if(w!=null)w.V(0)
return},
a10(){var w=0,v=A.m(x.H),u=this,t
var $async$a10=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.apU$
if(t!=null)t.V(0)
t=A.dp(null,x.z)
w=2
return A.b(t,$async$a10)
case 2:u.c6M$=null
return A.k(null,v)}})
return A.l($async$a10,v)}}
B.cOO.prototype={
bJD(d,e,f,g){var w,v=this,u=null
v.Lf$=new A.fb(u,u,x.Y)
v.a92$=new A.fb(u,u,x.U)
g.anI().fe(new B.cOT(v,d,e,f,g))
w=v.Lf$
w.toString
return new A.ec(w,A.M(w).i("ec<1>"))},
Ce(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$Ce=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.apV$
r=r==null?null:r.V(0)
t=x.H
s=x.x
w=2
return A.b(s.b(r)?r:A.dp(r,t),$async$Ce)
case 2:u.apV$=null
r=u.apW$
r=r==null?null:r.V(0)
w=3
return A.b(s.b(r)?r:A.dp(r,t),$async$Ce)
case 3:u.apW$=null
r=u.Lf$
r=r==null?null:r.aM(0)
t=x.z
s=x._
w=4
return A.b(s.b(r)?r:A.dp(r,t),$async$Ce)
case 4:u.Lf$=null
r=u.a92$
r=r==null?null:r.aM(0)
w=5
return A.b(s.b(r)?r:A.dp(r,t),$async$Ce)
case 5:u.a92$=null
return A.k(null,v)}})
return A.l($async$Ce,v)}}
B.cQb.prototype={
aml(d){return this.bTT(d)},
bTT(d){var w=0,v=A.m(x.r),u,t=this,s
var $async$aml=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(t.wM$==null)t.wM$=new A.fb(null,null,x.l)
t.a93$=d.hl(new B.cQc(t),new B.cQd(t),new B.cQe(t))
s=t.wM$
s.toString
u=new A.ec(s,A.M(s).i("ec<1>"))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aml,v)},
DC(){var w=0,v=A.m(x.H),u=this,t
var $async$DC=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a93$
t=t==null?null:t.V(0)
w=2
return A.b(x.x.b(t)?t:A.dp(t,x.H),$async$DC)
case 2:u.a93$=null
t=u.wM$
t=t==null?null:t.aM(0)
w=3
return A.b(x._.b(t)?t:A.dp(t,x.z),$async$DC)
case 3:u.wM$=null
return A.k(null,v)}})
return A.l($async$DC,v)}}
B.awA.prototype={
bby(){var w=new B.baX(this).$0()
this.c!==$&&A.bQ()
this.c=w},
qn(d){var w=this
if(w.d==null)w.d=w.bJD($.Dt(),w.a,w.gbx1(),w.b)
return w.qQ(new B.bb1(w,d),x.r)},
aR(d){return this.qQ(new B.bb2(this),x.T)},
uv(){return this.qQ(new B.bb0(this),x.y)},
c8n(){return this.qQ(new B.bb_(this,!0),x.y)},
v3(){return this.qQ(new B.baZ(this),x.g)},
m(){return this.qQ(new B.baY(this),x.H)},
bx2(d){var w,v=this
switch(d.a){case 0:case 2:w=v.apU$
if(w!=null)w.V(0)
break
case 1:v.bTJ(v.gc9Q(),v.gb09())
break}},
qQ(d,e){return this.bQN(d,e,e)},
bQN(d,e,f){var w=0,v=A.m(f),u,t=2,s=[],r=[],q=this,p,o
var $async$qQ=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=q.c
o===$&&A.e()
w=3
return A.b(o,$async$qQ)
case 3:o=q.b
w=4
return A.b(o.anI(),$async$qQ)
case 4:t=5
w=8
return A.b(d.$0(),$async$qQ)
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
o.kD(0)
w=r.pop()
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$qQ,v)}}
B.aMy.prototype={}
B.aMz.prototype={}
B.aMA.prototype={}
B.bOc.prototype={
anI(){var w=new A.b0($.bc,x.k),v=new A.bL(w,x.c),u=this.b+1
if(u<=1){this.b=u
v.e4(0)}else this.c.j_(0,v)
return w},
kD(d){var w,v=this,u=v.b
if(u===0)throw A.y(A.aX("Unable to release semaphore."));--u
v.b=u
w=v.c
if(!w.gae(0)){v.b=u+1
w.uP().e4(0)}}}
B.b94.prototype={}
B.b9_.prototype={
P(){return"AndroidAudioSource."+this.b}}
B.b9Z.prototype={
P(){return"AudioManagerMode."+this.b}}
B.b9Y.prototype={
P(){return"AudioInterruptionMode."+this.b}}
B.bsE.prototype={
eo(){return A.a6(["categoryOptions",new A.ab(C.cfb,new B.bsF(),x.Q).a5(0,","),"allowHapticsAndSystemSoundsDuringRecording",!1],x.N,x.z)}}
B.EA.prototype={
P(){return"IosAudioCategoryOption."+this.b}}
B.aGp.prototype={
aSU(d,e,f,g,h,i){var w=this,v=i==null?w.c:i,u=h==null?w.d:h,t=e!=null?e.a:w.e,s=d==null?w.f:d,r=f==null?w.r:f,q=g==null?w.w:g
return new B.aGp(w.a,w.b,v,u,t,s,r,q,w.x,w.y,w.z,w.Q,w.as)},
c4f(d,e,f,g,h){return this.aSU(d,null,e,f,g,h)},
c2k(d){var w=null
return this.aSU(w,d,w,w,w,w)},
eo(){var w=this,v=w.x,u=x.N,t=x.z
return A.a6(["encoder",w.a.b,"bitRate",w.b,"sampleRate",w.c,"numChannels",w.d,"device",null,"autoGain",w.f,"echoCancel",w.r,"noiseSuppress",w.w,"androidConfig",A.a6(["useLegacy",!1,"muteAudio",!1,"manageBluetooth",!0,"audioSource",v.d.b,"speakerphone",v.e,"audioManagerMode",v.f.b],u,t),"iosConfig",w.y.eo(),"audioInterruption",w.z.a,"audioRouteChange",w.Q.a,"streamBufferSize",w.as],u,t)},
q(d){var w=this
return"RecordConfig(\n  encoder: "+w.a.q(0)+",\n  bitRate: "+w.b+",\n  sampleRate: "+w.c+",\n  numChannels: "+w.d+",\n  device: "+A.n(w.e)+",\n  autoGain: "+w.f+",\n  echoCancel: "+w.r+",\n  noiseSuppress: "+w.w+",\n  audioInterruption: "+w.z.q(0)+",\n  audioRouteChange: "+w.Q.q(0)+",\n  streamBufferSize: "+w.as+",\n)"}}
B.Oi.prototype={
aB_(d,e){var w=this.b
if((w.b&4)!==0)return
w.E(0,new B.X5(d,e))
w.aM(0)},
auw(d){var w
if((this.b.b&4)!==0)throw A.y(B.e8t())
w=A.bP(d)
w.toString
this.a.send(w)},
pJ(d,e,f){return this.c1f(0,e,f)},
c1f(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$pJ=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:o=u.b
if((o.b&4)!==0)throw A.y(B.e8t())
t=e!=null
s=!1
if(t)if(e!==1000)s=!(e>=3000&&e<=4999)
if(s)A.az(A.d4("Invalid argument: "+A.n(e)+", close code must be 1000 or in the range 3000-4999",null))
s=f!=null
if(s&&D.cU.bL(f).length>123)A.az(A.hK(f,"reason","reason must be <= 123 bytes long when encoded as UTF-8"))
o.aM(0)
if(t){o=s
r=e
q=f}else{q=null
r=null
o=!1}if(o){p=t?q:f
if(p==null)p=A.bk(p)
u.a.close(r,p)}else{o=u.a
if(t)o.close(e)
else o.close()}return A.k(null,v)}})
return A.l($async$pJ,v)},
$ie8s:1}
B.GJ.prototype={}
B.a0P.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.a0P&&e.a===this.a},
gG(d){return D.b.gG(this.a)}}
B.Wk.prototype={
u(d,e){var w,v,u,t
if(e==null)return!1
if(e instanceof B.Wk&&e.a.length===this.a.length){for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(u[t]!==w[t])return!1
return!0}return!1},
gG(d){return A.hk(this.a)},
q(d){return"BinaryDataReceived("+A.n(this.a)+")"}}
B.X5.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.X5&&e.a===this.a&&e.b===this.b},
gG(d){return A.hk([this.a,this.b])},
q(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.a1E.prototype={
q(d){var w=this.a
if(w.length===0)return"WebSocketException"
else return"WebSocketException: "+w},
$ibD:1}
B.a1D.prototype={
q(d){var w=this.a
if(w.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+w}}
B.b8I.prototype={
gaS3(){return this.b},
gaS4(){return this.c},
gaYd(d){return this.f.a},
gkI(d){var w=this.r.b
w===$&&A.e()
w=w.b
w===$&&A.e()
return new A.fT(w,A.M(w).i("fT<1>"))},
giH(){var w,v=this,u=v.w
if(u===$){w=v.r.b
w===$&&A.e()
w=w.a
w===$&&A.e()
u=v.w=new B.b37(v,w)}return u},
bbw(d){d.d2(new B.b8M(this),new B.b8N(this),x.P)}}
B.b37.prototype={
pJ(d,e,f){var w=this.b
w.d=e
w.e=f
return this.avp(0)},
aM(d){return this.pJ(0,null,null)}}
var z=a.updateTypes(["~()","~(@)","a9<C>()","a9<xN>()","~(pf)","c(EA)","bH(e8s)","~(GJ)","eNc({instrucaoInicial:c?,onErro!~(c),onStatus!~(rz),onTranscricao!~(l5),somenteAudio!C,token!zF})"])
B.dZL.prototype={
$1(d){var w
if(x.f.b(d)){w=J.v(d,"text")
w=A.n(w==null?"":w)}else w=""
return w},
$S:112}
B.e3S.prototype={
$2(d,e){var w,v,u,t
for(w=e.length,v=this.a,u=v.$flags|0,t=0;t<w;++t){u&2&&A.bt(v,9)
v.setUint8(d+t,e.charCodeAt(t))}},
$S:1363}
B.ceR.prototype={
$0(){return this.a.b.ek(0)},
$S:3}
B.ceS.prototype={
$2(d,e){return null},
$S:33}
B.ceU.prototype={
$1(d){var w=0,v=A.m(x.P),u,t=this,s,r
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=t.a
if(r.x||r.w){w=1
break}s=r.b
w=3
return A.b(s.hr(1),$async$$1)
case 3:w=4
return A.b(s.auz(B.eoa(B.ewL(new Uint8Array(4800))),!1),$async$$1)
case 4:r.f=!1
r.aJC().bU(new B.ceT(r))
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:268}
B.ceT.prototype={
$2(d,e){this.a.r=!1},
$S:22}
B.ceV.prototype={
$2(d,e){this.a.r=!1},
$S:22}
B.ceP.prototype={
$1(d){},
$S:24}
B.ceQ.prototype={
$1(d){this.a.a=d},
$S:39}
B.ceN.prototype={
$1(d){var w=0,v=A.m(x.P),u,t=this,s,r,q
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=t.a
if(q.x){w=1
break}w=3
return A.b(q.c.E(0,B.eoa(t.b)),$async$$1)
case 3:w=4
return A.b(q.Cx(),$async$$1)
case 4:if(!q.z){s=q.b.k3
s=(s.e.b!==D.bi?s.gB(0):null).b}else s=!0
if(s){w=1
break}w=5
return A.b(q.Iz(),$async$$1)
case 5:r=f
w=r!=null&&!q.x?6:7
break
case 6:q.f=!1
w=8
return A.b(q.Cx(),$async$$1)
case 8:w=9
return A.b(q.Iz(),$async$$1)
case 9:r=f
case 7:if(r!=null)throw A.y(r)
q.y=!1
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:268}
B.ceO.prototype={
$2(d,e){this.a.ayH(d,e)},
$S:22}
B.ceW.prototype={
$1(d){var w=0,v=A.m(x.P),u=this,t
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.b.aR(0),$async$$1)
case 2:t.c=B.egz(C.adH)
t.w=t.f=!1
return A.k(null,v)}})
return A.l($async$$1,v)},
$S:268}
B.ceX.prototype={
$1(d){},
$S:13}
B.e1M.prototype={
$1(d){},
$S:2}
B.bPd.prototype={
$0(){var w=this.a
if(w.as||!w.Q)return
w.Jw("inatividade")
w.f.$1("Fechei a conversa depois de quase 2 minutos sem fala para n\xe3o gastar \xe0 toa. Toque em Falar agora para continuar.")
w.ly()
w.d.$1(C.tj)},
$S:0}
B.bP8.prototype={
$1(d){var w=this.a
if(!w.Q)w.aDp(y.a)
else if(!w.as)w.f.$1("Conex\xe3o inst\xe1vel com o professor ao vivo.")},
$S:39}
B.bP7.prototype={
$0(){var w=this.b.c,v=w==null?null:D.b.p(w)
if(v==null)v=""
w=this.a
if(!w.Q){w.aDp(v.length!==0?"Sess\xe3o ao vivo recusada: "+v:y.a)
return}w.Q=!1
if(!w.as){if(v.length!==0)w.f.$1(v)
w.d.$1(C.tj)}},
$S:0}
B.bP9.prototype={
$0(){return A.az(C.asv)},
$S:204}
B.bPa.prototype={
$0(){return A.az(C.asv)},
$S:204}
B.bPb.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this.a
if(!n.Q||!n.ax||!n.at||n.ay||n.as||d.length===0)return
w=n.cx
v=n.cy.ceL(w.ceK(d),w.r)
for(w=v.a,u=w.length,t=x.N,s=x.G,r=x.z,q=0;p=w.length,q<p;w.length===u||(0,A.J)(w),++q){o=w[q]
p=n.r
if(p!=null)p.giH().a.E(0,D.R.bo(A.a6(["realtimeInput",A.a6(["audio",A.a6(["data",D.lZ.gk8().bL(o),"mimeType","audio/pcm;rate=16000"],t,t)],t,s)],t,r),null))}if(p!==0)n.zf()
if(v.b)n.a1e()},
$S:589}
B.bPc.prototype={
$1(d){var w=this.a
if(!w.as)w.f.$1("O microfone parou de responder. Encerre e tente de novo.")},
$S:39}
B.c0O.prototype={
$1(d){var w=A.c6(J.v(this.a,d))
w=w==null?null:D.k.aa(w)
return w==null?0:w},
$S:93}
B.c0Q.prototype={
$2(d,e){var w,v,u,t,s=x.N,r=A.cs(d.gc4(d),s)
r.v(0,e.gc4(e))
s=A.K(s,x.S)
for(r=A.ce(r,r.r,A.M(r).c),w=r.$ti.c;r.t();){v=r.d
if(v==null)v=w.a(v)
u=d.h(0,v)
if(u==null)u=0
t=e.h(0,v)
if(u>(t==null?0:t)){u=d.h(0,v)
u.toString}else{u=e.h(0,v)
u.toString}s.n(0,v,u)}return s},
$S:1365}
B.c0P.prototype={
$2(d,e){return d>e?d:e},
$S:44}
B.c03.prototype={
$2(d,e){var w=typeof d=="number"?d:A.v5(A.n(d))
return w!=null&&w>0?w:e},
$S:1366}
B.cOT.prototype={
$0(){var w,v,u,t=this
try{w=t.a
v=t.b
u=t.c
w.apV$=v.aXp(u).jQ(new B.cOP(w,t.d),new B.cOQ(w))
w.apW$=v.aXq(u).jQ(new B.cOR(w),new B.cOS())}finally{t.e.kD(0)}},
$S:12}
B.cOP.prototype={
$1(d){var w,v=this.a.Lf$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.be(u,d)
this.b.$1(d)},
$S:514}
B.cOQ.prototype={
$1(d){var w,v=this.a.Lf$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)u.ji(d)},
$S:13}
B.cOR.prototype={
$1(d){var w,v=this.a.a92$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.be(u,d)},
$S:513}
B.cOS.prototype={
$1(d){},
$S:13}
B.cQc.prototype={
$1(d){var w,v,u=this.a.wM$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.E(0,d)},
$S:589}
B.cQe.prototype={
$2(d,e){var w,v,u=this.a.wM$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.es(d,e)},
$S:22}
B.cQd.prototype={
$0(){var w=this.a,v=w.wM$
w.a93$=w.wM$=null
if(v!=null)v.aM(0)},
$S:0}
B.baX.prototype={
$0(){var w=0,v=A.m(x.P),u=1,t=[],s=[],r=this,q,p
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:q=r.a
p=q.b
w=2
return A.b(p.anI(),$async$$0)
case 2:u=3
w=6
return A.b($.Dt().a7Y(0,q.a),$async$$0)
case 6:s.push(5)
w=4
break
case 3:s=[1]
case 4:u=1
p.kD(0)
w=s.pop()
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:29}
B.bb1.prototype={
$0(){var w=0,v=A.m(x.r),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(s.DC(),$async$$0)
case 3:r=s
w=4
return A.b($.Dt().Ny(s.a,t.b),$async$$0)
case 4:u=r.aml(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:512}
B.bb2.prototype={
$0(){var w=0,v=A.m(x.T),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b($.Dt().o4(0,s.a),$async$$0)
case 3:r=e
w=4
return A.b(s.DC(),$async$$0)
case 4:u=r
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:519}
B.bb0.prototype={
$0(){return $.Dt().LB(this.a.a)},
$S:173}
B.bb_.prototype={
$0(){return $.Dt().VW(this.a.a,this.b)},
$S:173}
B.baZ.prototype={
$0(){return $.Dt().MP(this.a.a)},
$S:1367}
B.baY.prototype={
$0(){var w=0,v=A.m(x.H),u=1,t=[],s=[],r=this,q
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=2
q=r.a
w=5
return A.b(q.a10(),$async$$0)
case 5:w=6
return A.b(q.DC(),$async$$0)
case 6:q=q.a
w=9
return A.b($.Dt().LB(q),$async$$0)
case 9:w=e?7:8
break
case 7:w=10
return A.b($.Dt().o4(0,q),$async$$0)
case 10:case 8:s.push(4)
w=3
break
case 2:s=[1]
case 3:u=1
q=r.a
w=11
return A.b(q.Ce(),$async$$0)
case 11:w=12
return A.b($.Dt().fG(q.a),$async$$0)
case 12:w=s.pop()
break
case 4:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.c0T.prototype={
$1(d){return D.b.aO(D.m.n5(d,16),2,"0")},
$S:32}
B.bsF.prototype={
$1(d){return d.b},
$S:z+5}
B.bcQ.prototype={
$1(d){this.a.cW(0,this.b)},
$S:15}
B.bcR.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.it(new B.a1E("Failed to connect WebSocket"))
else this.b.aB_(1006,"error")},
$S:15}
B.bcS.prototype={
$1(d){var w,v,u=this.a.b
if((u.b&4)!==0)return
w=d.data
w.toString
v=A.el()
if(typeof w==="string")v.b=new B.a0P(A.bk(w))
else if(typeof w==="object"&&A.it(A.iD(w),"ArrayBuffer"))v.b=new B.Wk(A.Z5(x.i.a(w),0,null))
else throw A.y(A.aX("unexpected message type: "+J.bb(w).q(0)))
u.E(0,v.bq())},
$S:8}
B.bcT.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cW(0,this.b)
this.b.aB_(d.code,d.reason)},
$S:15}
B.b8M.prototype={
$1(d){var w=d.b,v=this.a
new A.fT(w,A.M(w).i("fT<1>")).d_(new B.b8J(v))
w=v.r.a
w===$&&A.e()
w=w.b
w===$&&A.e()
new A.fT(w,A.M(w).i("fT<1>")).Ft(new B.b8K(d),new B.b8L(v,d))
v.f.e4(0)},
$S:z+6}
B.b8J.prototype={
$1(d){var w,v,u,t,s,r=null
A:{w=d instanceof B.a0P
v=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.e()
w=w.a
w===$&&A.e()
w.E(0,v)
break A}w=d instanceof B.Wk
u=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.e()
w=w.a
w===$&&A.e()
w.E(0,u)
break A}w=d instanceof B.X5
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
B.b8K.prototype={
$1(d){var w,v,u,t,s,r,q
try{A:{w=d
v=null
s=typeof w=="string"
if(s)v=w
if(s){s=this.a
r=v
if((s.b.b&4)!==0)A.az(B.e8t())
r=A.bP(r)
r.toString
s.a.send(r)
break A}u=null
s=x.p.b(w)
if(s)u=w
if(s){this.a.auw(u)
break A}t=null
s=x.L.b(w)
if(s)t=w
if(s){this.a.auw(new Uint8Array(A.jc(t)))
break A}s=A.bU("Cannot send "+J.bb(d).q(0))
throw A.y(s)}}catch(q){if(!(A.a2(q) instanceof B.a1D))throw q}},
$S:20}
B.b8L.prototype={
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
if(!(A.a2(p) instanceof B.a1D))throw p
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.b8N.prototype={
$1(d){var w,v=d instanceof A.zD?d:new A.a1C(J.a_(d)),u=this.a
u.f.it(v)
u=u.r.a
u===$&&A.e()
w=u.a
w===$&&A.e()
w.ji(v)
u=u.a
u===$&&A.e()
u.aM(0)},
$S:39};(function installTearOffs(){var w=a.installStaticTearOff,v=a._instance_0u,u=a._instance_1u
w(B,"evs",0,null,["$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token"],["f3_"],8,0)
var t
v(t=B.aIw.prototype,"gbEW","aH8",0)
u(t,"gbgY","bgZ",1)
v(t=B.awA.prototype,"gc9Q","uv",2)
v(t,"gb09","v3",3)
u(t,"gbx1","bx2",4)})();(function inheritance(){var w=a.mixin,v=a.inheritMany,u=a.inherit
v(A.T,[B.bzW,B.P3,B.ceM,B.aIw,B.ahb,B.a_o,B.bEj,B.l5,B.zF,B.tw,B.aJt,B.c2E,B.cOO,B.cQb,B.aMy,B.bOc,B.b94,B.bsE,B.aGp,B.Oi,B.GJ,B.a1E])
v(A.eR,[B.rz,B.b9_,B.b9Z,B.b9Y,B.EA])
v(A.bA,[B.dZL,B.ceU,B.ceP,B.ceQ,B.ceN,B.ceW,B.ceX,B.e1M,B.bP8,B.bPb,B.bPc,B.c0O,B.cOP,B.cOQ,B.cOR,B.cOS,B.cQc,B.c0T,B.bsF,B.bcQ,B.bcR,B.bcS,B.bcT,B.b8M,B.b8J,B.b8K,B.b8N])
v(A.cn,[B.e3S,B.ceS,B.ceT,B.ceV,B.ceO,B.c0Q,B.c0P,B.c03,B.cQe])
u(B.aJu,A.ko)
u(B.aRO,B.aJu)
v(A.c7,[B.ceR,B.bPd,B.bP7,B.bP9,B.bPa,B.cOT,B.cQd,B.baX,B.bb1,B.bb2,B.bb0,B.bb_,B.baZ,B.baY,B.b8L])
u(B.aMz,B.aMy)
u(B.aMA,B.aMz)
u(B.awA,B.aMA)
v(B.GJ,[B.a0P,B.Wk,B.X5])
u(B.a1D,B.a1E)
u(B.b8I,A.afM)
u(B.b37,A.OL)
w(B.aMy,B.c2E)
w(B.aMz,B.cOO)
w(B.aMA,B.cQb)})()
A.bl(b.typeUniverse,JSON.parse('{"aRO":{"ko":[],"mg":[]},"tw":{"bD":[]},"aJu":{"ko":[],"mg":[]},"Oi":{"e8s":[]},"a0P":{"GJ":[]},"Wk":{"GJ":[]},"X5":{"GJ":[]},"a1E":{"bD":[]},"a1D":{"bD":[]},"b37":{"hC":["@"]}}'))
var y={a:"N\xe3o foi poss\xedvel conectar ao professor ao vivo."}
var x=(function rtii(){var w=A.G
return{g:w("xN"),E:w("Oi"),d:w("AU<@>"),M:w("a4<c,T>"),w:w("a4<c,c>"),J:w("a4<c,O>"),_:w("a9<@>"),B:w("a9<c?>"),x:w("a9<~>"),O:w("o<a9<~>>"),A:w("o<U<c,T>>"),m:w("o<U<c,c>>"),s:w("o<c>"),a:w("o<iB>"),o:w("aV"),j:w("N<@>"),L:w("N<p>"),G:w("U<c,c>"),f:w("U<@,@>"),Q:w("ab<EA,c>"),i:w("BI"),P:w("bH"),K:w("T"),b:w("aJt"),r:w("cd<iB>"),N:w("c"),p:w("iB"),W:w("GJ"),Y:w("fb<pf>"),U:w("fb<wP>"),l:w("fb<iB>"),V:w("bL<Oi>"),c:w("bL<@>"),h:w("bL<~>"),C:w("rJ<aV>"),e:w("b0<Oi>"),k:w("b0<@>"),D:w("b0<~>"),y:w("C"),z:w("@"),S:w("p"),X:w("T?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.ani={text:0}
C.b4f=new A.aS(11e7)
C.zh=w([],x.a)
C.a2h=new B.P3(!1,C.zh,"","",!1,!1,!1,null,!1)
C.bDC=new B.EA(3,"defaultToSpeaker")
C.bDB=new B.EA(2,"allowBluetooth")
C.bDD=new B.EA(5,"allowBluetoothA2DP")
C.cfb=w([C.bDC,C.bDB,C.bDD],A.G("o<EA>"))
C.adH=w([],A.G("o<mg>"))
C.ddY={model:0,generationConfig:1,systemInstruction:2,inputAudioTranscription:3,outputAudioTranscription:4,contextWindowCompression:5,realtimeInputConfig:6}
C.dg2={responseModalities:0,maxOutputTokens:1,thinkingConfig:2,speechConfig:3}
C.ccx=w(["AUDIO"],x.s)
C.dh8={thinkingLevel:0}
C.d7J=new A.a4(C.dh8,["MINIMAL"],x.w)
C.dgq={languageCode:0,voiceConfig:1}
C.dgQ={prebuiltVoiceConfig:0}
C.dhq={voiceName:0}
C.d7w=new A.a4(C.dhq,["Charon"],x.w)
C.d6g=new A.a4(C.dgQ,[C.d7w],A.G("a4<c,U<c,c>>"))
C.d1a=new A.a4(C.dgq,["pt-BR",C.d6g],x.M)
C.d2U=new A.a4(C.dg2,[C.ccx,1250,C.d7J,C.d1a],x.M)
C.dgO={parts:0}
C.d1S=new A.a4(C.ani,["Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Fale sempre em portugu\xeas do Brasil, com voz masculina, linguagem simples e direta. Responda normalmente em 20 a 40 segundos: ideia central, exemplo curto e uma pergunta ou fechamento. S\xf3 alongue se o aluno pedir. N\xe3o invente lei, artigo, s\xfamula ou julgado; se n\xe3o souber, diga que precisa conferir. Em imagem de estudo, diga o tema e explique o que est\xe1 vis\xedvel; se n\xe3o for estudo, pe\xe7a com bom humor para apontar para livro, slide, caderno ou tela."],x.w)
C.ckD=w([C.d1S],x.m)
C.d0q=new A.a4(C.dgO,[C.ckD],A.G("a4<c,N<U<c,c>>>"))
C.dgr={languageCodes:0}
C.cXp=w(["pt-BR"],x.s)
C.amM=new A.a4(C.dgr,[C.cXp],A.G("a4<c,N<c>>"))
C.dha={triggerTokens:0,slidingWindow:1}
C.dh6={targetTokens:0}
C.d5Y=new A.a4(C.dh6,["5000"],x.w)
C.d6p=new A.a4(C.dha,["10000",C.d5Y],x.M)
C.dfg={automaticActivityDetection:0,activityHandling:1,turnCoverage:2}
C.dgo={disabled:0,startOfSpeechSensitivity:1,endOfSpeechSensitivity:2,prefixPaddingMs:3,silenceDurationMs:4}
C.d1m=new A.a4(C.dgo,[!1,"START_SENSITIVITY_HIGH","END_SENSITIVITY_LOW",200,800],x.M)
C.d7g=new A.a4(C.dfg,[C.d1m,"START_OF_ACTIVITY_INTERRUPTS","TURN_INCLUDES_ONLY_ACTIVITY"],x.M)
C.d1f=new A.a4(C.ddY,["models/gemini-live-1",C.d2U,C.d0q,C.amM,C.amM,C.d6p,C.d7g],A.G("a4<c,@>"))
C.RW={TEXT:0,AUDIO:1,IMAGE:2,VIDEO:3,DOCUMENT:4}
C.d2V=new A.a4(C.RW,[0.75,3,1,1,0.75],x.J)
C.d2W=new A.a4(C.RW,[0.0375,0.15,0.05,0.05,0.0375],x.J)
C.d2X=new A.a4(C.RW,[4.5,12,4.5,4.5,4.5],x.J)
C.Aq=new B.rz(0,"inativo")
C.oc=new B.rz(1,"conectando")
C.l3=new B.rz(2,"ouvindo")
C.j5=new B.rz(3,"falando")
C.wp=new B.rz(4,"erro")
C.tj=new B.rz(5,"encerrado")
C.asv=new B.tw(y.a)
C.asw=new B.tw("N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo.")
C.dza=new B.tw("Sess\xe3o encerrada.")
C.aCQ=new B.b9_(7,"voiceCommunication")
C.aFL=new B.b9Z(3,"modeInCommunication")
C.aD4=new B.b94(C.aCQ,!0,C.aFL)
C.aO7=new B.bsE()
C.aFF=new B.b9Y(1,"pause")
C.dM_=new B.aGp(D.aFE,128e3,16e3,1,null,!0,!0,!0,C.aD4,C.aO7,C.aFF,D.WY,4096)
C.SR=new B.a_o(C.zh,!1)
C.fbf=new B.ahb(0,0,0,0,0,D.kc,D.kc,D.kc)})();(function staticFields(){$.dSZ=null})();(function lazyInitializers(){var w=a.lazyFinal
w($,"fgz","ez7",()=>A.ekt())})()};
(a=>{a["PReYxhZLZjdp7/X+DFaI1L3cerM="]=a.current})($__dart_deferred_initializers__);