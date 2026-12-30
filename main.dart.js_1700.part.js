((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,R,S,A2,T,A3,A4,A5,M,U,A6,A7,A8,A9,Aa,V,K,P,Ab,Ac,Ad,E,F,N,Ae,B={
etc(d){var w,v,u,t,s,r=A.a([],x.D)
for(w=0;w<6;++w){v=D.Ft[w]
u=v.d
t=v.e
s=Q.ewp(d,t,u)
if(s!=null)r.push(new B.t4(v.a,v.b,v.c,u,t,s.b,s.a,v.w,v.x,v.y))
else r.push(v)}return r},
rR(d){var w=d==null?null:C.b.p(J.a_(d))
return w==null?"":w},
eXi(d){var w,v,u,t,s,r,q,p,o=null,n=x.f,m=n.b(d)?J.v(d,"frases"):o
if(!x.j.b(m))return C.eu
w=A.a([],x.t)
for(v=J.ag(m);v.t();){u=v.gC(v)
if(n.b(u)){t=J.R(u)
s=t.h(u,"paragrafo")
if(typeof s=="number")s=C.k.aa(s)
else{s=s==null?o:C.b.p(J.a_(s))
s=A.b8(s==null?"":s,o)}if(s==null)s=0
r=A.c6(t.h(u,"inicio"))
if(r==null)r=o
if(r==null)r=0
q=A.c6(t.h(u,"fim"))
if(q==null)q=o
if(q==null)q=0
p=t.h(u,"texto")
p=p==null?o:C.b.p(J.a_(p))
if(p==null)p=""
t=t.h(u,"formato")
t=t==null?o:C.b.p(J.a_(t))
switch(t==null?"":t){case"titulo":t=G.b6
break
case"topico":t=G.eJ
break
case"citacao":t=A0.jz
break
case"destaque":t=G.c1
break
default:t=F.w
break}w.push(new E.Y(s,r,q,p,t,o))}}return w},
f_E(d){var w,v,u,t,s,r,q=x.f,p=q.b(d)?J.v(d,"tabela"):null
if(!q.b(p))return C.ew
q=J.R(p)
w=q.h(p,"paragrafo")
v=typeof w=="number"?C.k.aa(w):A.b8(B.rR(w),null)
if(v==null)v=5
u=new B.dSA()
w=B.rR(q.h(p,"titulo"))
t=u.$1(q.h(p,"cabecalho"))
s=A.a([],x.E)
r=x.j
if(r.b(q.h(p,"linhas")))for(q=J.ag(r.a(q.h(p,"linhas")));q.t();)s.push(u.$1(q.gC(q)))
return A.a6([v,new N.pr(w,t,s)],x.S,x.U)},
eb_(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.ag(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.p(J.a_(u))
w.push(t==null?"":t)}}else w=C.t
return w},
eX_(d){var w,v,u,t="audio_resumo_cornell",s="audio_formula",r="audio_termos",q="explicacao",p=J.R(d),o=B.rR(p.h(d,"audio_ideia_central")),n=x.f,m=n.b(p.h(d,t))?A.bV(n.a(p.h(d,t)),x.N,x.z):C.bN,l=n.b(p.h(d,s))?A.bV(n.a(p.h(d,s)),x.N,x.z):C.bN,k=A.a([],x.R),j=x.j
if(j.b(p.h(d,r)))for(p=J.ag(j.a(p.h(d,r)));p.t();){w=p.gC(p)
if(n.b(w)){j=J.R(w)
v=j.h(w,"termo")
v=v==null?null:C.b.p(J.a_(v))
if(v==null)v=""
j=j.h(w,q)
j=j==null?null:C.b.p(J.a_(j))
k.push(new N.il(v,j==null?"":j))}}u=new N.Ei("",o,"",B.eb_(m.h(0,"perguntas")),B.eb_(m.h(0,"anotacoes")),B.rR(m.h(0,"sintese")),B.rR(l.h(0,"frase")),B.rR(l.h(0,q)),B.eb_(l.h(0,"passos")),k,"","")
return u.gqf()?null:u},
eTr(d){return B.e9h(d)},
e9h(d){var w,v,u,t,s,r,q,p=null,o="audio_transcricao",n=J.R(d),m=B.rR(n.h(d,"tipo")),l=B.rR(n.h(d,"tribunal")),k=n.h(d,"numero"),j=typeof k=="number"?C.k.aa(k):A.b8(B.rR(k),p)
k=n.h(d,"numero_proposta")
w=typeof k=="number"?C.k.aa(k):A.b8(B.rR(k),p)
switch(m){case"vinculante":k=C.b.p("S\xfamula Vinculante "+A.n(j==null?"":j))
break
case"proposta_vinculante":k=C.b.p("PSV "+A.n(w==null?"":w)+", proposta aprovada")
break
default:k=C.b.p("S\xfamula "+A.n(j==null?"":j)+" do "+l)
break}v=B.rR(n.h(d,"enunciado"))
u=B.rR(n.h(d,"situacao"))
t=B.rR(n.h(d,"ramo"))
s=B.rR(n.h(d,"audio_url"))
r=A.c6(n.h(d,"audio_duracao_segundos"))
if(r==null)r=p
q=n.h(d,"peso_cobranca")
q=typeof q=="number"?C.k.aa(q):A.b8(B.rR(q),p)
q=C.m.K(q==null?1:q,1,3)
return new B.Hg(k,v,u,t,m,j,l,w,s,r,B.eXi(n.h(d,o)),B.f_E(n.h(d,o)),B.rR(n.h(d,"audio_roteiro")),B.eX_(d),q)},
eb1(d){var w,v,u,t,s=A.a(d.split("-"),x.s)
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
aug(d){var w,v,u=d.split("-")
if(u.length<3)return null
for(w=0;w<6;++w){v=D.Ft[w]
if(v.d===u[0]&&C.c.k(v.e,u[1]))return v}return null},
b5d(){var w=0,v=A.m(x.u),u,t=2,s=[],r,q,p,o
var $async$b5d=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(Q.dWF(),$async$b5d)
case 3:q=e
p=J.R(q)
if(p.gbF(q)){u=J.k0(p.geD(q),0,new B.dOH())
w=1
break}t=5
p=$.b4().b
p===$&&A.e()
w=8
return A.b(p.a1("sumulas").l_(0,C.kC).ru("audio_url","is",null).WF("audio_url","").aH(0,C.bh),$async$b5d)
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
return A.l($async$b5d,v)},
ePy(){return new B.M3(null)},
dNu(d,e,f,g,h,i,j,k){return A.af(d,!1).al(A.bm(new B.dNz(e,k,g,h,f,i,j),new A.fB("atalho-"+e,null),x.H))},
erE(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=C.nY.h(0,s)
t+=r==null?s:r}return t.charCodeAt(0)==0?t:t},
t4:function t4(d,e,f,g,h,i,j,k,l,m){var _=this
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
dSA:function dSA(){},
Hg:function Hg(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
dOH:function dOH(){},
M3:function M3(d){this.a=d},
aqs:function aqs(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=null
_.ay=g
_.c=_.a=null},
dFw:function dFw(d,e){this.a=d
this.b=e},
dFv:function dFv(d,e,f){this.a=d
this.b=e
this.c=f},
dFn:function dFn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dFu:function dFu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dFq:function dFq(d,e){this.a=d
this.b=e},
dFr:function dFr(d){this.a=d},
dFs:function dFs(d){this.a=d},
dFt:function dFt(d,e){this.a=d
this.b=e},
dFo:function dFo(d,e){this.a=d
this.b=e},
dFp:function dFp(d){this.a=d},
dFz:function dFz(d){this.a=d},
dFB:function dFB(d){this.a=d},
dFC:function dFC(d){this.a=d},
dFD:function dFD(d){this.a=d},
dFA:function dFA(d){this.a=d},
dFF:function dFF(d,e){this.a=d
this.b=e},
dFE:function dFE(d,e){this.a=d
this.b=e},
dFG:function dFG(d,e){this.a=d
this.b=e},
dFy:function dFy(d,e){this.a=d
this.b=e},
dFH:function dFH(d){this.a=d},
dFx:function dFx(d){this.a=d},
dFm:function dFm(d){this.a=d},
dFa:function dFa(){},
dFb:function dFb(){},
dFc:function dFc(){},
dFe:function dFe(){},
dFf:function dFf(d){this.a=d},
dFg:function dFg(d,e){this.a=d
this.b=e},
dFh:function dFh(){},
dFi:function dFi(d,e){this.a=d
this.b=e},
dFj:function dFj(){},
dFk:function dFk(){},
dFl:function dFl(d,e){this.a=d
this.b=e},
dFd:function dFd(d,e){this.a=d
this.b=e},
aTv:function aTv(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
N9:function N9(d,e){this.c=d
this.a=e},
apW:function apW(d,e,f,g,h,i,j){var _=this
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
dla:function dla(d){this.a=d},
dl5:function dl5(d,e){this.a=d
this.b=e},
dl4:function dl4(d,e,f){this.a=d
this.b=e
this.c=f},
dl3:function dl3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dl1:function dl1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dlg:function dlg(d,e){this.a=d
this.b=e},
dl6:function dl6(d){this.a=d},
dl7:function dl7(d){this.a=d},
dl8:function dl8(d,e){this.a=d
this.b=e},
dl9:function dl9(d){this.a=d},
dl2:function dl2(d,e){this.a=d
this.b=e},
dl0:function dl0(d,e){this.a=d
this.b=e},
dl_:function dl_(d,e,f){this.a=d
this.b=e
this.c=f},
dlj:function dlj(d){this.a=d},
dlk:function dlk(d){this.a=d},
dlm:function dlm(){},
dll:function dll(d,e){this.a=d
this.b=e},
dli:function dli(d,e){this.a=d
this.b=e},
dlh:function dlh(d){this.a=d},
dln:function dln(d){this.a=d},
dlo:function dlo(d){this.a=d},
dld:function dld(d){this.a=d},
dlf:function dlf(){},
dle:function dle(d,e){this.a=d
this.b=e},
dlb:function dlb(d,e){this.a=d
this.b=e},
dlc:function dlc(d,e){this.a=d
this.b=e},
aNu:function aNu(d,e,f){this.c=d
this.d=e
this.a=f},
dNz:function dNz(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
UF:function UF(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0q:function b0q(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cVV:function cVV(d){this.a=d},
cVW:function cVW(d){this.a=d},
cVX:function cVX(d){this.a=d},
cVN:function cVN(d,e){this.a=d
this.b=e},
cVY:function cVY(d,e){this.a=d
this.b=e},
cVM:function cVM(d,e){this.a=d
this.b=e}},D,I,Af,Ag,Ah,Ai,Aj,Ak,Al,Am,X,An,Q,O,Ao,Y,L,Z,Ap,A_,W,G,A0,H,Aq,A1,Ar
J=c[1]
A=c[0]
C=c[2]
R=c[273]
S=c[451]
A2=c[878]
T=c[998]
A3=c[230]
A4=c[220]
A5=c[562]
M=c[256]
U=c[265]
A6=c[880]
A7=c[247]
A8=c[264]
A9=c[200]
Aa=c[221]
V=c[976]
K=c[211]
P=c[436]
Ab=c[422]
Ac=c[879]
Ad=c[312]
E=c[151]
F=c[877]
N=c[113]
Ae=c[882]
B=a.updateHolder(c[17],B)
D=c[1009]
I=c[997]
Af=c[433]
Ag=c[308]
Ah=c[828]
Ai=c[446]
Aj=c[438]
Ak=c[456]
Al=c[851]
Am=c[617]
X=c[490]
An=c[845]
Q=c[111]
O=c[841]
Ao=c[701]
Y=c[246]
L=c[282]
Z=c[237]
Ap=c[218]
A_=c[172]
W=c[628]
G=c[885]
A0=c[886]
H=c[222]
Aq=c[376]
A1=c[418]
Ar=c[423]
B.t4.prototype={
gwC(){var w=this.r
return w!=null&&w>0?w:this.f},
gaq(){return this.b}}
B.Hg.prototype={
gfP(){var w=this,v=w.f
if(v==null)v=w.w
return w.r+"-"+w.e+"-"+A.n(v==null?w.a:v)},
ga9G(){var w=this.f
return this.e+"-"+A.n(w==null?this.a:w)},
gasI(){if(this.x.length===0)var w=this.e==="vinculante"&&this.f===14
else w=!0
return w}}
B.M3.prototype={
J(){var w=null
return new B.aqs(new A.cq(C.b_,$.aB()),A.jF(!0,w,!0,!0,w,w,!1),A.iA(0,!0,w,w),D.Ft)}}
B.aqs.prototype={
gamu(){var w=this.x
return w==null?this.x=D.Qy:w},
gk5(){var w=this.z
return w==null?this.z=A.K(x.N,x.T):w},
gahp(){var w=this.Q
return w==null?this.Q=A.ar(x.N):w},
a2(){var w=this
w.a7()
$.cR().ai(0,w.gay5())
w.ax=!0
w.JT()
w.a09()},
a09(){var w=0,v=A.m(x.H),u,t=this,s
var $async$a09=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(Q.dWF(),$async$a09)
case 3:s=e
if(t.c==null||J.bE(s)){w=1
break}t.l(new B.dFw(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a09,v)},
JT(){var w=0,v=A.m(x.H),u=this,t,s
var $async$JT=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(H.rs("sumulas"),$async$JT)
case 2:t=e
w=3
return A.b(E.IQ("sumulas"),$async$JT)
case 3:s=e
if(u.c!=null)u.l(new B.dFv(u,t,s))
return A.k(null,v)}})
return A.l($async$JT,v)},
aCU(d){var w=!0
if(!this.gahp().k(0,d.gfP()))if(!this.gahp().k(0,d.ga9G())){w=J.v(this.gk5(),d.gfP())
w=w==null?null:w.c
w=w===!0}return w},
Tp(d){return this.bgc(d)},
bgc(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$Tp=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s={}
r=u.aCU(d)
q=A.cs(u.gahp(),x.N)
q.H(0,d.ga9G())
p=s
w=2
return A.b(E.Bc("sumulas",d.gfP(),q),$async$Tp)
case 2:t=p.a=f
w=r&&t.k(0,d.gfP())?3:4
break
case 3:p=s
w=5
return A.b(E.Bc("sumulas",d.gfP(),t),$async$Tp)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.dFn(s,u,d,r))
H.jw("sumulas",d.gfP(),!1,null,!r,null)
return A.k(null,v)}})
return A.l($async$Tp,v)},
bgT(){var w,v,u,t,s,r,q,p=this,o=null,n=$.cR(),m=n.gfg()
if(m==null||!C.b.R(m.a,"sumula-audio-"))return
w=C.b.aw(m.a,13)
v=n.at
u=v==null?o:C.m.ag(v.a,1000)
if(u==null)u=0
if(u<=0)return
t=C.m.K(C.k.a6(C.m.ag(n.as.a,1000)/u*100),0,100)
s=J.v(p.gk5(),w)
v=s==null
r=v?o:s.b
q=r===!0||t>=95
if((v?o:s.a)===t){r=(v?o:s.b)!==q
v=r}else v=!0
if(v)if(p.c!=null)p.l(new B.dFu(p,w,t,q,s))
p.bQX()},
aLE(d){var w,v,u,t,s=this,r=$.cR(),q=r.gfg()
if(q==null||!C.b.R(q.a,"sumula-audio-"))return
w=C.b.aw(q.a,13)
v=J.v(s.gk5(),w)
if(v==null)return
u=s.at
t=!1
if(!d)if(s.as===w)if(u!=null)if(r.r)if(Math.abs(v.a-u)<5)t=!(v.b&&u<95)
if(t)return
s.as=w
t=v.a
s.at=t
H.jw("sumulas",w,!1,v.b,null,t)},
bQX(){return this.aLE(!1)},
m(){var w,v=this
v.aLE(!0)
w=v.ax
if(w===!0)$.cR().T(0,v.gay5())
w=v.w
if(w!=null)w.V(0)
w=v.d
w.a4$=$.aB()
w.Y$=0
v.e.m()
v.f.m()
v.a_()},
amt(d){var w,v=this
v.l(new B.dFq(v,d))
w=v.w
if(w!=null)w.V(0)
if(C.b.p(d).length<2){v.l(new B.dFr(v))
return}v.l(new B.dFs(v))
v.w=A.cD(C.er,new B.dFt(v,d))},
Tx(d,e){return this.bVO(d,!0)},
bVN(d){return this.Tx(d,!0)},
bVO(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n
var $async$Tx=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!d.gasI()){w=1
break}H.jw("sumulas",d.gfP(),!0,null,null,null)
s=$.cR()
r=d.gfP()
q=d.x
q=q.length!==0?q:y.e
p=d.as
p=p.length!==0?p:d.b
o=A.a([],x.s)
n=C.b.p(d.d)
if(n.length!==0)o.push(n)
n=C.b.p(d.c)
if(n.length!==0)o.push(n)
s.kG(A.a([R.oX(null,null,null,C.o,S.f8,d.at,C.c.a5(o," \xb7 "),!1,d.b,"S\xfamula",W.pp,"sumula-audio-"+r,!1,!0,null,null,null,"Audioaula \xb7 S\xfamulas",d.Q,d.a,d.z,p,q)],x.I))
s=t.c
w=s!=null?3:4
break
case 3:w=5
return A.b(A.xy(s,null,null,null),$async$Tx)
case 5:case 4:case 1:return A.k(u,v)}})
return A.l($async$Tx,v)},
A(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="sumulas-audio",a0="Buscar n\xfamero, tema ou tribunal",a1=C.b.p(f.r).toLowerCase(),a2=f.ay,a3=A.a3(a2).i("W<1>"),a4=A.I(new A.W(a2,new B.dFz(a1),a3),a3.i("L.E"))
a2=f.f
a3=A8.JR(A7.a5_(new B.dFA(f),new B.dFB(f),new B.dFC(f),new B.dFD(f)),f.d,f.e,a0,"Busca s\xf3 das S\xfamulas, resultado toca play direto",d,C.o,C.xW,"Ou\xe7a cada s\xfamula explicada, da mais importante para a menos cobrada.","assets/images/sumulas-painel.webp",f.gams(),e,!1,"S\xfamulas","em \xe1udio")
w=x.p
v=A.a([],w)
if(a1.length!==0){u=A.a([],w)
t=f.y
if(t===!0)C.c.v(u,A.a([D.b9P,C.Z],w))
if(f.gamu().length!==0){t=A.a([D.ey9,C.z],w)
for(s=f.gamu(),r=s.length,q=x.O,p=x.s,o=x.N,n=x.T,m=0;m<s.length;s.length===r||(0,A.J)(s),++m){l=s[m]
k=A.a([],p)
j=l.d
if(j.length!==0)k.push(j)
k.push(E.b7q(l.ax).a)
j=f.z
if(j==null)j=f.z=A.K(o,n)
j=J.v(j,l.gfP())
j=j==null?e:j.a
if((j==null?0:j)>0){j=f.z
if(j==null)j=f.z=A.K(o,n)
if(J.v(j,l.gfP()).b)j="Conclu\xedda"
else{j=f.z
if(j==null)j=f.z=A.K(o,n)
j=""+J.v(j,l.gfP()).a+"% ouvido"}k.push(j)}k.push(l.b)
k=C.c.a5(k," \xb7 ")
j=B.aug(l.gfP())
j=j==null?e:j.x
if(j==null)j=C.o
if(l.x.length===0)i=l.e==="vinculante"&&l.f===14
else i=!0
h=f.z
if(h==null)h=f.z=A.K(o,n)
h=J.v(h,l.gfP())
h=h==null?e:h.b
g=f.z
if(g==null)g=f.z=A.K(o,n)
g=J.v(g,l.gfP())
g=g==null?e:g.a
if((g==null?0:g)>0){g=f.z
if(g==null)g=f.z=A.K(o,n)
g=J.v(g,l.gfP()).a/100}else g=e
C.c.v(t,A.a([new M.nz(l.a,k,j,i,h===!0,g,new B.dFE(f,l),f.aCU(l),new B.dFF(f,l),e,e,e,new A.z("sumulas-busca-"+l.e+"-"+A.n(l.f),q),new A.z("sumulas-busca-favorito-"+l.gfP(),q),56,e),C.L],w))}t.push(C.a7)
C.c.v(u,t)}t=f.y
if(t!==!0&&f.gamu().length===0&&a4.length===0)u.push(D.dkA)
C.c.v(v,u)}if(a4.length!==0)C.c.v(v,A.a([D.ey7,C.z,A.d8(new B.dFG(f,a4))],w))
return A.bC(e,C.M,new A.aK(C.Q,e,C.X,C.u,A.a([A.bv(!0,e,A.a([a3,new A.B(F.Nj,A.w(v,C.as,e,C.d,C.e,0,C.j),e)],w),a2,e,F.MV,e,e,C.C,!1),Z.HW(d,C.o,320,new B.dFH(f),e,a0,a2)],w),e),e,e,e)},
aBm(d){var w=J.ds(this.gk5())
w=w.ep(w,new B.dFx(d))
return w.gD(w)},
NR(d){return this.bdc(d)},
bdc(d){var w=0,v=A.m(x.H),u=this,t
var $async$NR=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.af(t,!1).al(A.bm(new B.dFm(d),new A.fB("sumulas-audio-"+d.a,null),x.H)),$async$NR)
case 2:u.JT()
return A.k(null,v)}})
return A.l($async$NR,v)},
DJ(d){var w=!0
return this.bVM(d)},
bVM(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$DJ=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=!0
f=A.a(d.split("-"),x.s)
if(f.length<3){w=1
break}q=f[0]
p=f[1]
o=A.b8(C.c.a5(C.c.ft(f,2),"-"),null)
t=4
k=$.b4().b
k===$&&A.e()
n=k.a1("sumulas").aB(0,y.a).ab("tribunal",q).ab("tipo",p)
if(J.D(p,"proposta_vinculante")){k=n
j=o
i=k.ab("numero_proposta",j==null?-1:j)}else{k=n
j=o
i=k.ab("numero",j==null?-1:j)}n=i
w=7
return A.b(n.co(1).aH(0,C.bh),$async$DJ)
case 7:m=a1
if(r.c==null){w=1
break}if(J.bE(m)){r.c.a0(x.q).f.aQ(D.dWt)
w=1
break}l=B.e9h(A.bV(J.eH(m),x.N,x.z))
if(!l.gasI()){r.c.a0(x.q).f.aQ(D.dWw)
w=1
break}w=8
return A.b(r.Tx(l,g),$async$DJ)
case 8:t=2
w=6
break
case 4:t=3
e=s.pop()
k=r.c
if(k!=null)k.a0(x.q).f.aQ(D.dWU)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$DJ,v)},
om(d){return this.bcW(d)},
bcW(a4){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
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
return A.b(B.b5d(),$async$om)
case 9:s=a6
if(t.c==null){w=1
break}r=J.bK(J.hJ(t.gk5()),new B.dFa())
q=r.gD(r)
r=J.bK(J.hJ(t.gk5()),new B.dFb())
p=r.gD(r)
o=J.k0(J.hJ(t.gk5()),0,new B.dFc())
n=C.c.bZ(t.ay,0,new B.dFe())
r=t.c
r.toString
m=s==null?"\xc1udios prontos: contagem indispon\xedvel agora":A.n(s)+" de "+n+" s\xfamulas com audioaula pronta"
l=q===0?"Ou\xe7a uma audioaula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 audioaula ouvida at\xe9 95% ou mais."
l=A.a([new K.eI(m,"O restante entra conforme o \xe1udio for produzido, sem n\xfamero inventado.",C.d2,null,null),new K.eI(""+q+" s\xfamulas conclu\xeddas",l,Ar.hU,null,null),new K.eI(""+p+" em andamento","Continue pelos Recentes.",A1.eL,null,new B.dFf(t)),new K.eI(A.n(o)+" aberturas registradas","Plays das audioaulas salvos na sua conta.",C.dv,null,null)],x.Y)
for(m=t.ay,k=m.length,j=0;j<m.length;m.length===k||(0,A.J)(m),++j){i=m[j]
h=t.aBm(i)
g=i.r
g=g!=null&&g>0?g:i.f
l.push(new K.eI(i.b+" \xb7 "+h+" de "+g+" conclu\xeddas",i.c,i.y,i.x,new B.dFg(t,i)))}w=10
return A.b(B.dNu(r,"sumulas-desempenho",C.o,"Seu avan\xe7o nas S\xfamulas, salvo na sua conta.",C.f6,l,"","Desempenho"),$async$om)
case 10:w=4
break
case 6:r=J.ds(t.gk5())
f=r.ep(r,new B.dFh()).bA(0)
r=t.c
r.toString
m=A.a([],x.Y)
for(l=f.length,j=0;j<f.length;f.length===l||(0,A.J)(f),++j){e=f[j]
k=e.a
h=B.eb1(k)
g=e.b
if(g.b)g="Conclu\xedda"
else{g=g.a
g=g>0?""+g+"% ouvido":"Guardada para ouvir"}k=B.aug(k)
k=k==null?null:k.x
m.push(new K.eI(h,g,C.dt,k,new B.dFi(t,e)))}w=11
return A.b(B.dNu(r,"sumulas-favoritos",C.o,"S\xfamulas que voc\xea guardou, toque para ouvir.",C.cj,m,"Nenhum favorito ainda. Favorite uma s\xfamula e ela aparece aqui.","Favoritos"),$async$om)
case 11:w=4
break
case 7:r=J.ds(t.gk5())
d=r.ep(r,new B.dFj()).bA(0)
C.c.bg(d,new B.dFk())
r=t.c
r.toString
m=A.a([],x.Y)
for(l=A.bX(d,0,A.cv(25,"count",x.S),A.a3(d).c),k=l.$ti,l=new A.ba(l,l.gD(0),k.i("ba<au.E>")),k=k.i("au.E");l.t();){h=l.d
if(h==null)h=k.a(h)
g=h.a
a0=B.eb1(g)
a1=h.b
if(a1.b)a2=" \xb7 conclu\xedda"
else{a2=a1.a
a2=a2>0?" \xb7 "+a2+"% ouvido":""}g=B.aug(g)
g=g==null?null:g.x
m.push(new K.eI(a0,""+a1.d+" aberturas suas"+a2,A1.eL,g,new B.dFl(t,h)))}w=12
return A.b(B.dNu(r,"sumulas-recentes",C.o,"S\xfamulas que voc\xea j\xe1 abriu, toque para continuar.",C.e6,m,"Nada ouvido ainda. Comece por uma categoria.","Recentes"),$async$om)
case 12:w=4
break
case 8:w=13
return A.b(A9.Rv("sumulas"),$async$om)
case 13:a3=a6
r=t.c
if(r==null){w=1
break}m=A.a([],x.Y)
for(l=J.ag(a3);l.t();){k=l.gC(l)
h=J.R(k)
g=B.eb1(A.n(h.h(k,"chave")))
a0=A.n(h.h(k,"aberturas"))
a1=A.n(h.h(k,"pessoas"))
h=B.aug(A.n(h.h(k,"chave")))
h=h==null?null:h.x
m.push(new K.eI(g,a0+" aberturas \xb7 "+a1+" alunos",C.dX,h,new B.dFd(t,k)))}w=14
return A.b(B.dNu(r,"sumulas-em-alta",C.o,"As s\xfamulas mais ouvidas por todos os alunos.",C.dX,m,"Ainda sem s\xfamulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$om)
case 14:w=4
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$om,v)}}
B.aTv.prototype={
A(d){var w,v,u=this,t=null,s=u.c,r=s.gwC()===0?0:C.k.K(u.d/s.gwC(),0,1),q=C.k.a6(r*100),p=A.q(18),o=s.a,n=x.O,m=A.q(18),l=s.x,k=A.a([l.j(0.34),C.y],x.W),j=A.am(s.y,l,t,t,t,30),i=r===0?0.001:r,h=x.p
i=A.F(A.a([j,C.bJ,new A.aa(52,52,new A.aK(C.v,t,C.X,C.u,A.a([A.a7E(C.f.j(0.14),t,new A.z("sumulas-audio-progresso-"+o,n),t,t,t,t,5,i,new A.fk(l,x.c)),A.d(""+q+"%",t,t,t,t,t,C.og,t,t,t)],h),t),t)],h),C.n,t,C.d,C.e,0,t)
j=A.d(s.b,t,1,C.x,t,t,V.awl,t,t,t)
w=s.r
v=""+s.f
w=w==null?v+" s\xfamulas":v+" s\xfamulas \xb7 "+A.n(w)+" com \xe1udio"
return A.b3(!1,C.H,!0,p,A.aG(!1,m,!0,A.u(t,A.w(A.a([i,C.bJ,j,C.cu,A.d(w,t,t,t,t,t,A.ad(t,t,l,t,t,t,t,t,t,t,t,12.5,t,t,C.q,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),C.aN,A.d(""+u.d+" de "+s.gwC()+" conclu\xeddas",t,t,t,t,t,Al.mY,t,t,t)],h),C.n,t,C.d,C.e,0,C.j),C.h,t,t,new A.r(t,t,t,t,t,new A.aY(C.aI,C.b2,C.O,k,t,t),C.l),t,t,t,t,C.b9,t,t,t),t,!0,t,t,t,t,new A.z("sumulas-audio-categoria-"+o,n),t,t,t,t,t,t,u.e,t,t,t,t,t,t,t),C.a1,C.y,0,t,t,t,t,t,C.U)}}
B.N9.prototype={
J(){var w=null,v=A.iA(0,!0,w,w)
return new B.apW(v,new A.cq(C.b_,$.aB()),A.jF(!0,w,!0,!0,w,w,!1),A.a([],x.A),I.Sd,A.ar(x.N),D.Ft)}}
B.apW.prototype={
gk5(){var w=this.ay
return w==null?this.ay=A.K(x.N,x.T):w},
ah7(d){var w=!0
if(!this.at.k(0,d.gfP()))if(!this.at.k(0,d.ga9G())){w=J.v(this.gk5(),d.gfP())
w=w==null?null:w.c
w=w===!0}return w},
ga0z(){var w=J.ds(this.gk5())
w=w.ep(w,new B.dla(this))
return w.gD(w)},
a2(){var w=this
w.a7()
w.d.ai(0,w.gbUe())
$.cR().ai(0,w.gay0())
w.ch=!0
w.P5()
w.a0a()
w.zu(!0)},
a0a(){var w=0,v=A.m(x.H),u,t=this,s
var $async$a0a=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(Q.dWF(),$async$a0a)
case 3:s=e
if(t.c==null||J.bE(s)){w=1
break}t.l(new B.dl5(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a0a,v)},
P5(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$P5=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(E.IQ("sumulas"),$async$P5)
case 3:s=e
w=4
return A.b(H.rs("sumulas"),$async$P5)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.dl4(t,r,s))
case 1:return A.k(u,v)}})
return A.l($async$P5,v)},
bgQ(){var w,v,u,t,s,r=this,q=$.cR(),p=q.gfg()
if(p==null||!C.b.R(p.a,"sumula-audio-"))return
w=C.b.aw(p.a,13)
v=q.at
u=v==null?null:C.m.ag(v.a,1000)
if(u==null)u=0
if(u<=0||r.c==null)return
t=C.m.K(C.k.a6(C.m.ag(q.as.a,1000)/u*100),0,100)
s=J.v(r.gk5(),w)
if((s==null?null:s.a)===t)return
r.l(new B.dl3(r,w,t,s))},
m(){var w=this,v=w.ch
if(v===!0)$.cR().T(0,w.gay0())
v=w.ax
if(v!=null)v.V(0)
v=w.e
v.a4$=$.aB()
v.Y$=0
w.f.m()
w.d.m()
w.a_()},
bUf(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=C.c.gdm(u).at
w.toString
u=C.c.gdm(u).Q
u.toString
if(w>u-600)v.bUg()},
To(d){return this.bg9(d)},
bg9(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$To=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s={}
r=u.ah7(d)
q=A.cs(u.at,x.N)
q.H(0,d.ga9G())
p=s
w=2
return A.b(E.Bc("sumulas",d.gfP(),q),$async$To)
case 2:t=p.a=f
w=r&&t.k(0,d.gfP())?3:4
break
case 3:p=s
w=5
return A.b(E.Bc("sumulas",d.gfP(),t),$async$To)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.dl1(s,u,d,r))
H.jw("sumulas",d.gfP(),!1,null,!r,null)
return A.k(null,v)}})
return A.l($async$To,v)},
bHi(d){var w=this
if(d===w.as)return
w.l(new B.dlg(w,d))
if(d!==I.zN)w.zu(!0)},
zu(d){return this.blW(d)},
bUg(){return this.zu(!1)},
blW(a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$zu=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if(a0)r.l(new B.dl6(r))
else r.l(new B.dl7(r))
t=4
q=r.a.c
h=$.b4().b
h===$&&A.e()
p=h.a1("sumulas").aB(0,y.a).ab("tribunal",q.d)
p=q.e.length===1?p.ab("tipo",C.c.gN(q.e)):p.i0("tipo",q.e)
o=C.b.p(r.w)
if(J.aq(o)!==0){n=A.b8(o,null)
if(n!=null)p=p.jq("numero.eq."+A.n(n)+",numero_proposta.eq."+A.n(n))
else{h=A.V("[%(),*]",!0,!1,!1,!1)
m=C.b.p(A.a5(o,h," "))
if(J.aq(m)!==0)p=p.jq("enunciado.ilike.%"+A.n(m)+"%,ramo.ilike.%"+A.n(m)+"%")}}l=r.r.length
k=r.as===I.anS?J.b8b(p,"peso_cobranca",!1):p
w=7
return A.b(J.eCL(k,"numero",!0,!1).uI(0,"numero_proposta",!0,!1).cO(l,l+50-1).aH(0,C.ds),$async$zu)
case 7:j=a2
h=J.dE(j,x.P)
g=A.M(h).i("ab<b7.E,Hg>")
f=A.I(new A.ab(h,B.faL(),g),g.i("au.E"))
i=f
if(r.c==null){w=1
break}r.l(new B.dl8(r,i))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new B.dl9(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$zu,v)},
amt(d){var w=this.ax
if(w!=null)w.V(0)
this.ax=A.cD(C.er,new B.dl2(this,d))},
a5Q(d){return this.bVC(d)},
bVC(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$a5Q=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:H.jw("sumulas",d.gfP(),!0,null,null,null)
t=$.cR()
s=d.gfP()
r=u.a.c
q=d.as
q=q.length!==0?q:d.b
p=A.a([],x.s)
o=C.b.p(d.d)
if(o.length!==0)p.push(o)
o=C.b.p(d.c)
if(o.length!==0)p.push(o)
t.kG(A.a([R.oX(null,null,null,r.x,S.f8,d.at,C.c.a5(p," \xb7 "),!1,d.b,"S\xfamula",W.pp,"sumula-audio-"+s,!1,!0,null,null,null,"Audioaula \xb7 "+r.b,d.Q,d.a,d.z,q,d.x)],x.I))
t=u.c
w=t!=null?2:3
break
case 2:w=4
return A.b(A.xy(t,null,null,null),$async$a5Q)
case 4:case 3:return A.k(null,v)}})
return A.l($async$a5Q,v)},
bUd(d){var w=null,v=this.c
v.toString
A.dL(A2.nt,w,new B.dl0(this,d),w,v,!0,!0,!1,Ab.dK,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u="Buscar n\xfamero ou tema",t=w.a.c,s=A.ae(d,C.by,x.w).w,r=w.d,q=t.x,p=x.p,o=A.F(A.a([new A.dV(new B.dlj(d),"Voltar",v),A.a1(new U.oy(t.b+" em \xe1udio",t.c,t.y,q,v),1),A.bd(v,C.lb,v,v,Aj.et,v,D.fis,new B.dlk(d),v,v,v,"Fechar",v)],p),C.i,v,C.d,C.e,0,v),n=w.ga0z(),m=t.gwC(),l=t.gwC()===0?0:w.ga0z()/t.gwC(),k=t.gwC()===0?0:C.k.a6(w.ga0z()*100/t.gwC())
return A.bC(v,C.M,new A.aK(C.Q,v,C.X,C.u,A.a([L.oe(v,r,v,v,A.a([new L.dh(new A.B(new A.P(8,s.r.b+8,16,0),o,v),v),new L.dh(new A.B(Aq.ed,Aa.ZZ(new A.z("sumulas-audio-lista-progresso-"+t.a,x.O),q,l,v,k,""+n+" de "+m+" conclu\xeddas nesta categoria"),v),v),new L.dh(new A.B(T.ym,new B.aNu(t,w.ga0z(),v),v),v),new L.dh(new A.B(D.b6z,A.w(A.a([D.eje,C.L,new A.aa(v,76,Ag.fX(!0,v,v,new B.dll(w,t),w.CW.length,v,v,v,v,C.a9,new B.dlm(),!1),v)],p),C.n,v,C.d,C.e,0,C.j),v),v),new L.dh(new A.B(T.ym,M.um(D.flS,v,w.e,q,u,w.f,w.gams(),v),v),v),new L.dh(new A.B(T.ym,new A4.Eo(w.as.b,q,new B.dln(w),I.aae,"sumulas-audio-ordenar",v),v),v),w.bUh()],p)),Z.HW("sumulas-audio-lista",q,180,new B.dlo(w),v,u,r),Ap.a79(D.fe_,q,24,r)],p),v),v,v,v)},
bUh(){var w,v,u,t=this,s=null
if(t.x)return D.dVP
if(t.z)return A_.a_T(A.aR(A.w(A.a([C.EM,C.z,D.esm,C.a7,A.cM(C.cN,s,new B.dld(t),s)],x.p),C.i,s,C.d,C.F,0,C.j),s,s,s),!1)
w=t.r
if(t.as===I.zN){v=A.a3(w).i("W<1>")
w=A.I(new A.W(w,t.gbsn(),v),v.i("L.E"))}v=w.length
if(v===0)return A_.a_T(A.aR(A.d(t.as===I.zN?"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma s\xfamula para ela aparecer aqui.":"Nenhuma s\xfamula encontrada.",s,s,s,s,s,C.bQ,C.I,s,s),s,s,s),!1)
u=t.y?1:0
return new A.iL(F.uE,A3.KN(new B.dle(t,w),v+u,s,new B.dlf()),s)}}
B.aNu.prototype={
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.c,a1=a0.gwC()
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
n=A.F(A.a([D.bal,A.d(""+s+"%",d,d,d,d,d,V.awh,d,d,d)],o),C.i,d,C.d,C.e,0,d)
m=A.a([],o)
for(l=a0.x,k=0;k<w;++k){j=k<u
i=j?l:C.f.j(0.08)
h=k===u
g=h?l:C.f.j(0.18)
f=new A.at(g,h?2:1,C.B,-1)
j=j?V.a4U:d
m.push(A.u(d,j,C.h,d,d,new A.r(i,d,new A.br(f,f,f,f),d,d,d,C.af),d,22,new A.z("sumulas-audio-etapa-meta-"+k,r),d,d,d,d,22))}return A.u(d,A.w(A.a([n,C.z,A.cE(C.aG,m,C.aX,d,6,6),C.z,A.d("Meta "+t+" de "+w+" \xb7 "+e.d+" feitas",d,d,d,d,d,A.ad(d,d,C.f.j(0.75),d,d,d,d,d,d,d,d,13,d,d,d,d,d,!0,d,d,d,d,d,d,d,d),d,d,d)],o),C.n,d,C.d,C.e,0,C.j),C.h,d,d,new A.r(q,d,d,p,d,d,C.l),d,d,new A.z("sumulas-audio-metas-"+a0.a,r),d,C.b9,d,d,d)}}
B.UF.prototype={
J(){return new B.b0q(new A.cq(C.b_,$.aB()))},
gaq(){return this.d}}
B.b0q.prototype={
m(){var w=this.d
w.a4$=$.aB()
w.Y$=0
this.a_()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=B.erE(C.b.p(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=A.a3(k).i("W<1>")
w=A.I(new A.W(k,new B.cVV(l),v),v.i("L.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=A.a([new A.dV(new B.cVW(d),"Voltar",new A.z("voltar-tela-atalho-"+v,u)),C.V,A.am(k.f,k.r,m,m,m,28),C.ag,A.a1(A.d(k.d,m,1,C.x,m,m,C.km,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(A.d(""+w.length+" de "+s,m,m,m,m,m,F.UO,m,m,m))
k=A.F(k,C.i,m,C.d,C.e,0,m)
s=n.a
r=A.d(s.e,m,m,m,m,m,Ac.AL,m,m,m)
q=s.d
p=s.r
p=M.um(new A.z("busca-tela-atalho-"+s.c,u),m,n.d,p,"Buscar em "+q,m,new B.cVX(n),m)
o=w.length
if(o===0){if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+C.b.p(n.e)+'" em '+q+". Limpe a busca para ver tudo."
s=new A.B(P.yr,A.d(s,m,m,m,m,m,A6.Je,C.I,m,m),m)}else s=A.jR(!0,m,m,new B.cVY(n,w),o,m,m,m,P.yq,m,m,C.C)
return A.bC(m,C.M,A.cp(!0,A.aR(new A.b6(C.i7,A.w(A.a([new A.B(P.uF,k,m),new A.B(P.uH,r,m),new A.B(P.uG,p,m),A.a1(s,1)],t),C.n,m,C.d,C.e,0,C.j),m),m,m,m),C.W,!0),m,m,new A.z("tela-atalho-aprenda-audio-"+v,u))}}
var z=a.updateTypes(["C(b1<c,fF>)","~()","~(c)","N9(A)","C(fF)","p(p,yY)","C(t4)","p(p,fF)","p(p,t4)","p(b1<c,fF>,b1<c,fF>)","C(Hg)","UF(A)","C(eI)","Hg(U<c,@>)"])
B.dSA.prototype={
$1(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.ag(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.p(J.a_(u))
w.push(t==null?"":t)}}else w=C.t
return w},
$S:368}
B.dOH.prototype={
$2(d,e){return d+e.d},
$S:z+5}
B.dFw.prototype={
$0(){return this.a.ay=B.etc(this.b)},
$S:0}
B.dFv.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=this.c},
$S:0}
B.dFn.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.Q=q.a.a
w=q.c
v=J.v(p.gk5(),w.gfP())
u=A.ca(p.gk5(),x.N,x.T)
w=w.gfP()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.n(0,w,new H.fF(s,r===!0,!q.d,t))
p.z=u},
$S:0}
B.dFu.prototype={
$0(){var w=this,v=w.a,u=A.ca(v.gk5(),x.N,x.T),t=w.e,s=t==null,r=s?null:t.c
t=s?null:t.d
if(t==null)t=0
u.n(0,w.b,new H.fF(w.c,w.d,r===!0,t))
return v.z=u},
$S:0}
B.dFq.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dFr.prototype={
$0(){var w=this.a
w.x=D.Qy
w.y=!1},
$S:0}
B.dFs.prototype={
$0(){return this.a.y=!0},
$S:0}
B.dFt.prototype={
$0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
m=$.b4().b
m===$&&A.e()
q=m.a1("sumulas").aB(0,y.a).ru("audio_url","is",null).WF("audio_url","")
m=r.b
l=C.b.p(m)
k=A.V("[%(),*]",!0,!1,!1,!1)
p=C.b.p(A.a5(l,k," "))
o=A.b8(p,null)
q=o!=null?q.jq("numero.eq."+A.n(o)+",numero_proposta.eq."+A.n(o)):q.jq("enunciado.ilike.%"+A.n(p)+"%,ramo.ilike.%"+A.n(p)+"%,tribunal.ilike.%"+A.n(p)+"%")
w=7
return A.b(J.b8b(q,"peso_cobranca",!1).co(30).aH(0,C.bh),$async$$0)
case 7:n=e
l=r.a
if(l.c==null||l.r!==m){w=1
break}l.l(new B.dFo(l,n))
t=2
w=6
break
case 4:t=3
i=s.pop()
m=r.a
if(m.c!=null&&m.r===r.b)m.l(new B.dFp(m))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.dFo.prototype={
$0(){var w,v,u,t,s,r=this.a,q=A.a([],x.A)
for(v=J.ag(this.b),u=x.f,t=x.N,s=x.z;v.t();){w=v.gC(v)
J.be(q,B.e9h(A.bV(u.a(w),t,s)))}r.x=q
r.y=!1},
$S:0}
B.dFp.prototype={
$0(){var w=this.a
w.x=D.Qy
w.y=!1},
$S:0}
B.dFz.prototype={
$1(d){var w=this.a
return w.length===0||C.b.k(d.b.toLowerCase(),w)||C.b.k(d.c.toLowerCase(),w)},
$S:z+6}
B.dFB.prototype={
$0(){return this.a.om("alta")},
$S:0}
B.dFC.prototype={
$0(){return this.a.om("favoritos")},
$S:0}
B.dFD.prototype={
$0(){return this.a.om("recentes")},
$S:0}
B.dFA.prototype={
$0(){return this.a.om("desempenho")},
$S:0}
B.dFF.prototype={
$0(){return this.a.Tp(this.b)},
$S:0}
B.dFE.prototype={
$0(){return this.a.bVN(this.b)},
$S:0}
B.dFG.prototype={
$2(d,e){var w,v,u,t,s,r=e.b,q=r>=900?3:2,p=(r-10*(q-1))/q,o=p/(q===2?0.86:1.05)
r=A.a([],x.p)
for(w=this.b,v=w.length,u=this.a,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
r.push(new A.aa(p,o,new B.aTv(s,u.aBm(s),new B.dFy(u,s),null),null))}return A.cE(C.aG,r,C.aX,null,10,10)},
$S:103}
B.dFy.prototype={
$0(){return this.a.NR(this.b)},
$S:0}
B.dFH.prototype={
$0(){var w=this.a
return Y.Ae(w.f,w.e)},
$S:0}
B.dFx.prototype={
$1(d){var w
if(d.b.b){w=B.aug(d.a)
w=w==null?null:w.a
w=w===this.a.a}else w=!1
return w},
$S:z+0}
B.dFm.prototype={
$1(d){return new B.N9(this.a,null)},
$S:z+3}
B.dFa.prototype={
$1(d){return d.b},
$S:z+4}
B.dFb.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+4}
B.dFc.prototype={
$2(d,e){return d+e.d},
$S:z+7}
B.dFe.prototype={
$2(d,e){return d+e.f},
$S:z+8}
B.dFf.prototype={
$0(){return this.a.om("recentes")},
$S:0}
B.dFg.prototype={
$0(){return this.a.NR(this.b)},
$S:0}
B.dFh.prototype={
$1(d){return d.b.c},
$S:z+0}
B.dFi.prototype={
$0(){return this.a.DJ(this.b.a)},
$S:0}
B.dFj.prototype={
$1(d){return d.b.d>0},
$S:z+0}
B.dFk.prototype={
$2(d,e){return C.m.ac(e.b.d,d.b.d)},
$S:z+9}
B.dFl.prototype={
$0(){return this.a.DJ(this.b.a)},
$S:0}
B.dFd.prototype={
$0(){return this.a.DJ(A.n(J.v(this.b,"chave")))},
$S:0}
B.dla.prototype={
$1(d){var w
if(d.b.b){w=B.aug(d.a)
w=w==null?null:w.a
w=w===this.a.a.c.a}else w=!1
return w},
$S:z+0}
B.dl5.prototype={
$0(){return this.a.CW=B.etc(this.b)},
$S:0}
B.dl4.prototype={
$0(){var w,v,u=this.a,t=this.b
u.ay=t
w=A.cs(this.c,x.N)
for(t=J.ds(t),t=t.gU(t);t.t();){v=t.gC(t)
if(v.b.c)w.E(0,v.a)}u.at=w},
$S:0}
B.dl3.prototype={
$0(){var w,v=this,u=v.a,t=A.ca(u.gk5(),x.N,x.T),s=v.c,r=v.d,q=r==null,p=q?null:r.b
p=p===!0||s>=95
w=q?null:r.c
r=q?null:r.d
if(r==null)r=0
t.n(0,v.b,new H.fF(s,p,w===!0,r))
return u.ay=t},
$S:0}
B.dl1.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.at=q.a.a
w=q.c
v=J.v(p.gk5(),w.gfP())
u=A.ca(p.gk5(),x.N,x.T)
w=w.gfP()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.n(0,w,new H.fF(s,r===!0,!q.d,t))
p.ay=u},
$S:0}
B.dlg.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.dl6.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
C.c.a9(w.r)},
$S:0}
B.dl7.prototype={
$0(){return this.a.y=!0},
$S:0}
B.dl8.prototype={
$0(){var w=this.a,v=this.b
C.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
B.dl9.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
B.dl2.prototype={
$0(){var w=this.a
w.w=this.b
w.zu(!0)},
$S:0}
B.dl0.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=x.p,r=A.a([A.aR(A.u(u,u,C.h,u,u,new A.r(Ak.dR,u,u,A.q(999),u,u,C.l),u,5,u,u,u,u,u,44),u,u,u),C.J,A.d(t.a,u,u,u,u,u,Ai.cK,u,u,u),C.L,new E.a0n(t.ax,u)],s),q=t.d
if(q.length!==0)C.c.v(r,A.a([C.aa,A.d(q,u,u,u,u,u,A.ad(u,u,v.a.a.c.x,u,u,u,u,u,u,u,u,12.5,u,u,C.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],s))
r.push(C.z)
r.push(new A.bR(1,C.ap,A.dn(A.d(t.b,u,u,u,u,u,F.UX,u,u,u),u,C.E,u,u,u,u,!1,C.C),u))
q=t.x.length===0
if(q)w=t.e==="vinculante"&&t.f===14
else w=!0
if(w){w=v.a
C.c.v(r,A.a([C.bz,Ad.dd(I.a4G,D.fcC,D.etq,new B.dl_(w,t,d),A.c_(w.a.c.x,u,u,u,u,u,u,A5.wj,u,u,new A.bi(A.q(14),C.A),u,u,u))],s))}if(q)t=!(t.e==="vinculante"&&t.f===14)
else t=!1
if(t){t=v.a
q=t.a.c.x.j(0.14)
w=A.q(14)
C.c.v(r,A.a([C.bz,A.u(u,A.F(A.a([A.am(C.d2,t.a.c.x,u,u,u,20),C.ag,D.bbF],s),C.i,u,C.d,C.e,0,u),C.h,u,u,new A.r(q,u,u,w,u,u,C.l),u,u,u,u,C.hy,u,u,u)],s))}return A.cp(!0,new A.B(F.Nr,A.w(r,C.n,u,C.d,C.F,0,C.j),u),C.W,!0)},
$S:53}
B.dl_.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:l=u.b
k=l.e==="vinculante"&&l.f===14
j=u.c
i=A.af(j,!0).c
i.toString
A.af(j,!1).cd()
H.jw("sumulas",l.gfP(),!0,null,null,null)
j=$.cR()
t=l.gfP()
s=u.a.a.c
r=l.x
r=r.length!==0?r:y.e
q=l.z
if(!(q.length!==0))q=k?D.ces:C.eu
p=l.Q
if(!p.gbF(p))p=k?D.d0J:C.ew
o=l.as
o=o.length!==0?o:l.b
n=A.a([],x.s)
m=C.b.p(l.d)
if(m.length!==0)n.push(m)
m=C.b.p(l.c)
if(m.length!==0)n.push(m)
j.kG(A.a([R.oX(null,null,null,s.x,S.f8,l.at,C.c.a5(n," \xb7 "),!1,l.b,"S\xfamula",W.pp,"sumula-audio-"+t,!1,!0,null,null,null,"Audioaula \xb7 "+s.b,p,l.a,q,o,r)],x.I))
w=i.e!=null?2:3
break
case 2:w=4
return A.b(A.xy(i,null,null,null),$async$$0)
case 4:case 3:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
B.dlj.prototype={
$0(){return A.af(this.a,!1).dd()},
$S:0}
B.dlk.prototype={
$0(){return A.af(this.a,!1).dd()},
$S:0}
B.dlm.prototype={
$2(d,e){return C.ag},
$S:11}
B.dll.prototype={
$2(d,e){var w=null,v=this.a.CW[e],u=v.a,t=u===this.b.a,s=t?v.x.j(0.85):C.y,r=A.q(14),q=A.q(14),p=t?w:new B.dli(d,v)
return A.b3(!1,C.H,!0,r,A.aG(!1,q,!0,A.u(w,A.w(A.a([A.d(v.b,w,1,C.x,w,w,Am.wt,w,w,w),C.aN,A.d(""+v.f+" s\xfamulas",w,w,w,w,w,A.ad(w,w,C.f.j(0.75),w,w,w,w,w,w,w,w,11.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),C.n,w,C.aq,C.e,0,C.j),C.h,w,w,w,w,w,w,w,C.bc,w,w,132),w,!0,w,w,w,w,new A.z("sumulas-audio-colecao-"+u,x.O),w,w,w,w,w,w,p,w,w,w,w,w,w,w),C.h,s,0,w,w,w,w,w,C.U)},
$S:73}
B.dli.prototype={
$0(){return A.af(this.a,!1).aY4(A.bm(new B.dlh(this.b),null,x.H))},
$S:0}
B.dlh.prototype={
$1(d){return new B.N9(this.a,null)},
$S:z+3}
B.dln.prototype={
$1(d){return this.a.bHi(A.aA2(I.a9J,d))},
$S:2}
B.dlo.prototype={
$0(){var w=this.a
return Y.Ae(w.d,w.f)},
$S:0}
B.dld.prototype={
$0(){return this.a.zu(!0)},
$S:0}
B.dlf.prototype={
$2(d,e){return C.Z},
$S:11}
B.dle.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.b
if(e>=i.length)return I.a28
w=i[e]
i=this.a
v=J.v(i.gk5(),w.gfP())
u=A.a([],x.s)
t=w.y
if((t==null?0:t)>0){t.toString
s=C.k.a6(t)
r=C.m.ag(s,60)
q=C.m.a3(s,60)
u.push(r===0?""+q+" s \xb7 S\xf3 escutar":""+r+" min "+C.b.aO(C.m.q(q),2,"0")+" s \xb7 S\xf3 escutar")}t=w.d
if(t.length!==0)u.push(t)
u.push(E.b7q(w.ax).a)
t=v==null
p=t?j:v.a
if((p==null?0:p)>0)u.push(v.b?"Conclu\xedda":""+v.a+"% ouvido")
u.push(w.b)
u=C.c.a5(u," \xb7 ")
p=i.a.c
o=w.gasI()
n=t?j:v.b
t=t?j:v.a
t=(t==null?0:t)>0?v.a/100:j
m=i.ah7(w)
l=w.gfP()
k=x.O
return M.p3(64,new A.z("sumulas-audio-favorito-"+w.gfP(),k),new A.z("sumulas-audio-item-"+l,k),n===!0,p.x,o,m,j,new B.dlb(i,w),new B.dlc(i,w),t,j,u,w.a,j)},
$S:330}
B.dlb.prototype={
$0(){return this.a.To(this.b)},
$S:0}
B.dlc.prototype={
$0(){var w=this.b,v=this.a
return w.x.length===0?v.bUd(w):v.a5Q(w)},
$S:0}
B.dNz.prototype={
$1(d){var w=this
return new B.UF(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+11}
B.cVV.prototype={
$1(d){return C.b.k(B.erE(d.a+" "+d.b),this.a)},
$S:z+12}
B.cVW.prototype={
$0(){return A.af(this.a,!1).dd()},
$S:0}
B.cVX.prototype={
$1(d){var w=this.a
return w.l(new B.cVN(w,d))},
$S:2}
B.cVN.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cVY.prototype={
$2(d,e){var w,v,u,t=null,s=this.b[e],r=s.d
if(r==null)r=this.a.a.r
w=s.e==null
v=w?C.ba:Ao.jE
u=w?t:new B.cVM(d,s)
return new A.B(C.bM,M.p3(56,t,t,!1,r,!w,t,s.c,t,u,t,t,s.b,s.a,v),t)},
$S:90}
B.cVM.prototype={
$0(){A.af(this.a,!1).cd()
this.b.e.$0()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(B,"faL","eTr",13)
var t
v(t=B.aqs.prototype,"gay5","bgT",1)
u(t,"gams","amt",2)
u(t=B.apW.prototype,"gbsn","ah7",10)
v(t,"gay0","bgQ",1)
v(t,"gbUe","bUf",1)
u(t,"gams","amt",2)})();(function inheritance(){var w=a.inheritMany
w(A.T,[B.t4,B.Hg])
w(A.bA,[B.dSA,B.dFz,B.dFx,B.dFm,B.dFa,B.dFb,B.dFh,B.dFj,B.dla,B.dl0,B.dlh,B.dln,B.dNz,B.cVV,B.cVX])
w(A.cn,[B.dOH,B.dFG,B.dFc,B.dFe,B.dFk,B.dlm,B.dll,B.dlf,B.dle,B.cVY])
w(A.Q,[B.M3,B.N9,B.UF])
w(A.Z,[B.aqs,B.apW,B.b0q])
w(A.c7,[B.dFw,B.dFv,B.dFn,B.dFu,B.dFq,B.dFr,B.dFs,B.dFt,B.dFo,B.dFp,B.dFB,B.dFC,B.dFD,B.dFA,B.dFF,B.dFE,B.dFy,B.dFH,B.dFf,B.dFg,B.dFi,B.dFl,B.dFd,B.dl5,B.dl4,B.dl3,B.dl1,B.dlg,B.dl6,B.dl7,B.dl8,B.dl9,B.dl2,B.dl_,B.dlj,B.dlk,B.dli,B.dlo,B.dld,B.dlb,B.dlc,B.cVW,B.cVN,B.cVM])
w(A.S,[B.aTv,B.aNu])})()
A.bl(b.typeUniverse,JSON.parse('{"N9":{"Q":[],"h":[]},"UF":{"Q":[],"h":[]},"M3":{"Q":[],"h":[]},"aqs":{"Z":["M3"]},"aTv":{"S":[],"h":[]},"apW":{"Z":["N9"]},"aNu":{"S":[],"h":[]},"b0q":{"Z":["UF"]}}'))
var y={e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/sumulas/sv-14-droll-barge.mp3",a:"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca,audio_transcricao,audio_roteiro,audio_ideia_central,audio_resumo_cornell,audio_formula,audio_termos"}
var x=(function rtii(){var w=A.G
return{c:w("fk<E?>"),D:w("o<t4>"),W:w("o<E>"),I:w("o<jm>"),t:w("o<Y>"),Y:w("o<eI>"),E:w("o<N<c>>"),s:w("o<c>"),R:w("o<il>"),p:w("o<h>"),A:w("o<Hg>"),j:w("N<@>"),P:w("U<c,@>"),f:w("U<@,@>"),w:w("dc"),T:w("fF"),N:w("c"),U:w("pr"),O:w("z<c>"),q:w("fC"),z:w("@"),S:w("p"),u:w("p?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b6z=new A.P(16,0,0,12)
D.fgG=new A.z("sumulas-busca-esqueleto",x.O)
D.b9P=new M.td(8,D.fgG)
D.eh1=new A.H("Suas metas",null,X.e9,null,null,null,null,null,null,null,null)
D.bal=new A.aN(1,C.P,D.eh1,null)
D.egR=new A.H("Audioaula desta s\xfamula em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,Ae.ayj,null,null,null,null,null,null,null,null)
D.bbF=new A.aN(1,C.P,D.egR,null)
D.bgA=new E.Y(0,0,1.08,"A \xc1gora apresenta.",G.c1,null)
D.bez=new E.Y(0,1.08,5.8,"O inqu\xe9rito sigiloso que n\xe3o pode esconder a prova da defesa.",G.b6,null)
D.bhe=new E.Y(0,6.1,9.1,"S\xfamula Vinculante quatorze do Supremo Tribunal Federal.",G.c1,null)
D.bfx=new E.Y(1,9.88,10.66,"Imagine a cena.",G.b6,null)
D.blA=new E.Y(1,11.06,14.7,"O advogado chega \xe0 delegacia para defender o cliente investigado.",F.w,null)
D.bnc=new E.Y(1,15.14,16.5,"Ele pede para ver o inqu\xe9rito.",F.w,null)
D.bft=new E.Y(1,16.96,18.18,"A resposta vem seca.",F.w,null)
D.boB=new E.Y(1,18.66,19.82,"Est\xe1 em sigilo, doutor.",F.w,null)
D.bdZ=new E.Y(1,20.2,21.16,"N\xe3o pode ver nada.",F.w,null)
D.bnZ=new E.Y(1,21.9,25.46,"Essa frase, dita assim, de forma gen\xe9rica, est\xe1 errada.",F.w,null)
D.bgB=new E.Y(1,25.72,30.58,"E \xe9 exatamente esse erro que a S\xfamula Vinculante quatorze corrige.",F.w,null)
D.bkJ=new E.Y(2,31.22,32.72,"Primeiro, o texto oficial.",G.b6,null)
D.beQ=new E.Y(2,33.54,50.54,"\xc9 direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, j\xe1 documentados em procedimento investigat\xf3rio realizado por \xf3rg\xe3o com compet\xeancia de pol\xedcia judici\xe1ria, digam respeito ao exerc\xedcio do direito de defesa.",A0.jz,null)
D.bmQ=new E.Y(2,51.24,54.56,"Guarde tr\xeas palavras, porque a prova mora nelas.",F.w,null)
D.biq=new E.Y(2,55,55.64,"Defensor.",G.eJ,null)
D.bjv=new E.Y(2,56.2,57.48,"J\xe1 documentados.",G.eJ,null)
D.beJ=new E.Y(2,57.86,58.56,"Defesa.",G.eJ,null)
D.bpo=new E.Y(3,59.22,61.26,"Segundo, o que a s\xfamula protege.",G.b6,null)
D.bjf=new E.Y(3,61.86,65.44,"Ela protege o direito de defesa de verdade, n\xe3o no papel.",F.w,null)
D.beV=new E.Y(3,66.04,67.84,"Ningu\xe9m se defende no escuro.",F.w,null)
D.bic=new E.Y(3,68.34,83.92,"Se a pol\xedcia j\xe1 ouviu testemunha, j\xe1 juntou laudo, j\xe1 documentou uma prova contra o investigado, o defensor precisa conhecer esse material para orientar o cliente, pedir dilig\xeancia, impugnar ilegalidade e preparar a estrat\xe9gia.",F.w,null)
D.bnb=new E.Y(3,84.38,89.32,"Sem acesso, a ampla defesa vira frase bonita na Constitui\xe7\xe3o.",F.w,null)
D.biS=new E.Y(4,90,92.46,"Terceiro, o ponto que mais cai em prova.",G.b6,null)
D.bfl=new E.Y(4,93.16,94.28,"J\xe1 documentados.",F.w,null)
D.bjI=new E.Y(4,94.78,97.82,"A s\xfamula n\xe3o entrega o futuro da investiga\xe7\xe3o.",F.w,null)
D.bi2=new E.Y(4,98.38,107.22,"Dilig\xeancia em andamento, ainda n\xe3o documentada, pode continuar sigilosa quando revelar comprometeria a efici\xeancia da apura\xe7\xe3o.",F.w,null)
D.blm=new E.Y(4,107.72,107.98,"Exemplo simples.",F.w,null)
D.bjP=new E.Y(4,108.28,111,"A intercepta\xe7\xe3o autorizada ainda est\xe1 acontecendo.",F.w,null)
D.blf=new E.Y(4,111.48,114.1,"A defesa n\xe3o tem direito de acompanhar ao vivo.",F.w,null)
D.bfX=new E.Y(4,114.62,120.82,"Mas, depois que o resultado entra nos autos e vira elemento documentado, o acesso passa a ser a regra.",F.w,null)
D.beb=new E.Y(5,121.54,124.7,"Quarto, sigilo n\xe3o \xe9 senha para negar tudo.",G.b6,null)
D.blx=new E.Y(5,125.28,132.16,"O inqu\xe9rito pode ser sigiloso para o p\xfablico e, mesmo assim, aberto ao defensor na parte j\xe1 documentada.",F.w,null)
D.bmw=new E.Y(5,132.16,137,"Sigilo protege a investiga\xe7\xe3o de terceiros e das dilig\xeancias futuras.",F.w,null)
D.bll=new E.Y(5,137.38,142.18,"N\xe3o transforma prova j\xe1 juntada em segredo contra o pr\xf3prio investigado.",F.w,null)
D.bnQ=new E.Y(5,142.68,148.42,"Na quest\xe3o de prova, desconfie de alternativa que diz sigilo, logo acesso negado.",F.w,null)
D.bgm=new E.Y(5,148.9,150.4,"Quase sempre \xe9 pegadinha.",F.w,null)
D.bhX=new E.Y(6,151.1,153.76,"Quinto, o Estatuto da OAB anda junto.",G.b6,null)
D.bjz=new E.Y(6,154.36,167.5,"O artigo s\xe9timo, inciso quatorze, garante ao advogado examinar autos de flagrante e de investiga\xe7\xf5es de qualquer natureza, findos ou em andamento, podendo copiar pe\xe7as e tomar apontamentos.",F.w,null)
D.bjx=new E.Y(6,168.1,172.96,"Se os autos est\xe3o sujeitos a sigilo, o par\xe1grafo dez exige procura\xe7\xe3o.",F.w,null)
D.bnU=new E.Y(6,173.36,183.64,"E o par\xe1grafo onze permite delimitar s\xf3 os elementos ligados a dilig\xeancias em andamento e ainda n\xe3o documentados, quando houver risco para a apura\xe7\xe3o.",F.w,null)
D.bfk=new E.Y(6,184.14,185.22,"Perceba a harmonia.",F.w,null)
D.bmm=new E.Y(6,185.22,190.12,"A lei e a s\xfamula dizem a mesma coisa, com a mesma fronteira.",F.w,null)
D.bl4=new E.Y(7,191.4,192.22,"Sexto, exemplo de prova.",G.b6,null)
D.bfM=new E.Y(7,192.9,202.18,"Delegado nega ao advogado, com procura\xe7\xe3o, c\xf3pia de depoimentos e laudos j\xe1 juntados ao inqu\xe9rito sigiloso, alegando apenas o sigilo.",F.w,null)
D.bo2=new E.Y(7,202.8,205.14,"Isso viola a S\xfamula Vinculante quatorze.",F.w,null)
D.boO=new E.Y(7,205.9,206.96,"Agora troque o fato.",F.w,null)
D.bl9=new E.Y(7,207.54,213.26,"O advogado quer saber qual ser\xe1 a pr\xf3xima busca e apreens\xe3o, ainda n\xe3o realizada.",F.w,null)
D.bfC=new E.Y(7,213.26,220,"A\xed a negativa \xe9 leg\xedtima, porque n\xe3o existe elemento j\xe1 documentado, existe dilig\xeancia futura.",F.w,null)
D.bmW=new E.Y(8,220.72,223.06,"S\xe9timo, e se negarem mesmo assim.",G.b6,null)
D.bjV=new E.Y(8,223.64,232.02,"A defesa pode buscar o juiz competente e, contra ato que contrarie s\xfamula vinculante, cabe reclama\xe7\xe3o ao Supremo Tribunal Federal.",F.w,null)
D.bha=new E.Y(8,232.52,244.4,"Negar acesso com inten\xe7\xe3o de prejudicar a defesa ainda pode gerar responsabiliza\xe7\xe3o por abuso de autoridade, nos termos do Estatuto da OAB e da Lei de Abuso de Autoridade.",F.w,null)
D.bkn=new E.Y(8,245.08,249.78,"Em prova, a via cl\xe1ssica cobrada \xe9 a reclama\xe7\xe3o constitucional.",F.w,null)
D.bol=new E.Y(9,250.42,253.02,"Para fechar, a frase que resolve a quest\xe3o.",G.b6,null)
D.bhB=new E.Y(9,253.8,256.56,"Prova j\xe1 documentada, defesa enxerga.",F.w,null)
D.bhz=new E.Y(9,257.08,261.54,"Dilig\xeancia em andamento e n\xe3o documentada, sigilo pode proteger.",G.c1,null)
D.bg5=new E.Y(9,262.04,262.66,"Repita comigo.",G.c1,null)
D.bgp=new E.Y(9,263.28,265.46,"Documentou, abriu para a defesa.",G.c1,null)
D.bjk=new E.Y(9,266.02,269.2,"N\xe3o documentou e est\xe1 em andamento, pode delimitar.",F.w,null)
D.boC=new E.Y(9,269.2,281.72,"Essa \xe9 a S\xfamula Vinculante quatorze, uma das mais cobradas em OAB e concursos, porque junta Constitui\xe7\xe3o, processo penal e prerrogativa da advocacia numa regra s\xf3.",F.w,null)
D.ces=w([D.bgA,D.bez,D.bhe,D.bfx,D.blA,D.bnc,D.bft,D.boB,D.bdZ,D.bnZ,D.bgB,D.bkJ,D.beQ,D.bmQ,D.biq,D.bjv,D.beJ,D.bpo,D.bjf,D.beV,D.bic,D.bnb,D.biS,D.bfl,D.bjI,D.bi2,D.blm,D.bjP,D.blf,D.bfX,D.beb,D.blx,D.bmw,D.bll,D.bnQ,D.bgm,D.bhX,D.bjz,D.bjx,D.bnU,D.bfk,D.bmm,D.bl4,D.bfM,D.bo2,D.boO,D.bl9,D.bfC,D.bmW,D.bjV,D.bha,D.bkn,D.bol,D.bhB,D.bhz,D.bg5,D.bgp,D.bjk,D.boC],x.t)
D.aR0=new B.t4("vinculantes","Vinculantes","As que obrigam todo o Judici\xe1rio e a Administra\xe7\xe3o","STF",O.agz,64,null,3,C.o,C.es)
D.aQY=new B.t4("stf","STF","Supremo Tribunal Federal, mat\xe9ria constitucional","STF",O.mH,736,null,2,C.ao,C.eg)
D.aR_=new B.t4("stj","STJ","Superior Tribunal de Justi\xe7a, lei federal","STJ",O.mH,676,null,2,C.bk,C.cb)
D.aR1=new B.t4("tst","TST","Tribunal Superior do Trabalho","TST",O.mH,463,null,1,C.fe,C.il)
D.aQZ=new B.t4("tse","TSE","Tribunal Superior Eleitoral","TSE",O.mH,73,null,1,C.jZ,C.nP)
D.aR2=new B.t4("stm","STM","Superior Tribunal Militar","STM",O.mH,18,null,1,C.xG,C.OZ)
D.Ft=w([D.aR0,D.aQY,D.aR_,D.aR1,D.aQZ,D.aR2],x.D)
D.Qy=w([],x.A)
D.clR=w(["Situa\xe7\xe3o","Defesa acessa?"],x.s)
D.cHD=w(["Prova j\xe1 documentada nos autos","Sim, acesso amplo"],x.s)
D.csj=w(["Dilig\xeancia em andamento, n\xe3o documentada","Pode ficar sigilosa"],x.s)
D.cbZ=w(["Resultado da dilig\xeancia juntado aos autos","Sim, virou documentado"],x.s)
D.ctM=w([D.cHD,D.csj,D.cbZ],x.E)
D.dXP=new N.pr("A fronteira da SV 14",D.clR,D.ctM)
D.ceB=w(["Dispositivo","Regra"],x.s)
D.cf9=w(["Inciso XIV","Examinar autos, copiar pe\xe7as e tomar apontamentos"],x.s)
D.ciM=w(["\xa7 10","Autos sigilosos exigem procura\xe7\xe3o"],x.s)
D.ctn=w(["\xa7 11","Delimitar s\xf3 dilig\xeancia em andamento n\xe3o documentada"],x.s)
D.cce=w([D.cf9,D.ciM,D.ctn],x.E)
D.dXQ=new N.pr("Estatuto da OAB, art. 7\xba",D.ceB,D.cce)
D.cWj=w(["Documentou?","Resultado"],x.s)
D.ceF=w(["Documentou","Abriu para a defesa"],x.s)
D.cHk=w(["N\xe3o documentou, em andamento","Pode delimitar"],x.s)
D.cHp=w([D.ceF,D.cHk],x.E)
D.dXO=new N.pr("Para fechar",D.cWj,D.cHp)
D.d0J=new A.dy([4,D.dXP,6,D.dXQ,9,D.dXO],A.G("dy<p,pr>"))
D.egc=new A.H("Nenhuma s\xfamula com \xe1udio com esse nome.",null,An.wA,C.I,null,null,null,null,null,null,null)
D.dkA=new A.B(Ah.jv,D.egc,null)
D.feb=new A.z("sumulas-audio-esqueleto-lista",x.O)
D.b9T=new M.td(8,D.feb)
D.dVR=new L.dh(D.b9T,null)
D.dVP=new A.iL(F.uE,D.dVR,null)
D.emD=new A.H("S\xfamula n\xe3o encontrada agora.",null,null,null,null,null,null,null,null,null,null)
D.dWt=new A.eu(D.emD,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.eqY=new A.H("Audioaula desta s\xfamula ainda em produ\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.dWw=new A.eu(D.eqY,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.epI=new A.H("N\xe3o foi poss\xedvel abrir esta s\xfamula agora.",null,null,null,null,null,null,null,null,null,null)
D.dWU=new A.eu(D.epI,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.eje=new A.H("Cole\xe7\xf5es",null,X.e9,null,null,null,null,null,null,null,null)
D.esm=new A.H("N\xe3o foi poss\xedvel carregar as s\xfamulas.",null,C.bu,null,null,null,null,null,null,null,null)
D.etq=new A.H("Ouvir audioaula",null,Af.bY,null,null,null,null,null,null,null,null)
D.ey7=new U.oy("Categorias","Vinculantes primeiro, depois por tribunal",C.cn,C.o,null)
D.ey9=new U.oy("S\xfamulas com \xe1udio","Toque para ouvir",C.d2,C.o,null)
D.fcC=new A.z("sumulas-audio-ouvir",x.O)
D.fe_=new A.z("voltar-topo-sumulas-audio",x.O)
D.fis=new A.z("sumulas-audio-fechar",x.O)
D.flS=new A.z("sumulas-audio-busca",x.O)})()};
(a=>{a["C607ZwOOAOTUW17ozh3pmM3Ou8Y="]=a.current})($__dart_deferred_initializers__);