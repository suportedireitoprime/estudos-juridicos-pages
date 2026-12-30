((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,K,L,M,C={
je(d){var x=d==null?null:B.b.p(J.a_(d))
return x==null?"":x},
av3(d){if(!isFinite(d)||d<0)return"--:--"
return""+B.m.ag(d,60)+":"+B.b.aO(B.m.q(B.m.a6(B.m.a3(d,60))),2,"0")},
eNp(d){var x,w,v="imagem_url",u="audio_url",t=J.R(d),s=A.c6(t.h(d,"slide_index"))
s=s==null?null:B.k.aa(s)
if(s==null)s=0
x=C.je(t.h(d,v)).length===0?null:C.je(t.h(d,v))
w=C.je(t.h(d,u)).length===0?null:C.je(t.h(d,u))
if(C.je(t.h(d,"roteiro")).length!==0)C.je(t.h(d,"roteiro"))
return new C.RD(s,x,w)},
eEZ(d){return C.egv(d)},
egv(d){var x=J.R(d)
C.je(x.h(d,"id"))
return new C.OB(C.je(x.h(d,"texto")),C.je(x.h(d,"created_at")))},
Nt(d){return C.f1K(d)},
f1K(b3){var x=0,w=A.m(y.I),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Nt=A.i(function(b4,b5){if(b4===1){t.push(b5)
x=u}for(;;)switch(x){case 0:a9=$.b4().b
a9===$&&A.e()
s=a9
a9=s.gaP().e.a
r=a9==null?null:a9.r
x=3
return A.b(s.a1("apresentacoes_narradas").aB(0,"id, titulo, descricao, total_slides, livro_tabela, livro_id").ab("id",b3).ew().aH(0,B.ds),$async$Nt)
case 3:d=b5
if(d==null){v=null
x=1
break}x=4
return A.b(s.a1("apresentacao_slides").aB(0,"slide_index, imagem_url, audio_url, roteiro").ab("apresentacao_id",b3).uH(0,"slide_index").aH(0,B.ds),$async$Nt)
case 4:a0=b5
q=0
p=!1
o=!1
n=A.a([],y.G)
u=6
x=9
return A.b(s.a1("apresentacao_likes").l_(0,B.kC).ab("apresentacao_id",b3).aH(0,B.bh),$async$Nt)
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
return A.b(s.a1("apresentacao_comentarios").aB(0,"id, texto, created_at").ab("apresentacao_id",b3).bi(0,"created_at",!1).aH(0,B.bh),$async$Nt)
case 14:k=b5
a9=J.dE(k,y.P)
a2=A.M(a9).i("ab<b7.E,OB>")
a3=A.I(new A.ab(a9,C.f5p(),a2),a2.i("au.E"))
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
return A.b(s.a1("apresentacao_likes").aB(0,"id").ab("apresentacao_id",b3).ab("user_id",r.a).ew(),$async$Nt)
case 21:h=b5
p=h!=null
x=22
return A.b(s.a1("apresentacao_favoritos").aB(0,"id").ab("apresentacao_id",b3).ab("user_id",r.a).ew(),$async$Nt)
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
case 20:case 16:a9=J.R(d)
C.je(a9.h(d,"id"))
a2=C.je(a9.h(d,"titulo"))
if(C.je(a9.h(d,"descricao")).length!==0)C.je(a9.h(d,"descricao"))
a9=J.dE(a0,y.P)
a4=A.M(a9).i("ab<b7.E,RD>")
a9=A.I(new A.ab(a9,C.f5q(),a4),a4.i("au.E"))
a4=q
a5=p
a6=o
a7=n
a8=r
v=new C.ayX(a2,a9,a4,a5,a6,a7,a8==null?null:a8.a)
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Nt,w)},
eOa(d){return new C.ze(d,null)},
RD:function RD(d,e,f){this.a=d
this.b=e
this.c=f},
OB:function OB(d,e){this.b=d
this.c=e},
ayX:function ayX(d,e,f,g,h,i,j){var _=this
_.b=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j},
ze:function ze(d,e){this.c=d
this.a=e},
apf:function apf(d,e,f,g,h){var _=this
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
_.c=_.a=null},
cTg:function cTg(d){this.a=d},
cTf:function cTf(d,e){this.a=d
this.b=e},
cTh:function cTh(d){this.a=d},
cTe:function cTe(d,e){this.a=d
this.b=e},
cSS:function cSS(d,e){this.a=d
this.b=e},
cST:function cST(){},
cSU:function cSU(d){this.a=d},
cT2:function cT2(d,e){this.a=d
this.b=e},
cT3:function cT3(d){this.a=d},
cT4:function cT4(d){this.a=d},
cT1:function cT1(d,e){this.a=d
this.b=e},
cSV:function cSV(d){this.a=d},
cSW:function cSW(d,e){this.a=d
this.b=e},
cSX:function cSX(d){this.a=d},
cSY:function cSY(d){this.a=d},
cT_:function cT_(d){this.a=d},
cT0:function cT0(d){this.a=d},
cSZ:function cSZ(d,e){this.a=d
this.b=e},
cSR:function cSR(d){this.a=d},
cSQ:function cSQ(d){this.a=d},
cSO:function cSO(){},
cSN:function cSN(d){this.a=d},
cSP:function cSP(d,e){this.a=d
this.b=e},
cSM:function cSM(){},
cT6:function cT6(d){this.a=d},
cT7:function cT7(){},
cT8:function cT8(){},
cT9:function cT9(d){this.a=d},
cTa:function cTa(d){this.a=d},
cT5:function cT5(d){this.a=d},
cTb:function cTb(){},
cTc:function cTc(d){this.a=d},
cTd:function cTd(d){this.a=d}},D,N,F,O,P,Q,E,R,S,G,T,U,V,W,X,H
J=c[1]
A=c[0]
B=c[2]
I=c[592]
K=c[941]
L=c[308]
M=c[675]
C=a.updateHolder(c[49],C)
D=c[1056]
N=c[286]
F=c[249]
O=c[333]
P=c[822]
Q=c[604]
E=c[659]
R=c[1025]
S=c[421]
G=c[564]
T=c[590]
U=c[494]
V=c[1046]
W=c[594]
X=c[593]
H=c[294]
C.RD.prototype={
gnM(){return this.a}}
C.OB.prototype={}
C.ayX.prototype={
gaq(){return this.b}}
C.ze.prototype={
J(){var x=A.pJ()
return new C.apf(x,new A.cq(B.b_,$.aB()),D.adr,D.cAW,B.a_)}}
C.apf.prototype={
gtK(){var x=this.r
x=x==null?null:x.d
return x==null?D.cAX:x},
a2(){var x,w,v=this
v.a7()
x=v.d
w=x.ad
v.f=new A.e8(w,w.$ti.i("e8<1>")).d_(new C.cTg(v))
x.gabu().d_(new C.cTh(v))
v.pd()},
m(){var x=this,w=x.f
if(w!=null)w.V(0)
x.d.m()
w=x.e
w.a4$=$.aB()
w.Y$=0
x.a_()},
pd(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$pd=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(C.Nt(o.c),$async$pd)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cSS(s,r))
if(r!=null&&r.d.length!==0){for(o=r.d,n=o.length,m=0;m<o.length;o.length===n||(0,A.J)(o),++m){q=o[m]
p=q.b
if(p!=null&&s.c!=null){l=s.c
l.toString
A.a5l(new A.pb(p,1,null,B.cl),l,null).bU(new C.cST())}}s.RH(r.d)
s.a49(0)}u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new C.cSU(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$pd,w)},
RH(d){return this.bGK(d)},
bGK(d){var x=0,w=A.m(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$RH=A.i(function(e,a0){if(e===1){u.push(a0)
x=v}for(;;)switch(x){case 0:h=A.pJ()
g=A.a([],y.z)
v=2
m=d.length,l=y.o,k=0
case 5:if(!(k<d.length)){x=7
break}r=d[k]
q=B.a_
p=r.c
x=p!=null?8:9
break
case 8:v=11
x=14
return A.b(h.Bj(A.a([A.awD(A.di(p,0,null),null,null)],l),null,null,!0).aH(0,B.eH),$async$RH)
case 14:j=a0
q=j==null?B.a_:j
v=2
x=13
break
case 11:v=10
f=u.pop()
o=A.a2(f)
n=A.ak(f)
x=13
break
case 10:x=2
break
case 13:case 9:J.be(g,q)
if(s.c!=null){new C.cT2(s,g).$0()
s.c.f4()}case 6:d.length===m||(0,A.J)(d),++k
x=5
break
case 7:t.push(4)
x=3
break
case 2:t=[1]
case 3:v=1
x=15
return A.b(h.m(),$async$RH)
case 15:x=t.pop()
break
case 4:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$RH,w)},
a49(d){return this.bMV(d)},
bMV(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a49=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=s.gtK()[d].c
if(o==null){x=1
break}u=4
x=7
return A.b(s.d.Nl(o),$async$a49)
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
return A.l($async$a49,w)},
zz(d,e){return this.bVP(d,e)},
bVP(d,e){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$zz=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:o=r.gtK()[d].c
x=o==null?3:4
break
case 3:x=5
return A.b(r.d.aR(0),$async$zz)
case 5:if(e&&r.c!=null)r.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("Este slide ainda n\xe3o tem narra\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break
case 4:u=7
r.l(new C.cT3(r))
q=r.d
x=10
return A.b(q.Nl(o),$async$zz)
case 10:x=e?11:12
break
case 11:x=13
return A.b(q.ek(0),$async$zz)
case 13:case 12:s.push(9)
x=8
break
case 7:u=6
n=t.pop()
q=r.c
if(q!=null)q.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel reproduzir o \xe1udio deste slide",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
s.push(9)
x=8
break
case 6:s=[2]
case 8:u=2
if(r.c!=null)r.l(new C.cT4(r))
x=s.pop()
break
case 9:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$zz,w)},
aGD(d){var x,w=this
if(d<0||d>=w.gtK().length){w.d.dl(0)
return}x=w.y
w.l(new C.cT1(w,d))
w.zz(d,x)},
bpk(){var x=this,w=x.x+1
if(w>=x.gtK().length){if(x.c!=null)x.l(new C.cSV(x))
return}x.l(new C.cSW(x,w))
x.zz(w,!0)},
H7(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$H7=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=u.y?3:4
break
case 3:x=5
return A.b(u.d.dl(0),$async$H7)
case 5:x=1
break
case 4:t=u.d
if(A.eZ(t.fr.d)!=null){s=t.k3
s=(s.e.b!==B.bi?s.gB(0):null).a.a===B.mR}else s=!0
x=s?6:8
break
case 6:x=9
return A.b(u.zz(u.x,!0),$async$H7)
case 9:x=7
break
case 8:x=10
return A.b(t.ek(0),$async$H7)
case 10:case 7:case 1:return A.k(v,w)}})
return A.l($async$H7,w)},
PQ(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$PQ=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("Entre para curtir",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b4().b
p===$&&A.e()
r=p
u=4
x=s.as?7:9
break
case 7:x=10
return A.b(r.a1("apresentacao_likes").hw(0).ab("apresentacao_id",s.a.c).ab("user_id",o),$async$PQ)
case 10:s.l(new C.cSX(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a1("apresentacao_likes").eO(0,A.a6(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$PQ)
case 11:s.l(new C.cSY(s))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel curtir agora.",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$PQ,w)},
Qj(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Qj=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("Entre para favoritar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b4().b
p===$&&A.e()
r=p
u=4
x=s.at?7:9
break
case 7:x=10
return A.b(r.a1("apresentacao_favoritos").hw(0).ab("apresentacao_id",s.a.c).ab("user_id",o),$async$Qj)
case 10:s.l(new C.cT_(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a1("apresentacao_favoritos").eO(0,A.a6(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$Qj)
case 11:s.l(new C.cT0(s))
s.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("Adicionada aos favoritos",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel favoritar agora.",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Qj,w)},
a0u(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m
var $async$a0u=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:n="https://vacatio.com.br/apresentacao/"+t.a.c
v=3
q=$.rU()
p=t.r
p=p==null?null:p.b
if(p==null)p="Apresenta\xe7\xe3o narrada"
x=6
return A.b(q.hF(0,N.tG(null,null,p,n)),$async$a0u)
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
return A.l($async$a0u,w)},
a1d(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a1d=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o=B.b.p(s.e.a.a)
n=s.r
m=n==null?null:n.x
if(J.aq(o)===0){x=1
break}if(m==null){s.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("Entre para comentar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}u=4
n=$.b4().b
n===$&&A.e()
q=y.N
x=7
return A.b(n.a1("apresentacao_comentarios").eO(0,A.a6(["apresentacao_id",s.a.c,"user_id",m,"texto",o],q,q)).aB(0,"id, texto, created_at").Nt(0),$async$a1d)
case 7:r=e
s.l(new C.cSZ(s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
s.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel comentar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a1d,w)},
bdi(){var x=null,w=this.c
w.toString
A.dL(B.y,x,new C.cSR(this),x,w,!0,!0,!0,O.pX,x,x,!1,!1,y.H)},
A(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=4279769113,a3=1000,a4=1e6,a5="sem narra\xe7\xe3o"
if(a0.w)return D.dPi
x=a0.r
if(x==null||a0.gtK().length===0)return A.bC(a1,A.dB(a2),A.aR(A.w(A.a([D.ehS,B.J,A.cM(B.lS,a1,new C.cT6(a6),A.c_(B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1))],y.p),B.i,a1,B.d,B.F,0,B.j),a1,a1,a1),a1,a1,a1)
w=a0.gtK()
v=a0.x
u=w[v]
w=a0.ch
t=v<w.length?w[v]:B.a_
s=B.c.bZ(w,B.a_,new C.cT7())
w=a0.ch
v=w.length
r=a0.gtK().length
q=A.bX(w,0,A.cv(a0.x,"count",y.S),A.a3(w).c).bZ(0,B.a_,new C.cT8())
w=t.a
p=B.m.ag(w,a3)
o=p>0?B.k.K(B.m.ag(a0.CW.a,a3)/p,0,1):0
p=a0.CW.a
n=w>p?new A.aS(w-p):B.a_
m=s.a
l=B.m.ag(m,a3)
k=l>0?B.k.K(B.m.ag(q.a+p,a3)/l,0,1):(a0.x+1)/a0.gtK().length
p=A.dB(a2)
l=A.d(x.b,a1,1,B.x,a1,a1,K.AX,a1,a1,a1)
j=a0.x
i=a0.gtK().length
h=m>0
if(h){v=v===r?"":"~"
v=" \xb7 "+v+C.av3(B.m.ag(m,a4))+" no total"}else v=""
r=y.p
v=A.F(A.a([new A.dV(new C.cT9(a6),"Voltar",a1),B.V,A.a1(A.w(A.a([l,A.d("Slide "+(j+1)+" de "+i+v,a1,a1,a1,a1,a1,D.J5,a1,a1,a1)],r),B.n,a1,B.d,B.e,0,B.j),1),A.bd(a1,a1,a1,a1,D.bw1,a1,a1,new C.cTa(a0),a1,a1,A.ih(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1),"Girar tela",a1)],r),B.i,a1,B.d,B.e,0,a1)
i=A.fR(B.f.j(0.15),A.q(999),a1,a1,6,o,G.x1)
j=A.d("Slide "+(a0.x+1),a1,a1,a1,a1,a1,D.axz,a1,a1,a1)
l=w>0
j=A.w(A.a([i,B.aa,A.F(A.a([j,A.d(l?"-"+C.av3(B.m.ag(n.a,a4)):a5,a1,a1,a1,a1,a1,D.axz,a1,a1,a1)],r),B.i,a1,B.ev,B.e,0,a1)],r),B.i,a1,B.d,B.e,0,B.j)
i=a0.Q
g=i?1.5708:0
i=i?0.72:1
f=u.b
if(f!=null){e=a0.x
e=A.dR(A.q(16),A.i_(f,B.v,1280,new C.cTb(),B.cT,!1,a1,a1,a1,a1,a1,B.cl,a1),B.a1,new A.z(e,y.a))
f=e}else f=D.aFx
i=A.a1(A.aR(new A.B(B.e5,A.lF(B.v,g,A.eV(B.v,new A.fc(f,T.fR,a1,B.ac,B.ac,A.oI(),A.hW(),a1),a1,i,a1,a1),a1),a1),a1,a1,a1),1)
f=A.fR(B.f.j(0.15),A.q(999),a1,a1,4,k,G.x1)
g=A.d(C.av3(B.m.ag(q.a+a0.CW.a,a4)),a1,a1,a1,a1,a1,D.J5,a1,a1,a1)
w=A.d(l?"slide "+C.av3(B.m.ag(a0.CW.a,a4))+" / "+C.av3(B.m.ag(w,a4)):a5,a1,a1,a1,a1,a1,D.J5,a1,a1,a1)
w=A.F(A.a([g,w,A.d(h?C.av3(B.m.ag(m,a4)):"--:--",a1,a1,a1,a1,a1,D.J5,a1,a1,a1)],r),B.i,a1,B.ev,B.e,0,a1)
m=a0.x===0?a1:new C.cTc(a0)
m=A.bd(a1,a1,a1,a1,U.a4P,a1,a1,m,a1,a1,A.ih(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wh,a1,a1,a1,a1,a1),"Slide anterior",a1)
l=a0.y
h=l?"Pausar":"Reproduzir"
if(a0.z)l=D.dUO
else{g=A.am(l?B.nM:B.du,a1,a1,a1,a1,28)
l=g}h=F.yj(a1,l,D.fjV,a0.gbgl(),A.ih(a1,B.o,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,D.dUl,a1,a1,a1,a1,a1),h)
l=a0.x===a0.gtK().length-1?a1:new C.cTd(a0)
l=A.F(A.a([m,B.ez,h,B.ez,A.bd(a1,a1,a1,a1,V.Pi,a1,a1,l,a1,a1,A.ih(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wh,a1,a1,a1,a1,a1),"Pr\xf3ximo slide",a1)],r),B.i,a1,B.aq,B.e,0,a1)
m=a0.as
h=m?B.dt:B.cj
h=a0.ZN(m,h,a0.gbqb(),""+a0.ax)
m=a0.ZN(!1,B.fU,a0.gbdh(),""+a0.ay.length)
g=a0.ZN(!1,W.ms,a0.gbog(),"Enviar")
e=a0.at
d=e?I.hT:X.jB
return A.bC(a1,p,A.cp(!0,A.w(A.a([new A.B(B.bc,v,a1),new A.B(S.yg,j,a1),i,new A.B(B.bc,A.w(A.a([f,B.L,w,B.z,l,B.L,A.F(A.a([h,m,g,a0.ZN(e,d,a0.gbtP(),"Salvar")],r),B.i,a1,B.GO,B.e,0,a1)],r),B.i,a1,B.d,B.e,0,B.j),a1)],r),B.i,a1,B.d,B.e,0,B.j),B.W,!0),a1,a1,a1)},
ZN(d,e,f,g){var x=null,w=A.q(12)
return A.aG(!1,w,!0,new A.B(B.fh,A.w(A.a([A.am(e,d?B.o:B.f,x,x,x,24),B.aa,A.d(g,x,x,x,x,x,M.qa,x,x,x)],y.p),B.i,x,B.d,B.F,0,B.j),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x)}}
var z=a.updateTypes(["a9<~>()","~()","jk(A,T,dH?)","RD(U<c,@>)","OB(U<c,@>)"])
C.cTg.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cTf(x,d))
if(d.b===B.mR)x.bpk()},
$S:188}
C.cTf.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.cTh.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new C.cTe(x,d))},
$S:5}
C.cTe.prototype={
$0(){return this.a.CW=this.b},
$S:0}
C.cSS.prototype={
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
u.ay=t==null?D.adr:t},
$S:0}
C.cST.prototype={
$1(d){},
$S:13}
C.cSU.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cT2.prototype={
$0(){var x=A.I(this.b,y.d)
return this.a.ch=x},
$S:0}
C.cT3.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cT4.prototype={
$0(){return this.a.z=!1},
$S:0}
C.cT1.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a_},
$S:0}
C.cSV.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cSW.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a_},
$S:0}
C.cSX.prototype={
$0(){var x,w=this.a
w.as=!1
x=w.ax
w.ax=x>0?x-1:0},
$S:0}
C.cSY.prototype={
$0(){var x=this.a
x.as=!0;++x.ax},
$S:0}
C.cT_.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cT0.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cSZ.prototype={
$0(){var x=this.a,w=A.a([C.egv(this.b)],y.G)
J.ef(w,x.ay)
x.ay=w
x.e.cl(0,B.bO)},
$S:0}
C.cSR.prototype={
$1(d){return new A.lD(new C.cSQ(this.a),null)},
$S:83}
C.cSQ.prototype={
$2(d,e){var x,w,v,u=null,t=y.w,s=A.ae(d,B.Y,t).w
t=A.ae(d,B.fp,t).w
x=this.a
w=x.ay.length
v=y.p
return new A.aa(u,s.a.b*0.7,new A.B(new A.P(16,16,16,16+t.f.d),A.w(A.a([D.ep4,B.z,A.a1(w===0?D.efo:L.fX(!0,u,u,new C.cSN(x),w,u,u,u,u,B.C,new C.cSO(),!1),1),B.z,A.F(A.a([A.a1(A.d3(u,B.t,!1,u,!0,B.u,u,A.d5(),x.e,u,u,u,u,u,2,A.em(u,new A.cc(4,A.q(12),B.KA),u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,B.bQ,"Escreva um coment\xe1rio\u2026",u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),B.E,!0,u,u,!0,u,!1,u,B.aT,u,u,u,u,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.an,u,u,u,u,u,u,u,u,u,u,u,B.bu,!0,B.ah,u,B.b1,u,u,u,u),1),B.N,F.yj(u,D.bvC,u,new C.cSP(x,e),A.ih(u,B.o,u,u,u,u,u,u,u,u,u,u,u,u,E.wh,u,u,u,u,u),"Enviar coment\xe1rio")],v),B.i,u,B.d,B.e,0,u)],v),B.n,u,B.d,B.e,0,B.j),u),u)},
$S:629}
C.cSO.prototype={
$2(d,e){return B.z},
$S:11}
C.cSN.prototype={
$2(d,e){var x=null,w=this.a.ay[e],v=A.ei(w.c),u=A.ah(B.a0,1),t=A.q(12),s=y.p,r=A.a([A.d(w.b,x,x,x,x,x,B.l6,x,x,x)],s)
if(v!=null)B.c.v(r,A.a([B.aa,A.d(B.b.aO(B.m.q(A.dk(v)),2,"0")+"/"+B.b.aO(B.m.q(A.cK(v)),2,"0")+"/"+A.cO(v),x,x,x,x,x,B.dG,x,x,x)],s))
return A.u(x,A.w(r,B.n,x,B.d,B.e,0,B.j),B.h,x,x,new A.r(x,x,u,t,x,x,B.l),x,x,x,x,B.bc,x,x,x)},
$S:130}
C.cSP.prototype={
$0(){var x=0,w=A.m(y.H),v=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.a1d(),$async$$0)
case 2:v.b.$1(new C.cSM())
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
C.cSM.prototype={
$0(){},
$S:0}
C.cT6.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.cT7.prototype={
$2(d,e){return new A.aS(d.a+e.a)},
$S:630}
C.cT8.prototype={
$2(d,e){return new A.aS(d.a+e.a)},
$S:630}
C.cT9.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.cTa.prototype={
$0(){var x=this.a
return x.l(new C.cT5(x))},
$S:0}
C.cT5.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
C.cTb.prototype={
$3(d,e,f){return D.aFw},
$S:z+2}
C.cTc.prototype={
$0(){var x=this.a
return x.aGD(x.x-1)},
$S:0}
C.cTd.prototype={
$0(){var x=this.a
return x.aGD(x.x+1)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"f5q","eNp",3)
x(C,"f5p","eEZ",4)
var v
w(v=C.apf.prototype,"gbgl","H7",0)
w(v,"gbqb","PQ",0)
w(v,"gbtP","Qj",0)
w(v,"gbog","a0u",0)
w(v,"gbdh","bdi",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.T,[C.RD,C.OB,C.ayX])
w(C.ze,A.Q)
w(C.apf,A.Z)
x(A.bA,[C.cTg,C.cTh,C.cST,C.cSR,C.cTb])
x(A.c7,[C.cTf,C.cTe,C.cSS,C.cSU,C.cT2,C.cT3,C.cT4,C.cT1,C.cSV,C.cSW,C.cSX,C.cSY,C.cT_,C.cT0,C.cSZ,C.cSP,C.cSM,C.cT6,C.cT9,C.cTa,C.cT5,C.cTc,C.cTd])
x(A.cn,[C.cSQ,C.cSO,C.cSN,C.cT7,C.cT8])})()
A.bl(b.typeUniverse,JSON.parse('{"ze":{"Q":[],"h":[]},"apf":{"Z":["ze"]}}'))
var y=(function rtii(){var x=A.G
return{d:x("aS"),o:x("o<mg>"),G:x("o<OB>"),z:x("o<aS>"),p:x("o<h>"),P:x("U<c,@>"),w:x("dc"),N:x("c"),O:x("z<c>"),a:x("z<p>"),q:x("fC"),S:x("p"),I:x("ayX?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.a_X=new A.fs(B.qG,!0,null,null)
D.aFw=new H.jk(1.7777777777777777,D.a_X,null)
D.fg3=new A.z("sem-imagem",y.O)
D.aFx=new H.jk(1.7777777777777777,D.a_X,D.fg3)
D.bvC=new A.a7(Q.yM,18,null,null,null,null)
D.bqC=new A.ai(58688,"MaterialIcons",!1)
D.bw1=new A.a7(D.bqC,null,B.f,null,null,null)
D.adr=x([],y.G)
D.cAW=x([],y.z)
D.cAX=x([],A.G("o<RD>"))
D.aSA=new A.i4(null,null,null,null,null,B.b8,null,null,null,null)
D.eeR=new A.H("Carregando slides\u2026",null,R.awn,null,null,null,null,null,null,null,null)
D.c5o=x([D.aSA,B.z,D.eeR],y.p)
D.b_M=new A.eb(B.C,B.d,B.F,B.i,null,B.j,null,0,D.c5o,null)
D.aRr=new A.cZ(B.v,null,null,D.b_M,null)
D.dPi=new A.or(null,D.aRr,null,B.M,null,null)
D.dUl=new A.al(64,64)
D.dUO=new A.aa(28,28,B.oI,null)
D.J5=new A.t(!0,B.nq,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axz=new A.t(!0,B.m6,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efo=new A.H("Seja o primeiro a comentar.",null,B.fb,null,null,null,null,null,null,null,null)
D.ehS=new A.H("Apresenta\xe7\xe3o indispon\xedvel.",null,B.j8,null,null,null,null,null,null,null,null)
D.ep4=new A.H("Coment\xe1rios",null,P.Jh,null,null,null,null,null,null,null,null)
D.fjV=new A.z("apresentacao-play",y.O)})()};
(a=>{a["H5jTUUe/QhtyUui4JvbETIAWdO0="]=a.current})($__dart_deferred_initializers__);