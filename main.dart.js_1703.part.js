((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,R,A2,A3,A4,M,S,A5,A6,A7,A8,A9,T,K,P,Aa,Ab,Ac,E,F,N,Ad,B={
ewe(d){var w,v,u,t,s,r=A.a([],x.D)
for(w=0;w<6;++w){v=D.FB[w]
u=v.d
t=v.e
s=Q.ezt(d,t,u)
if(s!=null)r.push(new B.tc(v.a,v.b,v.c,u,t,s.b,s.a,v.w,v.x,v.y))
else r.push(v)}return r},
t0(d){var w=d==null?null:C.b.p(J.a0(d))
return w==null?"":w},
f_y(d){var w,v,u,t,s,r,q,p,o=null,n=x.f,m=n.b(d)?J.t(d,"frases"):o
if(!x.j.b(m))return C.el
w=A.a([],x.t)
for(v=J.af(m);v.t();){u=v.gC(v)
if(n.b(u)){t=J.Q(u)
s=t.h(u,"paragrafo")
if(typeof s=="number")s=C.k.ab(s)
else{s=s==null?o:C.b.p(J.a0(s))
s=A.be(s==null?"":s,o)}if(s==null)s=0
r=A.c8(t.h(u,"inicio"))
if(r==null)r=o
if(r==null)r=0
q=A.c8(t.h(u,"fim"))
if(q==null)q=o
if(q==null)q=0
p=t.h(u,"texto")
p=p==null?o:C.b.p(J.a0(p))
if(p==null)p=""
t=t.h(u,"formato")
t=t==null?o:C.b.p(J.a0(t))
switch(t==null?"":t){case"titulo":t=G.b6
break
case"topico":t=G.eJ
break
case"citacao":t=Z.jy
break
case"destaque":t=G.c2
break
default:t=F.w
break}w.push(new E.Y(s,r,q,p,t,o))}}return w},
f2V(d){var w,v,u,t,s,r,q=x.f,p=q.b(d)?J.t(d,"tabela"):null
if(!q.b(p))return C.em
q=J.Q(p)
w=q.h(p,"paragrafo")
v=typeof w=="number"?C.k.ab(w):A.be(B.t0(w),null)
if(v==null)v=5
u=new B.dUK()
w=B.t0(q.h(p,"titulo"))
t=u.$1(q.h(p,"cabecalho"))
s=A.a([],x.E)
r=x.j
if(r.b(q.h(p,"linhas")))for(q=J.af(r.a(q.h(p,"linhas")));q.t();)s.push(u.$1(q.gC(q)))
return A.a7([v,new N.pz(w,t,s)],x.S,x.U)},
edx(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.af(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.p(J.a0(u))
w.push(t==null?"":t)}}else w=C.t
return w},
f_e(d){var w,v,u,t="audio_resumo_cornell",s="audio_formula",r="audio_termos",q="explicacao",p=J.Q(d),o=B.t0(p.h(d,"audio_ideia_central")),n=x.f,m=n.b(p.h(d,t))?A.bP(n.a(p.h(d,t)),x.N,x.z):C.bK,l=n.b(p.h(d,s))?A.bP(n.a(p.h(d,s)),x.N,x.z):C.bK,k=A.a([],x.R),j=x.j
if(j.b(p.h(d,r)))for(p=J.af(j.a(p.h(d,r)));p.t();){w=p.gC(p)
if(n.b(w)){j=J.Q(w)
v=j.h(w,"termo")
v=v==null?null:C.b.p(J.a0(v))
if(v==null)v=""
j=j.h(w,q)
j=j==null?null:C.b.p(J.a0(j))
k.push(new N.ip(v,j==null?"":j))}}u=new N.Ek("",o,"",B.edx(m.h(0,"perguntas")),B.edx(m.h(0,"anotacoes")),B.t0(m.h(0,"sintese")),B.t0(l.h(0,"frase")),B.t0(l.h(0,q)),B.edx(l.h(0,"passos")),k,"","")
return u.gqe()?null:u},
eWB(d){return B.cSf(d)},
cSf(d){var w,v,u,t,s,r,q,p=null,o="audio_transcricao",n=J.Q(d),m=B.t0(n.h(d,"tipo")),l=B.t0(n.h(d,"tribunal")),k=n.h(d,"numero"),j=typeof k=="number"?C.k.ab(k):A.be(B.t0(k),p)
k=n.h(d,"numero_proposta")
w=typeof k=="number"?C.k.ab(k):A.be(B.t0(k),p)
switch(m){case"vinculante":k=C.b.p("S\xfamula Vinculante "+A.n(j==null?"":j))
break
case"proposta_vinculante":k=C.b.p("PSV "+A.n(w==null?"":w)+", proposta aprovada")
break
default:k=C.b.p("S\xfamula "+A.n(j==null?"":j)+" do "+l)
break}v=B.t0(n.h(d,"enunciado"))
u=B.t0(n.h(d,"situacao"))
t=B.t0(n.h(d,"ramo"))
s=B.t0(n.h(d,"audio_url"))
r=A.c8(n.h(d,"audio_duracao_segundos"))
if(r==null)r=p
q=n.h(d,"peso_cobranca")
q=typeof q=="number"?C.k.ab(q):A.be(B.t0(q),p)
q=C.m.K(q==null?1:q,1,3)
return new B.qP(k,v,u,t,m,j,l,w,s,r,B.f_y(n.h(d,o)),B.f2V(n.h(d,o)),B.t0(n.h(d,"audio_roteiro")),B.f_e(d),q)},
ecI(d,e,f){var w,v,u,t=null,s=d.gfR(),r=d.x
r=r.length!==0?r:y.e
w=d.as
w=w.length!==0?w:d.b
v=A.a([],x.s)
u=C.b.p(d.d)
if(u.length!==0)v.push(u)
u=C.b.p(d.c)
if(u.length!==0)v.push(u)
return A0.p4(t,t,t,e,A1.fg,d.at,C.c.a5(v," \xb7 "),!1,d.b,"S\xfamula",Y.rk,"sumula-audio-"+s,!1,!0,t,t,t,f,d.Q,d.a,d.z,w,r)},
f4G(d){var w,v
if(d.z.length!==0||d.at!=null)return A.dm(d,x.h)
w=d.gfR()
v=$.a4O.H(0,w)
if(v!=null){$.a4O.n(0,w,v)
return A.dm(v,x.h)}return $.eto.bj(0,w,new B.dXE(d,w))},
evM(d,e,f){if(d.z.length!==0||d.at!=null)return
B.f4G(d).b1(new B.dWs(f,e),x.H)},
edz(d){var w,v,u,t,s=A.a(d.split("-"),x.s)
if(s.length<3)return d
w=s[0]
v=s[1]
u=C.c.a5(C.c.ft(s,2),"-")
switch(v){case"vinculante":t="S\xfamula Vinculante "+u
break
case"proposta_vinculante":t="PSV "+u+", proposta aprovada"
break
default:t="S\xfamula "+u+" do "+w
break}return t},
auz(d){var w,v,u=d.split("-")
if(u.length<3)return null
for(w=0;w<6;++w){v=D.FB[w]
if(v.d===u[0]&&C.c.k(v.e,u[1]))return v}return null},
b5N(){var w=0,v=A.m(x.u),u,t=2,s=[],r,q,p,o
var $async$b5N=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(Q.dZ4(),$async$b5N)
case 3:q=e
p=J.Q(q)
if(p.gbA(q)){u=J.jN(p.geK(q),0,new B.dQJ())
w=1
break}t=5
p=$.b3().b
p===$&&A.e()
w=8
return A.b(p.a1("sumulas").l_(0,C.k1).oL("audio_url","is",null).WH("audio_url","").aw(0,C.bc),$async$b5N)
case 8:p=e
u=p
w=1
break
t=2
w=7
break
case 5:t=4
o=s.pop()
u=null
w=1
break
w=7
break
case 4:w=2
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b5N,v)},
eSI(){return new B.M7(null)},
dPl(d,e,f,g,h,i,j,k){return A.ag(d,!1).al(A.bo(new B.dPq(e,k,g,h,f,i,j),new A.fC("atalho-"+e,null),x.H))},
euB(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=C.o0.h(0,s)
t+=r==null?s:r}return t.charCodeAt(0)==0?t:t},
tc:function tc(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
dUK:function dUK(){},
qP:function qP(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
_.as=p
_.at=q
_.ax=r},
dXE:function dXE(d,e){this.a=d
this.b=e},
dWs:function dWs(d,e){this.a=d
this.b=e},
dQJ:function dQJ(){},
M7:function M7(d){this.a=d},
aqL:function aqL(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=null
_.ay=g
_.c=_.a=null},
dHn:function dHn(d,e){this.a=d
this.b=e},
dHm:function dHm(d,e,f){this.a=d
this.b=e
this.c=f},
dHe:function dHe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dHl:function dHl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dHh:function dHh(d,e){this.a=d
this.b=e},
dHi:function dHi(d){this.a=d},
dHj:function dHj(d){this.a=d},
dHk:function dHk(d,e){this.a=d
this.b=e},
dHf:function dHf(d,e){this.a=d
this.b=e},
dHg:function dHg(d){this.a=d},
dHq:function dHq(d){this.a=d},
dHs:function dHs(d){this.a=d},
dHt:function dHt(d){this.a=d},
dHu:function dHu(d){this.a=d},
dHr:function dHr(d){this.a=d},
dHw:function dHw(d,e){this.a=d
this.b=e},
dHv:function dHv(d,e){this.a=d
this.b=e},
dHx:function dHx(d,e){this.a=d
this.b=e},
dHp:function dHp(d,e){this.a=d
this.b=e},
dHy:function dHy(d){this.a=d},
dHo:function dHo(d){this.a=d},
dHd:function dHd(d){this.a=d},
dH1:function dH1(){},
dH2:function dH2(){},
dH3:function dH3(){},
dH5:function dH5(){},
dH6:function dH6(d){this.a=d},
dH7:function dH7(d,e){this.a=d
this.b=e},
dH8:function dH8(){},
dH9:function dH9(d,e){this.a=d
this.b=e},
dHa:function dHa(){},
dHb:function dHb(){},
dHc:function dHc(d,e){this.a=d
this.b=e},
dH4:function dH4(d,e){this.a=d
this.b=e},
aTX:function aTX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Nf:function Nf(d,e){this.c=d
this.a=e},
aqd:function aqd(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=""
_.x=!0
_.Q=_.z=_.y=!1
_.as=h
_.at=i
_.ch=_.ay=_.ax=null
_.CW=j
_.c=_.a=null},
dmC:function dmC(d){this.a=d},
dmx:function dmx(d,e){this.a=d
this.b=e},
dmw:function dmw(d,e,f){this.a=d
this.b=e
this.c=f},
dmv:function dmv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dmt:function dmt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dmI:function dmI(d,e){this.a=d
this.b=e},
dmy:function dmy(d){this.a=d},
dmz:function dmz(d){this.a=d},
dmA:function dmA(d,e){this.a=d
this.b=e},
dmB:function dmB(d){this.a=d},
dmu:function dmu(d,e){this.a=d
this.b=e},
dms:function dms(d,e){this.a=d
this.b=e},
dmr:function dmr(d,e,f){this.a=d
this.b=e
this.c=f},
dmL:function dmL(d){this.a=d},
dmM:function dmM(d){this.a=d},
dmO:function dmO(){},
dmN:function dmN(d,e){this.a=d
this.b=e},
dmK:function dmK(d,e){this.a=d
this.b=e},
dmJ:function dmJ(d){this.a=d},
dmP:function dmP(d){this.a=d},
dmQ:function dmQ(d){this.a=d},
dmF:function dmF(d){this.a=d},
dmH:function dmH(){},
dmG:function dmG(d,e){this.a=d
this.b=e},
dmD:function dmD(d,e){this.a=d
this.b=e},
dmE:function dmE(d,e){this.a=d
this.b=e},
aNX:function aNX(d,e,f){this.c=d
this.d=e
this.a=f},
dPq:function dPq(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
UJ:function UJ(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0W:function b0W(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cXy:function cXy(d){this.a=d},
cXz:function cXz(d){this.a=d},
cXA:function cXA(d){this.a=d},
cXq:function cXq(d,e){this.a=d
this.b=e},
cXB:function cXB(d,e){this.a=d
this.b=e},
cXp:function cXp(d,e){this.a=d
this.b=e}},D,I,Ae,Af,Ag,Ah,Ai,Aj,Ak,Al,U,Am,Q,O,An,V,L,W,Ao,X,Y,G,Z,H,Ap,A_,Aq,A0,A1,Ar
J=c[1]
A=c[0]
C=c[2]
R=c[1001]
A2=c[235]
A3=c[225]
A4=c[568]
M=c[262]
S=c[270]
A5=c[882]
A6=c[250]
A7=c[268]
A8=c[206]
A9=c[226]
T=c[975]
K=c[216]
P=c[443]
Aa=c[429]
Ab=c[881]
Ac=c[319]
E=c[154]
F=c[879]
N=c[116]
Ad=c[884]
B=a.updateHolder(c[17],B)
D=c[1012]
I=c[1000]
Ae=c[440]
Af=c[315]
Ag=c[829]
Ah=c[453]
Ai=c[445]
Aj=c[463]
Ak=c[852]
Al=c[621]
U=c[497]
Am=c[846]
Q=c[114]
O=c[842]
An=c[703]
V=c[249]
L=c[298]
W=c[239]
Ao=c[223]
X=c[178]
Y=c[631]
G=c[887]
Z=c[888]
H=c[227]
Ap=c[383]
A_=c[425]
Aq=c[430]
A0=c[280]
A1=c[458]
Ar=c[880]
B.tc.prototype={
gwA(){var w=this.r
return w!=null&&w>0?w:this.f},
gaq(){return this.b}}
B.qP.prototype={
gfR(){var w=this,v=w.f
if(v==null)v=w.w
return w.r+"-"+w.e+"-"+A.n(v==null?w.a:v)},
ga9P(){var w=this.f
return this.e+"-"+A.n(w==null?this.a:w)},
gat8(){if(this.x.length===0)var w=this.e==="vinculante"&&this.f===14
else w=!0
return w}}
B.M7.prototype={
J(){var w=null
return new B.aqL(new A.cq(C.aZ,$.az()),A.jF(!0,w,!0,!0,w,w,!1),A.iD(0,!0,w,w),D.FB)}}
B.aqL.prototype={
gamS(){var w=this.x
return w==null?this.x=D.QF:w},
gk8(){var w=this.z
return w==null?this.z=A.J(x.N,x.T):w},
gahJ(){var w=this.Q
return w==null?this.Q=A.ar(x.N):w},
a2(){var w=this
w.a7()
$.cH().ai(0,w.gayx())
w.ax=!0
w.JT()
w.a0f()},
a0f(){var w=0,v=A.m(x.H),u,t=this,s
var $async$a0f=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(Q.dZ4(),$async$a0f)
case 3:s=e
if(t.c==null||J.bA(s)){w=1
break}t.l(new B.dHn(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a0f,v)},
JT(){var w=0,v=A.m(x.H),u=this,t,s
var $async$JT=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(H.rD("sumulas"),$async$JT)
case 2:t=e
w=3
return A.b(E.IW("sumulas"),$async$JT)
case 3:s=e
if(u.c!=null)u.l(new B.dHm(u,t,s))
return A.k(null,v)}})
return A.l($async$JT,v)},
aDp(d){var w=!0
if(!this.gahJ().k(0,d.gfR()))if(!this.gahJ().k(0,d.ga9P())){w=J.t(this.gk8(),d.gfR())
w=w==null?null:w.c
w=w===!0}return w},
Tr(d){return this.bgN(d)},
bgN(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$Tr=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s={}
r=u.aDp(d)
q=A.cs(u.gahJ(),x.N)
q.H(0,d.ga9P())
p=s
w=2
return A.b(E.Bj("sumulas",d.gfR(),q),$async$Tr)
case 2:t=p.a=f
w=r&&t.k(0,d.gfR())?3:4
break
case 3:p=s
w=5
return A.b(E.Bj("sumulas",d.gfR(),t),$async$Tr)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.dHe(s,u,d,r))
H.jw("sumulas",d.gfR(),!1,null,!r,null)
return A.k(null,v)}})
return A.l($async$Tr,v)},
bht(){var w,v,u,t,s,r,q,p=this,o=$.cH(),n=o.geZ()
if(n==null||!C.b.R(n.a,"sumula-audio-"))return
w=C.b.az(n.a,13)
v=o.at
u=v==null?null:C.m.ag(v.a,1000)
if(u==null)u=0
if(u<=0)return
t=C.m.K(C.k.a6(C.m.ag(o.as.a,1000)/u*100),0,100)
s=J.t(p.gk8(),w)
v=s==null
r=v?null:s.b
q=r===!0||t>=95
if(v||Math.abs(t-s.a)>=5||s.b!==q)if(p.c!=null)p.l(new B.dHl(p,w,t,q,s))
p.bRY()},
aMf(d){var w,v,u,t,s=this,r=$.cH(),q=r.geZ()
if(q==null||!C.b.R(q.a,"sumula-audio-"))return
w=C.b.az(q.a,13)
v=J.t(s.gk8(),w)
if(v==null)return
u=s.at
t=!1
if(!d)if(s.as===w)if(u!=null)if(r.r)if(Math.abs(v.a-u)<5)t=!(v.b&&u<95)
if(t)return
s.as=w
t=v.a
s.at=t
H.jw("sumulas",w,!1,v.b,null,t)},
bRY(){return this.aMf(!1)},
m(){var w,v=this
v.aMf(!0)
w=v.ax
if(w===!0)$.cH().U(0,v.gayx())
w=v.w
if(w!=null)w.V(0)
w=v.d
w.a4$=$.az()
w.X$=0
v.e.m()
v.f.m()
v.a_()},
amR(d){var w,v=this
v.l(new B.dHh(v,d))
w=v.w
if(w!=null)w.V(0)
if(C.b.p(d).length<2){v.l(new B.dHi(v))
return}v.l(new B.dHj(v))
v.w=A.cx(C.dK,new B.dHk(v,d))},
Tz(d,e){return this.bWP(d,!0)},
bWO(d){return this.Tz(d,!0)},
bWP(d,e){var w=0,v=A.m(x.H),u,t=this,s
var $async$Tz=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!d.gat8()){w=1
break}H.jw("sumulas",d.gfR(),!0,null,null,null)
$.cH().kH(A.a([B.ecI(d,C.o,"Audioaula \xb7 S\xfamulas")],x.I))
B.evM(d,C.o,"Audioaula \xb7 S\xfamulas")
s=t.c
w=s!=null?3:4
break
case 3:w=5
return A.b(A.xK(s,null,null,null),$async$Tz)
case 5:case 4:case 1:return A.k(u,v)}})
return A.l($async$Tz,v)},
A(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="sumulas-audio",a0="Buscar n\xfamero, tema ou tribunal",a1=C.b.p(f.r).toLowerCase(),a2=f.ay,a3=A.a5(a2).i("X<1>"),a4=A.I(new A.X(a2,new B.dHq(a1),a3),a3.i("N.E"))
a2=f.f
a3=A7.JW(A6.a5c(new B.dHr(f),new B.dHs(f),new B.dHt(f),new B.dHu(f)),f.d,f.e,a0,"Busca s\xf3 das S\xfamulas, resultado toca play direto",d,C.o,C.xV,"Ou\xe7a cada s\xfamula explicada, da mais importante para a menos cobrada.","assets/images/sumulas-painel.webp",f.gamQ(),e,!1,"S\xfamulas","em \xe1udio")
w=x.p
v=A.a([],w)
if(a1.length!==0){u=A.a([],w)
t=f.y
if(t===!0)C.c.v(u,A.a([D.ba7,C.Z],w))
if(f.gamS().length!==0){t=A.a([D.eAa,C.z],w)
for(s=f.gamS(),r=s.length,q=x.O,p=x.s,o=x.N,n=x.T,m=0;m<s.length;s.length===r||(0,A.L)(s),++m){l=s[m]
k=A.a([],p)
j=l.d
if(j.length!==0)k.push(j)
k.push(E.b7O(l.ax).a)
j=f.z
if(j==null)j=f.z=A.J(o,n)
j=J.t(j,l.gfR())
j=j==null?e:j.a
if((j==null?0:j)>0){j=f.z
if(j==null)j=f.z=A.J(o,n)
if(J.t(j,l.gfR()).b)j="Conclu\xedda"
else{j=f.z
if(j==null)j=f.z=A.J(o,n)
j=""+J.t(j,l.gfR()).a+"% ouvido"}k.push(j)}k.push(l.b)
k=C.c.a5(k," \xb7 ")
j=B.auz(l.gfR())
j=j==null?e:j.x
if(j==null)j=C.o
if(l.x.length===0)i=l.e==="vinculante"&&l.f===14
else i=!0
h=f.z
if(h==null)h=f.z=A.J(o,n)
h=J.t(h,l.gfR())
h=h==null?e:h.b
g=f.z
if(g==null)g=f.z=A.J(o,n)
g=J.t(g,l.gfR())
g=g==null?e:g.a
if((g==null?0:g)>0){g=f.z
if(g==null)g=f.z=A.J(o,n)
g=J.t(g,l.gfR()).a/100}else g=e
C.c.v(t,A.a([new M.nH(l.a,k,j,i,h===!0,g,new B.dHv(f,l),f.aDp(l),new B.dHw(f,l),e,e,e,new A.z("sumulas-busca-"+l.e+"-"+A.n(l.f),q),new A.z("sumulas-busca-favorito-"+l.gfR(),q),56,e),C.M],w))}t.push(C.a8)
C.c.v(u,t)}t=f.y
if(t!==!0&&f.gamS().length===0&&a4.length===0)u.push(D.dmo)
C.c.v(v,u)}if(a4.length!==0)C.c.v(v,A.a([D.eA8,C.z,A.db(new B.dHx(f,a4))],w))
return A.bB(e,C.L,new A.aL(C.Q,e,C.X,C.u,A.a([A.by(!0,e,A.a([a3,new A.B(F.Nq,A.x(v,C.as,e,C.d,C.e,0,C.j),e)],w),a2,e,F.N1,e,e,C.C,!1),W.I_(d,C.o,320,new B.dHy(f),e,a0,a2)],w),e),e,e,e)},
aBU(d){var w=J.dr(this.gk8())
w=w.ep(w,new B.dHo(d))
return w.gD(w)},
NP(d){return this.bdP(d)},
bdP(d){var w=0,v=A.m(x.H),u=this,t
var $async$NP=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.ag(t,!1).al(A.bo(new B.dHd(d),new A.fC("sumulas-audio-"+d.a,null),x.H)),$async$NP)
case 2:u.JT()
return A.k(null,v)}})
return A.l($async$NP,v)},
DJ(d){var w=!0
return this.bWN(d)},
bWN(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$DJ=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=!0
f=A.a(d.split("-"),x.s)
if(f.length<3){w=1
break}q=f[0]
p=f[1]
o=A.be(C.c.a5(C.c.ft(f,2),"-"),null)
t=4
k=$.b3().b
k===$&&A.e()
n=k.a1("sumulas").ar(0,y.a).a8("tribunal",q).a8("tipo",p)
if(J.E(p,"proposta_vinculante")){k=n
j=o
i=k.a8("numero_proposta",j==null?-1:j)}else{k=n
j=o
i=k.a8("numero",j==null?-1:j)}n=i
w=7
return A.b(n.c0(1).aw(0,C.bc),$async$DJ)
case 7:m=a1
if(r.c==null){w=1
break}if(J.bA(m)){r.c.a0(x.q).f.aQ(D.dYu)
w=1
break}l=B.cSf(A.bP(J.eE(m),x.N,x.z))
if(!l.gat8()){r.c.a0(x.q).f.aQ(D.dYx)
w=1
break}w=8
return A.b(r.Tz(l,g),$async$DJ)
case 8:t=2
w=6
break
case 4:t=3
e=s.pop()
k=r.c
if(k!=null)k.a0(x.q).f.aQ(D.dYV)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$DJ,v)},
oi(d){return this.bdy(d)},
bdy(a4){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$oi=A.i(function(a5,a6){if(a5===1)return A.j(a6,v)
for(;;)switch(w){case 0:case 3:switch(a4){case"desempenho":w=5
break
case"favoritos":w=6
break
case"recentes":w=7
break
case"alta":w=8
break
default:w=4
break}break
case 5:w=9
return A.b(B.b5N(),$async$oi)
case 9:s=a6
if(t.c==null){w=1
break}r=J.c_(J.i5(t.gk8()),new B.dH1())
q=r.gD(r)
r=J.c_(J.i5(t.gk8()),new B.dH2())
p=r.gD(r)
o=J.jN(J.i5(t.gk8()),0,new B.dH3())
n=C.c.c4(t.ay,0,new B.dH5())
r=t.c
r.toString
m=s==null?"\xc1udios prontos: contagem indispon\xedvel agora":A.n(s)+" de "+n+" s\xfamulas com audioaula pronta"
l=q===0?"Ou\xe7a uma audioaula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 audioaula ouvida at\xe9 95% ou mais."
l=A.a([new K.eJ(m,"O restante entra conforme o \xe1udio for produzido, sem n\xfamero inventado.",C.d3,null,null),new K.eJ(""+q+" s\xfamulas conclu\xeddas",l,Aq.hz,null,null),new K.eJ(""+p+" em andamento","Continue pelos Recentes.",A_.eL,null,new B.dH6(t)),new K.eJ(A.n(o)+" aberturas registradas","Plays das audioaulas salvos na sua conta.",C.dv,null,null)],x.Y)
for(m=t.ay,k=m.length,j=0;j<m.length;m.length===k||(0,A.L)(m),++j){i=m[j]
h=t.aBU(i)
g=i.r
g=g!=null&&g>0?g:i.f
l.push(new K.eJ(i.b+" \xb7 "+h+" de "+g+" conclu\xeddas",i.c,i.y,i.x,new B.dH7(t,i)))}w=10
return A.b(B.dPl(r,"sumulas-desempenho",C.o,"Seu avan\xe7o nas S\xfamulas, salvo na sua conta.",C.f3,l,"","Desempenho"),$async$oi)
case 10:w=4
break
case 6:r=J.dr(t.gk8())
f=r.ep(r,new B.dH8()).by(0)
r=t.c
r.toString
m=A.a([],x.Y)
for(l=f.length,j=0;j<f.length;f.length===l||(0,A.L)(f),++j){e=f[j]
k=e.a
h=B.edz(k)
g=e.b
if(g.b)g="Conclu\xedda"
else{g=g.a
g=g>0?""+g+"% ouvido":"Guardada para ouvir"}k=B.auz(k)
k=k==null?null:k.x
m.push(new K.eJ(h,g,C.dt,k,new B.dH9(t,e)))}w=11
return A.b(B.dPl(r,"sumulas-favoritos",C.o,"S\xfamulas que voc\xea guardou, toque para ouvir.",C.ck,m,"Nenhum favorito ainda. Favorite uma s\xfamula e ela aparece aqui.","Favoritos"),$async$oi)
case 11:w=4
break
case 7:r=J.dr(t.gk8())
d=r.ep(r,new B.dHa()).by(0)
C.c.bi(d,new B.dHb())
r=t.c
r.toString
m=A.a([],x.Y)
for(l=A.bQ(d,0,A.cu(25,"count",x.S),A.a5(d).c),k=l.$ti,l=new A.b8(l,l.gD(0),k.i("b8<at.E>")),k=k.i("at.E");l.t();){h=l.d
if(h==null)h=k.a(h)
g=h.a
a0=B.edz(g)
a1=h.b
if(a1.b)a2=" \xb7 conclu\xedda"
else{a2=a1.a
a2=a2>0?" \xb7 "+a2+"% ouvido":""}g=B.auz(g)
g=g==null?null:g.x
m.push(new K.eJ(a0,""+a1.d+" aberturas suas"+a2,A_.eL,g,new B.dHc(t,h)))}w=12
return A.b(B.dPl(r,"sumulas-recentes",C.o,"S\xfamulas que voc\xea j\xe1 abriu, toque para continuar.",C.e7,m,"Nada ouvido ainda. Comece por uma categoria.","Recentes"),$async$oi)
case 12:w=4
break
case 8:w=13
return A.b(A8.Rx("sumulas"),$async$oi)
case 13:a3=a6
r=t.c
if(r==null){w=1
break}m=A.a([],x.Y)
for(l=J.af(a3);l.t();){k=l.gC(l)
h=J.Q(k)
g=B.edz(A.n(h.h(k,"chave")))
a0=A.n(h.h(k,"aberturas"))
a1=A.n(h.h(k,"pessoas"))
h=B.auz(A.n(h.h(k,"chave")))
h=h==null?null:h.x
m.push(new K.eJ(g,a0+" aberturas \xb7 "+a1+" alunos",C.dW,h,new B.dH4(t,k)))}w=14
return A.b(B.dPl(r,"sumulas-em-alta",C.o,"As s\xfamulas mais ouvidas por todos os alunos.",C.dW,m,"Ainda sem s\xfamulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$oi)
case 14:w=4
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$oi,v)}}
B.aTX.prototype={
A(d){var w,v,u=this,t=null,s=u.c,r=s.gwA()===0?0:C.k.K(u.d/s.gwA(),0,1),q=C.k.a6(r*100),p=A.r(18),o=s.a,n=x.O,m=A.r(18),l=s.x,k=A.a([l.j(0.34),C.x],x.W),j=A.an(s.y,l,t,t,t,30),i=r===0?0.001:r,h=x.p
i=A.G(A.a([j,C.bJ,new A.aa(52,52,new A.aL(C.v,t,C.X,C.u,A.a([A.a7T(C.f.j(0.14),t,new A.z("sumulas-audio-progresso-"+o,n),t,t,t,t,5,i,new A.fl(l,x.c)),A.d(""+q+"%",t,t,t,t,t,C.ok,t,t,t)],h),t),t)],h),C.n,t,C.d,C.e,0,t)
j=A.d(s.b,t,1,C.y,t,t,T.awD,t,t,t)
w=s.r
v=""+s.f
w=w==null?v+" s\xfamulas":v+" s\xfamulas \xb7 "+A.n(w)+" com \xe1udio"
return A.b4(!1,C.H,!0,p,A.aG(!1,m,!0,A.w(t,A.x(A.a([i,C.bJ,j,C.cu,A.d(w,t,t,t,t,t,A.ae(t,t,l,t,t,t,t,t,t,t,t,12.5,t,t,C.q,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),C.aP,A.d(""+u.d+" de "+s.gwA()+" conclu\xeddas",t,t,t,t,t,Ak.mZ,t,t,t)],h),C.n,t,C.d,C.e,0,C.j),C.h,t,t,new A.u(t,t,t,t,t,new A.b1(C.aN,C.b5,C.P,k,t,t),C.l),t,t,t,t,C.b9,t,t,t),t,!0,t,t,t,t,new A.z("sumulas-audio-categoria-"+o,n),t,t,t,t,t,t,u.e,t,t,t,t,t,t,t),C.a1,C.x,0,t,t,t,t,t,C.T)}}
B.Nf.prototype={
J(){var w=null,v=A.iD(0,!0,w,w)
return new B.aqd(v,new A.cq(C.aZ,$.az()),A.jF(!0,w,!0,!0,w,w,!1),A.a([],x.A),I.Sj,A.ar(x.N),D.FB)}}
B.aqd.prototype={
gk8(){var w=this.ay
return w==null?this.ay=A.J(x.N,x.T):w},
ahr(d){var w=!0
if(!this.at.k(0,d.gfR()))if(!this.at.k(0,d.ga9P())){w=J.t(this.gk8(),d.gfR())
w=w==null?null:w.c
w=w===!0}return w},
ga0F(){var w=J.dr(this.gk8())
w=w.ep(w,new B.dmC(this))
return w.gD(w)},
a2(){var w=this
w.a7()
w.d.ai(0,w.gbVd())
$.cH().ai(0,w.gays())
w.ch=!0
w.P3()
w.a0g()
w.zt(!0)},
a0g(){var w=0,v=A.m(x.H),u,t=this,s
var $async$a0g=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(Q.dZ4(),$async$a0g)
case 3:s=e
if(t.c==null||J.bA(s)){w=1
break}t.l(new B.dmx(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a0g,v)},
P3(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$P3=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(E.IW("sumulas"),$async$P3)
case 3:s=e
w=4
return A.b(H.rD("sumulas"),$async$P3)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.dmw(t,r,s))
case 1:return A.k(u,v)}})
return A.l($async$P3,v)},
bhq(){var w,v,u,t,s,r=this,q=$.cH(),p=q.geZ()
if(p==null||!C.b.R(p.a,"sumula-audio-"))return
w=C.b.az(p.a,13)
v=q.at
u=v==null?null:C.m.ag(v.a,1000)
if(u==null)u=0
if(u<=0||r.c==null)return
t=C.m.K(C.k.a6(C.m.ag(q.as.a,1000)/u*100),0,100)
s=J.t(r.gk8(),w)
if(s!=null&&Math.abs(t-s.a)<5&&t<95)return
r.l(new B.dmv(r,w,t,s))},
m(){var w=this,v=w.ch
if(v===!0)$.cH().U(0,w.gays())
v=w.ax
if(v!=null)v.V(0)
v=w.e
v.a4$=$.az()
v.X$=0
w.f.m()
w.d.m()
w.a_()},
bVe(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=C.c.gd1(u).at
w.toString
u=C.c.gd1(u).Q
u.toString
if(w>u-600)v.bVf()},
Tq(d){return this.bgK(d)},
bgK(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$Tq=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s={}
r=u.ahr(d)
q=A.cs(u.at,x.N)
q.H(0,d.ga9P())
p=s
w=2
return A.b(E.Bj("sumulas",d.gfR(),q),$async$Tq)
case 2:t=p.a=f
w=r&&t.k(0,d.gfR())?3:4
break
case 3:p=s
w=5
return A.b(E.Bj("sumulas",d.gfR(),t),$async$Tq)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.dmt(s,u,d,r))
H.jw("sumulas",d.gfR(),!1,null,!r,null)
return A.k(null,v)}})
return A.l($async$Tq,v)},
bIb(d){var w=this
if(d===w.as)return
w.l(new B.dmI(w,d))
if(d!==I.zS)w.zt(!0)},
zt(d){return this.bmF(d)},
bVf(){return this.zt(!1)},
bmF(a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$zt=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if(a0)r.l(new B.dmy(r))
else r.l(new B.dmz(r))
t=4
q=r.a.c
h=$.b3().b
h===$&&A.e()
p=h.a1("sumulas").ar(0,y.j).a8("tribunal",q.d)
p=q.e.length===1?p.a8("tipo",C.c.gM(q.e)):p.h9("tipo",q.e)
o=C.b.p(r.w)
if(J.al(o)!==0){n=A.be(o,null)
if(n!=null)p=p.iY("numero.eq."+A.n(n)+",numero_proposta.eq."+A.n(n))
else{h=A.V("[%(),*]",!0,!1,!1,!1)
m=C.b.p(A.a4(o,h," "))
if(J.al(m)!==0)p=p.iY("enunciado.ilike.%"+A.n(m)+"%,ramo.ilike.%"+A.n(m)+"%")}}l=r.r.length
k=r.as===I.aob?J.VQ(p,"peso_cobranca",!1):p
w=7
return A.b(J.eFV(k,"numero",!0,!1).uG(0,"numero_proposta",!0,!1).cP(l,l+50-1).aw(0,C.dh),$async$zt)
case 7:j=a2
h=J.du(j,x.P)
g=A.M(h).i("ab<b6.E,qP>")
f=A.I(new A.ab(h,B.feb(),g),g.i("at.E"))
i=f
if(r.c==null){w=1
break}r.l(new B.dmA(r,i))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new B.dmB(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$zt,v)},
amR(d){var w=this.ax
if(w!=null)w.V(0)
this.ax=A.cx(C.dK,new B.dmu(this,d))},
a6_(d){return this.bWD(d)},
bWD(d){var w=0,v=A.m(x.H),u=this,t,s
var $async$a6_=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:H.jw("sumulas",d.gfR(),!0,null,null,null)
t=$.cH()
s=u.a.c
t.kH(A.a([B.ecI(d,s.x,"Audioaula \xb7 "+s.b)],x.I))
s=u.a.c
B.evM(d,s.x,"Audioaula \xb7 "+s.b)
t=u.c
w=t!=null?2:3
break
case 2:w=4
return A.b(A.xK(t,null,null,null),$async$a6_)
case 4:case 3:return A.k(null,v)}})
return A.l($async$a6_,v)},
bVc(d){var w=null,v=this.c
v.toString
A.dL(Ar.nu,w,new B.dms(this,d),w,v,!0,!0,!1,Aa.dO,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u="Buscar n\xfamero ou tema",t=w.a.c,s=A.ad(d,C.bz,x.w).w,r=w.d,q=t.x,p=x.p,o=A.G(A.a([new A.dN(new B.dmL(d),"Voltar",v),A.a1(new S.oF(t.b+" em \xe1udio",t.c,t.y,q,v),1),A.bd(v,C.l9,v,v,Ai.ev,v,D.fkn,new B.dmM(d),v,v,v,"Fechar",v)],p),C.i,v,C.d,C.e,0,v),n=w.ga0F(),m=t.gwA(),l=t.gwA()===0?0:w.ga0F()/t.gwA(),k=t.gwA()===0?0:C.k.a6(w.ga0F()*100/t.gwA())
return A.bB(v,C.L,new A.aL(C.Q,v,C.X,C.u,A.a([L.n0(v,r,v,v,v,A.a([new L.dd(new A.B(new A.P(8,s.r.b+8,16,0),o,v),v),new L.dd(new A.B(Ap.ef,A9.a_7(new A.z("sumulas-audio-lista-progresso-"+t.a,x.O),q,l,v,k,""+n+" de "+m+" conclu\xeddas nesta categoria"),v),v),new L.dd(new A.B(R.yl,new B.aNX(t,w.ga0F(),v),v),v),new L.dd(new A.B(D.b6T,A.x(A.a([D.elj,C.M,new A.aa(v,76,Af.h_(!0,v,v,new B.dmN(w,t),w.CW.length,v,v,v,v,C.a9,new B.dmO(),!1),v)],p),C.n,v,C.d,C.e,0,C.j),v),v),new L.dd(new A.B(R.yl,M.uy(D.fnL,v,w.e,q,u,w.f,w.gamQ(),v),v),v),new L.dd(new A.B(R.yl,new A3.Eq(w.as.b,q,new B.dmP(w),I.aan,"sumulas-audio-ordenar",v),v),v),w.bVg()],p)),W.I_("sumulas-audio-lista",q,180,new B.dmQ(w),v,u,r),Ao.a7o(D.ffW,q,24,r)],p),v),v,v,v)},
bVg(){var w,v,u,t=this,s=null
if(t.x)return D.dXR
if(t.z)return X.a00(A.aO(A.x(A.a([C.EU,C.z,D.eum,C.a8,A.cF(C.cL,s,new B.dmF(t),s)],x.p),C.i,s,C.d,C.F,0,C.j),s,s,s),!1)
w=t.r
if(t.as===I.zS){v=A.a5(w).i("X<1>")
w=A.I(new A.X(w,t.gbt5(),v),v.i("N.E"))}v=w.length
if(v===0)return X.a00(A.aO(A.d(t.as===I.zS?"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma s\xfamula para ela aparecer aqui.":"Nenhuma s\xfamula encontrada.",s,s,s,s,s,C.bQ,C.I,s,s),s,s,s),!1)
u=t.y?1:0
return new A.hF(F.uC,A2.Fw(new B.dmG(t,w),v+u,s,new B.dmH()),s)}}
B.aNX.prototype={
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.c,a1=a0.gwA()
if(a1<=0)w=1
else w=a1<17?a1:17
v=a1/w
u=v<=0?0:C.m.K(C.k.dl(e.d/v),0,w)
t=u>=w?w:u+1
s=a1===0?0:C.k.a6(e.d*100/a1)
r=x.O
q=C.f.j(0.05)
p=A.r(16)
o=x.p
n=A.G(A.a([D.baE,A.d(""+s+"%",d,d,d,d,d,T.awA,d,d,d)],o),C.i,d,C.d,C.e,0,d)
m=A.a([],o)
for(l=a0.x,k=0;k<w;++k){j=k<u
i=j?l:C.f.j(0.08)
h=k===u
g=h?l:C.f.j(0.18)
f=new A.av(g,h?2:1,C.B,-1)
j=j?T.a52:d
m.push(A.w(d,j,C.h,d,d,new A.u(i,d,new A.bs(f,f,f,f),d,d,d,C.ac),d,22,new A.z("sumulas-audio-etapa-meta-"+k,r),d,d,d,d,22))}return A.w(d,A.x(A.a([n,C.z,A.cG(C.aG,m,C.aW,d,6,6),C.z,A.d("Meta "+t+" de "+w+" \xb7 "+e.d+" feitas",d,d,d,d,d,A.ae(d,d,C.f.j(0.75),d,d,d,d,d,d,d,d,13,d,d,d,d,d,!0,d,d,d,d,d,d,d,d),d,d,d)],o),C.n,d,C.d,C.e,0,C.j),C.h,d,d,new A.u(q,d,d,p,d,d,C.l),d,d,new A.z("sumulas-audio-metas-"+a0.a,r),d,C.b9,d,d,d)}}
B.UJ.prototype={
J(){return new B.b0W(new A.cq(C.aZ,$.az()))},
gaq(){return this.d}}
B.b0W.prototype={
m(){var w=this.d
w.a4$=$.az()
w.X$=0
this.a_()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=B.euB(C.b.p(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=A.a5(k).i("X<1>")
w=A.I(new A.X(k,new B.cXy(l),v),v.i("N.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=A.a([new A.dN(new B.cXz(d),"Voltar",new A.z("voltar-tela-atalho-"+v,u)),C.U,A.an(k.f,k.r,m,m,m,28),C.ag,A.a1(A.d(k.d,m,1,C.y,m,m,C.kj,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(A.d(""+w.length+" de "+s,m,m,m,m,m,F.UU,m,m,m))
k=A.G(k,C.i,m,C.d,C.e,0,m)
s=n.a
r=A.d(s.e,m,m,m,m,m,Ab.AT,m,m,m)
q=s.d
p=s.r
p=M.uy(new A.z("busca-tela-atalho-"+s.c,u),m,n.d,p,"Buscar em "+q,m,new B.cXA(n),m)
o=w.length
if(o===0){if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+C.b.p(n.e)+'" em '+q+". Limpe a busca para ver tudo."
s=new A.B(P.yq,A.d(s,m,m,m,m,m,A5.Jm,C.I,m,m),m)}else s=A.iX(!0,m,m,new B.cXB(n,w),o,m,m,m,P.yp,m,m,C.C)
return A.bB(m,C.L,A.ck(!0,A.aO(new A.b7(C.i8,A.x(A.a([new A.B(P.uD,k,m),new A.B(P.uF,r,m),new A.B(P.uE,p,m),A.a1(s,1)],t),C.n,m,C.d,C.e,0,C.j),m),m,m,m),C.W,!0),m,m,new A.z("tela-atalho-aprenda-audio-"+v,u))}}
var z=a.updateTypes(["C(b2<c,fD>)","~()","~(c)","Nf(A)","C(fD)","a3<qP?>()","bv(qP?)","p(p,z9)","C(tc)","p(p,fD)","p(p,tc)","p(b2<c,fD>,b2<c,fD>)","C(qP)","UJ(A)","C(eJ)","qP(S<c,@>)"])
B.dUK.prototype={
$1(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.af(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.p(J.a0(u))
w.push(t==null?"":t)}}else w=C.t
return w},
$S:368}
B.dXE.prototype={
$0(){var w=0,v=A.m(x.h),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
m=$.b3().b
m===$&&A.e()
l=q.a
k=l.e
p=m.a1("sumulas").ar(0,y.a).a8("tribunal",l.r).a8("tipo",k)
if(k==="proposta_vinculante"){m=p
l=l.w
j=m.a8("numero_proposta",l==null?-1:l)}else{m=p
l=l.f
j=m.a8("numero",l==null?-1:l)}p=j
w=7
return A.b(p.c0(1).aw(0,C.bc),$async$$0)
case 7:o=e
if(J.bA(o)){u=null
r=[1]
w=5
break}n=B.cSf(A.bP(J.eE(o),x.N,x.z))
$.a4O.n(0,q.b,n)
for(m=A.M($.a4O).i("bn<1>");$.a4O.a>24;){i=new A.bn($.a4O,m).gT(0)
if(!i.t())A.ay(A.d7())
$.a4O.H(0,i.gC(0))}u=n
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
g=s.pop()
u=null
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.eto.H(0,q.b)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+5}
B.dWs.prototype={
$1(d){if(d==null)return
$.cH().aop(B.ecI(d,this.b,this.a))},
$S:z+6}
B.dQJ.prototype={
$2(d,e){return d+e.d},
$S:z+7}
B.dHn.prototype={
$0(){return this.a.ay=B.ewe(this.b)},
$S:0}
B.dHm.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=this.c},
$S:0}
B.dHe.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.Q=q.a.a
w=q.c
v=J.t(p.gk8(),w.gfR())
u=A.c9(p.gk8(),x.N,x.T)
w=w.gfR()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.n(0,w,new H.fD(s,r===!0,!q.d,t))
p.z=u},
$S:0}
B.dHl.prototype={
$0(){var w=this,v=w.a,u=A.c9(v.gk8(),x.N,x.T),t=w.e,s=t==null,r=s?null:t.c
t=s?null:t.d
if(t==null)t=0
u.n(0,w.b,new H.fD(w.c,w.d,r===!0,t))
return v.z=u},
$S:0}
B.dHh.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dHi.prototype={
$0(){var w=this.a
w.x=D.QF
w.y=!1},
$S:0}
B.dHj.prototype={
$0(){return this.a.y=!0},
$S:0}
B.dHk.prototype={
$0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
m=$.b3().b
m===$&&A.e()
q=m.a1("sumulas").ar(0,y.j).oL("audio_url","is",null).WH("audio_url","")
m=r.b
l=C.b.p(m)
k=A.V("[%(),*]",!0,!1,!1,!1)
p=C.b.p(A.a4(l,k," "))
o=A.be(p,null)
q=o!=null?q.iY("numero.eq."+A.n(o)+",numero_proposta.eq."+A.n(o)):q.iY("enunciado.ilike.%"+A.n(p)+"%,ramo.ilike.%"+A.n(p)+"%,tribunal.ilike.%"+A.n(p)+"%")
w=7
return A.b(J.VQ(q,"peso_cobranca",!1).c0(30).aw(0,C.bc),$async$$0)
case 7:n=e
l=r.a
if(l.c==null||l.r!==m){w=1
break}l.l(new B.dHf(l,n))
t=2
w=6
break
case 4:t=3
i=s.pop()
m=r.a
if(m.c!=null&&m.r===r.b)m.l(new B.dHg(m))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.dHf.prototype={
$0(){var w,v,u,t,s,r=this.a,q=A.a([],x.A)
for(v=J.af(this.b),u=x.f,t=x.N,s=x.z;v.t();){w=v.gC(v)
J.b9(q,B.cSf(A.bP(u.a(w),t,s)))}r.x=q
r.y=!1},
$S:0}
B.dHg.prototype={
$0(){var w=this.a
w.x=D.QF
w.y=!1},
$S:0}
B.dHq.prototype={
$1(d){var w=this.a
return w.length===0||C.b.k(d.b.toLowerCase(),w)||C.b.k(d.c.toLowerCase(),w)},
$S:z+8}
B.dHs.prototype={
$0(){return this.a.oi("alta")},
$S:0}
B.dHt.prototype={
$0(){return this.a.oi("favoritos")},
$S:0}
B.dHu.prototype={
$0(){return this.a.oi("recentes")},
$S:0}
B.dHr.prototype={
$0(){return this.a.oi("desempenho")},
$S:0}
B.dHw.prototype={
$0(){return this.a.Tr(this.b)},
$S:0}
B.dHv.prototype={
$0(){return this.a.bWO(this.b)},
$S:0}
B.dHx.prototype={
$2(d,e){var w,v,u,t,s,r=e.b,q=r>=900?3:2,p=(r-10*(q-1))/q,o=p/(q===2?0.86:1.05)
r=A.a([],x.p)
for(w=this.b,v=w.length,u=this.a,t=0;t<w.length;w.length===v||(0,A.L)(w),++t){s=w[t]
r.push(new A.aa(p,o,new B.aTX(s,u.aBU(s),new B.dHp(u,s),null),null))}return A.cG(C.aG,r,C.aW,null,10,10)},
$S:108}
B.dHp.prototype={
$0(){return this.a.NP(this.b)},
$S:0}
B.dHy.prototype={
$0(){var w=this.a
return V.An(w.f,w.e)},
$S:0}
B.dHo.prototype={
$1(d){var w
if(d.b.b){w=B.auz(d.a)
w=w==null?null:w.a
w=w===this.a.a}else w=!1
return w},
$S:z+0}
B.dHd.prototype={
$1(d){return new B.Nf(this.a,null)},
$S:z+3}
B.dH1.prototype={
$1(d){return d.b},
$S:z+4}
B.dH2.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+4}
B.dH3.prototype={
$2(d,e){return d+e.d},
$S:z+9}
B.dH5.prototype={
$2(d,e){return d+e.f},
$S:z+10}
B.dH6.prototype={
$0(){return this.a.oi("recentes")},
$S:0}
B.dH7.prototype={
$0(){return this.a.NP(this.b)},
$S:0}
B.dH8.prototype={
$1(d){return d.b.c},
$S:z+0}
B.dH9.prototype={
$0(){return this.a.DJ(this.b.a)},
$S:0}
B.dHa.prototype={
$1(d){return d.b.d>0},
$S:z+0}
B.dHb.prototype={
$2(d,e){return C.m.ad(e.b.d,d.b.d)},
$S:z+11}
B.dHc.prototype={
$0(){return this.a.DJ(this.b.a)},
$S:0}
B.dH4.prototype={
$0(){return this.a.DJ(A.n(J.t(this.b,"chave")))},
$S:0}
B.dmC.prototype={
$1(d){var w
if(d.b.b){w=B.auz(d.a)
w=w==null?null:w.a
w=w===this.a.a.c.a}else w=!1
return w},
$S:z+0}
B.dmx.prototype={
$0(){return this.a.CW=B.ewe(this.b)},
$S:0}
B.dmw.prototype={
$0(){var w,v,u=this.a,t=this.b
u.ay=t
w=A.cs(this.c,x.N)
for(t=J.dr(t),t=t.gT(t);t.t();){v=t.gC(t)
if(v.b.c)w.E(0,v.a)}u.at=w},
$S:0}
B.dmv.prototype={
$0(){var w,v=this,u=v.a,t=A.c9(u.gk8(),x.N,x.T),s=v.c,r=v.d,q=r==null,p=q?null:r.b
p=p===!0||s>=95
w=q?null:r.c
r=q?null:r.d
if(r==null)r=0
t.n(0,v.b,new H.fD(s,p,w===!0,r))
return u.ay=t},
$S:0}
B.dmt.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.at=q.a.a
w=q.c
v=J.t(p.gk8(),w.gfR())
u=A.c9(p.gk8(),x.N,x.T)
w=w.gfR()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.n(0,w,new H.fD(s,r===!0,!q.d,t))
p.ay=u},
$S:0}
B.dmI.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.dmy.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
C.c.a9(w.r)},
$S:0}
B.dmz.prototype={
$0(){return this.a.y=!0},
$S:0}
B.dmA.prototype={
$0(){var w=this.a,v=this.b
C.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
B.dmB.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
B.dmu.prototype={
$0(){var w=this.a
w.w=this.b
w.zt(!0)},
$S:0}
B.dms.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=x.p,r=A.a([A.aO(A.w(u,u,C.h,u,u,new A.u(Aj.eG,u,u,A.r(999),u,u,C.l),u,5,u,u,u,u,u,44),u,u,u),C.J,A.d(t.a,u,u,u,u,u,Ah.cK,u,u,u),C.M,new E.a0v(t.ax,u)],s),q=t.d
if(q.length!==0)C.c.v(r,A.a([C.aa,A.d(q,u,u,u,u,u,A.ae(u,u,v.a.a.c.x,u,u,u,u,u,u,u,u,12.5,u,u,C.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],s))
r.push(C.z)
r.push(new A.bU(1,C.ar,A.dp(A.d(t.b,u,u,u,u,u,F.V2,u,u,u),u,C.E,u,u,u,u,!1,C.C),u))
q=t.x.length===0
if(q)w=t.e==="vinculante"&&t.f===14
else w=!0
if(w){w=v.a
C.c.v(r,A.a([C.bx,Ac.di(I.a4O,D.feA,D.evr,new B.dmr(w,t,d),A.c7(w.a.c.x,u,u,u,u,u,u,A4.wh,u,u,new A.bk(A.r(14),C.A),u,u,u))],s))}if(q)t=!(t.e==="vinculante"&&t.f===14)
else t=!1
if(t){t=v.a
q=t.a.c.x.j(0.14)
w=A.r(14)
C.c.v(r,A.a([C.bx,A.w(u,A.G(A.a([A.an(C.d3,t.a.c.x,u,u,u,20),C.ag,D.bbW],s),C.i,u,C.d,C.e,0,u),C.h,u,u,new A.u(q,u,u,w,u,u,C.l),u,u,u,u,C.hw,u,u,u)],s))}return A.ck(!0,new A.B(F.Ny,A.x(r,C.n,u,C.d,C.F,0,C.j),u),C.W,!0)},
$S:59}
B.dmr.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:l=u.b
k=l.e==="vinculante"&&l.f===14
j=u.c
i=A.ag(j,!0).c
i.toString
A.ag(j,!1).cj()
H.jw("sumulas",l.gfR(),!0,null,null,null)
j=$.cH()
t=l.gfR()
s=u.a.a.c
r=l.x
r=r.length!==0?r:y.e
q=l.z
if(!(q.length!==0))q=k?D.ceJ:C.el
p=l.Q
if(!p.gbA(p))p=k?D.d1_:C.em
o=l.as
o=o.length!==0?o:l.b
n=A.a([],x.s)
m=C.b.p(l.d)
if(m.length!==0)n.push(m)
m=C.b.p(l.c)
if(m.length!==0)n.push(m)
j.kH(A.a([A0.p4(null,null,null,s.x,A1.fg,l.at,C.c.a5(n," \xb7 "),!1,l.b,"S\xfamula",Y.rk,"sumula-audio-"+t,!1,!0,null,null,null,"Audioaula \xb7 "+s.b,p,l.a,q,o,r)],x.I))
w=i.e!=null?2:3
break
case 2:w=4
return A.b(A.xK(i,null,null,null),$async$$0)
case 4:case 3:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
B.dmL.prototype={
$0(){return A.ag(this.a,!1).dd()},
$S:0}
B.dmM.prototype={
$0(){return A.ag(this.a,!1).dd()},
$S:0}
B.dmO.prototype={
$2(d,e){return C.ag},
$S:11}
B.dmN.prototype={
$2(d,e){var w=null,v=this.a.CW[e],u=v.a,t=u===this.b.a,s=t?v.x.j(0.85):C.x,r=A.r(14),q=A.r(14),p=t?w:new B.dmK(d,v)
return A.b4(!1,C.H,!0,r,A.aG(!1,q,!0,A.w(w,A.x(A.a([A.d(v.b,w,1,C.y,w,w,Al.wt,w,w,w),C.aP,A.d(""+v.f+" s\xfamulas",w,w,w,w,w,A.ae(w,w,C.f.j(0.75),w,w,w,w,w,w,w,w,11.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),C.n,w,C.ap,C.e,0,C.j),C.h,w,w,w,w,w,w,w,C.bf,w,w,132),w,!0,w,w,w,w,new A.z("sumulas-audio-colecao-"+u,x.O),w,w,w,w,w,w,p,w,w,w,w,w,w,w),C.h,s,0,w,w,w,w,w,C.T)},
$S:74}
B.dmK.prototype={
$0(){return A.ag(this.a,!1).aYF(A.bo(new B.dmJ(this.b),null,x.H))},
$S:0}
B.dmJ.prototype={
$1(d){return new B.Nf(this.a,null)},
$S:z+3}
B.dmP.prototype={
$1(d){return this.a.bIb(A.aAu(I.a9S,d))},
$S:2}
B.dmQ.prototype={
$0(){var w=this.a
return V.An(w.d,w.f)},
$S:0}
B.dmF.prototype={
$0(){return this.a.zt(!0)},
$S:0}
B.dmH.prototype={
$2(d,e){return C.Z},
$S:11}
B.dmG.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.b
if(e>=i.length)return I.a2e
w=i[e]
i=this.a
v=J.t(i.gk8(),w.gfR())
u=A.a([],x.s)
t=w.y
if((t==null?0:t)>0){t.toString
s=C.k.a6(t)
r=C.m.ag(s,60)
q=C.m.a3(s,60)
u.push(r===0?""+q+" s \xb7 S\xf3 escutar":""+r+" min "+C.b.aV(C.m.q(q),2,"0")+" s \xb7 S\xf3 escutar")}t=w.d
if(t.length!==0)u.push(t)
u.push(E.b7O(w.ax).a)
t=v==null
p=t?j:v.a
if((p==null?0:p)>0)u.push(v.b?"Conclu\xedda":""+v.a+"% ouvido")
u.push(w.b)
u=C.c.a5(u," \xb7 ")
p=i.a.c
o=w.gat8()
n=t?j:v.b
t=t?j:v.a
t=(t==null?0:t)>0?v.a/100:j
m=i.ahr(w)
l=w.gfR()
k=x.O
return M.pc(64,new A.z("sumulas-audio-favorito-"+w.gfR(),k),new A.z("sumulas-audio-item-"+l,k),n===!0,p.x,o,m,j,new B.dmD(i,w),new B.dmE(i,w),t,j,u,w.a,j)},
$S:330}
B.dmD.prototype={
$0(){return this.a.Tq(this.b)},
$S:0}
B.dmE.prototype={
$0(){var w=this.b,v=this.a
return w.x.length===0?v.bVc(w):v.a6_(w)},
$S:0}
B.dPq.prototype={
$1(d){var w=this
return new B.UJ(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+13}
B.cXy.prototype={
$1(d){return C.b.k(B.euB(d.a+" "+d.b),this.a)},
$S:z+14}
B.cXz.prototype={
$0(){return A.ag(this.a,!1).dd()},
$S:0}
B.cXA.prototype={
$1(d){var w=this.a
return w.l(new B.cXq(w,d))},
$S:2}
B.cXq.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cXB.prototype={
$2(d,e){var w,v,u,t=null,s=this.b[e],r=s.d
if(r==null)r=this.a.a.r
w=s.e==null
v=w?C.ba:An.jD
u=w?t:new B.cXp(d,s)
return new A.B(C.bN,M.pc(56,t,t,!1,r,!w,t,s.c,t,u,t,t,s.b,s.a,v),t)},
$S:72}
B.cXp.prototype={
$0(){A.ag(this.a,!1).cj()
this.b.e.$0()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(B,"feb","eWB",15)
var t
v(t=B.aqL.prototype,"gayx","bht",1)
u(t,"gamQ","amR",2)
u(t=B.aqd.prototype,"gbt5","ahr",12)
v(t,"gays","bhq",1)
v(t,"gbVd","bVe",1)
u(t,"gamQ","amR",2)})();(function inheritance(){var w=a.inheritMany
w(A.T,[B.tc,B.qP])
w(A.bD,[B.dUK,B.dWs,B.dHq,B.dHo,B.dHd,B.dH1,B.dH2,B.dH8,B.dHa,B.dmC,B.dms,B.dmJ,B.dmP,B.dPq,B.cXy,B.cXA])
w(A.c3,[B.dXE,B.dHn,B.dHm,B.dHe,B.dHl,B.dHh,B.dHi,B.dHj,B.dHk,B.dHf,B.dHg,B.dHs,B.dHt,B.dHu,B.dHr,B.dHw,B.dHv,B.dHp,B.dHy,B.dH6,B.dH7,B.dH9,B.dHc,B.dH4,B.dmx,B.dmw,B.dmv,B.dmt,B.dmI,B.dmy,B.dmz,B.dmA,B.dmB,B.dmu,B.dmr,B.dmL,B.dmM,B.dmK,B.dmQ,B.dmF,B.dmD,B.dmE,B.cXz,B.cXq,B.cXp])
w(A.cn,[B.dQJ,B.dHx,B.dH3,B.dH5,B.dHb,B.dmO,B.dmN,B.dmH,B.dmG,B.cXB])
w(A.R,[B.M7,B.Nf,B.UJ])
w(A.Z,[B.aqL,B.aqd,B.b0W])
w(A.U,[B.aTX,B.aNX])})()
A.bm(b.typeUniverse,JSON.parse('{"Nf":{"R":[],"h":[]},"UJ":{"R":[],"h":[]},"M7":{"R":[],"h":[]},"aqL":{"Z":["M7"]},"aTX":{"U":[],"h":[]},"aqd":{"Z":["Nf"]},"aNX":{"U":[],"h":[]},"b0W":{"Z":["UJ"]}}'))
var y={e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/sumulas/sv-14-droll-barge.mp3",j:"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca",a:"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca,audio_transcricao,audio_roteiro,audio_ideia_central,audio_resumo_cornell,audio_formula,audio_termos"}
var x=(function rtii(){var w=A.D
return{c:w("fl<F?>"),D:w("o<tc>"),W:w("o<F>"),I:w("o<j6>"),t:w("o<Y>"),Y:w("o<eJ>"),E:w("o<K<c>>"),s:w("o<c>"),R:w("o<ip>"),p:w("o<h>"),A:w("o<qP>"),j:w("K<@>"),P:w("S<c,@>"),f:w("S<@,@>"),w:w("de"),T:w("fD"),N:w("c"),U:w("pz"),O:w("z<c>"),q:w("fE"),z:w("@"),S:w("p"),h:w("qP?"),u:w("p?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b6T=new A.P(16,0,0,12)
D.fiB=new A.z("sumulas-busca-esqueleto",x.O)
D.ba7=new M.r7(8,D.fiB)
D.ej9=new A.H("Suas metas",null,U.ea,null,null,null,null,null,null,null,null)
D.baE=new A.aR(1,C.O,D.ej9,null)
D.eiZ=new A.H("Audioaula desta s\xfamula em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,Ad.ayB,null,null,null,null,null,null,null,null)
D.bbW=new A.aR(1,C.O,D.eiZ,null)
D.bgT=new E.Y(0,0,1.08,"A \xc1gora apresenta.",G.c2,null)
D.beS=new E.Y(0,1.08,5.8,"O inqu\xe9rito sigiloso que n\xe3o pode esconder a prova da defesa.",G.b6,null)
D.bhx=new E.Y(0,6.1,9.1,"S\xfamula Vinculante quatorze do Supremo Tribunal Federal.",G.c2,null)
D.bfQ=new E.Y(1,9.88,10.66,"Imagine a cena.",G.b6,null)
D.blT=new E.Y(1,11.06,14.7,"O advogado chega \xe0 delegacia para defender o cliente investigado.",F.w,null)
D.bnv=new E.Y(1,15.14,16.5,"Ele pede para ver o inqu\xe9rito.",F.w,null)
D.bfM=new E.Y(1,16.96,18.18,"A resposta vem seca.",F.w,null)
D.boU=new E.Y(1,18.66,19.82,"Est\xe1 em sigilo, doutor.",F.w,null)
D.beh=new E.Y(1,20.2,21.16,"N\xe3o pode ver nada.",F.w,null)
D.boh=new E.Y(1,21.9,25.46,"Essa frase, dita assim, de forma gen\xe9rica, est\xe1 errada.",F.w,null)
D.bgU=new E.Y(1,25.72,30.58,"E \xe9 exatamente esse erro que a S\xfamula Vinculante quatorze corrige.",F.w,null)
D.bl1=new E.Y(2,31.22,32.72,"Primeiro, o texto oficial.",G.b6,null)
D.bf8=new E.Y(2,33.54,50.54,"\xc9 direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, j\xe1 documentados em procedimento investigat\xf3rio realizado por \xf3rg\xe3o com compet\xeancia de pol\xedcia judici\xe1ria, digam respeito ao exerc\xedcio do direito de defesa.",Z.jy,null)
D.bn8=new E.Y(2,51.24,54.56,"Guarde tr\xeas palavras, porque a prova mora nelas.",F.w,null)
D.biJ=new E.Y(2,55,55.64,"Defensor.",G.eJ,null)
D.bjO=new E.Y(2,56.2,57.48,"J\xe1 documentados.",G.eJ,null)
D.bf1=new E.Y(2,57.86,58.56,"Defesa.",G.eJ,null)
D.bpH=new E.Y(3,59.22,61.26,"Segundo, o que a s\xfamula protege.",G.b6,null)
D.bjy=new E.Y(3,61.86,65.44,"Ela protege o direito de defesa de verdade, n\xe3o no papel.",F.w,null)
D.bfd=new E.Y(3,66.04,67.84,"Ningu\xe9m se defende no escuro.",F.w,null)
D.biv=new E.Y(3,68.34,83.92,"Se a pol\xedcia j\xe1 ouviu testemunha, j\xe1 juntou laudo, j\xe1 documentou uma prova contra o investigado, o defensor precisa conhecer esse material para orientar o cliente, pedir dilig\xeancia, impugnar ilegalidade e preparar a estrat\xe9gia.",F.w,null)
D.bnu=new E.Y(3,84.38,89.32,"Sem acesso, a ampla defesa vira frase bonita na Constitui\xe7\xe3o.",F.w,null)
D.bja=new E.Y(4,90,92.46,"Terceiro, o ponto que mais cai em prova.",G.b6,null)
D.bfE=new E.Y(4,93.16,94.28,"J\xe1 documentados.",F.w,null)
D.bk0=new E.Y(4,94.78,97.82,"A s\xfamula n\xe3o entrega o futuro da investiga\xe7\xe3o.",F.w,null)
D.bil=new E.Y(4,98.38,107.22,"Dilig\xeancia em andamento, ainda n\xe3o documentada, pode continuar sigilosa quando revelar comprometeria a efici\xeancia da apura\xe7\xe3o.",F.w,null)
D.blF=new E.Y(4,107.72,107.98,"Exemplo simples.",F.w,null)
D.bk7=new E.Y(4,108.28,111,"A intercepta\xe7\xe3o autorizada ainda est\xe1 acontecendo.",F.w,null)
D.bly=new E.Y(4,111.48,114.1,"A defesa n\xe3o tem direito de acompanhar ao vivo.",F.w,null)
D.bgf=new E.Y(4,114.62,120.82,"Mas, depois que o resultado entra nos autos e vira elemento documentado, o acesso passa a ser a regra.",F.w,null)
D.beu=new E.Y(5,121.54,124.7,"Quarto, sigilo n\xe3o \xe9 senha para negar tudo.",G.b6,null)
D.blQ=new E.Y(5,125.28,132.16,"O inqu\xe9rito pode ser sigiloso para o p\xfablico e, mesmo assim, aberto ao defensor na parte j\xe1 documentada.",F.w,null)
D.bmP=new E.Y(5,132.16,137,"Sigilo protege a investiga\xe7\xe3o de terceiros e das dilig\xeancias futuras.",F.w,null)
D.blE=new E.Y(5,137.38,142.18,"N\xe3o transforma prova j\xe1 juntada em segredo contra o pr\xf3prio investigado.",F.w,null)
D.bo8=new E.Y(5,142.68,148.42,"Na quest\xe3o de prova, desconfie de alternativa que diz sigilo, logo acesso negado.",F.w,null)
D.bgF=new E.Y(5,148.9,150.4,"Quase sempre \xe9 pegadinha.",F.w,null)
D.bif=new E.Y(6,151.1,153.76,"Quinto, o Estatuto da OAB anda junto.",G.b6,null)
D.bjS=new E.Y(6,154.36,167.5,"O artigo s\xe9timo, inciso quatorze, garante ao advogado examinar autos de flagrante e de investiga\xe7\xf5es de qualquer natureza, findos ou em andamento, podendo copiar pe\xe7as e tomar apontamentos.",F.w,null)
D.bjQ=new E.Y(6,168.1,172.96,"Se os autos est\xe3o sujeitos a sigilo, o par\xe1grafo dez exige procura\xe7\xe3o.",F.w,null)
D.boc=new E.Y(6,173.36,183.64,"E o par\xe1grafo onze permite delimitar s\xf3 os elementos ligados a dilig\xeancias em andamento e ainda n\xe3o documentados, quando houver risco para a apura\xe7\xe3o.",F.w,null)
D.bfD=new E.Y(6,184.14,185.22,"Perceba a harmonia.",F.w,null)
D.bmF=new E.Y(6,185.22,190.12,"A lei e a s\xfamula dizem a mesma coisa, com a mesma fronteira.",F.w,null)
D.bln=new E.Y(7,191.4,192.22,"Sexto, exemplo de prova.",G.b6,null)
D.bg4=new E.Y(7,192.9,202.18,"Delegado nega ao advogado, com procura\xe7\xe3o, c\xf3pia de depoimentos e laudos j\xe1 juntados ao inqu\xe9rito sigiloso, alegando apenas o sigilo.",F.w,null)
D.bol=new E.Y(7,202.8,205.14,"Isso viola a S\xfamula Vinculante quatorze.",F.w,null)
D.bp6=new E.Y(7,205.9,206.96,"Agora troque o fato.",F.w,null)
D.bls=new E.Y(7,207.54,213.26,"O advogado quer saber qual ser\xe1 a pr\xf3xima busca e apreens\xe3o, ainda n\xe3o realizada.",F.w,null)
D.bfV=new E.Y(7,213.26,220,"A\xed a negativa \xe9 leg\xedtima, porque n\xe3o existe elemento j\xe1 documentado, existe dilig\xeancia futura.",F.w,null)
D.bne=new E.Y(8,220.72,223.06,"S\xe9timo, e se negarem mesmo assim.",G.b6,null)
D.bkd=new E.Y(8,223.64,232.02,"A defesa pode buscar o juiz competente e, contra ato que contrarie s\xfamula vinculante, cabe reclama\xe7\xe3o ao Supremo Tribunal Federal.",F.w,null)
D.bht=new E.Y(8,232.52,244.4,"Negar acesso com inten\xe7\xe3o de prejudicar a defesa ainda pode gerar responsabiliza\xe7\xe3o por abuso de autoridade, nos termos do Estatuto da OAB e da Lei de Abuso de Autoridade.",F.w,null)
D.bkG=new E.Y(8,245.08,249.78,"Em prova, a via cl\xe1ssica cobrada \xe9 a reclama\xe7\xe3o constitucional.",F.w,null)
D.boE=new E.Y(9,250.42,253.02,"Para fechar, a frase que resolve a quest\xe3o.",G.b6,null)
D.bhU=new E.Y(9,253.8,256.56,"Prova j\xe1 documentada, defesa enxerga.",F.w,null)
D.bhS=new E.Y(9,257.08,261.54,"Dilig\xeancia em andamento e n\xe3o documentada, sigilo pode proteger.",G.c2,null)
D.bgo=new E.Y(9,262.04,262.66,"Repita comigo.",G.c2,null)
D.bgI=new E.Y(9,263.28,265.46,"Documentou, abriu para a defesa.",G.c2,null)
D.bjD=new E.Y(9,266.02,269.2,"N\xe3o documentou e est\xe1 em andamento, pode delimitar.",F.w,null)
D.boV=new E.Y(9,269.2,281.72,"Essa \xe9 a S\xfamula Vinculante quatorze, uma das mais cobradas em OAB e concursos, porque junta Constitui\xe7\xe3o, processo penal e prerrogativa da advocacia numa regra s\xf3.",F.w,null)
D.ceJ=w([D.bgT,D.beS,D.bhx,D.bfQ,D.blT,D.bnv,D.bfM,D.boU,D.beh,D.boh,D.bgU,D.bl1,D.bf8,D.bn8,D.biJ,D.bjO,D.bf1,D.bpH,D.bjy,D.bfd,D.biv,D.bnu,D.bja,D.bfE,D.bk0,D.bil,D.blF,D.bk7,D.bly,D.bgf,D.beu,D.blQ,D.bmP,D.blE,D.bo8,D.bgF,D.bif,D.bjS,D.bjQ,D.boc,D.bfD,D.bmF,D.bln,D.bg4,D.bol,D.bp6,D.bls,D.bfV,D.bne,D.bkd,D.bht,D.bkG,D.boE,D.bhU,D.bhS,D.bgo,D.bgI,D.bjD,D.boV],x.t)
D.aRj=new B.tc("vinculantes","Vinculantes","As que obrigam todo o Judici\xe1rio e a Administra\xe7\xe3o","STF",O.agH,64,null,3,C.o,C.eu)
D.aRg=new B.tc("stf","STF","Supremo Tribunal Federal, mat\xe9ria constitucional","STF",O.mI,736,null,2,C.an,C.eg)
D.aRi=new B.tc("stj","STJ","Superior Tribunal de Justi\xe7a, lei federal","STJ",O.mI,676,null,2,C.bh,C.cb)
D.aRk=new B.tc("tst","TST","Tribunal Superior do Trabalho","TST",O.mI,463,null,1,C.fb,C.ik)
D.aRh=new B.tc("tse","TSE","Tribunal Superior Eleitoral","TSE",O.mI,73,null,1,C.jX,C.nR)
D.aRl=new B.tc("stm","STM","Superior Tribunal Militar","STM",O.mI,18,null,1,C.xG,C.P4)
D.FB=w([D.aRj,D.aRg,D.aRi,D.aRk,D.aRh,D.aRl],x.D)
D.QF=w([],x.A)
D.cm7=w(["Situa\xe7\xe3o","Defesa acessa?"],x.s)
D.cHR=w(["Prova j\xe1 documentada nos autos","Sim, acesso amplo"],x.s)
D.csA=w(["Dilig\xeancia em andamento, n\xe3o documentada","Pode ficar sigilosa"],x.s)
D.cce=w(["Resultado da dilig\xeancia juntado aos autos","Sim, virou documentado"],x.s)
D.cu2=w([D.cHR,D.csA,D.cce],x.E)
D.dZQ=new N.pz("A fronteira da SV 14",D.cm7,D.cu2)
D.ceS=w(["Dispositivo","Regra"],x.s)
D.cfp=w(["Inciso XIV","Examinar autos, copiar pe\xe7as e tomar apontamentos"],x.s)
D.cj1=w(["\xa7 10","Autos sigilosos exigem procura\xe7\xe3o"],x.s)
D.ctE=w(["\xa7 11","Delimitar s\xf3 dilig\xeancia em andamento n\xe3o documentada"],x.s)
D.ccu=w([D.cfp,D.cj1,D.ctE],x.E)
D.dZR=new N.pz("Estatuto da OAB, art. 7\xba",D.ceS,D.ccu)
D.cWA=w(["Documentou?","Resultado"],x.s)
D.ceW=w(["Documentou","Abriu para a defesa"],x.s)
D.cHy=w(["N\xe3o documentou, em andamento","Pode delimitar"],x.s)
D.cHD=w([D.ceW,D.cHy],x.E)
D.dZP=new N.pz("Para fechar",D.cWA,D.cHD)
D.d1_=new A.dz([4,D.dZQ,6,D.dZR,9,D.dZP],A.D("dz<p,pz>"))
D.eih=new A.H("Nenhuma s\xfamula com \xe1udio com esse nome.",null,Am.wz,C.I,null,null,null,null,null,null,null)
D.dmo=new A.B(Ag.jv,D.eih,null)
D.fg7=new A.z("sumulas-audio-esqueleto-lista",x.O)
D.bab=new M.r7(8,D.fg7)
D.dXT=new L.dd(D.bab,null)
D.dXR=new A.hF(F.uC,D.dXT,null)
D.eoH=new A.H("S\xfamula n\xe3o encontrada agora.",null,null,null,null,null,null,null,null,null,null)
D.dYu=new A.ey(D.eoH,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.et_=new A.H("Audioaula desta s\xfamula ainda em produ\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.dYx=new A.ey(D.et_,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.erM=new A.H("N\xe3o foi poss\xedvel abrir esta s\xfamula agora.",null,null,null,null,null,null,null,null,null,null)
D.dYV=new A.ey(D.erM,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.elj=new A.H("Cole\xe7\xf5es",null,U.ea,null,null,null,null,null,null,null,null)
D.eum=new A.H("N\xe3o foi poss\xedvel carregar as s\xfamulas.",null,C.bu,null,null,null,null,null,null,null,null)
D.evr=new A.H("Ouvir audioaula",null,Ae.c3,null,null,null,null,null,null,null,null)
D.eA8=new S.oF("Categorias","Vinculantes primeiro, depois por tribunal",C.cn,C.o,null)
D.eAa=new S.oF("S\xfamulas com \xe1udio","Toque para ouvir",C.d3,C.o,null)
D.feA=new A.z("sumulas-audio-ouvir",x.O)
D.ffW=new A.z("voltar-topo-sumulas-audio",x.O)
D.fkn=new A.z("sumulas-audio-fechar",x.O)
D.fnL=new A.z("sumulas-audio-busca",x.O)})();(function staticFields(){$.a4O=A.J(x.N,A.D("qP"))
$.eto=A.J(x.N,A.D("a3<qP?>"))})()};
(a=>{a["5U5l5bfmhYvza/H56ya5JV4wKek="]=a.current})($__dart_deferred_initializers__);