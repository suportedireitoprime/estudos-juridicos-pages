((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={bAf:function bAf(){var _=this
_.d=0.004
_.e=1
_.f=0
_.r=!1
_.w=0},
edZ(d){return d?"Precisamos da sua c\xe2mera e microfone. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe C\xe2mera e Microfone em Permitir.":"Precisamos da permiss\xe3o do microfone para voc\xea conversar com o professor. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe Microfone em Permitir."},
e3C(d,e,f,g){return B.faG(d,e,f,g)},
faG(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$e3C=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(f.length===0||g.gqh()){w=1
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
return A.b(n.kx("me-explique-token",A.a7(["acao","uso","sessaoId",f,"uso",g.aJ(),"duracaoSegundos",d,"motivo",e],m,x.K),l).aB(0,D.eI),$async$e3C)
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
return A.l($async$e3C,v)},
f7S(d){var w,v,u,t,s,r,q,p,o,n,m,l=d
if(x.L.b(l))l=D.aZ.a8g(0,l,!0)
if(typeof l=="string")try{l=D.R.bw(0,l,null)}catch(u){return C.a2j}t=x.f
if(!t.b(l))return C.a2j
s=B.eSF(J.r(l,"usageMetadata"))
if(J.r(l,"setupComplete")!=null)return new B.P4(!0,C.zl,"","",!1,!1,!1,s,!1)
if(J.r(l,"goAway")!=null)return new B.P4(!1,C.zl,"","",!1,!1,!1,s,!0)
r=J.r(l,"serverContent")
if(!t.b(r))return new B.P4(!1,C.zl,"","",!1,!1,!1,s,!1)
w=A.a([],x.a)
q=J.Q(r)
p=q.h(r,"modelTurn")
if(t.b(p)&&x.j.b(J.r(p,"parts")))for(o=J.af(x.j.a(J.r(p,"parts")));o.t();){n=o.gC(o)
if(!t.b(n))continue
v=J.r(n,"inlineData")
m=!1
if(t.b(v))if(typeof J.r(v,"data")=="string"){m=J.r(v,"mimeType")
m=A.n(m==null?"":m)
m=A.dg(m,"audio",0)}if(m)try{J.b6(w,D.n7.bL(A.bl(J.r(v,"data"))))}catch(u){}}t=new B.e0l()
return new B.P4(!1,w,t.$1(q.h(r,"inputTranscription")),t.$1(q.h(r,"outputTranscription")),J.E(q.h(r,"interrupted"),!0),J.E(q.h(r,"turnComplete"),!0),J.E(q.h(r,"generationComplete"),!0),s,!1)},
eyS(d){var w,v=new DataView(new ArrayBuffer(44)),u=new B.e5u(v)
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
u=A.I(J.nj(D.en.gcT(v)),x.S)
D.c.v(u,d)
return new Uint8Array(A.jf(u))},
epX(d){var w=D.lf.xy()
return new B.aSe(d,null,null,w)},
epQ(d){var w=A.pP(),v=B.eii(C.adN),u=$.xQ()
return new B.cfj(d,w,v,new A.D0(u),A.dl(null,x.H))},
ext(){var w=$.dUi;(w==null?$.dUi=B.epQ(new B.e3m()):w).apt()},
f5l(d,e,f,g,h,i){return new B.aIW(i,h,d,f,g,e,new B.bAf(),new B.bED(A.a([],x.a)),C.fbs)},
rF:function rF(d,e){this.a=d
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
e0l:function e0l(){},
e5u:function e5u(d){this.a=d},
aSe:function aSe(d,e,f,g){var _=this
_.Q=d
_.r=null
_.c=e
_.d=f
_.a=g
_.b=null},
cfj:function cfj(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.z=_.y=_.x=_.w=_.r=_.f=!1},
cfo:function cfo(d){this.a=d},
cfp:function cfp(){},
cfr:function cfr(d){this.a=d},
cfq:function cfq(d){this.a=d},
cfs:function cfs(d){this.a=d},
cfm:function cfm(){},
cfn:function cfn(d){this.a=d},
cfk:function cfk(d,e){this.a=d
this.b=e},
cfl:function cfl(d){this.a=d},
cft:function cft(d){this.a=d},
cfu:function cfu(){},
e3m:function e3m(){},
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
bPB:function bPB(d){this.a=d},
bPw:function bPw(d){this.a=d},
bPv:function bPv(d,e){this.a=d
this.b=e},
bPx:function bPx(){},
bPy:function bPy(){},
bPz:function bPz(d){this.a=d},
bPA:function bPA(d){this.a=d},
ebK(d){var w,v,u,t,s,r,q,p=A.J(x.N,x.S)
if(!x.j.b(d))return p
for(w=J.af(d),v=x.f;w.t();){u=w.gC(w)
if(!v.b(u))continue
t=J.Q(u)
s=t.h(u,"modality")
r=D.b.p(A.n(s==null?"":s)).toUpperCase()
t=A.c7(t.h(u,"tokenCount"))
q=t==null?null:D.k.ab(t)
if(q==null)q=0
if(r.length===0||q<=0)continue
t=p.h(0,r)
p.n(0,r,(t==null?0:t)+q)}return p},
eSF(d){var w,v,u
if(!x.f.b(d))return null
w=new B.c1k(d)
v=J.Q(d)
u=new B.ahr(w.$1("promptTokenCount"),w.$1("cachedContentTokenCount"),w.$1("responseTokenCount"),w.$1("thoughtsTokenCount"),w.$1("totalTokenCount"),B.ebK(v.h(d,"promptTokensDetails")),B.ebK(v.h(d,"cacheTokensDetails")),B.ebK(v.h(d,"responseTokensDetails")))
return u.gqh()?null:u},
ahr:function ahr(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
c1k:function c1k(d){this.a=d},
c1m:function c1m(){},
c1l:function c1l(){},
a_v:function a_v(d,e){this.a=d
this.b=e},
bED:function bED(d){var _=this
_.d=d
_.f=_.e=0
_.w=_.r=!1},
eoQ(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.R.bw(0,o,null)}catch(w){o=null}v=x.f
if(!v.b(o))throw A.y(C.asC)
u=J.r(o,"token")
t=D.b.p(A.n(u==null?"":u))
u=J.r(o,"modelo")
if(u==null)u=J.r(o,"model")
s=D.b.p(A.n(u==null?"":u))
if(t.length===0||s.length===0)throw A.y(C.asC)
r=J.r(o,"setup")
u=new B.c0A()
q=A.c7(J.r(o,"limiteSegundos"))
p=q==null?null:D.k.ab(q)
if(p==null)p=300
v=v.b(r)?A.bQ(r,x.N,x.z):null
q=J.r(o,"sessaoId")
return new B.zN(t,v,D.b.p(A.n(q==null?"":q)),D.m.K(p,30,300),u.$2(J.r(o,"alertaCustoUsd"),0.1),u.$2(J.r(o,"tetoCustoUsd"),0.15))},
bFf(d){return new B.tC(d)},
l7:function l7(d,e,f){this.a=d
this.b=e
this.c=f},
zN:function zN(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
c0A:function c0A(){},
tC:function tC(d){this.a=d},
eii(d){var w,v=A.bud(!1),u=A.e7i()
u.ew(0,0,0)
w=D.lf.xy()
return new A.a8h(v,d,!0,u,w)},
aJU:function aJU(){},
aJT:function aJT(d,e,f){this.d=d
this.e=e
this.f=f},
eFB(){var w=null,v=A.wy(w,x.d)
v=new B.ax1(B.eSG(),new B.bOw(v),w,w,w,w,w,w,w,w,A.cM(0,0,300,0,0))
v.bbX()
return v},
c3a:function c3a(){},
cPp:function cPp(){},
cPu:function cPu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cPq:function cPq(d,e){this.a=d
this.b=e},
cPr:function cPr(d){this.a=d},
cPs:function cPs(d){this.a=d},
cPt:function cPt(){},
cQM:function cQM(){},
cQN:function cQN(d){this.a=d},
cQP:function cQP(d){this.a=d},
cQO:function cQO(d){this.a=d},
ax1:function ax1(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=$
_.d=null
_.wR$=f
_.a98$=g
_.Lg$=h
_.aq9$=i
_.a97$=j
_.aqa$=k
_.aq8$=l
_.c7t$=m
_.cjx$=n},
bbf:function bbf(d){this.a=d},
bbk:function bbk(d,e){this.a=d
this.b=e},
bbl:function bbl(d){this.a=d},
bbj:function bbj(d){this.a=d},
bbi:function bbi(d,e){this.a=d
this.b=e},
bbh:function bbh(d){this.a=d},
bbg:function bbg(d){this.a=d},
aMZ:function aMZ(){},
aN_:function aN_(){},
aN0:function aN0(){},
bOw:function bOw(d){this.b=0
this.c=d},
eSG(){var w,v,u,t=J.iv(16,x.S)
for(w=0;w<16;++w)t[w]=$.eBe().kz(256)
t[6]=t[6]&15|64
t[8]=t[8]&63|128
v=new A.ab(t,new B.c1p(),A.a3(t).i("ab<1,c>")).hz(0)
u=D.b.Z(v,0,8)+"-"+D.b.Z(v,8,12)+"-"+D.b.Z(v,12,16)+"-"+D.b.Z(v,16,20)+"-"+D.b.Z(v,20,32)
return u.charCodeAt(0)==0?u:u},
c1p:function c1p(){},
b9n:function b9n(d,e,f){this.d=d
this.e=e
this.f=f},
b9i:function b9i(d,e){this.a=d
this.b=e},
bah:function bah(d,e){this.a=d
this.b=e},
bag:function bag(d,e){this.a=d
this.b=e},
bsW:function bsW(){},
bsX:function bsX(){},
ED:function ED(d,e){this.a=d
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
e6H(d,e){return B.eG5(d,e)},
eG5(d,e){var w=0,v=A.m(x.E),u,t,s,r,q,p,o
var $async$e6H=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!d.wZ("ws")&&!d.wZ("wss"))throw A.y(A.hK(d,"url","only ws: and wss: schemes are supported"))
t=b.G
s=t.WebSocket
r=d.q(0)
t=t.Array
t=new t()
q=new s(r,t)
q.binaryType="arraybuffer"
p=new B.Oj(q,A.rG(null,null,!1,x.W))
t=new A.b0($.bd,x.e)
o=new A.bK(t,x.V)
if(J.E(q.readyState,1))o.cX(0,p)
else if(J.E(q.readyState,2)||J.E(q.readyState,3))o.iu(new B.a1L("Unexpected WebSocket state: "+A.n(q.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.rP(q,"open",!1,x.C).gN(0).b6(new B.bd8(o,p),x.H)
s=x.C
r=x.H
new A.rP(q,"error",!1,s).gN(0).b6(new B.bd9(o,p),r)
A.H1(q,"message",new B.bda(p),!1,x.o)
new A.rP(q,"close",!1,s).gN(0).b6(new B.bdb(o,p),r)
u=t
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$e6H,v)},
Oj:function Oj(d,e){this.a=d
this.b=e},
bd8:function bd8(d,e){this.a=d
this.b=e},
bd9:function bd9(d,e){this.a=d
this.b=e},
bda:function bda(d){this.a=d},
bdb:function bdb(d,e){this.a=d
this.b=e},
ea4(){return new B.a1K("Connection Closed")},
GP:function GP(){},
a0W:function a0W(d){this.a=d},
Wn:function Wn(d){this.a=d},
X9:function X9(d,e){this.a=d
this.b=e},
a1L:function a1L(d){this.a=d},
a1K:function a1K(d){this.a=d},
eFd(d){var w=new B.b90(new A.bK(new A.b0($.bd,x.D),x.h),A.en9(!1,!0,x.X))
w.bbV(d)
return w},
b90:function b90(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.f=d
_.r=e
_.w=$},
b94:function b94(d){this.a=d},
b91:function b91(d){this.a=d},
b92:function b92(d){this.a=d},
b93:function b93(d,e){this.a=d
this.b=e},
b95:function b95(d){this.a=d},
b3A:function b3A(d,e){this.b=d
this.a=e}},C,E
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[141],B)
C=c[1001]
E=c[261]
B.bAf.prototype={
cft(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.length,d=e/2|0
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
e&2&&A.bu(l,7)
l.setInt16(r,h,!0)}g=D.k.K(Math.sqrt(k/d)/0.3,0,1)
e=f.f
e=g>e?g:e*0.72+g*0.28
f.f=e
$.HX().sB(0,e)
$.HW().sB(0,f.r)
return m},
aca(){var w=this
w.d=0.004
w.e=1
w.f=0
w.r=!1
w.w=0
$.HX().sB(0,0)
$.HW().sB(0,!1)}}
B.rF.prototype={
P(){return"StatusProfessorLive."+this.b}}
B.P4.prototype={}
B.aSe.prototype={
asL(d){var w=0,v=A.m(x.b),u,t=this,s
var $async$asL=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=t.Q
u=new B.aJT(0,"audio/wav",A.e9B(D.bn.e0(s,0,s.length),x.L))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$asL,v)}}
B.cfj.prototype={
az_(d,e){var w=this
if(w.y||w.x)return
w.y=!0
w.a.$1("A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.")},
aK_(){var w=A.fcy(new B.cfo(this),new B.cfp(),null,null,x.x)
w.toString
return w},
apt(){var w=this
if(w.x||w.r||w.w)return
w.r=!0
w.e=w.e.b6(new B.cfr(w),x.P).bT(new B.cfs(w))},
abB(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$abB=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.apt()
u=3
w=6
return A.b(s.b.hq(1),$async$abB)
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
return A.l($async$abB,v)},
IC(){return this.bDf()},
bDf(){var w=0,v=A.m(x.X),u,t=this,s,r
var $async$IC=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r={}
r.a=null
s=x.H
w=3
return A.b(A.e87(A.a([t.aK_().cS(new B.cfm(),new B.cfn(r),x.P),A.hh(D.hV,null,s)],x.O),s),$async$IC)
case 3:u=r.a
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$IC,v)},
Cy(){var w=0,v=A.m(x.H),u=this,t,s
var $async$Cy=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=!u.f?2:3
break
case 2:u.f=!0
w=4
return A.b(u.b.auP(u.c,!1),$async$Cy)
case 4:case 3:t=u.b
s=t.k3
w=(s.e.b!==D.bi?s.gB(0):null).a.a===D.mP?5:6
break
case 5:s=t.y1
s=s.e.b!==D.bi?s.gB(0):null
s.toString
s=J.am(s)
w=7
return A.b(t.Bl(0,D.a_,Math.max(0,s-1)),$async$Cy)
case 7:case 6:return A.k(null,v)}})
return A.l($async$Cy,v)},
FW(){var w=0,v=A.m(x.y),u,t=2,s=[],r=this,q,p,o,n,m
var $async$FW=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.x){u=!1
w=1
break}if(!r.w){r.apt()
u=!0
w=1
break}t=4
w=7
return A.b(r.Cy(),$async$FW)
case 7:r.y=!1
w=8
return A.b(r.IC(),$async$FW)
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
r.az_(p,o)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$FW,v)},
abk(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$abk=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.z=!0
u=3
w=6
return A.b(s.b.dm(0),$async$abk)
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
return A.l($async$abk,v)},
acr(){var w=0,v=A.m(x.H),u=this,t
var $async$acr=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.z=!1
w=(u.w?!u.x:t)?2:3
break
case 2:w=4
return A.b(u.FW(),$async$acr)
case 4:case 3:return A.k(null,v)}})
return A.l($async$acr,v)},
c_E(d){var w
if(this.x||d.length===0)return
w=this.d
w.E(0,d)
if(w.gD(w)>=28800)this.aCw()},
aCw(){var w,v=this,u=v.d.aZt()
if(u.length===0)return
v.w=!0
w=B.eyS(u)
v.e=v.e.b6(new B.cfk(v,w),x.P).bT(new B.cfl(v))},
ca8(){var w=this
w.d.a9(0)
w.e=w.e.b6(new B.cft(w),x.P).bT(new B.cfu())},
m7(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$m7=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.x=!0
s.d.a9(0)
u=3
w=6
return A.b(s.b.aS(0),$async$m7)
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
B.aIW.prototype={
gwd(){var w,v,u=this.z
if(u===$){w=this.f
v=$.dUi
if(v==null)v=B.epQ(w)
$.dUi=null
v.a=w
this.z=v
u=v}return u},
Am(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$Am=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.d
n.$1(C.oe)
r=B.eFB()
s.x=r
q=null
u=3
w=6
return A.b(r.c94(),$async$Am)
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
case 5:if(!q)throw A.y(B.bFf(B.edZ(!s.b)))
w=7
return A.b(s.gwd().abB(),$async$Am)
case 7:s.dx=new A.aD(Date.now(),0,!1)
w=8
return A.b(s.Pt(),$async$Am)
case 8:s.zi()
o=s.c
if(o==null)o="Estou apontando a c\xe2mera agora. Diga em uma frase o que voc\xea est\xe1 vendo e comece a explicar se for material de estudo."
n.$1(C.j5)
s.aUl(o,!0)
s.ch=A.cD(D.uy,s.gbFx())
w=9
return A.b(s.a2E(r),$async$Am)
case 9:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Am,v)},
Pt(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p
var $async$Pt=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:if(s.as)throw A.y(C.dzg)
u=3
w=6
return A.b(s.O2("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained"),$async$Pt)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
r=A.a2(p)
w=7
return A.b(s.Ie(),$async$Pt)
case 7:if(s.as)throw p
throw A.y(B.bFf(r instanceof B.tC?r.a:y.a))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Pt,v)},
aHv(){var w=this,v=w.ch
if(v!=null)v.V(0)
w.ch=null
if(!w.ax){w.cx.aca()
w.cy.ET()}w.ax=!0},
gbsE(){var w=this.dx
if(w==null)return 0
return D.m.K(D.m.af(new A.aD(Date.now(),0,!1).c7(w).a,1e6),0,3600)},
Jx(d){var w=this.db
if(w.gqh())return
B.e3C(this.gbsE(),d,this.a.d,w)},
zi(){var w=this,v=w.CW
if(v!=null)v.V(0)
if(w.as||!w.Q)return
w.CW=A.cD(C.b4m,new B.bPB(w))},
bhp(d){var w,v,u=this
if(d==null)return
w=u.db.cbB(d)
u.db=w
v=w.gc5v()
if(!u.dy&&v>=u.a.f){u.dy=!0
u.Jx("alerta_custo")}if(!u.fr&&v>=u.a.r){u.fr=!0
u.Jx("teto_custo")
u.f.$1("Fechei esta conversa ao atingir o teto de custo da sess\xe3o. Toque em Falar agora para come\xe7ar outra.")
u.lz()
u.d.$1(C.ti)}},
a1l(){var w,v
if(!this.Q||this.as)return
w=this.r
if(w!=null){v=x.N
w.giK().a.E(0,D.R.bo(A.a7(["realtimeInput",A.a7(["audioStreamEnd",!0],v,x.y)],v,x.z),null))}},
O2(d){return this.bfb(d)},
bfb(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$O2=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=u.a
p=u.r=B.eFd(B.e6H(A.di(d+"?access_token="+A.hV(2,q.a,D.aZ,!1),0,null),null))
u.id=new A.bK(new A.b0($.bd,x.D),x.h)
t=p.r.b
t===$&&A.e()
t=t.b
t===$&&A.e()
u.w=new A.fU(t,A.N(t).i("fU<1>")).hk(u.gbhn(),new B.bPv(u,p),new B.bPw(u))
w=2
return A.b(p.f.a.jT(0,D.et,new B.bPx()),$async$O2)
case 2:t=p.giK()
s=q.c
if(s==null)s=C.d1p
q=x.N
r=x.z
t.a.E(0,D.R.bo(A.a7(["setup",A.bQ(s,q,r)],q,r),null))
w=3
return A.b(u.id.a.jT(0,D.et,new B.bPy()),$async$O2)
case 3:return A.k(null,v)}})
return A.l($async$O2,v)},
aDI(d){var w=this.id
if(w!=null&&(w.a.a&30)===0)w.iu(new B.tC(d))},
bho(d){var w,v,u,t,s,r,q,p=this,o=B.f7S(d)
p.bhp(o.w)
if(o.x){p.Jx("go_away")
p.f.$1("O servi\xe7o de voz encerrou esta sess\xe3o. Toque em Falar agora para continuar.")
p.lz()
p.d.$1(C.ti)
return}if(o.a){p.Q=!0
p.d.$1(C.l4)
w=p.id
if(w!=null&&(w.a.a&30)===0)w.e5(0)
return}for(v=o.b,u=v.length,t=p.d,s=0;s<v.length;v.length===u||(0,A.K)(v),++s){r=v[s]
p.gwd().c_E(r)
p.zi()
t.$1(C.j5)}p.fy=p.fy+o.c
p.go=p.go+o.d
if(o.e){p.gwd().ca8()
t.$1(C.l4)}v=o.f
if(v||o.r){u=p.gwd()
q=u.d
if(q.gbA(q))u.aCw()
u=D.b.p(p.fy)
if(u.length!==0){p.e.$1(new B.l7("aluno",E.evA(u),0))
p.fy=""}u=D.b.p(p.go)
if(u.length!==0){p.e.$1(new B.l7("professor",u,0))
p.go=""}if(v){p.aHv()
p.Jx("turno")
p.zi()
t.$1(C.l4)}}},
a2E(d){return this.bDe(d)},
bDe(d){var w=0,v=A.m(x.H),u=this
var $async$a2E=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(d.qp(C.dM5),$async$a2E)
case 2:u.y=f.jR(new B.bPz(u),new B.bPA(u))
return A.k(null,v)}})
return A.l($async$a2E,v)},
aUl(d,e){var w,v,u,t=this
if(!t.Q||t.as||t.ay)return
w=t.r
if(w!=null){v=x.N
u=x.K
w.giK().a.E(0,D.R.bo(A.a7(["clientContent",A.a7(["turns",A.a([A.a7(["role","user","parts",A.a([A.a7(["text",d],v,v)],x.m)],v,u)],x.A),"turnComplete",!0],v,u)],v,x.z),null))}t.zi()
if(!e)t.d.$1(C.j5)},
aUk(d){return this.aUl(d,!1)},
aUj(d,e){var w,v,u=this
if(!u.Q||u.as||u.ay||d.length===0)return
w=u.r
if(w!=null){v=x.N
w.giK().a.E(0,D.R.bo(A.a7(["realtimeInput",A.a7(["video",A.a7(["data",D.lW.gk9().bL(d),"mimeType",e],v,v)],v,x.G)],v,x.z),null))}u.zi()},
c6X(d){return this.aUj(d,"image/jpeg")},
aRj(){var w=this,v=w.at
w.at=!v
if(v){if(w.cy.ET())w.a1l()
$.HX().sB(0,0)
$.HW().sB(0,!1)}else{w.cx.aca()
w.cy.ET()
w.zi()}return w.at},
Vf(d){return this.c5K(d)},
c5K(d){var w=0,v=A.m(x.H),u=this
var $async$Vf=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:u.ay=d
w=d?2:4
break
case 2:if(u.cy.ET())u.a1l()
$.HX().sB(0,0)
$.HW().sB(0,!1)
w=5
return A.b(u.gwd().abk(),$async$Vf)
case 5:w=3
break
case 4:u.cx.aca()
u.cy.ET()
u.zi()
w=6
return A.b(u.gwd().acr(),$async$Vf)
case 6:case 3:return A.k(null,v)}})
return A.l($async$Vf,v)},
Ie(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$Ie=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:o=s.w
o=o==null?null:o.V(0)
w=2
return A.b(x.x.b(o)?o:A.dq(o,x.H),$async$Ie)
case 2:s.w=null
u=4
o=s.r
o=o==null?null:o.giK().aM(0)
w=7
return A.b(x._.b(o)?o:A.dq(o,x.z),$async$Ie)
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
return A.l($async$Ie,v)},
lz(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$lz=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.as){w=1
break}o=r.cy
if(o.ET())r.a1l()
if(!r.fx){r.fx=!0
r.Jx(r.fr?"teto_custo":"encerrada")}r.as=!0
r.cx.aca()
o.ET()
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
o=o==null?null:o.aS(0)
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
return A.b(r.gwd().m7(),$async$lz)
case 10:w=11
return A.b(r.Ie(),$async$lz)
case 11:r.d.$1(C.Av)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$lz,v)}}
B.ahr.prototype={
gqh(){return this.e<=0&&this.a<=0&&this.c<=0},
cbB(d){var w=this,v=new B.c1m(),u=new B.c1l()
return new B.ahr(u.$2(w.a,d.a),u.$2(w.b,d.b),u.$2(w.c,d.c),u.$2(w.d,d.d),u.$2(w.e,d.e),v.$2(w.f,d.f),v.$2(w.r,d.r),v.$2(w.w,d.w))},
gc5v(){var w,v,u,t,s,r,q,p,o=this,n=o.f,m=A.ct(n.gcb(n),x.N),l=o.r
m.v(0,l.gcb(l))
if(m.a===0){n=o.a
m=o.b
w=0+(n>m?n-m:0)*3/1e6+m*0.15/1e6}else for(m=A.cc(m,m.r,A.N(m).c),v=m.$ti.c,w=0;m.t();){u=m.d
if(u==null)u=v.a(u)
t=n.h(0,u)
if(t==null)t=0
s=l.h(0,u)
if(s==null)s=0
r=t>s?t-s:0
q=C.d34.h(0,u)
if(q==null)q=0.75
u=C.d35.h(0,u)
if(u==null)u=0.0375
w=w+r*q/1e6+s*u/1e6}n=o.w
if(n.gae(n)){n=o.c
w+=n*12/1e6}else{for(n=n.gc3(n),n=n.gT(n),p=0;n.t();){m=n.gC(n)
l=m.b
p+=l
m=C.d36.h(0,m.a)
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
B.a_v.prototype={}
B.bED.prototype={
cfu(d,e){var w,v,u=this
if(d.length===0)return C.SS
if(u.r){if(e)u.f=5
else{w=u.f
if(w>0)u.f=w-1}v=A.a([d],x.a)
if(!e&&u.f===0){u.r=!1
u.e=0
D.c.a9(u.d)
if(u.w){u.w=!1
return new B.a_v(v,!0)}}return new B.a_v(v,!1)}w=u.d
w.push(d)
while(w.length>5)D.c.iE(w,0)
if(!e){u.e=0
while(w.length>3)D.c.iE(w,0)
return C.SS}if(++u.e<2)return C.SS
u.w=u.r=!0
u.f=5
v=A.I(w,x.p)
D.c.a9(w)
return new B.a_v(v,!1)},
ET(){var w=this,v=w.w
w.w=w.r=!1
w.f=w.e=0
D.c.a9(w.d)
return v}}
B.l7.prototype={}
B.zN.prototype={}
B.tC.prototype={
q(d){return this.a},
$ibF:1}
B.aJU.prototype={
j2(){var w=0,v=A.m(x.H),u=this,t,s
var $async$j2=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.ae4(),$async$j2)
case 2:w=3
return A.b(u.asL(0),$async$j2)
case 3:t=e
w=u.r==null?4:5
break
case 4:w=6
return A.b(D.Kv.pE(t.f).hz(0),$async$j2)
case 6:s=e
u.r=A.di("data:"+t.e+";base64,"+s,0,null)
case 5:return A.k(null,v)}})
return A.l($async$j2,v)},
DK(){return new A.a_4(null,J.a_(this.r),null,this.a)}}
B.aJT.prototype={}
B.c3a.prototype={
bUo(d,e){var w=this.aq8$
if(w!=null)w.V(0)
return},
a16(){var w=0,v=A.m(x.H),u=this,t
var $async$a16=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.aq8$
if(t!=null)t.V(0)
t=A.dq(null,x.z)
w=2
return A.b(t,$async$a16)
case 2:u.c7t$=null
return A.k(null,v)}})
return A.l($async$a16,v)}}
B.cPp.prototype={
bKc(d,e,f,g){var w,v=this,u=null
v.Lg$=new A.fb(u,u,x.Y)
v.a97$=new A.fb(u,u,x.U)
g.anV().eQ(new B.cPu(v,d,e,f,g))
w=v.Lg$
w.toString
return new A.ee(w,A.N(w).i("ee<1>"))},
Cg(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$Cg=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.aq9$
r=r==null?null:r.V(0)
t=x.H
s=x.x
w=2
return A.b(s.b(r)?r:A.dq(r,t),$async$Cg)
case 2:u.aq9$=null
r=u.aqa$
r=r==null?null:r.V(0)
w=3
return A.b(s.b(r)?r:A.dq(r,t),$async$Cg)
case 3:u.aqa$=null
r=u.Lg$
r=r==null?null:r.aM(0)
t=x.z
s=x._
w=4
return A.b(s.b(r)?r:A.dq(r,t),$async$Cg)
case 4:u.Lg$=null
r=u.a97$
r=r==null?null:r.aM(0)
w=5
return A.b(s.b(r)?r:A.dq(r,t),$async$Cg)
case 5:u.a97$=null
return A.k(null,v)}})
return A.l($async$Cg,v)}}
B.cQM.prototype={
amC(d){return this.bUy(d)},
bUy(d){var w=0,v=A.m(x.r),u,t=this,s
var $async$amC=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(t.wR$==null)t.wR$=new A.fb(null,null,x.l)
t.a98$=d.hk(new B.cQN(t),new B.cQO(t),new B.cQP(t))
s=t.wR$
s.toString
u=new A.ee(s,A.N(s).i("ee<1>"))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$amC,v)},
DF(){var w=0,v=A.m(x.H),u=this,t
var $async$DF=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a98$
t=t==null?null:t.V(0)
w=2
return A.b(x.x.b(t)?t:A.dq(t,x.H),$async$DF)
case 2:u.a98$=null
t=u.wR$
t=t==null?null:t.aM(0)
w=3
return A.b(x._.b(t)?t:A.dq(t,x.z),$async$DF)
case 3:u.wR$=null
return A.k(null,v)}})
return A.l($async$DF,v)}}
B.ax1.prototype={
bbX(){var w=new B.bbf(this).$0()
this.c!==$&&A.bR()
this.c=w},
qp(d){var w=this
if(w.d==null)w.d=w.bKc($.Dy(),w.a,w.gbxD(),w.b)
return w.qU(new B.bbk(w,d),x.r)},
aS(d){return this.qU(new B.bbl(this),x.T)},
uy(){return this.qU(new B.bbj(this),x.y)},
c94(){return this.qU(new B.bbi(this,!0),x.y)},
v6(){return this.qU(new B.bbh(this),x.g)},
m(){return this.qU(new B.bbg(this),x.H)},
bxE(d){var w,v=this
switch(d.a){case 0:case 2:w=v.aq8$
if(w!=null)w.V(0)
break
case 1:v.bUo(v.gcay(),v.gb0y())
break}},
qU(d,e){return this.bRt(d,e,e)},
bRt(d,e,f){var w=0,v=A.m(f),u,t=2,s=[],r=[],q=this,p,o
var $async$qU=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=q.c
o===$&&A.e()
w=3
return A.b(o,$async$qU)
case 3:o=q.b
w=4
return A.b(o.anV(),$async$qU)
case 4:t=5
w=8
return A.b(d.$0(),$async$qU)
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
o.kE(0)
w=r.pop()
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$qU,v)}}
B.aMZ.prototype={}
B.aN_.prototype={}
B.aN0.prototype={}
B.bOw.prototype={
anV(){var w=new A.b0($.bd,x.k),v=new A.bK(w,x.c),u=this.b+1
if(u<=1){this.b=u
v.e5(0)}else this.c.j1(0,v)
return w},
kE(d){var w,v=this,u=v.b
if(u===0)throw A.y(A.aX("Unable to release semaphore."));--u
v.b=u
w=v.c
if(!w.gae(0)){v.b=u+1
w.uS().e5(0)}}}
B.b9n.prototype={}
B.b9i.prototype={
P(){return"AndroidAudioSource."+this.b}}
B.bah.prototype={
P(){return"AudioManagerMode."+this.b}}
B.bag.prototype={
P(){return"AudioInterruptionMode."+this.b}}
B.bsW.prototype={
ep(){return A.a7(["categoryOptions",new A.ab(C.cfl,new B.bsX(),x.Q).a5(0,","),"allowHapticsAndSystemSoundsDuringRecording",!1],x.N,x.z)}}
B.ED.prototype={
P(){return"IosAudioCategoryOption."+this.b}}
B.aGP.prototype={
aTg(d,e,f,g,h,i){var w=this,v=i==null?w.c:i,u=h==null?w.d:h,t=e!=null?e.a:w.e,s=d==null?w.f:d,r=f==null?w.r:f,q=g==null?w.w:g
return new B.aGP(w.a,w.b,v,u,t,s,r,q,w.x,w.y,w.z,w.Q,w.as)},
c4X(d,e,f,g,h){return this.aTg(d,null,e,f,g,h)},
c31(d){var w=null
return this.aTg(w,d,w,w,w,w)},
ep(){var w=this,v=w.x,u=x.N,t=x.z
return A.a7(["encoder",w.a.b,"bitRate",w.b,"sampleRate",w.c,"numChannels",w.d,"device",null,"autoGain",w.f,"echoCancel",w.r,"noiseSuppress",w.w,"androidConfig",A.a7(["useLegacy",!1,"muteAudio",!1,"manageBluetooth",!0,"audioSource",v.d.b,"speakerphone",v.e,"audioManagerMode",v.f.b],u,t),"iosConfig",w.y.ep(),"audioInterruption",w.z.a,"audioRouteChange",w.Q.a,"streamBufferSize",w.as],u,t)},
q(d){var w=this
return"RecordConfig(\n  encoder: "+w.a.q(0)+",\n  bitRate: "+w.b+",\n  sampleRate: "+w.c+",\n  numChannels: "+w.d+",\n  device: "+A.n(w.e)+",\n  autoGain: "+w.f+",\n  echoCancel: "+w.r+",\n  noiseSuppress: "+w.w+",\n  audioInterruption: "+w.z.q(0)+",\n  audioRouteChange: "+w.Q.q(0)+",\n  streamBufferSize: "+w.as+",\n)"}}
B.Oj.prototype={
aBm(d,e){var w=this.b
if((w.b&4)!==0)return
w.E(0,new B.X9(d,e))
w.aM(0)},
auM(d){var w
if((this.b.b&4)!==0)throw A.y(B.ea4())
w=A.bP(d)
w.toString
this.a.send(w)},
pJ(d,e,f){return this.c1X(0,e,f)},
c1X(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$pJ=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:o=u.b
if((o.b&4)!==0)throw A.y(B.ea4())
t=e!=null
s=!1
if(t)if(e!==1000)s=!(e>=3000&&e<=4999)
if(s)A.ay(A.d4("Invalid argument: "+A.n(e)+", close code must be 1000 or in the range 3000-4999",null))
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
$iea3:1}
B.GP.prototype={}
B.a0W.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.a0W&&e.a===this.a},
gG(d){return D.b.gG(this.a)}}
B.Wn.prototype={
u(d,e){var w,v,u,t
if(e==null)return!1
if(e instanceof B.Wn&&e.a.length===this.a.length){for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(u[t]!==w[t])return!1
return!0}return!1},
gG(d){return A.hn(this.a)},
q(d){return"BinaryDataReceived("+A.n(this.a)+")"}}
B.X9.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.X9&&e.a===this.a&&e.b===this.b},
gG(d){return A.hn([this.a,this.b])},
q(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.a1L.prototype={
q(d){var w=this.a
if(w.length===0)return"WebSocketException"
else return"WebSocketException: "+w},
$ibF:1}
B.a1K.prototype={
q(d){var w=this.a
if(w.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+w}}
B.b90.prototype={
gaSr(){return this.b},
gaSs(){return this.c},
gaYA(d){return this.f.a},
gkJ(d){var w=this.r.b
w===$&&A.e()
w=w.b
w===$&&A.e()
return new A.fU(w,A.N(w).i("fU<1>"))},
giK(){var w,v=this,u=v.w
if(u===$){w=v.r.b
w===$&&A.e()
w=w.a
w===$&&A.e()
u=v.w=new B.b3A(v,w)}return u},
bbV(d){d.cS(new B.b94(this),new B.b95(this),x.P)}}
B.b3A.prototype={
pJ(d,e,f){var w=this.b
w.d=e
w.e=f
return this.avF(0)},
aM(d){return this.pJ(0,null,null)}}
var z=a.updateTypes(["~()","~(@)","a6<C>()","a6<xX>()","~(pk)","c(ED)","bC(ea3)","~(GP)","ePm({instrucaoInicial:c?,onErro!~(c),onStatus!~(rF),onTranscricao!~(l7),somenteAudio!C,token!zN})"])
B.e0l.prototype={
$1(d){var w
if(x.f.b(d)){w=J.r(d,"text")
w=A.n(w==null?"":w)}else w=""
return w},
$S:103}
B.e5u.prototype={
$2(d,e){var w,v,u,t
for(w=e.length,v=this.a,u=v.$flags|0,t=0;t<w;++t){u&2&&A.bu(v,9)
v.setUint8(d+t,e.charCodeAt(t))}},
$S:1370}
B.cfo.prototype={
$0(){return this.a.b.el(0)},
$S:2}
B.cfp.prototype={
$2(d,e){return null},
$S:32}
B.cfr.prototype={
$1(d){var w=0,v=A.m(x.P),u,t=this,s,r
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=t.a
if(r.x||r.w){w=1
break}s=r.b
w=3
return A.b(s.hq(1),$async$$1)
case 3:w=4
return A.b(s.auP(B.epX(B.eyS(new Uint8Array(4800))),!1),$async$$1)
case 4:r.f=!1
r.aK_().bT(new B.cfq(r))
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:260}
B.cfq.prototype={
$2(d,e){this.a.r=!1},
$S:21}
B.cfs.prototype={
$2(d,e){this.a.r=!1},
$S:21}
B.cfm.prototype={
$1(d){},
$S:23}
B.cfn.prototype={
$1(d){this.a.a=d},
$S:37}
B.cfk.prototype={
$1(d){var w=0,v=A.m(x.P),u,t=this,s,r,q
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=t.a
if(q.x){w=1
break}w=3
return A.b(q.c.E(0,B.epX(t.b)),$async$$1)
case 3:w=4
return A.b(q.Cy(),$async$$1)
case 4:if(!q.z){s=q.b.k3
s=(s.e.b!==D.bi?s.gB(0):null).b}else s=!0
if(s){w=1
break}w=5
return A.b(q.IC(),$async$$1)
case 5:r=f
w=r!=null&&!q.x?6:7
break
case 6:q.f=!1
w=8
return A.b(q.Cy(),$async$$1)
case 8:w=9
return A.b(q.IC(),$async$$1)
case 9:r=f
case 7:if(r!=null)throw A.y(r)
q.y=!1
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:260}
B.cfl.prototype={
$2(d,e){this.a.az_(d,e)},
$S:21}
B.cft.prototype={
$1(d){var w=0,v=A.m(x.P),u=this,t
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.b.aS(0),$async$$1)
case 2:t.c=B.eii(C.adN)
t.w=t.f=!1
return A.k(null,v)}})
return A.l($async$$1,v)},
$S:260}
B.cfu.prototype={
$1(d){},
$S:13}
B.e3m.prototype={
$1(d){},
$S:3}
B.bPB.prototype={
$0(){var w=this.a
if(w.as||!w.Q)return
w.Jx("inatividade")
w.f.$1("Fechei a conversa depois de quase 2 minutos sem fala para n\xe3o gastar \xe0 toa. Toque em Falar agora para continuar.")
w.lz()
w.d.$1(C.ti)},
$S:0}
B.bPw.prototype={
$1(d){var w=this.a
if(!w.Q)w.aDI(y.a)
else if(!w.as)w.f.$1("Conex\xe3o inst\xe1vel com o professor ao vivo.")},
$S:37}
B.bPv.prototype={
$0(){var w=this.b.c,v=w==null?null:D.b.p(w)
if(v==null)v=""
w=this.a
if(!w.Q){w.aDI(v.length!==0?"Sess\xe3o ao vivo recusada: "+v:y.a)
return}w.Q=!1
if(!w.as){if(v.length!==0)w.f.$1(v)
w.d.$1(C.ti)}},
$S:0}
B.bPx.prototype={
$0(){return A.ay(C.asB)},
$S:170}
B.bPy.prototype={
$0(){return A.ay(C.asB)},
$S:170}
B.bPz.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this.a
if(!n.Q||!n.ax||!n.at||n.ay||n.as||d.length===0)return
w=n.cx
v=n.cy.cfu(w.cft(d),w.r)
for(w=v.a,u=w.length,t=x.N,s=x.G,r=x.z,q=0;p=w.length,q<p;w.length===u||(0,A.K)(w),++q){o=w[q]
p=n.r
if(p!=null)p.giK().a.E(0,D.R.bo(A.a7(["realtimeInput",A.a7(["audio",A.a7(["data",D.lW.gk9().bL(o),"mimeType","audio/pcm;rate=16000"],t,t)],t,s)],t,r),null))}if(p!==0)n.zi()
if(v.b)n.a1l()},
$S:441}
B.bPA.prototype={
$1(d){var w=this.a
if(!w.as)w.f.$1("O microfone parou de responder. Encerre e tente de novo.")},
$S:37}
B.c1k.prototype={
$1(d){var w=A.c7(J.r(this.a,d))
w=w==null?null:D.k.ab(w)
return w==null?0:w},
$S:94}
B.c1m.prototype={
$2(d,e){var w,v,u,t,s=x.N,r=A.ct(d.gcb(d),s)
r.v(0,e.gcb(e))
s=A.J(s,x.S)
for(r=A.cc(r,r.r,A.N(r).c),w=r.$ti.c;r.t();){v=r.d
if(v==null)v=w.a(v)
u=d.h(0,v)
if(u==null)u=0
t=e.h(0,v)
if(u>(t==null?0:t)){u=d.h(0,v)
u.toString}else{u=e.h(0,v)
u.toString}s.n(0,v,u)}return s},
$S:1372}
B.c1l.prototype={
$2(d,e){return d>e?d:e},
$S:44}
B.c0A.prototype={
$2(d,e){var w=typeof d=="number"?d:A.vb(A.n(d))
return w!=null&&w>0?w:e},
$S:1373}
B.cPu.prototype={
$0(){var w,v,u,t=this
try{w=t.a
v=t.b
u=t.c
w.aq9$=v.aXM(u).jR(new B.cPq(w,t.d),new B.cPr(w))
w.aqa$=v.aXN(u).jR(new B.cPs(w),new B.cPt())}finally{t.e.kE(0)}},
$S:12}
B.cPq.prototype={
$1(d){var w,v=this.a.Lg$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.b6(u,d)
this.b.$1(d)},
$S:493}
B.cPr.prototype={
$1(d){var w,v=this.a.Lg$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)u.ht(d)},
$S:13}
B.cPs.prototype={
$1(d){var w,v=this.a.a97$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.b6(u,d)},
$S:494}
B.cPt.prototype={
$1(d){},
$S:13}
B.cQN.prototype={
$1(d){var w,v,u=this.a.wR$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.E(0,d)},
$S:441}
B.cQP.prototype={
$2(d,e){var w,v,u=this.a.wR$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.dI(d,e)},
$S:21}
B.cQO.prototype={
$0(){var w=this.a,v=w.wR$
w.a98$=w.wR$=null
if(v!=null)v.aM(0)},
$S:0}
B.bbf.prototype={
$0(){var w=0,v=A.m(x.P),u=1,t=[],s=[],r=this,q,p
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:q=r.a
p=q.b
w=2
return A.b(p.anV(),$async$$0)
case 2:u=3
w=6
return A.b($.Dy().a82(0,q.a),$async$$0)
case 6:s.push(5)
w=4
break
case 3:s=[1]
case 4:u=1
p.kE(0)
w=s.pop()
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:29}
B.bbk.prototype={
$0(){var w=0,v=A.m(x.r),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(s.DF(),$async$$0)
case 3:r=s
w=4
return A.b($.Dy().Nx(s.a,t.b),$async$$0)
case 4:u=r.amC(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:495}
B.bbl.prototype={
$0(){var w=0,v=A.m(x.T),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b($.Dy().o3(0,s.a),$async$$0)
case 3:r=e
w=4
return A.b(s.DF(),$async$$0)
case 4:u=r
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:488}
B.bbj.prototype={
$0(){return $.Dy().LB(this.a.a)},
$S:163}
B.bbi.prototype={
$0(){return $.Dy().W0(this.a.a,this.b)},
$S:163}
B.bbh.prototype={
$0(){return $.Dy().MO(this.a.a)},
$S:1374}
B.bbg.prototype={
$0(){var w=0,v=A.m(x.H),u=1,t=[],s=[],r=this,q
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=2
q=r.a
w=5
return A.b(q.a16(),$async$$0)
case 5:w=6
return A.b(q.DF(),$async$$0)
case 6:q=q.a
w=9
return A.b($.Dy().LB(q),$async$$0)
case 9:w=e?7:8
break
case 7:w=10
return A.b($.Dy().o3(0,q),$async$$0)
case 10:case 8:s.push(4)
w=3
break
case 2:s=[1]
case 3:u=1
q=r.a
w=11
return A.b(q.Cg(),$async$$0)
case 11:w=12
return A.b($.Dy().fG(q.a),$async$$0)
case 12:w=s.pop()
break
case 4:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:2}
B.c1p.prototype={
$1(d){return D.b.aQ(D.m.n7(d,16),2,"0")},
$S:34}
B.bsX.prototype={
$1(d){return d.b},
$S:z+5}
B.bd8.prototype={
$1(d){this.a.cX(0,this.b)},
$S:15}
B.bd9.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.iu(new B.a1L("Failed to connect WebSocket"))
else this.b.aBm(1006,"error")},
$S:15}
B.bda.prototype={
$1(d){var w,v,u=this.a.b
if((u.b&4)!==0)return
w=d.data
w.toString
v=A.ep()
if(typeof w==="string")v.b=new B.a0W(A.bl(w))
else if(typeof w==="object"&&A.iu(A.iH(w),"ArrayBuffer"))v.b=new B.Wn(A.Zc(x.i.a(w),0,null))
else throw A.y(A.aX("unexpected message type: "+J.bc(w).q(0)))
u.E(0,v.bs())},
$S:8}
B.bdb.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cX(0,this.b)
this.b.aBm(d.code,d.reason)},
$S:15}
B.b94.prototype={
$1(d){var w=d.b,v=this.a
new A.fU(w,A.N(w).i("fU<1>")).d0(new B.b91(v))
w=v.r.a
w===$&&A.e()
w=w.b
w===$&&A.e()
new A.fU(w,A.N(w).i("fU<1>")).Fw(new B.b92(d),new B.b93(v,d))
v.f.e5(0)},
$S:z+6}
B.b91.prototype={
$1(d){var w,v,u,t,s,r=null
A:{w=d instanceof B.a0W
v=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.e()
w=w.a
w===$&&A.e()
w.E(0,v)
break A}w=d instanceof B.Wn
u=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.e()
w=w.a
w===$&&A.e()
w.E(0,u)
break A}w=d instanceof B.X9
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
B.b92.prototype={
$1(d){var w,v,u,t,s,r,q
try{A:{w=d
v=null
s=typeof w=="string"
if(s)v=w
if(s){s=this.a
r=v
if((s.b.b&4)!==0)A.ay(B.ea4())
r=A.bP(r)
r.toString
s.a.send(r)
break A}u=null
s=x.p.b(w)
if(s)u=w
if(s){this.a.auM(u)
break A}t=null
s=x.L.b(w)
if(s)t=w
if(s){this.a.auM(new Uint8Array(A.jf(t)))
break A}s=A.bW("Cannot send "+J.bc(d).q(0))
throw A.y(s)}}catch(q){if(!(A.a2(q) instanceof B.a1K))throw q}},
$S:20}
B.b93.prototype={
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
$S:2}
B.b95.prototype={
$1(d){var w,v=d instanceof A.zL?d:new A.a1J(J.a_(d)),u=this.a
u.f.iu(v)
u=u.r.a
u===$&&A.e()
w=u.a
w===$&&A.e()
w.ht(v)
u=u.a
u===$&&A.e()
u.aM(0)},
$S:37};(function installTearOffs(){var w=a.installStaticTearOff,v=a._instance_0u,u=a._instance_1u
w(B,"exw",0,null,["$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token"],["f5l"],8,0)
var t
v(t=B.aIW.prototype,"gbFx","aHv",0)
u(t,"gbhn","bho",1)
v(t=B.ax1.prototype,"gcay","uy",2)
v(t,"gb0y","v6",3)
u(t,"gbxD","bxE",4)})();(function inheritance(){var w=a.mixin,v=a.inheritMany,u=a.inherit
v(A.S,[B.bAf,B.P4,B.cfj,B.aIW,B.ahr,B.a_v,B.bED,B.l7,B.zN,B.tC,B.aJT,B.c3a,B.cPp,B.cQM,B.aMZ,B.bOw,B.b9n,B.bsW,B.aGP,B.Oj,B.GP,B.a1L])
v(A.eR,[B.rF,B.b9i,B.bah,B.bag,B.ED])
v(A.bA,[B.e0l,B.cfr,B.cfm,B.cfn,B.cfk,B.cft,B.cfu,B.e3m,B.bPw,B.bPz,B.bPA,B.c1k,B.cPq,B.cPr,B.cPs,B.cPt,B.cQN,B.c1p,B.bsX,B.bd8,B.bd9,B.bda,B.bdb,B.b94,B.b91,B.b92,B.b95])
v(A.cj,[B.e5u,B.cfp,B.cfq,B.cfs,B.cfl,B.c1m,B.c1l,B.c0A,B.cQP])
u(B.aJU,A.kp)
u(B.aSe,B.aJU)
v(A.c3,[B.cfo,B.bPB,B.bPv,B.bPx,B.bPy,B.cPu,B.cQO,B.bbf,B.bbk,B.bbl,B.bbj,B.bbi,B.bbh,B.bbg,B.b93])
u(B.aN_,B.aMZ)
u(B.aN0,B.aN_)
u(B.ax1,B.aN0)
v(B.GP,[B.a0W,B.Wn,B.X9])
u(B.a1K,B.a1L)
u(B.b90,A.ag1)
u(B.b3A,A.OM)
w(B.aMZ,B.c3a)
w(B.aN_,B.cPp)
w(B.aN0,B.cQM)})()
A.bk(b.typeUniverse,JSON.parse('{"aSe":{"kp":[],"mh":[]},"tC":{"bF":[]},"aJU":{"kp":[],"mh":[]},"Oj":{"ea3":[]},"a0W":{"GP":[]},"Wn":{"GP":[]},"X9":{"GP":[]},"a1L":{"bF":[]},"a1K":{"bF":[]},"b3A":{"fY":["@"]}}'))
var y={a:"N\xe3o foi poss\xedvel conectar ao professor ao vivo."}
var x=(function rtii(){var w=A.D
return{g:w("xX"),E:w("Oj"),d:w("B0<@>"),M:w("a5<c,S>"),w:w("a5<c,c>"),J:w("a5<c,O>"),_:w("a6<@>"),B:w("a6<c?>"),x:w("a6<~>"),O:w("o<a6<~>>"),A:w("o<U<c,S>>"),m:w("o<U<c,c>>"),s:w("o<c>"),a:w("o<iF>"),o:w("aV"),j:w("L<@>"),L:w("L<p>"),G:w("U<c,c>"),f:w("U<@,@>"),Q:w("ab<ED,c>"),i:w("BP"),P:w("bC"),K:w("S"),b:w("aJT"),r:w("c9<iF>"),N:w("c"),p:w("iF"),W:w("GP"),Y:w("fb<pk>"),U:w("fb<wT>"),l:w("fb<iF>"),V:w("bK<Oj>"),c:w("bK<@>"),h:w("bK<~>"),C:w("rP<aV>"),e:w("b0<Oj>"),k:w("b0<@>"),D:w("b0<~>"),y:w("C"),z:w("@"),S:w("p"),X:w("S?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.ano={text:0}
C.b4m=new A.aP(11e7)
C.zl=w([],x.a)
C.a2j=new B.P4(!1,C.zl,"","",!1,!1,!1,null,!1)
C.bDL=new B.ED(3,"defaultToSpeaker")
C.bDK=new B.ED(2,"allowBluetooth")
C.bDM=new B.ED(5,"allowBluetoothA2DP")
C.cfl=w([C.bDL,C.bDK,C.bDM],A.D("o<ED>"))
C.adN=w([],A.D("o<mh>"))
C.de7={model:0,generationConfig:1,systemInstruction:2,inputAudioTranscription:3,outputAudioTranscription:4,contextWindowCompression:5,realtimeInputConfig:6}
C.dgb={responseModalities:0,maxOutputTokens:1,thinkingConfig:2,speechConfig:3}
C.ccH=w(["AUDIO"],x.s)
C.dhh={thinkingLevel:0}
C.d7T=new A.a5(C.dhh,["MINIMAL"],x.w)
C.dgz={languageCode:0,voiceConfig:1}
C.dgZ={prebuiltVoiceConfig:0}
C.dhz={voiceName:0}
C.d7G=new A.a5(C.dhz,["Charon"],x.w)
C.d6q=new A.a5(C.dgZ,[C.d7G],A.D("a5<c,U<c,c>>"))
C.d1k=new A.a5(C.dgz,["pt-BR",C.d6q],x.M)
C.d33=new A.a5(C.dgb,[C.ccH,1250,C.d7T,C.d1k],x.M)
C.dgX={parts:0}
C.d21=new A.a5(C.ano,["Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Fale sempre em portugu\xeas do Brasil, com voz masculina, linguagem simples e direta. Responda normalmente em 20 a 40 segundos: ideia central, exemplo curto e uma pergunta ou fechamento. S\xf3 alongue se o aluno pedir. N\xe3o invente lei, artigo, s\xfamula ou julgado; se n\xe3o souber, diga que precisa conferir. Em imagem de estudo, diga o tema e explique o que est\xe1 vis\xedvel; se n\xe3o for estudo, pe\xe7a com bom humor para apontar para livro, slide, caderno ou tela."],x.w)
C.ckO=w([C.d21],x.m)
C.d0A=new A.a5(C.dgX,[C.ckO],A.D("a5<c,L<U<c,c>>>"))
C.dgA={languageCodes:0}
C.cXz=w(["pt-BR"],x.s)
C.amR=new A.a5(C.dgA,[C.cXz],A.D("a5<c,L<c>>"))
C.dhj={triggerTokens:0,slidingWindow:1}
C.dhf={targetTokens:0}
C.d67=new A.a5(C.dhf,["5000"],x.w)
C.d6z=new A.a5(C.dhj,["10000",C.d67],x.M)
C.dfp={automaticActivityDetection:0,activityHandling:1,turnCoverage:2}
C.dgx={disabled:0,startOfSpeechSensitivity:1,endOfSpeechSensitivity:2,prefixPaddingMs:3,silenceDurationMs:4}
C.d1w=new A.a5(C.dgx,[!1,"START_SENSITIVITY_HIGH","END_SENSITIVITY_LOW",200,800],x.M)
C.d7q=new A.a5(C.dfp,[C.d1w,"START_OF_ACTIVITY_INTERRUPTS","TURN_INCLUDES_ONLY_ACTIVITY"],x.M)
C.d1p=new A.a5(C.de7,["models/gemini-live-1",C.d33,C.d0A,C.amR,C.amR,C.d6z,C.d7q],A.D("a5<c,@>"))
C.RX={TEXT:0,AUDIO:1,IMAGE:2,VIDEO:3,DOCUMENT:4}
C.d34=new A.a5(C.RX,[0.75,3,1,1,0.75],x.J)
C.d35=new A.a5(C.RX,[0.0375,0.15,0.05,0.05,0.0375],x.J)
C.d36=new A.a5(C.RX,[4.5,12,4.5,4.5,4.5],x.J)
C.Av=new B.rF(0,"inativo")
C.oe=new B.rF(1,"conectando")
C.l4=new B.rF(2,"ouvindo")
C.j5=new B.rF(3,"falando")
C.wn=new B.rF(4,"erro")
C.ti=new B.rF(5,"encerrado")
C.asB=new B.tC(y.a)
C.asC=new B.tC("N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo.")
C.dzg=new B.tC("Sess\xe3o encerrada.")
C.aCW=new B.b9i(7,"voiceCommunication")
C.aFR=new B.bah(3,"modeInCommunication")
C.aDa=new B.b9n(C.aCW,!0,C.aFR)
C.aOf=new B.bsW()
C.aFL=new B.bag(1,"pause")
C.dM5=new B.aGP(D.aFK,128e3,16e3,1,null,!0,!0,!0,C.aDa,C.aOf,C.aFL,D.X0,4096)
C.SS=new B.a_v(C.zl,!1)
C.fbs=new B.ahr(0,0,0,0,0,D.jM,D.jM,D.jM)})();(function staticFields(){$.dUi=null})();(function lazyInitializers(){var w=a.lazyFinal
w($,"fiY","eBe",()=>A.emd())})()};
(a=>{a["vB8ZW7myXB4pZ9KDjgm2qnnqLvE="]=a.current})($__dart_deferred_initializers__);