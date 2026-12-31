((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={b9q:function b9q(d,e){this.a=d
this.b=e},bi5:function bi5(d,e){this.a=d
this.b=e},
eR6(d,e,f,g,h,i){var y,x,w,v=1000,u=B.e85(e,f,g,h,i,0,0,0),t=u.a,s=C.m.ag(d.LN(t).a.a.a,v),r=t-s,q=C.m.ag(d.LN(r).a.a.a,v),p=t-q
if(s!==q)if(s-q<0&&q!==C.m.ag(d.LN(p).a.a.a,v))p=r
y=B.cL(0,u.b,p,0,0).a
u=C.m.a3(y,v)
x=C.m.ag(y-u,v)
if(x<-864e13||x>864e13)B.ay(B.fO(x,-864e13,864e13,"millisecondsSinceEpoch",null))
if(x===864e13&&u!==0)B.ay(B.hK(u,"microsecond","Time including microseconds is outside valid range"))
u=new B.aF(x,u,!0)
x=u.de()
w=d===$.a5R()
u=w?C.Be:d.LN(u.gdO()).a
return new A.vr(w?x:x.E(0,u.a),x,d,u)},
eR7(d){var y=new B.aF(Date.now(),0,!1),x=y.de(),w=d===$.a5R()
y=w?C.Be:d.LN(y.gdO()).a
return new A.vr(w?x:x.E(0,y.a),x,d,y)},
bUq(d,e){var y=(d instanceof A.vr?d.b:d).de(),x=e===$.a5R(),w=x?C.Be:e.LN(d.gdO()).a
return new A.vr(x?y:y.E(0,w.a),y,e,w)},
eR8(d){var y=Math.abs(d),x=d<0?"-":""
if(y>=1000)return""+d
if(y>=100)return x+"0"+y
if(y>=10)return x+"00"+y
return x+"000"+y},
eoc(d){if(d>=100)return""+d
if(d>=10)return"0"+d
return"00"+d},
a0q(d){if(d>=10)return""+d
return"0"+d},
vr:function vr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[95],A)
D=c[692]
A.b9q.prototype={
P(){return"AndroidScheduleMode."+this.b}}
A.bi5.prototype={
P(){return"DateTimeComponents."+this.b}}
A.vr.prototype={
gdO(){return this.b.gdO()},
gaX_(){return this.c===$.a5R()},
de(){var y=$.a5R()
return this.c===y?this:A.bUq(this.b,y)},
i7(){return this.c===$.dP8.c_()?this:A.bUq(this.b,$.dP8.c_())},
q(d){return this.br7(!1)},
br7(d){var y,x,w=this.d.a,v=this.a,u=A.eR8(v.gef()),t=A.a0q(v.gen()),s=A.a0q(v.geN()),r=d?"T":" ",q=A.a0q(v.gW6()),p=A.a0q(v.gWD()),o=A.a0q(v.gadF()),n=A.eoc(v.garF()),m=v.giB()===0?"":A.eoc(v.giB())
if(this.c===$.a5R())return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+"Z"
else{y=w.a<0?"-":"+"
x=C.m.ag(w.U_(0).a,1e6)
return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+y+A.a0q(C.m.ag(x,3600))+A.a0q(C.m.ag(C.m.a3(x,3600),60))}},
E(d,e){return A.bUq(this.b.E(0,e),this.c)},
c6(d){var y=d instanceof A.vr?d.b:d
return this.b.c6(y)},
u(d,e){var y
if(e==null)return!1
if(this!==e)y=e instanceof A.vr&&this.b.ar7(e.b)&&this.c.u(0,e.c)
else y=!0
return y},
oG(d){var y=d instanceof A.vr?d.b:d
return this.b.oG(y)},
hQ(d){var y=d instanceof A.vr?d.b:d
return this.b.hQ(y)},
ar7(d){var y=d instanceof A.vr?d.b:d
return this.b.ar7(y)},
ad(d,e){var y=e instanceof A.vr?e.b:e
return this.b.ad(0,y)},
gG(d){var y=this.b
return y.gG(y)},
gef(){return this.a.gef()},
gen(){return this.a.gen()},
geN(){return this.a.geN()},
gW6(){return this.a.gW6()},
gWD(){return this.a.gWD()},
gadF(){return this.a.gadF()},
garF(){return this.a.garF()},
giB(){return this.a.giB()},
gad6(){return this.a.gad6()},
$ifn:1,
$iaF:1}
var z=a.updateTypes([]);(function inheritance(){var y=a.inheritMany,x=a.inherit
y(B.eR,[A.b9q,A.bi5])
x(A.vr,B.T)})()
B.bm(b.typeUniverse,JSON.parse('{"vr":{"aF":[],"fn":["aF"]}}'));(function constants(){D.aDl=new A.b9q(4,"inexactAllowWhileIdle")
D.aNN=new B.b9m()
D.aNY=new B.bhe()
D.ang=new B.bAl(D.aNN,D.aNY)})()};
(a=>{a["q9Q57c+qPaqky5Rj08lj9P4zRO4="]=a.current})($__dart_deferred_initializers__);