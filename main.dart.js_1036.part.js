((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
btQ(d){var x,w=d.d,v=$.YF.H(0,w)
if(v!=null){$.YF.n(0,w,v)
if(new A.aF(Date.now(),0,!1).c6(v.a).a>=18e8)new B.btR(d).$0()
return v.b}x=new B.btS(d).$0()
$.YF.n(0,w,new A.W(new A.aF(Date.now(),0,!1),x))
return x},
YG(d){var x=0,w=A.m(y.p),v,u,t,s,r,q
var $async$YG=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:t=d.d
s=d.r
x=3
return A.b(G.y8("vade_mecum_artigos_v2/"+E.a5E(t,s)),$async$YG)
case 3:r=f
if(y.i.b(r)&&J.bT(r)){D.Nv(d.a,t,s)
t=J.fs(r,y.B)
t=A.eN(t,new B.btO(),t.$ti.i("N.E"),y.y)
t=A.I(t,A.M(t).i("N.E"))
v=B.e9l(t)
x=1
break}x=4
return A.b(B.btN(d),$async$YG)
case 4:u=f
if(J.bT(u)){D.Nv(d.a,t,s)
v=u
x=1
break}q=B
x=5
return A.b(D.Nv(d.a,t,s),$async$YG)
case 5:v=q.e9l(f)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$YG,w)},
btN(d){return B.eM6(d)},
eM6(d){var x=0,w=A.m(y.p),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$btN=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b($.oS().uw("assets/leis/"+d.d+".json"),$async$btN)
case 7:s=f
r=C.R.bx(0,s,null)
if(!y.B.b(r)){v=C.aj
x=1
break}q=J.t(r,"artigos")
n=y.i
if(!n.b(q)){v=C.aj
x=1
break}p=A.a([],y.k)
for(m=J.af(q),l=y.w,k=y.b;m.t();){o=m.gC(m)
if(n.b(o)&&J.al(o)>=3)J.b9(p,A.a7(["numero",A.n(J.t(o,0)),"epigrafe",A.n(J.t(o,1)),"texto",A.n(J.t(o,2))],l,k))}p=B.e9l(p)
v=p
x=1
break
u=2
x=6
break
case 4:u=3
i=t.pop()
v=C.aj
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$btN,w)},
e9l(d){var x,w,v,u,t,s,r,q,p,o,n,m=A.a([],y.q)
for(x=J.af(d),w=y.x,v="";x.t();){u=x.gC(x)
t=J.Q(u)
s=t.h(u,"epigrafe")
r=C.b.p(A.n(s==null?"":s))
s=t.h(u,"texto")
q=C.b.p(A.n(s==null?"":s))
s=t.h(u,"numero")
p=F.ey4(A.n(s==null?"":s),q)
if(p.length===0||q.length===0)continue
s=A.V("^\\d",!0,!1,!1,!1)
o=s.b.test(p)
u=t.h(u,"capitulo")
n=C.b.p(A.n(u==null?"":u))
if(n.length!==0)v=n
if(!o)v=C.c.a5(A.a(q.split("\n"),w)," \xb7 ")
u=o?"Art. "+p:p
m.push(new A.eZ(u,r,q,o?v:""))}return m},
btR:function btR(d){this.a=d},
btS:function btS(d){this.a=d},
btO:function btO(){}},E,D,F,G
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[241],B)
E=c[276]
D=c[261]
F=c[251]
G=c[287]
var z=a.updateTypes([])
B.btR.prototype={
$0(){var x=0,w=A.m(y.F),v=this,u,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.YG(u),$async$$0)
case 2:t=e
if(J.bT(t))$.YF.n(0,u.d,new A.W(new A.aF(Date.now(),0,!1),A.dm(t,y.p)))
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:25}
B.btS.prototype={
$0(){var x=0,w=A.m(y.p),v,u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(B.YG(t),$async$$0)
case 3:s=e
if(J.bA(s))$.YF.H(0,t.d)
v=s
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:1567}
B.btO.prototype={
$1(d){return A.bP(d,y.w,y.b)},
$S:46};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.c3,[B.btR,B.btS])
w(B.btO,A.bD)})()
var y=(function rtii(){var x=A.D
return{q:x("o<eZ>"),k:x("o<S<c,@>>"),x:x("o<c>"),p:x("K<eZ>"),i:x("K<@>"),y:x("S<c,@>"),B:x("S<@,@>"),F:x("bv"),w:x("c"),b:x("@")}})();(function staticFields(){$.YF=A.J(y.w,A.D("+(aF,a3<K<eZ>>)"))})()};
(a=>{a["EtA0v2i6TCd4BiUs1DRyUM+NzUI="]=a.current})($__dart_deferred_initializers__);