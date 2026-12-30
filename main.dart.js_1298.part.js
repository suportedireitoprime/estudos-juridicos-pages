((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
eSc(d){var x=null,w=y.N,v=A.J(w,w),u=A.ha(d,A.V("^[ \\t]*\\[([^\\]]+)\\]:[ \\t]*<?(https?://[^\\s>]+)>?[^\\n]*$",!0,!1,!0,!1),new B.c04(v),x)
if(v.a!==0)u=A.ha(u,A.V("\\[([^\\]]*)\\]\\[([^\\]]*)\\]",!0,!1,!1,!1),new B.c05(v),x)
return A.ha(A.ha(A.ha(u,A.V("\\[([^\\]]*)\\]\\s*\\(\\s*([^)]*?)\\s*\\)",!0,!1,!1,!1),new B.c06(),x),A.V("(\\*\\*|__|\\*|_)(\\[[^\\]]+\\]\\(https?://[^)\\s]+\\))\\1",!0,!1,!1,!1),new B.c07(),x),A.V("<(https?://[^\\s>]+)>",!0,!1,!1,!1),new B.c08(),x)},
eSd(d){var x,w=A.a4(d,"\r\n","\n")
w=A.ha(A.ha(A.ha(A.a4(w,"\r","\n"),A.V("<(strong|b)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.c0f(),null),A.V("<(em|i)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.c0g(),null),A.V('<a[^>]+href=["\\x27]([^"\\x27]+)["\\x27][^>]*>([\\s\\S]*?)</a>',!1,!1,!1,!1),new B.c0h(),null)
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
w=B.eSc(C.b.p(A.a4(w,x,"\n\n")))
x=A.V("\\n{3,}",!0,!1,!1,!1)
return C.b.p(A.a4(w,x,"\n\n"))},
agO:function agO(d,e,f){this.c=d
this.d=e
this.a=f},
c04:function c04(d){this.a=d},
c05:function c05(d){this.a=d},
c06:function c06(){},
c07:function c07(){},
c08:function c08(){},
c0f:function c0f(){},
c0g:function c0g(){},
c0h:function c0h(){},
c0b:function c0b(d,e,f){this.a=d
this.b=e
this.c=f},
c09:function c09(d,e,f){this.a=d
this.b=e
this.c=f},
c0a:function c0a(d,e,f){this.a=d
this.b=e
this.c=f},
c0c:function c0c(){},
c0d:function c0d(){},
c0e:function c0e(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
vO(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
eYO(d){var x=A.a4(d,"&amp;","&")
x=A.a4(x,"&quot;",'"')
x=A.a4(x,"&apos;","'")
x=A.a4(x,"&lt;","<")
return A.ha(A.a4(x,"&gt;",">"),A.V("&#(\\d+);",!0,!1,!1,!1),new B.dQ3(),null)},
eXD(d,e){var x,w=A.jW(C.b.p(d))
if(w!=null&&w.gl6(w).length!==0)return w
x=D.d4s.h(0,C.b.p(e))
return x==null?null:A.di(x+"/",0,null)},
HK(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(y.j.b(d)){for(x=J.af(d);x.t();){w=B.HK(x.gC(x),e,f)
if(w!=null)return w}return p}if(y.f.b(d)){for(x=J.Q(d),v=0;v<11;++v){w=B.HK(x.h(d,D.ccw[v]),e,f)
if(w!=null)return w}return p}u=C.b.p(B.eYO(B.vO(d)))
x=u.length
if(x>=2)if(!(C.b.R(u,'"')&&C.b.cU(u,'"')))t=C.b.R(u,"'")&&C.b.cU(u,"'")
else t=!0
else t=!1
if(t)u=C.b.p(C.b.Z(u,1,x-1))
s=u.toLowerCase()
if(u.length===0||s==="null"||s==="undefined"||C.b.R(s,"data:")||C.b.R(s,"javascript:"))return p
u=A.a4(u,"\\","/")
x=A.V("\\s+\\d+[wx](,|$)",!0,!1,!1,!1)
if(x.b.test(u))u=C.c.gN(C.b.dv(u,A.V("\\s+",!0,!1,!1,!1)))
u=A.a4(u," ","%20")
if(C.b.R(u,"//"))u="https:"+u
else if(C.b.R(s,"http://"))u="https://"+C.b.aw(u,7)
else if(!C.b.R(s,"https://")){x=A.V("^[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)+(/|$)",!0,!1,!1,!1)
if(x.b.test(u))u="https://"+u
else{r=B.eXD(f,e)
if(r==null)return p
u=r.ao(u).q(0)}}q=A.jW(u)
if(q==null||q.gex()!=="https"||!C.b.k(q.gl6(q),"."))return p
return u},
ev9(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.Q(d),l=m.h(d,"link")
if(l==null)l=m.h(d,"url")
x=B.vO(l==null?m.h(d,"permalink"):l)
l=m.h(d,"fonte")
w=B.vO(l==null?m.h(d,"source"):l)
for(v=0;v<22;++v){u=B.HK(m.h(d,D.cQ8[v]),w,x)
if(u!=null)return u}t=A.V('!\\[[^\\]]*\\]\\(([^)\\s]+)[^)]*\\)|<img[^>]+src=["\\x27]([^"\\x27]+)',!0,!1,!1,!1)
for(l=y.F,v=0;v<6;++v){s=m.h(d,D.cbe[v])
r=s==null?null:C.b.p(J.a_(s))
if(r==null)r=""
if(r.length===0)continue
for(s=t.hf(0,r),s=new A.nZ(s.a,s.b,s.c);s.t();){q=s.d
p=(q==null?l.a(q):q).b
o=p[1]
u=B.HK(o==null?p[2]:o,w,x)
if(u!=null){n=u.toLowerCase()
p=!0
if(!A.dg(n,"whatsapp",0))if(!A.dg(n,"emoji",0))if(!A.dg(n,"gravatar",0))if(!A.dg(n,"/avatar",0))if(!A.dg(n,"spacer",0))if(!A.dg(n,"pixel.gif",0))if(!A.dg(n,"logo-",0))p=A.dg(n,"/logo",0)
p=!p}else p=!1
if(p)return u}}return null},
e_U(d,e,f){var x=null
if(d==null||d.length===0)return f
return A.i0(d,C.v,e,new B.e_V(f),C.b3,!1,x,x,new B.e_W(f),x,x,C.W_,x)},
xO(d){return""+d.gea()+"-"+C.b.aQ(C.m.q(d.gek()),2,"0")+"-"+C.b.aQ(C.m.q(d.geF()),2,"0")},
eMr(d){return B.eln(d)},
eln(d){var x="fonte",w="migalhas",v="categoria",u=J.Q(d),t=B.vO(u.h(d,x)).length===0?w:B.vO(u.h(d,x)),s=B.vO(u.h(d,"id")),r=B.vO(u.h(d,"titulo")),q=B.vO(u.h(d,"resumo")),p=B.ev9(d),o=B.vO(u.h(d,v)).length===0?"Not\xedcia Jur\xeddica":B.vO(u.h(d,v)),n=B.vO(u.h(d,"link")),m=B.vO(u.h(d,x)).length===0?w:B.vO(u.h(d,x))
u=A.em(B.vO(u.h(d,"data_publicacao")))
u=u==null?null:u.hT()
if(u==null)u=new A.aD(Date.now(),0,!1)
return new B.ia(t+":"+s,r,q,p,o,n,m,u)},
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
eh4(d){var x=null
switch(d.a){case 0:break
case 1:x="migalhas"
break
case 2:x="gran_concursos"
break
case 3:x="gran_oab"
break}return x},
b9Q(d){return new B.b9R(d)},
exa(d){var x,w,v,u,t,s,r,q,p=new B.e2E(),o=y.p,n=A.a7(["migalhas",A.a([],o),"gran_concursos",A.a([],o),"gran_oab",A.a([],o)],y.N,y.P)
for(x=J.d0(d),w=x.gT(d);w.t();){v=w.gC(w)
u=v.r
n.h(0,n.W(0,u)?u:"migalhas").push(v)}for(w=new A.fh(n,n.r,n.e);w.t();)J.vY(w.d,p)
t=A.a([],o)
s=x.gD(d)
while(s>0)for(r=0;r<4;++r){q=n.h(0,D.ca6[r])
if(q.length===0)continue
t.push(C.c.iE(q,0));--s}return t},
dQ3:function dQ3(){},
e_W:function e_W(d){this.a=d},
e_V:function e_V(d){this.a=d},
ia:function ia(d,e,f,g,h,i,j,k){var _=this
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
b9R:function b9R(d){this.a=d},
e2E:function e2E(){}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[1132]
B=a.updateHolder(c[148],B)
D=c[770]
F=c[221]
G=c[671]
B.agO.prototype={
NV(d,e){return this.beo(d,e)},
beo(d,e){var x=0,w=A.m(y.H),v=1,u=[],t,s,r,q,p,o,n
var $async$NV=A.i(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jW(e)
o=!1
if(p!=null)r=p.gex()==="http"||p.gex()==="https"
else r=!1
x=r?2:3
break
case 2:v=5
x=8
return A.b(A.ji(p,C.ei,null),$async$NV)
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
case 7:case 3:if(!o&&d.e!=null)d.a0(y.q).f.aR(E.dWr)
return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$NV,w)},
a61(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=C.b.k(e,"**")||C.b.k(e,"__"),m=A.a([],y.R),l=new B.c0b(n,m,f)
for(x=e;x.length!==0;){w=$.eB_().bq(x)
if(w==null){l.$1(x)
break}v=w.b
u=v.index
if(u>0)l.$1(C.b.Z(x,0,u))
t=v[1]
if(t!=null){s=v[2]
s.toString
t=t
t.toString
m.push(new A.tY(A.cd(o,A.d(t,o,o,o,o,o,f.aT9(C.o,C.af,C.q),o,o,o),C.E,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.c09(this,d,s),o,o,o,o,o,o,o,o,o,o,o,!1,C.at),C.vY,C.br,o))}else{t=v[3]
if(t!=null||v[4]!=null){t=t
if(t==null)t=v[4]
s=f.UM(C.q)
m.push(new A.bq(t,o,o,C.a4,o,o,o,o,o,o,s))}else{t=v[5]
if(t!=null||v[6]!=null){t=t
if(t==null)t=v[6]
s=f.KJ(C.bG)
m.push(new A.bq(t,o,o,C.a4,o,o,o,o,o,o,s))}else{t=v[7]
if(t!=null){s=f.c3c("monospace")
m.push(new A.bq(t,o,o,C.a4,o,o,o,o,o,o,s))}else{t=v[8]
if(t!=null){r={}
t=t
t.toString
t=r.a=t
q=""
for(;;){s=t.length
if(s!==0){t=t[s-1]
t=A.dg(".,;:",t,0)}else t=!1
if(!t)break
t=r.a
s=t.length-1
q=t[s]+q
p=C.b.Z(t,0,s)
r.a=p
t=p}m.push(new A.tY(A.cd(o,A.d(r.a,o,o,o,o,o,f.aT9(C.o,C.af,C.q),o,o,o),C.E,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.c0a(r,this,d),o,o,o,o,o,o,o,o,o,o,o,!1,C.at),C.vY,C.br,o))
if(q.length!==0)m.push(new A.bq(q,o,o,C.a4,o,o,o,o,o,o,f))}}}}}x=C.b.aw(x,u+v[0].length)}return m},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=A.ae(i,i,C.a5.j(0.9),i,i,i,i,i,i,i,i,h,i,i,C.q,i,1.6,!0,i,i,i,i,i,i,i,i),f=y.D,e=A.a([],f),d=B.eSd(j.c).split("\n\n")
for(x=d.length,h+=4,w=y.s,v=y.e,u=0;u<d.length;d.length===x||(0,A.K)(d),++u){t=new A.ab(A.a(d[u].split("\n"),w),new B.c0c(),v).bI(0,new B.c0d())
s=A.a([],w)
r=new B.c0e(j,s,e,a0,g)
for(q=J.af(t.a),p=new A.jx(q,t.b);p.t();){o=q.gC(q)
n=$.eDZ().bq(o)
m=$.eCI().bq(o)
l=$.eDn().bq(o)
if(n!=null){r.$0()
o=n.b[2]
o.toString
k=g.c5_(C.f,"PlusJakartaSans",h,C.q,1.3)
o=j.a61(a0,o,k)
e.push(new A.B(D.b5X,A.eQ(new A.bq(i,o,i,C.a4,i,i,i,i,i,i,i),i,i,i,k,i),i))}else{k=m==null
if(!k||l!=null){r.$0()
o=!k?"\u2022":A.n(l.b[1])+"."
o=A.d(o,i,i,i,i,i,g.pM(C.o,C.q),i,i,i)
k=k?i:m.b[1]
if(k==null){k=l.b[2]
k.toString}k=j.a61(a0,k,g)
e.push(new A.B(D.b9p,A.G(A.a([new A.aa(26,i,o,i),new A.aN(1,C.O,A.eQ(new A.bq(i,k,i,C.a4,i,i,i,i,i,i,i),i,i,i,g,i),i)],f),C.n,i,C.d,C.e,0,i),i))}else if(C.b.R(o,"> ")){r.$0()
o=j.a61(a0,C.b.aw(o,2),g)
e.push(A.v(i,A.eQ(new A.bq(i,o,i,C.a4,i,i,i,i,i,i,i),i,i,i,g,i),C.h,i,i,D.aLv,i,i,i,C.cm,C.fg,i,i,i))}else s.push(o)}}r.$0()}if(e.length===0)return A.d("Conte\xfado n\xe3o dispon\xedvel.",i,i,i,i,i,g,i,i,i)
return F.e9k(A.w(e,C.n,i,C.d,C.e,0,C.j))}}
B.ia.prototype={
gWa(){var x=this.a
return C.b.k(x,":")?C.c.gam(x.split(":")):x},
gaZk(){switch(this.r){case"gran_oab":var x="OAB"
break
case"gran_concursos":x="Concursos"
break
default:x="Jur\xeddica"
break}return x},
gaq(){return this.b}}
B.O0.prototype={
P(){return"AreaNoticiaFeed."+this.b}}
var z=a.updateTypes(["C(ia)","p(ia,ia)","ia(U<c,@>)"])
B.c04.prototype={
$1(d){var x,w=d.dB(1)
w.toString
w=C.b.p(w)
x=d.dB(2)
x.toString
this.a.n(0,w.toLowerCase(),x)
return""},
$S:14}
B.c05.prototype={
$1(d){var x,w
if(d.dB(2).length===0){x=d.dB(1)
x.toString}else{x=d.dB(2)
x.toString}w=this.a.h(0,C.b.p(x).toLowerCase())
if(w==null){x=d.dB(0)
x.toString}else x="["+A.n(d.dB(1))+"]("+w+")"
return x},
$S:14}
B.c06.prototype={
$1(d){var x,w,v,u=d.dB(2)
u.toString
x=C.b.p(u)
u=A.V("\\s+[\"'][^\"']*[\"']\\s*$",!0,!1,!1,!1)
u=A.a4(x,u,"")
w=A.V("\\s+",!0,!1,!1,!1)
u=A.a4(u,w,"")
w=A.V("^<|>$",!0,!1,!1,!1)
x=A.a4(u,w,"")
if(!C.b.R(x,"http://")&&!C.b.R(x,"https://")){u=d.dB(0)
u.toString
return u}u=d.dB(1)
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
B.c07.prototype={
$1(d){var x=d.dB(2)
x.toString
return x},
$S:14}
B.c08.prototype={
$1(d){return"["+A.n(d.dB(1))+"]("+A.n(d.dB(1))+")"},
$S:14}
B.c0f.prototype={
$1(d){var x=d.dB(2)
x.toString
return"**"+C.b.p(x)+"**"},
$S:14}
B.c0g.prototype={
$1(d){var x=d.dB(2)
x.toString
return"*"+C.b.p(x)+"*"},
$S:14}
B.c0h.prototype={
$1(d){var x=d.dB(2)
x.toString
return"["+C.b.p(x)+"]("+A.n(d.dB(1))+")"},
$S:14}
B.c0b.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
if(d.length===0)return
if(q.a){q.b.push(A.bD(p,p,p,p,p,p,p,p,p,q.c,d))
return}for(x=q.b,w=q.c,v=d;v.length!==0;){u=$.eAZ().bq(v)
if(u==null){x.push(new A.bq(v,p,p,C.a4,p,p,p,p,p,p,w))
break}t=u.b
s=t.index
if(s>0){r=C.b.Z(v,0,s)
x.push(new A.bq(r,p,p,C.a4,p,p,p,p,p,p,w))}r=t[0]
x.push(new A.bq(r,p,p,C.a4,p,p,p,p,p,p,w))
v=C.b.aw(v,s+t[0].length)}},
$S:3}
B.c09.prototype={
$0(){return this.a.NV(this.b,this.c)},
$S:0}
B.c0a.prototype={
$0(){return this.b.NV(this.c,this.a.a)},
$S:0}
B.c0c.prototype={
$1(d){return C.b.p(d)},
$S:6}
B.c0d.prototype={
$1(d){return d.length!==0},
$S:1}
B.c0e.prototype={
$0(){var x,w=this,v=null,u=w.b
if(u.length===0)return
x=w.e
w.c.push(new A.B(C.cm,A.eQ(A.bD(w.a.a61(w.d,C.c.a5(u," "),x),v,v,v,v,v,v,v,v,v,v),v,v,v,x,v),v))
C.c.a9(u)},
$S:0}
B.dQ3.prototype={
$1(d){var x=d.dB(1),w=A.ba(x==null?"":x,null)
if(w==null){x=d.dB(0)
x.toString}else x=A.fi(w)
return x},
$S:14}
B.e_W.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:113}
B.e_V.prototype={
$3(d,e,f){return this.a},
$S:117}
B.b9R.prototype={
$1(d){var x=this.a
return B.eh4(x)==null||d.r===B.eh4(x)},
$S:z+0}
B.e2E.prototype={
$2(d,e){var x=e.w.ac(0,d.w)
return x!==0?x:C.b.ac(e.a,d.a)},
$S:z+1};(function installTearOffs(){var x=a._static_1
x(B,"evX","eMr",2)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.agO,A.T)
w(A.bA,[B.c04,B.c05,B.c06,B.c07,B.c08,B.c0f,B.c0g,B.c0h,B.c0b,B.c0c,B.c0d,B.dQ3,B.e_W,B.e_V,B.b9R])
w(A.c3,[B.c09,B.c0a,B.c0e])
x(B.ia,A.S)
x(B.O0,A.eR)
x(B.e2E,A.cj)})()
A.bk(b.typeUniverse,JSON.parse('{"agO":{"T":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{R:x("o<fS>"),p:x("o<ia>"),s:x("o<c>"),D:x("o<h>"),P:x("L<ia>"),j:x("L<@>"),f:x("U<@,@>"),e:x("ab<c,c>"),F:x("ou"),N:x("c"),q:x("fE"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.n3=new B.O0(0,"todas")
D.XJ=new A.t(C.cO,null,null,null,null,null,C.ag)
D.aLv=new A.t(null,null,G.Xj,null,null,null,C.l)
D.b5X=new A.P(0,8,0,12)
D.a1N=new A.P(24,40,24,40)
D.b9p=new A.P(8,0,0,8)
D.ca6=x(["migalhas","migalhas","gran_concursos","gran_oab"],y.s)
D.cbe=x(["resumo","descricao","description","conteudo_md","conteudo","content"],y.s)
D.ccw=x(["url","src","href","@url","link","content","medium","imagem_url","capa_url","thumbnail","og_image"],y.s)
D.aE5=new B.O0(1,"juridicas")
D.aE6=new B.O0(2,"concursos")
D.aE7=new B.O0(3,"oab")
D.a8F=x([D.n3,D.aE5,D.aE6,D.aE7],A.D("o<O0>"))
D.Ga=x([],y.p)
D.afb=x(["migalhas","gran_concursos","gran_oab"],y.s)
D.cQ8=x(["imagem_url","imagemUrl","imagem","capa_url","capaUrl","capa","thumbnail_url","thumbnail","thumb_url","thumb","og_image","ogImage","image_url","imageUrl","image","foto_url","foto","media_url","media","enclosure","featured_image","featured_media"],y.s)
D.dg3={migalhas:0,gran_oab:1,gran_concursos:2}
D.d4s=new A.a5(D.dg3,["https://www.migalhas.com.br","https://oab.grancursosonline.com.br","https://blog.grancursosonline.com.br"],A.D("a5<c,c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fnd","eDZ",()=>A.V("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
x($,"fle","eCI",()=>A.V("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
x($,"fmd","eDn",()=>A.V("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
x($,"fiF","eAZ",()=>A.V("(R\\$\\s?[\\d.]+(?:,\\d{2})?|\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?|\\d{1,2} de (?:janeiro|fevereiro|mar\xe7o|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?: de \\d{4})?|\\d[\\d.]*\\s+vagas?|[Ee]dital\\s+(?:n[\xbao.]?\\s*)?[\\d./-]+|inscri\xe7\xf5es at\xe9 [^,.;]+|prazo (?:final )?at\xe9 [^,.;]+)",!0,!1,!1,!1))
x($,"fiG","eB_",()=>A.V("\\[([^\\]]+)\\]\\((https?://(?:[^\\s()]|\\([^\\s()]*\\))+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://(?:[^\\s()]|\\([^\\s()]*\\))+)",!0,!1,!1,!1))})()};
(a=>{a["/eTi39GcRo1acCXyNxZP8YnQNjg="]=a.current})($__dart_deferred_initializers__);