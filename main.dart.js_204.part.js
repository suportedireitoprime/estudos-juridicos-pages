((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,K,L,M,C={
jh(d){var x=d==null?null:B.b.p(J.a_(d))
return x==null?"":x},
avq(d){if(!isFinite(d)||d<0)return"--:--"
return""+B.m.af(d,60)+":"+B.b.aQ(B.m.q(B.m.a6(B.m.a3(d,60))),2,"0")},
ePz(d){var x,w,v="imagem_url",u="audio_url",t=J.Q(d),s=A.c7(t.h(d,"slide_index"))
s=s==null?null:B.k.ab(s)
if(s==null)s=0
x=C.jh(t.h(d,v)).length===0?null:C.jh(t.h(d,v))
w=C.jh(t.h(d,u)).length===0?null:C.jh(t.h(d,u))
if(C.jh(t.h(d,"roteiro")).length!==0)C.jh(t.h(d,"roteiro"))
return new C.RF(s,x,w)},
eH9(d){return C.eie(d)},
eie(d){var x=J.Q(d)
C.jh(x.h(d,"id"))
return new C.OC(C.jh(x.h(d,"texto")),C.jh(x.h(d,"created_at")))},
Nw(d){return C.f44(d)},
f44(b3){var x=0,w=A.m(y.I),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Nw=A.i(function(b4,b5){if(b4===1){t.push(b5)
x=u}for(;;)switch(x){case 0:a9=$.b3().b
a9===$&&A.e()
s=a9
a9=s.gaP().e.a
r=a9==null?null:a9.r
x=3
return A.b(s.a1("apresentacoes_narradas").av(0,"id, titulo, descricao, total_slides, livro_tabela, livro_id").a8("id",b3).ej().aB(0,B.ds),$async$Nw)
case 3:d=b5
if(d==null){v=null
x=1
break}x=4
return A.b(s.a1("apresentacao_slides").av(0,"slide_index, imagem_url, audio_url, roteiro").a8("apresentacao_id",b3).AB(0,"slide_index").aB(0,B.ds),$async$Nw)
case 4:a0=b5
q=0
p=!1
o=!1
n=A.a([],y.G)
u=6
x=9
return A.b(s.a1("apresentacao_likes").l0(0,B.k5).a8("apresentacao_id",b3).aB(0,B.bd),$async$Nw)
case 9:q=b5
u=2
x=8
break
case 6:u=5
b0=t.pop()
m=A.a2(b0)
l=A.ak(b0)
x=8
break
case 5:x=2
break
case 8:u=11
x=14
return A.b(s.a1("apresentacao_comentarios").av(0,"id, texto, created_at").a8("apresentacao_id",b3).bi(0,"created_at",!1).c4(100).aB(0,B.bd),$async$Nw)
case 14:k=b5
a9=J.dA(k,y.P)
a2=A.N(a9).i("ab<b7.E,OC>")
a3=A.I(new A.ab(a9,C.f7N(),a2),a2.i("at.E"))
n=a3
u=2
x=13
break
case 11:u=10
b1=t.pop()
j=A.a2(b1)
i=A.ak(b1)
x=13
break
case 10:x=2
break
case 13:x=r!=null?15:16
break
case 15:u=18
x=21
return A.b(s.a1("apresentacao_likes").av(0,"id").a8("apresentacao_id",b3).a8("user_id",r.a).ej(),$async$Nw)
case 21:h=b5
p=h!=null
x=22
return A.b(s.a1("apresentacao_favoritos").av(0,"id").a8("apresentacao_id",b3).a8("user_id",r.a).ej(),$async$Nw)
case 22:g=b5
o=g!=null
u=2
x=20
break
case 18:u=17
b2=t.pop()
f=A.a2(b2)
e=A.ak(b2)
x=20
break
case 17:x=2
break
case 20:case 16:a9=J.Q(d)
C.jh(a9.h(d,"id"))
a2=C.jh(a9.h(d,"titulo"))
if(C.jh(a9.h(d,"descricao")).length!==0)C.jh(a9.h(d,"descricao"))
a9=J.dA(a0,y.P)
a4=A.N(a9).i("ab<b7.E,RF>")
a9=A.I(new A.ab(a9,C.f7O(),a4),a4.i("at.E"))
a4=q
a5=p
a6=o
a7=n
a8=r
v=new C.azp(a2,a9,a4,a5,a6,a7,a8==null?null:a8.a)
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Nw,w)},
eQk(d){return new C.zn(d,null)},
RF:function RF(d,e,f){this.a=d
this.b=e
this.c=f},
OC:function OC(d,e){this.b=d
this.c=e},
azp:function azp(d,e,f,g,h,i,j){var _=this
_.b=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j},
zn:function zn(d,e){this.c=d
this.a=e},
apw:function apw(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.r=_.f=null
_.w=!0
_.x=0
_.at=_.as=_.Q=_.z=_.y=!1
_.ax=0
_.ay=f
_.ch=g
_.CW=h
_.cx=!1
_.c=_.a=null},
cTS:function cTS(d){this.a=d},
cTR:function cTR(d,e){this.a=d
this.b=e},
cTT:function cTT(d){this.a=d},
cTQ:function cTQ(d,e){this.a=d
this.b=e},
cTt:function cTt(d,e){this.a=d
this.b=e},
cTu:function cTu(d){this.a=d},
cTv:function cTv(){},
cTE:function cTE(d,e){this.a=d
this.b=e},
cTF:function cTF(d){this.a=d},
cTG:function cTG(d){this.a=d},
cTD:function cTD(d,e){this.a=d
this.b=e},
cTw:function cTw(d){this.a=d},
cTx:function cTx(d,e){this.a=d
this.b=e},
cTy:function cTy(d){this.a=d},
cTz:function cTz(d){this.a=d},
cTB:function cTB(d){this.a=d},
cTC:function cTC(d){this.a=d},
cTA:function cTA(d,e){this.a=d
this.b=e},
cTs:function cTs(d){this.a=d},
cTr:function cTr(d){this.a=d},
cTp:function cTp(){},
cTo:function cTo(d){this.a=d},
cTq:function cTq(d,e){this.a=d
this.b=e},
cTn:function cTn(){},
cTI:function cTI(d){this.a=d},
cTJ:function cTJ(){},
cTK:function cTK(){},
cTL:function cTL(d){this.a=d},
cTM:function cTM(d){this.a=d},
cTH:function cTH(d){this.a=d},
cTN:function cTN(){},
cTO:function cTO(d){this.a=d},
cTP:function cTP(d){this.a=d}},D,N,F,O,P,Q,E,R,S,G,T,U,V,W,X,H
J=c[1]
A=c[0]
B=c[2]
I=c[601]
K=c[951]
L=c[317]
M=c[683]
C=a.updateHolder(c[49],C)
D=c[1070]
N=c[293]
F=c[255]
O=c[342]
P=c[831]
Q=c[613]
E=c[667]
R=c[1039]
S=c[430]
G=c[573]
T=c[599]
U=c[503]
V=c[1060]
W=c[603]
X=c[602]
H=c[302]
C.RF.prototype={
gnM(){return this.a}}
C.OC.prototype={}
C.azp.prototype={
gaq(){return this.b}}
C.zn.prototype={
J(){var x=A.pP()
return new C.apw(x,new A.cq(B.b_,$.aA()),D.adx,D.cB4,B.a_)}}
C.apw.prototype={
gr_(){var x=this.r
x=x==null?null:x.d
return x==null?D.G3:x},
a2(){var x,w,v=this
v.a7()
x=v.d
w=x.ad
v.f=new A.ea(w,w.$ti.i("ea<1>")).d0(new C.cTS(v))
x.gabz().d0(new C.cTT(v))
v.pd()},
m(){var x=this,w=x.f
if(w!=null)w.V(0)
x.d.m()
w=x.e
w.a4$=$.aA()
w.X$=0
x.a_()},
pd(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$pd=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
q=s.a
x=7
return A.b(C.Nw(q.c),$async$pd)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cTt(s,r))
if(r!=null&&r.d.length!==0){s.afh(0)
s.CV(1)
s.a4g(0)}u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c!=null)s.l(new C.cTu(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$pd,w)},
afh(d){var x,w,v,u,t,s,r=this,q=null
if(r.c==null)return
for(x=[d,d+1],w=x.length,v=0;v<w;++v){u=x[v]
if(u>=0){t=r.r
t=t==null?q:t.d
t=u>=(t==null?D.G3:t).length}else t=!0
if(t)continue
t=r.r
t=t==null?q:t.d
s=(t==null?D.G3:t)[u].b
if(s!=null){t=r.c
t.toString
A.a5z(new A.tE(new A.pg(s,1,q,B.cl),1280,q,!1),t,q).bT(new C.cTv())}}},
CV(d){return this.bHk(d)},
bHk(a0){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$CV=A.i(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:if(r.cx){x=1
break}r.cx=!0
q=A.pP()
u=3
p=B.m.K(a0,0,r.gr_().length-1)
k=y.o
case 6:if(!(j=r.ch.length,j<=p)){x=7
break}i={}
h=r.r
h=h==null?null:h.d
o=(h==null?D.G3:h)[j]
g=i.a=B.a_
n=o.c
x=n!=null?8:9
break
case 8:u=11
x=14
return A.b(q.Bq(A.a([A.ax4(A.di(n,0,null),null,null)],k),null,null,!0).aB(0,B.eI),$async$CV)
case 14:f=a2
i.a=f==null?g:f
u=3
x=13
break
case 11:u=10
d=t.pop()
m=A.a2(d)
l=A.ak(d)
x=13
break
case 10:x=3
break
case 13:case 9:if(r.c==null){s=[1]
x=4
break}new C.cTE(i,r).$0()
r.c.f6()
x=6
break
case 7:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
r.cx=!1
x=15
return A.b(q.m(),$async$CV)
case 15:x=s.pop()
break
case 5:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$CV,w)},
a4g(d){return this.bNx(d)},
bNx(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a4g=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=s.gr_()[d].c
if(o==null){x=1
break}u=4
x=7
return A.b(s.d.Nk(o),$async$a4g)
case 7:u=2
x=6
break
case 4:u=3
n=t.pop()
r=A.a2(n)
q=A.ak(n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a4g,w)},
zC(d,e){return this.bWw(d,e)},
bWw(d,e){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$zC=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:o=r.gr_()[d].c
x=o==null?3:4
break
case 3:x=5
return A.b(r.d.aS(0),$async$zC)
case 5:if(e&&r.c!=null)r.c.a0(y.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("Este slide ainda n\xe3o tem narra\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break
case 4:u=7
r.l(new C.cTF(r))
q=r.d
x=10
return A.b(q.Nk(o),$async$zC)
case 10:x=e?11:12
break
case 11:x=13
return A.b(q.el(0),$async$zC)
case 13:case 12:s.push(9)
x=8
break
case 7:u=6
n=t.pop()
q=r.c
if(q!=null)q.a0(y.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel reproduzir o \xe1udio deste slide",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
s.push(9)
x=8
break
case 6:s=[2]
case 8:u=2
if(r.c!=null)r.l(new C.cTG(r))
x=s.pop()
break
case 9:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$zC,w)},
aH_(d){var x,w=this
if(d<0||d>=w.gr_().length){w.d.dm(0)
return}x=w.y
w.l(new C.cTD(w,d))
w.afh(d)
w.CV(d+1)
w.zC(d,x)},
bpO(){var x=this,w=x.x+1
if(w>=x.gr_().length){if(x.c!=null)x.l(new C.cTw(x))
return}x.l(new C.cTx(x,w))
x.afh(w)
x.CV(w+1)
x.zC(w,!0)},
H9(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$H9=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=u.y?3:4
break
case 3:x=5
return A.b(u.d.dm(0),$async$H9)
case 5:x=1
break
case 4:t=u.d
if(A.eU(t.fr.d)!=null){s=t.k3
s=(s.e.b!==B.bi?s.gB(0):null).a.a===B.mP}else s=!0
x=s?6:8
break
case 6:x=9
return A.b(u.zC(u.x,!0),$async$H9)
case 9:x=7
break
case 8:x=10
return A.b(t.el(0),$async$H9)
case 10:case 7:case 1:return A.k(v,w)}})
return A.l($async$H9,w)},
PP(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$PP=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a0(y.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("Entre para curtir",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b3().b
p===$&&A.e()
r=p
u=4
x=s.as?7:9
break
case 7:x=10
return A.b(r.a1("apresentacao_likes").hv(0).a8("apresentacao_id",s.a.c).a8("user_id",o),$async$PP)
case 10:s.l(new C.cTy(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a1("apresentacao_likes").eP(0,A.a7(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$PP)
case 11:s.l(new C.cTz(s))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a0(y.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel curtir agora.",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$PP,w)},
Qh(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Qh=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a0(y.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("Entre para favoritar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b3().b
p===$&&A.e()
r=p
u=4
x=s.at?7:9
break
case 7:x=10
return A.b(r.a1("apresentacao_favoritos").hv(0).a8("apresentacao_id",s.a.c).a8("user_id",o),$async$Qh)
case 10:s.l(new C.cTB(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a1("apresentacao_favoritos").eP(0,A.a7(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$Qh)
case 11:s.l(new C.cTC(s))
s.c.a0(y.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("Adicionada aos favoritos",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a0(y.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel favoritar agora.",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Qh,w)},
a0A(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m
var $async$a0A=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:n="https://vacatio.com.br/apresentacao/"+t.a.c
v=3
q=$.t0()
p=t.r
p=p==null?null:p.b
if(p==null)p="Apresenta\xe7\xe3o narrada"
x=6
return A.b(q.hF(0,N.tN(null,null,p,n)),$async$a0A)
case 6:v=1
x=5
break
case 3:v=2
m=u.pop()
s=A.a2(m)
r=A.ak(m)
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$a0A,w)},
a1k(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a1k=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o=B.b.p(s.e.a.a)
n=s.r
m=n==null?null:n.x
if(J.am(o)===0){x=1
break}if(m==null){s.c.a0(y.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("Entre para comentar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}u=4
n=$.b3().b
n===$&&A.e()
q=y.N
x=7
return A.b(n.a1("apresentacao_comentarios").eP(0,A.a7(["apresentacao_id",s.a.c,"user_id",m,"texto",o],q,q)).av(0,"id, texto, created_at").Ns(0),$async$a1k)
case 7:r=e
s.l(new C.cTA(s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
s.c.a0(y.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel comentar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a1k,w)},
bdI(){var x=null,w=this.c
w.toString
A.dL(B.y,x,new C.cTs(this),x,w,!0,!0,!0,O.pX,x,x,!1,!1,y.H)},
A(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=4279769113,a3=1000,a4=1e6,a5="sem narra\xe7\xe3o"
if(a0.w)return D.dPo
x=a0.r
if(x==null||a0.gr_().length===0)return A.bE(a1,A.dD(a2),A.aQ(A.w(A.a([D.ei6,B.J,A.cE(B.lP,a1,new C.cTI(a6),A.c1(B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1))],y.p),B.i,a1,B.d,B.F,0,B.j),a1,a1,a1),a1,a1,a1)
w=a0.gr_()
v=a0.x
u=w[v]
w=a0.ch
t=v<w.length?w[v]:B.a_
s=B.c.bZ(w,B.a_,new C.cTJ())
w=a0.ch
v=w.length
r=a0.gr_().length
q=A.bV(w,0,A.cv(a0.x,"count",y.S),A.a3(w).c).bZ(0,B.a_,new C.cTK())
w=t.a
p=B.m.af(w,a3)
o=p>0?B.k.K(B.m.af(a0.CW.a,a3)/p,0,1):0
p=a0.CW.a
n=w>p?new A.aP(w-p):B.a_
m=s.a
l=B.m.af(m,a3)
k=l>0?B.k.K(B.m.af(q.a+p,a3)/l,0,1):(a0.x+1)/a0.gr_().length
p=A.dD(a2)
l=A.d(x.b,a1,1,B.x,a1,a1,K.B1,a1,a1,a1)
j=a0.x
i=a0.gr_().length
h=m>0
if(h){v=v===r?"":"~"
v=" \xb7 "+v+C.avq(B.m.af(m,a4))+" no total"}else v=""
r=y.p
v=A.G(A.a([new A.dQ(new C.cTL(a6),"Voltar",a1),B.U,A.a1(A.w(A.a([l,A.d("Slide "+(j+1)+" de "+i+v,a1,a1,a1,a1,a1,D.J7,a1,a1,a1)],r),B.n,a1,B.d,B.e,0,B.j),1),A.be(a1,a1,a1,a1,D.bwa,a1,a1,new C.cTM(a0),a1,a1,A.ik(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1),"Girar tela",a1)],r),B.i,a1,B.d,B.e,0,a1)
i=A.fL(B.f.j(0.15),A.q(999),a1,a1,6,o,G.x_)
j=A.d("Slide "+(a0.x+1),a1,a1,a1,a1,a1,D.axE,a1,a1,a1)
l=w>0
j=A.w(A.a([i,B.aa,A.G(A.a([j,A.d(l?"-"+C.avq(B.m.af(n.a,a4)):a5,a1,a1,a1,a1,a1,D.axE,a1,a1,a1)],r),B.i,a1,B.ex,B.e,0,a1)],r),B.i,a1,B.d,B.e,0,B.j)
i=a0.Q
g=i?1.5708:0
i=i?0.72:1
f=u.b
if(f!=null){e=a0.x
e=A.dR(A.q(16),A.i0(f,B.v,1280,new C.cTN(),B.cT,!1,a1,a1,a1,a1,a1,B.cl,a1),B.a1,new A.z(e,y.a))
f=e}else f=D.aFD
i=A.a1(A.aQ(new A.B(B.e5,A.lE(B.v,g,A.eW(B.v,new A.fe(f,T.fQ,a1,B.ad,B.ad,A.oN(),A.hW(),a1),a1,i,a1,a1),a1),a1),a1,a1,a1),1)
f=A.fL(B.f.j(0.15),A.q(999),a1,a1,4,k,G.x_)
g=A.d(C.avq(B.m.af(q.a+a0.CW.a,a4)),a1,a1,a1,a1,a1,D.J7,a1,a1,a1)
w=A.d(l?"slide "+C.avq(B.m.af(a0.CW.a,a4))+" / "+C.avq(B.m.af(w,a4)):a5,a1,a1,a1,a1,a1,D.J7,a1,a1,a1)
w=A.G(A.a([g,w,A.d(h?C.avq(B.m.af(m,a4)):"--:--",a1,a1,a1,a1,a1,D.J7,a1,a1,a1)],r),B.i,a1,B.ex,B.e,0,a1)
m=a0.x===0?a1:new C.cTO(a0)
m=A.be(a1,a1,a1,a1,U.a4R,a1,a1,m,a1,a1,A.ik(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wf,a1,a1,a1,a1,a1),"Slide anterior",a1)
l=a0.y
h=l?"Pausar":"Reproduzir"
if(a0.z)l=D.dUS
else{g=A.an(l?B.nM:B.du,a1,a1,a1,a1,28)
l=g}h=F.yt(a1,l,D.fkb,a0.gbgL(),A.ik(a1,B.o,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,D.dUp,a1,a1,a1,a1,a1),h)
l=a0.x===a0.gr_().length-1?a1:new C.cTP(a0)
l=A.G(A.a([m,B.eA,h,B.eA,A.be(a1,a1,a1,a1,V.Pj,a1,a1,l,a1,a1,A.ik(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wf,a1,a1,a1,a1,a1),"Pr\xf3ximo slide",a1)],r),B.i,a1,B.ap,B.e,0,a1)
m=a0.as
h=m?B.dt:B.cj
h=a0.ZR(m,h,a0.gbqF(),""+a0.ax)
m=a0.ZR(!1,B.fU,a0.gbdH(),""+a0.ay.length)
g=a0.ZR(!1,W.mq,a0.gboI(),"Enviar")
e=a0.at
d=e?I.hW:X.jB
return A.bE(a1,p,A.cp(!0,A.w(A.a([new A.B(B.be,v,a1),new A.B(S.ye,j,a1),i,new A.B(B.be,A.w(A.a([f,B.M,w,B.z,l,B.M,A.G(A.a([h,m,g,a0.ZR(e,d,a0.gbuj(),"Salvar")],r),B.i,a1,B.GS,B.e,0,a1)],r),B.i,a1,B.d,B.e,0,B.j),a1)],r),B.i,a1,B.d,B.e,0,B.j),B.W,!0),a1,a1,a1)},
ZR(d,e,f,g){var x=null,w=A.q(12)
return A.aG(!1,w,!0,new A.B(B.fg,A.w(A.a([A.an(e,d?B.o:B.f,x,x,x,24),B.aa,A.d(g,x,x,x,x,x,M.q9,x,x,x)],y.p),B.i,x,B.d,B.F,0,B.j),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x)}}
var z=a.updateTypes(["a6<~>()","~()","jm(A,S,dy?)","RF(U<c,@>)","OC(U<c,@>)"])
C.cTS.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cTR(x,d))
if(d.b===B.mP)x.bpO()},
$S:209}
C.cTR.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.cTT.prototype={
$1(d){var x,w=this.a
if(w.c==null)return
x=d.a
if(new A.aP(x-w.CW.a).U1(0).a<25e4)x=x!==0
else x=!1
if(x)return
w.l(new C.cTQ(w,d))},
$S:5}
C.cTQ.prototype={
$0(){return this.a.CW=this.b},
$S:0}
C.cTt.prototype={
$0(){var x,w,v=null,u=this.a,t=u.r=this.b
u.w=!1
x=t==null
w=x?v:t.f
u.as=w===!0
w=x?v:t.r
u.at=w===!0
w=x?v:t.e
u.ax=w==null?0:w
t=x?v:t.w
u.ay=t==null?D.adx:t},
$S:0}
C.cTu.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cTv.prototype={
$1(d){},
$S:13}
C.cTE.prototype={
$0(){var x=this.b,w=A.I(x.ch,y.d),v=w
J.b6(v,this.a.a)
return x.ch=v},
$S:0}
C.cTF.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cTG.prototype={
$0(){return this.a.z=!1},
$S:0}
C.cTD.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a_},
$S:0}
C.cTw.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cTx.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a_},
$S:0}
C.cTy.prototype={
$0(){var x,w=this.a
w.as=!1
x=w.ax
w.ax=x>0?x-1:0},
$S:0}
C.cTz.prototype={
$0(){var x=this.a
x.as=!0;++x.ax},
$S:0}
C.cTB.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cTC.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cTA.prototype={
$0(){var x=this.a,w=A.a([C.eie(this.b)],y.G)
J.e0(w,x.ay)
x.ay=w
x.e.cn(0,B.bO)},
$S:0}
C.cTs.prototype={
$1(d){return new A.lC(new C.cTr(this.a),null)},
$S:80}
C.cTr.prototype={
$2(d,e){var x,w,v,u=null,t=y.w,s=A.ad(d,B.Y,t).w
t=A.ad(d,B.fp,t).w
x=this.a
w=x.ay.length
v=y.p
return new A.aa(u,s.a.b*0.7,new A.B(new A.P(16,16,16,16+t.f.d),A.w(A.a([D.epj,B.z,A.a1(w===0?D.efC:L.fZ(!0,u,u,new C.cTo(x),w,u,u,u,u,B.C,new C.cTp(),!1),1),B.z,A.G(A.a([A.a1(A.d3(u,B.t,!1,u,!0,B.u,u,A.d5(),x.e,u,u,u,u,u,2,A.eq(u,new A.ce(4,A.q(12),B.KC),u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,B.bQ,"Escreva um coment\xe1rio\u2026",u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),B.E,!0,u,u,!0,u,!1,u,B.aT,u,u,u,u,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.an,u,u,u,u,u,u,u,u,u,u,u,B.bu,!0,B.ah,u,B.b1,u,u,u,u),1),B.N,F.yt(u,D.bvL,u,new C.cTq(x,e),A.ik(u,B.o,u,u,u,u,u,u,u,u,u,u,u,u,E.wf,u,u,u,u,u),"Enviar coment\xe1rio")],v),B.i,u,B.d,B.e,0,u)],v),B.n,u,B.d,B.e,0,B.j),u),u)},
$S:670}
C.cTp.prototype={
$2(d,e){return B.z},
$S:11}
C.cTo.prototype={
$2(d,e){var x=null,w=this.a.ay[e],v=A.em(w.c),u=A.ai(B.a0,1),t=A.q(12),s=y.p,r=A.a([A.d(w.b,x,x,x,x,x,B.l7,x,x,x)],s)
if(v!=null)B.c.v(r,A.a([B.aa,A.d(B.b.aQ(B.m.q(A.dm(v)),2,"0")+"/"+B.b.aQ(B.m.q(A.cK(v)),2,"0")+"/"+A.cP(v),x,x,x,x,x,B.dz,x,x,x)],s))
return A.v(x,A.w(r,B.n,x,B.d,B.e,0,B.j),B.h,x,x,new A.t(x,x,u,t,x,x,B.l),x,x,x,x,B.be,x,x,x)},
$S:112}
C.cTq.prototype={
$0(){var x=0,w=A.m(y.H),v=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.a1k(),$async$$0)
case 2:v.b.$1(new C.cTn())
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:2}
C.cTn.prototype={
$0(){},
$S:0}
C.cTI.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.cTJ.prototype={
$2(d,e){return new A.aP(d.a+e.a)},
$S:576}
C.cTK.prototype={
$2(d,e){return new A.aP(d.a+e.a)},
$S:576}
C.cTL.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.cTM.prototype={
$0(){var x=this.a
return x.l(new C.cTH(x))},
$S:0}
C.cTH.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
C.cTN.prototype={
$3(d,e,f){return D.aFC},
$S:z+2}
C.cTO.prototype={
$0(){var x=this.a
return x.aH_(x.x-1)},
$S:0}
C.cTP.prototype={
$0(){var x=this.a
return x.aH_(x.x+1)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"f7O","ePz",3)
x(C,"f7N","eH9",4)
var v
w(v=C.apw.prototype,"gbgL","H9",0)
w(v,"gbqF","PP",0)
w(v,"gbuj","Qh",0)
w(v,"gboI","a0A",0)
w(v,"gbdH","bdI",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.S,[C.RF,C.OC,C.azp])
w(C.zn,A.R)
w(C.apw,A.Z)
x(A.bA,[C.cTS,C.cTT,C.cTv,C.cTs,C.cTN])
x(A.c3,[C.cTR,C.cTQ,C.cTt,C.cTu,C.cTE,C.cTF,C.cTG,C.cTD,C.cTw,C.cTx,C.cTy,C.cTz,C.cTB,C.cTC,C.cTA,C.cTq,C.cTn,C.cTI,C.cTL,C.cTM,C.cTH,C.cTO,C.cTP])
x(A.cj,[C.cTr,C.cTp,C.cTo,C.cTJ,C.cTK])})()
A.bk(b.typeUniverse,JSON.parse('{"zn":{"R":[],"h":[]},"apw":{"Z":["zn"]}}'))
var y=(function rtii(){var x=A.D
return{d:x("aP"),o:x("o<mh>"),G:x("o<OC>"),p:x("o<h>"),P:x("U<c,@>"),w:x("dd"),N:x("c"),O:x("z<c>"),a:x("z<p>"),q:x("fE"),S:x("p"),I:x("azp?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.a0_=new A.ft(B.qF,!0,null,null)
D.aFC=new H.jm(1.7777777777777777,D.a0_,null)
D.fgh=new A.z("sem-imagem",y.O)
D.aFD=new H.jm(1.7777777777777777,D.a0_,D.fgh)
D.bvL=new A.a8(Q.yN,18,null,null,null,null)
D.bqI=new A.ah(58688,"MaterialIcons",!1)
D.bwa=new A.a8(D.bqI,null,B.f,null,null,null)
D.adx=x([],y.G)
D.cB4=x([],A.D("o<aP>"))
D.G3=x([],A.D("o<RF>"))
D.aSJ=new A.ii(null,null,null,null,null,B.b9,null,null,null,null)
D.ef3=new A.H("Carregando slides\u2026",null,R.aws,null,null,null,null,null,null,null,null)
D.c5x=x([D.aSJ,B.z,D.ef3],y.p)
D.b_T=new A.ei(B.C,B.d,B.F,B.i,null,B.j,null,0,D.c5x,null)
D.aRz=new A.d1(B.v,null,null,D.b_T,null)
D.dPo=new A.ow(null,D.aRz,null,B.L,null,null)
D.dUp=new A.al(64,64)
D.dUS=new A.aa(28,28,B.oL,null)
D.J7=new A.u(!0,B.no,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axE=new A.u(!0,B.m3,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efC=new A.H("Seja o primeiro a comentar.",null,B.fb,null,null,null,null,null,null,null,null)
D.ei6=new A.H("Apresenta\xe7\xe3o indispon\xedvel.",null,B.j8,null,null,null,null,null,null,null,null)
D.epj=new A.H("Coment\xe1rios",null,P.Jj,null,null,null,null,null,null,null,null)
D.fkb=new A.z("apresentacao-play",y.O)})()};
(a=>{a["wblN6esXSoKeNERRH5k2Lfp192A="]=a.current})($__dart_deferred_initializers__);