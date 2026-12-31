((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
eTb(d){var x=null,w=y.N,v=A.J(w,w),u=A.hb(d,A.V("^[ \\t]*\\[([^\\]]+)\\]:[ \\t]*<?(https?://[^\\s>]+)>?[^\\n]*$",!0,!1,!0,!1),new B.c0a(v),x)
if(v.a!==0)u=A.hb(u,A.V("\\[([^\\]]*)\\]\\[([^\\]]*)\\]",!0,!1,!1,!1),new B.c0b(v),x)
return A.hb(A.hb(A.hb(u,A.V("\\[([^\\]]*)\\]\\s*\\(\\s*([^)]*?)\\s*\\)",!0,!1,!1,!1),new B.c0c(),x),A.V("(\\*\\*|__|\\*|_)(\\[[^\\]]+\\]\\(https?://[^)\\s]+\\))\\1",!0,!1,!1,!1),new B.c0d(),x),A.V("<(https?://[^\\s>]+)>",!0,!1,!1,!1),new B.c0e(),x)},
eTc(d){var x,w=A.a4(d,"\r\n","\n")
w=A.hb(A.hb(A.hb(A.a4(w,"\r","\n"),A.V("<(strong|b)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.c0l(),null),A.V("<(em|i)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.c0m(),null),A.V('<a[^>]+href=["\\x27]([^"\\x27]+)["\\x27][^>]*>([\\s\\S]*?)</a>',!1,!1,!1,!1),new B.c0n(),null)
x=A.V("<br\\s*/?>",!1,!1,!1,!1)
w=A.a4(w,x,"\n")
x=A.V("</(p|div|section|article|li)>",!1,!1,!1,!1)
w=A.a4(w,x,"\n\n")
x=A.V("<[^>]*>",!0,!1,!1,!1)
w=A.a4(w,x," ")
x=A.V("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
w=A.a4(w,x,"")
w=A.a4(w,"&nbsp;"," ")
w=A.a4(w,"&amp;","&")
x=A.V("[ \\t]+",!0,!1,!1,!1)
w=A.a4(w,x," ")
x=A.V(" *\\n *",!0,!1,!1,!1)
w=A.a4(w,x,"\n")
x=A.V("\\n{3,}",!0,!1,!1,!1)
w=B.eTb(C.b.p(A.a4(w,x,"\n\n")))
x=A.V("\\n{3,}",!0,!1,!1,!1)
return C.b.p(A.a4(w,x,"\n\n"))},
agL:function agL(d,e,f){this.c=d
this.d=e
this.a=f},
c0a:function c0a(d){this.a=d},
c0b:function c0b(d){this.a=d},
c0c:function c0c(){},
c0d:function c0d(){},
c0e:function c0e(){},
c0l:function c0l(){},
c0m:function c0m(){},
c0n:function c0n(){},
c0h:function c0h(d,e,f){this.a=d
this.b=e
this.c=f},
c0f:function c0f(d,e,f){this.a=d
this.b=e
this.c=f},
c0g:function c0g(d,e,f){this.a=d
this.b=e
this.c=f},
c0i:function c0i(){},
c0j:function c0j(){},
c0k:function c0k(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
vS(d){var x=d==null?null:C.b.p(J.a0(d))
return x==null?"":x},
eZN(d){var x=A.a4(d,"&amp;","&")
x=A.a4(x,"&quot;",'"')
x=A.a4(x,"&apos;","'")
x=A.a4(x,"&lt;","<")
return A.hb(A.a4(x,"&gt;",">"),A.V("&#(\\d+);",!0,!1,!1,!1),new B.dQT(),null)},
eYC(d,e){var x,w=A.jX(C.b.p(d))
if(w!=null&&w.gl5(w).length!==0)return w
x=D.d4z.h(0,C.b.p(e))
return x==null?null:A.dj(x+"/",0,null)},
HI(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(y.j.b(d)){for(x=J.af(d);x.t();){w=B.HI(x.gC(x),e,f)
if(w!=null)return w}return p}if(y.f.b(d)){for(x=J.Q(d),v=0;v<11;++v){w=B.HI(x.h(d,D.ccC[v]),e,f)
if(w!=null)return w}return p}u=C.b.p(B.eZN(B.vS(d)))
x=u.length
if(x>=2)if(!(C.b.R(u,'"')&&C.b.cU(u,'"')))t=C.b.R(u,"'")&&C.b.cU(u,"'")
else t=!0
else t=!1
if(t)u=C.b.p(C.b.Z(u,1,x-1))
s=u.toLowerCase()
if(u.length===0||s==="null"||s==="undefined"||C.b.R(s,"data:")||C.b.R(s,"javascript:"))return p
u=A.a4(u,"\\","/")
x=A.V("\\s+\\d+[wx](,|$)",!0,!1,!1,!1)
if(x.b.test(u))u=C.c.gM(C.b.dw(u,A.V("\\s+",!0,!1,!1,!1)))
u=A.a4(u," ","%20")
if(C.b.R(u,"//"))u="https:"+u
else if(C.b.R(s,"http://"))u="https://"+C.b.az(u,7)
else if(!C.b.R(s,"https://")){x=A.V("^[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)+(/|$)",!0,!1,!1,!1)
if(x.b.test(u))u="https://"+u
else{r=B.eYC(f,e)
if(r==null)return p
u=r.ao(u).q(0)}}q=A.jX(u)
if(q==null||q.gex()!=="https"||!C.b.k(q.gl5(q),"."))return p
return u},
ew6(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.Q(d),l=m.h(d,"link")
if(l==null)l=m.h(d,"url")
x=B.vS(l==null?m.h(d,"permalink"):l)
l=m.h(d,"fonte")
w=B.vS(l==null?m.h(d,"source"):l)
for(v=0;v<22;++v){u=B.HI(m.h(d,D.cQe[v]),w,x)
if(u!=null)return u}t=A.V('!\\[[^\\]]*\\]\\(([^)\\s]+)[^)]*\\)|<img[^>]+src=["\\x27]([^"\\x27]+)',!0,!1,!1,!1)
for(l=y.F,v=0;v<6;++v){s=m.h(d,D.cbl[v])
r=s==null?null:C.b.p(J.a0(s))
if(r==null)r=""
if(r.length===0)continue
for(s=t.hg(0,r),s=new A.o0(s.a,s.b,s.c);s.t();){q=s.d
p=(q==null?l.a(q):q).b
o=p[1]
u=B.HI(o==null?p[2]:o,w,x)
if(u!=null){n=u.toLowerCase()
p=!0
if(!A.df(n,"whatsapp",0))if(!A.df(n,"emoji",0))if(!A.df(n,"gravatar",0))if(!A.df(n,"/avatar",0))if(!A.df(n,"spacer",0))if(!A.df(n,"pixel.gif",0))if(!A.df(n,"logo-",0))p=A.df(n,"/logo",0)
p=!p}else p=!1
if(p)return u}}return null},
e0O(d,e,f){var x=null
if(d==null||d.length===0)return f
return A.i_(d,C.v,e,new B.e0P(f),C.b2,!1,x,x,new B.e0Q(f),x,x,C.W1,x)},
xS(d){return""+d.gef()+"-"+C.b.aV(C.m.q(d.gen()),2,"0")+"-"+C.b.aV(C.m.q(d.geN()),2,"0")},
eNq(d){return B.emd(d)},
emd(d){var x="fonte",w="migalhas",v="categoria",u=J.Q(d),t=B.vS(u.h(d,x)).length===0?w:B.vS(u.h(d,x)),s=B.vS(u.h(d,"id")),r=B.vS(u.h(d,"titulo")),q=B.vS(u.h(d,"resumo")),p=B.ew6(d),o=B.vS(u.h(d,v)).length===0?"Not\xedcia Jur\xeddica":B.vS(u.h(d,v)),n=B.vS(u.h(d,"link")),m=B.vS(u.h(d,x)).length===0?w:B.vS(u.h(d,x))
u=A.eu(B.vS(u.h(d,"data_publicacao")))
u=u==null?null:u.i7()
if(u==null)u=new A.aF(Date.now(),0,!1)
return new B.ib(t+":"+s,r,q,p,o,n,m,u)},
awP(d){var x
switch(d.a){case 0:x="Todas"
break
case 1:x="Jur\xeddicas"
break
case 2:x="Concursos"
break
case 3:x="OAB"
break
default:x=null}return x},
ehW(d){var x=null
switch(d.a){case 0:break
case 1:x="migalhas"
break
case 2:x="gran_concursos"
break
case 3:x="gran_oab"
break}return x},
b9S(d){return new B.b9T(d)},
ey8(d){var x,w,v,u,t,s,r,q,p=new B.e3u(),o=y.p,n=A.a7(["migalhas",A.a([],o),"gran_concursos",A.a([],o),"gran_oab",A.a([],o)],y.N,y.P)
for(x=J.cW(d),w=x.gT(d);w.t();){v=w.gC(w)
u=v.r
n.h(0,n.W(0,u)?u:"migalhas").push(v)}for(w=new A.ff(n,n.r,n.e);w.t();)J.un(w.d,p)
t=A.a([],o)
s=x.gD(d)
while(s>0)for(r=0;r<4;++r){q=n.h(0,D.cae[r])
if(q.length===0)continue
t.push(C.c.iG(q,0));--s}return t},
dQT:function dQT(){},
e0Q:function e0Q(d){this.a=d},
e0P:function e0P(d){this.a=d},
ib:function ib(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
O0:function O0(d,e){this.a=d
this.b=e},
b9T:function b9T(d){this.a=d},
e3u:function e3u(){}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[1121]
B=a.updateHolder(c[148],B)
D=c[765]
F=c[221]
G=c[666]
B.agL.prototype={
NU(d,e){return this.beB(d,e)},
beB(d,e){var x=0,w=A.m(y.H),v=1,u=[],t,s,r,q,p,o,n
var $async$NU=A.i(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jX(e)
o=!1
if(p!=null)r=p.gex()==="http"||p.gex()==="https"
else r=!1
x=r?2:3
break
case 2:v=5
x=8
return A.b(A.jj(p,C.ei,null),$async$NU)
case 8:o=g
v=1
x=7
break
case 5:v=4
n=u.pop()
t=A.a2(n)
s=A.ak(n)
x=7
break
case 4:x=1
break
case 7:case 3:if(!o&&d.e!=null)d.a0(y.q).f.aQ(E.dYp)
return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$NU,w)},
a65(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=C.b.k(e,"**")||C.b.k(e,"__"),m=A.a([],y.R),l=new B.c0h(n,m,f)
for(x=e;x.length!==0;){w=$.eBZ().bq(x)
if(w==null){l.$1(x)
break}v=w.b
u=v.index
if(u>0)l.$1(C.b.Z(x,0,u))
t=v[1]
if(t!=null){s=v[2]
s.toString
t=t
t.toString
m.push(new A.u_(A.ce(o,A.d(t,o,o,o,o,o,f.aTo(C.o,C.ae,C.q),o,o,o),C.E,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.c0f(this,d,s),o,o,o,o,o,o,o,o,o,o,o,!1,C.at),C.vY,C.bq,o))}else{t=v[3]
if(t!=null||v[4]!=null){t=t
if(t==null)t=v[4]
s=f.UK(C.q)
m.push(new A.bq(t,o,o,C.a4,o,o,o,o,o,o,s))}else{t=v[5]
if(t!=null||v[6]!=null){t=t
if(t==null)t=v[6]
s=f.KJ(C.bF)
m.push(new A.bq(t,o,o,C.a4,o,o,o,o,o,o,s))}else{t=v[7]
if(t!=null){s=f.c3y("monospace")
m.push(new A.bq(t,o,o,C.a4,o,o,o,o,o,o,s))}else{t=v[8]
if(t!=null){r={}
t=t
t.toString
t=r.a=t
q=""
for(;;){s=t.length
if(s!==0){t=t[s-1]
t=A.df(".,;:",t,0)}else t=!1
if(!t)break
t=r.a
s=t.length-1
q=t[s]+q
p=C.b.Z(t,0,s)
r.a=p
t=p}m.push(new A.u_(A.ce(o,A.d(r.a,o,o,o,o,o,f.aTo(C.o,C.ae,C.q),o,o,o),C.E,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.c0g(r,this,d),o,o,o,o,o,o,o,o,o,o,o,!1,C.at),C.vY,C.bq,o))
if(q.length!==0)m.push(new A.bq(q,o,o,C.a4,o,o,o,o,o,o,f))}}}}}x=C.b.az(x,u+v[0].length)}return m},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=A.ae(i,i,C.a5.j(0.9),i,i,i,i,i,i,i,i,h,i,i,C.q,i,1.6,!0,i,i,i,i,i,i,i,i),f=y.D,e=A.a([],f),d=B.eTc(j.c).split("\n\n")
for(x=d.length,h+=4,w=y.s,v=y.e,u=0;u<d.length;d.length===x||(0,A.L)(d),++u){t=new A.ab(A.a(d[u].split("\n"),w),new B.c0i(),v).bI(0,new B.c0j())
s=A.a([],w)
r=new B.c0k(j,s,e,a0,g)
for(q=J.af(t.a),p=new A.jx(q,t.b);p.t();){o=q.gC(q)
n=$.eEZ().bq(o)
m=$.eDI().bq(o)
l=$.eEn().bq(o)
if(n!=null){r.$0()
o=n.b[2]
o.toString
k=g.c5l(C.f,"PlusJakartaSans",h,C.q,1.3)
o=j.a65(a0,o,k)
e.push(new A.B(D.b66,A.eP(new A.bq(i,o,i,C.a4,i,i,i,i,i,i,i),i,i,i,k,i),i))}else{k=m==null
if(!k||l!=null){r.$0()
o=!k?"\u2022":A.n(l.b[1])+"."
o=A.d(o,i,i,i,i,i,g.pM(C.o,C.q),i,i,i)
k=k?i:m.b[1]
if(k==null){k=l.b[2]
k.toString}k=j.a65(a0,k,g)
e.push(new A.B(D.b9B,A.G(A.a([new A.aa(26,i,o,i),new A.aR(1,C.O,A.eP(new A.bq(i,k,i,C.a4,i,i,i,i,i,i,i),i,i,i,g,i),i)],f),C.n,i,C.d,C.e,0,i),i))}else if(C.b.R(o,"> ")){r.$0()
o=j.a65(a0,C.b.az(o,2),g)
e.push(A.w(i,A.eP(new A.bq(i,o,i,C.a4,i,i,i,i,i,i,i),i,i,i,g,i),C.h,i,i,D.aLH,i,i,i,C.ch,C.fe,i,i,i))}else s.push(o)}}r.$0()}if(e.length===0)return A.d("Conte\xfado n\xe3o dispon\xedvel.",i,i,i,i,i,g,i,i,i)
return F.eaa(A.x(e,C.n,i,C.d,C.e,0,C.j))}}
B.ib.prototype={
gW8(){var x=this.a
return C.b.k(x,":")?C.c.gam(x.split(":")):x},
gaZy(){switch(this.r){case"gran_oab":var x="OAB"
break
case"gran_concursos":x="Concursos"
break
default:x="Jur\xeddica"
break}return x},
gaq(){return this.b}}
B.O0.prototype={
P(){return"AreaNoticiaFeed."+this.b}}
var z=a.updateTypes(["C(ib)","p(ib,ib)","ib(S<c,@>)"])
B.c0a.prototype={
$1(d){var x,w=d.dC(1)
w.toString
w=C.b.p(w)
x=d.dC(2)
x.toString
this.a.n(0,w.toLowerCase(),x)
return""},
$S:14}
B.c0b.prototype={
$1(d){var x,w
if(d.dC(2).length===0){x=d.dC(1)
x.toString}else{x=d.dC(2)
x.toString}w=this.a.h(0,C.b.p(x).toLowerCase())
if(w==null){x=d.dC(0)
x.toString}else x="["+A.n(d.dC(1))+"]("+w+")"
return x},
$S:14}
B.c0c.prototype={
$1(d){var x,w,v,u=d.dC(2)
u.toString
x=C.b.p(u)
u=A.V("\\s+[\"'][^\"']*[\"']\\s*$",!0,!1,!1,!1)
u=A.a4(x,u,"")
w=A.V("\\s+",!0,!1,!1,!1)
u=A.a4(u,w,"")
w=A.V("^<|>$",!0,!1,!1,!1)
x=A.a4(u,w,"")
if(!C.b.R(x,"http://")&&!C.b.R(x,"https://")){u=d.dC(0)
u.toString
return u}u=d.dC(1)
u.toString
w=A.V("\\s+",!0,!1,!1,!1)
u=A.a4(u,w," ")
w=A.V("^\\*\\*|\\*\\*$",!0,!1,!1,!1)
u=A.a4(u,w,"")
w=A.V("^__|^_|__$|_$",!0,!1,!1,!1)
v=C.b.p(A.a4(u,w,""))
u=A.V("[A-Za-z0-9\xc0-\xff]",!0,!1,!1,!1)
return"["+(!u.b.test(v)?"Abrir link":v)+"]("+x+")"},
$S:14}
B.c0d.prototype={
$1(d){var x=d.dC(2)
x.toString
return x},
$S:14}
B.c0e.prototype={
$1(d){return"["+A.n(d.dC(1))+"]("+A.n(d.dC(1))+")"},
$S:14}
B.c0l.prototype={
$1(d){var x=d.dC(2)
x.toString
return"**"+C.b.p(x)+"**"},
$S:14}
B.c0m.prototype={
$1(d){var x=d.dC(2)
x.toString
return"*"+C.b.p(x)+"*"},
$S:14}
B.c0n.prototype={
$1(d){var x=d.dC(2)
x.toString
return"["+C.b.p(x)+"]("+A.n(d.dC(1))+")"},
$S:14}
B.c0h.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
if(d.length===0)return
if(q.a){q.b.push(A.bE(p,p,p,p,p,p,p,p,p,q.c,d))
return}for(x=q.b,w=q.c,v=d;v.length!==0;){u=$.eBY().bq(v)
if(u==null){x.push(new A.bq(v,p,p,C.a4,p,p,p,p,p,p,w))
break}t=u.b
s=t.index
if(s>0){r=C.b.Z(v,0,s)
x.push(new A.bq(r,p,p,C.a4,p,p,p,p,p,p,w))}r=t[0]
x.push(new A.bq(r,p,p,C.a4,p,p,p,p,p,p,w))
v=C.b.az(v,s+t[0].length)}},
$S:2}
B.c0f.prototype={
$0(){return this.a.NU(this.b,this.c)},
$S:0}
B.c0g.prototype={
$0(){return this.b.NU(this.c,this.a.a)},
$S:0}
B.c0i.prototype={
$1(d){return C.b.p(d)},
$S:6}
B.c0j.prototype={
$1(d){return d.length!==0},
$S:1}
B.c0k.prototype={
$0(){var x,w=this,v=null,u=w.b
if(u.length===0)return
x=w.e
w.c.push(new A.B(C.ch,A.eP(A.bE(w.a.a65(w.d,C.c.a5(u," "),x),v,v,v,v,v,v,v,v,v,v),v,v,v,x,v),v))
C.c.a9(u)},
$S:0}
B.dQT.prototype={
$1(d){var x=d.dC(1),w=A.be(x==null?"":x,null)
if(w==null){x=d.dC(0)
x.toString}else x=A.fg(w)
return x},
$S:14}
B.e0Q.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:126}
B.e0P.prototype={
$3(d,e,f){return this.a},
$S:114}
B.b9T.prototype={
$1(d){var x=this.a
return B.ehW(x)==null||d.r===B.ehW(x)},
$S:z+0}
B.e3u.prototype={
$2(d,e){var x=e.w.ad(0,d.w)
return x!==0?x:C.b.ad(e.a,d.a)},
$S:z+1};(function installTearOffs(){var x=a._static_1
x(B,"ewW","eNq",2)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.agL,A.U)
w(A.bD,[B.c0a,B.c0b,B.c0c,B.c0d,B.c0e,B.c0l,B.c0m,B.c0n,B.c0h,B.c0i,B.c0j,B.dQT,B.e0Q,B.e0P,B.b9T])
w(A.c3,[B.c0f,B.c0g,B.c0k])
x(B.ib,A.T)
x(B.O0,A.eR)
x(B.e3u,A.cn)})()
A.bm(b.typeUniverse,JSON.parse('{"agL":{"U":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{R:x("o<fS>"),p:x("o<ib>"),s:x("o<c>"),D:x("o<h>"),P:x("K<ib>"),j:x("K<@>"),f:x("S<@,@>"),e:x("ab<c,c>"),F:x("ow"),N:x("c"),q:x("fE"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.n6=new B.O0(0,"todas")
D.XL=new A.u(C.cO,null,null,null,null,null,C.ac)
D.aLH=new A.u(null,null,G.Xl,null,null,null,C.l)
D.b66=new A.P(0,8,0,12)
D.a1R=new A.P(24,40,24,40)
D.b9B=new A.P(8,0,0,8)
D.cae=x(["migalhas","migalhas","gran_concursos","gran_oab"],y.s)
D.cbl=x(["resumo","descricao","description","conteudo_md","conteudo","content"],y.s)
D.ccC=x(["url","src","href","@url","link","content","medium","imagem_url","capa_url","thumbnail","og_image"],y.s)
D.aEf=new B.O0(1,"juridicas")
D.aEg=new B.O0(2,"concursos")
D.aEh=new B.O0(3,"oab")
D.a8K=x([D.n6,D.aEf,D.aEg,D.aEh],A.D("o<O0>"))
D.Gg=x([],y.p)
D.aff=x(["migalhas","gran_concursos","gran_oab"],y.s)
D.cQe=x(["imagem_url","imagemUrl","imagem","capa_url","capaUrl","capa","thumbnail_url","thumbnail","thumb_url","thumb","og_image","ogImage","image_url","imageUrl","image","foto_url","foto","media_url","media","enclosure","featured_image","featured_media"],y.s)
D.dgb={migalhas:0,gran_oab:1,gran_concursos:2}
D.d4z=new A.a6(D.dgb,["https://www.migalhas.com.br","https://oab.grancursosonline.com.br","https://blog.grancursosonline.com.br"],A.D("a6<c,c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fog","eEZ",()=>A.V("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
x($,"fmh","eDI",()=>A.V("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
x($,"fng","eEn",()=>A.V("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
x($,"fjH","eBY",()=>A.V("(R\\$\\s?[\\d.]+(?:,\\d{2})?|\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?|\\d{1,2} de (?:janeiro|fevereiro|mar\xe7o|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?: de \\d{4})?|\\d[\\d.]*\\s+vagas?|[Ee]dital\\s+(?:n[\xbao.]?\\s*)?[\\d./-]+|inscri\xe7\xf5es at\xe9 [^,.;]+|prazo (?:final )?at\xe9 [^,.;]+)",!0,!1,!1,!1))
x($,"fjI","eBZ",()=>A.V("\\[([^\\]]+)\\]\\((https?://(?:[^\\s()]|\\([^\\s()]*\\))+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://(?:[^\\s()]|\\([^\\s()]*\\))+)",!0,!1,!1,!1))})()};
(a=>{a["2/b9d82xme8xeACz8D/AX95z5gI="]=a.current})($__dart_deferred_initializers__);