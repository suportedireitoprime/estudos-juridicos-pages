((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
eKa(d,e,f,g){var x=e.i("@<0>").cA(f).cA(g),w=new B.b0($.bd,x.i("b0<+(1,2,3)>")),v=new B.u_(d.a,e.i("u_<0>")),u=new B.u_(d.b,f.i("u_<0>")),t=new B.u_(d.c,g.i("u_<0>"))
B.epZ(B.a([v,u,t],y.a),new A.bp_(new B.vG(w,x.i("vG<+(1,2,3)>")),v,u,t))
return w},
bp_:function bp_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ZL:function ZL(d,e,f){this.c=d
this.d=e
this.a=f},
an_:function an_(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cGK:function cGK(){},
qP(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
edM(d){var x
if(typeof d=="number")x=C.k.ab(d)
else{x=B.ba(A.qP(d),null)
if(x==null)x=0}return x},
a5v(d){var x={}
x.a=d.toLowerCase()
F.mK.ar(0,new A.e2l(x))
return C.b.p(x.a)},
eFI(d){var x=A.qP(d),w=B.V("\\s+",!0,!1,!1,!1),v=B.a4(x,w," ")
x=v.length
if(x===0)return""
if(C.c.aO(D.cN9,C.b.gdW(A.a5v(v))))return""
return x>900?C.b.p(C.b.Z(v,0,897))+"...":v},
eFJ(d,e,f){var x,w,v,u,t,s=C.b.p(f)
for(x=0;x<4;++x){w=C.b.cc(s,D.cL9[x])
if(w>12){v=C.b.p(C.b.Z(s,0,w))
s=v
break}}u=B.V("[.!?]+$",!0,!1,!1,!1)
s=B.a4(s,u,"")
if(s.length===0)s="o tema desta aula"
t=C.b.p(d)
if(t.length===0)t="Direito"
return(e==="iniciante"?"Nesta aula introdut\xf3ria de "+t+", voc\xea estuda "+s+" em linguagem direta, sem pressupor base anterior.":"Nesta aula de "+t+", voc\xea estuda "+s+" com foco no que precisa ser compreendido e aplicado.")+" O conte\xfado organiza o conceito, os elementos essenciais e a aplica\xe7\xe3o pr\xe1tica do tema, para revisar com seguran\xe7a e ligar a teoria aos casos e \xe0s quest\xf5es."},
bbO(d,e){var x,w,v,u,t,s,r,q,p="catalogo",o=A.qP(e.h(0,"video_id")),n=A.qP(e.h(0,"thumb")).length!==0?A.qP(e.h(0,"thumb")):A.qP(e.h(0,"thumbnail"))
if(n.length===0&&o.length!==0)n="https://i.ytimg.com/vi/"+o+"/hqdefault.jpg"
x=A.qP(e.h(0,p)).length===0?d:A.qP(e.h(0,p))
w=A.qP(e.h(0,"id")).length===0?o:A.qP(e.h(0,"id"))
v=A.qP(e.h(0,"titulo"))
u=A.qP(e.h(0,"area")).length===0?"Fundamentos do Direito":A.qP(e.h(0,"area"))
t=e.h(0,"ordem")
t=A.edM(t==null?e.h(0,"numero"):t)
s=e.h(0,"duracao_segundos")
s=A.edM(s==null?e.h(0,"duracao_seg"):s)
r=A.qP(e.h(0,"canal"))
q=C.b.p(A.eFI(e.h(0,"sobre_aula")))
if(q.length===0)q=A.eFJ(u,x,v)
return new A.mS(x,w,o,v,u,n,r,q,A.a5v(v+" "+u+" "+r),t,s)},
e2l:function e2l(d){this.a=d},
oU:function oU(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h
_.r=i},
mS:function mS(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bbP:function bbP(d){this.a=d},
bbQ:function bbQ(){},
eur(d){var x,w,v=B.a([],y.s)
for(x=d.length,w=0;w<x;++w)v.push(d[w].q(0))
return v},
aKg(d){var x=0,w=B.m(y.H)
var $async$aKg=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:x=2
return B.b(C.fj.eC("SystemChrome.setPreferredOrientations",A.eur(d),y.H),$async$aKg)
case 2:return B.k(null,w)}})
return B.l($async$aKg,w)},
agg(d){var x=0,w=B.m(y.H),v
var $async$agg=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:v=y.H
x=d!==D.dXI?2:4
break
case 2:x=5
return B.b(C.fj.eC("SystemChrome.setEnabledSystemUIMode",d.P(),v),$async$agg)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.fj.eC("SystemChrome.setEnabledSystemUIOverlays",A.eur(null),v),$async$agg)
case 6:case 3:return B.k(null,w)}})
return B.l($async$agg,w)},
agk:function agk(d,e){this.a=d
this.b=e},
aLZ:function aLZ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aj7:function aj7(){},
bEq:function bEq(d,e){this.a=d
this.b=e},
bFg:function bFg(d,e){this.a=d
this.b=e},
c2u:function c2u(d,e){this.b=d
this.x=e},
ahX:function ahX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ai_:function ai_(d,e){this.a=d
this.b=e},
Mw:function Mw(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
ahZ:function ahZ(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
arY:function arY(d,e){var _=this
_.d=null
_.e=d
_.f=!1
_.r=null
_.jn$=e
_.c=_.a=null},
dNZ:function dNZ(d,e){this.a=d
this.b=e},
dO_:function dO_(d){this.a=d},
auk:function auk(){},
aF5:function aF5(d,e){this.a=d
this.b=e
this.c=null},
aF6:function aF6(d,e,f){this.f=d
this.b=e
this.a=f},
aLX:function aLX(d,e,f){this.f=d
this.b=e
this.a=f},
aBQ:function aBQ(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=!1
_.a=f
_.X$=0
_.a4$=g
_.bc$=_.bp$=0},
ahY:function ahY(d,e){this.c=d
this.a=e},
arX:function arX(d,e,f,g){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.x=_.w=null
_.y=f
_.z=null
_.jn$=g
_.c=_.a=null},
dO0:function dO0(d){this.a=d},
aul:function aul(){},
pj:function pj(d){this.a=d},
boR:function boR(d,e){this.a=d
this.b=e},
c2s:function c2s(d,e,f,g,h,i,j){var _=this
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
A=a.updateHolder(c[125],A)
D=c[1035]
E=c[302]
F=c[467]
A.ZL.prototype={
J(){return new A.an_()},
gaq(){return this.d}}
A.an_.prototype={
a2(){var x,w,v,u,t,s=null
this.a7()
x=this.a.c
w=$.bd
v=y.G
u=y.Y
t=new A.aLZ(D.fnp,s,s,s,x,new B.fb(s,s,y.t),new B.fb(s,s,y.v),new B.fb(s,s,y.n),new B.bK(new B.b0(w,v),u),new B.bK(new B.b0(w,v),u),B.a([],y.b),B.a([],y.r))
t.f=x
t.cy=!0
this.d=t
B.KI("youtube_interno",s)},
a2c(){var x=0,w=B.m(y.H),v=this,u
var $async$a2c=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:u=!v.e
v.e=u
x=2
return B.b(A.aKg(u?D.c7c:D.a8y),$async$a2c)
case 2:if(v.c!=null)v.l(new A.cGK())
return B.k(null,w)}})
return B.l($async$a2c,w)},
m(){A.aKg(D.a8y)
var x=this.d
if(x!=null)x.aM(0)
this.a_()},
A(d){var x,w,v,u=null,t=this.d
t.toString
x=C.D.j(0.62)
w=this.e
v=w?"Voltar a tela em p\xe9":"Girar a tela"
return new B.aL(C.Q,u,C.X,C.u,B.a([new A.ahY(t,u),B.bb(10,B.b4(!1,C.H,!0,u,B.be(u,u,u,u,B.an(w?D.bs9:D.bsa,C.f,u,u,u,u),u,D.feb,this.gbxb(),u,u,u,v,u),C.h,x,0,u,u,C.bb,u,u,C.T),u,u,u,10,u,u)],y.p),D.ffz)}}
A.oU.prototype={
gaq(){return this.b}}
A.mS.prototype={
gwv(){return C.c.eW(D.pz,new A.bbP(this),new A.bbQ())},
gdz(){var x,w,v,u=this.z
if(u<=0)return""
x=C.m.af(u,3600)
w=C.m.af(C.m.a3(u,3600),60)
v=C.m.a3(u,60)
return x>0?""+x+":"+C.b.aQ(C.m.q(w),2,"0")+":"+C.b.aQ(C.m.q(v),2,"0"):""+w+":"+C.b.aQ(C.m.q(v),2,"0")},
gaq(){return this.d}}
A.agk.prototype={
P(){return"SystemUiMode."+this.b}}
A.aLZ.prototype={
gmy(){var x=this.ay
return x===$?this.ay=new A.Mw(!1,C.Hz,1,null,C.W4,null,!1,!1,!1,100,D.fno):x},
bt3(){var x=this
if(x.go||x.cx)return
x.go=!0
x.a0R()},
a0R(){var x=0,w=B.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a0R=B.i(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
o=$.epj
if(o==null)o=B.ay(B.bW("youtube_player has no implementation for this platform. Supported: Android, iOS, macOS, web, Windows, Linux."))
n=s.a
m=s.gaGk()
l=B.N(m).i("bp<2>")
B.ct(new B.bp(m,l),l.i("M.E"))
l=s.f
m=s.id
k=s.k1
j=y.N
i=y.K
h=B.J(j,i)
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
n=B.c8(h,j,i)
m=m?"none":"initial"
x=7
return B.b(o.a84(new A.c2s(n,l,"https://www.youtube-nocookie.com",k,!1,m,B.cM(0,0,100,0,0))),$async$a0R)
case 7:r=a0
if(s.cx){r.m()
x=1
break}s.CW=r
o=s.gaGk().a!==0
if(o)s.bZB(r)
o=s.at
n=r.at
o.push(new B.ee(n,B.N(n).i("ee<1>")).d0(s.gbJd()))
o.push(B.aQi(null,y.D))
n=r.ax
o.push(new B.ee(n,B.N(n).i("ee<1>")).d0(s.gbJo()))
s.as.cX(0,r)
u=2
x=6
break
case 4:u=3
e=t.pop()
q=B.a2(e)
p=new B.aLY(B.n(q))
s.tl(s.gmy().aSW(p))
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$a0R,w)},
tl(d){var x=this
if(x.cx||d.u(0,x.gmy()))return
x.ay=d
x.x.E(0,d)},
bJe(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
A:{if(a0 instanceof B.adM){e.tl(e.gmy().c3z(!0))
x=e.Q
if((x.a.a&30)===0){w=e.CW
w.toString
for(v=e.ax,u=v.length,t=0;t<v.length;v.length===u||(0,B.K)(v),++t){s=v[t]
w.$2(s.a,s.b)}C.c.a9(v)
x.cX(0,w)}break A}x=a0 instanceof B.afX
r=d
q=d
p=d
if(x){o=a0.a
r=a0.b
q=a0.c
p=a0.d}else o=d
if(x){n=e.gmy().z
if(r!=null){x=r.a.length!==0
m=r}else{m=d
x=!1}if(x){x=m.a
w=m.b
n=n.c4y(m.c,w,x)}if(q!=null){x=q>0
l=q}else{l=d
x=!1}if(x){e.fx=l
n=n.aSS(B.cM(0,C.k.a6(l*1e6),0,0,0))}k=o===C.Sp||o===C.Sr
x=e.gmy()
if(p==null)w=k?1:d
else w=p
v=o===C.w_
u=v?C.W4:d
e.tl(x.c51(u,v?!1:d,n,w,o))
break A}x=a0 instanceof B.adg
j=x?a0.a:d
if(x){e.tl(e.gmy().c3P(j))
break A}x=a0 instanceof B.adf
i=x?a0.a:d
if(x){e.tl(e.gmy().c3O(i))
break A}h=a0 instanceof B.a9s
if(h)g=a0.a
else g=d
if(h){e.tl(e.gmy().c35(g))
break A}if(a0 instanceof B.a6V){e.tl(e.gmy().c3m(!0))
break A}if(a0 instanceof B.a6B){e.z.E(0,d)
break A}h=a0 instanceof B.abA
if(h)g=a0.a
else g=d
if(h){e.tl(e.gmy().aSW(g))
break A}if(a0 instanceof B.agR){x=e.y
if(x.d!=null)x.E(0,new A.ai_(B.cM(0,C.k.a6(a0.a*1e6),0,0,0),a0.b))
x=a0.c
f=x>0&&x!==e.fx
if(!f&&a0.e===e.gmy().x&&a0.d===e.gmy().y)return
n=e.gmy().z
if(f){e.fx=x
n=n.aSS(B.cM(0,C.k.a6(x*1e6),0,0,0))}e.tl(e.gmy().c4K(a0.e,n,a0.d))}}},
gaGk(){var x,w,v=this.db
if(v==null){v=y.E
x=B.I(D.cmV,v)
C.c.v(x,D.dRO)
x=x.length
w=0
for(;w<x;++w);v=this.db=B.J(y.N,v)}return v},
bZB(d){var x=this.dx
if(x)return
this.dx=!0
B.HL().$1("youtube_player: hiding or intercepting player UI elements is not supported on this platform (web); ignoring.")},
bJp(d){this.tl(this.gmy().c3q(d))},
bRm(d,e){var x,w=this
if(w.cx)return
if((w.Q.a.a&30)!==0){x=w.CW
if(x!=null)x.$2(d,e)}else w.ax.push(new B.W(d,e))},
aLY(d){return this.bRm(d,C.kV)},
SE(d){var x=C.kV
return this.bO5(d)},
bO5(d){var x=0,w=B.m(y.X),v,u=2,t=[],s=this,r,q,p,o,n
var $async$SE=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=C.kV
if(s.cx){v=null
x=1
break}u=4
x=7
return B.b(s.Q.a,$async$SE)
case 7:r=f
x=8
return B.b(J.eEZ(r,d,o),$async$SE)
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
if(q instanceof A.aj7){v=null
x=1
break}else if(q instanceof B.j9){v=null
x=1
break}else if(q instanceof B.zL){v=null
x=1
break}else throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$SE,w)},
b4s(){var x,w=this
if(!w.cy||w.cx)return
w.cy=!1
x=$.c2t
if(x!=null&&x!==w&&!x.cx)x.aLY(D.dy2)
$.c2t=w
w.aLY(D.dy1)},
a8M(){var x=0,w=B.m(y.x),v,u=this,t
var $async$a8M=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(u.SE(C.So),$async$a8M)
case 3:v=t.E(e,!0)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$a8M,w)},
aM(d){var x,w,v,u=this
if(u.cx)return
u.cx=!0
C.c.a9(u.ax)
if($.c2t===u)$.c2t=null
x=u.Q
w=x.a
if((w.a&30)===0){B.Px(w,y.y)
x.iu(D.Yp)}x=u.as
w=x.a
if((w.a&30)===0){B.Px(w,y.y)
x.iu(D.Yp)}for(x=u.at,w=x.length,v=0;v<x.length;x.length===w||(0,B.K)(x),++v)x[v].V(0)
x=u.CW
if(x!=null)x.m()
x=y.B
A.eKa(new B.aK(u.x.aM(0),u.y.aM(0),u.z.aM(0)),x,x,x)}}
A.aj7.prototype={$ibF:1}
A.bEq.prototype={
P(){return"PointerEvents."+this.b}}
A.bFg.prototype={
P(){return"ProgressBarColor."+this.b}}
A.c2u.prototype={}
A.ahX.prototype={
aTd(d,e,f,g){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=d==null?x.c:d
return new A.ahX(w,v,u,e==null?x.d:e)},
c4y(d,e,f){return this.aTd(d,null,e,f)},
aSS(d){return this.aTd(null,d,null,null)},
u(d,e){var x,w=this
if(e==null)return!1
x=!1
if(e instanceof A.ahX)if(e.a===w.a)if(e.b===w.b)if(e.c===w.c)x=e.d.a===w.d.a
return x},
gG(d){var x=this
return B.aU(x.a,x.b,x.c,x.d,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
q(d){var x=this
return"YoutubeMetaData("+x.a+', "'+x.b+'" by '+x.c+", "+C.m.af(x.d.a,1e6)+"s)"}}
A.ai_.prototype={
u(d,e){var x
if(e==null)return!1
if(e instanceof A.ai_){x=e.a
x=x.a===this.a.a&&e.b===this.b}else x=!1
return x},
gG(d){return B.aU(this.a,this.b,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Mw.prototype={
wB(d,e,f,g,h,i,j,k,l,m,a0){var x=this,w=f==null?x.a:f,v=m==null?x.b:m,u=l==null?x.c:l,t=k==null?x.d:k,s=d==null?x.e:d,r=i==null?x.f:i,q=e==null?x.r:e,p=h==null?x.w:h,o=g==null?x.x:g,n=a0==null?x.y:a0
return new A.Mw(w,v,u,t,s,r,q,p,o,n,j==null?x.z:j)},
aSW(d){var x=null
return this.wB(x,x,x,x,x,d,x,x,x,x,x)},
c3q(d){var x=null
return this.wB(x,x,d,x,x,x,x,x,x,x,x)},
c3z(d){var x=null
return this.wB(x,x,x,x,d,x,x,x,x,x,x)},
c51(d,e,f,g,h){var x=null
return this.wB(d,e,x,x,x,x,f,x,g,h,x)},
c3P(d){var x=null
return this.wB(x,x,x,x,x,x,x,x,d,x,x)},
c3O(d){var x=null
return this.wB(x,x,x,x,x,x,x,d,x,x,x)},
c35(d){var x=null
return this.wB(d,x,x,x,x,x,x,x,x,x,x)},
c3m(d){var x=null
return this.wB(x,d,x,x,x,x,x,x,x,x,x)},
c4K(d,e,f){var x=null
return this.wB(x,x,x,d,x,x,e,x,x,x,f)},
u(d,e){var x=this
if(e==null)return!1
return e instanceof A.Mw&&e.a===x.a&&e.b===x.b&&e.c===x.c&&e.d==x.d&&e.e===x.e&&e.f==x.f&&e.r===x.r&&e.w===x.w&&e.x===x.x&&e.y===x.y&&e.z.u(0,x.z)},
gG(d){var x=this
return B.aU(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
q(d){var x=this
return"YoutubePlayerValue("+x.b.q(0)+", rate: "+B.n(x.c)+", fullscreen: "+x.a+", muted: "+x.x+", volume: "+x.y+", error: "+x.e.q(0)+", "+x.z.q(0)+")"}}
A.ahZ.prototype={
J(){return new A.arY(B.a([],y.F),null)}}
A.arY.prototype={
gxA(){this.a.toString
return!1},
a2(){this.bbG()
this.U0(this.a.c)},
aI(d){var x,w,v,u=this
u.aT(d)
x=d.c
w=u.a.c
if(x!==w){u.d=null
u.U0(w)}w=u.a
v=w.c
if(x!==v){u.aHS()
u.alZ()}else if(!d.f.u(0,w.f)){x=u.d
if(x!=null){w=u.a.f
x=x.e
x===$&&B.e()
x.style.backgroundColor=B.ers(w)}}u.a.toString},
U0(d){return this.biv(d)},
biv(d){var x=0,w=B.m(y.H),v,u=this,t,s
var $async$U0=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:s=u.a
s.toString
d.id=!1
d.k1=s.f
d.bt3()
x=3
return B.b(d.as.a,$async$U0)
case 3:t=f
if(u.c==null||d!==u.a.c){x=1
break}u.l(new A.dNZ(u,t))
case 1:return B.k(v,w)}})
return B.l($async$U0,w)},
ah(){this.b4()
this.aHS()
this.alZ()},
a5E(){var x,w,v,u,t=this
for(x=t.e,w=x.length,v=t.galY(),u=0;u<x.length;x.length===w||(0,B.K)(x),++u)x[u].U(0,v)
C.c.a9(x)
x=t.r
if(x!=null)x.V(0)
t.r=null},
aHS(){var x,w,v,u,t=this
t.a5E()
x=t.a.c.cy
if(!x)return
x=t.c
x.toString
w=B.nN(x,null)
for(x=t.e,v=t.galY();w!=null;){u=w.d
u.ai(0,v)
x.push(u)
u=w.c
u.toString
w=B.nN(u,null)}},
alZ(){var x=this,w=!0
if(x.c!=null)if(!x.f)w=!x.a.c.cy
if(w)return
x.f=!0
$.eG.p1$.push(new A.dO_(x))},
bZ9(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
if(!B.nS(m).a)return 0
x=o.c.gaD()
if(!(x instanceof B.ax)||x.y==null||x.fy==null)return 0
m=x.bW(0,n)
w=x.gO(0)
v=B.k7(m,new B.ac(0,0,0+w.a,0+w.b))
u=(v.c-v.a)*(v.d-v.b)
if(u<=0)return 0
m=o.c
m.toString
m=B.nV(m).gAE()
w=$.kl()
t=w.d
m=m.fz(0,t==null?w.gfg():t)
s=v.h8(new B.ac(0,0,0+m.a,0+m.b))
m=o.c
m.toString
r=B.nN(m,n)
for(;;){if(r!=null)m=!(s.a>=s.c||s.b>=s.d)
else m=!1
if(!m)break
q=r.c.gaD()
if(q instanceof B.ax){m=q.fy!=null
p=q}else{p=n
m=!1}if(m){m=p.bW(0,n)
w=p.fy
if(w==null)w=B.ay(B.aX("RenderBox was not laid out: "+B.aC(p).q(0)+"#"+B.dG(p)))
s=s.h8(B.k7(m,new B.ac(0,0,0+w.a,0+w.b)))}m=r.c
m.toString
r=B.nN(m,n)}if(s.gae(0))return 0
return(s.c-s.a)*(s.d-s.b)/u},
m(){this.a5E()
this.a_()},
A(d){var x,w,v,u,t=this,s=null
t.GK(d)
x=t.d
w=t.a.f
v=B.a([],y.p)
if(x!=null){t.a.toString
v.push(new B.dc(B.aaC(B.a7(["id",x.a],y.N,y.S),C.t3,"np.com.sarbagyastha.youtube_player/web"),s))}u=t.a
return new E.jm(u.d,new B.ft(w,!0,new B.aL(C.Q,s,C.bL,C.u,v,s),s),s)}}
A.auk.prototype={
a2(){this.a7()
this.a.toString},
ii(){var x=this.jn$
if(x!=null){x.au()
x.eY()
this.jn$=null}this.qs()}}
A.aF5.prototype={
kb(){var x=this.c
if(x!=null)x.V(0)
this.b.sB(0,!1)},
m(){var x=this.c
if(x!=null)x.V(0)
x=this.b
x.a4$=$.aA()
x.X$=0}}
A.aF6.prototype={
dP(d){return d.f!==this.f}}
A.aLX.prototype={}
A.aBQ.prototype={$ic2r:1}
A.ahY.prototype={
J(){var x=y.z
return new A.arX(new B.ch(null,x),new B.ch(null,x),C.Hz,null)}}
A.arX.prototype={
ga3R(){var x=this.d
if(x===$){this.a.toString
x=this.d=new A.aF5(C.pa,new B.dz(!0,$.aA()))}return x},
ga1T(){var x=this,w=x.e
return w===$?x.e=new A.aBQ(x.gbt4(),x.gbu0(),!1,$.aA()):w},
gxA(){this.a.toString
return!1},
a2(){var x,w=this
w.bbH()
x=w.a.c.x
w.x=new B.ee(x,B.N(x).i("ee<1>")).d0(w.gaJ0())},
aI(d){var x,w=this
w.aT(d)
if(d.c!==w.a.c){x=w.x
if(x!=null)x.V(0)
x=w.a.c.x
w.x=new B.ee(x,B.N(x).i("ee<1>")).d0(w.gaJ0())
w.y=C.Hz}w.a.toString},
ah(){var x,w,v,u=this
u.b4()
x=u.c
x.toString
w=B.ad(x,C.kp,y.w).w.gjS(0)
v=u.z
u.z=w
if(v!=null)if(v!==w)u.a.toString
return},
bJK(d){var x,w=this,v=d.a,u=w.ga1T(),t=u.a
if(v!==t){u.y=v
u.sB(0,v)
w.a.toString}x=d.b
A:{if(C.w_===x){if(w.y!==C.w_){$.eb9=w
v=w.ga3R()
u=v.c
if(u!=null)u.V(0)
v.c=B.cD(v.a,v.gc9d())}break A}if(C.arT===x||C.Sq===x||C.arS===x){v=w.ga3R()
u=v.c
if(u!=null)u.V(0)
v.b.sB(0,!0)
break A}break A}w.y=x},
bt5(d){this.a.c.a8M()
return},
bu1(){var x=this.a.c
if(!x.cx){x=x.CW
if(x!=null)x.aUp(0)}return null},
bky(d,e){var x,w,v=this,u=v.a.c,t=B.aw(d)
v.a.toString
x=v.ga1T()
w=v.ga3R()
v.a.toString
A:{break A}return new B.hR(new A.aLX(x,new A.aF6(w,new A.ahZ(u,e,C.aue,t.ax.k2,!1,!0,null,v.f),null),null),v.r)},
A(d){this.GK(d)
return new B.es(this.ga1T(),new A.dO0(this),null,null,y.A)},
m(){var x=this,w=x.x
if(w!=null)w.V(0)
if($.eb9===x)$.eb9=null
w=x.ga1T()
w.a4$=$.aA()
w.X$=0
x.ga3R().m()
x.a_()}}
A.aul.prototype={
a2(){this.a7()
this.a.toString},
ii(){var x=this.jn$
if(x!=null){x.au()
x.eY()
this.jn$=null}this.qs()}}
A.pj.prototype={
q(d){return"PlayerElement("+this.a+")"},
gbJ(d){return this.a}}
A.boR.prototype={
P(){return"FullscreenOrientation."+this.b}}
A.c2s.prototype={}
var z=a.updateTypes(["~()","a6<~>()","C(oU)","oU()","~(rq)","~(C)","~(Mw)","~({lock!C})"])
A.bp_.prototype={
$1(d){var x=this,w=x.a,v=x.b
if(d===0)w.cX(0,new B.aK(v.gB(0),x.c.gB(0),x.d.gB(0)))
else{v=v.c
if(v==null)v=x.c.c
w.iu(new B.Zs(v==null?x.d.c:v,d))}},
$S:26}
A.cGK.prototype={
$0(){},
$S:0}
A.e2l.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=B.a4(w,d,e)},
$S:33}
A.bbP.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.bbQ.prototype={
$0(){return C.c.gN(D.pz)},
$S:z+3}
A.dNZ.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.dO_.prototype={
$1(d){var x,w=this.a
w.f=!1
if(w.c==null)return
if(!w.a.c.cy)w.a5E()
else if(w.bZ9()>=0.5){w.a.c.b4s()
w.a5E()}else if(w.e.length===0){x=w.r
if(x!=null)x.V(0)
w.r=B.cD(C.hb,w.galY())}},
$S:5}
A.dO0.prototype={
$3(d,e,f){var x=this.a
x.a.toString
x=x.bky(d,1.7777777777777777)
return x},
$S:1109};(function aliases(){var x=A.auk.prototype
x.bbG=x.a2
x=A.aul.prototype
x.bbH=x.a2})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u,v=a.installInstanceTearOff
x(A.an_.prototype,"gbxb","a2c",1)
var u
w(u=A.aLZ.prototype,"gbJd","bJe",4)
w(u,"gbJo","bJp",5)
x(A.arY.prototype,"galY","alZ",0)
x(A.aF5.prototype,"gc9d","kb",0)
w(u=A.arX.prototype,"gaJ0","bJK",6)
v(u,"gbt4",0,0,null,["$1$lock"],["bt5"],7,0,0)
x(u,"gbu0","bu1",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.bA,[A.bp_,A.bbP,A.dO_,A.dO0])
w(B.R,[A.ZL,A.ahZ,A.ahY])
w(B.Z,[A.an_,A.auk,A.aul])
w(B.c3,[A.cGK,A.bbQ,A.dNZ])
v(A.e2l,B.cj)
w(B.S,[A.oU,A.mS,A.aLZ,A.aj7,A.c2u,A.ahX,A.ai_,A.Mw,A.aF5,A.pj,A.c2s])
w(B.eR,[A.agk,A.bEq,A.bFg,A.boR])
v(A.arY,A.auk)
v(A.aF6,B.cV)
v(A.aLX,B.rc)
v(A.aBQ,B.dz)
v(A.arX,A.aul)
x(A.auk,B.AE)
x(A.aul,B.AE)})()
B.bk(b.typeUniverse,JSON.parse('{"ZL":{"R":[],"h":[]},"an_":{"Z":["ZL"]},"aj7":{"bF":[]},"ahZ":{"R":[],"h":[]},"arY":{"Z":["ahZ"]},"aF6":{"cV":[],"cZ":[],"h":[]},"c2r":{"aR":[]},"aLX":{"rc":["c2r"],"cV":[],"cZ":[],"h":[],"rc.T":"c2r"},"aBQ":{"dz":["C"],"c2r":[],"aR":[]},"ahY":{"R":[],"h":[]},"arX":{"Z":["ahY"]}}'))
var y=(function rtii(){var x=B.D
return{P:x("o<IJ>"),r:x("o<+(ms,L<S?>)>"),F:x("o<oy>"),b:x("o<nP<S?>>"),s:x("o<c>"),p:x("o<h>"),a:x("o<u_<@>>"),z:x("ch<Z<R>>"),w:x("dd"),D:x("fhp"),K:x("S"),E:x("pj"),N:x("c"),O:x("z<c>"),A:x("es<C>"),y:x("aM_"),t:x("fb<Mw>"),v:x("fb<ai_>"),n:x("fb<~>"),Y:x("bK<aM_>"),G:x("b0<aM_>"),x:x("C"),B:x("@"),S:x("p"),X:x("S?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Yp=new A.aj7()
D.a1V=new B.P(5,2,5,2)
D.fwl=new A.boR(0,"landscape")
D.bs9=new B.ah(62272,"MaterialIcons",!1)
D.bsa=new B.ah(62274,"MaterialIcons",!1)
D.c7c=x([C.Dd,C.De],y.P)
D.aQp=new A.oU("iniciante","Para Iniciantes","videoaulas_iniciante",C.bl,C.co,!1)
D.aQo=new A.oU("areas","\xc1reas do Direito","videoaulas_areas_direito",C.o,C.eg,!0)
D.aQn=new A.oU("oab-primeira-fase","OAB 1\xaa Fase","videoaulas_oab_primeira_fase",C.cA,C.kb,!0)
D.aQq=new A.oU("oab-segunda-fase","OAB 2\xaa Fase","videoaulas_oab_segunda_fase",C.hw,C.Pg,!0)
D.pz=x([D.aQp,D.aQo,D.aQn,D.aQq],B.D("o<oU>"))
D.a8y=x([C.y4],y.P)
D.dxP=new A.pj("youtubeLogo")
D.dxO=new A.pj("watchOnYoutube")
D.dxM=new A.pj("title")
D.dxE=new A.pj("channel")
D.dxL=new A.pj("shareButton")
D.dxN=new A.pj("watchLaterButton")
D.dxG=new A.pj("copyLinkButton")
D.dxJ=new A.pj("moreVideos")
D.dxK=new A.pj("relatedVideo")
D.dxH=new A.pj("endScreen")
D.dxI=new A.pj("infoCards")
D.dxF=new A.pj("contextMenu")
D.cmV=x([D.dxP,D.dxO,D.dxM,D.dxE,D.dxL,D.dxN,D.dxG,D.dxJ,D.dxK,D.dxH,D.dxI,D.dxF],B.D("o<pj>"))
D.cL9=x([" | "," \u2013 "," \u2014 "," - "],y.s)
D.cN9=x(["http://","https://","www.","inscreva","inscricoes","inscricao","adquira","compre","membros","instagram","telegram","whatsapp","cupom","desconto","link na descricao","primeiros passos no direito: o metodo","videos exclusivos","inclui resumos, mapa mental, flashcards e questoes comentadas"],y.s)
D.dy1=new B.ms(6,"playVideo")
D.dy2=new B.ms(7,"pauseVideo")
D.fwx=new A.bEq(1,"initial")
D.fwz=new A.bFg(1,"white")
D.dRO=new B.c0(C.cI,0,B.D("c0<pj>"))
D.dXH=new A.agk(2,"immersiveSticky")
D.avs=new A.agk(3,"edgeToEdge")
D.dXI=new A.agk(4,"manual")
D.feb=new B.z("videoaulas-girar-tela",y.O)
D.ffz=new B.z("videoaulas-player-inline",y.O)
D.fno=new A.ahX("","","",C.a_)
D.fnp=new A.c2u("pt","pt")})();(function staticFields(){$.c2t=null
$.eb9=null})()};
(a=>{a["OH4sqK/FrQYCKbz3JOpUk3Ayexc="]=a.current})($__dart_deferred_initializers__);