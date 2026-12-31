((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,K,L,M,C={
ji(d){var x=d==null?null:B.b.p(J.a0(d))
return x==null?"":x},
avq(d){if(!isFinite(d)||d<0)return"--:--"
return""+B.m.ag(d,60)+":"+B.b.aV(B.m.q(B.m.a6(B.m.a3(d,60))),2,"0")},
eQy(d){var x,w,v="imagem_url",u="audio_url",t=J.Q(d),s=A.c8(t.h(d,"slide_index"))
s=s==null?null:B.k.ab(s)
if(s==null)s=0
x=C.ji(t.h(d,v)).length===0?null:C.ji(t.h(d,v))
w=C.ji(t.h(d,u)).length===0?null:C.ji(t.h(d,u))
if(C.ji(t.h(d,"roteiro")).length!==0)C.ji(t.h(d,"roteiro"))
return new C.RF(s,x,w)},
eI8(d){return C.ej4(d)},
ej4(d){var x=J.Q(d)
C.ji(x.h(d,"id"))
return new C.OC(C.ji(x.h(d,"texto")),C.ji(x.h(d,"created_at")))},
Ny(d){return C.f55(d)},
f55(b3){var x=0,w=A.m(y.I),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Ny=A.i(function(b4,b5){if(b4===1){t.push(b5)
x=u}for(;;)switch(x){case 0:a9=$.b3().b
a9===$&&A.e()
s=a9
a9=s.gaP().e.a
r=a9==null?null:a9.r
x=3
return A.b(s.a1("apresentacoes_narradas").ar(0,"id, titulo, descricao, total_slides, livro_tabela, livro_id").a8("id",b3).ec().aw(0,B.dh),$async$Ny)
case 3:d=b5
if(d==null){v=null
x=1
break}x=4
return A.b(s.a1("apresentacao_slides").ar(0,"slide_index, imagem_url, audio_url, roteiro").a8("apresentacao_id",b3).Ax(0,"slide_index").aw(0,B.dh),$async$Ny)
case 4:a0=b5
q=0
p=!1
o=!1
n=A.a([],y.G)
u=6
x=9
return A.b(s.a1("apresentacao_likes").l_(0,B.k1).a8("apresentacao_id",b3).aw(0,B.bc),$async$Ny)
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
return A.b(s.a1("apresentacao_comentarios").ar(0,"id, texto, created_at").a8("apresentacao_id",b3).bh(0,"created_at",!1).c0(100).aw(0,B.bc),$async$Ny)
case 14:k=b5
a9=J.du(k,y.P)
a2=A.M(a9).i("ab<b6.E,OC>")
a3=A.I(new A.ab(a9,C.f8P(),a2),a2.i("at.E"))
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
return A.b(s.a1("apresentacao_likes").ar(0,"id").a8("apresentacao_id",b3).a8("user_id",r.a).ec(),$async$Ny)
case 21:h=b5
p=h!=null
x=22
return A.b(s.a1("apresentacao_favoritos").ar(0,"id").a8("apresentacao_id",b3).a8("user_id",r.a).ec(),$async$Ny)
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
C.ji(a9.h(d,"id"))
a2=C.ji(a9.h(d,"titulo"))
if(C.ji(a9.h(d,"descricao")).length!==0)C.ji(a9.h(d,"descricao"))
a9=J.du(a0,y.P)
a4=A.M(a9).i("ab<b6.E,RF>")
a9=A.I(new A.ab(a9,C.f8Q(),a4),a4.i("at.E"))
a4=q
a5=p
a6=o
a7=n
a8=r
v=new C.azo(a2,a9,a4,a5,a6,a7,a8==null?null:a8.a)
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Ny,w)},
eRj(d){return new C.zp(d,null)},
RF:function RF(d,e,f){this.a=d
this.b=e
this.c=f},
OC:function OC(d,e){this.b=d
this.c=e},
azo:function azo(d,e,f,g,h,i,j){var _=this
_.b=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j},
zp:function zp(d,e){this.c=d
this.a=e},
apx:function apx(d,e,f,g,h){var _=this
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
cUS:function cUS(d){this.a=d},
cUR:function cUR(d,e){this.a=d
this.b=e},
cUT:function cUT(d){this.a=d},
cUQ:function cUQ(d,e){this.a=d
this.b=e},
cUt:function cUt(d,e){this.a=d
this.b=e},
cUu:function cUu(d){this.a=d},
cUv:function cUv(){},
cUE:function cUE(d,e){this.a=d
this.b=e},
cUF:function cUF(d){this.a=d},
cUG:function cUG(d){this.a=d},
cUD:function cUD(d,e){this.a=d
this.b=e},
cUw:function cUw(d){this.a=d},
cUx:function cUx(d,e){this.a=d
this.b=e},
cUy:function cUy(d){this.a=d},
cUz:function cUz(d){this.a=d},
cUB:function cUB(d){this.a=d},
cUC:function cUC(d){this.a=d},
cUA:function cUA(d,e){this.a=d
this.b=e},
cUs:function cUs(d){this.a=d},
cUr:function cUr(d){this.a=d},
cUp:function cUp(){},
cUo:function cUo(d){this.a=d},
cUq:function cUq(d,e){this.a=d
this.b=e},
cUn:function cUn(){},
cUI:function cUI(d){this.a=d},
cUJ:function cUJ(){},
cUK:function cUK(){},
cUL:function cUL(d){this.a=d},
cUM:function cUM(d){this.a=d},
cUH:function cUH(d){this.a=d},
cUN:function cUN(){},
cUO:function cUO(d){this.a=d},
cUP:function cUP(d){this.a=d}},D,N,F,O,P,Q,E,R,S,G,T,U,V,W,X,H
J=c[1]
A=c[0]
B=c[2]
I=c[597]
K=c[942]
L=c[315]
M=c[678]
C=a.updateHolder(c[49],C)
D=c[1059]
N=c[290]
F=c[252]
O=c[340]
P=c[823]
Q=c[608]
E=c[662]
R=c[1028]
S=c[428]
G=c[570]
T=c[595]
U=c[501]
V=c[1049]
W=c[599]
X=c[598]
H=c[300]
C.RF.prototype={
gnL(){return this.a}}
C.OC.prototype={}
C.azo.prototype={
gaq(){return this.b}}
C.zp.prototype={
J(){var x=A.pU()
return new C.apx(x,new A.cq(B.aZ,$.az()),D.adD,D.cB7,B.a_)}}
C.apx.prototype={
gqY(){var x=this.r
x=x==null?null:x.d
return x==null?D.G8:x},
a2(){var x,w,v=this
v.a7()
x=v.d
w=x.ac
v.f=new A.ec(w,w.$ti.i("ec<1>")).cZ(new C.cUS(v))
x.gabF().cZ(new C.cUT(v))
v.pc()},
m(){var x=this,w=x.f
if(w!=null)w.V(0)
x.d.m()
w=x.e
w.a4$=$.az()
w.X$=0
x.a_()},
pc(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$pc=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
q=s.a
x=7
return A.b(C.Ny(q.c),$async$pc)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cUt(s,r))
if(r!=null&&r.d.length!==0){s.afo(0)
s.CT(1)
s.a4h(0)}u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c!=null)s.l(new C.cUu(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$pc,w)},
afo(d){var x,w,v,u,t,s,r=this,q=null
if(r.c==null)return
for(x=[d,d+1],w=x.length,v=0;v<w;++v){u=x[v]
if(u>=0){t=r.r
t=t==null?q:t.d
t=u>=(t==null?D.G8:t).length}else t=!0
if(t)continue
t=r.r
t=t==null?q:t.d
s=(t==null?D.G8:t)[u].b
if(s!=null){t=r.c
t.toString
A.VC(new A.tG(new A.ot(s,1,q,B.cl),1280,q,!1),t,q).bQ(new C.cUv())}}},
CT(d){return this.bHC(d)},
bHC(a0){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$CT=A.i(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:if(r.cx){x=1
break}r.cx=!0
q=A.pU()
u=3
p=B.m.K(a0,0,r.gqY().length-1)
k=y.o
case 6:if(!(j=r.ch.length,j<=p)){x=7
break}i={}
h=r.r
h=h==null?null:h.d
o=(h==null?D.G8:h)[j]
g=i.a=B.a_
n=o.c
x=n!=null?8:9
break
case 8:u=11
x=14
return A.b(q.Bm(A.a([A.ax4(A.dj(n,0,null),null,null)],k),null,null,!0).aw(0,B.eH),$async$CT)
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
break}new C.cUE(i,r).$0()
r.c.f5()
x=6
break
case 7:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
r.cx=!1
x=15
return A.b(q.m(),$async$CT)
case 15:x=s.pop()
break
case 5:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$CT,w)},
a4h(d){return this.bNQ(d)},
bNQ(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a4h=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=s.gqY()[d].c
if(o==null){x=1
break}u=4
x=7
return A.b(s.d.Nj(o),$async$a4h)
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
return A.l($async$a4h,w)},
zy(d,e){return this.bWQ(d,e)},
bWQ(d,e){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$zy=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:o=r.gqY()[d].c
x=o==null?3:4
break
case 3:x=5
return A.b(r.d.aR(0),$async$zy)
case 5:if(e&&r.c!=null)r.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("Este slide ainda n\xe3o tem narra\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break
case 4:u=7
r.l(new C.cUF(r))
q=r.d
x=10
return A.b(q.Nj(o),$async$zy)
case 10:x=e?11:12
break
case 11:x=13
return A.b(q.ek(0),$async$zy)
case 13:case 12:s.push(9)
x=8
break
case 7:u=6
n=t.pop()
q=r.c
if(q!=null)q.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel reproduzir o \xe1udio deste slide",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
s.push(9)
x=8
break
case 6:s=[2]
case 8:u=2
if(r.c!=null)r.l(new C.cUG(r))
x=s.pop()
break
case 9:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$zy,w)},
aHb(d){var x,w=this
if(d<0||d>=w.gqY().length){w.d.dm(0)
return}x=w.y
w.l(new C.cUD(w,d))
w.afo(d)
w.CT(d+1)
w.zy(d,x)},
bq2(){var x=this,w=x.x+1
if(w>=x.gqY().length){if(x.c!=null)x.l(new C.cUw(x))
return}x.l(new C.cUx(x,w))
x.afo(w)
x.CT(w+1)
x.zy(w,!0)},
H6(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$H6=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=u.y?3:4
break
case 3:x=5
return A.b(u.d.dm(0),$async$H6)
case 5:x=1
break
case 4:t=u.d
if(A.eV(t.fr.d)!=null){s=t.k3
s=(s.e.b!==B.bj?s.gB(0):null).a.a===B.mS}else s=!0
x=s?6:8
break
case 6:x=9
return A.b(u.zy(u.x,!0),$async$H6)
case 9:x=7
break
case 8:x=10
return A.b(t.ek(0),$async$H6)
case 10:case 7:case 1:return A.k(v,w)}})
return A.l($async$H6,w)},
PO(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$PO=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("Entre para curtir",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b3().b
p===$&&A.e()
r=p
u=4
x=s.as?7:9
break
case 7:x=10
return A.b(r.a1("apresentacao_likes").hw(0).a8("apresentacao_id",s.a.c).a8("user_id",o),$async$PO)
case 10:s.l(new C.cUy(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a1("apresentacao_likes").eP(0,A.a7(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$PO)
case 11:s.l(new C.cUz(s))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel curtir agora.",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$PO,w)},
Qf(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Qf=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("Entre para favoritar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b3().b
p===$&&A.e()
r=p
u=4
x=s.at?7:9
break
case 7:x=10
return A.b(r.a1("apresentacao_favoritos").hw(0).a8("apresentacao_id",s.a.c).a8("user_id",o),$async$Qf)
case 10:s.l(new C.cUB(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a1("apresentacao_favoritos").eP(0,A.a7(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$Qf)
case 11:s.l(new C.cUC(s))
s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("Adicionada aos favoritos",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel favoritar agora.",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Qf,w)},
a0A(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m
var $async$a0A=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:n="https://vacatio.com.br/apresentacao/"+t.a.c
v=3
q=$.t5()
p=t.r
p=p==null?null:p.b
if(p==null)p="Apresenta\xe7\xe3o narrada"
x=6
return A.b(q.hD(0,N.tP(null,null,p,n)),$async$a0A)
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
a1l(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a1l=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o=B.b.p(s.e.a.a)
n=s.r
m=n==null?null:n.x
if(J.al(o)===0){x=1
break}if(m==null){s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("Entre para comentar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}u=4
n=$.b3().b
n===$&&A.e()
q=y.N
x=7
return A.b(n.a1("apresentacao_comentarios").eP(0,A.a7(["apresentacao_id",s.a.c,"user_id",m,"texto",o],q,q)).ar(0,"id, texto, created_at").Nr(0),$async$a1l)
case 7:r=e
s.l(new C.cUA(s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel comentar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a1l,w)},
bdV(){var x=null,w=this.c
w.toString
A.dL(B.x,x,new C.cUs(this),x,w,!0,!0,!0,O.pV,x,x,!1,!1,y.H)},
A(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=4279769113,a3=1000,a4=1e6,a5="sem narra\xe7\xe3o"
if(a0.w)return D.dRo
x=a0.r
if(x==null||a0.gqY().length===0)return A.bB(a1,A.dB(a2),A.aO(A.x(A.a([D.ejZ,B.J,A.cF(B.lT,a1,new C.cUI(a6),A.c7(B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1))],y.p),B.i,a1,B.d,B.F,0,B.j),a1,a1,a1),a1,a1,a1)
w=a0.gqY()
v=a0.x
u=w[v]
w=a0.ch
t=v<w.length?w[v]:B.a_
s=B.c.c4(w,B.a_,new C.cUJ())
w=a0.ch
v=w.length
r=a0.gqY().length
q=A.bQ(w,0,A.cu(a0.x,"count",y.S),A.a5(w).c).c4(0,B.a_,new C.cUK())
w=t.a
p=B.m.ag(w,a3)
o=p>0?B.k.K(B.m.ag(a0.CW.a,a3)/p,0,1):0
p=a0.CW.a
n=w>p?new A.aP(w-p):B.a_
m=s.a
l=B.m.ag(m,a3)
k=l>0?B.k.K(B.m.ag(q.a+p,a3)/l,0,1):(a0.x+1)/a0.gqY().length
p=A.dB(a2)
l=A.d(x.b,a1,1,B.y,a1,a1,K.B5,a1,a1,a1)
j=a0.x
i=a0.gqY().length
h=m>0
if(h){v=v===r?"":"~"
v=" \xb7 "+v+C.avq(B.m.ag(m,a4))+" no total"}else v=""
r=y.p
v=A.G(A.a([new A.dN(new C.cUL(a6),"Voltar",a1),B.U,A.a1(A.x(A.a([l,A.d("Slide "+(j+1)+" de "+i+v,a1,a1,a1,a1,a1,D.Jd,a1,a1,a1)],r),B.n,a1,B.d,B.e,0,B.j),1),A.bd(a1,a1,a1,a1,D.bwk,a1,a1,new C.cUM(a0),a1,a1,A.il(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1),"Girar tela",a1)],r),B.i,a1,B.d,B.e,0,a1)
i=A.fZ(B.f.j(0.15),A.r(999),a1,a1,6,o,G.x1)
j=A.d("Slide "+(a0.x+1),a1,a1,a1,a1,a1,D.axP,a1,a1,a1)
l=w>0
j=A.x(A.a([i,B.aa,A.G(A.a([j,A.d(l?"-"+C.avq(B.m.ag(n.a,a4)):a5,a1,a1,a1,a1,a1,D.axP,a1,a1,a1)],r),B.i,a1,B.ew,B.e,0,a1)],r),B.i,a1,B.d,B.e,0,B.j)
i=a0.Q
g=i?1.5708:0
i=i?0.72:1
f=u.b
if(f!=null){e=a0.x
e=A.dU(A.r(16),A.i_(f,B.v,1280,new C.cUN(),B.cT,!1,a1,a1,a1,a1,a1,B.cl,a1),B.a1,new A.z(e,y.a))
f=e}else f=D.aFN
i=A.a1(A.aO(new A.B(B.e4,A.lE(B.v,g,A.eQ(B.v,new A.fc(f,T.fO,a1,B.ad,B.ad,A.oQ(),A.hV(),a1),a1,i,a1,a1),a1),a1),a1,a1,a1),1)
f=A.fZ(B.f.j(0.15),A.r(999),a1,a1,4,k,G.x1)
g=A.d(C.avq(B.m.ag(q.a+a0.CW.a,a4)),a1,a1,a1,a1,a1,D.Jd,a1,a1,a1)
w=A.d(l?"slide "+C.avq(B.m.ag(a0.CW.a,a4))+" / "+C.avq(B.m.ag(w,a4)):a5,a1,a1,a1,a1,a1,D.Jd,a1,a1,a1)
w=A.G(A.a([g,w,A.d(h?C.avq(B.m.ag(m,a4)):"--:--",a1,a1,a1,a1,a1,D.Jd,a1,a1,a1)],r),B.i,a1,B.ew,B.e,0,a1)
m=a0.x===0?a1:new C.cUO(a0)
m=A.bd(a1,a1,a1,a1,U.a4X,a1,a1,m,a1,a1,A.il(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wf,a1,a1,a1,a1,a1),"Slide anterior",a1)
l=a0.y
h=l?"Pausar":"Reproduzir"
if(a0.z)l=D.dWR
else{g=A.an(l?B.nO:B.du,a1,a1,a1,a1,28)
l=g}h=F.yw(a1,l,D.flR,a0.gbgW(),A.il(a1,B.o,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,D.dWo,a1,a1,a1,a1,a1),h)
l=a0.x===a0.gqY().length-1?a1:new C.cUP(a0)
l=A.G(A.a([m,B.ey,h,B.ey,A.bd(a1,a1,a1,a1,V.Po,a1,a1,l,a1,a1,A.il(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wf,a1,a1,a1,a1,a1),"Pr\xf3ximo slide",a1)],r),B.i,a1,B.ap,B.e,0,a1)
m=a0.as
h=m?B.dt:B.ck
h=a0.ZQ(m,h,a0.gbqU(),""+a0.ax)
m=a0.ZQ(!1,B.fS,a0.gbdU(),""+a0.ay.length)
g=a0.ZQ(!1,W.mt,a0.gboZ(),"Enviar")
e=a0.at
d=e?I.hX:X.jA
return A.bB(a1,p,A.ck(!0,A.x(A.a([new A.B(B.bf,v,a1),new A.B(S.yf,j,a1),i,new A.B(B.bf,A.x(A.a([f,B.M,w,B.z,l,B.M,A.G(A.a([h,m,g,a0.ZQ(e,d,a0.gbuz(),"Salvar")],r),B.i,a1,B.GY,B.e,0,a1)],r),B.i,a1,B.d,B.e,0,B.j),a1)],r),B.i,a1,B.d,B.e,0,B.j),B.W,!0),a1,a1,a1)},
ZQ(d,e,f,g){var x=null,w=A.r(12)
return A.aG(!1,w,!0,new A.B(B.fe,A.x(A.a([A.an(e,d?B.o:B.f,x,x,x,24),B.aa,A.d(g,x,x,x,x,x,M.wG,x,x,x)],y.p),B.i,x,B.d,B.F,0,B.j),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x)}}
var z=a.updateTypes(["a3<~>()","~()","jn(A,T,dx?)","RF(S<c,@>)","OC(S<c,@>)"])
C.cUS.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cUR(x,d))
if(d.b===B.mS)x.bq2()},
$S:200}
C.cUR.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.cUT.prototype={
$1(d){var x,w=this.a
if(w.c==null)return
x=d.a
if(new A.aP(x-w.CW.a).U_(0).a<25e4)x=x!==0
else x=!1
if(x)return
w.l(new C.cUQ(w,d))},
$S:4}
C.cUQ.prototype={
$0(){return this.a.CW=this.b},
$S:0}
C.cUt.prototype={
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
u.ay=t==null?D.adD:t},
$S:0}
C.cUu.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cUv.prototype={
$1(d){},
$S:13}
C.cUE.prototype={
$0(){var x=this.b,w=A.I(x.ch,y.d),v=w
J.b9(v,this.a.a)
return x.ch=v},
$S:0}
C.cUF.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cUG.prototype={
$0(){return this.a.z=!1},
$S:0}
C.cUD.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a_},
$S:0}
C.cUw.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cUx.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a_},
$S:0}
C.cUy.prototype={
$0(){var x,w=this.a
w.as=!1
x=w.ax
w.ax=x>0?x-1:0},
$S:0}
C.cUz.prototype={
$0(){var x=this.a
x.as=!0;++x.ax},
$S:0}
C.cUB.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cUC.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cUA.prototype={
$0(){var x=this.a,w=A.a([C.ej4(this.b)],y.G)
J.ea(w,x.ay)
x.ay=w
x.e.cn(0,B.bO)},
$S:0}
C.cUs.prototype={
$1(d){return new A.lD(new C.cUr(this.a),null)},
$S:81}
C.cUr.prototype={
$2(d,e){var x,w,v,u=null,t=y.w,s=A.ad(d,B.Y,t).w
t=A.ad(d,B.fm,t).w
x=this.a
w=x.ay.length
v=y.p
return new A.aa(u,s.a.b*0.7,new A.B(new A.P(16,16,16,16+t.f.d),A.x(A.a([D.er8,B.z,A.a1(w===0?D.eht:L.h_(!0,u,u,new C.cUo(x),w,u,u,u,u,B.C,new C.cUp(),!1),1),B.z,A.G(A.a([A.a1(A.d2(u,B.t,!1,u,!0,B.u,u,A.d4(),x.e,u,u,u,u,u,2,A.er(u,new A.cf(4,A.r(12),B.KI),u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,B.bQ,"Escreva um coment\xe1rio\u2026",u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),B.E,!0,u,u,!0,u,!1,u,B.aT,u,u,u,u,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.ao,u,u,u,u,u,u,u,u,u,u,u,B.bu,!0,B.ah,u,B.b0,u,u,u,u),1),B.N,F.yw(u,D.bvV,u,new C.cUq(x,e),A.il(u,B.o,u,u,u,u,u,u,u,u,u,u,u,u,E.wf,u,u,u,u,u),"Enviar coment\xe1rio")],v),B.i,u,B.d,B.e,0,u)],v),B.n,u,B.d,B.e,0,B.j),u),u)},
$S:635}
C.cUp.prototype={
$2(d,e){return B.z},
$S:11}
C.cUo.prototype={
$2(d,e){var x=null,w=this.a.ay[e],v=A.eu(w.c),u=A.ai(B.a0,1),t=A.r(12),s=y.p,r=A.a([A.d(w.b,x,x,x,x,x,B.l4,x,x,x)],s)
if(v!=null)B.c.v(r,A.a([B.aa,A.d(B.b.aV(B.m.q(A.dK(v)),2,"0")+"/"+B.b.aV(B.m.q(A.d5(v)),2,"0")+"/"+A.d9(v),x,x,x,x,x,B.dz,x,x,x)],s))
return A.w(x,A.x(r,B.n,x,B.d,B.e,0,B.j),B.h,x,x,new A.u(x,x,u,t,x,x,B.l),x,x,x,x,B.bf,x,x,x)},
$S:120}
C.cUq.prototype={
$0(){var x=0,w=A.m(y.H),v=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.a1l(),$async$$0)
case 2:v.b.$1(new C.cUn())
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
C.cUn.prototype={
$0(){},
$S:0}
C.cUI.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.cUJ.prototype={
$2(d,e){return new A.aP(d.a+e.a)},
$S:636}
C.cUK.prototype={
$2(d,e){return new A.aP(d.a+e.a)},
$S:636}
C.cUL.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.cUM.prototype={
$0(){var x=this.a
return x.l(new C.cUH(x))},
$S:0}
C.cUH.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
C.cUN.prototype={
$3(d,e,f){return D.aFM},
$S:z+2}
C.cUO.prototype={
$0(){var x=this.a
return x.aHb(x.x-1)},
$S:0}
C.cUP.prototype={
$0(){var x=this.a
return x.aHb(x.x+1)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"f8Q","eQy",3)
x(C,"f8P","eI8",4)
var v
w(v=C.apx.prototype,"gbgW","H6",0)
w(v,"gbqU","PO",0)
w(v,"gbuz","Qf",0)
w(v,"gboZ","a0A",0)
w(v,"gbdU","bdV",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.T,[C.RF,C.OC,C.azo])
w(C.zp,A.R)
w(C.apx,A.Z)
x(A.bD,[C.cUS,C.cUT,C.cUv,C.cUs,C.cUN])
x(A.c3,[C.cUR,C.cUQ,C.cUt,C.cUu,C.cUE,C.cUF,C.cUG,C.cUD,C.cUw,C.cUx,C.cUy,C.cUz,C.cUB,C.cUC,C.cUA,C.cUq,C.cUn,C.cUI,C.cUL,C.cUM,C.cUH,C.cUO,C.cUP])
x(A.cn,[C.cUr,C.cUp,C.cUo,C.cUJ,C.cUK])})()
A.bm(b.typeUniverse,JSON.parse('{"zp":{"R":[],"h":[]},"apx":{"Z":["zp"]}}'))
var y=(function rtii(){var x=A.D
return{d:x("aP"),o:x("o<mi>"),G:x("o<OC>"),p:x("o<h>"),P:x("S<c,@>"),w:x("de"),N:x("c"),O:x("z<c>"),a:x("z<p>"),q:x("fE"),S:x("p"),I:x("azo?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.a02=new A.ft(B.qC,!0,null,null)
D.aFM=new H.jn(1.7777777777777777,D.a02,null)
D.fhZ=new A.z("sem-imagem",y.O)
D.aFN=new H.jn(1.7777777777777777,D.a02,D.fhZ)
D.bvV=new A.a9(Q.yM,18,null,null,null,null)
D.bqV=new A.ah(58688,"MaterialIcons",!1)
D.bwk=new A.a9(D.bqV,null,B.f,null,null,null)
D.adD=x([],y.G)
D.cB7=x([],A.D("o<aP>"))
D.G8=x([],A.D("o<RF>"))
D.aSU=new A.ij(null,null,null,null,null,B.bb,null,null,null,null)
D.egX=new A.H("Carregando slides\u2026",null,R.awE,null,null,null,null,null,null,null,null)
D.c5F=x([D.aSU,B.z,D.egX],y.p)
D.b02=new A.eg(B.C,B.d,B.F,B.i,null,B.j,null,0,D.c5F,null)
D.aRK=new A.cS(B.v,null,null,D.b02,null)
D.dRo=new A.oy(null,D.aRK,null,B.L,null,null)
D.dWo=new A.am(64,64)
D.dWR=new A.aa(28,28,B.oM,null)
D.Jd=new A.v(!0,B.nq,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axP=new A.v(!0,B.m7,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eht=new A.H("Seja o primeiro a comentar.",null,B.f8,null,null,null,null,null,null,null,null)
D.ejZ=new A.H("Apresenta\xe7\xe3o indispon\xedvel.",null,B.j6,null,null,null,null,null,null,null,null)
D.er8=new A.H("Coment\xe1rios",null,P.Jp,null,null,null,null,null,null,null,null)
D.flR=new A.z("apresentacao-play",y.O)})()};
(a=>{a["39LjbuHsFkNA3XIV80QumlRo9Fo="]=a.current})($__dart_deferred_initializers__);