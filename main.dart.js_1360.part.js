((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
eQ1(d){var x=null,w=y.N,v=A.K(w,w),u=A.h6(d,A.V("^[ \\t]*\\[([^\\]]+)\\]:[ \\t]*<?(https?://[^\\s>]+)>?[^\\n]*$",!0,!1,!0,!1),new B.c_y(v),x)
if(v.a!==0)u=A.h6(u,A.V("\\[([^\\]]*)\\]\\[([^\\]]*)\\]",!0,!1,!1,!1),new B.c_z(v),x)
return A.h6(A.h6(A.h6(u,A.V("\\[([^\\]]*)\\]\\s*\\(\\s*([^)]*?)\\s*\\)",!0,!1,!1,!1),new B.c_A(),x),A.V("(\\*\\*|__|\\*|_)(\\[[^\\]]+\\]\\(https?://[^)\\s]+\\))\\1",!0,!1,!1,!1),new B.c_B(),x),A.V("<(https?://[^\\s>]+)>",!0,!1,!1,!1),new B.c_C(),x)},
eQ2(d){var x,w=A.a5(d,"\r\n","\n")
w=A.h6(A.h6(A.h6(A.a5(w,"\r","\n"),A.V("<(strong|b)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.c_J(),null),A.V("<(em|i)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.c_K(),null),A.V('<a[^>]+href=["\\x27]([^"\\x27]+)["\\x27][^>]*>([\\s\\S]*?)</a>',!1,!1,!1,!1),new B.c_L(),null)
x=A.V("<br\\s*/?>",!1,!1,!1,!1)
w=A.a5(w,x,"\n")
x=A.V("</(p|div|section|article|li)>",!1,!1,!1,!1)
w=A.a5(w,x,"\n\n")
x=A.V("<[^>]*>",!0,!1,!1,!1)
w=A.a5(w,x," ")
x=A.V("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
w=A.a5(w,x,"")
w=A.a5(w,"&nbsp;"," ")
w=A.a5(w,"&amp;","&")
x=A.V("[ \\t]+",!0,!1,!1,!1)
w=A.a5(w,x," ")
x=A.V(" *\\n *",!0,!1,!1,!1)
w=A.a5(w,x,"\n")
x=A.V("\\n{3,}",!0,!1,!1,!1)
w=B.eQ1(C.b.p(A.a5(w,x,"\n\n")))
x=A.V("\\n{3,}",!0,!1,!1,!1)
return C.b.p(A.a5(w,x,"\n\n"))},
agy:function agy(d,e,f){this.c=d
this.d=e
this.a=f},
c_y:function c_y(d){this.a=d},
c_z:function c_z(d){this.a=d},
c_A:function c_A(){},
c_B:function c_B(){},
c_C:function c_C(){},
c_J:function c_J(){},
c_K:function c_K(){},
c_L:function c_L(){},
c_F:function c_F(d,e,f){this.a=d
this.b=e
this.c=f},
c_D:function c_D(d,e,f){this.a=d
this.b=e
this.c=f},
c_E:function c_E(d,e,f){this.a=d
this.b=e
this.c=f},
c_G:function c_G(){},
c_H:function c_H(){},
c_I:function c_I(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
vI(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
eWy(d){var x=A.a5(d,"&amp;","&")
x=A.a5(x,"&quot;",'"')
x=A.a5(x,"&apos;","'")
x=A.a5(x,"&lt;","<")
return A.h6(A.a5(x,"&gt;",">"),A.V("&#(\\d+);",!0,!1,!1,!1),new B.dOR(),null)},
eVr(d,e){var x,w=A.jV(C.b.p(d))
if(w!=null&&w.gl5(w).length!==0)return w
x=D.d4i.h(0,C.b.p(e))
return x==null?null:A.di(x+"/",0,null)},
HE(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(y.j.b(d)){for(x=J.ag(d);x.t();){w=B.HE(x.gC(x),e,f)
if(w!=null)return w}return p}if(y.f.b(d)){for(x=J.R(d),v=0;v<11;++v){w=B.HE(x.h(d,D.ccm[v]),e,f)
if(w!=null)return w}return p}u=C.b.p(B.eWy(B.vI(d)))
x=u.length
if(x>=2)if(!(C.b.R(u,'"')&&C.b.cT(u,'"')))t=C.b.R(u,"'")&&C.b.cT(u,"'")
else t=!0
else t=!1
if(t)u=C.b.p(C.b.Z(u,1,x-1))
s=u.toLowerCase()
if(u.length===0||s==="null"||s==="undefined"||C.b.R(s,"data:")||C.b.R(s,"javascript:"))return p
u=A.a5(u,"\\","/")
x=A.V("\\s+\\d+[wx](,|$)",!0,!1,!1,!1)
if(x.b.test(u))u=C.c.gN(C.b.dv(u,A.V("\\s+",!0,!1,!1,!1)))
u=A.a5(u," ","%20")
if(C.b.R(u,"//"))u="https:"+u
else if(C.b.R(s,"http://"))u="https://"+C.b.aw(u,7)
else if(!C.b.R(s,"https://")){x=A.V("^[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)+(/|$)",!0,!1,!1,!1)
if(x.b.test(u))u="https://"+u
else{r=B.eVr(f,e)
if(r==null)return p
u=r.ao(u).q(0)}}q=A.jV(u)
if(q==null||q.gex()!=="https"||!C.b.k(q.gl5(q),"."))return p
return u},
et4(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.R(d),l=m.h(d,"link")
if(l==null)l=m.h(d,"url")
x=B.vI(l==null?m.h(d,"permalink"):l)
l=m.h(d,"fonte")
w=B.vI(l==null?m.h(d,"source"):l)
for(v=0;v<22;++v){u=B.HE(m.h(d,D.cPZ[v]),w,x)
if(u!=null)return u}t=A.V('!\\[[^\\]]*\\]\\(([^)\\s]+)[^)]*\\)|<img[^>]+src=["\\x27]([^"\\x27]+)',!0,!1,!1,!1)
for(l=y.F,v=0;v<6;++v){s=m.h(d,D.cb3[v])
r=s==null?null:C.b.p(J.a_(s))
if(r==null)r=""
if(r.length===0)continue
for(s=t.hf(0,r),s=new A.nW(s.a,s.b,s.c);s.t();){q=s.d
p=(q==null?l.a(q):q).b
o=p[1]
u=B.HE(o==null?p[2]:o,w,x)
if(u!=null){n=u.toLowerCase()
p=!0
if(!A.dm(n,"whatsapp",0))if(!A.dm(n,"emoji",0))if(!A.dm(n,"gravatar",0))if(!A.dm(n,"/avatar",0))if(!A.dm(n,"spacer",0))if(!A.dm(n,"pixel.gif",0))if(!A.dm(n,"logo-",0))p=A.dm(n,"/logo",0)
p=!p}else p=!1
if(p)return u}}return null},
dZk(d,e,f){var x=null
if(d==null||d.length===0)return f
return A.i_(d,C.v,e,new B.dZl(f),C.b3,!1,x,x,new B.dZm(f),x,x,C.VY,x)},
xH(d){return""+d.ge9()+"-"+C.b.aO(C.m.q(d.gej()),2,"0")+"-"+C.b.aO(C.m.q(d.geE()),2,"0")},
eKg(d){return B.ejE(d)},
ejE(d){var x="fonte",w="migalhas",v="categoria",u=J.R(d),t=B.vI(u.h(d,x)).length===0?w:B.vI(u.h(d,x)),s=B.vI(u.h(d,"id")),r=B.vI(u.h(d,"titulo")),q=B.vI(u.h(d,"resumo")),p=B.et4(d),o=B.vI(u.h(d,v)).length===0?"Not\xedcia Jur\xeddica":B.vI(u.h(d,v)),n=B.vI(u.h(d,"link")),m=B.vI(u.h(d,x)).length===0?w:B.vI(u.h(d,x))
u=A.ei(B.vI(u.h(d,"data_publicacao")))
u=u==null?null:u.hT()
if(u==null)u=new A.aL(Date.now(),0,!1)
return new B.i9(t+":"+s,r,q,p,o,n,m,u)},
awn(d){var x
switch(d.a){case 0:x="Todas"
break
case 1:x="Jur\xeddicas"
break
case 2:x="Concursos"
break
case 3:x="OAB"
break
default:x=null}return x},
efn(d){var x=null
switch(d.a){case 0:break
case 1:x="migalhas"
break
case 2:x="gran_concursos"
break
case 3:x="gran_oab"
break}return x},
b9x(d){return new B.b9y(d)},
ev6(d){var x,w,v,u,t,s,r,q,p=new B.e14(),o=y.p,n=A.a6(["migalhas",A.a([],o),"gran_concursos",A.a([],o),"gran_oab",A.a([],o)],y.N,y.P)
for(x=J.d2(d),w=x.gU(d);w.t();){v=w.gC(w)
u=v.r
n.h(0,n.W(0,u)?u:"migalhas").push(v)}for(w=new A.fe(n,n.r,n.e);w.t();)J.uc(w.d,p)
t=A.a([],o)
s=x.gD(d)
while(s>0)for(r=0;r<4;++r){q=n.h(0,D.c9X[r])
if(q.length===0)continue
t.push(C.c.iC(q,0));--s}return t},
dOR:function dOR(){},
dZm:function dZm(d){this.a=d},
dZl:function dZl(d){this.a=d},
i9:function i9(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
O_:function O_(d,e){this.a=d
this.b=e},
b9y:function b9y(d){this.a=d},
e14:function e14(){}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[1120]
B=a.updateHolder(c[145],B)
D=c[761]
F=c[216]
G=c[663]
B.agy.prototype={
NW(d,e){return this.bdZ(d,e)},
bdZ(d,e){var x=0,w=A.m(y.H),v=1,u=[],t,s,r,q,p,o,n
var $async$NW=A.i(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jV(e)
o=!1
if(p!=null)r=p.gex()==="http"||p.gex()==="https"
else r=!1
x=r?2:3
break
case 2:v=5
x=8
return A.b(A.jf(p,C.ei,null),$async$NW)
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
case 7:case 3:if(!o&&d.e!=null)d.a0(y.q).f.aQ(E.dWo)
return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$NW,w)},
a5W(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=C.b.k(e,"**")||C.b.k(e,"__"),m=A.a([],y.R),l=new B.c_F(n,m,f)
for(x=e;x.length!==0;){w=$.eyT().bs(x)
if(w==null){l.$1(x)
break}v=w.b
u=v.index
if(u>0)l.$1(C.b.Z(x,0,u))
t=v[1]
if(t!=null){s=v[2]
s.toString
t=t
t.toString
m.push(new A.tQ(A.cb(o,A.d(t,o,o,o,o,o,f.aSN(C.o,C.ae,C.q),o,o,o),C.E,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.c_D(this,d,s),o,o,o,o,o,o,o,o,o,o,o,!1,C.at),C.w_,C.br,o))}else{t=v[3]
if(t!=null||v[4]!=null){t=t
if(t==null)t=v[4]
s=f.UH(C.q)
m.push(new A.bn(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[5]
if(t!=null||v[6]!=null){t=t
if(t==null)t=v[6]
s=f.KI(C.bG)
m.push(new A.bn(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[7]
if(t!=null){s=f.c2v("monospace")
m.push(new A.bn(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[8]
if(t!=null){r={}
t=t
t.toString
t=r.a=t
q=""
for(;;){s=t.length
if(s!==0){t=t[s-1]
t=A.dm(".,;:",t,0)}else t=!1
if(!t)break
t=r.a
s=t.length-1
q=t[s]+q
p=C.b.Z(t,0,s)
r.a=p
t=p}m.push(new A.tQ(A.cb(o,A.d(r.a,o,o,o,o,o,f.aSN(C.o,C.ae,C.q),o,o,o),C.E,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.c_E(r,this,d),o,o,o,o,o,o,o,o,o,o,o,!1,C.at),C.w_,C.br,o))
if(q.length!==0)m.push(new A.bn(q,o,o,C.a3,o,o,o,o,o,o,f))}}}}}x=C.b.aw(x,u+v[0].length)}return m},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=A.ad(i,i,C.a5.j(0.9),i,i,i,i,i,i,i,i,h,i,i,C.q,i,1.6,!0,i,i,i,i,i,i,i,i),f=y.D,e=A.a([],f),d=B.eQ2(j.c).split("\n\n")
for(x=d.length,h+=4,w=y.s,v=y.e,u=0;u<d.length;d.length===x||(0,A.J)(d),++u){t=new A.ab(A.a(d[u].split("\n"),w),new B.c_G(),v).bI(0,new B.c_H())
s=A.a([],w)
r=new B.c_I(j,s,e,a0,g)
for(q=J.ag(t.a),p=new A.jx(q,t.b);p.t();){o=q.gC(q)
n=$.eBO().bs(o)
m=$.eAy().bs(o)
l=$.eBd().bs(o)
if(n!=null){r.$0()
o=n.b[2]
o.toString
k=g.c4i(C.f,"PlusJakartaSans",h,C.q,1.3)
o=j.a5W(a0,o,k)
e.push(new A.B(D.b5P,A.eO(new A.bn(i,o,i,C.a3,i,i,i,i,i,i,i),i,i,i,k,i),i))}else{k=m==null
if(!k||l!=null){r.$0()
o=!k?"\u2022":A.n(l.b[1])+"."
o=A.d(o,i,i,i,i,i,g.pM(C.o,C.q),i,i,i)
k=k?i:m.b[1]
if(k==null){k=l.b[2]
k.toString}k=j.a5W(a0,k,g)
e.push(new A.B(D.b9k,A.F(A.a([new A.aa(26,i,o,i),new A.aN(1,C.P,A.eO(new A.bn(i,k,i,C.a3,i,i,i,i,i,i,i),i,i,i,g,i),i)],f),C.n,i,C.d,C.e,0,i),i))}else if(C.b.R(o,"> ")){r.$0()
o=j.a5W(a0,C.b.aw(o,2),g)
e.push(A.u(i,A.eO(new A.bn(i,o,i,C.a3,i,i,i,i,i,i,i),i,i,i,g,i),C.h,i,i,D.aLo,i,i,i,C.cm,C.fh,i,i,i))}else s.push(o)}}r.$0()}if(e.length===0)return A.d("Conte\xfado n\xe3o dispon\xedvel.",i,i,i,i,i,g,i,i,i)
return F.e7J(A.w(e,C.n,i,C.d,C.e,0,C.j))}}
B.i9.prototype={
gW5(){var x=this.a
return C.b.k(x,":")?C.c.gam(x.split(":")):x},
gaYY(){switch(this.r){case"gran_oab":var x="OAB"
break
case"gran_concursos":x="Concursos"
break
default:x="Jur\xeddica"
break}return x},
gaq(){return this.b}}
B.O_.prototype={
P(){return"AreaNoticiaFeed."+this.b}}
var z=a.updateTypes(["C(i9)","p(i9,i9)","i9(U<c,@>)"])
B.c_y.prototype={
$1(d){var x,w=d.dB(1)
w.toString
w=C.b.p(w)
x=d.dB(2)
x.toString
this.a.n(0,w.toLowerCase(),x)
return""},
$S:14}
B.c_z.prototype={
$1(d){var x,w
if(d.dB(2).length===0){x=d.dB(1)
x.toString}else{x=d.dB(2)
x.toString}w=this.a.h(0,C.b.p(x).toLowerCase())
if(w==null){x=d.dB(0)
x.toString}else x="["+A.n(d.dB(1))+"]("+w+")"
return x},
$S:14}
B.c_A.prototype={
$1(d){var x,w,v,u=d.dB(2)
u.toString
x=C.b.p(u)
u=A.V("\\s+[\"'][^\"']*[\"']\\s*$",!0,!1,!1,!1)
u=A.a5(x,u,"")
w=A.V("\\s+",!0,!1,!1,!1)
u=A.a5(u,w,"")
w=A.V("^<|>$",!0,!1,!1,!1)
x=A.a5(u,w,"")
if(!C.b.R(x,"http://")&&!C.b.R(x,"https://")){u=d.dB(0)
u.toString
return u}u=d.dB(1)
u.toString
w=A.V("\\s+",!0,!1,!1,!1)
u=A.a5(u,w," ")
w=A.V("^\\*\\*|\\*\\*$",!0,!1,!1,!1)
u=A.a5(u,w,"")
w=A.V("^__|^_|__$|_$",!0,!1,!1,!1)
v=C.b.p(A.a5(u,w,""))
u=A.V("[A-Za-z0-9\xc0-\xff]",!0,!1,!1,!1)
return"["+(!u.b.test(v)?"Abrir link":v)+"]("+x+")"},
$S:14}
B.c_B.prototype={
$1(d){var x=d.dB(2)
x.toString
return x},
$S:14}
B.c_C.prototype={
$1(d){return"["+A.n(d.dB(1))+"]("+A.n(d.dB(1))+")"},
$S:14}
B.c_J.prototype={
$1(d){var x=d.dB(2)
x.toString
return"**"+C.b.p(x)+"**"},
$S:14}
B.c_K.prototype={
$1(d){var x=d.dB(2)
x.toString
return"*"+C.b.p(x)+"*"},
$S:14}
B.c_L.prototype={
$1(d){var x=d.dB(2)
x.toString
return"["+C.b.p(x)+"]("+A.n(d.dB(1))+")"},
$S:14}
B.c_F.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
if(d.length===0)return
if(q.a){q.b.push(A.bB(p,p,p,p,p,p,p,p,p,q.c,d))
return}for(x=q.b,w=q.c,v=d;v.length!==0;){u=$.eyS().bs(v)
if(u==null){x.push(new A.bn(v,p,p,C.a3,p,p,p,p,p,p,w))
break}t=u.b
s=t.index
if(s>0){r=C.b.Z(v,0,s)
x.push(new A.bn(r,p,p,C.a3,p,p,p,p,p,p,w))}r=t[0]
x.push(new A.bn(r,p,p,C.a3,p,p,p,p,p,p,w))
v=C.b.aw(v,s+t[0].length)}},
$S:2}
B.c_D.prototype={
$0(){return this.a.NW(this.b,this.c)},
$S:0}
B.c_E.prototype={
$0(){return this.b.NW(this.c,this.a.a)},
$S:0}
B.c_G.prototype={
$1(d){return C.b.p(d)},
$S:6}
B.c_H.prototype={
$1(d){return d.length!==0},
$S:1}
B.c_I.prototype={
$0(){var x,w=this,v=null,u=w.b
if(u.length===0)return
x=w.e
w.c.push(new A.B(C.cm,A.eO(A.bB(w.a.a5W(w.d,C.c.a5(u," "),x),v,v,v,v,v,v,v,v,v,v),v,v,v,x,v),v))
C.c.a9(u)},
$S:0}
B.dOR.prototype={
$1(d){var x=d.dB(1),w=A.b8(x==null?"":x,null)
if(w==null){x=d.dB(0)
x.toString}else x=A.ff(w)
return x},
$S:14}
B.dZm.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:122}
B.dZl.prototype={
$3(d,e,f){return this.a},
$S:118}
B.b9y.prototype={
$1(d){var x=this.a
return B.efn(x)==null||d.r===B.efn(x)},
$S:z+0}
B.e14.prototype={
$2(d,e){var x=e.w.ac(0,d.w)
return x!==0?x:C.b.ac(e.a,d.a)},
$S:z+1};(function installTearOffs(){var x=a._static_1
x(B,"etS","eKg",2)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.agy,A.S)
w(A.bA,[B.c_y,B.c_z,B.c_A,B.c_B,B.c_C,B.c_J,B.c_K,B.c_L,B.c_F,B.c_G,B.c_H,B.dOR,B.dZm,B.dZl,B.b9y])
w(A.c7,[B.c_D,B.c_E,B.c_I])
x(B.i9,A.T)
x(B.O_,A.eR)
x(B.e14,A.cn)})()
A.bl(b.typeUniverse,JSON.parse('{"agy":{"S":[],"h":[]}}'))
var y=(function rtii(){var x=A.G
return{R:x("o<fQ>"),p:x("o<i9>"),s:x("o<c>"),D:x("o<h>"),P:x("N<i9>"),j:x("N<@>"),f:x("U<@,@>"),e:x("ab<c,c>"),F:x("op"),N:x("c"),q:x("fC"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.n5=new B.O_(0,"todas")
D.XG=new A.r(C.cO,null,null,null,null,null,C.af)
D.aLo=new A.r(null,null,G.Xg,null,null,null,C.l)
D.b5P=new A.P(0,8,0,12)
D.a1L=new A.P(24,40,24,40)
D.b9k=new A.P(8,0,0,8)
D.c9X=x(["migalhas","migalhas","gran_concursos","gran_oab"],y.s)
D.cb3=x(["resumo","descricao","description","conteudo_md","conteudo","content"],y.s)
D.ccm=x(["url","src","href","@url","link","content","medium","imagem_url","capa_url","thumbnail","og_image"],y.s)
D.aE_=new B.O_(1,"juridicas")
D.aE0=new B.O_(2,"concursos")
D.aE1=new B.O_(3,"oab")
D.a8B=x([D.n5,D.aE_,D.aE0,D.aE1],A.G("o<O_>"))
D.G6=x([],y.p)
D.af5=x(["migalhas","gran_concursos","gran_oab"],y.s)
D.cPZ=x(["imagem_url","imagemUrl","imagem","capa_url","capaUrl","capa","thumbnail_url","thumbnail","thumb_url","thumb","og_image","ogImage","image_url","imageUrl","image","foto_url","foto","media_url","media","enclosure","featured_image","featured_media"],y.s)
D.dfV={migalhas:0,gran_oab:1,gran_concursos:2}
D.d4i=new A.a4(D.dfV,["https://www.migalhas.com.br","https://oab.grancursosonline.com.br","https://blog.grancursosonline.com.br"],A.G("a4<c,c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fkJ","eBO",()=>A.V("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
x($,"fiM","eAy",()=>A.V("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
x($,"fjK","eBd",()=>A.V("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
x($,"fgg","eyS",()=>A.V("(R\\$\\s?[\\d.]+(?:,\\d{2})?|\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?|\\d{1,2} de (?:janeiro|fevereiro|mar\xe7o|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?: de \\d{4})?|\\d[\\d.]*\\s+vagas?|[Ee]dital\\s+(?:n[\xbao.]?\\s*)?[\\d./-]+|inscri\xe7\xf5es at\xe9 [^,.;]+|prazo (?:final )?at\xe9 [^,.;]+)",!0,!1,!1,!1))
x($,"fgh","eyT",()=>A.V("\\[([^\\]]+)\\]\\((https?://(?:[^\\s()]|\\([^\\s()]*\\))+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://(?:[^\\s()]|\\([^\\s()]*\\))+)",!0,!1,!1,!1))})()};
(a=>{a["6VzU+k8OQbTE8Ouvi2IxujdBHu4="]=a.current})($__dart_deferred_initializers__);