((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,R,A2,A3,A4,M,S,A5,A6,A7,A8,A9,T,K,P,Aa,Ab,Ac,E,F,N,Ad,B={
evh(d){var w,v,u,t,s,r=A.a([],x.D)
for(w=0;w<6;++w){v=D.Fw[w]
u=v.d
t=v.e
s=Q.eyv(d,t,u)
if(s!=null)r.push(new B.t9(v.a,v.b,v.c,u,t,s.b,s.a,v.w,v.x,v.y))
else r.push(v)}return r},
rX(d){var w=d==null?null:C.b.p(J.a_(d))
return w==null?"":w},
eZy(d){var w,v,u,t,s,r,q,p,o=null,n=x.f,m=n.b(d)?J.r(d,"frases"):o
if(!x.j.b(m))return C.el
w=A.a([],x.t)
for(v=J.af(m);v.t();){u=v.gC(v)
if(n.b(u)){t=J.Q(u)
s=t.h(u,"paragrafo")
if(typeof s=="number")s=C.k.ab(s)
else{s=s==null?o:C.b.p(J.a_(s))
s=A.ba(s==null?"":s,o)}if(s==null)s=0
r=A.c7(t.h(u,"inicio"))
if(r==null)r=o
if(r==null)r=0
q=A.c7(t.h(u,"fim"))
if(q==null)q=o
if(q==null)q=0
p=t.h(u,"texto")
p=p==null?o:C.b.p(J.a_(p))
if(p==null)p=""
t=t.h(u,"formato")
t=t==null?o:C.b.p(J.a_(t))
switch(t==null?"":t){case"titulo":t=G.b6
break
case"topico":t=G.eL
break
case"citacao":t=Z.jz
break
case"destaque":t=G.c2
break
default:t=F.w
break}w.push(new E.Y(s,r,q,p,t,o))}}return w},
f1U(d){var w,v,u,t,s,r,q=x.f,p=q.b(d)?J.r(d,"tabela"):null
if(!q.b(p))return C.em
q=J.Q(p)
w=q.h(p,"paragrafo")
v=typeof w=="number"?C.k.ab(w):A.ba(B.rX(w),null)
if(v==null)v=5
u=new B.dTS()
w=B.rX(q.h(p,"titulo"))
t=u.$1(q.h(p,"cabecalho"))
s=A.a([],x.E)
r=x.j
if(r.b(q.h(p,"linhas")))for(q=J.af(r.a(q.h(p,"linhas")));q.t();)s.push(u.$1(q.gC(q)))
return A.a7([v,new N.pw(w,t,s)],x.S,x.U)},
ecG(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.af(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.p(J.a_(u))
w.push(t==null?"":t)}}else w=C.t
return w},
eZf(d){var w,v,u,t="audio_resumo_cornell",s="audio_formula",r="audio_termos",q="explicacao",p=J.Q(d),o=B.rX(p.h(d,"audio_ideia_central")),n=x.f,m=n.b(p.h(d,t))?A.bQ(n.a(p.h(d,t)),x.N,x.z):C.bJ,l=n.b(p.h(d,s))?A.bQ(n.a(p.h(d,s)),x.N,x.z):C.bJ,k=A.a([],x.R),j=x.j
if(j.b(p.h(d,r)))for(p=J.af(j.a(p.h(d,r)));p.t();){w=p.gC(p)
if(n.b(w)){j=J.Q(w)
v=j.h(w,"termo")
v=v==null?null:C.b.p(J.a_(v))
if(v==null)v=""
j=j.h(w,q)
j=j==null?null:C.b.p(J.a_(j))
k.push(new N.io(v,j==null?"":j))}}u=new N.El("",o,"",B.ecG(m.h(0,"perguntas")),B.ecG(m.h(0,"anotacoes")),B.rX(m.h(0,"sintese")),B.rX(l.h(0,"frase")),B.rX(l.h(0,q)),B.ecG(l.h(0,"passos")),k,"","")
return u.gqh()?null:u},
eVC(d){return B.cRf(d)},
cRf(d){var w,v,u,t,s,r,q,p=null,o="audio_transcricao",n=J.Q(d),m=B.rX(n.h(d,"tipo")),l=B.rX(n.h(d,"tribunal")),k=n.h(d,"numero"),j=typeof k=="number"?C.k.ab(k):A.ba(B.rX(k),p)
k=n.h(d,"numero_proposta")
w=typeof k=="number"?C.k.ab(k):A.ba(B.rX(k),p)
switch(m){case"vinculante":k=C.b.p("S\xfamula Vinculante "+A.n(j==null?"":j))
break
case"proposta_vinculante":k=C.b.p("PSV "+A.n(w==null?"":w)+", proposta aprovada")
break
default:k=C.b.p("S\xfamula "+A.n(j==null?"":j)+" do "+l)
break}v=B.rX(n.h(d,"enunciado"))
u=B.rX(n.h(d,"situacao"))
t=B.rX(n.h(d,"ramo"))
s=B.rX(n.h(d,"audio_url"))
r=A.c7(n.h(d,"audio_duracao_segundos"))
if(r==null)r=p
q=n.h(d,"peso_cobranca")
q=typeof q=="number"?C.k.ab(q):A.ba(B.rX(q),p)
q=C.m.K(q==null?1:q,1,3)
return new B.qL(k,v,u,t,m,j,l,w,s,r,B.eZy(n.h(d,o)),B.f1U(n.h(d,o)),B.rX(n.h(d,"audio_roteiro")),B.eZf(d),q)},
ebR(d,e,f){var w,v,u,t=null,s=d.gfQ(),r=d.x
r=r.length!==0?r:y.e
w=d.as
w=w.length!==0?w:d.b
v=A.a([],x.s)
u=C.b.p(d.d)
if(u.length!==0)v.push(u)
u=C.b.p(d.c)
if(u.length!==0)v.push(u)
return A0.p1(t,t,t,e,A1.fi,d.at,C.c.a5(v," \xb7 "),!1,d.b,"S\xfamula",Y.ro,"sumula-audio-"+s,!1,!0,t,t,t,f,d.Q,d.a,d.z,w,r)},
f3F(d){var w,v
if(d.z.length!==0||d.at!=null)return A.dl(d,x.h)
w=d.gfQ()
v=$.a4O.H(0,w)
if(v!=null){$.a4O.n(0,w,v)
return A.dl(v,x.h)}return $.esu.bl(0,w,new B.dWM(d,w))},
euQ(d,e,f){if(d.z.length!==0||d.at!=null)return
B.f3F(d).b6(new B.dVA(f,e),x.H)},
ecI(d){var w,v,u,t,s=A.a(d.split("-"),x.s)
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
for(w=0;w<6;++w){v=D.Fw[w]
if(v.d===u[0]&&C.c.k(v.e,u[1]))return v}return null},
b5K(){var w=0,v=A.m(x.u),u,t=2,s=[],r,q,p,o
var $async$b5K=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(Q.dYa(),$async$b5K)
case 3:q=e
p=J.Q(q)
if(p.gbA(q)){u=J.k1(p.geL(q),0,new B.dPU())
w=1
break}t=5
p=$.b3().b
p===$&&A.e()
w=8
return A.b(p.a1("sumulas").l0(0,C.k5).oN("audio_url","is",null).WK("audio_url","").aB(0,C.bd),$async$b5K)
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
return A.l($async$b5K,v)},
eRJ(){return new B.M7(null)},
dOw(d,e,f,g,h,i,j,k){return A.ag(d,!1).al(A.bm(new B.dOB(e,k,g,h,f,i,j),new A.fB("atalho-"+e,null),x.H))},
etG(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=C.o_.h(0,s)
t+=r==null?s:r}return t.charCodeAt(0)==0?t:t},
t9:function t9(d,e,f,g,h,i,j,k,l,m){var _=this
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
dTS:function dTS(){},
qL:function qL(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
dWM:function dWM(d,e){this.a=d
this.b=e},
dVA:function dVA(d,e){this.a=d
this.b=e},
dPU:function dPU(){},
M7:function M7(d){this.a=d},
aqK:function aqK(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=null
_.ay=g
_.c=_.a=null},
dGy:function dGy(d,e){this.a=d
this.b=e},
dGx:function dGx(d,e,f){this.a=d
this.b=e
this.c=f},
dGp:function dGp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dGw:function dGw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dGs:function dGs(d,e){this.a=d
this.b=e},
dGt:function dGt(d){this.a=d},
dGu:function dGu(d){this.a=d},
dGv:function dGv(d,e){this.a=d
this.b=e},
dGq:function dGq(d,e){this.a=d
this.b=e},
dGr:function dGr(d){this.a=d},
dGB:function dGB(d){this.a=d},
dGD:function dGD(d){this.a=d},
dGE:function dGE(d){this.a=d},
dGF:function dGF(d){this.a=d},
dGC:function dGC(d){this.a=d},
dGH:function dGH(d,e){this.a=d
this.b=e},
dGG:function dGG(d,e){this.a=d
this.b=e},
dGI:function dGI(d,e){this.a=d
this.b=e},
dGA:function dGA(d,e){this.a=d
this.b=e},
dGJ:function dGJ(d){this.a=d},
dGz:function dGz(d){this.a=d},
dGo:function dGo(d){this.a=d},
dGc:function dGc(){},
dGd:function dGd(){},
dGe:function dGe(){},
dGg:function dGg(){},
dGh:function dGh(d){this.a=d},
dGi:function dGi(d,e){this.a=d
this.b=e},
dGj:function dGj(){},
dGk:function dGk(d,e){this.a=d
this.b=e},
dGl:function dGl(){},
dGm:function dGm(){},
dGn:function dGn(d,e){this.a=d
this.b=e},
dGf:function dGf(d,e){this.a=d
this.b=e},
aTW:function aTW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Nd:function Nd(d,e){this.c=d
this.a=e},
aqc:function aqc(d,e,f,g,h,i,j){var _=this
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
dlN:function dlN(d){this.a=d},
dlI:function dlI(d,e){this.a=d
this.b=e},
dlH:function dlH(d,e,f){this.a=d
this.b=e
this.c=f},
dlG:function dlG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dlE:function dlE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dlT:function dlT(d,e){this.a=d
this.b=e},
dlJ:function dlJ(d){this.a=d},
dlK:function dlK(d){this.a=d},
dlL:function dlL(d,e){this.a=d
this.b=e},
dlM:function dlM(d){this.a=d},
dlF:function dlF(d,e){this.a=d
this.b=e},
dlD:function dlD(d,e){this.a=d
this.b=e},
dlC:function dlC(d,e,f){this.a=d
this.b=e
this.c=f},
dlW:function dlW(d){this.a=d},
dlX:function dlX(d){this.a=d},
dlZ:function dlZ(){},
dlY:function dlY(d,e){this.a=d
this.b=e},
dlV:function dlV(d,e){this.a=d
this.b=e},
dlU:function dlU(d){this.a=d},
dm_:function dm_(d){this.a=d},
dm0:function dm0(d){this.a=d},
dlQ:function dlQ(d){this.a=d},
dlS:function dlS(){},
dlR:function dlR(d,e){this.a=d
this.b=e},
dlO:function dlO(d,e){this.a=d
this.b=e},
dlP:function dlP(d,e){this.a=d
this.b=e},
aNV:function aNV(d,e,f){this.c=d
this.d=e
this.a=f},
dOB:function dOB(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
UH:function UH(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0U:function b0U(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cWy:function cWy(d){this.a=d},
cWz:function cWz(d){this.a=d},
cWA:function cWA(d){this.a=d},
cWq:function cWq(d,e){this.a=d
this.b=e},
cWB:function cWB(d,e){this.a=d
this.b=e},
cWp:function cWp(d,e){this.a=d
this.b=e}},D,I,Ae,Af,Ag,Ah,Ai,Aj,Ak,Al,U,Am,Q,O,An,V,L,W,Ao,X,Y,G,Z,H,Ap,A_,Aq,A0,A1,Ar
J=c[1]
A=c[0]
C=c[2]
R=c[1012]
A2=c[235]
A3=c[225]
A4=c[571]
M=c[264]
S=c[272]
A5=c[890]
A6=c[253]
A7=c[270]
A8=c[206]
A9=c[226]
T=c[985]
K=c[216]
P=c[445]
Aa=c[431]
Ab=c[321]
Ac=c[889]
E=c[154]
F=c[887]
N=c[116]
Ad=c[892]
B=a.updateHolder(c[17],B)
D=c[1023]
I=c[1011]
Ae=c[442]
Af=c[317]
Ag=c[837]
Ah=c[455]
Ai=c[447]
Aj=c[465]
Ak=c[860]
Al=c[626]
U=c[499]
Am=c[854]
Q=c[114]
O=c[850]
An=c[708]
V=c[252]
L=c[289]
W=c[242]
Ao=c[223]
X=c[178]
Y=c[637]
G=c[895]
Z=c[896]
H=c[227]
Ap=c[385]
A_=c[427]
Aq=c[432]
A0=c[282]
A1=c[460]
Ar=c[888]
B.t9.prototype={
gwG(){var w=this.r
return w!=null&&w>0?w:this.f},
gaq(){return this.b}}
B.qL.prototype={
gfQ(){var w=this,v=w.f
if(v==null)v=w.w
return w.r+"-"+w.e+"-"+A.n(v==null?w.a:v)},
ga9L(){var w=this.f
return this.e+"-"+A.n(w==null?this.a:w)},
gasY(){if(this.x.length===0)var w=this.e==="vinculante"&&this.f===14
else w=!0
return w}}
B.M7.prototype={
J(){var w=null
return new B.aqK(new A.cq(C.b_,$.aA()),A.jF(!0,w,!0,!0,w,w,!1),A.iD(0,!0,w,w),D.Fw)}}
B.aqK.prototype={
gamL(){var w=this.x
return w==null?this.x=D.Qz:w},
gk7(){var w=this.z
return w==null?this.z=A.J(x.N,x.T):w},
gahB(){var w=this.Q
return w==null?this.Q=A.ar(x.N):w},
a2(){var w=this
w.a7()
$.cG().ai(0,w.gayl())
w.ax=!0
w.JU()
w.a0f()},
a0f(){var w=0,v=A.m(x.H),u,t=this,s
var $async$a0f=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(Q.dYa(),$async$a0f)
case 3:s=e
if(t.c==null||J.bB(s)){w=1
break}t.l(new B.dGy(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a0f,v)},
JU(){var w=0,v=A.m(x.H),u=this,t,s
var $async$JU=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(H.ry("sumulas"),$async$JU)
case 2:t=e
w=3
return A.b(E.IW("sumulas"),$async$JU)
case 3:s=e
if(u.c!=null)u.l(new B.dGx(u,t,s))
return A.k(null,v)}})
return A.l($async$JU,v)},
aDe(d){var w=!0
if(!this.gahB().k(0,d.gfQ()))if(!this.gahB().k(0,d.ga9L())){w=J.r(this.gk7(),d.gfQ())
w=w==null?null:w.c
w=w===!0}return w},
Tt(d){return this.bgC(d)},
bgC(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$Tt=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s={}
r=u.aDe(d)
q=A.ct(u.gahB(),x.N)
q.H(0,d.ga9L())
p=s
w=2
return A.b(E.Bj("sumulas",d.gfQ(),q),$async$Tt)
case 2:t=p.a=f
w=r&&t.k(0,d.gfQ())?3:4
break
case 3:p=s
w=5
return A.b(E.Bj("sumulas",d.gfQ(),t),$async$Tt)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.dGp(s,u,d,r))
H.jw("sumulas",d.gfQ(),!1,null,!r,null)
return A.k(null,v)}})
return A.l($async$Tt,v)},
bhi(){var w,v,u,t,s,r,q,p=this,o=$.cG(),n=o.gf_()
if(n==null||!C.b.R(n.a,"sumula-audio-"))return
w=C.b.aw(n.a,13)
v=o.at
u=v==null?null:C.m.af(v.a,1000)
if(u==null)u=0
if(u<=0)return
t=C.m.K(C.k.a6(C.m.af(o.as.a,1000)/u*100),0,100)
s=J.r(p.gk7(),w)
v=s==null
r=v?null:s.b
q=r===!0||t>=95
if(v||Math.abs(t-s.a)>=5||s.b!==q)if(p.c!=null)p.l(new B.dGw(p,w,t,q,s))
p.bRE()},
aM0(d){var w,v,u,t,s=this,r=$.cG(),q=r.gf_()
if(q==null||!C.b.R(q.a,"sumula-audio-"))return
w=C.b.aw(q.a,13)
v=J.r(s.gk7(),w)
if(v==null)return
u=s.at
t=!1
if(!d)if(s.as===w)if(u!=null)if(r.r)if(Math.abs(v.a-u)<5)t=!(v.b&&u<95)
if(t)return
s.as=w
t=v.a
s.at=t
H.jw("sumulas",w,!1,v.b,null,t)},
bRE(){return this.aM0(!1)},
m(){var w,v=this
v.aM0(!0)
w=v.ax
if(w===!0)$.cG().U(0,v.gayl())
w=v.w
if(w!=null)w.V(0)
w=v.d
w.a4$=$.aA()
w.X$=0
v.e.m()
v.f.m()
v.a_()},
amK(d){var w,v=this
v.l(new B.dGs(v,d))
w=v.w
if(w!=null)w.V(0)
if(C.b.p(d).length<2){v.l(new B.dGt(v))
return}v.l(new B.dGu(v))
v.w=A.cD(C.eu,new B.dGv(v,d))},
TB(d,e){return this.bWv(d,!0)},
bWu(d){return this.TB(d,!0)},
bWv(d,e){var w=0,v=A.m(x.H),u,t=this,s
var $async$TB=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!d.gasY()){w=1
break}H.jw("sumulas",d.gfQ(),!0,null,null,null)
$.cG().kH(A.a([B.ebR(d,C.o,"Audioaula \xb7 S\xfamulas")],x.I))
B.euQ(d,C.o,"Audioaula \xb7 S\xfamulas")
s=t.c
w=s!=null?3:4
break
case 3:w=5
return A.b(A.xF(s,null,null,null),$async$TB)
case 5:case 4:case 1:return A.k(u,v)}})
return A.l($async$TB,v)},
A(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="sumulas-audio",a0="Buscar n\xfamero, tema ou tribunal",a1=C.b.p(f.r).toLowerCase(),a2=f.ay,a3=A.a3(a2).i("X<1>"),a4=A.I(new A.X(a2,new B.dGB(a1),a3),a3.i("M.E"))
a2=f.f
a3=A7.JX(A6.a5c(new B.dGC(f),new B.dGD(f),new B.dGE(f),new B.dGF(f)),f.d,f.e,a0,"Busca s\xf3 das S\xfamulas, resultado toca play direto",d,C.o,C.xU,"Ou\xe7a cada s\xfamula explicada, da mais importante para a menos cobrada.","assets/images/sumulas-painel.webp",f.gamJ(),e,!1,"S\xfamulas","em \xe1udio")
w=x.p
v=A.a([],w)
if(a1.length!==0){u=A.a([],w)
t=f.y
if(t===!0)C.c.v(u,A.a([D.b9V,C.Z],w))
if(f.gamL().length!==0){t=A.a([D.eym,C.z],w)
for(s=f.gamL(),r=s.length,q=x.O,p=x.s,o=x.N,n=x.T,m=0;m<s.length;s.length===r||(0,A.K)(s),++m){l=s[m]
k=A.a([],p)
j=l.d
if(j.length!==0)k.push(j)
k.push(E.b7M(l.ax).a)
j=f.z
if(j==null)j=f.z=A.J(o,n)
j=J.r(j,l.gfQ())
j=j==null?e:j.a
if((j==null?0:j)>0){j=f.z
if(j==null)j=f.z=A.J(o,n)
if(J.r(j,l.gfQ()).b)j="Conclu\xedda"
else{j=f.z
if(j==null)j=f.z=A.J(o,n)
j=""+J.r(j,l.gfQ()).a+"% ouvido"}k.push(j)}k.push(l.b)
k=C.c.a5(k," \xb7 ")
j=B.auz(l.gfQ())
j=j==null?e:j.x
if(j==null)j=C.o
if(l.x.length===0)i=l.e==="vinculante"&&l.f===14
else i=!0
h=f.z
if(h==null)h=f.z=A.J(o,n)
h=J.r(h,l.gfQ())
h=h==null?e:h.b
g=f.z
if(g==null)g=f.z=A.J(o,n)
g=J.r(g,l.gfQ())
g=g==null?e:g.a
if((g==null?0:g)>0){g=f.z
if(g==null)g=f.z=A.J(o,n)
g=J.r(g,l.gfQ()).a/100}else g=e
C.c.v(t,A.a([new M.nB(l.a,k,j,i,h===!0,g,new B.dGG(f,l),f.aDe(l),new B.dGH(f,l),e,e,e,new A.z("sumulas-busca-"+l.e+"-"+A.n(l.f),q),new A.z("sumulas-busca-favorito-"+l.gfQ(),q),56,e),C.M],w))}t.push(C.a8)
C.c.v(u,t)}t=f.y
if(t!==!0&&f.gamL().length===0&&a4.length===0)u.push(D.dkJ)
C.c.v(v,u)}if(a4.length!==0)C.c.v(v,A.a([D.eyk,C.z,A.d9(new B.dGI(f,a4))],w))
return A.bE(e,C.L,new A.aL(C.Q,e,C.X,C.u,A.a([A.bw(!0,e,A.a([a3,new A.B(F.Nk,A.w(v,C.as,e,C.d,C.e,0,C.j),e)],w),a2,e,F.MW,e,e,C.C,!1),W.I1(d,C.o,320,new B.dGJ(f),e,a0,a2)],w),e),e,e,e)},
aBJ(d){var w=J.dr(this.gk7())
w=w.eq(w,new B.dGz(d))
return w.gD(w)},
NQ(d){return this.bdC(d)},
bdC(d){var w=0,v=A.m(x.H),u=this,t
var $async$NQ=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.ag(t,!1).al(A.bm(new B.dGo(d),new A.fB("sumulas-audio-"+d.a,null),x.H)),$async$NQ)
case 2:u.JU()
return A.k(null,v)}})
return A.l($async$NQ,v)},
DM(d){var w=!0
return this.bWt(d)},
bWt(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$DM=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=!0
f=A.a(d.split("-"),x.s)
if(f.length<3){w=1
break}q=f[0]
p=f[1]
o=A.ba(C.c.a5(C.c.ft(f,2),"-"),null)
t=4
k=$.b3().b
k===$&&A.e()
n=k.a1("sumulas").av(0,y.a).a8("tribunal",q).a8("tipo",p)
if(J.E(p,"proposta_vinculante")){k=n
j=o
i=k.a8("numero_proposta",j==null?-1:j)}else{k=n
j=o
i=k.a8("numero",j==null?-1:j)}n=i
w=7
return A.b(n.c4(1).aB(0,C.bd),$async$DM)
case 7:m=a1
if(r.c==null){w=1
break}if(J.bB(m)){r.c.a0(x.q).f.aR(D.dWw)
w=1
break}l=B.cRf(A.bQ(J.ek(m),x.N,x.z))
if(!l.gasY()){r.c.a0(x.q).f.aR(D.dWz)
w=1
break}w=8
return A.b(r.TB(l,g),$async$DM)
case 8:t=2
w=6
break
case 4:t=3
e=s.pop()
k=r.c
if(k!=null)k.a0(x.q).f.aR(D.dWY)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$DM,v)},
om(d){return this.bdl(d)},
bdl(a4){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$om=A.i(function(a5,a6){if(a5===1)return A.j(a6,v)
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
return A.b(B.b5K(),$async$om)
case 9:s=a6
if(t.c==null){w=1
break}r=J.bN(J.hJ(t.gk7()),new B.dGc())
q=r.gD(r)
r=J.bN(J.hJ(t.gk7()),new B.dGd())
p=r.gD(r)
o=J.k1(J.hJ(t.gk7()),0,new B.dGe())
n=C.c.bZ(t.ay,0,new B.dGg())
r=t.c
r.toString
m=s==null?"\xc1udios prontos: contagem indispon\xedvel agora":A.n(s)+" de "+n+" s\xfamulas com audioaula pronta"
l=q===0?"Ou\xe7a uma audioaula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 audioaula ouvida at\xe9 95% ou mais."
l=A.a([new K.eJ(m,"O restante entra conforme o \xe1udio for produzido, sem n\xfamero inventado.",C.d3,null,null),new K.eJ(""+q+" s\xfamulas conclu\xeddas",l,Aq.hB,null,null),new K.eJ(""+p+" em andamento","Continue pelos Recentes.",A_.eN,null,new B.dGh(t)),new K.eJ(A.n(o)+" aberturas registradas","Plays das audioaulas salvos na sua conta.",C.dv,null,null)],x.Y)
for(m=t.ay,k=m.length,j=0;j<m.length;m.length===k||(0,A.K)(m),++j){i=m[j]
h=t.aBJ(i)
g=i.r
g=g!=null&&g>0?g:i.f
l.push(new K.eJ(i.b+" \xb7 "+h+" de "+g+" conclu\xeddas",i.c,i.y,i.x,new B.dGi(t,i)))}w=10
return A.b(B.dOw(r,"sumulas-desempenho",C.o,"Seu avan\xe7o nas S\xfamulas, salvo na sua conta.",C.f7,l,"","Desempenho"),$async$om)
case 10:w=4
break
case 6:r=J.dr(t.gk7())
f=r.eq(r,new B.dGj()).bx(0)
r=t.c
r.toString
m=A.a([],x.Y)
for(l=f.length,j=0;j<f.length;f.length===l||(0,A.K)(f),++j){e=f[j]
k=e.a
h=B.ecI(k)
g=e.b
if(g.b)g="Conclu\xedda"
else{g=g.a
g=g>0?""+g+"% ouvido":"Guardada para ouvir"}k=B.auz(k)
k=k==null?null:k.x
m.push(new K.eJ(h,g,C.dt,k,new B.dGk(t,e)))}w=11
return A.b(B.dOw(r,"sumulas-favoritos",C.o,"S\xfamulas que voc\xea guardou, toque para ouvir.",C.cj,m,"Nenhum favorito ainda. Favorite uma s\xfamula e ela aparece aqui.","Favoritos"),$async$om)
case 11:w=4
break
case 7:r=J.dr(t.gk7())
d=r.eq(r,new B.dGl()).bx(0)
C.c.bg(d,new B.dGm())
r=t.c
r.toString
m=A.a([],x.Y)
for(l=A.bV(d,0,A.cv(25,"count",x.S),A.a3(d).c),k=l.$ti,l=new A.b9(l,l.gD(0),k.i("b9<at.E>")),k=k.i("at.E");l.t();){h=l.d
if(h==null)h=k.a(h)
g=h.a
a0=B.ecI(g)
a1=h.b
if(a1.b)a2=" \xb7 conclu\xedda"
else{a2=a1.a
a2=a2>0?" \xb7 "+a2+"% ouvido":""}g=B.auz(g)
g=g==null?null:g.x
m.push(new K.eJ(a0,""+a1.d+" aberturas suas"+a2,A_.eN,g,new B.dGn(t,h)))}w=12
return A.b(B.dOw(r,"sumulas-recentes",C.o,"S\xfamulas que voc\xea j\xe1 abriu, toque para continuar.",C.e6,m,"Nada ouvido ainda. Comece por uma categoria.","Recentes"),$async$om)
case 12:w=4
break
case 8:w=13
return A.b(A8.Rx("sumulas"),$async$om)
case 13:a3=a6
r=t.c
if(r==null){w=1
break}m=A.a([],x.Y)
for(l=J.af(a3);l.t();){k=l.gC(l)
h=J.Q(k)
g=B.ecI(A.n(h.h(k,"chave")))
a0=A.n(h.h(k,"aberturas"))
a1=A.n(h.h(k,"pessoas"))
h=B.auz(A.n(h.h(k,"chave")))
h=h==null?null:h.x
m.push(new K.eJ(g,a0+" aberturas \xb7 "+a1+" alunos",C.dX,h,new B.dGf(t,k)))}w=14
return A.b(B.dOw(r,"sumulas-em-alta",C.o,"As s\xfamulas mais ouvidas por todos os alunos.",C.dX,m,"Ainda sem s\xfamulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$om)
case 14:w=4
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$om,v)}}
B.aTW.prototype={
A(d){var w,v,u=this,t=null,s=u.c,r=s.gwG()===0?0:C.k.K(u.d/s.gwG(),0,1),q=C.k.a6(r*100),p=A.q(18),o=s.a,n=x.O,m=A.q(18),l=s.x,k=A.a([l.j(0.34),C.y],x.W),j=A.an(s.y,l,t,t,t,30),i=r===0?0.001:r,h=x.p
i=A.G(A.a([j,C.bK,new A.aa(52,52,new A.aL(C.v,t,C.X,C.u,A.a([A.a7U(C.f.j(0.14),t,new A.z("sumulas-audio-progresso-"+o,n),t,t,t,t,5,i,new A.fl(l,x.c)),A.d(""+q+"%",t,t,t,t,t,C.oj,t,t,t)],h),t),t)],h),C.n,t,C.d,C.e,0,t)
j=A.d(s.b,t,1,C.x,t,t,T.awq,t,t,t)
w=s.r
v=""+s.f
w=w==null?v+" s\xfamulas":v+" s\xfamulas \xb7 "+A.n(w)+" com \xe1udio"
return A.b4(!1,C.H,!0,p,A.aG(!1,m,!0,A.v(t,A.w(A.a([i,C.bK,j,C.cu,A.d(w,t,t,t,t,t,A.ae(t,t,l,t,t,t,t,t,t,t,t,12.5,t,t,C.q,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),C.aN,A.d(""+u.d+" de "+s.gwG()+" conclu\xeddas",t,t,t,t,t,Ak.mW,t,t,t)],h),C.n,t,C.d,C.e,0,C.j),C.h,t,t,new A.t(t,t,t,t,t,new A.aZ(C.aJ,C.b2,C.P,k,t,t),C.l),t,t,t,t,C.b7,t,t,t),t,!0,t,t,t,t,new A.z("sumulas-audio-categoria-"+o,n),t,t,t,t,t,t,u.e,t,t,t,t,t,t,t),C.a1,C.y,0,t,t,t,t,t,C.T)}}
B.Nd.prototype={
J(){var w=null,v=A.iD(0,!0,w,w)
return new B.aqc(v,new A.cq(C.b_,$.aA()),A.jF(!0,w,!0,!0,w,w,!1),A.a([],x.A),I.Se,A.ar(x.N),D.Fw)}}
B.aqc.prototype={
gk7(){var w=this.ay
return w==null?this.ay=A.J(x.N,x.T):w},
ahi(d){var w=!0
if(!this.at.k(0,d.gfQ()))if(!this.at.k(0,d.ga9L())){w=J.r(this.gk7(),d.gfQ())
w=w==null?null:w.c
w=w===!0}return w},
ga0F(){var w=J.dr(this.gk7())
w=w.eq(w,new B.dlN(this))
return w.gD(w)},
a2(){var w=this
w.a7()
w.d.ai(0,w.gbUU())
$.cG().ai(0,w.gayg())
w.ch=!0
w.P4()
w.a0g()
w.zx(!0)},
a0g(){var w=0,v=A.m(x.H),u,t=this,s
var $async$a0g=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(Q.dYa(),$async$a0g)
case 3:s=e
if(t.c==null||J.bB(s)){w=1
break}t.l(new B.dlI(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a0g,v)},
P4(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$P4=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(E.IW("sumulas"),$async$P4)
case 3:s=e
w=4
return A.b(H.ry("sumulas"),$async$P4)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.dlH(t,r,s))
case 1:return A.k(u,v)}})
return A.l($async$P4,v)},
bhf(){var w,v,u,t,s,r=this,q=$.cG(),p=q.gf_()
if(p==null||!C.b.R(p.a,"sumula-audio-"))return
w=C.b.aw(p.a,13)
v=q.at
u=v==null?null:C.m.af(v.a,1000)
if(u==null)u=0
if(u<=0||r.c==null)return
t=C.m.K(C.k.a6(C.m.af(q.as.a,1000)/u*100),0,100)
s=J.r(r.gk7(),w)
if(s!=null&&Math.abs(t-s.a)<5&&t<95)return
r.l(new B.dlG(r,w,t,s))},
m(){var w=this,v=w.ch
if(v===!0)$.cG().U(0,w.gayg())
v=w.ax
if(v!=null)v.V(0)
v=w.e
v.a4$=$.aA()
v.X$=0
w.f.m()
w.d.m()
w.a_()},
bUV(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=C.c.gde(u).at
w.toString
u=C.c.gde(u).Q
u.toString
if(w>u-600)v.bUW()},
Ts(d){return this.bgz(d)},
bgz(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$Ts=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s={}
r=u.ahi(d)
q=A.ct(u.at,x.N)
q.H(0,d.ga9L())
p=s
w=2
return A.b(E.Bj("sumulas",d.gfQ(),q),$async$Ts)
case 2:t=p.a=f
w=r&&t.k(0,d.gfQ())?3:4
break
case 3:p=s
w=5
return A.b(E.Bj("sumulas",d.gfQ(),t),$async$Ts)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.dlE(s,u,d,r))
H.jw("sumulas",d.gfQ(),!1,null,!r,null)
return A.k(null,v)}})
return A.l($async$Ts,v)},
bHT(d){var w=this
if(d===w.as)return
w.l(new B.dlT(w,d))
if(d!==I.zS)w.zx(!0)},
zx(d){return this.bmo(d)},
bUW(){return this.zx(!1)},
bmo(a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$zx=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if(a0)r.l(new B.dlJ(r))
else r.l(new B.dlK(r))
t=4
q=r.a.c
h=$.b3().b
h===$&&A.e()
p=h.a1("sumulas").av(0,y.j).a8("tribunal",q.d)
p=q.e.length===1?p.a8("tipo",C.c.gN(q.e)):p.hy("tipo",q.e)
o=C.b.p(r.w)
if(J.am(o)!==0){n=A.ba(o,null)
if(n!=null)p=p.jb("numero.eq."+A.n(n)+",numero_proposta.eq."+A.n(n))
else{h=A.V("[%(),*]",!0,!1,!1,!1)
m=C.b.p(A.a4(o,h," "))
if(J.am(m)!==0)p=p.jb("enunciado.ilike.%"+A.n(m)+"%,ramo.ilike.%"+A.n(m)+"%")}}l=r.r.length
k=r.as===I.anY?J.VN(p,"peso_cobranca",!1):p
w=7
return A.b(J.eEW(k,"numero",!0,!1).uK(0,"numero_proposta",!0,!1).cO(l,l+50-1).aB(0,C.ds),$async$zx)
case 7:j=a2
h=J.dA(j,x.P)
g=A.N(h).i("ab<b7.E,qL>")
f=A.I(new A.ab(h,B.fd9(),g),g.i("at.E"))
i=f
if(r.c==null){w=1
break}r.l(new B.dlL(r,i))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new B.dlM(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$zx,v)},
amK(d){var w=this.ax
if(w!=null)w.V(0)
this.ax=A.cD(C.eu,new B.dlF(this,d))},
a5W(d){return this.bWj(d)},
bWj(d){var w=0,v=A.m(x.H),u=this,t,s
var $async$a5W=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:H.jw("sumulas",d.gfQ(),!0,null,null,null)
t=$.cG()
s=u.a.c
t.kH(A.a([B.ebR(d,s.x,"Audioaula \xb7 "+s.b)],x.I))
s=u.a.c
B.euQ(d,s.x,"Audioaula \xb7 "+s.b)
t=u.c
w=t!=null?2:3
break
case 2:w=4
return A.b(A.xF(t,null,null,null),$async$a5W)
case 4:case 3:return A.k(null,v)}})
return A.l($async$a5W,v)},
bUT(d){var w=null,v=this.c
v.toString
A.dL(Ar.nr,w,new B.dlD(this,d),w,v,!0,!0,!1,Aa.dK,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u="Buscar n\xfamero ou tema",t=w.a.c,s=A.ad(d,C.bz,x.w).w,r=w.d,q=t.x,p=x.p,o=A.G(A.a([new A.dQ(new B.dlW(d),"Voltar",v),A.a1(new S.oD(t.b+" em \xe1udio",t.c,t.y,q,v),1),A.be(v,C.lc,v,v,Ai.ew,v,D.fiI,new B.dlX(d),v,v,v,"Fechar",v)],p),C.i,v,C.d,C.e,0,v),n=w.ga0F(),m=t.gwG(),l=t.gwG()===0?0:w.ga0F()/t.gwG(),k=t.gwG()===0?0:C.k.a6(w.ga0F()*100/t.gwG())
return A.bE(v,C.L,new A.aL(C.Q,v,C.X,C.u,A.a([L.oh(v,r,v,v,A.a([new L.dk(new A.B(new A.P(8,s.r.b+8,16,0),o,v),v),new L.dk(new A.B(Ap.ed,A9.a_5(new A.z("sumulas-audio-lista-progresso-"+t.a,x.O),q,l,v,k,""+n+" de "+m+" conclu\xeddas nesta categoria"),v),v),new L.dk(new A.B(R.yk,new B.aNV(t,w.ga0F(),v),v),v),new L.dk(new A.B(D.b6H,A.w(A.a([D.ejs,C.M,new A.aa(v,76,Af.fZ(!0,v,v,new B.dlY(w,t),w.CW.length,v,v,v,v,C.a9,new B.dlZ(),!1),v)],p),C.n,v,C.d,C.e,0,C.j),v),v),new L.dk(new A.B(R.yk,M.ut(D.fm8,v,w.e,q,u,w.f,w.gamJ(),v),v),v),new L.dk(new A.B(R.yk,new A3.Er(w.as.b,q,new B.dm_(w),I.aai,"sumulas-audio-ordenar",v),v),v),w.bUX()],p)),W.I1("sumulas-audio-lista",q,180,new B.dm0(w),v,u,r),Ao.a7p(D.fec,q,24,r)],p),v),v,v,v)},
bUX(){var w,v,u,t=this,s=null
if(t.x)return D.dVT
if(t.z)return X.a0_(A.aQ(A.w(A.a([C.EP,C.z,D.esz,C.a8,A.cE(C.cL,s,new B.dlQ(t),s)],x.p),C.i,s,C.d,C.F,0,C.j),s,s,s),!1)
w=t.r
if(t.as===I.zS){v=A.a3(w).i("X<1>")
w=A.I(new A.X(w,t.gbsR(),v),v.i("M.E"))}v=w.length
if(v===0)return X.a0_(A.aQ(A.d(t.as===I.zS?"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma s\xfamula para ela aparecer aqui.":"Nenhuma s\xfamula encontrada.",s,s,s,s,s,C.bQ,C.I,s,s),s,s,s),!1)
u=t.y?1:0
return new A.iE(F.uG,A2.Fv(new B.dlR(t,w),v+u,s,new B.dlS()),s)}}
B.aNV.prototype={
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.c,a1=a0.gwG()
if(a1<=0)w=1
else w=a1<17?a1:17
v=a1/w
u=v<=0?0:C.m.K(C.k.dr(e.d/v),0,w)
t=u>=w?w:u+1
s=a1===0?0:C.k.a6(e.d*100/a1)
r=x.O
q=C.f.j(0.05)
p=A.q(16)
o=x.p
n=A.G(A.a([D.bar,A.d(""+s+"%",d,d,d,d,d,T.awn,d,d,d)],o),C.i,d,C.d,C.e,0,d)
m=A.a([],o)
for(l=a0.x,k=0;k<w;++k){j=k<u
i=j?l:C.f.j(0.08)
h=k===u
g=h?l:C.f.j(0.18)
f=new A.av(g,h?2:1,C.B,-1)
j=j?T.a4X:d
m.push(A.v(d,j,C.h,d,d,new A.t(i,d,new A.br(f,f,f,f),d,d,d,C.ag),d,22,new A.z("sumulas-audio-etapa-meta-"+k,r),d,d,d,d,22))}return A.v(d,A.w(A.a([n,C.z,A.cF(C.aG,m,C.aX,d,6,6),C.z,A.d("Meta "+t+" de "+w+" \xb7 "+e.d+" feitas",d,d,d,d,d,A.ae(d,d,C.f.j(0.75),d,d,d,d,d,d,d,d,13,d,d,d,d,d,!0,d,d,d,d,d,d,d,d),d,d,d)],o),C.n,d,C.d,C.e,0,C.j),C.h,d,d,new A.t(q,d,d,p,d,d,C.l),d,d,new A.z("sumulas-audio-metas-"+a0.a,r),d,C.b7,d,d,d)}}
B.UH.prototype={
J(){return new B.b0U(new A.cq(C.b_,$.aA()))},
gaq(){return this.d}}
B.b0U.prototype={
m(){var w=this.d
w.a4$=$.aA()
w.X$=0
this.a_()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=B.etG(C.b.p(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=A.a3(k).i("X<1>")
w=A.I(new A.X(k,new B.cWy(l),v),v.i("M.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=A.a([new A.dQ(new B.cWz(d),"Voltar",new A.z("voltar-tela-atalho-"+v,u)),C.U,A.an(k.f,k.r,m,m,m,28),C.ae,A.a1(A.d(k.d,m,1,C.x,m,m,C.km,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(A.d(""+w.length+" de "+s,m,m,m,m,m,F.UQ,m,m,m))
k=A.G(k,C.i,m,C.d,C.e,0,m)
s=n.a
r=A.d(s.e,m,m,m,m,m,Ac.AQ,m,m,m)
q=s.d
p=s.r
p=M.ut(new A.z("busca-tela-atalho-"+s.c,u),m,n.d,p,"Buscar em "+q,m,new B.cWA(n),m)
o=w.length
if(o===0){if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+C.b.p(n.e)+'" em '+q+". Limpe a busca para ver tudo."
s=new A.B(P.yq,A.d(s,m,m,m,m,m,A5.Jg,C.I,m,m),m)}else s=A.jR(!0,m,m,new B.cWB(n,w),o,m,m,m,P.yp,m,m,C.C)
return A.bE(m,C.L,A.cp(!0,A.aQ(new A.b8(C.i7,A.w(A.a([new A.B(P.uH,k,m),new A.B(P.uJ,r,m),new A.B(P.uI,p,m),A.a1(s,1)],t),C.n,m,C.d,C.e,0,C.j),m),m,m,m),C.W,!0),m,m,new A.z("tela-atalho-aprenda-audio-"+v,u))}}
var z=a.updateTypes(["C(b1<c,fD>)","~()","~(c)","Nd(A)","C(fD)","a6<qL?>()","bC(qL?)","p(p,z7)","C(t9)","p(p,fD)","p(p,t9)","p(b1<c,fD>,b1<c,fD>)","C(qL)","UH(A)","C(eJ)","qL(U<c,@>)"])
B.dTS.prototype={
$1(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.af(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.p(J.a_(u))
w.push(t==null?"":t)}}else w=C.t
return w},
$S:381}
B.dWM.prototype={
$0(){var w=0,v=A.m(x.h),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
m=$.b3().b
m===$&&A.e()
l=q.a
k=l.e
p=m.a1("sumulas").av(0,y.a).a8("tribunal",l.r).a8("tipo",k)
if(k==="proposta_vinculante"){m=p
l=l.w
j=m.a8("numero_proposta",l==null?-1:l)}else{m=p
l=l.f
j=m.a8("numero",l==null?-1:l)}p=j
w=7
return A.b(p.c4(1).aB(0,C.bd),$async$$0)
case 7:o=e
if(J.bB(o)){u=null
r=[1]
w=5
break}n=B.cRf(A.bQ(J.ek(o),x.N,x.z))
$.a4O.n(0,q.b,n)
for(m=A.N($.a4O).i("bo<1>");$.a4O.a>24;){i=new A.bo($.a4O,m).gT(0)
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
$.esu.H(0,q.b)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+5}
B.dVA.prototype={
$1(d){if(d==null)return
$.cG().aoe(B.ebR(d,this.b,this.a))},
$S:z+6}
B.dPU.prototype={
$2(d,e){return d+e.d},
$S:z+7}
B.dGy.prototype={
$0(){return this.a.ay=B.evh(this.b)},
$S:0}
B.dGx.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=this.c},
$S:0}
B.dGp.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.Q=q.a.a
w=q.c
v=J.r(p.gk7(),w.gfQ())
u=A.c8(p.gk7(),x.N,x.T)
w=w.gfQ()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.n(0,w,new H.fD(s,r===!0,!q.d,t))
p.z=u},
$S:0}
B.dGw.prototype={
$0(){var w=this,v=w.a,u=A.c8(v.gk7(),x.N,x.T),t=w.e,s=t==null,r=s?null:t.c
t=s?null:t.d
if(t==null)t=0
u.n(0,w.b,new H.fD(w.c,w.d,r===!0,t))
return v.z=u},
$S:0}
B.dGs.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dGt.prototype={
$0(){var w=this.a
w.x=D.Qz
w.y=!1},
$S:0}
B.dGu.prototype={
$0(){return this.a.y=!0},
$S:0}
B.dGv.prototype={
$0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
m=$.b3().b
m===$&&A.e()
q=m.a1("sumulas").av(0,y.j).oN("audio_url","is",null).WK("audio_url","")
m=r.b
l=C.b.p(m)
k=A.V("[%(),*]",!0,!1,!1,!1)
p=C.b.p(A.a4(l,k," "))
o=A.ba(p,null)
q=o!=null?q.jb("numero.eq."+A.n(o)+",numero_proposta.eq."+A.n(o)):q.jb("enunciado.ilike.%"+A.n(p)+"%,ramo.ilike.%"+A.n(p)+"%,tribunal.ilike.%"+A.n(p)+"%")
w=7
return A.b(J.VN(q,"peso_cobranca",!1).c4(30).aB(0,C.bd),$async$$0)
case 7:n=e
l=r.a
if(l.c==null||l.r!==m){w=1
break}l.l(new B.dGq(l,n))
t=2
w=6
break
case 4:t=3
i=s.pop()
m=r.a
if(m.c!=null&&m.r===r.b)m.l(new B.dGr(m))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:2}
B.dGq.prototype={
$0(){var w,v,u,t,s,r=this.a,q=A.a([],x.A)
for(v=J.af(this.b),u=x.f,t=x.N,s=x.z;v.t();){w=v.gC(v)
J.b6(q,B.cRf(A.bQ(u.a(w),t,s)))}r.x=q
r.y=!1},
$S:0}
B.dGr.prototype={
$0(){var w=this.a
w.x=D.Qz
w.y=!1},
$S:0}
B.dGB.prototype={
$1(d){var w=this.a
return w.length===0||C.b.k(d.b.toLowerCase(),w)||C.b.k(d.c.toLowerCase(),w)},
$S:z+8}
B.dGD.prototype={
$0(){return this.a.om("alta")},
$S:0}
B.dGE.prototype={
$0(){return this.a.om("favoritos")},
$S:0}
B.dGF.prototype={
$0(){return this.a.om("recentes")},
$S:0}
B.dGC.prototype={
$0(){return this.a.om("desempenho")},
$S:0}
B.dGH.prototype={
$0(){return this.a.Tt(this.b)},
$S:0}
B.dGG.prototype={
$0(){return this.a.bWu(this.b)},
$S:0}
B.dGI.prototype={
$2(d,e){var w,v,u,t,s,r=e.b,q=r>=900?3:2,p=(r-10*(q-1))/q,o=p/(q===2?0.86:1.05)
r=A.a([],x.p)
for(w=this.b,v=w.length,u=this.a,t=0;t<w.length;w.length===v||(0,A.K)(w),++t){s=w[t]
r.push(new A.aa(p,o,new B.aTW(s,u.aBJ(s),new B.dGA(u,s),null),null))}return A.cF(C.aG,r,C.aX,null,10,10)},
$S:111}
B.dGA.prototype={
$0(){return this.a.NQ(this.b)},
$S:0}
B.dGJ.prototype={
$0(){var w=this.a
return V.An(w.f,w.e)},
$S:0}
B.dGz.prototype={
$1(d){var w
if(d.b.b){w=B.auz(d.a)
w=w==null?null:w.a
w=w===this.a.a}else w=!1
return w},
$S:z+0}
B.dGo.prototype={
$1(d){return new B.Nd(this.a,null)},
$S:z+3}
B.dGc.prototype={
$1(d){return d.b},
$S:z+4}
B.dGd.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+4}
B.dGe.prototype={
$2(d,e){return d+e.d},
$S:z+9}
B.dGg.prototype={
$2(d,e){return d+e.f},
$S:z+10}
B.dGh.prototype={
$0(){return this.a.om("recentes")},
$S:0}
B.dGi.prototype={
$0(){return this.a.NQ(this.b)},
$S:0}
B.dGj.prototype={
$1(d){return d.b.c},
$S:z+0}
B.dGk.prototype={
$0(){return this.a.DM(this.b.a)},
$S:0}
B.dGl.prototype={
$1(d){return d.b.d>0},
$S:z+0}
B.dGm.prototype={
$2(d,e){return C.m.ac(e.b.d,d.b.d)},
$S:z+11}
B.dGn.prototype={
$0(){return this.a.DM(this.b.a)},
$S:0}
B.dGf.prototype={
$0(){return this.a.DM(A.n(J.r(this.b,"chave")))},
$S:0}
B.dlN.prototype={
$1(d){var w
if(d.b.b){w=B.auz(d.a)
w=w==null?null:w.a
w=w===this.a.a.c.a}else w=!1
return w},
$S:z+0}
B.dlI.prototype={
$0(){return this.a.CW=B.evh(this.b)},
$S:0}
B.dlH.prototype={
$0(){var w,v,u=this.a,t=this.b
u.ay=t
w=A.ct(this.c,x.N)
for(t=J.dr(t),t=t.gT(t);t.t();){v=t.gC(t)
if(v.b.c)w.E(0,v.a)}u.at=w},
$S:0}
B.dlG.prototype={
$0(){var w,v=this,u=v.a,t=A.c8(u.gk7(),x.N,x.T),s=v.c,r=v.d,q=r==null,p=q?null:r.b
p=p===!0||s>=95
w=q?null:r.c
r=q?null:r.d
if(r==null)r=0
t.n(0,v.b,new H.fD(s,p,w===!0,r))
return u.ay=t},
$S:0}
B.dlE.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.at=q.a.a
w=q.c
v=J.r(p.gk7(),w.gfQ())
u=A.c8(p.gk7(),x.N,x.T)
w=w.gfQ()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.n(0,w,new H.fD(s,r===!0,!q.d,t))
p.ay=u},
$S:0}
B.dlT.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.dlJ.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
C.c.a9(w.r)},
$S:0}
B.dlK.prototype={
$0(){return this.a.y=!0},
$S:0}
B.dlL.prototype={
$0(){var w=this.a,v=this.b
C.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
B.dlM.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
B.dlF.prototype={
$0(){var w=this.a
w.w=this.b
w.zx(!0)},
$S:0}
B.dlD.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=x.p,r=A.a([A.aQ(A.v(u,u,C.h,u,u,new A.t(Aj.dR,u,u,A.q(999),u,u,C.l),u,5,u,u,u,u,u,44),u,u,u),C.J,A.d(t.a,u,u,u,u,u,Ah.cK,u,u,u),C.M,new E.a0u(t.ax,u)],s),q=t.d
if(q.length!==0)C.c.v(r,A.a([C.aa,A.d(q,u,u,u,u,u,A.ae(u,u,v.a.a.c.x,u,u,u,u,u,u,u,u,12.5,u,u,C.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],s))
r.push(C.z)
r.push(new A.bS(1,C.aq,A.dp(A.d(t.b,u,u,u,u,u,F.UZ,u,u,u),u,C.E,u,u,u,u,!1,C.C),u))
q=t.x.length===0
if(q)w=t.e==="vinculante"&&t.f===14
else w=!0
if(w){w=v.a
C.c.v(r,A.a([C.bx,Ab.de(I.a4I,D.fcP,D.etD,new B.dlC(w,t,d),A.c1(w.a.c.x,u,u,u,u,u,u,A4.wh,u,u,new A.bj(A.q(14),C.A),u,u,u))],s))}if(q)t=!(t.e==="vinculante"&&t.f===14)
else t=!1
if(t){t=v.a
q=t.a.c.x.j(0.14)
w=A.q(14)
C.c.v(r,A.a([C.bx,A.v(u,A.G(A.a([A.an(C.d3,t.a.c.x,u,u,u,20),C.ae,D.bbL],s),C.i,u,C.d,C.e,0,u),C.h,u,u,new A.t(q,u,u,w,u,u,C.l),u,u,u,u,C.hz,u,u,u)],s))}return A.cp(!0,new A.B(F.Nt,A.w(r,C.n,u,C.d,C.F,0,C.j),u),C.W,!0)},
$S:59}
B.dlC.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:l=u.b
k=l.e==="vinculante"&&l.f===14
j=u.c
i=A.ag(j,!0).c
i.toString
A.ag(j,!1).cf()
H.jw("sumulas",l.gfQ(),!0,null,null,null)
j=$.cG()
t=l.gfQ()
s=u.a.a.c
r=l.x
r=r.length!==0?r:y.e
q=l.z
if(!(q.length!==0))q=k?D.ceC:C.el
p=l.Q
if(!p.gbA(p))p=k?D.d0T:C.em
o=l.as
o=o.length!==0?o:l.b
n=A.a([],x.s)
m=C.b.p(l.d)
if(m.length!==0)n.push(m)
m=C.b.p(l.c)
if(m.length!==0)n.push(m)
j.kH(A.a([A0.p1(null,null,null,s.x,A1.fi,l.at,C.c.a5(n," \xb7 "),!1,l.b,"S\xfamula",Y.ro,"sumula-audio-"+t,!1,!0,null,null,null,"Audioaula \xb7 "+s.b,p,l.a,q,o,r)],x.I))
w=i.e!=null?2:3
break
case 2:w=4
return A.b(A.xF(i,null,null,null),$async$$0)
case 4:case 3:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:2}
B.dlW.prototype={
$0(){return A.ag(this.a,!1).dd()},
$S:0}
B.dlX.prototype={
$0(){return A.ag(this.a,!1).dd()},
$S:0}
B.dlZ.prototype={
$2(d,e){return C.ae},
$S:11}
B.dlY.prototype={
$2(d,e){var w=null,v=this.a.CW[e],u=v.a,t=u===this.b.a,s=t?v.x.j(0.85):C.y,r=A.q(14),q=A.q(14),p=t?w:new B.dlV(d,v)
return A.b4(!1,C.H,!0,r,A.aG(!1,q,!0,A.v(w,A.w(A.a([A.d(v.b,w,1,C.x,w,w,Al.wr,w,w,w),C.aN,A.d(""+v.f+" s\xfamulas",w,w,w,w,w,A.ae(w,w,C.f.j(0.75),w,w,w,w,w,w,w,w,11.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),C.n,w,C.ap,C.e,0,C.j),C.h,w,w,w,w,w,w,w,C.be,w,w,132),w,!0,w,w,w,w,new A.z("sumulas-audio-colecao-"+u,x.O),w,w,w,w,w,w,p,w,w,w,w,w,w,w),C.h,s,0,w,w,w,w,w,C.T)},
$S:72}
B.dlV.prototype={
$0(){return A.ag(this.a,!1).aYr(A.bm(new B.dlU(this.b),null,x.H))},
$S:0}
B.dlU.prototype={
$1(d){return new B.Nd(this.a,null)},
$S:z+3}
B.dm_.prototype={
$1(d){return this.a.bHT(A.aAv(I.a9N,d))},
$S:3}
B.dm0.prototype={
$0(){var w=this.a
return V.An(w.d,w.f)},
$S:0}
B.dlQ.prototype={
$0(){return this.a.zx(!0)},
$S:0}
B.dlS.prototype={
$2(d,e){return C.Z},
$S:11}
B.dlR.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.b
if(e>=i.length)return I.a2a
w=i[e]
i=this.a
v=J.r(i.gk7(),w.gfQ())
u=A.a([],x.s)
t=w.y
if((t==null?0:t)>0){t.toString
s=C.k.a6(t)
r=C.m.af(s,60)
q=C.m.a3(s,60)
u.push(r===0?""+q+" s \xb7 S\xf3 escutar":""+r+" min "+C.b.aQ(C.m.q(q),2,"0")+" s \xb7 S\xf3 escutar")}t=w.d
if(t.length!==0)u.push(t)
u.push(E.b7M(w.ax).a)
t=v==null
p=t?j:v.a
if((p==null?0:p)>0)u.push(v.b?"Conclu\xedda":""+v.a+"% ouvido")
u.push(w.b)
u=C.c.a5(u," \xb7 ")
p=i.a.c
o=w.gasY()
n=t?j:v.b
t=t?j:v.a
t=(t==null?0:t)>0?v.a/100:j
m=i.ahi(w)
l=w.gfQ()
k=x.O
return M.p9(64,new A.z("sumulas-audio-favorito-"+w.gfQ(),k),new A.z("sumulas-audio-item-"+l,k),n===!0,p.x,o,m,j,new B.dlO(i,w),new B.dlP(i,w),t,j,u,w.a,j)},
$S:369}
B.dlO.prototype={
$0(){return this.a.Ts(this.b)},
$S:0}
B.dlP.prototype={
$0(){var w=this.b,v=this.a
return w.x.length===0?v.bUT(w):v.a5W(w)},
$S:0}
B.dOB.prototype={
$1(d){var w=this
return new B.UH(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+13}
B.cWy.prototype={
$1(d){return C.b.k(B.etG(d.a+" "+d.b),this.a)},
$S:z+14}
B.cWz.prototype={
$0(){return A.ag(this.a,!1).dd()},
$S:0}
B.cWA.prototype={
$1(d){var w=this.a
return w.l(new B.cWq(w,d))},
$S:3}
B.cWq.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cWB.prototype={
$2(d,e){var w,v,u,t=null,s=this.b[e],r=s.d
if(r==null)r=this.a.a.r
w=s.e==null
v=w?C.ba:An.jE
u=w?t:new B.cWp(d,s)
return new A.B(C.bN,M.p9(56,t,t,!1,r,!w,t,s.c,t,u,t,t,s.b,s.a,v),t)},
$S:89}
B.cWp.prototype={
$0(){A.ag(this.a,!1).cf()
this.b.e.$0()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(B,"fd9","eVC",15)
var t
v(t=B.aqK.prototype,"gayl","bhi",1)
u(t,"gamJ","amK",2)
u(t=B.aqc.prototype,"gbsR","ahi",12)
v(t,"gayg","bhf",1)
v(t,"gbUU","bUV",1)
u(t,"gamJ","amK",2)})();(function inheritance(){var w=a.inheritMany
w(A.S,[B.t9,B.qL])
w(A.bA,[B.dTS,B.dVA,B.dGB,B.dGz,B.dGo,B.dGc,B.dGd,B.dGj,B.dGl,B.dlN,B.dlD,B.dlU,B.dm_,B.dOB,B.cWy,B.cWA])
w(A.c3,[B.dWM,B.dGy,B.dGx,B.dGp,B.dGw,B.dGs,B.dGt,B.dGu,B.dGv,B.dGq,B.dGr,B.dGD,B.dGE,B.dGF,B.dGC,B.dGH,B.dGG,B.dGA,B.dGJ,B.dGh,B.dGi,B.dGk,B.dGn,B.dGf,B.dlI,B.dlH,B.dlG,B.dlE,B.dlT,B.dlJ,B.dlK,B.dlL,B.dlM,B.dlF,B.dlC,B.dlW,B.dlX,B.dlV,B.dm0,B.dlQ,B.dlO,B.dlP,B.cWz,B.cWq,B.cWp])
w(A.cj,[B.dPU,B.dGI,B.dGe,B.dGg,B.dGm,B.dlZ,B.dlY,B.dlS,B.dlR,B.cWB])
w(A.R,[B.M7,B.Nd,B.UH])
w(A.Z,[B.aqK,B.aqc,B.b0U])
w(A.T,[B.aTW,B.aNV])})()
A.bk(b.typeUniverse,JSON.parse('{"Nd":{"R":[],"h":[]},"UH":{"R":[],"h":[]},"M7":{"R":[],"h":[]},"aqK":{"Z":["M7"]},"aTW":{"T":[],"h":[]},"aqc":{"Z":["Nd"]},"aNV":{"T":[],"h":[]},"b0U":{"Z":["UH"]}}'))
var y={e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/sumulas/sv-14-droll-barge.mp3",j:"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca",a:"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca,audio_transcricao,audio_roteiro,audio_ideia_central,audio_resumo_cornell,audio_formula,audio_termos"}
var x=(function rtii(){var w=A.D
return{c:w("fl<F?>"),D:w("o<t9>"),W:w("o<F>"),I:w("o<j5>"),t:w("o<Y>"),Y:w("o<eJ>"),E:w("o<L<c>>"),s:w("o<c>"),R:w("o<io>"),p:w("o<h>"),A:w("o<qL>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),w:w("dd"),T:w("fD"),N:w("c"),U:w("pw"),O:w("z<c>"),q:w("fE"),z:w("@"),S:w("p"),h:w("qL?"),u:w("p?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b6H=new A.P(16,0,0,12)
D.fgU=new A.z("sumulas-busca-esqueleto",x.O)
D.b9V=new M.r4(8,D.fgU)
D.ehg=new A.H("Suas metas",null,U.e9,null,null,null,null,null,null,null,null)
D.bar=new A.aN(1,C.O,D.ehg,null)
D.eh5=new A.H("Audioaula desta s\xfamula em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,Ad.ayp,null,null,null,null,null,null,null,null)
D.bbL=new A.aN(1,C.O,D.eh5,null)
D.bgG=new E.Y(0,0,1.08,"A \xc1gora apresenta.",G.c2,null)
D.beF=new E.Y(0,1.08,5.8,"O inqu\xe9rito sigiloso que n\xe3o pode esconder a prova da defesa.",G.b6,null)
D.bhk=new E.Y(0,6.1,9.1,"S\xfamula Vinculante quatorze do Supremo Tribunal Federal.",G.c2,null)
D.bfD=new E.Y(1,9.88,10.66,"Imagine a cena.",G.b6,null)
D.blG=new E.Y(1,11.06,14.7,"O advogado chega \xe0 delegacia para defender o cliente investigado.",F.w,null)
D.bni=new E.Y(1,15.14,16.5,"Ele pede para ver o inqu\xe9rito.",F.w,null)
D.bfz=new E.Y(1,16.96,18.18,"A resposta vem seca.",F.w,null)
D.boH=new E.Y(1,18.66,19.82,"Est\xe1 em sigilo, doutor.",F.w,null)
D.be4=new E.Y(1,20.2,21.16,"N\xe3o pode ver nada.",F.w,null)
D.bo4=new E.Y(1,21.9,25.46,"Essa frase, dita assim, de forma gen\xe9rica, est\xe1 errada.",F.w,null)
D.bgH=new E.Y(1,25.72,30.58,"E \xe9 exatamente esse erro que a S\xfamula Vinculante quatorze corrige.",F.w,null)
D.bkP=new E.Y(2,31.22,32.72,"Primeiro, o texto oficial.",G.b6,null)
D.beW=new E.Y(2,33.54,50.54,"\xc9 direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, j\xe1 documentados em procedimento investigat\xf3rio realizado por \xf3rg\xe3o com compet\xeancia de pol\xedcia judici\xe1ria, digam respeito ao exerc\xedcio do direito de defesa.",Z.jz,null)
D.bmW=new E.Y(2,51.24,54.56,"Guarde tr\xeas palavras, porque a prova mora nelas.",F.w,null)
D.biw=new E.Y(2,55,55.64,"Defensor.",G.eL,null)
D.bjB=new E.Y(2,56.2,57.48,"J\xe1 documentados.",G.eL,null)
D.beP=new E.Y(2,57.86,58.56,"Defesa.",G.eL,null)
D.bpu=new E.Y(3,59.22,61.26,"Segundo, o que a s\xfamula protege.",G.b6,null)
D.bjl=new E.Y(3,61.86,65.44,"Ela protege o direito de defesa de verdade, n\xe3o no papel.",F.w,null)
D.bf0=new E.Y(3,66.04,67.84,"Ningu\xe9m se defende no escuro.",F.w,null)
D.bii=new E.Y(3,68.34,83.92,"Se a pol\xedcia j\xe1 ouviu testemunha, j\xe1 juntou laudo, j\xe1 documentou uma prova contra o investigado, o defensor precisa conhecer esse material para orientar o cliente, pedir dilig\xeancia, impugnar ilegalidade e preparar a estrat\xe9gia.",F.w,null)
D.bnh=new E.Y(3,84.38,89.32,"Sem acesso, a ampla defesa vira frase bonita na Constitui\xe7\xe3o.",F.w,null)
D.biY=new E.Y(4,90,92.46,"Terceiro, o ponto que mais cai em prova.",G.b6,null)
D.bfr=new E.Y(4,93.16,94.28,"J\xe1 documentados.",F.w,null)
D.bjO=new E.Y(4,94.78,97.82,"A s\xfamula n\xe3o entrega o futuro da investiga\xe7\xe3o.",F.w,null)
D.bi8=new E.Y(4,98.38,107.22,"Dilig\xeancia em andamento, ainda n\xe3o documentada, pode continuar sigilosa quando revelar comprometeria a efici\xeancia da apura\xe7\xe3o.",F.w,null)
D.bls=new E.Y(4,107.72,107.98,"Exemplo simples.",F.w,null)
D.bjV=new E.Y(4,108.28,111,"A intercepta\xe7\xe3o autorizada ainda est\xe1 acontecendo.",F.w,null)
D.bll=new E.Y(4,111.48,114.1,"A defesa n\xe3o tem direito de acompanhar ao vivo.",F.w,null)
D.bg2=new E.Y(4,114.62,120.82,"Mas, depois que o resultado entra nos autos e vira elemento documentado, o acesso passa a ser a regra.",F.w,null)
D.beh=new E.Y(5,121.54,124.7,"Quarto, sigilo n\xe3o \xe9 senha para negar tudo.",G.b6,null)
D.blD=new E.Y(5,125.28,132.16,"O inqu\xe9rito pode ser sigiloso para o p\xfablico e, mesmo assim, aberto ao defensor na parte j\xe1 documentada.",F.w,null)
D.bmC=new E.Y(5,132.16,137,"Sigilo protege a investiga\xe7\xe3o de terceiros e das dilig\xeancias futuras.",F.w,null)
D.blr=new E.Y(5,137.38,142.18,"N\xe3o transforma prova j\xe1 juntada em segredo contra o pr\xf3prio investigado.",F.w,null)
D.bnW=new E.Y(5,142.68,148.42,"Na quest\xe3o de prova, desconfie de alternativa que diz sigilo, logo acesso negado.",F.w,null)
D.bgs=new E.Y(5,148.9,150.4,"Quase sempre \xe9 pegadinha.",F.w,null)
D.bi2=new E.Y(6,151.1,153.76,"Quinto, o Estatuto da OAB anda junto.",G.b6,null)
D.bjF=new E.Y(6,154.36,167.5,"O artigo s\xe9timo, inciso quatorze, garante ao advogado examinar autos de flagrante e de investiga\xe7\xf5es de qualquer natureza, findos ou em andamento, podendo copiar pe\xe7as e tomar apontamentos.",F.w,null)
D.bjD=new E.Y(6,168.1,172.96,"Se os autos est\xe3o sujeitos a sigilo, o par\xe1grafo dez exige procura\xe7\xe3o.",F.w,null)
D.bo_=new E.Y(6,173.36,183.64,"E o par\xe1grafo onze permite delimitar s\xf3 os elementos ligados a dilig\xeancias em andamento e ainda n\xe3o documentados, quando houver risco para a apura\xe7\xe3o.",F.w,null)
D.bfq=new E.Y(6,184.14,185.22,"Perceba a harmonia.",F.w,null)
D.bms=new E.Y(6,185.22,190.12,"A lei e a s\xfamula dizem a mesma coisa, com a mesma fronteira.",F.w,null)
D.bla=new E.Y(7,191.4,192.22,"Sexto, exemplo de prova.",G.b6,null)
D.bfS=new E.Y(7,192.9,202.18,"Delegado nega ao advogado, com procura\xe7\xe3o, c\xf3pia de depoimentos e laudos j\xe1 juntados ao inqu\xe9rito sigiloso, alegando apenas o sigilo.",F.w,null)
D.bo8=new E.Y(7,202.8,205.14,"Isso viola a S\xfamula Vinculante quatorze.",F.w,null)
D.boU=new E.Y(7,205.9,206.96,"Agora troque o fato.",F.w,null)
D.blf=new E.Y(7,207.54,213.26,"O advogado quer saber qual ser\xe1 a pr\xf3xima busca e apreens\xe3o, ainda n\xe3o realizada.",F.w,null)
D.bfI=new E.Y(7,213.26,220,"A\xed a negativa \xe9 leg\xedtima, porque n\xe3o existe elemento j\xe1 documentado, existe dilig\xeancia futura.",F.w,null)
D.bn1=new E.Y(8,220.72,223.06,"S\xe9timo, e se negarem mesmo assim.",G.b6,null)
D.bk0=new E.Y(8,223.64,232.02,"A defesa pode buscar o juiz competente e, contra ato que contrarie s\xfamula vinculante, cabe reclama\xe7\xe3o ao Supremo Tribunal Federal.",F.w,null)
D.bhg=new E.Y(8,232.52,244.4,"Negar acesso com inten\xe7\xe3o de prejudicar a defesa ainda pode gerar responsabiliza\xe7\xe3o por abuso de autoridade, nos termos do Estatuto da OAB e da Lei de Abuso de Autoridade.",F.w,null)
D.bkt=new E.Y(8,245.08,249.78,"Em prova, a via cl\xe1ssica cobrada \xe9 a reclama\xe7\xe3o constitucional.",F.w,null)
D.bor=new E.Y(9,250.42,253.02,"Para fechar, a frase que resolve a quest\xe3o.",G.b6,null)
D.bhH=new E.Y(9,253.8,256.56,"Prova j\xe1 documentada, defesa enxerga.",F.w,null)
D.bhF=new E.Y(9,257.08,261.54,"Dilig\xeancia em andamento e n\xe3o documentada, sigilo pode proteger.",G.c2,null)
D.bgb=new E.Y(9,262.04,262.66,"Repita comigo.",G.c2,null)
D.bgv=new E.Y(9,263.28,265.46,"Documentou, abriu para a defesa.",G.c2,null)
D.bjq=new E.Y(9,266.02,269.2,"N\xe3o documentou e est\xe1 em andamento, pode delimitar.",F.w,null)
D.boI=new E.Y(9,269.2,281.72,"Essa \xe9 a S\xfamula Vinculante quatorze, uma das mais cobradas em OAB e concursos, porque junta Constitui\xe7\xe3o, processo penal e prerrogativa da advocacia numa regra s\xf3.",F.w,null)
D.ceC=w([D.bgG,D.beF,D.bhk,D.bfD,D.blG,D.bni,D.bfz,D.boH,D.be4,D.bo4,D.bgH,D.bkP,D.beW,D.bmW,D.biw,D.bjB,D.beP,D.bpu,D.bjl,D.bf0,D.bii,D.bnh,D.biY,D.bfr,D.bjO,D.bi8,D.bls,D.bjV,D.bll,D.bg2,D.beh,D.blD,D.bmC,D.blr,D.bnW,D.bgs,D.bi2,D.bjF,D.bjD,D.bo_,D.bfq,D.bms,D.bla,D.bfS,D.bo8,D.boU,D.blf,D.bfI,D.bn1,D.bk0,D.bhg,D.bkt,D.bor,D.bhH,D.bhF,D.bgb,D.bgv,D.bjq,D.boI],x.t)
D.aR8=new B.t9("vinculantes","Vinculantes","As que obrigam todo o Judici\xe1rio e a Administra\xe7\xe3o","STF",O.agD,64,null,3,C.o,C.ev)
D.aR5=new B.t9("stf","STF","Supremo Tribunal Federal, mat\xe9ria constitucional","STF",O.mF,736,null,2,C.ao,C.eg)
D.aR7=new B.t9("stj","STJ","Superior Tribunal de Justi\xe7a, lei federal","STJ",O.mF,676,null,2,C.bl,C.cb)
D.aR9=new B.t9("tst","TST","Tribunal Superior do Trabalho","TST",O.mF,463,null,1,C.fd,C.il)
D.aR6=new B.t9("tse","TSE","Tribunal Superior Eleitoral","TSE",O.mF,73,null,1,C.k_,C.nP)
D.aRa=new B.t9("stm","STM","Superior Tribunal Militar","STM",O.mF,18,null,1,C.xE,C.P_)
D.Fw=w([D.aR8,D.aR5,D.aR7,D.aR9,D.aR6,D.aRa],x.D)
D.Qz=w([],x.A)
D.cm1=w(["Situa\xe7\xe3o","Defesa acessa?"],x.s)
D.cHM=w(["Prova j\xe1 documentada nos autos","Sim, acesso amplo"],x.s)
D.csu=w(["Dilig\xeancia em andamento, n\xe3o documentada","Pode ficar sigilosa"],x.s)
D.cc8=w(["Resultado da dilig\xeancia juntado aos autos","Sim, virou documentado"],x.s)
D.ctX=w([D.cHM,D.csu,D.cc8],x.E)
D.dXT=new N.pw("A fronteira da SV 14",D.cm1,D.ctX)
D.ceL=w(["Dispositivo","Regra"],x.s)
D.cfj=w(["Inciso XIV","Examinar autos, copiar pe\xe7as e tomar apontamentos"],x.s)
D.ciX=w(["\xa7 10","Autos sigilosos exigem procura\xe7\xe3o"],x.s)
D.cty=w(["\xa7 11","Delimitar s\xf3 dilig\xeancia em andamento n\xe3o documentada"],x.s)
D.cco=w([D.cfj,D.ciX,D.cty],x.E)
D.dXU=new N.pw("Estatuto da OAB, art. 7\xba",D.ceL,D.cco)
D.cWt=w(["Documentou?","Resultado"],x.s)
D.ceP=w(["Documentou","Abriu para a defesa"],x.s)
D.cHt=w(["N\xe3o documentou, em andamento","Pode delimitar"],x.s)
D.cHy=w([D.ceP,D.cHt],x.E)
D.dXS=new N.pw("Para fechar",D.cWt,D.cHy)
D.d0T=new A.dB([4,D.dXT,6,D.dXU,9,D.dXS],A.D("dB<p,pw>"))
D.egq=new A.H("Nenhuma s\xfamula com \xe1udio com esse nome.",null,Am.wy,C.I,null,null,null,null,null,null,null)
D.dkJ=new A.B(Ag.jw,D.egq,null)
D.feo=new A.z("sumulas-audio-esqueleto-lista",x.O)
D.b9Z=new M.r4(8,D.feo)
D.dVV=new L.dk(D.b9Z,null)
D.dVT=new A.iE(F.uG,D.dVV,null)
D.emT=new A.H("S\xfamula n\xe3o encontrada agora.",null,null,null,null,null,null,null,null,null,null)
D.dWw=new A.ew(D.emT,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.erd=new A.H("Audioaula desta s\xfamula ainda em produ\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.dWz=new A.ew(D.erd,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.epX=new A.H("N\xe3o foi poss\xedvel abrir esta s\xfamula agora.",null,null,null,null,null,null,null,null,null,null)
D.dWY=new A.ew(D.epX,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.ejs=new A.H("Cole\xe7\xf5es",null,U.e9,null,null,null,null,null,null,null,null)
D.esz=new A.H("N\xe3o foi poss\xedvel carregar as s\xfamulas.",null,C.bu,null,null,null,null,null,null,null,null)
D.etD=new A.H("Ouvir audioaula",null,Ae.bY,null,null,null,null,null,null,null,null)
D.eyk=new S.oD("Categorias","Vinculantes primeiro, depois por tribunal",C.cn,C.o,null)
D.eym=new S.oD("S\xfamulas com \xe1udio","Toque para ouvir",C.d3,C.o,null)
D.fcP=new A.z("sumulas-audio-ouvir",x.O)
D.fec=new A.z("voltar-topo-sumulas-audio",x.O)
D.fiI=new A.z("sumulas-audio-fechar",x.O)
D.fm8=new A.z("sumulas-audio-busca",x.O)})();(function staticFields(){$.a4O=A.J(x.N,A.D("qL"))
$.esu=A.J(x.N,A.D("a6<qL?>"))})()};
(a=>{a["o4Ea7C25wNVUsJw9M7wdzTmdRmI="]=a.current})($__dart_deferred_initializers__);