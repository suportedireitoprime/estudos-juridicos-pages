((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
eI_(d,e,f,g){var x=e.i("@<0>").cw(f).cw(g),w=new B.b0($.bc,x.i("b0<+(1,2,3)>")),v=new B.tS(d.a,e.i("tS<0>")),u=new B.tS(d.b,f.i("tS<0>")),t=new B.tS(d.c,g.i("tS<0>"))
B.eoc(B.a([v,u,t],y.a),new A.boI(new B.vA(w,x.i("vA<+(1,2,3)>")),v,u,t))
return w},
boI:function boI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ZE:function ZE(d,e,f){this.c=d
this.d=e
this.a=f},
amJ:function amJ(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cGb:function cGb(){},
qL(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
ec7(d){var x
if(typeof d=="number")x=C.k.aa(d)
else{x=B.b8(A.qL(d),null)
if(x==null)x=0}return x},
a5h(d){var x={}
x.a=d.toLowerCase()
F.mM.ar(0,new A.e0M(x))
return C.b.p(x.a)},
eDy(d){var x=A.qL(d),w=B.V("\\s+",!0,!1,!1,!1),v=B.a5(x,w," ")
x=v.length
if(x===0)return""
if(C.c.aN(D.cN0,C.b.ge_(A.a5h(v))))return""
return x>900?C.b.p(C.b.Z(v,0,897))+"...":v},
eDz(d,e,f){var x,w,v,u,t,s=C.b.p(f)
for(x=0;x<4;++x){w=C.b.ca(s,D.cL0[x])
if(w>12){v=C.b.p(C.b.Z(s,0,w))
s=v
break}}u=B.V("[.!?]+$",!0,!1,!1,!1)
s=B.a5(s,u,"")
if(s.length===0)s="o tema desta aula"
t=C.b.p(d)
if(t.length===0)t="Direito"
return(e==="iniciante"?"Nesta aula introdut\xf3ria de "+t+", voc\xea estuda "+s+" em linguagem direta, sem pressupor base anterior.":"Nesta aula de "+t+", voc\xea estuda "+s+" com foco no que precisa ser compreendido e aplicado.")+" O conte\xfado organiza o conceito, os elementos essenciais e a aplica\xe7\xe3o pr\xe1tica do tema, para revisar com seguran\xe7a e ligar a teoria aos casos e \xe0s quest\xf5es."},
bbv(d,e){var x,w,v,u,t,s,r,q,p="catalogo",o=A.qL(e.h(0,"video_id")),n=A.qL(e.h(0,"thumb")).length!==0?A.qL(e.h(0,"thumb")):A.qL(e.h(0,"thumbnail"))
if(n.length===0&&o.length!==0)n="https://i.ytimg.com/vi/"+o+"/hqdefault.jpg"
x=A.qL(e.h(0,p)).length===0?d:A.qL(e.h(0,p))
w=A.qL(e.h(0,"id")).length===0?o:A.qL(e.h(0,"id"))
v=A.qL(e.h(0,"titulo"))
u=A.qL(e.h(0,"area")).length===0?"Fundamentos do Direito":A.qL(e.h(0,"area"))
t=e.h(0,"ordem")
t=A.ec7(t==null?e.h(0,"numero"):t)
s=e.h(0,"duracao_segundos")
s=A.ec7(s==null?e.h(0,"duracao_seg"):s)
r=A.qL(e.h(0,"canal"))
q=C.b.p(A.eDy(e.h(0,"sobre_aula")))
if(q.length===0)q=A.eDz(u,x,v)
return new A.mP(x,w,o,v,u,n,r,q,A.a5h(v+" "+u+" "+r),t,s)},
e0M:function e0M(d){this.a=d},
oP:function oP(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h
_.r=i},
mP:function mP(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
bbw:function bbw(d){this.a=d},
bbx:function bbx(){},
esm(d){var x,w,v=B.a([],y.s)
for(x=d.length,w=0;w<x;++w)v.push(d[w].q(0))
return v},
aJR(d){var x=0,w=B.m(y.H)
var $async$aJR=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:x=2
return B.b(C.fj.eA("SystemChrome.setPreferredOrientations",A.esm(d),y.H),$async$aJR)
case 2:return B.k(null,w)}})
return B.l($async$aJR,w)},
ag0(d){var x=0,w=B.m(y.H),v
var $async$ag0=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:v=y.H
x=d!==D.dXE?2:4
break
case 2:x=5
return B.b(C.fj.eA("SystemChrome.setEnabledSystemUIMode",d.P(),v),$async$ag0)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.fj.eA("SystemChrome.setEnabledSystemUIOverlays",A.esm(null),v),$async$ag0)
case 6:case 3:return B.k(null,w)}})
return B.l($async$ag0,w)},
ag4:function ag4(d,e){this.a=d
this.b=e},
aLy:function aLy(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.w=_.r=_.f=null
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=$
_.CW=null
_.cy=_.cx=!1
_.db=null
_.dx=!1
_.fx=0
_.id=_.go=!1
_.k1=null},
aiS:function aiS(){},
bE6:function bE6(d,e){this.a=d
this.b=e},
bEX:function bEX(d,e){this.a=d
this.b=e},
c1Y:function c1Y(d,e){this.b=d
this.x=e},
ahH:function ahH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ahK:function ahK(d,e){this.a=d
this.b=e},
Ms:function Ms(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
ahJ:function ahJ(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
arG:function arG(d,e){var _=this
_.d=null
_.e=d
_.f=!1
_.r=null
_.jl$=e
_.c=_.a=null},
dMX:function dMX(d,e){this.a=d
this.b=e},
dMY:function dMY(d){this.a=d},
au2:function au2(){},
aEG:function aEG(d,e){this.a=d
this.b=e
this.c=null},
aEH:function aEH(d,e,f){this.f=d
this.b=e
this.a=f},
aLw:function aLw(d,e,f){this.f=d
this.b=e
this.a=f},
aBp:function aBp(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=!1
_.a=f
_.Y$=0
_.a4$=g
_.bc$=_.bn$=0},
ahI:function ahI(d,e){this.c=d
this.a=e},
arF:function arF(d,e,f,g){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.x=_.w=null
_.y=f
_.z=null
_.jl$=g
_.c=_.a=null},
dMZ:function dMZ(d){this.a=d},
au3:function au3(){},
pe:function pe(d){this.a=d},
boz:function boz(d,e){this.a=d
this.b=e},
c1W:function c1W(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.f=g
_.w=h
_.y=i
_.z=j}},D,E,F
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[122],A)
D=c[1021]
E=c[294]
F=c[458]
A.ZE.prototype={
J(){return new A.amJ()},
gaq(){return this.d}}
A.amJ.prototype={
a2(){var x,w,v,u,t,s=null
this.a7()
x=this.a.c
w=$.bc
v=y.G
u=y.Y
t=new A.aLy(D.fn7,s,s,s,x,new B.fb(s,s,y.t),new B.fb(s,s,y.v),new B.fb(s,s,y.n),new B.bL(new B.b0(w,v),u),new B.bL(new B.b0(w,v),u),B.a([],y.b),B.a([],y.r))
t.f=x
t.cy=!0
this.d=t
B.KD("youtube_interno",s)},
a25(){var x=0,w=B.m(y.H),v=this,u
var $async$a25=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:u=!v.e
v.e=u
x=2
return B.b(A.aJR(u?D.c73:D.a8u),$async$a25)
case 2:if(v.c!=null)v.l(new A.cGb())
return B.k(null,w)}})
return B.l($async$a25,w)},
m(){A.aJR(D.a8u)
var x=this.d
if(x!=null)x.aM(0)
this.a_()},
A(d){var x,w,v,u=null,t=this.d
t.toString
x=C.D.j(0.62)
w=this.e
v=w?"Voltar a tela em p\xe9":"Girar a tela"
return new B.aK(C.Q,u,C.X,C.u,B.a([new A.ahI(t,u),B.b9(10,B.b3(!1,C.H,!0,u,B.bd(u,u,u,u,B.am(w?D.bs2:D.bs3,C.f,u,u,u,u),u,D.fdZ,this.gbwA(),u,u,u,v,u),C.h,x,0,u,u,C.bb,u,u,C.U),u,u,u,10,u,u)],y.p),D.ffl)}}
A.oP.prototype={
gaq(){return this.b}}
A.mP.prototype={
gwr(){return C.c.eV(D.py,new A.bbw(this),new A.bbx())},
gdz(){var x,w,v,u=this.z
if(u<=0)return""
x=C.m.ag(u,3600)
w=C.m.ag(C.m.a3(u,3600),60)
v=C.m.a3(u,60)
return x>0?""+x+":"+C.b.aO(C.m.q(w),2,"0")+":"+C.b.aO(C.m.q(v),2,"0"):""+w+":"+C.b.aO(C.m.q(v),2,"0")},
gaq(){return this.d}}
A.ag4.prototype={
P(){return"SystemUiMode."+this.b}}
A.aLy.prototype={
gmw(){var x=this.ay
return x===$?this.ay=new A.Ms(!1,C.Hw,1,null,C.W2,null,!1,!1,!1,100,D.fn6):x},
bsA(){var x=this
if(x.go||x.cx)return
x.go=!0
x.a0L()},
a0L(){var x=0,w=B.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a0L=B.i(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
o=$.enx
if(o==null)o=B.az(B.bU("youtube_player has no implementation for this platform. Supported: Android, iOS, macOS, web, Windows, Linux."))
n=s.a
m=s.gaG_()
l=B.M(m).i("bs<2>")
B.cs(new B.bs(m,l),l.i("L.E"))
l=s.f
m=s.id
k=s.k1
j=y.N
i=y.K
h=B.K(j,i)
h.n(0,"autoplay",0)
h.n(0,"mute",0)
h.n(0,"cc_lang_pref",n.b)
h.n(0,"cc_load_policy",1)
h.n(0,"color","white")
g=!m
h.n(0,"controls",g?1:0)
h.n(0,"disablekb",m?1:0)
h.n(0,"fs",g?1:0)
h.n(0,"hl",n.x)
h.n(0,"iv_load_policy",1)
h.n(0,"loop",0)
h.n(0,"playsinline",1)
h.n(0,"rel",1)
n=B.ca(h,j,i)
m=m?"none":"initial"
x=7
return B.b(o.a8_(new A.c1W(n,l,"https://www.youtube-nocookie.com",k,!1,m,B.cH(0,0,100,0,0))),$async$a0L)
case 7:r=a0
if(s.cx){r.m()
x=1
break}s.CW=r
o=s.gaG_().a!==0
if(o)s.bYT(r)
o=s.at
n=r.at
o.push(new B.ec(n,B.M(n).i("ec<1>")).d_(s.gbIE()))
o.push(B.aPS(null,y.D))
n=r.ax
o.push(new B.ec(n,B.M(n).i("ec<1>")).d_(s.gbIP()))
s.as.cW(0,r)
u=2
x=6
break
case 4:u=3
e=t.pop()
q=B.a2(e)
p=new B.aLx(B.n(q))
s.ti(s.gmw().aSz(p))
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$a0L,w)},
ti(d){var x=this
if(x.cx||d.u(0,x.gmw()))return
x.ay=d
x.x.E(0,d)},
bIF(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
A:{if(a0 instanceof B.adw){e.ti(e.gmw().c2S(!0))
x=e.Q
if((x.a.a&30)===0){w=e.CW
w.toString
for(v=e.ax,u=v.length,t=0;t<v.length;v.length===u||(0,B.J)(v),++t){s=v[t]
w.$2(s.a,s.b)}C.c.a9(v)
x.cW(0,w)}break A}x=a0 instanceof B.afH
r=d
q=d
p=d
if(x){o=a0.a
r=a0.b
q=a0.c
p=a0.d}else o=d
if(x){n=e.gmw().z
if(r!=null){x=r.a.length!==0
m=r}else{m=d
x=!1}if(x){x=m.a
w=m.b
n=n.c3R(m.c,w,x)}if(q!=null){x=q>0
l=q}else{l=d
x=!1}if(x){e.fx=l
n=n.aSv(B.cH(0,C.k.a6(l*1e6),0,0,0))}k=o===C.So||o===C.Sq
x=e.gmw()
if(p==null)w=k?1:d
else w=p
v=o===C.w1
u=v?C.W2:d
e.ti(x.c4k(u,v?!1:d,n,w,o))
break A}x=a0 instanceof B.ad0
j=x?a0.a:d
if(x){e.ti(e.gmw().c37(j))
break A}x=a0 instanceof B.ad_
i=x?a0.a:d
if(x){e.ti(e.gmw().c36(i))
break A}h=a0 instanceof B.a9c
if(h)g=a0.a
else g=d
if(h){e.ti(e.gmw().c2o(g))
break A}if(a0 instanceof B.a6F){e.ti(e.gmw().c2F(!0))
break A}if(a0 instanceof B.a6l){e.z.E(0,d)
break A}h=a0 instanceof B.abk
if(h)g=a0.a
else g=d
if(h){e.ti(e.gmw().aSz(g))
break A}if(a0 instanceof B.agB){x=e.y
if(x.d!=null)x.E(0,new A.ahK(B.cH(0,C.k.a6(a0.a*1e6),0,0,0),a0.b))
x=a0.c
f=x>0&&x!==e.fx
if(!f&&a0.e===e.gmw().x&&a0.d===e.gmw().y)return
n=e.gmw().z
if(f){e.fx=x
n=n.aSv(B.cH(0,C.k.a6(x*1e6),0,0,0))}e.ti(e.gmw().c42(a0.e,n,a0.d))}}},
gaG_(){var x,w,v=this.db
if(v==null){v=y.E
x=B.I(D.cmK,v)
C.c.v(x,D.dRJ)
x=x.length
w=0
for(;w<x;++w);v=this.db=B.K(y.N,v)}return v},
bYT(d){var x=this.dx
if(x)return
this.dx=!0
B.HF().$1("youtube_player: hiding or intercepting player UI elements is not supported on this platform (web); ignoring.")},
bIQ(d){this.ti(this.gmw().c2J(d))},
bQG(d,e){var x,w=this
if(w.cx)return
if((w.Q.a.a&30)!==0){x=w.CW
if(x!=null)x.$2(d,e)}else w.ax.push(new B.X(d,e))},
aLB(d){return this.bQG(d,C.kU)},
Sy(d){var x=C.kU
return this.bNq(d)},
bNq(d){var x=0,w=B.m(y.X),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Sy=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=C.kU
if(s.cx){v=null
x=1
break}u=4
x=7
return B.b(s.Q.a,$async$Sy)
case 7:r=f
x=8
return B.b(J.eCO(r,d,o),$async$Sy)
case 8:q=f
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
q=B.a2(n)
if(q instanceof A.aiS){v=null
x=1
break}else if(q instanceof B.j7){v=null
x=1
break}else if(q instanceof B.zD){v=null
x=1
break}else throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$Sy,w)},
b43(){var x,w=this
if(!w.cy||w.cx)return
w.cy=!1
x=$.c1X
if(x!=null&&x!==w&&!x.cx)x.aLB(D.dxX)
$.c1X=w
w.aLB(D.dxW)},
a8H(){var x=0,w=B.m(y.x),v,u=this,t
var $async$a8H=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(u.Sy(C.Sn),$async$a8H)
case 3:v=t.D(e,!0)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$a8H,w)},
aM(d){var x,w,v,u=this
if(u.cx)return
u.cx=!0
C.c.a9(u.ax)
if($.c1X===u)$.c1X=null
x=u.Q
w=x.a
if((w.a&30)===0){B.Pw(w,y.y)
x.it(D.Ym)}x=u.as
w=x.a
if((w.a&30)===0){B.Pw(w,y.y)
x.it(D.Ym)}for(x=u.at,w=x.length,v=0;v<x.length;x.length===w||(0,B.J)(x),++v)x[v].V(0)
x=u.CW
if(x!=null)x.m()
x=y.B
A.eI_(new B.aJ(u.x.aM(0),u.y.aM(0),u.z.aM(0)),x,x,x)}}
A.aiS.prototype={$ibD:1}
A.bE6.prototype={
P(){return"PointerEvents."+this.b}}
A.bEX.prototype={
P(){return"ProgressBarColor."+this.b}}
A.c1Y.prototype={}
A.ahH.prototype={
aSR(d,e,f,g){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=d==null?x.c:d
return new A.ahH(w,v,u,e==null?x.d:e)},
c3R(d,e,f){return this.aSR(d,null,e,f)},
aSv(d){return this.aSR(null,d,null,null)},
u(d,e){var x,w=this
if(e==null)return!1
x=!1
if(e instanceof A.ahH)if(e.a===w.a)if(e.b===w.b)if(e.c===w.c)x=e.d.a===w.d.a
return x},
gG(d){var x=this
return B.aU(x.a,x.b,x.c,x.d,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
q(d){var x=this
return"YoutubeMetaData("+x.a+', "'+x.b+'" by '+x.c+", "+C.m.ag(x.d.a,1e6)+"s)"}}
A.ahK.prototype={
u(d,e){var x
if(e==null)return!1
if(e instanceof A.ahK){x=e.a
x=x.a===this.a.a&&e.b===this.b}else x=!1
return x},
gG(d){return B.aU(this.a,this.b,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Ms.prototype={
wx(d,e,f,g,h,i,j,k,l,m,a0){var x=this,w=f==null?x.a:f,v=m==null?x.b:m,u=l==null?x.c:l,t=k==null?x.d:k,s=d==null?x.e:d,r=i==null?x.f:i,q=e==null?x.r:e,p=h==null?x.w:h,o=g==null?x.x:g,n=a0==null?x.y:a0
return new A.Ms(w,v,u,t,s,r,q,p,o,n,j==null?x.z:j)},
aSz(d){var x=null
return this.wx(x,x,x,x,x,d,x,x,x,x,x)},
c2J(d){var x=null
return this.wx(x,x,d,x,x,x,x,x,x,x,x)},
c2S(d){var x=null
return this.wx(x,x,x,x,d,x,x,x,x,x,x)},
c4k(d,e,f,g,h){var x=null
return this.wx(d,e,x,x,x,x,f,x,g,h,x)},
c37(d){var x=null
return this.wx(x,x,x,x,x,x,x,x,d,x,x)},
c36(d){var x=null
return this.wx(x,x,x,x,x,x,x,d,x,x,x)},
c2o(d){var x=null
return this.wx(d,x,x,x,x,x,x,x,x,x,x)},
c2F(d){var x=null
return this.wx(x,d,x,x,x,x,x,x,x,x,x)},
c42(d,e,f){var x=null
return this.wx(x,x,x,d,x,x,e,x,x,x,f)},
u(d,e){var x=this
if(e==null)return!1
return e instanceof A.Ms&&e.a===x.a&&e.b===x.b&&e.c===x.c&&e.d==x.d&&e.e===x.e&&e.f==x.f&&e.r===x.r&&e.w===x.w&&e.x===x.x&&e.y===x.y&&e.z.u(0,x.z)},
gG(d){var x=this
return B.aU(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
q(d){var x=this
return"YoutubePlayerValue("+x.b.q(0)+", rate: "+B.n(x.c)+", fullscreen: "+x.a+", muted: "+x.x+", volume: "+x.y+", error: "+x.e.q(0)+", "+x.z.q(0)+")"}}
A.ahJ.prototype={
J(){return new A.arG(B.a([],y.F),null)}}
A.arG.prototype={
gxx(){this.a.toString
return!1},
a2(){this.bbh()
this.TW(this.a.c)},
aI(d){var x,w,v,u=this
u.aS(d)
x=d.c
w=u.a.c
if(x!==w){u.d=null
u.TW(w)}w=u.a
v=w.c
if(x!==v){u.aHw()
u.alI()}else if(!d.f.u(0,w.f)){x=u.d
if(x!=null){w=u.a.f
x=x.e
x===$&&B.e()
x.style.backgroundColor=B.epA(w)}}u.a.toString},
TW(d){return this.bi4(d)},
bi4(d){var x=0,w=B.m(y.H),v,u=this,t,s
var $async$TW=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:s=u.a
s.toString
d.id=!1
d.k1=s.f
d.bsA()
x=3
return B.b(d.as.a,$async$TW)
case 3:t=f
if(u.c==null||d!==u.a.c){x=1
break}u.l(new A.dMX(u,t))
case 1:return B.k(v,w)}})
return B.l($async$TW,w)},
ah(){this.b4()
this.aHw()
this.alI()},
a5y(){var x,w,v,u,t=this
for(x=t.e,w=x.length,v=t.galH(),u=0;u<x.length;x.length===w||(0,B.J)(x),++u)x[u].T(0,v)
C.c.a9(x)
x=t.r
if(x!=null)x.V(0)
t.r=null},
aHw(){var x,w,v,u,t=this
t.a5y()
x=t.a.c.cy
if(!x)return
x=t.c
x.toString
w=B.nK(x,null)
for(x=t.e,v=t.galH();w!=null;){u=w.d
u.ai(0,v)
x.push(u)
u=w.c
u.toString
w=B.nK(u,null)}},
alI(){var x=this,w=!0
if(x.c!=null)if(!x.f)w=!x.a.c.cy
if(w)return
x.f=!0
$.eD.p1$.push(new A.dMY(x))},
bYr(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
if(!B.nP(m).a)return 0
x=o.c.gaC()
if(!(x instanceof B.ax)||x.y==null||x.fy==null)return 0
m=x.bW(0,n)
w=x.gO(0)
v=B.k6(m,new B.ac(0,0,0+w.a,0+w.b))
u=(v.c-v.a)*(v.d-v.b)
if(u<=0)return 0
m=o.c
m.toString
m=B.nS(m).gAz()
w=$.kk()
t=w.d
m=m.fz(0,t==null?w.gff():t)
s=v.h6(new B.ac(0,0,0+m.a,0+m.b))
m=o.c
m.toString
r=B.nK(m,n)
for(;;){if(r!=null)m=!(s.a>=s.c||s.b>=s.d)
else m=!1
if(!m)break
q=r.c.gaC()
if(q instanceof B.ax){m=q.fy!=null
p=q}else{p=n
m=!1}if(m){m=p.bW(0,n)
w=p.fy
if(w==null)w=B.az(B.aX("RenderBox was not laid out: "+B.aA(p).q(0)+"#"+B.dD(p)))
s=s.h6(B.k6(m,new B.ac(0,0,0+w.a,0+w.b)))}m=r.c
m.toString
r=B.nK(m,n)}if(s.gae(0))return 0
return(s.c-s.a)*(s.d-s.b)/u},
m(){this.a5y()
this.a_()},
A(d){var x,w,v,u,t=this,s=null
t.GI(d)
x=t.d
w=t.a.f
v=B.a([],y.p)
if(x!=null){t.a.toString
v.push(new B.da(B.aal(B.a6(["id",x.a],y.N,y.S),C.t4,"np.com.sarbagyastha.youtube_player/web"),s))}u=t.a
return new E.jk(u.d,new B.fs(w,!0,new B.aK(C.Q,s,C.bK,C.u,v,s),s),s)}}
A.au2.prototype={
a2(){this.a7()
this.a.toString},
ih(){var x=this.jl$
if(x!=null){x.au()
x.eX()
this.jl$=null}this.qq()}}
A.aEG.prototype={
ka(){var x=this.c
if(x!=null)x.V(0)
this.b.sB(0,!1)},
m(){var x=this.c
if(x!=null)x.V(0)
x=this.b
x.a4$=$.aB()
x.Y$=0}}
A.aEH.prototype={
dN(d){return d.f!==this.f}}
A.aLw.prototype={}
A.aBp.prototype={$ic1V:1}
A.ahI.prototype={
J(){var x=y.z
return new A.arF(new B.ch(null,x),new B.ch(null,x),C.Hw,null)}}
A.arF.prototype={
ga3L(){var x=this.d
if(x===$){this.a.toString
x=this.d=new A.aEG(C.p7,new B.dP(!0,$.aB()))}return x},
ga1L(){var x=this,w=x.e
return w===$?x.e=new A.aBp(x.gbsB(),x.gbtw(),!1,$.aB()):w},
gxx(){this.a.toString
return!1},
a2(){var x,w=this
w.bbi()
x=w.a.c.x
w.x=new B.ec(x,B.M(x).i("ec<1>")).d_(w.gaIE())},
aI(d){var x,w=this
w.aS(d)
if(d.c!==w.a.c){x=w.x
if(x!=null)x.V(0)
x=w.a.c.x
w.x=new B.ec(x,B.M(x).i("ec<1>")).d_(w.gaIE())
w.y=C.Hw}w.a.toString},
ah(){var x,w,v,u=this
u.b4()
x=u.c
x.toString
w=B.ae(x,C.kp,y.w).w.gjR(0)
v=u.z
u.z=w
if(v!=null)if(v!==w)u.a.toString
return},
bJa(d){var x,w=this,v=d.a,u=w.ga1L(),t=u.a
if(v!==t){u.y=v
u.sB(0,v)
w.a.toString}x=d.b
A:{if(C.w1===x){if(w.y!==C.w1){$.e9z=w
v=w.ga3L()
u=v.c
if(u!=null)u.V(0)
v.c=B.cD(v.a,v.gc8w())}break A}if(C.arN===x||C.Sp===x||C.arM===x){v=w.ga3L()
u=v.c
if(u!=null)u.V(0)
v.b.sB(0,!0)
break A}break A}w.y=x},
bsC(d){this.a.c.a8H()
return},
btx(){var x=this.a.c
if(!x.cx){x=x.CW
if(x!=null)x.aU2(0)}return null},
bk8(d,e){var x,w,v=this,u=v.a.c,t=B.aw(d)
v.a.toString
x=v.ga1L()
w=v.ga3L()
v.a.toString
A:{break A}return new B.hR(new A.aLw(x,new A.aEH(w,new A.ahJ(u,e,C.au7,t.ax.k2,!1,!0,null,v.f),null),null),v.r)},
A(d){this.GI(d)
return new B.f2(this.ga1L(),new A.dMZ(this),null,null,y.A)},
m(){var x=this,w=x.x
if(w!=null)w.V(0)
if($.e9z===x)$.e9z=null
w=x.ga1L()
w.a4$=$.aB()
w.Y$=0
x.ga3L().m()
x.a_()}}
A.au3.prototype={
a2(){this.a7()
this.a.toString},
ih(){var x=this.jl$
if(x!=null){x.au()
x.eX()
this.jl$=null}this.qq()}}
A.pe.prototype={
q(d){return"PlayerElement("+this.a+")"},
gbJ(d){return this.a}}
A.boz.prototype={
P(){return"FullscreenOrientation."+this.b}}
A.c1W.prototype={}
var z=a.updateTypes(["~()","a9<~>()","C(oP)","oP()","~(rk)","~(C)","~(Ms)","~({lock!C})"])
A.boI.prototype={
$1(d){var x=this,w=x.a,v=x.b
if(d===0)w.cW(0,new B.aJ(v.gB(0),x.c.gB(0),x.d.gB(0)))
else{v=v.c
if(v==null)v=x.c.c
w.it(new B.Zl(v==null?x.d.c:v,d))}},
$S:27}
A.cGb.prototype={
$0(){},
$S:0}
A.e0M.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=B.a5(w,d,e)},
$S:34}
A.bbw.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.bbx.prototype={
$0(){return C.c.gN(D.py)},
$S:z+3}
A.dMX.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.dMY.prototype={
$1(d){var x,w=this.a
w.f=!1
if(w.c==null)return
if(!w.a.c.cy)w.a5y()
else if(w.bYr()>=0.5){w.a.c.b43()
w.a5y()}else if(w.e.length===0){x=w.r
if(x!=null)x.V(0)
w.r=B.cD(C.ha,w.galH())}},
$S:5}
A.dMZ.prototype={
$3(d,e,f){var x=this.a
x.a.toString
x=x.bk8(d,1.7777777777777777)
return x},
$S:1109};(function aliases(){var x=A.au2.prototype
x.bbh=x.a2
x=A.au3.prototype
x.bbi=x.a2})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u,v=a.installInstanceTearOff
x(A.amJ.prototype,"gbwA","a25",1)
var u
w(u=A.aLy.prototype,"gbIE","bIF",4)
w(u,"gbIP","bIQ",5)
x(A.arG.prototype,"galH","alI",0)
x(A.aEG.prototype,"gc8w","ka",0)
w(u=A.arF.prototype,"gaIE","bJa",6)
v(u,"gbsB",0,0,null,["$1$lock"],["bsC"],7,0,0)
x(u,"gbtw","btx",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.bA,[A.boI,A.bbw,A.dMY,A.dMZ])
w(B.Q,[A.ZE,A.ahJ,A.ahI])
w(B.Z,[A.amJ,A.au2,A.au3])
w(B.c7,[A.cGb,A.bbx,A.dMX])
v(A.e0M,B.cn)
w(B.T,[A.oP,A.mP,A.aLy,A.aiS,A.c1Y,A.ahH,A.ahK,A.Ms,A.aEG,A.pe,A.c1W])
w(B.eR,[A.ag4,A.bE6,A.bEX,A.boz])
v(A.arG,A.au2)
v(A.aEH,B.cV)
v(A.aLw,B.r5)
v(A.aBp,B.dP)
v(A.arF,A.au3)
x(A.au2,B.Ax)
x(A.au3,B.Ax)})()
B.bl(b.typeUniverse,JSON.parse('{"ZE":{"Q":[],"h":[]},"amJ":{"Z":["ZE"]},"aiS":{"bD":[]},"ahJ":{"Q":[],"h":[]},"arG":{"Z":["ahJ"]},"aEH":{"cV":[],"d_":[],"h":[]},"c1V":{"aP":[]},"aLw":{"r5":["c1V"],"cV":[],"d_":[],"h":[],"r5.T":"c1V"},"aBp":{"dP":["C"],"c1V":[],"aP":[]},"ahI":{"Q":[],"h":[]},"arF":{"Z":["ahI"]}}'))
var y=(function rtii(){var x=B.G
return{P:x("o<ID>"),r:x("o<+(mp,N<T?>)>"),F:x("o<ot>"),b:x("o<nM<T?>>"),s:x("o<c>"),p:x("o<h>"),a:x("o<tS<@>>"),z:x("ch<Z<Q>>"),w:x("dc"),D:x("ff0"),K:x("T"),E:x("pe"),N:x("c"),O:x("z<c>"),A:x("f2<C>"),y:x("aLz"),t:x("fb<Ms>"),v:x("fb<ahK>"),n:x("fb<~>"),Y:x("bL<aLz>"),G:x("b0<aLz>"),x:x("C"),B:x("@"),S:x("p"),X:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Ym=new A.aiS()
D.a1T=new B.P(5,2,5,2)
D.fw3=new A.boz(0,"landscape")
D.bs2=new B.ai(62272,"MaterialIcons",!1)
D.bs3=new B.ai(62274,"MaterialIcons",!1)
D.c73=x([C.D8,C.D9],y.P)
D.aQh=new A.oP("iniciante","Para Iniciantes","videoaulas_iniciante",C.bk,C.co,!1)
D.aQg=new A.oP("areas","\xc1reas do Direito","videoaulas_areas_direito",C.o,C.eg,!0)
D.aQf=new A.oP("oab-primeira-fase","OAB 1\xaa Fase","videoaulas_oab_primeira_fase",C.cA,C.k9,!0)
D.aQi=new A.oP("oab-segunda-fase","OAB 2\xaa Fase","videoaulas_oab_segunda_fase",C.hv,C.Pf,!0)
D.py=x([D.aQh,D.aQg,D.aQf,D.aQi],B.G("o<oP>"))
D.a8u=x([C.y6],y.P)
D.dxJ=new A.pe("youtubeLogo")
D.dxI=new A.pe("watchOnYoutube")
D.dxG=new A.pe("title")
D.dxy=new A.pe("channel")
D.dxF=new A.pe("shareButton")
D.dxH=new A.pe("watchLaterButton")
D.dxA=new A.pe("copyLinkButton")
D.dxD=new A.pe("moreVideos")
D.dxE=new A.pe("relatedVideo")
D.dxB=new A.pe("endScreen")
D.dxC=new A.pe("infoCards")
D.dxz=new A.pe("contextMenu")
D.cmK=x([D.dxJ,D.dxI,D.dxG,D.dxy,D.dxF,D.dxH,D.dxA,D.dxD,D.dxE,D.dxB,D.dxC,D.dxz],B.G("o<pe>"))
D.cL0=x([" | "," \u2013 "," \u2014 "," - "],y.s)
D.cN0=x(["http://","https://","www.","inscreva","inscricoes","inscricao","adquira","compre","membros","instagram","telegram","whatsapp","cupom","desconto","link na descricao","primeiros passos no direito: o metodo","videos exclusivos","inclui resumos, mapa mental, flashcards e questoes comentadas"],y.s)
D.dxW=new B.mp(6,"playVideo")
D.dxX=new B.mp(7,"pauseVideo")
D.fwf=new A.bE6(1,"initial")
D.fwh=new A.bEX(1,"white")
D.dRJ=new B.c0(C.cI,0,B.G("c0<pe>"))
D.dXD=new A.ag4(2,"immersiveSticky")
D.avl=new A.ag4(3,"edgeToEdge")
D.dXE=new A.ag4(4,"manual")
D.fdZ=new B.z("videoaulas-girar-tela",y.O)
D.ffl=new B.z("videoaulas-player-inline",y.O)
D.fn6=new A.ahH("","","",C.a_)
D.fn7=new A.c1Y("pt","pt")})();(function staticFields(){$.c1X=null
$.e9z=null})()};
(a=>{a["g451lYn3yEPOGkjsPx0Xt9khMXc="]=a.current})($__dart_deferred_initializers__);