((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
eL9(d,e,f,g){var x=e.i("@<0>").cA(f).cA(g),w=new B.b0($.bc,x.i("b0<+(1,2,3)>")),v=new B.u1(d.a,e.i("u1<0>")),u=new B.u1(d.b,f.i("u1<0>")),t=new B.u1(d.c,g.i("u1<0>"))
B.eqQ(B.a([v,u,t],y.a),new A.bp4(new B.vL(w,x.i("vL<+(1,2,3)>")),v,u,t))
return w},
bp4:function bp4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ZN:function ZN(d,e,f){this.c=d
this.d=e
this.a=f},
an0:function an0(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cHB:function cHB(){},
qT(d){var x=d==null?null:C.b.p(J.a0(d))
return x==null?"":x},
eeB(d){var x
if(typeof d=="number")x=C.k.ab(d)
else{x=B.be(A.qT(d),null)
if(x==null)x=0}return x},
a5v(d){var x={}
x.a=d.toLowerCase()
F.mN.au(0,new A.e3b(x))
return C.b.p(x.a)},
eGH(d){var x=A.qT(d),w=B.V("\\s+",!0,!1,!1,!1),v=B.a4(x,w," ")
x=v.length
if(x===0)return""
if(C.c.aO(D.cNf,C.b.gdW(A.a5v(v))))return""
return x>900?C.b.p(C.b.Z(v,0,897))+"...":v},
eGI(d,e,f){var x,w,v,u,t,s=C.b.p(f)
for(x=0;x<4;++x){w=C.b.cc(s,D.cLf[x])
if(w>12){v=C.b.p(C.b.Z(s,0,w))
s=v
break}}u=B.V("[.!?]+$",!0,!1,!1,!1)
s=B.a4(s,u,"")
if(s.length===0)s="o tema desta aula"
t=C.b.p(d)
if(t.length===0)t="Direito"
return(e==="iniciante"?"Nesta aula introdut\xf3ria de "+t+", voc\xea estuda "+s+" em linguagem direta, sem pressupor base anterior.":"Nesta aula de "+t+", voc\xea estuda "+s+" com foco no que precisa ser compreendido e aplicado.")+" O conte\xfado organiza o conceito, os elementos essenciais e a aplica\xe7\xe3o pr\xe1tica do tema, para revisar com seguran\xe7a e ligar a teoria aos casos e \xe0s quest\xf5es."},
bbQ(d,e){var x,w,v,u,t,s,r,q,p="catalogo",o=A.qT(e.h(0,"video_id")),n=A.qT(e.h(0,"thumb")).length!==0?A.qT(e.h(0,"thumb")):A.qT(e.h(0,"thumbnail"))
if(n.length===0&&o.length!==0)n="https://i.ytimg.com/vi/"+o+"/hqdefault.jpg"
x=A.qT(e.h(0,p)).length===0?d:A.qT(e.h(0,p))
w=A.qT(e.h(0,"id")).length===0?o:A.qT(e.h(0,"id"))
v=A.qT(e.h(0,"titulo"))
u=A.qT(e.h(0,"area")).length===0?"Fundamentos do Direito":A.qT(e.h(0,"area"))
t=e.h(0,"ordem")
t=A.eeB(t==null?e.h(0,"numero"):t)
s=e.h(0,"duracao_segundos")
s=A.eeB(s==null?e.h(0,"duracao_seg"):s)
r=A.qT(e.h(0,"canal"))
q=C.b.p(A.eGH(e.h(0,"sobre_aula")))
if(q.length===0)q=A.eGI(u,x,v)
return new A.mV(x,w,o,v,u,n,r,q,A.a5v(v+" "+u+" "+r),t,s)},
e3b:function e3b(d){this.a=d},
oX:function oX(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h
_.r=i},
mV:function mV(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bbR:function bbR(d){this.a=d},
bbS:function bbS(){},
evm(d){var x,w,v=B.a([],y.s)
for(x=d.length,w=0;w<x;++w)v.push(d[w].q(0))
return v},
aKg(d){var x=0,w=B.m(y.H)
var $async$aKg=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:x=2
return B.b(C.fh.eA("SystemChrome.setPreferredOrientations",A.evm(d),y.H),$async$aKg)
case 2:return B.k(null,w)}})
return B.l($async$aKg,w)},
agd(d){var x=0,w=B.m(y.H),v
var $async$agd=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:v=y.H
x=d!==D.dZF?2:4
break
case 2:x=5
return B.b(C.fh.eA("SystemChrome.setEnabledSystemUIMode",d.P(),v),$async$agd)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.fh.eA("SystemChrome.setEnabledSystemUIOverlays",A.evm(null),v),$async$agd)
case 6:case 3:return B.k(null,w)}})
return B.l($async$agd,w)},
agh:function agh(d,e){this.a=d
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
aj5:function aj5(){},
bEr:function bEr(d,e){this.a=d
this.b=e},
bFh:function bFh(d,e){this.a=d
this.b=e},
c2A:function c2A(d,e){this.b=d
this.x=e},
ahU:function ahU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ahX:function ahX(d,e){this.a=d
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
ahW:function ahW(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
arZ:function arZ(d,e){var _=this
_.d=null
_.e=d
_.f=!1
_.r=null
_.jm$=e
_.c=_.a=null},
dOO:function dOO(d,e){this.a=d
this.b=e},
dOP:function dOP(d){this.a=d},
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
ahV:function ahV(d,e){this.c=d
this.a=e},
arY:function arY(d,e,f,g){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.x=_.w=null
_.y=f
_.z=null
_.jm$=g
_.c=_.a=null},
dOQ:function dOQ(d){this.a=d},
aul:function aul(){},
pm:function pm(d){this.a=d},
boW:function boW(d,e){this.a=d
this.b=e},
c2y:function c2y(d,e,f,g,h,i,j){var _=this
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
D=c[1024]
E=c[300]
F=c[465]
A.ZN.prototype={
J(){return new A.an0()},
gaq(){return this.d}}
A.an0.prototype={
a2(){var x,w,v,u,t,s=null
this.a7()
x=this.a.c
w=$.bc
v=y.G
u=y.Y
t=new A.aLZ(D.fp0,s,s,s,x,new B.fa(s,s,y.t),new B.fa(s,s,y.v),new B.fa(s,s,y.n),new B.bK(new B.b0(w,v),u),new B.bK(new B.b0(w,v),u),B.a([],y.b),B.a([],y.r))
t.f=x
t.cy=!0
this.d=t
B.KH("youtube_interno",s)},
a2e(){var x=0,w=B.m(y.H),v=this,u
var $async$a2e=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:u=!v.e
v.e=u
x=2
return B.b(A.aKg(u?D.c7k:D.a8D),$async$a2e)
case 2:if(v.c!=null)v.l(new A.cHB())
return B.k(null,w)}})
return B.l($async$a2e,w)},
m(){A.aKg(D.a8D)
var x=this.d
if(x!=null)x.aM(0)
this.a_()},
A(d){var x,w,v,u=null,t=this.d
t.toString
x=C.D.j(0.62)
w=this.e
v=w?"Voltar a tela em p\xe9":"Girar a tela"
return new B.aL(C.Q,u,C.X,C.u,B.a([new A.ahV(t,u),B.ba(10,B.b4(!1,C.H,!0,u,B.bd(u,u,u,u,B.an(w?D.bsm:D.bsn,C.f,u,u,u,u),u,D.ffV,this.gbxs(),u,u,u,v,u),C.h,x,0,u,u,C.b8,u,u,C.T),u,u,u,10,u,u)],y.p),D.fhf)}}
A.oX.prototype={
gaq(){return this.b}}
A.mV.prototype={
gwp(){return C.c.eW(D.px,new A.bbR(this),new A.bbS())},
gdA(){var x,w,v,u=this.z
if(u<=0)return""
x=C.m.ag(u,3600)
w=C.m.ag(C.m.a3(u,3600),60)
v=C.m.a3(u,60)
return x>0?""+x+":"+C.b.aV(C.m.q(w),2,"0")+":"+C.b.aV(C.m.q(v),2,"0"):""+w+":"+C.b.aV(C.m.q(v),2,"0")},
gaq(){return this.d}}
A.agh.prototype={
P(){return"SystemUiMode."+this.b}}
A.aLZ.prototype={
gmz(){var x=this.ay
return x===$?this.ay=new A.Mw(!1,C.HG,1,null,C.W6,null,!1,!1,!1,100,D.fp_):x},
bti(){var x=this
if(x.go||x.cx)return
x.go=!0
x.a0S()},
a0S(){var x=0,w=B.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a0S=B.i(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
o=$.eqa
if(o==null)o=B.ay(B.bW("youtube_player has no implementation for this platform. Supported: Android, iOS, macOS, web, Windows, Linux."))
n=s.a
m=s.gaGw()
l=B.M(m).i("bp<2>")
B.cs(new B.bp(m,l),l.i("N.E"))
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
n=B.c9(h,j,i)
m=m?"none":"initial"
x=7
return B.b(o.a88(new A.c2y(n,l,"https://www.youtube-nocookie.com",k,!1,m,B.cL(0,0,100,0,0))),$async$a0S)
case 7:r=a0
if(s.cx){r.m()
x=1
break}s.CW=r
o=s.gaGw().a!==0
if(o)s.bZV(r)
o=s.at
n=r.at
o.push(new B.eh(n,B.M(n).i("eh<1>")).cZ(s.gbJw()))
o.push(B.aQh(null,y.D))
n=r.ax
o.push(new B.eh(n,B.M(n).i("eh<1>")).cZ(s.gbJH()))
s.as.cV(0,r)
u=2
x=6
break
case 4:u=3
e=t.pop()
q=B.a2(e)
p=new B.aLY(B.n(q))
s.th(s.gmz().aTa(p))
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$a0S,w)},
th(d){var x=this
if(x.cx||d.u(0,x.gmz()))return
x.ay=d
x.x.E(0,d)},
bJx(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
A:{if(a0 instanceof B.adJ){e.th(e.gmz().c3V(!0))
x=e.Q
if((x.a.a&30)===0){w=e.CW
w.toString
for(v=e.ax,u=v.length,t=0;t<v.length;v.length===u||(0,B.L)(v),++t){s=v[t]
w.$2(s.a,s.b)}C.c.a9(v)
x.cV(0,w)}break A}x=a0 instanceof B.afU
r=d
q=d
p=d
if(x){o=a0.a
r=a0.b
q=a0.c
p=a0.d}else o=d
if(x){n=e.gmz().z
if(r!=null){x=r.a.length!==0
m=r}else{m=d
x=!1}if(x){x=m.a
w=m.b
n=n.c4U(m.c,w,x)}if(q!=null){x=q>0
l=q}else{l=d
x=!1}if(x){e.fx=l
n=n.aT6(B.cL(0,C.k.a6(l*1e6),0,0,0))}k=o===C.Sv||o===C.Sx
x=e.gmz()
if(p==null)w=k?1:d
else w=p
v=o===C.w_
u=v?C.W6:d
e.th(x.c5n(u,v?!1:d,n,w,o))
break A}x=a0 instanceof B.add
j=x?a0.a:d
if(x){e.th(e.gmz().c4a(j))
break A}x=a0 instanceof B.adc
i=x?a0.a:d
if(x){e.th(e.gmz().c49(i))
break A}h=a0 instanceof B.a9q
if(h)g=a0.a
else g=d
if(h){e.th(e.gmz().c3r(g))
break A}if(a0 instanceof B.a6V){e.th(e.gmz().c3I(!0))
break A}if(a0 instanceof B.a6B){e.z.E(0,d)
break A}h=a0 instanceof B.abx
if(h)g=a0.a
else g=d
if(h){e.th(e.gmz().aTa(g))
break A}if(a0 instanceof B.agO){x=e.y
if(x.d!=null)x.E(0,new A.ahX(B.cL(0,C.k.a6(a0.a*1e6),0,0,0),a0.b))
x=a0.c
f=x>0&&x!==e.fx
if(!f&&a0.e===e.gmz().x&&a0.d===e.gmz().y)return
n=e.gmz().z
if(f){e.fx=x
n=n.aT6(B.cL(0,C.k.a6(x*1e6),0,0,0))}e.th(e.gmz().c55(a0.e,n,a0.d))}}},
gaGw(){var x,w,v=this.db
if(v==null){v=y.E
x=B.I(D.cn0,v)
C.c.v(x,D.dTO)
x=x.length
w=0
for(;w<x;++w);v=this.db=B.J(y.N,v)}return v},
bZV(d){var x=this.dx
if(x)return
this.dx=!0
B.HJ().$1("youtube_player: hiding or intercepting player UI elements is not supported on this platform (web); ignoring.")},
bJI(d){this.th(this.gmz().c3M(d))},
bRG(d,e){var x,w=this
if(w.cx)return
if((w.Q.a.a&30)!==0){x=w.CW
if(x!=null)x.$2(d,e)}else w.ax.push(new B.W(d,e))},
aMc(d){return this.bRG(d,C.kS)},
SC(d){var x=C.kS
return this.bOo(d)},
bOo(d){var x=0,w=B.m(y.X),v,u=2,t=[],s=this,r,q,p,o,n
var $async$SC=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=C.kS
if(s.cx){v=null
x=1
break}u=4
x=7
return B.b(s.Q.a,$async$SC)
case 7:r=f
x=8
return B.b(J.eFY(r,d,o),$async$SC)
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
if(q instanceof A.aj5){v=null
x=1
break}else if(q instanceof B.ja){v=null
x=1
break}else if(q instanceof B.zN){v=null
x=1
break}else throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$SC,w)},
b4G(){var x,w=this
if(!w.cy||w.cx)return
w.cy=!1
x=$.c2z
if(x!=null&&x!==w&&!x.cx)x.aMc(D.dzK)
$.c2z=w
w.aMc(D.dzJ)},
a8Q(){var x=0,w=B.m(y.x),v,u=this,t
var $async$a8Q=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(u.SC(C.Su),$async$a8Q)
case 3:v=t.E(e,!0)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$a8Q,w)},
aM(d){var x,w,v,u=this
if(u.cx)return
u.cx=!0
C.c.a9(u.ax)
if($.c2z===u)$.c2z=null
x=u.Q
w=x.a
if((w.a&30)===0){B.Px(w,y.y)
x.iv(D.Yr)}x=u.as
w=x.a
if((w.a&30)===0){B.Px(w,y.y)
x.iv(D.Yr)}for(x=u.at,w=x.length,v=0;v<x.length;x.length===w||(0,B.L)(x),++v)x[v].V(0)
x=u.CW
if(x!=null)x.m()
x=y.B
A.eL9(new B.aK(u.x.aM(0),u.y.aM(0),u.z.aM(0)),x,x,x)}}
A.aj5.prototype={$ibG:1}
A.bEr.prototype={
P(){return"PointerEvents."+this.b}}
A.bFh.prototype={
P(){return"ProgressBarColor."+this.b}}
A.c2A.prototype={}
A.ahU.prototype={
aTs(d,e,f,g){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=d==null?x.c:d
return new A.ahU(w,v,u,e==null?x.d:e)},
c4U(d,e,f){return this.aTs(d,null,e,f)},
aT6(d){return this.aTs(null,d,null,null)},
u(d,e){var x,w=this
if(e==null)return!1
x=!1
if(e instanceof A.ahU)if(e.a===w.a)if(e.b===w.b)if(e.c===w.c)x=e.d.a===w.d.a
return x},
gG(d){var x=this
return B.aU(x.a,x.b,x.c,x.d,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
q(d){var x=this
return"YoutubeMetaData("+x.a+', "'+x.b+'" by '+x.c+", "+C.m.ag(x.d.a,1e6)+"s)"}}
A.ahX.prototype={
u(d,e){var x
if(e==null)return!1
if(e instanceof A.ahX){x=e.a
x=x.a===this.a.a&&e.b===this.b}else x=!1
return x},
gG(d){return B.aU(this.a,this.b,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Mw.prototype={
wv(d,e,f,g,h,i,j,k,l,m,a0){var x=this,w=f==null?x.a:f,v=m==null?x.b:m,u=l==null?x.c:l,t=k==null?x.d:k,s=d==null?x.e:d,r=i==null?x.f:i,q=e==null?x.r:e,p=h==null?x.w:h,o=g==null?x.x:g,n=a0==null?x.y:a0
return new A.Mw(w,v,u,t,s,r,q,p,o,n,j==null?x.z:j)},
aTa(d){var x=null
return this.wv(x,x,x,x,x,d,x,x,x,x,x)},
c3M(d){var x=null
return this.wv(x,x,d,x,x,x,x,x,x,x,x)},
c3V(d){var x=null
return this.wv(x,x,x,x,d,x,x,x,x,x,x)},
c5n(d,e,f,g,h){var x=null
return this.wv(d,e,x,x,x,x,f,x,g,h,x)},
c4a(d){var x=null
return this.wv(x,x,x,x,x,x,x,x,d,x,x)},
c49(d){var x=null
return this.wv(x,x,x,x,x,x,x,d,x,x,x)},
c3r(d){var x=null
return this.wv(d,x,x,x,x,x,x,x,x,x,x)},
c3I(d){var x=null
return this.wv(x,d,x,x,x,x,x,x,x,x,x)},
c55(d,e,f){var x=null
return this.wv(x,x,x,d,x,x,e,x,x,x,f)},
u(d,e){var x=this
if(e==null)return!1
return e instanceof A.Mw&&e.a===x.a&&e.b===x.b&&e.c===x.c&&e.d==x.d&&e.e===x.e&&e.f==x.f&&e.r===x.r&&e.w===x.w&&e.x===x.x&&e.y===x.y&&e.z.u(0,x.z)},
gG(d){var x=this
return B.aU(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
q(d){var x=this
return"YoutubePlayerValue("+x.b.q(0)+", rate: "+B.n(x.c)+", fullscreen: "+x.a+", muted: "+x.x+", volume: "+x.y+", error: "+x.e.q(0)+", "+x.z.q(0)+")"}}
A.ahW.prototype={
J(){return new A.arZ(B.a([],y.F),null)}}
A.arZ.prototype={
gxu(){this.a.toString
return!1},
a2(){this.bbT()
this.TZ(this.a.c)},
aI(d){var x,w,v,u=this
u.aS(d)
x=d.c
w=u.a.c
if(x!==w){u.d=null
u.TZ(w)}w=u.a
v=w.c
if(x!==v){u.aI2()
u.am5()}else if(!d.f.u(0,w.f)){x=u.d
if(x!=null){w=u.a.f
x=x.e
x===$&&B.e()
x.style.backgroundColor=B.esm(w)}}u.a.toString},
TZ(d){return this.biG(d)},
biG(d){var x=0,w=B.m(y.H),v,u=this,t,s
var $async$TZ=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:s=u.a
s.toString
d.id=!1
d.k1=s.f
d.bti()
x=3
return B.b(d.as.a,$async$TZ)
case 3:t=f
if(u.c==null||d!==u.a.c){x=1
break}u.l(new A.dOO(u,t))
case 1:return B.k(v,w)}})
return B.l($async$TZ,w)},
aj(){this.b6()
this.aI2()
this.am5()},
a5I(){var x,w,v,u,t=this
for(x=t.e,w=x.length,v=t.gam4(),u=0;u<x.length;x.length===w||(0,B.L)(x),++u)x[u].U(0,v)
C.c.a9(x)
x=t.r
if(x!=null)x.V(0)
t.r=null},
aI2(){var x,w,v,u,t=this
t.a5I()
x=t.a.c.cy
if(!x)return
x=t.c
x.toString
w=B.n7(x,null)
for(x=t.e,v=t.gam4();w!=null;){u=w.d
u.ai(0,v)
x.push(u)
u=w.c
u.toString
w=B.n7(u,null)}},
am5(){var x=this,w=!0
if(x.c!=null)if(!x.f)w=!x.a.c.cy
if(w)return
x.f=!0
$.eH.p1$.push(new A.dOP(x))},
bZt(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
if(!B.ne(m).a)return 0
x=o.c.gaC()
if(!(x instanceof B.ax)||x.y==null||x.fy==null)return 0
m=x.bV(0,n)
w=x.gO(0)
v=B.k7(m,new B.ac(0,0,0+w.a,0+w.b))
u=(v.c-v.a)*(v.d-v.b)
if(u<=0)return 0
m=o.c
m.toString
m=B.nX(m).gAA()
w=$.kl()
t=w.d
m=m.fA(0,t==null?w.gff():t)
s=v.ha(new B.ac(0,0,0+m.a,0+m.b))
m=o.c
m.toString
r=B.n7(m,n)
for(;;){if(r!=null)m=!(s.a>=s.c||s.b>=s.d)
else m=!1
if(!m)break
q=r.c.gaC()
if(q instanceof B.ax){m=q.fy!=null
p=q}else{p=n
m=!1}if(m){m=p.bV(0,n)
w=p.fy
if(w==null)w=B.ay(B.aW("RenderBox was not laid out: "+B.aB(p).q(0)+"#"+B.dE(p)))
s=s.ha(B.k7(m,new B.ac(0,0,0+w.a,0+w.b)))}m=r.c
m.toString
r=B.n7(m,n)}if(s.gae(0))return 0
return(s.c-s.a)*(s.d-s.b)/u},
m(){this.a5I()
this.a_()},
A(d){var x,w,v,u,t=this,s=null
t.GH(d)
x=t.d
w=t.a.f
v=B.a([],y.p)
if(x!=null){t.a.toString
v.push(new B.da(B.aaz(B.a7(["id",x.a],y.N,y.S),C.t_,"np.com.sarbagyastha.youtube_player/web"),s))}u=t.a
return new E.jn(u.d,new B.ft(w,!0,new B.aL(C.Q,s,C.bL,C.u,v,s),s),s)}}
A.auk.prototype={
a2(){this.a7()
this.a.toString},
ij(){var x=this.jm$
if(x!=null){x.av()
x.eR()
this.jm$=null}this.qp()}}
A.aF5.prototype={
kc(){var x=this.c
if(x!=null)x.V(0)
this.b.sB(0,!1)},
m(){var x=this.c
if(x!=null)x.V(0)
x=this.b
x.a4$=$.az()
x.X$=0}}
A.aF6.prototype={
dP(d){return d.f!==this.f}}
A.aLX.prototype={}
A.aBQ.prototype={$ic2x:1}
A.ahV.prototype={
J(){var x=y.z
return new A.arY(new B.ci(null,x),new B.ci(null,x),C.HG,null)}}
A.arY.prototype={
ga3T(){var x=this.d
if(x===$){this.a.toString
x=this.d=new A.aF5(C.p7,new B.dy(!0,$.az()))}return x},
ga1V(){var x=this,w=x.e
return w===$?x.e=new A.aBQ(x.gbtj(),x.gbug(),!1,$.az()):w},
gxu(){this.a.toString
return!1},
a2(){var x,w=this
w.bbU()
x=w.a.c.x
w.x=new B.eh(x,B.M(x).i("eh<1>")).cZ(w.gaJb())},
aI(d){var x,w=this
w.aS(d)
if(d.c!==w.a.c){x=w.x
if(x!=null)x.V(0)
x=w.a.c.x
w.x=new B.eh(x,B.M(x).i("eh<1>")).cZ(w.gaJb())
w.y=C.HG}w.a.toString},
aj(){var x,w,v,u=this
u.b6()
x=u.c
x.toString
w=B.ad(x,C.km,y.w).w.gjS(0)
v=u.z
u.z=w
if(v!=null)if(v!==w)u.a.toString
return},
bK2(d){var x,w=this,v=d.a,u=w.ga1V(),t=u.a
if(v!==t){u.y=v
u.sB(0,v)
w.a.toString}x=d.b
A:{if(C.w_===x){if(w.y!==C.w_){$.ec0=w
v=w.ga3T()
u=v.c
if(u!=null)u.V(0)
v.c=B.cx(v.a,v.gc9z())}break A}if(C.as5===x||C.Sw===x||C.as4===x){v=w.ga3T()
u=v.c
if(u!=null)u.V(0)
v.b.sB(0,!0)
break A}break A}w.y=x},
btk(d){this.a.c.a8Q()
return},
buh(){var x=this.a.c
if(!x.cx){x=x.CW
if(x!=null)x.aUE(0)}return null},
bkK(d,e){var x,w,v=this,u=v.a.c,t=B.aw(d)
v.a.toString
x=v.ga1V()
w=v.ga3T()
v.a.toString
A:{break A}return new B.hr(new A.aLX(x,new A.aF6(w,new A.ahW(u,e,C.auq,t.ax.k2,!1,!0,null,v.f),null),null),v.r)},
A(d){this.GH(d)
return new B.es(this.ga1V(),new A.dOQ(this),null,null,y.A)},
m(){var x=this,w=x.x
if(w!=null)w.V(0)
if($.ec0===x)$.ec0=null
w=x.ga1V()
w.a4$=$.az()
w.X$=0
x.ga3T().m()
x.a_()}}
A.aul.prototype={
a2(){this.a7()
this.a.toString},
ij(){var x=this.jm$
if(x!=null){x.av()
x.eR()
this.jm$=null}this.qp()}}
A.pm.prototype={
q(d){return"PlayerElement("+this.a+")"},
gbJ(d){return this.a}}
A.boW.prototype={
P(){return"FullscreenOrientation."+this.b}}
A.c2y.prototype={}
var z=a.updateTypes(["~()","a3<~>()","C(oX)","oX()","~(rv)","~(C)","~(Mw)","~({lock!C})"])
A.bp4.prototype={
$1(d){var x=this,w=x.a,v=x.b
if(d===0)w.cV(0,new B.aK(v.gB(0),x.c.gB(0),x.d.gB(0)))
else{v=v.c
if(v==null)v=x.c.c
w.iv(new B.Zu(v==null?x.d.c:v,d))}},
$S:27}
A.cHB.prototype={
$0(){},
$S:0}
A.e3b.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=B.a4(w,d,e)},
$S:32}
A.bbR.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.bbS.prototype={
$0(){return C.c.gM(D.px)},
$S:z+3}
A.dOO.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.dOP.prototype={
$1(d){var x,w=this.a
w.f=!1
if(w.c==null)return
if(!w.a.c.cy)w.a5I()
else if(w.bZt()>=0.5){w.a.c.b4G()
w.a5I()}else if(w.e.length===0){x=w.r
if(x!=null)x.V(0)
w.r=B.cx(C.fd,w.gam4())}},
$S:4}
A.dOQ.prototype={
$3(d,e,f){var x=this.a
x.a.toString
x=x.bkK(d,1.7777777777777777)
return x},
$S:1120};(function aliases(){var x=A.auk.prototype
x.bbT=x.a2
x=A.aul.prototype
x.bbU=x.a2})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u,v=a.installInstanceTearOff
x(A.an0.prototype,"gbxs","a2e",1)
var u
w(u=A.aLZ.prototype,"gbJw","bJx",4)
w(u,"gbJH","bJI",5)
x(A.arZ.prototype,"gam4","am5",0)
x(A.aF5.prototype,"gc9z","kc",0)
w(u=A.arY.prototype,"gaJb","bK2",6)
v(u,"gbtj",0,0,null,["$1$lock"],["btk"],7,0,0)
x(u,"gbug","buh",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.bD,[A.bp4,A.bbR,A.dOP,A.dOQ])
w(B.R,[A.ZN,A.ahW,A.ahV])
w(B.Z,[A.an0,A.auk,A.aul])
w(B.c3,[A.cHB,A.bbS,A.dOO])
v(A.e3b,B.cn)
w(B.T,[A.oX,A.mV,A.aLZ,A.aj5,A.c2A,A.ahU,A.ahX,A.Mw,A.aF5,A.pm,A.c2y])
w(B.eR,[A.agh,A.bEr,A.bFh,A.boW])
v(A.arZ,A.auk)
v(A.aF6,B.cU)
v(A.aLX,B.rh)
v(A.aBQ,B.dy)
v(A.arY,A.aul)
x(A.auk,B.AF)
x(A.aul,B.AF)})()
B.bm(b.typeUniverse,JSON.parse('{"ZN":{"R":[],"h":[]},"an0":{"Z":["ZN"]},"aj5":{"bG":[]},"ahW":{"R":[],"h":[]},"arZ":{"Z":["ahW"]},"aF6":{"cU":[],"cY":[],"h":[]},"c2x":{"aQ":[]},"aLX":{"rh":["c2x"],"cU":[],"cY":[],"h":[],"rh.T":"c2x"},"aBQ":{"dy":["C"],"c2x":[],"aQ":[]},"ahV":{"R":[],"h":[]},"arY":{"Z":["ahV"]}}'))
var y=(function rtii(){var x=B.D
return{P:x("o<IJ>"),r:x("o<+(mu,K<T?>)>"),F:x("o<oA>"),b:x("o<nT<T?>>"),s:x("o<c>"),p:x("o<h>"),a:x("o<u1<@>>"),z:x("ci<Z<R>>"),w:x("de"),D:x("fir"),K:x("T"),E:x("pm"),N:x("c"),O:x("z<c>"),A:x("es<C>"),y:x("aM_"),t:x("fa<Mw>"),v:x("fa<ahX>"),n:x("fa<~>"),Y:x("bK<aM_>"),G:x("b0<aM_>"),x:x("C"),B:x("@"),S:x("p"),X:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Yr=new A.aj5()
D.a1Z=new B.P(5,2,5,2)
D.fxV=new A.boW(0,"landscape")
D.bsm=new B.ah(62272,"MaterialIcons",!1)
D.bsn=new B.ah(62274,"MaterialIcons",!1)
D.c7k=x([C.Dg,C.Dh],y.P)
D.aQA=new A.oX("iniciante","Para Iniciantes","videoaulas_iniciante",C.bh,C.co,!1)
D.aQz=new A.oX("areas","\xc1reas do Direito","videoaulas_areas_direito",C.o,C.eg,!0)
D.aQy=new A.oX("oab-primeira-fase","OAB 1\xaa Fase","videoaulas_oab_primeira_fase",C.cA,C.k7,!0)
D.aQB=new A.oX("oab-segunda-fase","OAB 2\xaa Fase","videoaulas_oab_segunda_fase",C.ht,C.Pl,!0)
D.px=x([D.aQA,D.aQz,D.aQy,D.aQB],B.D("o<oX>"))
D.a8D=x([C.y5],y.P)
D.dzw=new A.pm("youtubeLogo")
D.dzv=new A.pm("watchOnYoutube")
D.dzt=new A.pm("title")
D.dzl=new A.pm("channel")
D.dzs=new A.pm("shareButton")
D.dzu=new A.pm("watchLaterButton")
D.dzn=new A.pm("copyLinkButton")
D.dzq=new A.pm("moreVideos")
D.dzr=new A.pm("relatedVideo")
D.dzo=new A.pm("endScreen")
D.dzp=new A.pm("infoCards")
D.dzm=new A.pm("contextMenu")
D.cn0=x([D.dzw,D.dzv,D.dzt,D.dzl,D.dzs,D.dzu,D.dzn,D.dzq,D.dzr,D.dzo,D.dzp,D.dzm],B.D("o<pm>"))
D.cLf=x([" | "," \u2013 "," \u2014 "," - "],y.s)
D.cNf=x(["http://","https://","www.","inscreva","inscricoes","inscricao","adquira","compre","membros","instagram","telegram","whatsapp","cupom","desconto","link na descricao","primeiros passos no direito: o metodo","videos exclusivos","inclui resumos, mapa mental, flashcards e questoes comentadas"],y.s)
D.dzJ=new B.mu(6,"playVideo")
D.dzK=new B.mu(7,"pauseVideo")
D.fy6=new A.bEr(1,"initial")
D.fy8=new A.bFh(1,"white")
D.dTO=new B.c1(C.cG,0,B.D("c1<pm>"))
D.dZE=new A.agh(2,"immersiveSticky")
D.avG=new A.agh(3,"edgeToEdge")
D.dZF=new A.agh(4,"manual")
D.ffV=new B.z("videoaulas-girar-tela",y.O)
D.fhf=new B.z("videoaulas-player-inline",y.O)
D.fp_=new A.ahU("","","",C.a_)
D.fp0=new A.c2A("pt","pt")})();(function staticFields(){$.c2z=null
$.ec0=null})()};
(a=>{a["qnFpG6bH5+5DHMujcNslKK7NswQ="]=a.current})($__dart_deferred_initializers__);